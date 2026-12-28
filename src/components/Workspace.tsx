import { useEffect, useMemo, useRef, useState } from "react";
import { CARD_TYPE_META, WORLDS } from "../data/worlds";
import { getModel, getModelLabel, getModelTag, isModelReady, MODELS } from "../data/models";
import type { CardType, Character, ChatMode, Message, ModelSettings, StoryCard, ThemeId, World } from "../types";
import {
  IconArrowLeft,
  IconBook,
  IconCards,
  IconChat,
  IconCompass,
  IconCopy,
  IconDownload,
  IconPlus,
  IconRefresh,
  IconSend,
  IconSettings,
  IconTrash,
  IconUsers,
} from "./Icons";
import { ThemeSwitch } from "./ThemeSwitch";
import { Typewriter } from "./Typewriter";
import { WorldArt } from "./WorldArt";

type MobileTab = "world" | "chat" | "cards";
type CardFilter = "all" | CardType;

interface WorkspaceProps {
  world: World;
  character: Character;
  messages: Message[];
  cards: StoryCard[];
  suggestions: string[];
  theme: ThemeId;
  chatMode: ChatMode;
  modelSettings: ModelSettings;
  thinking: boolean;
  thinkingCharacterId: string | null;
  animatedMessageId: string | null;
  freshCardId: string | null;
  onTheme: (theme: ThemeId) => void;
  onChatModeChange: (mode: ChatMode) => void;
  onModelChange: (modelId: string) => void;
  onOpenModelSettings: (providerId?: string) => void;
  onExit: () => void;
  onWorldChange: (worldId: string) => void;
  onCharacterChange: (characterId: string) => void;
  onSend: (text: string) => void;
  onAddCard: () => void;
  onDeleteCard: (cardId: string) => void;
  onExportMarkdown: () => void;
  onCopyJson: () => void;
  onOpenGuide: () => void;
  onReset: () => void;
  onAnimationDone: () => void;
}

const FILTERS: Array<{ id: CardFilter; label: string }> = [
  { id: "all", label: "全部" },
  { id: "setting", label: "设定" },
  { id: "plot", label: "剧情" },
  { id: "quote", label: "台词" },
];

