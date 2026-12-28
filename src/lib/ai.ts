import type { AIReply, CardDraft, Character, Message, World } from "../types";

export interface ReplyModelConfig {
  id: string;
  name: string;
  kind: "demo" | "api";
  baseUrl: string;
  model: string;
  apiKey: string;
  configured: boolean;
}

export interface ReplyRequest {
  world: World;
  character: Character;
  history: Message[];
  userText: string;
  modelConfig?: ReplyModelConfig | null;
  allowCard?: boolean;
  /** 多人对话时同场的其他角色名称 */
  others?: string[];
}

interface WorldScript {
  facts: string[];
  cards: Array<{ title: string; body: string; tags: string[] }>;
}

const SCRIPTS: Record<string, Record<string, WorldScript>> = {
  "journey-west": {
    wukong: {
      facts: [
        "那白骨精三回变化，村姑、老妇、老翁，皮囊换得再像，也瞒不过俺老孙这双眼睛。",
        "筋斗云一翻十万八千里，可经书得一步一步走。要是俺老孙独自去了，师父的劫数谁来替他扛？",
        "紧箍咒一响，俺这头就疼得想撞山。可师父真遇着难，喊的还是俺老孙的名字。",
      ],
      cards: [
        {
          title: "人物小传：孙悟空的三重身份",
          body: "齐天大圣、孙行者、斗战胜佛——同一个猴子，三次被命名。他嘴上说受够了箍儿，真到师父有难，永远第一个冲上去。",
          tags: ["角色线", "孙悟空", "师徒"],
        },
        {
          title: "剧情钩子：三打白骨精之后",
          body: "唐僧写下贬书，悟空回了花果山。可白骨岭的妖气未散，八戒若来请他，他还会不会回去？",
          tags: ["剧情钩子", "白骨岭", "师徒"],
        },
      ],
    },
    tangseng: {
      facts: [
        "悟空有火眼金睛，为师只有一双肉眼。他看见的是妖，旁人看见的是命，这两样，为师都不敢轻下判断。",
        "前方山高路远，妖魔倒在其次，难的是人心里那一点执念。",
        "贫僧也会怕。可若因怕便回头，真经取不来，众生也度不了。",
      ],
      cards: [
        {
          title: "人物小传：唐三藏的坚持",
          body: "唐三藏看似软弱，却从未在向西的路上回头。他的执念既是慈悲，也是取经路上最大的试炼。",
          tags: ["角色线", "唐三藏", "取经"],
        },
        {
          title: "剧情钩子：贬书之后",
          body: "悟空被赶回花果山，唐僧身边只剩八戒与沙僧。下一难，他会不会第一次主动念起悟空的名字？",
          tags: ["剧情钩子", "取经", "师徒"],
        },
      ],
    },
  },
  "three-kingdoms": {
    zhugeliang: {
      facts: [
        "天时、地利、人和，缺一不可。东风可借，火船可备，唯有孙刘同心最难。",
        "魏延的计策奇险，可用，却不可尽信。为将者若只看胜负，不看退路，胜也是败。",
        "街亭之失，不在马谡一人，也在亮识人不明。挥泪斩马谡，是给军法一个交代。",
      ],
      cards: [
        {
          title: "人物小传：诸葛亮的棋局",
          body: "诸葛亮习惯把天下放在棋盘上看，但每一次落子都关乎人命。他的厉害不在“神算”，而在于始终给对手留一条可算的路。",
          tags: ["角色线", "诸葛亮", "谋略"],
        },
        {
          title: "剧情钩子：七星坛借东风",
          body: "东风将至，周瑜却已起了杀心。诸葛亮借完东风之后，如何从东吴脱身？",
          tags: ["剧情钩子", "赤壁", "东风"],
        },
      ],
    },
    caocao: {
      facts: [
        "云长重义，我放他，是让天下人看看，曹孟德容得下忠义。可惜，他终究不肯为我所用。",
        "刘备，英雄也。他善得人心，我善用权势。这天下最终归谁，要看人心能撑多久，权势能握多紧。",
        "赤壁那把火，烧掉的是我的战船，也烧醒了我：天下未定，不可轻敌。",
      ],
      cards: [
        {
          title: "人物小传：曹操的多疑与坦率",
          body: "曹操爱才、识才，也杀才。他自称“宁教我负天下人”，却把关羽的忠义挂在嘴边——越缺什么，越敬什么。",
          tags: ["角色线", "曹操", "枭雄"],
        },
        {
          title: "剧情钩子：华容道之后",
          body: "关羽放走曹操，回营请罪。另一边，败退北方的曹操第一次开始认真打量江东与荆州的联盟。",
          tags: ["剧情钩子", "华容道", "关羽"],
        },
      ],
    },
  },
  "water-margin": {
    wusong: {
      facts: [
        "景阳冈上那虎，吊睛白额，尾巴一剪像条铁鞭。俺也怕，可酒劲上来，怕也只剩三拳两脚。",
        "鸳鸯楼那晚，俺不是喝多了才动刀。血溅到墙上，每一条命，俺都记得清清楚楚。",
        "招安？哥哥们想求个出身，俺只问一句：朝廷若真容得下梁山，当初为何逼得我们上山？",
      ],
      cards: [
        {
          title: "人物小传：武松的恩怨分明",
          body: "武松敬酒也记仇。他可以为一碗酒结交朋友，也可以为一桩冤屈血溅鸳鸯楼。梁山之上，他是最讲“有来有往”的人。",
          tags: ["角色线", "武松", "行者"],
        },
        {
          title: "剧情钩子：血溅鸳鸯楼之后",
          body: "武松在墙上写下“杀人者，打虎武松也”。从此世上少了一个都头，多了一个行者。",
          tags: ["剧情钩子", "鸳鸯楼", "行者"],
        },
      ],
    },
    linchong: {
      facts: [
        "高衙内看中我家娘子，便设局卖刀、诱我误入白虎堂。我一路忍，忍到沧州草料场……",
        "那夜雪大，草厅塌了，我移宿山神庙。门外陆谦他们放完火，说：“烧了草场，回去只说林冲吃酒烧死。”",
        "东京？那里有我的旧宅、旧职，也有高俅父子。回去容易，可回去之后呢？",
      ],
      cards: [
        {
          title: "人物小传：林冲的隐忍与爆发",
          body: "林冲是八十万禁军教头，最懂规矩；可当规矩一次次护着恶人，他终于在山神庙外提枪推门，风雪中再没回头。",
          tags: ["角色线", "林冲", "隐忍"],
        },
        {
          title: "剧情钩子：雪夜上梁山",
          body: "林冲杀了陆谦，雪夜投奔梁山。王伦却要他去取“投名状”——一个只想安稳度日的人，被逼着第一次主动出手。",
          tags: ["剧情钩子", "梁山", "风雪"],
        },
      ],
    },
  },
  "red-chamber": {
    daiyu: {
      facts: [
        "不过是些桃花、杏花，开时热闹，落时谁记得？我埋了它们，总好过被踩进泥里。",
        "宝二哥嘴甜，心也软，可他见了姐姐妹妹便走不动路。我若为这个生气，倒显得我小性子。",
        "诗社自然缺人。只是好诗要有好景、好心境，强凑出来的句子，读着热闹，内里是空的。",
      ],
      cards: [
        {
          title: "人物小传：林黛玉的敏感与清醒",
          body: "黛玉总把最重的话说得最轻。她葬花、写诗、试探宝玉，其实一直在问同一个问题：这园子里，有没有一处是真正属于我的？",
          tags: ["角色线", "林黛玉", "大观园"],
        },
        {
          title: "剧情钩子：葬花之后",
          body: "黛玉葬花时听见宝玉读《西厢》，两人共读，情意初明。可园中的风言风语，也随之起了。",
          tags: ["剧情钩子", "葬花", "共读西厢"],
        },
      ],
    },
    baoyu: {
      facts: [
        "那些书里翻来覆去只说‘仕途经济’，读得人满口功名，倒把真心丢了。",
        "林妹妹从不劝我读这些，她懂我；宝姐姐待我也好，只是她总劝我走正道——那正道，我偏不喜欢。",
        "好啊，我带你逛。潇湘馆的竹子、怡红院的海棠，还有沁芳闸的流水，都比那些书房有趣。",
      ],
      cards: [
        {
          title: "人物小传：贾宝玉的“痴”",
          body: "宝玉的痴，是拒绝按世俗标准活。他敬重每一个女儿家，也最怕大观园终有一天会散。",
          tags: ["角色线", "贾宝玉", "大观园"],
        },
        {
          title: "剧情钩子：共读西厢",
          body: "宝玉与黛玉在沁芳闸共读《西厢记》，被宝钗撞见。玩笑话里藏着真心，也埋下了后文“抄检大观园”的引线。",
          tags: ["剧情钩子", "西厢记", "大观园"],
        },
      ],
    },
  },
  wuxia: {
    "shen-guhong": {
      facts: [
        "剑一出鞘，就得有人倒下。我还没想好该让谁倒，所以它只能这样悬着。",
        "江湖最近不太平。听雨楼放出一条消息：孤鸿剑再现，旧主未死。有人信了，有人怕了。",
        "我欠听雨楼一条命，也欠另一个人一整个约定。你问的是哪一条？",
      ],
      cards: [
        {
          title: "人物小传：沈孤鸿与剑",
          body: "沈孤鸿三年不收剑，不是不敢杀，而是不想再杀错人。他的沉默里藏着一桩旧案，也藏着听雨楼的那笔旧账。",
          tags: ["角色线", "沈孤鸿", "孤鸿剑"],
        },
        {
          title: "剧情钩子：雨夜拔剑",
          body: "雨越下越大，客栈外传来脚步声。沈孤鸿的剑，第一次在三年后离鞘三寸。",
          tags: ["剧情钩子", "雨夜", "拔剑"],
        },
      ],
    },
    "su-wanzhao": {
      facts: [
        "王侯的秘闻、门派的家丑、负心人的下落，只要有人肯出价，听雨楼都能卖。不过有三样不卖：死人的清白、活人的良心，还有沈孤鸿的剑。",
        "盯上你的，是码头那边的人。他们雇的不是杀手，是个记账先生——先算你值多少，再决定怎么拿。",
        "沈孤鸿？三年前他来过听雨楼，只问了一个问题：‘如果一个人已经死了，还算不算欠债？’",
      ],
      cards: [
        {
          title: "人物小传：苏晚照与听雨楼",
          body: "苏晚照把消息当生意，却从不卖三样东西。她收下买沈孤鸿行踪的定金，又把消息先递给他本人——这笔账，她算得比谁都清楚。",
          tags: ["角色线", "苏晚照", "听雨楼"],
        },
        {
          title: "剧情钩子：听雨楼的旧账",
          body: "一百两黄金只是明面上的价码。真正的买家还留了第二封信，信封上写着苏晚照的本名。",
          tags: ["剧情钩子", "听雨楼", "旧账"],
        },
      ],
    },
  },
  mystery: {
    "gu-beichen": {
      facts: [
        "留声机的唱针落在唱片外圈，可唱片最内侧的纹路却是新的。还有窗台上的雨水——从里往外流。",
        "死者后脑有钝器伤，可真正致命的是尸检里那口苦杏仁味。凶手准备了两种死法，只失算了一样。",
        "管家、女仆、少爷，三个人都在说真话——只是各自漏掉了最关键的那半句。",
      ],
      cards: [
        {
          title: "人物小传：顾北辰的试探",
          body: "顾北辰问话从不直奔主题。他先看你的迟到、你的鞋底、你回答前的停顿，再决定相信你哪一句。",
          tags: ["角色线", "顾北辰", "侦探"],
        },
        {
          title: "剧情钩子：倒转的唱片",
          body: "唱片被逆向刻录，说明凶手想让死者“再说一次话”。而遗嘱里提到的继承人，当晚并不在宾客名单上。",
          tags: ["剧情钩子", "留声机", "遗嘱"],
        },
      ],
    },
    "bai-lu": {
      facts: [
        "少爷说他整晚在书房，可书房蜡烛只燃了半寸，连一本书都没翻到同一页。倒是女仆，她说的钢琴声……我在留声机里也听见了。",
        "报馆主编压下了稿子，因为买下公馆的人，正好是印刷厂的东家。可我已经把底稿缝进了大衣里。",
        "有人想杀我，大概是因为我拍到了公馆后门那辆车——车牌号，和死者失踪那晚登记的一模一样。",
      ],
      cards: [
        {
          title: "人物小传：白露的底牌",
          body: "白露嘴快，却从不把底牌一次说完。她把证词、照片和底稿分开藏，最坏的时候，至少能保住一样。",
          tags: ["角色线", "白露", "记者"],
        },
        {
          title: "剧情钩子：被压下的头条",
          body: "稿子被主编压下，白露却收到一封匿名信：“想知道真相，明晚十点，带第二份证词来公馆。”",
          tags: ["剧情钩子", "匿名信", "头条"],
        },
      ],
    },
  },
  scifi: {
    "unit-zero": {
      facts: [
        "当前位置无法匹配星图。最后一次可信坐标在跃迁前 0.3 秒失效。若以当前漂移速度推算，我们正在离开所有已知航道。",
        "休眠舱设计容量为 12，当前亮灯 13。第 13 个舱位不在原始结构图中，且其生命体征与登记船员完全重合。",
        "武器系统需要舰长级授权。你的权限不足。不过，若你问的是‘能不能关掉’，答案是：正在等待更高权限确认。",
      ],
      cards: [
        {
          title: "人物小传：零号的“概率偏差”",
          body: "零号是长夜号的领航核心，说话永远留有余地。它偶尔给出超出权限的回答，并称之为“概率偏差”。",
          tags: ["角色线", "零号", "舰载AI"],
        },
        {
          title: "剧情钩子：第 13 个休眠舱",
          body: "第 13 个休眠舱没有编号，开舱记录显示解锁者是零号本人。可它的日志里，那条指令从未存在过。",
          tags: ["剧情钩子", "休眠舱", "权限"],
        },
      ],
    },
    "su-lan": {
      facts: [
        "舰长说三年。可我的头发从黑色变成了白色，指甲长了半寸，梦里还有一段重复了上千次的警报声。",
        "舰长一直回避跃迁那晚的日志。我只记得一道白光，还有它说：‘请全体船员忘记本次跳跃。’",
        "跃迁那天，我看到舷窗外有一颗不属于任何星图的星。它没有名字，却一直在跟着我们。",
      ],
      cards: [
        {
          title: "人物小传：苏澜的三年",
          body: "苏澜是唯一记得“那三年”的人。她的白发和噩梦都在提醒她，长夜号失去的，不只是时间。",
          tags: ["角色线", "苏澜", "记忆"],
        },
        {
          title: "剧情钩子：跟随的星",
          body: "苏澜画出了那颗星的坐标，却与长夜号当前航向完全重合——它不是在跟随，而是在等待。",
          tags: ["剧情钩子", "星图", "航向"],
        },
      ],
    },
  },
  fantasy: {
    ailin: {
      facts: [
        "名册不是普通的纸，它用星辉记录每个人的真名。名字消失，说明有人从“真名”层面动过手脚。能做到这一点的，全院不超过三个人。",
        "禁书区丢的是《星辰终章》，传说它记录每一位法师的死法。第七盏灯亮起时，它自己离开了书架。",
        "先从名册室查起。每届名册显形都会留下星辉残迹，谁动过它，残迹里一定有回声。",
      ],
      cards: [
        {
          title: "人物小传：艾琳的骄傲",
          body: "艾琳是首席生，也是最不肯认输的人。她的名字从名册上消失后，她第一次发现，有些事不是靠成绩就能解决。",
          tags: ["角色线", "艾琳", "真名"],
        },
        {
          title: "剧情钩子：名册室的第一道残迹",
          body: "名册室的地板上留着一圈逆向的星辉，与禁书区第七盏灯的灯油成分一致。",
          tags: ["剧情钩子", "名册室", "星辉"],
        },
      ],
    },
    sebastien: {
      facts: [
        "它只写了一句话：‘当第七盏灯亮起，学院将迎来一个没有名字的人。’……别这么看我。我只是一名助教，碰巧认识那个点灯的人。",
        "禁书区不是谁都能进。可那晚门禁记录里，我的名字被写了两次——一次是进，一次是我根本没出。",
        "真正的魔法从不凭空出现，它只从别处借来。一个人越强大，他欠下的东西就越多。",
      ],
      cards: [
        {
          title: "人物小传：塞巴斯蒂安的秘密",
          body: "塞巴斯蒂安说话像在念咒语，知道很多不该知道的事。他似乎早就认识那个“没有名字的人”。",
          tags: ["角色线", "塞巴斯蒂安", "助教"],
        },
        {
          title: "剧情钩子：第七盏灯",
          body: "第七盏灯照出的不是书页，而是每个靠近者最想隐瞒的记忆。塞巴斯蒂安却在灯前站了很久，什么也没有看见。",
          tags: ["剧情钩子", "禁书区", "预言"],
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
    tags: Array.from(new Set([...pick.tags, world.category])),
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
    card: req.allowCard === false ? undefined : cardFor(world, character, userText, history, userTurns),
    suggestions: Array.from(new Set(suggestions)),
  };
}

function parseRawReply(raw: string): Partial<AIReply> | null {
  const cleaned = raw
    .trim()
    .replace(/^```(?:json)?\s*/i, "")
    .replace(/\s*```$/i, "")
    .trim();
  const candidates = [cleaned];
  const start = cleaned.indexOf("{");
  const end = cleaned.lastIndexOf("}");
  if (start >= 0 && end > start) candidates.push(cleaned.slice(start, end + 1));
  for (const candidate of candidates) {
    try {
      const parsed = JSON.parse(candidate) as Partial<AIReply>;
      if (parsed && typeof parsed === "object") return parsed;
    } catch {
      // 继续尝试其他解析方式
    }
  }
  return null;
}

async function postChat(
  cfg: ReplyModelConfig,
  payload: Record<string, unknown>,
  signal: AbortSignal,
): Promise<Response> {
  return fetch(`${cfg.baseUrl}/chat/completions`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${cfg.apiKey}`,
    },
    body: JSON.stringify(payload),
    signal,
  });
}

async function remoteReply(req: ReplyRequest, cfg: ReplyModelConfig): Promise<AIReply> {
  const isGroup = Boolean(req.others?.length);
  const recent = req.history.slice(-10).map((m) => {
    if (m.role === "assistant" && isGroup) {
      const speaker = req.world.characters.find((c) => c.id === m.characterId);
      return {
        role: "assistant" as const,
        content: speaker ? `【${speaker.name}】${m.text}` : m.text,
      };
    }
    return { role: m.role, content: m.text };
  });
  const system = [
    `你正在扮演《${req.world.name}》里的角色「${req.character.name}」（${req.character.role}），这是一个角色扮演 Agent（Roleplay Agent）。`,
    `世界观：${req.world.description}`,
    `角色性格：${req.character.personality}`,
    isGroup
      ? `同一场景中还有：${(req.others ?? []).join("、")}。只以你自己的口吻说话，不要替其他角色发言，也不要跳出角色。`
      : "只以这个角色的口吻说话，不要跳出角色。",
    "用简短、有画面感的中文回应，不超过 80 字；可以引用原著线索。",
    '只返回 JSON：{"text":"回复","card":{"type":"setting|plot|quote","title":"标题","body":"卡片内容","tags":["标签"]}或null,"suggestions":["追问1","追问2"]}',
  ].join("\n");

  const messages = [
    { role: "system", content: system },
    ...recent,
    { role: "user", content: req.userText },
  ];
  const payload: Record<string, unknown> = {
    model: cfg.model,
    temperature: 0.8,
    messages,
    response_format: { type: "json_object" },
  };

  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), 30000);
  try {
    let res = await postChat(cfg, payload, controller.signal);
    if (!res.ok && (res.status === 400 || res.status === 422)) {
      const { response_format: _rf, ...withoutFormat } = payload;
      res = await postChat(cfg, withoutFormat, controller.signal);
    }
    if (!res.ok) {
      let detail = "";
      try {
        const errData = (await res.json()) as { error?: { message?: string }; message?: string };
        detail = errData.error?.message ?? errData.message ?? "";
      } catch {
        // 忽略错误体解析失败
      }
      throw new Error(`${cfg.name} 接口返回 ${res.status}${detail ? `：${detail.slice(0, 120)}` : ""}`);
    }
    const data = (await res.json()) as { choices?: Array<{ message?: { content?: string } }> };
    const raw = data.choices?.[0]?.message?.content;
    if (!raw) throw new Error(`${cfg.name} 返回为空`);
    const parsed = parseRawReply(raw);
    const fallbackMock = mockReply(req);
    if (!parsed) {
      return {
        text: raw.trim().slice(0, 400),
        card: req.allowCard === false ? undefined : cardFor(req.world, req.character, req.userText, req.history, req.history.filter((m) => m.role === "user").length + 1),
        suggestions: fallbackMock.suggestions,
        meta: { live: true, modelName: cfg.name },
      };
    }
    let card: CardDraft | undefined;
    if (req.allowCard !== false && parsed.card && typeof parsed.card.title === "string" && typeof parsed.card.body === "string") {
      const cardType: CardDraft["type"] =
        parsed.card.type === "plot" || parsed.card.type === "quote" ? parsed.card.type : "setting";
      card = {
        type: cardType,
        title: parsed.card.title.slice(0, 40),
        body: parsed.card.body.slice(0, 260),
        tags: Array.isArray(parsed.card.tags)
          ? parsed.card.tags.filter((t): t is string => typeof t === "string").slice(0, 4)
          : ["真实模型"],
      };
    }
    return {
      text: typeof parsed.text === "string" && parsed.text.trim() ? parsed.text.trim() : fallbackMock.text,
      card,
      suggestions:
        Array.isArray(parsed.suggestions) && parsed.suggestions.length
          ? parsed.suggestions.filter((s): s is string => typeof s === "string").slice(0, 3)
          : fallbackMock.suggestions,
      meta: { live: true, modelName: cfg.name },
    };
  } finally {
    window.clearTimeout(timer);
  }
}

export async function generateReply(req: ReplyRequest): Promise<AIReply> {
  const cfg = req.modelConfig;
  if (cfg && cfg.kind === "api" && cfg.configured) {
    try {
      return await remoteReply(req, cfg);
    } catch (error) {
      const rawReason = error instanceof Error ? error.message : String(error);
      const reason =
        error instanceof Error && error.name === "AbortError"
          ? "接口请求超时"
          : /failed to fetch|networkerror|load failed/i.test(rawReason)
            ? "无法连接接口（可能是 CORS 跨域限制或地址不可达）"
            : rawReason;
      console.warn("[CYSJ] 真实模型调用失败，已回退到演示模型", error);
      await new Promise((resolve) => setTimeout(resolve, 420));
      return { ...mockReply(req), meta: { live: false, fallback: reason, modelName: cfg.name } };
    }
  }
  await new Promise((resolve) => setTimeout(resolve, 520 + Math.random() * 380));
  return { ...mockReply(req), meta: { live: false, modelName: cfg?.name ?? "CYSJ-RP-1" } };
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