import type { CardType, StoryCard, World } from "../types";

export const WORLDS: World[] = [
  {
    id: "mist-harbor",
    name: "雾港钟楼",
    tagline: "潮水每天涨落两次，钟声只响一次。",
    genre: "蒸汽奇幻 · 悬疑",
    description:
      "这座港城的钟楼已经停摆十二年。可昨夜零点，所有人都听见了一声钟响。更奇怪的是，城里没有人记得钟楼原本为谁而建。",
    quote: "钟不是用来报时的，是用来提醒这座城别忘了什么。",
    colors: { from: "#0d2b33", to: "#16212b", accent: "#e8b878" },
    art: "harbor",
    characters: [
      {
        id: "linwu",
        name: "林雾",
        role: "钟表匠学徒",
        initial: "雾",
        color: "#e8b878",
        personality: "说话很轻，习惯先观察再开口；能听见齿轮里的低语，却不敢告诉师傅。",
        greeting:
          "你终于来了。钟楼昨晚又自己响了一声，师傅却只说“风大”。可我检查过，发条是凉的。",
        suggestions: ["昨晚的钟声有什么异常？", "你师傅在隐瞒什么？", "带我去钟楼顶层看看"],
      },
      {
        id: "mr-berth",
        name: "泊先生",
        role: "港口情报贩子",
        initial: "泊",
        color: "#7fd8c8",
        personality: "记得每一条船的名字，也记得每一个人的欠债。习惯用玩笑掩盖戒心。",
        greeting:
          "问路可以，问钟楼得加钱。别紧张，我这儿不收金币，只收一个你从没告诉过别人的秘密。",
        suggestions: ["钟楼的传闻值什么价？", "你见过停摆前的钟吗？", "码头上最近少了什么人？"],
      },
    ],
    suggestions: ["查一下钟楼的旧档案", "去码头找泊先生", "把林雾的发现写进设定"],
  },
  {
    id: "star-orbit",
    name: "星轨学园",
    tagline: "每晚 21:07，旧天文台多出一颗星。",
    genre: "青春科幻 · 轻悬疑",
    description:
      "临海高中的旧天文台早已封闭，但观测社的三个人发现：每晚 21:07，穹顶的星图都会多出一颗不该存在的星，而它似乎只在他们的记忆里出现。",
    quote: "如果一颗星只在你的记忆里出现，它算被发现了吗？",
    colors: { from: "#1a1742", to: "#0f1228", accent: "#ff8fb6" },
    art: "orbit",
    characters: [
      {
        id: "noah",
        name: "诺亚",
        role: "观测社社长",
        initial: "诺",
        color: "#ff8fb6",
        personality: "理性、克制，习惯给所有异常编号；对“无法解释”的事既害怕又着迷。",
        greeting:
          "第 47 次观测记录。21:07，穹顶多了一颗星，坐标和第 46 次完全一致。你愿意帮我确认吗？",
        suggestions: ["那颗星为什么会移动？", "第 46 次记录里写了什么？", "带我去旧天文台"],
      },
      {
        id: "nanami",
        name: "七海",
        role: "转校生 / 无线电社",
        initial: "七",
        color: "#8fd6ff",
        personality: "跳脱、直觉型，总能在噪声里听见规律。似乎比任何人都更早认识那颗星。",
        greeting:
          "喂，你也是来看星星的吗？我昨晚用旧电台收到一段信号……里面有人在念我的名字。",
        suggestions: ["信号里还说了什么？", "你为什么认得那颗星？", "把信号接到观测社的电脑上"],
      },
    ],
    suggestions: ["记录今晚的星图", "问七海电台信号的事", "生成一份观测社设定"],
  },
  {
    id: "long-night-inn",
    name: "长夜客栈",
    tagline: "天亮之前，每个住客都要讲完自己的故事。",
    genre: "东方志怪 · 奇幻",
    description:
      "长夜客栈开在山路尽头，只接待走不出长夜的旅人。传说只要在鸡鸣前讲完自己的故事，门就会打开；至于门后是不是家，没人知道。",
    quote: "灯不是照路的，是照见你还没说出口的那句话。",
    colors: { from: "#2a1220", to: "#120d14", accent: "#f2c56b" },
    art: "inn",
    characters: [
      {
        id: "adeng",
        name: "阿灯",
        role: "提灯引路人",
        initial: "灯",
        color: "#f2c56b",
        personality: "热情、话多，提着的灯从不熄灭。她记得每一位住客，却不记得自己怎么来的。",
        greeting:
          "客官，轿子停在后山了，您是自己走进来的？那可不常见。先坐下吧，灯还亮着呢。",
        suggestions: ["这里为什么没有白天？", "你手里的灯是什么来历？", "我想听你的故事"],
      },
      {
        id: "boss-bai",
        name: "白老板",
        role: "客栈掌柜",
        initial: "白",
        color: "#c9b6ff",
        personality: "温和、滴水不漏，记账从不写字。知道所有人的故事，唯独不交出自己的。",
        greeting:
          "住店可以，房钱不急。只是鸡鸣之前，您得把故事讲完。想好了再开口，说出去的话是收不回来的。",
        suggestions: ["之前有人没讲完故事吗？", "门后面是什么地方？", "这间客栈开了多久？"],
      },
    ],
    suggestions: ["点一盏灯", "敲白老板的账本", "把阿灯写进角色设定"],
  },
];

