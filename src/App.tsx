import { useCallback, useEffect, useMemo, useState } from "react";
import { AboutModal, GuideModal } from "./components/Modals";
import { ModelModal } from "./components/ModelModal";
import { Landing } from "./components/Landing";
import { Workspace } from "./components/Workspace";
import { getWorld, WORLDS } from "./data/worlds";
import { getModel, getModelLabel, isModelReady, resolveModel } from "./data/models";
import { generateCardFromHistory, generateReply } from "./lib/ai";
import {
  cardsToMarkdown,
  conversationKey,
  copyText,
  createInitialState,
  downloadFile,
  groupConversationKey,
  loadState,
  saveState,
} from "./lib/storage";
import type { ChatMode, Message, ModelProfile, PersistedState, StoryCard, ThemeId } from "./types";

function makeId(prefix: string): string {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

export default function App() {
  const [state, setState] = useState<PersistedState>(() => loadState());
  const [thinking, setThinking] = useState<{ key: string; characterId: string | null } | null>(null);
  const [animatedMessageId, setAnimatedMessageId] = useState<string | null>(null);
  const [freshCardId, setFreshCardId] = useState<string | null>(null);
  const [suggestionOverrides, setSuggestionOverrides] = useState<Record<string, string[]>>({});
  const [guideOpen, setGuideOpen] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);
  const [modelModal, setModelModal] = useState<{ open: boolean; providerId?: string }>({ open: false });
  const [toast, setToast] = useState<{ id: number; text: string } | null>(null);

  const world = getWorld(state.activeWorldId);
  const character = world
    ? (world.characters.find((c) => c.id === state.activeCharacterId) ?? world.characters[0])
    : undefined;
  const currentKey =
    world && character
      ? state.chatMode === "group"
        ? groupConversationKey(world.id)
        : conversationKey(world.id, character.id)
      : "";
  const messages = currentKey ? (state.conversations[currentKey] ?? []) : [];
  const isThinking = Boolean(thinking && thinking.key === currentKey);
  const thinkingCharacterId = isThinking ? thinking?.characterId ?? null : null;

  const worldCards = useMemo(
    () => (world ? state.cards.filter((c) => c.worldId === world.id) : []),
    [state.cards, world],
  );
  const suggestions = currentKey
    ? state.chatMode === "group"
      ? (suggestionOverrides[currentKey] ?? world?.suggestions ?? [])
      : (suggestionOverrides[currentKey] ?? character?.suggestions ?? world?.suggestions ?? [])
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
    const timer = window.setTimeout(() => setToast(null), 2800);
    return () => window.clearTimeout(timer);
  }, [toast]);

  useEffect(() => {
    if (!freshCardId) return;
    const timer = window.setTimeout(() => setFreshCardId(null), 4200);
    return () => window.clearTimeout(timer);
  }, [freshCardId]);

  useEffect(() => {
    if (!guideOpen && !aboutOpen && !modelModal.open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [guideOpen, aboutOpen, modelModal.open]);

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
    setState((prev) => ({
      ...prev,
      activeCharacterId: characterId,
      chatMode: "single",
    }));
    setAnimatedMessageId(null);
    setFreshCardId(null);
  }

  function changeChatMode(mode: ChatMode) {
    if (state.chatMode === mode) return;
    setState((prev) => ({ ...prev, chatMode: mode }));
    setAnimatedMessageId(null);
    setFreshCardId(null);
    if (mode === "group" && world) {
      showToast(`已进入群聊：${world.characters.map((c) => c.name).join("、")} 同场对话`);
    }
  }

  function changeTheme(theme: ThemeId) {
    setState((prev) => ({ ...prev, theme }));
  }

  function changeModel(modelId: string) {
    const nextModel = getModel(modelId);
    if (nextModel.kind === "demo") {
      setState((prev) => ({
        ...prev,
        modelSettings: { ...prev.modelSettings, activeId: nextModel.id },
      }));
      showToast(`已切换到 ${nextModel.name}（演示模型）`);
      return;
    }
    if (!isModelReady(state.modelSettings, nextModel.id)) {
      setModelModal({ open: true, providerId: nextModel.id });
      return;
    }
    setState((prev) => ({
      ...prev,
      modelSettings: { ...prev.modelSettings, activeId: nextModel.id },
    }));
    showToast(`已启用 ${getModelLabel(state.modelSettings, nextModel.id)}（真实接口，密钥仅存本机）`);
  }

  function openModelSettings(providerId?: string) {
    setModelModal({ open: true, providerId: providerId ?? (state.modelSettings.activeId === "cysj-rp-1" ? undefined : state.modelSettings.activeId) });
  }

  function saveModel(providerId: string, profile: ModelProfile) {
    setState((prev) => ({
      ...prev,
      modelSettings: {
        activeId: providerId,
        profiles: { ...prev.modelSettings.profiles, [providerId]: profile },
      },
    }));
    setModelModal({ open: false });
    const label = providerId === "custom" ? profile.name || "自定义模型" : getModel(providerId).name;
    showToast(`已保存并启用 ${label}（密钥仅保存在本机浏览器）`);
  }

  function useDemoModel() {
    setState((prev) => ({
      ...prev,
      modelSettings: { ...prev.modelSettings, activeId: "cysj-rp-1" },
    }));
    setModelModal({ open: false });
    showToast("已切换到 CYSJ-RP-1 演示模型");
  }

  async function handleSend(text: string) {
    if (!world || !character || thinking) return;
    const mode = state.chatMode;
    const key = mode === "group" ? groupConversationKey(world.id) : conversationKey(world.id, character.id);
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
    setThinking({ key, characterId: mode === "group" ? null : character.id });
    setAnimatedMessageId(null);

    const modelConfig = resolveModel(state.modelSettings, state.modelSettings.activeId);

    try {
      if (mode === "group") {
        const speakers = world.characters;
        const replies = await Promise.all(
          speakers.map((speaker, index) =>
            generateReply({
              world,
              character: speaker,
              history: prior,
              userText: text,
              modelConfig,
              allowCard: index === 0,
              others: speakers.filter((c) => c.id !== speaker.id).map((c) => c.name),
            }),
          ),
        );
        const createdCards: StoryCard[] = [];
        const assistantMessages: Message[] = replies.map((reply, index) => {
          const speaker = speakers[index];
          let createdCard: StoryCard | undefined;
          if (reply.card) {
            createdCard = {
              id: makeId("card"),
              worldId: world.id,
              characterId: speaker.id,
              type: reply.card.type,
              title: reply.card.title,
              body: reply.card.body,
              tags: reply.card.tags,
              createdAt: Date.now() + index,
            };
            createdCards.push(createdCard);
          }
          return {
            id: makeId("m"),
            role: "assistant" as const,
            characterId: speaker.id,
            text: reply.text,
            createdAt: Date.now() + index,
            cardId: createdCard?.id,
          };
        });

        setState((prev) => ({
          ...prev,
          conversations: {
            ...prev.conversations,
            [key]: [...(prev.conversations[key] ?? []), ...assistantMessages],
          },
          cards: createdCards.length ? [...createdCards, ...prev.cards] : prev.cards,
        }));
        const lastMessage = assistantMessages[assistantMessages.length - 1];
        if (lastMessage) setAnimatedMessageId(lastMessage.id);
        if (createdCards[0]) setFreshCardId(createdCards[0].id);
        if (replies[0]) {
          setSuggestionOverrides((prev) => ({ ...prev, [key]: replies[0].suggestions }));
        }
        const fallback = replies.find((r) => r.meta?.fallback)?.meta?.fallback;
        if (fallback) {
          showToast(`真实模型调用失败，已用演示模型接话：${fallback.slice(0, 72)}`);
        }
      } else {
        const reply = await generateReply({
          world,
          character,
          history: prior,
          userText: text,
          modelConfig,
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
          characterId: character.id,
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
        if (reply.meta?.fallback) {
          showToast(`真实模型调用失败，已用演示模型回复：${reply.meta.fallback.slice(0, 72)}`);
        }
      }
    } catch {
      const fallback: Message = {
        id: makeId("m"),
        role: "assistant",
        characterId: character.id,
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
      setThinking(null);
    }
  }

  function handleAddCard() {
    if (!world || !character) return;
    const key =
      state.chatMode === "group" ? groupConversationKey(world.id) : conversationKey(world.id, character.id);
    const history = state.conversations[key] ?? [];
    let speaker = character;
    if (state.chatMode === "group") {
      const lastAssistant = [...history].reverse().find((m) => m.role === "assistant" && m.characterId);
      const found = lastAssistant?.characterId
        ? world.characters.find((c) => c.id === lastAssistant.characterId)
        : undefined;
      if (found) speaker = found;
    }
    const draft = generateCardFromHistory(world, speaker, history);
    const card: StoryCard = {
      id: makeId("card"),
      worldId: world.id,
      characterId: speaker.id,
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
    const ok = window.confirm("恢复演示初始数据？当前对话、设定卡、模型密钥与主题都会回到初始状态。");
    if (!ok) return;
    setState(createInitialState());
    setSuggestionOverrides({});
    setThinking(null);
    setAnimatedMessageId(null);
    setFreshCardId(null);
    setGuideOpen(false);
    setAboutOpen(false);
    setModelModal({ open: false });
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
          chatMode={state.chatMode}
          modelSettings={state.modelSettings}
          thinking={isThinking}
          thinkingCharacterId={thinkingCharacterId}
          animatedMessageId={animatedMessageId}
          freshCardId={freshCardId}
          onTheme={changeTheme}
          onChatModeChange={changeChatMode}
          onModelChange={changeModel}
          onOpenModelSettings={openModelSettings}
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
      {modelModal.open && (
        <ModelModal
          settings={state.modelSettings}
          initialProviderId={modelModal.providerId}
          onClose={() => setModelModal({ open: false })}
          onSave={saveModel}
          onUseDemo={useDemoModel}
        />
      )}

      {toast && (
        <div className="toast" role="status" key={toast.id}>
          {toast.text}
        </div>
      )}
    </div>
  );
}