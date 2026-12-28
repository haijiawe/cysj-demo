export type ThemeId = "night" | "white" | "black";

export type CardType = "setting" | "plot" | "quote";

export type WorldArtKind =
  | "journey"
  | "three-kingdoms"
  | "water-margin"
  | "red-chamber"
  | "wuxia"
  | "mystery"
  | "scifi"
  | "fantasy";

export type WorldCategory = "四大名著" | "武侠" | "悬疑" | "科幻" | "西幻";

export interface Character {
  id: string;
  name: string;
  role: string;
  initial: string;
  color: string;
  personality: string;
  greeting: string;
  /** 种子对话里角色的第一条回复 */
  seedAnswer: string;
  suggestions: string[];
}

export interface World {
  id: string;
  name: string;
  tagline: string;
  genre: string;
  category: WorldCategory;
  description: string;
  quote: string;
  colors: {
    from: string;
    to: string;
    accent: string;
  };
  art: WorldArtKind;
  characters: Character[];
  suggestions: string[];
}

export interface Message {
  id: string;
  role: "user" | "assistant";
  text: string;
  createdAt: number;
  cardId?: string;
}

export interface StoryCard {
  id: string;
  worldId: string;
  characterId?: string;
  type: CardType;
  title: string;
  body: string;
  tags: string[];
  createdAt: number;
}

export interface CardDraft {
  type: CardType;
  title: string;
  body: string;
  tags: string[];
}

export interface AIReply {
  text: string;
  card?: CardDraft;
  suggestions: string[];
}

export interface PersistedState {
  version: number;
  activeWorldId: string | null;
  lastWorldId: string | null;
  activeCharacterId: string | null;
  conversations: Record<string, Message[]>;
  cards: StoryCard[];
  theme: ThemeId;
  modelId: string;
  lastVisitedAt: number;
}