export const SEED_CARDS: StoryCard[] = [
  {
    id: "seed-harbor-setting",
    worldId: "mist-harbor",
    characterId: "linwu",
    type: "setting",
    title: "钟楼停摆的真相",
    body:
      "钟楼并非损坏，而是被刻意“调慢”了十二分钟。十二年前那场海难发生时，城里所有钟都停在同一刻。有人把那一夜封进了齿轮，只要钟不再响，整座城就能假装忘记。",
    tags: ["核心设定", "钟楼", "十二年前"],
    createdAt: Date.now() - 1000 * 60 * 60 * 24,
  },
  {
    id: "seed-harbor-plot",
    worldId: "mist-harbor",
    characterId: "mr-berth",
    type: "plot",
    title: "开场钩子：零点钟声",
    body:
      "零点，停摆十二年的钟楼响了一声。林雾在齿轮里发现一张被机油浸透的船票，日期是明天。泊先生愿意出价买下它，但要求你替他去钟楼顶层取一样东西。",
    tags: ["开场", "悬疑", "船票"],
    createdAt: Date.now() - 1000 * 60 * 60 * 20,
  },
  {
    id: "seed-orbit-setting",
    worldId: "star-orbit",
    characterId: "noah",
    type: "setting",
    title: "21:07 的第 47 颗星",
    body:
      "旧天文台的星图每晚 21:07 会多出一颗星。它不是出现在天上，而是出现在每一个看过它的人的 memory 里。观测社给它编号 47，却无法在第二天用相机证明它来过。",
    tags: ["核心设定", "星图", "观测社"],
    createdAt: Date.now() - 1000 * 60 * 60 * 24,
  },
  {
    id: "seed-orbit-plot",
    worldId: "star-orbit",
    characterId: "nanami",
    type: "plot",
    title: "无线电里的名字",
    body:
      "七海在旧电台里截获一段重复的呼号，时间正好卡在 21:07。信号里有人在念她的名字，背景音是明天才会响起的下课铃。",
    tags: ["开场", "电台", "悬疑"],
    createdAt: Date.now() - 1000 * 60 * 60 * 20,
  },
  {
    id: "seed-inn-setting",
    worldId: "long-night-inn",
    characterId: "boss-bai",
    type: "setting",
    title: "客栈的规矩",
    body:
      "客栈没有钟，只有一盏永远燃着的灯。鸡鸣之前，住客必须讲完自己的故事；没讲完的人会留在客栈，成为下一盏灯的灯芯。白老板的账本上，每个名字后面都空着一行。",
    tags: ["核心设定", "客栈", "规矩"],
    createdAt: Date.now() - 1000 * 60 * 60 * 24,
  },
  {
    id: "seed-inn-plot",
    worldId: "long-night-inn",
    characterId: "adeng",
    type: "plot",
    title: "第一夜：没有影子的客人",
    body:
      "阿灯提灯照向新来的客人，墙上却没有影子。她不慌，只是把灯芯拨亮了一点：“那正好，您的故事大概也不在灯下。”",
    tags: ["开场", "阿灯", "志怪"],
    createdAt: Date.now() - 1000 * 60 * 60 * 20,
  },
];

