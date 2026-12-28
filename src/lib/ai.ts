import type { AIReply, CardDraft, Character, Message, World } from "../types";

const provider = (import.meta.env.VITE_AI_PROVIDER ?? "mock").toLowerCase();
const apiBase = (import.meta.env.VITE_AI_API_BASE ?? "").replace(/\/$/, "");
const apiKey = import.meta.env.VITE_AI_API_KEY ?? "";
const apiModel = import.meta.env.VITE_AI_MODEL ?? "";

export const isMockMode = !(provider === "api" && apiBase && apiKey && apiModel);

export interface ReplyRequest {
  world: World;
  character: Character;
  history: Message[];
  userText: string;
}

interface WorldScript {
  facts: string[];
  cards: Array<{ title: string; body: string; tags: string[] }>;
}

const SCRIPTS: Record<string, Record<string, WorldScript>> = {
  "mist-harbor": {
    linwu: {
      facts: [
        "师傅把钟楼钥匙藏在修表台第三层抽屉里，可那把锁最近有新的划痕。",
        "钟楼里的齿轮比正常的少一枚，缺口刚好能放进一枚船锚徽章。",
        "我昨晚听见齿轮里有人说话，只有三个字：别开灯。",
      ],
      cards: [
        {
          title: "林雾的发现：少一枚的齿轮",
          body: "钟楼机芯里少了一枚齿轮，缺口形状与港口旧船锚徽章吻合。林雾怀疑师傅知道缺失的零件在哪，但她更害怕的是：齿轮转动时，里面传出过“别开灯”的低语。",
          tags: ["角色线", "钟楼", "线索"],
        },
        {
          title: "场景设定：顶层停摆的指针",
          body: "钟楼顶层的大钟停在 23:48，十二年来无人敢碰。只有林雾发现，指针背面刻着一串船名，而最后一个名字被人用刀刮掉了。",
          tags: ["场景", "钟楼", "线索"],
        },
      ],
    },
    "mr-berth": {
      facts: [
        "十二年前那艘船叫“白鹭号”，船票是单程的，乘客名单上却多出一个人。",
        "钟楼顶层的门需要两把钥匙：一把在钟表匠手里，一把在潮水退到最低的地方。",
        "码头上真正值钱的不是货，是别人以为没人记得的旧账。",
      ],
      cards: [
        {
          title: "情报：白鹭号的单程船票",
          body: "十二年前“白鹭号”没有进港。泊先生手里却有一张明晚的返程票，票面乘客栏是空的。他愿意用这张票换一件东西：钟楼顶层那只停在 23:48 的大钟摆。",
          tags: ["剧情钩子", "白鹭号", "交易"],
        },
        {
          title: "势力设定：港口的“旧账人”",
          body: "泊先生不是一个人，而是一群替港城保管秘密的人。他们不收金币，只收“从没告诉过别人的秘密”。每收一条，就写进一本不存在的账本。",
          tags: ["势力", "泊先生", "港口"],
        },
      ],
    },
  },
  "star-orbit": {
    noah: {
      facts: [
        "第 46 次记录里，那颗星在照片上是空白的，但纸质记录本上有一块被橡皮擦破的痕迹。",
        "旧天文台的穹顶只能在 21:07 打开，其他时间门禁会显示“无此房间”。",
        "观测社的第三个人，在三个月前突然退社，所有人都忘了他的名字。",
      ],
      cards: [
        {
          title: "观测社：被抹掉的第三个人",
          body: "观测社原本有四个人。三个月前，其中一个人退社后，所有照片和名单里都找不到他的痕迹。诺亚坚持自己记得他，但连名字都说不出来。",
          tags: ["角色线", "观测社", "谜团"],
        },
        {
          title: "规则设定：21:07 的星图",
          body: "第 47 颗星只在 21:07 出现，且无法被相机记录。看过它的人会保留一段“被借走的记忆”，第二天需要用一个相同长度的记忆去偿还。",
          tags: ["核心规则", "星图", "记忆"],
        },
      ],
    },
    nanami: {
      facts: [
        "信号里除了她的名字，还有一段倒放的校歌，歌词被改成了一句坐标。",
        "七海转来之前，旧电台就已经收到过同样的呼号，只是一直没人回应。",
        "她口袋里有一张天文台的借阅卡，日期写在下周。",
      ],
      cards: [
        {
          title: "七海的秘密：提前写好的借阅卡",
          body: "七海随身带着一张旧天文台借阅卡，登记日期是下周三，而借阅人一栏写着“观测社全体”。她说自己只是捡到的，但卡上的签名还没有干。",
          tags: ["角色线", "七海", "时间异常"],
        },
        {
          title: "信号文本：倒放的校歌",
          body: "七海截获的电台信号重复四十七遍：“别让她看见 21:07。”背景里的下课铃比现实早了一天，歌词被改写成一组指向旧天文台的坐标。",
          tags: ["线索", "电台", "时空"],
        },
      ],
    },
  },
  "long-night-inn": {
    adeng: {
      facts: [
        "我的灯照不出没有影子的人，可昨晚来的那位客人，影子比灯还亮。",
        "每根灯芯都对应一个没讲完的故事，最粗的那根，是白老板的。",
        "天亮不是等来的，是有人把故事讲完之后，自己推开的。",
      ],
      cards: [
        {
          title: "阿灯：不灭的灯与空白的影子",
          body: "阿灯的灯从不熄灭，也照不出她自己的影子。每讲完一个住客的故事，灯里就会多出一根灯芯；唯独最粗的那根，始终没有名字。",
          tags: ["角色线", "阿灯", "灯芯"],
        },
        {
          title: "场景设定：长夜客栈的规则",
          body: "客栈没有钟，只有灯。鸡鸣前讲完故事的住客可以推门离开；没讲完的人会留在客栈，成为下一盏灯的灯芯。白老板的账本上，每个名字后都空着一行。",
          tags: ["核心规则", "客栈", "门"],
        },
      ],
    },
    "boss-bai": {
      facts: [
        "上一个没讲完故事的人，现在每天替客栈擦同一张桌子，已经擦了九年。",
        "门后不是家，是每个人进门时丢掉的那句话。",
        "客栈开了多久没有人记得，但账本第一页的墨迹还没干。",
      ],
      cards: [
        {
          title: "白老板：账本第一页",
          body: "客栈的账本从不写字，只画灯。第一页只有一盏灯，灯下空着一行名字。白老板说那是留给“下一个把故事讲完的人”的。",
          tags: ["角色线", "白老板", "账本"],
        },
        {
          title: "门后的真相：丢掉的那句话",
          body: "推开客栈的门，不会回到山路，而会听见自己进门时咽回去的那句话。只有把它说完，门才会真正通向天亮。",
          tags: ["核心设定", "门", "真相"],
        },
      ],
    },
  },
};