function formatTime(ts: number): string {
  const d = new Date(ts);
  return `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
}

export function Workspace(props: WorkspaceProps) {
  const {
    world,
    character,
    messages,
    cards,
    suggestions,
    theme,
    chatMode,
    modelSettings,
    thinking,
    thinkingCharacterId,
    animatedMessageId,
    freshCardId,
    onTheme,
    onChatModeChange,
    onModelChange,
    onOpenModelSettings,
    onExit,
    onWorldChange,
    onCharacterChange,
    onSend,
    onAddCard,
    onDeleteCard,
    onExportMarkdown,
    onCopyJson,
    onOpenGuide,
    onReset,
    onAnimationDone,
  } = props;

  const [input, setInput] = useState("");
  const [mobileTab, setMobileTab] = useState<MobileTab>("chat");
  const [cardFilter, setCardFilter] = useState<CardFilter>("all");
  const [openCardId, setOpenCardId] = useState<string | null>(null);
  const messagesRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  const isGroup = chatMode === "group";
  const worldCards = useMemo(() => cards.filter((c) => c.worldId === world.id), [cards, world.id]);
  const activeModel = getModel(modelSettings.activeId);
  const modelLabel = getModelLabel(modelSettings, modelSettings.activeId);
  const modelReady = isModelReady(modelSettings, modelSettings.activeId);
  const modelTag = getModelTag(modelSettings, modelSettings.activeId);
  const typingSpeaker =
    (thinkingCharacterId && world.characters.find((c) => c.id === thinkingCharacterId)) || character;
  const visibleCards = useMemo(
    () => (cardFilter === "all" ? worldCards : worldCards.filter((c) => c.type === cardFilter)),
    [worldCards, cardFilter],
  );

  useEffect(() => {
    const el = messagesRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages, thinking, world.id, character.id, chatMode]);

  useEffect(() => {
    setOpenCardId(null);
    setCardFilter("all");
  }, [world.id]);

  useEffect(() => {
    if (freshCardId && window.innerWidth <= 920) {
      setMobileTab("cards");
    }
  }, [freshCardId]);

  function submit(textArg?: string) {
    const text = (textArg ?? input).trim();
    if (!text || thinking) return;
    onSend(text);
    if (!textArg) {
      setInput("");
      requestAnimationFrame(() => inputRef.current?.focus());
    }
  }

  function viewCard(cardId: string) {
    setCardFilter("all");
    setOpenCardId(cardId);
    setMobileTab("cards");
  }

  function speakerOf(msg: Message): Character {
    return world.characters.find((c) => c.id === msg.characterId) ?? character;
  }

  return (
    <div className="workspace">
      <header className="ws-topbar">
        <button className="brand brand-btn" type="button" onClick={onExit} aria-label="回到首页">
          <span className="brand-mark">次</span>
          <span className="brand-text">
            <b>次元世界</b>
            <em>CYSJ</em>
          </span>
        </button>

        <div className="world-tabs" role="tablist" aria-label="切换世界">
          {WORLDS.map((w) => (
            <button
              key={w.id}
              type="button"
              role="tab"
              aria-selected={w.id === world.id}
              className={`world-tab ${w.id === world.id ? "is-on" : ""}`}
              style={{ ["--wt-accent" as string]: w.colors.accent }}
              onClick={() => onWorldChange(w.id)}
            >
              <i />
              {w.name}
            </button>
          ))}
        </div>

        <select
          className="world-select-mobile"
          aria-label="切换世界"
          value={world.id}
          onChange={(e) => onWorldChange(e.target.value)}
        >
          {WORLDS.map((w) => (
            <option key={w.id} value={w.id}>
              {w.name}
            </option>
          ))}
        </select>

        <div className="ws-top-actions">
          <ThemeSwitch theme={theme} onChange={onTheme} />
          <button className="icon-btn" type="button" title="演示指南" aria-label="演示指南" onClick={onOpenGuide}>
            <IconBook width={17} height={17} />
          </button>
          <button className="icon-btn" type="button" title="重置演示数据" aria-label="重置演示数据" onClick={onReset}>
            <IconRefresh width={17} height={17} />
          </button>
        </div>
      </header>

      <div className={`ws-grid tab-${mobileTab}`}>
        <aside className={`ws-side ${mobileTab === "world" ? "is-mobile-active" : ""}`} aria-label="世界信息与角色">
          <button className="back-link" type="button" onClick={onExit}>
            <IconArrowLeft width={15} height={15} />
            全部世界
          </button>

          <div className="side-cover">
            <WorldArt world={world} />
            <span className="side-genre">{world.genre}</span>
          </div>
          <h1 className="side-title">{world.name}</h1>
          <p className="side-tagline">{world.tagline}</p>
          <p className="side-desc">{world.description}</p>
          <blockquote className="side-quote">{world.quote}</blockquote>

          <div className="side-section-label">
            <span>世界里的人</span>
            <em>{world.characters.length} 位 · 支持群聊</em>
          </div>
          <div className="char-list">
            <button
              type="button"
              className={`char-item group-entry ${isGroup ? "is-on" : ""}`}
              aria-pressed={isGroup}
              onClick={() => onChatModeChange("group")}
            >
              <span className="char-avatar group-avatar">
                <IconUsers width={15} height={15} />
              </span>
              <span className="char-info">
                <b>全员群聊</b>
                <em>{world.characters.map((c) => c.name).join("、")} 同场</em>
                {isGroup && <p>所有角色都会接你的话，各自按人物性格回应</p>}
              </span>
              {isGroup && <span className="char-live">群聊中</span>}
            </button>

            {world.characters.map((ch) => {
              const active = !isGroup && ch.id === character.id;
              return (
                <button
                  key={ch.id}
                  type="button"
                  className={`char-item ${active ? "is-on" : ""}`}
                  style={{ ["--ch-color" as string]: ch.color }}
                  aria-pressed={active}
                  onClick={() => {
                    onCharacterChange(ch.id);
                    setMobileTab("chat");
                  }}
                >
                  <span className="char-avatar" style={{ background: ch.color }}>
                    {ch.initial}
                  </span>
                  <span className="char-info">
                    <b>{ch.name}</b>
                    <em>{ch.role}</em>
                    {active && <p>{ch.personality}</p>}
                  </span>
                  {active && <span className="char-live">对话中</span>}
                </button>
              );
            })}
          </div>

          <div className="side-dev-note">
            <i />
            <span>CYSJ 角色扮演 Agent 正在开发打磨中 · 支持单人 / 多人群聊与自定义模型密钥</span>
          </div>
        </aside>

        <main className={`ws-chat ${mobileTab === "chat" ? "is-mobile-active" : ""}`} aria-label="角色对话">
          <div className="chat-head">
            <div className="chat-who">
              {isGroup ? (
                <span className="chat-avatar group-avatar">
                  <IconUsers width={17} height={17} />
                </span>
              ) : (
                <span className="chat-avatar" style={{ background: character.color }}>
                  {character.initial}
                </span>
              )}
              <div>
                <b>{isGroup ? `${world.name} · 群聊` : character.name}</b>
                <em>
                  {isGroup
                    ? `${world.characters.map((c) => c.name).join(" / ")} · ${world.characters.length} 人在场`
                    : `${character.role} · ${world.name}`}
                </em>
              </div>
            </div>
            <div className="chat-tools">
              <span className="dev-pill" title="CYSJ 正在开发打磨中，当前为可交互演示版">
                <i />
                开发打磨中
              </span>
              <div className="mode-switch" role="tablist" aria-label="对话模式">
                <button
                  type="button"
                  role="tab"
                  aria-selected={!isGroup}
                  className={!isGroup ? "is-on" : ""}
                  onClick={() => onChatModeChange("single")}
                >
                  单人
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={isGroup}
                  className={isGroup ? "is-on" : ""}
                  onClick={() => onChatModeChange("group")}
                >
                  群聊
                </button>
              </div>
              <label className="model-picker" title={activeModel.note}>
                <span className="model-picker-label">模型</span>
                <select
                  className="model-select"
                  aria-label="选择角色扮演模型"
                  value={modelSettings.activeId}
                  onChange={(e) => onModelChange(e.target.value)}
                >
                  {MODELS.map((m) => (
                    <option key={m.id} value={m.id}>
                      {getModelLabel(modelSettings, m.id)}（{m.kind === "demo" ? "演示模型" : isModelReady(modelSettings, m.id) ? "已配置" : "需密钥"}）
                    </option>
                  ))}
                </select>
              </label>
              <button
                className="icon-btn model-set-btn"
                type="button"
                title="模型与密钥设置"
                aria-label="模型与密钥设置"
                onClick={() => onOpenModelSettings()}
              >
                <IconSettings width={16} height={16} />
              </button>
            </div>
          </div>

          <div className="mobile-char-row" aria-label="切换角色与对话模式">
            <button
              type="button"
              className={`mobile-char group-mobile-char ${isGroup ? "is-on" : ""}`}
              onClick={() => onChatModeChange("group")}
            >
              <i className="group-avatar">
                <IconUsers width={12} height={12} />
              </i>
              群聊
            </button>
            {world.characters.map((ch) => (
              <button
                key={ch.id}
                type="button"
                className={`mobile-char ${!isGroup && ch.id === character.id ? "is-on" : ""}`}
                onClick={() => onCharacterChange(ch.id)}
              >
                <i style={{ background: ch.color }}>{ch.initial}</i>
                {ch.name}
              </button>
            ))}
          </div>

          <div className="messages" ref={messagesRef} aria-live="polite">
            {messages.map((msg) => {
              const linkedCard = msg.cardId ? cards.find((c) => c.id === msg.cardId) : undefined;
              const isAssistant = msg.role === "assistant";
              const speaker = isGroup ? speakerOf(msg) : character;
              return (
                <div
                  key={msg.id}
                  className={`msg-row ${isAssistant ? "assistant" : "user"} ${isGroup ? "is-group" : ""}`}
                >
                  {isAssistant && (
                    <span className="msg-avatar" style={{ background: speaker.color }}>
                      {speaker.initial}
                    </span>
                  )}
                  <div className="msg-content">
                    {isGroup && <span className="msg-speaker">{isAssistant ? speaker.name : "你"}</span>}
                    <div className="msg-bubble">
                      {isAssistant ? (
                        <Typewriter
                          text={msg.text}
                          animate={msg.id === animatedMessageId}
                          onDone={onAnimationDone}
                        />
                      ) : (
                        msg.text
                      )}
                    </div>
                    {linkedCard && (
                      <button className="msg-card-link" type="button" onClick={() => viewCard(linkedCard.id)}>
                        <span className="msg-card-ic">{CARD_TYPE_META[linkedCard.type].icon}</span>
                        <span>
                          <em>已收进设定集 · {CARD_TYPE_META[linkedCard.type].label}</em>
                          <b>{linkedCard.title}</b>
                        </span>
                        <span className="msg-card-go">查看</span>
                      </button>
                    )}
                    <span className="msg-time">{formatTime(msg.createdAt)}</span>
                  </div>
                </div>
              );
            })}
            {thinking && (
              <div className="msg-row assistant is-group">
                {isGroup ? (
                  <span className="msg-avatar group-avatar">
                    <IconUsers width={15} height={15} />
                  </span>
                ) : (
                  <span className="msg-avatar" style={{ background: typingSpeaker.color }}>
                    {typingSpeaker.initial}
                  </span>
                )}
                <div className="msg-content">
                  {isGroup && (
                    <span className="msg-speaker">
                      {world.characters.map((c) => c.name).join("、")} 正在输入…
                    </span>
                  )}
                  <div
                    className="msg-bubble typing"
                    aria-label={
                      isGroup
                        ? `${world.characters.map((c) => c.name).join("、")} 正在输入`
                        : `${typingSpeaker.name} 正在输入（${modelLabel}）`
                    }
                  >
                    <i /><i /><i />
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="composer-wrap">
            <div className="suggestions" aria-label="预设追问">
              {suggestions.slice(0, 3).map((s) => (
                <button
                  key={s}
                  type="button"
                  className="suggestion-chip"
                  disabled={thinking}
                  onClick={() => submit(s)}
                >
                  {s}
                </button>
              ))}
            </div>
            <div className="composer">
              <textarea
                ref={inputRef}
                rows={1}
                value={input}
                placeholder={
                  isGroup
                    ? `在群聊里对${world.characters.map((c) => c.name).join("、")}说点什么…`
                    : `对${character.name}说点什么，或点上面的追问…`
                }
                aria-label="输入消息"
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    submit();
                  }
                }}
              />
              <button
                className="send-btn"
                type="button"
                aria-label="发送"
                disabled={!input.trim() || thinking}
                onClick={() => submit()}
              >
                <IconSend width={17} height={17} />
              </button>
            </div>
            <p className="composer-hint">
              {isGroup ? `群聊模式 · ${world.characters.map((c) => c.name).join(" / ")} 同场` : `当前模型：${modelLabel}（${modelTag}）`}
              {activeModel.kind === "api" && !modelReady ? " · 未配置密钥，暂由演示模型回复" : ""}
              {" · "}Enter 发送 · Shift + Enter 换行 · 数据仅保存在本机
            </p>
          </div>
        </main>

        <aside className={`ws-cards ${mobileTab === "cards" ? "is-mobile-active" : ""}`} aria-label="设定集">
          <div className="cards-head">
            <div>
              <span className="cards-kicker">STORY CARDS</span>
              <h2>
                设定集 <em>{worldCards.length}</em>
              </h2>
            </div>
            <button className="btn btn-primary btn-xs" type="button" onClick={onAddCard} title="从当前对话生成一张设定卡">
              <IconPlus width={14} height={14} />
              从对话提炼
            </button>
          </div>

          <div className="card-filters" role="tablist" aria-label="筛选设定卡">
            {FILTERS.map((f) => {
              const count = f.id === "all" ? worldCards.length : worldCards.filter((c) => c.type === f.id).length;
              return (
                <button
                  key={f.id}
                  type="button"
                  role="tab"
                  aria-selected={cardFilter === f.id}
                  className={`filter-pill ${cardFilter === f.id ? "is-on" : ""}`}
                  onClick={() => setCardFilter(f.id)}
                >
                  {f.label}
                  <span>{count}</span>
                </button>
              );
            })}
          </div>

          <div className="cards-list">
            {visibleCards.length === 0 ? (
              <div className="cards-empty">
                <span>◇</span>
                <b>这一类还没有卡片</b>
                <p>换个筛选，或者点「从对话提炼」生成一张。</p>
              </div>
            ) : (
              visibleCards.map((card) => {
                const meta = CARD_TYPE_META[card.type];
                const expanded = openCardId === card.id;
                return (
                  <article
                    key={card.id}
                    className={`story-card ${freshCardId === card.id ? "is-fresh" : ""} ${expanded ? "is-expanded" : ""}`}
                  >
                    <div className="story-card-top">
                      <span className={`card-type type-${card.type}`}>
                        {meta.icon} {meta.label}
                      </span>
                      <div className="story-card-tools">
                        <button
                          type="button"
                          className="tiny-btn"
                          aria-label={expanded ? "收起卡片" : "展开卡片"}
                          title={expanded ? "收起" : "展开"}
                          onClick={() => setOpenCardId(expanded ? null : card.id)}
                        >
                          {expanded ? "收起" : "展开"}
                        </button>
                        <button
                          type="button"
                          className="tiny-btn danger"
                          aria-label={`删除${card.title}`}
                          title="删除卡片"
                          onClick={() => onDeleteCard(card.id)}
                        >
                          <IconTrash width={13} height={13} />
                        </button>
                      </div>
                    </div>
                    <h3>{card.title}</h3>
                    <p className="story-card-body">{card.body}</p>
                    <div className="story-card-foot">
                      <div className="story-card-tags">
                        {card.tags.slice(0, 4).map((tag) => (
                          <span key={tag}>{tag}</span>
                        ))}
                      </div>
                      {card.characterId && (
                        <em className="story-card-from">
                          {world.characters.find((c) => c.id === card.characterId)?.name ?? "世界"}
                        </em>
                      )}
                    </div>
                  </article>
                );
              })
            )}
          </div>

          <div className="cards-export">
            <button className="btn btn-export" type="button" onClick={onExportMarkdown} disabled={!worldCards.length}>
              <IconDownload width={15} height={15} />
              下载 Markdown
            </button>
            <button className="btn btn-ghost btn-sm" type="button" onClick={onCopyJson} disabled={!worldCards.length}>
              <IconCopy width={15} height={15} />
              复制 JSON
            </button>
          </div>
        </aside>
      </div>

      <nav className="mobile-nav" aria-label="工作区导航">
        <button
          type="button"
          className={mobileTab === "world" ? "is-on" : ""}
          onClick={() => setMobileTab("world")}
        >
          <IconCompass width={19} height={19} />
          世界
        </button>
        <button
          type="button"
          className={mobileTab === "chat" ? "is-on" : ""}
          onClick={() => setMobileTab("chat")}
        >
          <IconChat width={19} height={19} />
          对话
        </button>
        <button
          type="button"
          className={mobileTab === "cards" ? "is-on" : ""}
          onClick={() => setMobileTab("cards")}
        >
          <IconCards width={19} height={19} />
          设定集
          {worldCards.length > 0 && <span className="nav-badge">{worldCards.length}</span>}
        </button>
      </nav>
    </div>
  );
}