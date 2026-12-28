import { useCallback, useEffect, useMemo, useState } from "react";
import { AboutModal, GuideModal } from "./components/Modals";
import { Landing } from "./components/Landing";
import { Workspace } from "./components/Workspace";
import { getWorld, WORLDS } from "./data/worlds";
import { getModel } from "./data/models";
import { generateCardFromHistory, generateReply } from "./lib/ai";
import {
  cardsToMarkdown,
  conversationKey,
  copyText,
  createInitialState,
  downloadFile,
  loadState,
  saveState,
} from "./lib/storage";
import type { Message, PersistedState, StoryCard, ThemeId } from "./types";

function makeId(prefix: string): string {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

export default function App() {
  const [state, setState] = useState<PersistedState>(() => loadState());
  const [thinkingKey, setThinkingKey] = useState<string | null>(null);
  const [animatedMessageId, setAnimatedMessageId] = useState<string | null>(null);
  const [freshCardId, setFreshCardId] = useState<string | null>(null);
  const [suggestionOverrides, setSuggestionOverrides] = useState<Record<string, string[]>>({});
  const [guideOpen, setGuideOpen] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);
  const [toast, setToast] = useState<{ id: number; text: string } | null>(null);

  const world = getWorld(state.activeWorldId);
  const character = world
    ? (world.characters.find((c) => c.id === state.activeCharacterId) ?? world.characters[0])
    : undefined;
  const currentKey = world && character ? conversationKey(world.id, character.id) : "";
  const messages = currentKey ? (state.conversations[currentKey] ?? []) : [];
  const isThinking = thinkingKey !== null && thinkingKey === currentKey;

  const worldCards = useMemo(
    () => (world ? state.cards.filter((c) => c.worldId === world.id) : []),
    [state.cards, world],
  );
  const suggestions = currentKey
    ? (suggestionOverrides[currentKey] ?? character?.suggestions ?? world?.suggestions ?? [])
    : [];

  useEffect(() => {
    saveState(state);
  }, [state]);

  useEffect(() => {
    document.documentElement.dataset.theme = state.theme;
  }, [state.theme]);

  const showToast = useCallback((text: string) => {
    setToast({ id: Date.now(), text });
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 2400);
    return () => window.clearTimeout(timer);
  }, [toast]);

  useEffect(() => {
    if (!freshCardId) return;
    const timer = window.setTimeout(() => setFreshCardId(null), 4200);
    return () => window.clearTimeout(timer);
  }, [freshCardId]);

  useEffect(() => {
    if (!guideOpen && !aboutOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [guideOpen, aboutOpen]);

  function enterWorld(worldId: string) {
    const target = WORLDS.find((w) => w.id === worldId);
    if (!target) return;
    setState((prev) => {
      const existing = target.characters.find((c) => c.id === prev.activeCharacterId);
      const nextChar = existing ?? target.characters[0];
      return {
        ...prev,
        activeWorldId: target.id,
        lastWorldId: target.id,
        activeCharacterId: nextChar.id,
      };
    });
    setAnimatedMessageId(null);
    setFreshCardId(null);
    setGuideOpen(false);
    setAboutOpen(false);
    window.scrollTo({ top: 0, behavior: "auto" });
  }

  function exitToLanding() {
    setState((prev) => ({ ...prev, activeWorldId: null, activeCharacterId: null }));
    window.scrollTo({ top: 0, behavior: "auto" });
  }

  function changeCharacter(characterId: string) {
    setState((prev) => ({ ...prev, activeCharacterId: characterId }));
    setAnimatedMessageId(null);
    setFreshCardId(null);
  }

  function changeTheme(theme: ThemeId) {
    setState((prev) => ({ ...prev, theme }));
  }

  function changeModel(modelId: string) {
    const nextModel = getModel(modelId);
    setState((prev) => ({ ...prev, modelId: nextModel.id }));
    showToast(
      nextModel.tag === "演示模型"
        ? `已切换到 ${nextModel.name}`
        : `已选择 ${nextModel.name}（${nextModel.tag}，当前由演示模型模拟回复）`,
    );
  }

  async function handleSend(text: string) {
    if (!world || !character || thinkingKey) return;
    const key = conversationKey(world.id, character.id);
    const prior = state.conversations[key] ?? [];
    const userMessage: Message = {
      id: makeId("m"),
      role: "user",
      text,
      createdAt: Date.now(),
    };

    setState((prev) => ({
      ...prev,
      conversations: {
        ...prev.conversations,
        [key]: [...(prev.conversations[key] ?? []), userMessage],
      },
    }));
    setThinkingKey(key);
    setAnimatedMessageId(null);

    try {
      const reply = await generateReply({
        world,
        character,
        history: prior,
        userText: text,
        modelId: state.modelId,
      });
      let createdCard: StoryCard | undefined;
      if (reply.card) {
        createdCard = {
          id: makeId("card"),
          worldId: world.id,
          characterId: character.id,
          type: reply.card.type,
          title: reply.card.title,
          body: reply.card.body,
          tags: reply.card.tags,
          createdAt: Date.now(),
        };
      }
      const assistantMessage: Message = {
        id: makeId("m"),
        role: "assistant",
        text: reply.text,
        createdAt: Date.now(),
        cardId: createdCard?.id,
      };

      setState((prev) => ({
        ...prev,
        conversations: {
          ...prev.conversations,
          [key]: [...(prev.conversations[key] ?? []), assistantMessage],
        },
        cards: createdCard ? [createdCard, ...prev.cards] : prev.cards,
      }));
      setAnimatedMessageId(assistantMessage.id);
      if (createdCard) setFreshCardId(createdCard.id);
      setSuggestionOverrides((prev) => ({ ...prev, [key]: reply.suggestions }));
    } catch {
      const fallback: Message = {
        id: makeId("m"),
        role: "assistant",
        text: "刚才走神了一下。你再说一次，我接着听。",
        createdAt: Date.now(),
      };
      setState((prev) => ({
        ...prev,
        conversations: {
          ...prev.conversations,
          [key]: [...(prev.conversations[key] ?? []), fallback],
        },
      }));
      showToast("模拟回复暂时不可用，已保留你的消息");
    } finally {
      setThinkingKey(null);
    }
  }

  function handleAddCard() {
    if (!world || !character) return;
    const history = state.conversations[conversationKey(world.id, character.id)] ?? [];
    const draft = generateCardFromHistory(world, character, history);
    const card: StoryCard = {
      id: makeId("card"),
      worldId: world.id,
      characterId: character.id,
      type: draft.type,
      title: draft.title,
      body: draft.body,
      tags: draft.tags,
      createdAt: Date.now(),
    };
    setState((prev) => ({ ...prev, cards: [card, ...prev.cards] }));
    setFreshCardId(card.id);
    showToast(`已从对话提炼：${card.title}`);
  }

  function handleDeleteCard(cardId: string) {
    setState((prev) => ({ ...prev, cards: prev.cards.filter((c) => c.id !== cardId) }));
    if (freshCardId === cardId) setFreshCardId(null);
    showToast("已删除这张卡片");
  }

  function handleExportMarkdown() {
    if (!world || !worldCards.length) return;
    const md = cardsToMarkdown(worldCards, world.name);
    const filename = `${world.name}-设定集.md`;
    downloadFile(filename, md, "text/markdown;charset=utf-8");
    showToast(`已下载 ${filename}`);
  }

  async function handleCopyJson() {
    if (!world || !worldCards.length) return;
    const payload = {
      world: {
        id: world.id,
        name: world.name,
        genre: world.genre,
        tagline: world.tagline,
      },
      exportedAt: new Date().toISOString(),
      cards: worldCards.map(({ id: _id, worldId: _worldId, ...rest }) => rest),
    };
    const ok = await copyText(JSON.stringify(payload, null, 2));
    showToast(ok ? "已复制设定集 JSON" : "复制失败，请使用下载 Markdown");
  }

  function handleReset() {
    const ok = window.confirm("恢复演示初始数据？当前对话、设定卡和主题都会回到初始状态。");
    if (!ok) return;
    setState(createInitialState());
    setSuggestionOverrides({});
    setThinkingKey(null);
    setAnimatedMessageId(null);
    setFreshCardId(null);
    setGuideOpen(false);
    setAboutOpen(false);
    window.scrollTo({ top: 0, behavior: "auto" });
    showToast("已恢复演示初始数据");
  }

  function startFromModal() {
    enterWorld("journey-west");
  }

  const showWorkspace = Boolean(world && character);
  const sortedCards = useMemo(
    () => [...state.cards].sort((a, b) => b.createdAt - a.createdAt),
    [state.cards],
  );

  return (
    <div className="app-root">
      {showWorkspace && world && character ? (
        <Workspace
          world={world}
          character={character}
          messages={messages}
          cards={sortedCards}
          suggestions={suggestions}
          theme={state.theme}
          modelId={state.modelId}
          thinking={isThinking}
          animatedMessageId={animatedMessageId}
          freshCardId={freshCardId}
          onTheme={changeTheme}
          onModelChange={changeModel}
          onExit={exitToLanding}
          onWorldChange={enterWorld}
          onCharacterChange={changeCharacter}
          onSend={handleSend}
          onAddCard={handleAddCard}
          onDeleteCard={handleDeleteCard}
          onExportMarkdown={handleExportMarkdown}
          onCopyJson={handleCopyJson}
          onOpenGuide={() => setGuideOpen(true)}
          onReset={handleReset}
          onAnimationDone={() => setAnimatedMessageId(null)}
        />
      ) : (
        <Landing
          theme={state.theme}
          lastWorldId={state.lastWorldId}
          onTheme={changeTheme}
          onEnter={enterWorld}
          onOpenGuide={() => setGuideOpen(true)}
          onOpenAbout={() => setAboutOpen(true)}
        />
      )}

      {guideOpen && (
        <GuideModal
          onClose={() => setGuideOpen(false)}
          onStart={startFromModal}
          onReset={handleReset}
        />
      )}
      {aboutOpen && <AboutModal onClose={() => setAboutOpen(false)} onStart={startFromModal} />}

      {toast && (
        <div className="toast" role="status" key={toast.id}>
          {toast.text}
        </div>
      )}
    </div>
  );
}