function pickScript(worldId: string, characterId: string): WorldScript {
  return (
    SCRIPTS[worldId]?.[characterId] ?? {
      facts: ["空气里有种说不清的熟悉感，像一段被反复做过的梦。"],
      cards: [
        {
          title: "新的故事线索",
          body: "一段尚未说完的对话，正在把两个原本不相干的人拉到同一条线索上。",
          tags: ["线索"],
        },
      ],
    }
  );
}

function cardFor(
  world: World,
  character: Character,
  userText: string,
  history: Message[],
  turn: number,
): CardDraft | undefined {
  const wantsCard = /(写进|设定|记录|生成|整理|卡片|剧情|大纲|总结|提炼)/.test(userText);
  const firstExchange = turn >= 2;
  if (!wantsCard && !(firstExchange && turn % 2 === 0)) return undefined;

  const script = pickScript(world.id, character.id);
  const seed = Array.from(userText).reduce((n, ch) => n + ch.charCodeAt(0), history.length);
  const pick = script.cards[seed % script.cards.length];
  const clue = userText.replace(/\s+/g, " ").slice(0, 46);
  const body = wantsCard
    ? `${pick.body} 这段对话把话题推向了「${clue || world.name}」，可以作为后续展开的起点。`
    : pick.body;

  return {
    type: wantsCard && /(剧情|大纲|开场)/.test(userText) ? "plot" : "setting",
    title: pick.title,
    body,
    tags: Array.from(new Set([...pick.tags, world.genre.split(" · ")[0]])),
  };
}

