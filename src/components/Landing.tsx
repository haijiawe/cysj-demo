import { useMemo, useState } from "react";
import { WORLDS } from "../data/worlds";
import type { ThemeId, WorldCategory } from "../types";
import { IconArrowLeft, IconBook, IconCards, IconChat, IconChevronRight, IconInfo, IconSpark } from "./Icons";
import { ThemeSwitch } from "./ThemeSwitch";
import { WorldArt } from "./WorldArt";

interface LandingProps {
  theme: ThemeId;
  lastWorldId: string | null;
  onTheme: (theme: ThemeId) => void;
  onEnter: (worldId: string) => void;
  onOpenGuide: () => void;
  onOpenAbout: () => void;
}

const CATEGORIES: Array<"全部" | WorldCategory> = ["全部", "四大名著", "武侠", "悬疑", "科幻", "西幻"];

export function Landing({ theme, lastWorldId, onTheme, onEnter, onOpenGuide, onOpenAbout }: LandingProps) {
  const [category, setCategory] = useState<"全部" | WorldCategory>("全部");
  const visibleWorlds = useMemo(
    () => (category === "全部" ? WORLDS : WORLDS.filter((w) => w.category === category)),
    [category],
  );

  return (
    <div className="landing">
      <div className="ambient" aria-hidden="true">
        <span className="orb orb-a" />
        <span className="orb orb-b" />
        <span className="orb orb-c" />
      </div>

      <div className="dev-banner" role="status">
        <span className="dev-dot" />
        CYSJ 角色扮演 Agent 正在开发打磨中 · 当前为可交互演示版，支持单人与多人群聊
      </div>

      <header className="site-header">
        <a className="brand" href="#top" aria-label="次元世界 CYSJ 首页">
          <span className="brand-mark">次</span>
          <span className="brand-text">
            <b>次元世界</b>
            <em>CYSJ · Roleplay Agent</em>
          </span>
        </a>
        <nav className="site-nav" aria-label="页面导航">
          <a href="#worlds">示例世界</a>
          <a href="#how">三步体验</a>
          <a href="#about">项目简介</a>
        </nav>
        <div className="header-actions">
          <ThemeSwitch theme={theme} onChange={onTheme} />
          <button
            className="btn btn-ghost btn-sm"
            type="button"
            onClick={onOpenGuide}
            title="演示指南"
            aria-label="演示指南"
          >
            <IconInfo width={15} height={15} />
            <span>演示指南</span>
          </button>
        </div>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero-copy">
            <div className="eyebrow">
              <IconSpark width={14} height={14} />
              Roleplay Agent · 可交互 Demo · 正在开发打磨中
            </div>
            <h1>
              和任何故事里的角色，
              <br />
              <span className="hero-line2">
                直接<span className="grad-text">聊起来</span>。
              </span>
            </h1>
            <p className="hero-lead">
              CYSJ 是一个<strong>角色扮演 Agent</strong>：选一个世界，和四大名著、武侠、悬疑、科幻、西幻里的角色直接对话。
              支持<strong>单人对话</strong>与<strong>多人群聊</strong>，也可以填入自己的模型密钥或自定义接口，关键线索会自动收进设定集。
            </p>
            <div className="hero-actions">
              <a className="btn btn-primary" href="#worlds">
                开始 3 分钟体验
                <IconChevronRight width={16} height={16} />
              </a>
              <button className="btn btn-ghost" type="button" onClick={onOpenGuide}>
                <IconBook width={16} height={16} />
                先看演示流程
              </button>
            </div>
            <ul className="hero-facts" aria-label="演示特性">
              <li>8 个世界 · 16 位角色</li>
              <li>单人对话 + 多人群聊</li>
              <li>模型密钥自定义</li>
              <li>本地保存 · 刷新不丢</li>
            </ul>
          </div>

          <div className="hero-stage">
            <div className="stage-window">
              <div className="stage-bar">
                <span className="dots"><i /><i /><i /></span>
                <span>西游记 · 与孙悟空对话</span>
                <span className="stage-model">CYSJ-RP-1 ▾</span>
              </div>
              <div className="stage-body">
                <div className="stage-chat">
                  <div className="stage-msg assistant">
                    <span className="mini-avatar" style={{ background: "#f4b63f" }}>悟</span>
                    <p>俺老孙看你面生，不像是来拜佛的。说吧，是哪个妖怪派你来的？</p>
                  </div>
                  <div className="stage-msg user">
                    <p>大圣，白骨精到底是真是假？</p>
                  </div>
                  <div className="stage-msg assistant">
                    <span className="mini-avatar" style={{ background: "#f4b63f" }}>悟</span>
                    <p>俺老孙火眼金睛还能看错？村姑、老妇、老翁，三回都是同一个白骨精变的。</p>
                  </div>
                </div>
                <div className="stage-card">
                  <div className="stage-card-top">
                    <span className="chip-dot">◆ 设定卡</span>
                    <span className="chip-new">+1</span>
                  </div>
                  <b>白骨岭：三打白骨精</b>
                  <p>悟空三度识破白骨精变化，唐僧却只看见徒弟连伤三命，写下贬书……</p>
                  <div className="stage-tags"><span>西游记</span><span>名场面</span><span>师徒</span></div>
                </div>
              </div>
              <button className="stage-enter" type="button" onClick={() => onEnter("journey-west")}>
                <IconChat width={15} height={15} />
                进入真实对话 · 和孙悟空聊两句
                <IconChevronRight width={15} height={15} />
              </button>
            </div>
            <span className="float-chip chip-a">世界 · 8 个</span>
            <span className="float-chip chip-b">角色 · 16 位</span>
            <span className="float-chip chip-c">角色扮演 Agent · 模型可选</span>
          </div>
        </section>

        <section className="section" id="worlds">
          <div className="section-head">
            <div>
              <span className="section-kicker">01 / 选一个世界</span>
              <h2>四大名著，加上各种题材</h2>
            </div>
            <p>每一个世界都自带角色、开场对话和 2 张示例设定卡，点进去就能直接聊。</p>
          </div>
          <div className="genre-filters" role="tablist" aria-label="按题材筛选世界">
            {CATEGORIES.map((item) => (
              <button
                key={item}
                type="button"
                role="tab"
                aria-selected={category === item}
                className={`genre-filter ${category === item ? "is-on" : ""}`}
                onClick={() => setCategory(item)}
              >
                {item}
              </button>
            ))}
          </div>
          <div className="world-grid">
            {visibleWorlds.map((world) => (
              <article className="world-card" key={world.id} style={{ ["--wc-accent" as string]: world.colors.accent }}>
                <div className="world-cover">
                  <WorldArt world={world} />
                  <span className="world-genre">{world.genre}</span>
                  {lastWorldId === world.id && <span className="world-resume">上次来过</span>}
                </div>
                <div className="world-body">
                  <h3>{world.name}</h3>
                  <p className="world-tagline">{world.tagline}</p>
                  <p className="world-desc">{world.description}</p>
                  <div className="world-chars">
                    {world.characters.map((ch) => (
                      <span key={ch.id} className="char-pill" title={ch.role}>
                        <i style={{ background: ch.color }}>{ch.initial}</i>
                        {ch.name}
                      </span>
                    ))}
                    <span className="char-count">{world.characters.length} 位角色</span>
                  </div>
                  <button className="btn btn-card" type="button" onClick={() => onEnter(world.id)}>
                    进入 {world.name}
                    <IconChevronRight width={16} height={16} />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section how" id="how">
          <div className="section-head">
            <div>
              <span className="section-kicker">02 / 最短路径</span>
              <h2>三步，和角色扮演 Agent 聊起来</h2>
            </div>
            <p>全程不超过 3 分钟，不需要注册，也不会出现空页面。</p>
          </div>
          <div className="how-grid">
            <article className="how-card">
              <span className="how-num">01</span>
              <IconChat width={22} height={22} />
              <h3>选世界，单人聊或拉群聊</h3>
              <p>四大名著与多种题材，打开就有角色开场白和预设追问；左侧点「全员群聊」，同场角色会分别接话。</p>
            </article>
            <article className="how-card">
              <span className="how-num">02</span>
              <IconCards width={22} height={22} />
              <h3>选模型，填自己的密钥</h3>
              <p>默认 CYSJ-RP-1 演示模型直接聊；点模型旁的齿轮可填写豆包 / DeepSeek / GPT-4o / 自定义接口的 Base URL、模型 ID 与 API Key，密钥只存本机。</p>
            </article>
            <article className="how-card">
              <span className="how-num">03</span>
              <IconArrowLeft width={22} height={22} />
              <h3>收进设定集，一键导出</h3>
              <p>关键回复会自动生成设定卡，也可以手动提炼；支持 Markdown / JSON 导出，刷新不丢。</p>
            </article>
          </div>
        </section>

        <section className="section about" id="about">
          <div className="about-card">
            <div className="about-head">
              <span className="section-kicker">03 / 一页项目说明</span>
              <h2>CYSJ：角色扮演 Agent 演示版</h2>
              <p>把任何故事里的角色，变成能接住你话头的 Roleplay Agent。</p>
            </div>
            <div className="about-grid">
              <div>
                <span className="about-label">问题</span>
                <p>读者想和喜欢的角色聊两句，创作者想让角色“活起来”，但现有工具偏写作、缺角色感，也很难沉淀设定。</p>
              </div>
              <div>
                <span className="about-label">方案</span>
                <p>选世界 → 选模型 → 单人对话 / 多人群聊 → 自动生成设定卡 → 导出；角色有性格、有台词、有上下文。</p>
              </div>
              <div>
                <span className="about-label">给谁用</span>
                <p>网文作者、编剧、跑团主持人、角色扮演爱好者，以及需要角色互动能力的 IP 方与内容平台。</p>
              </div>
              <div>
                <span className="about-label">当前进展</span>
                <p>可交互 MVP：8 个世界（四大名著 + 武侠 / 悬疑 / 科幻 / 西幻）、16 位角色、单人种子对话 + 全员群聊开场；支持单人 / 群聊切换、模型密钥与自定义接口、本地保存与导出。正在开发打磨中。</p>
              </div>
              <div>
                <span className="about-label">下一步</span>
                <p>流式输出、角色长期记忆、世界书与自建世界、群聊角色互相接话、云端同步与分享链接。</p>
              </div>
              <div className="about-actions">
                <button className="btn btn-primary btn-sm" type="button" onClick={onOpenAbout}>
                  查看完整一页简介
                  <IconChevronRight width={15} height={15} />
                </button>
                <button className="btn btn-ghost btn-sm" type="button" onClick={onOpenGuide}>
                  <IconBook width={15} height={15} />
                  打开 3 分钟演示清单
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <span>次元世界 CYSJ · 角色扮演 Agent 演示版 · 正在开发打磨中</span>
        <span>示例世界 + 可选真实模型 · 密钥与数据仅保存在本机</span>
      </footer>
    </div>
  );
}