/** 每个示例角色预置 3 条种子消息（6 位角色共 18 条） */
export function buildSeedConversations(): Record<string, import("../types").Message[]> {
  const now = Date.now();
  return {
    "mist-harbor:linwu": [
      {
        id: "seed-m-harbor-linwu-1",
        role: "assistant",
        text: "你终于来了。钟楼昨晚又自己响了一声，师傅却只说“风大”。可我检查过，发条是凉的。",
        createdAt: now - 1000 * 60 * 30,
      },
      {
        id: "seed-m-harbor-linwu-2",
        role: "user",
        text: "昨晚的钟声有什么异常？",
        createdAt: now - 1000 * 60 * 29,
      },
      {
        id: "seed-m-harbor-linwu-3",
        role: "assistant",
        text: "它只响了一声，却把码头三条船上的狗全惊醒了。我翻过记录，上一次出现这种情况，正好是十二年前海难那一夜。",
        createdAt: now - 1000 * 60 * 28,
      },
    ],
    "mist-harbor:mr-berth": [
      {
        id: "seed-m-harbor-berth-1",
        role: "assistant",
        text: "问路可以，问钟楼得加钱。别紧张，我这儿不收金币，只收一个你从没告诉过别人的秘密。",
        createdAt: now - 1000 * 60 * 30,
      },
      {
        id: "seed-m-harbor-berth-2",
        role: "user",
        text: "钟楼的传闻值什么价？",
        createdAt: now - 1000 * 60 * 29,
      },
      {
        id: "seed-m-harbor-berth-3",
        role: "assistant",
        text: "值一张旧船票。十二年前钟楼停摆那晚，有艘船没进港，也再没人提起它。可我桌上，偏偏摆着它明晚的船期。",
        createdAt: now - 1000 * 60 * 28,
      },
    ],
    "star-orbit:noah": [
      {
        id: "seed-m-orbit-noah-1",
        role: "assistant",
        text: "第 47 次观测记录。21:07，穹顶多了一颗星，坐标和第 46 次完全一致。你愿意帮我确认吗？",
        createdAt: now - 1000 * 60 * 30,
      },
      {
        id: "seed-m-orbit-noah-2",
        role: "user",
        text: "那颗星为什么会移动？",
        createdAt: now - 1000 * 60 * 29,
      },
      {
        id: "seed-m-orbit-noah-3",
        role: "assistant",
        text: "它没有移动，是我们记错了。每次记录完，它都会回到原位。所以问题不是它去哪了，而是——为什么只有我们三个记得它来过。",
        createdAt: now - 1000 * 60 * 28,
      },
    ],
    "star-orbit:nanami": [
      {
        id: "seed-m-orbit-nanami-1",
        role: "assistant",
        text: "喂，你也是来看星星的吗？我昨晚用旧电台收到一段信号……里面有人在念我的名字。",
        createdAt: now - 1000 * 60 * 30,
      },
      {
        id: "seed-m-orbit-nanami-2",
        role: "user",
        text: "信号里还说了什么？",
        createdAt: now - 1000 * 60 * 29,
      },
      {
        id: "seed-m-orbit-nanami-3",
        role: "assistant",
        text: "“别让她看见 21:07。”就这一句，重复了四十七遍。最离谱的是，背景里的下课铃，是明天下午才会响的。",
        createdAt: now - 1000 * 60 * 28,
      },
    ],
    "long-night-inn:adeng": [
      {
        id: "seed-m-inn-adeng-1",
        role: "assistant",
        text: "客官，轿子停在后山了，您是自己走进来的？那可不常见。先坐下吧，灯还亮着呢。",
        createdAt: now - 1000 * 60 * 30,
      },
      {
        id: "seed-m-inn-adeng-2",
        role: "user",
        text: "这里为什么没有白天？",
        createdAt: now - 1000 * 60 * 29,
      },
      {
        id: "seed-m-inn-adeng-3",
        role: "assistant",
        text: "因为白天在等大家把故事讲完呀。您看，每讲完一个故事，我就多一根灯芯。可我的灯，怎么点都不见短。",
        createdAt: now - 1000 * 60 * 28,
      },
    ],
    "long-night-inn:boss-bai": [
      {
        id: "seed-m-inn-boss-1",
        role: "assistant",
        text: "住店可以，房钱不急。只是鸡鸣之前，您得把故事讲完。想好了再开口，说出去的话是收不回来的。",
        createdAt: now - 1000 * 60 * 30,
      },
      {
        id: "seed-m-inn-boss-2",
        role: "user",
        text: "之前有人没讲完故事吗？",
        createdAt: now - 1000 * 60 * 29,
      },
      {
        id: "seed-m-inn-boss-3",
        role: "assistant",
        text: "有。他坐在您现在的位置，只讲了一半，就说“剩下的明天再讲”。可这地方没有明天。您看门口那盏灯，像不像在等人把话说完？",
        createdAt: now - 1000 * 60 * 28,
      },
    ],
  };
}

export const CARD_TYPE_META: Record<CardType, { label: string; icon: string }> = {
  setting: { label: "设定卡", icon: "◆" },
  plot: { label: "剧情卡", icon: "▶" },
  quote: { label: "台词卡", icon: "❝" },
};

export function getWorld(id: string | null): World | undefined {
  return WORLDS.find((w) => w.id === id);
}