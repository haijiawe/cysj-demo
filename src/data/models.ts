export interface ModelOption {
  id: string;
  name: string;
  vendor: string;
  tag: "演示模型" | "接入中";
  note: string;
}

export const MODELS: ModelOption[] = [
  {
    id: "cysj-rp-1",
    name: "CYSJ-RP-1",
    vendor: "次元世界",
    tag: "演示模型",
    note: "内置角色扮演演示模型，可直接对话体验",
  },
  {
    id: "doubao-rp",
    name: "豆包 · 角色扮演",
    vendor: "字节跳动",
    tag: "接入中",
    note: "真实模型接口正在打磨，当前由演示模型模拟回复",
  },
  {
    id: "deepseek-rp",
    name: "DeepSeek · 角色扮演",
    vendor: "深度求索",
    tag: "接入中",
    note: "真实模型接口正在打磨，当前由演示模型模拟回复",
  },
  {
    id: "gpt-rp",
    name: "GPT-4o · 角色扮演",
    vendor: "OpenAI",
    tag: "接入中",
    note: "真实模型接口正在打磨，当前由演示模型模拟回复",
  },
];

export const DEFAULT_MODEL_ID = MODELS[0].id;

export function getModel(id: string | null | undefined): ModelOption {
  return MODELS.find((m) => m.id === id) ?? MODELS[0];
}
