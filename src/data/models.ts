import type { ModelProfile, ModelSettings } from "../types";

export interface ModelOption {
  id: string;
  name: string;
  vendor: string;
  kind: "demo" | "api";
  tag: "演示模型" | "需配置" | "已配置";
  note: string;
  baseUrl?: string;
  defaultModel?: string;
  modelPlaceholder?: string;
  keyPlaceholder?: string;
}

export const MODELS: ModelOption[] = [
  {
    id: "cysj-rp-1",
    name: "CYSJ-RP-1",
    vendor: "次元世界",
    kind: "demo",
    tag: "演示模型",
    note: "内置角色扮演演示模型，无需密钥，可直接对话体验",
  },
  {
    id: "doubao",
    name: "豆包",
    vendor: "字节跳动 · 火山方舟",
    kind: "api",
    tag: "需配置",
    note: "填写方舟 API Key 与模型 / 推理接入点 ID 后直连真实模型",
    baseUrl: "https://ark.cn-beijing.volces.com/api/v3",
    defaultModel: "",
    modelPlaceholder: "例如 doubao-seed-1-6-250615 或你的接入点 ID",
    keyPlaceholder: "填写火山方舟 API Key",
  },
  {
    id: "deepseek",
    name: "DeepSeek",
    vendor: "深度求索",
    kind: "api",
    tag: "需配置",
    note: "填写 DeepSeek API Key 后直连真实模型",
    baseUrl: "https://api.deepseek.com/v1",
    defaultModel: "deepseek-chat",
    keyPlaceholder: "填写 DeepSeek API Key",
  },
  {
    id: "openai",
    name: "GPT-4o mini",
    vendor: "OpenAI",
    kind: "api",
    tag: "需配置",
    note: "填写 OpenAI API Key 后直连真实模型",
    baseUrl: "https://api.openai.com/v1",
    defaultModel: "gpt-4o-mini",
    keyPlaceholder: "填写 OpenAI API Key",
  },
  {
    id: "custom",
    name: "自定义模型",
    vendor: "OpenAI 兼容接口",
    kind: "api",
    tag: "需配置",
    note: "自定义显示名称、API 地址、模型 ID 与密钥",
    baseUrl: "",
    defaultModel: "",
    modelPlaceholder: "填写模型 ID，例如 my-model",
    keyPlaceholder: "填写接口 API Key",
  },
];

export const DEFAULT_MODEL_ID = MODELS[0].id;

export function getModel(id: string | null | undefined): ModelOption {
  return MODELS.find((m) => m.id === id) ?? MODELS[0];
}

export function defaultModelSettings(): ModelSettings {
  return { activeId: DEFAULT_MODEL_ID, profiles: {} };
}

export function getProfile(settings: ModelSettings, id: string): ModelProfile {
  const option = getModel(id);
  const saved = settings.profiles[id];
  return {
    baseUrl: saved?.baseUrl ?? option.baseUrl ?? "",
    model: saved?.model ?? option.defaultModel ?? "",
    apiKey: saved?.apiKey ?? "",
    name: saved?.name ?? "",
  };
}

export function isModelReady(settings: ModelSettings, id: string): boolean {
  const option = getModel(id);
  if (option.kind === "demo") return true;
  const profile = getProfile(settings, id);
  return Boolean(profile.baseUrl.trim() && profile.model.trim() && profile.apiKey.trim());
}

export function getModelLabel(settings: ModelSettings, id: string): string {
  const option = getModel(id);
  if (option.kind === "demo") return option.name;
  const profile = getProfile(settings, id);
  const customName = (profile.name ?? "").trim();
  if (id === "custom" && customName) return customName;
  return option.name;
}

export function getModelTag(settings: ModelSettings, id: string): string {
  const option = getModel(id);
  if (option.kind === "demo") return "演示模型";
  return isModelReady(settings, id) ? "已配置" : "需配置";
}

export function resolveModel(settings: ModelSettings, id: string) {
  const option = getModel(id);
  const profile = getProfile(settings, id);
  return {
    id: option.id,
    name: getModelLabel(settings, option.id),
    kind: option.kind,
    baseUrl: profile.baseUrl.trim().replace(/\/$/, ""),
    model: profile.model.trim(),
    apiKey: profile.apiKey.trim(),
    configured: isModelReady(settings, option.id),
  };
}