function mockReply(req: ReplyRequest): AIReply {
  const { world, character, history, userText } = req;
  const script = pickScript(world.id, character.id);
  const userTurns = history.filter((m) => m.role === "user").length + 1;
  const text = userText.toLowerCase();

  let factIndex = (history.length + userText.length) % script.facts.length;
  if (/(为什么|原因|真相|隐瞒|秘密)/.test(text)) factIndex = 0;
  if (/(哪|谁|哪里|去哪|怎么去|带我去)/.test(text)) factIndex = Math.min(1, script.facts.length - 1);
  if (/(然后|接下来|怎么办|帮我)/.test(text)) factIndex = script.facts.length - 1;

  const opener =
    userTurns <= 1
      ? ""
      : /(谢谢|好|行|可以)/.test(text) && text.length <= 4
        ? "那就这么定了。"
        : "你问到点子上了。";

  const fact = script.facts[factIndex];
  const question = /[?？]$/.test(userText) ? "" : "你打算先查哪一边？";
  const replyText = `${opener}${fact}${question}`.trim();

  const suggestions = [
    character.suggestions[(userTurns + factIndex) % character.suggestions.length],
    character.suggestions[(userTurns + factIndex + 1) % character.suggestions.length],
    `把刚才这段整理成设定卡`,
  ];

  return {
    text: replyText,
    card: cardFor(world, character, userText, history, userTurns),
    suggestions: Array.from(new Set(suggestions)),
  };
}

async function remoteReply(req: ReplyRequest): Promise<AIReply> {
  const recent = req.history.slice(-8).map((m) => ({
    role: m.role,
    content: m.text,
  }));
  const system = [
    `你正在扮演《${req.world.name}》里的角色「${req.character.name}」（${req.character.role}）。`,
    `世界观：${req.world.description}`,
    `角色性格：${req.character.personality}`,
    "用简短、有画面感的中文回应，不超过 80 字。",
    '只返回 JSON：{"text":"回复","card":{"type":"setting|plot|quote","title":"标题","body":"卡片内容","tags":["标签"]}或null,"suggestions":["追问1","追问2"]}',
  ].join("\n");

  const res = await fetch(`${apiBase}/chat/completions`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: apiModel,
      temperature: 0.8,
      response_format: { type: "json_object" },
      messages: [{ role: "system", content: system }, ...recent, { role: "user", content: req.userText }],
    }),
  });
  if (!res.ok) throw new Error(`AI API ${res.status}`);
  const data = (await res.json()) as { choices?: Array<{ message?: { content?: string } }> };
  const raw = data.choices?.[0]?.message?.content;
  if (!raw) throw new Error("AI 返回为空");
  const parsed = JSON.parse(raw) as Partial<AIReply>;
  return {
    text: typeof parsed.text === "string" && parsed.text.trim() ? parsed.text.trim() : mockReply(req).text,
    card: parsed.card ?? undefined,
    suggestions: Array.isArray(parsed.suggestions) && parsed.suggestions.length ? parsed.suggestions.slice(0, 3) : mockReply(req).suggestions,
  };
}

export async function generateReply(req: ReplyRequest): Promise<AIReply> {
  if (!isMockMode) {
    try {
      return await remoteReply(req);
    } catch (error) {
      console.warn("[CYSJ] 真实 AI 暂不可用，已回退到模拟回复", error);
    }
  }
  await new Promise((resolve) => setTimeout(resolve, 520 + Math.random() * 380));
  return mockReply(req);
}

export function generateCardFromHistory(world: World, character: Character, history: Message[]): CardDraft {
  const lastUser = [...history].reverse().find((m) => m.role === "user")?.text ?? world.tagline;
  const script = pickScript(world.id, character.id);
  const pick = script.cards[history.length % script.cards.length];
  return {
    type: "setting",
    title: pick.title,
    body: `${pick.body}（提炼自 ${character.name} 的对话：「${lastUser.replace(/\s+/g, " ").slice(0, 38)}」）`,
    tags: Array.from(new Set([...pick.tags, "对话提炼"])),
  };
}