import { buildSeedConversations, CARD_TYPE_META, SEED_CARDS, WORLDS } from "../data/worlds";
import { DEFAULT_MODEL_ID, defaultModelSettings, getModel } from "../data/models";
import type { ChatMode, Message, ModelSettings, PersistedState, StoryCard, ThemeId } from "../types";

const STORAGE_KEY = "cysj-world-demo:v3";
const VERSION = 3;

export function createInitialState(): PersistedState {
  return {
    version: VERSION,
    activeWorldId: null,
    lastWorldId: null,
    activeCharacterId: null,
    chatMode: "single",
    conversations: buildSeedConversations(),
    cards: SEED_CARDS,
    theme: "night",
    modelSettings: defaultModelSettings(),
    lastVisitedAt: Date.now(),
  };
}

function isTheme(value: unknown): value is ThemeId {
  return value === "night" || value === "white" || value === "black";
}

function isChatMode(value: unknown): value is ChatMode {
  return value === "single" || value === "group";
}

function loadModelSettings(value: unknown): ModelSettings {
  const fallback = defaultModelSettings();
  if (!value || typeof value !== "object") return fallback;
  const raw = value as Partial<ModelSettings>;
  const activeId = getModel(raw.activeId).id;
  const profiles: ModelSettings["profiles"] = {};
  if (raw.profiles && typeof raw.profiles === "object") {
    for (const [id, profile] of Object.entries(raw.profiles)) {
      if (!profile || typeof profile !== "object") continue;
      const p = profile as unknown as Record<string, unknown>;
      profiles[id] = {
        baseUrl: typeof p.baseUrl === "string" ? p.baseUrl : "",
        model: typeof p.model === "string" ? p.model : "",
        apiKey: typeof p.apiKey === "string" ? p.apiKey : "",
        name: typeof p.name === "string" ? p.name : "",
      };
    }
  }
  return { activeId: activeId || DEFAULT_MODEL_ID, profiles };
}

export function loadState(): PersistedState {
  const fallback = createInitialState();
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as Partial<PersistedState>;
    if (parsed.version !== VERSION) return fallback;

    const conversations: Record<string, Message[]> = { ...fallback.conversations };
    if (parsed.conversations && typeof parsed.conversations === "object") {
      for (const [key, messages] of Object.entries(parsed.conversations)) {
        if (Array.isArray(messages) && messages.every((m) => m && typeof m.text === "string")) {
          conversations[key] = messages as Message[];
        }
      }
    }

    const cards = Array.isArray(parsed.cards)
      ? parsed.cards.filter((c): c is StoryCard => Boolean(c && typeof c.title === "string" && typeof c.body === "string"))
      : fallback.cards;

    const worldId = WORLDS.some((w) => w.id === parsed.activeWorldId) ? (parsed.activeWorldId as string) : null;
    const lastWorldId = WORLDS.some((w) => w.id === parsed.lastWorldId) ? (parsed.lastWorldId as string) : worldId;
    return {
      version: VERSION,
      activeWorldId: worldId,
      lastWorldId,
      activeCharacterId: typeof parsed.activeCharacterId === "string" ? parsed.activeCharacterId : null,
      chatMode: isChatMode(parsed.chatMode) ? parsed.chatMode : "single",
      conversations,
      cards,
      theme: isTheme(parsed.theme) ? parsed.theme : "night",
      modelSettings: loadModelSettings(parsed.modelSettings),
      lastVisitedAt: typeof parsed.lastVisitedAt === "number" ? parsed.lastVisitedAt : Date.now(),
    };
  } catch {
    return fallback;
  }
}

export function saveState(state: PersistedState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...state, lastVisitedAt: Date.now() }));
  } catch {
    // 隐私模式下 localStorage 不可用时，仍保证页面可演示
  }
}

export function conversationKey(worldId: string, characterId: string): string {
  return `${worldId}:${characterId}`;
}

export function groupConversationKey(worldId: string): string {
  return `${worldId}:group`;
}

export function downloadFile(filename: string, content: string, type: string): void {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

export function cardsToMarkdown(cards: StoryCard[], worldName: string): string {
  const lines = [
    `# ${worldName} · 设定集`,
    "",
    `> 由次元世界 CYSJ · 角色扮演 Agent 演示版导出 · ${new Date().toLocaleString("zh-CN")}`,
    "",
  ];
  for (const card of cards) {
    const meta = CARD_TYPE_META[card.type];
    lines.push(`## ${meta.icon} ${meta.label}｜${card.title}`);
    lines.push("");
    lines.push(card.body);
    lines.push("");
    if (card.tags.length) lines.push(`标签：${card.tags.join(" / ")}`);
    lines.push("");
  }
  return lines.join("\n");
}

export async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    try {
      const area = document.createElement("textarea");
      area.value = text;
      area.style.position = "fixed";
      area.style.opacity = "0";
      document.body.appendChild(area);
      area.select();
      const ok = document.execCommand("copy");
      area.remove();
      return ok;
    } catch {
      return false;
    }
  }
}
