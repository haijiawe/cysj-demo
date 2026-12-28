import { WORLDS } from "../data/worlds";
import type { ThemeId } from "../types";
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

export function Landing({ theme, lastWorldId, onTheme, onEnter, onOpenGuide, onOpenAbout }: LandingProps) {
  return (
    <div className="landing">
      <div className="ambient" aria-hidden="true">
        <span className="orb orb-a" />
        <span className="orb orb-b" />
        <span className="orb orb-c" />
      </div>

      <header className="site-header">
        <a className="brand" href="#top" aria-label="次元世界 CYSJ 首页">
          <span className="brand-mark">次</span>
          <span className="brand-text">
            <b>次元世界</b>
            <em>CYSJ</em>
          </span>
        </a>
        <nav className="site-nav" aria-label="页面导航">
          <a href="#worlds">示例世界</a>
          <a href="#how">三步体验</a>
          <a href="#about">项目简介</a>
        </nav>
        <div className="header-actions">
          <ThemeSwitch theme={theme} onChange={onTheme} />
          <button className="btn btn-ghost btn-sm" type="button" onClick={onOpenGuide}>
            <IconInfo width={15} height={15} />
            演示指南
          </button>
        </div>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero-copy">
            <div className="eyebrow">
              <IconSpark width={14} height={14} />
              可交互 MVP · 示例数据已就绪
            </div>
            <h1>
              把一个念头，
              <br />
              <span className="hero-line2">
                养成一个<span className="grad-text">会呼吸的世界</span>。
              </span>
            </h1>
            <p className="hero-lead">
              选一个世界，和里面的角色聊两句。它会记住你问过的线索，并把对话收成一张设定卡。
              不用登录，不用配置密钥，打开就能演示。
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
              <li>零配置 · 模拟 AI</li>
              <li>本地保存 · 刷新不丢</li>
              <li>桌面 / 手机自适应</li>
            </ul>
          </div>

          <div className="hero-stage" aria-hidden="true">
            <div className="stage-window">
              <div className="stage-bar">
                <span className="dots"><i /><i /><i /></span>
                <span>雾港钟楼 · 与林雾对话</span>
                <span className="stage-live">演示中</span>
              </div>
              <div className="stage-body">
                <div className="stage-chat">
                  <div className="stage-msg assistant">
                    <span className="mini-avatar" style={{ background: "#e8b878" }}>雾</span>
                    <p>钟楼昨晚又自己响了一声，师傅却只说“风大”。可我检查过，发条是凉的。</p>
                  </div>
                  <div className="stage-msg user">
                    <p>带我去钟楼顶层看看</p>
                  </div>
                  <div className="stage-msg assistant">
                    <span className="mini-avatar" style={{ background: "#e8b878" }}>雾</span>
                    <p>师傅把钥匙藏在修表台第三层抽屉里……那把锁最近有新的划痕。</p>
                  </div>
                </div>
                <div className="stage-card">
                  <div className="stage-card-top">
                    <span className="chip-dot">◆ 设定卡</span>
                    <span className="chip-new">+1</span>
                  </div>
                  <b>林雾的发现：少一枚的齿轮</b>
                  <p>钟楼机芯里少了一枚齿轮，缺口形状与港口旧船锚徽章吻合……</p>
                  <div className="stage-tags"><span>角色线</span><span>钟楼</span><span>线索</span></div>
                </div>
              </div>
            </div>
            <span className="float-chip chip-a">世界观 · 3 个</span>
            <span className="float-chip chip-b">角色 · 6 位</span>
            <span className="float-chip chip-c">设定卡自动归档</span>
          </div>
        </section>

        <section className="section" id="worlds">
          <div className="section-head">
            <div>
              <span className="section-kicker">01 / 选一个世界</span>
              <h2>三个打开就能玩的世界</h2>
            </div>
            <p>每个世界自带角色、开场对话和 2 张示例设定卡，点进去就能继续聊。</p>
          </div>
          <div className="world-grid">
            {WORLDS.map((world) => (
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
              <h2>三步，走完核心体验</h2>
            </div>
            <p>全程不超过 3 分钟，不需要注册，也不会出现空页面。</p>
          </div>
          <div className="how-grid">
            <article className="how-card">
              <span className="how-num">01</span>
              <IconChat width={22} height={22} />
              <h3>选世界，和角色说句话</h3>
              <p>点一句预设追问，或自己输入。角色会按世界观和性格回应，并记住上下文。</p>
            </article>
            <article className="how-card">
              <span className="how-num">02</span>
              <IconCards width={22} height={22} />
              <h3>把对话收成设定卡</h3>
              <p>关键回复会自动生成设定卡，右侧设定集立即出现；也可以随时手动提炼一张。</p>
            </article>
            <article className="how-card">
              <span className="how-num">03</span>
              <IconArrowLeft width={22} height={22} />
              <h3>导出，带走你的故事</h3>
              <p>一键下载 Markdown 或复制 JSON。所有内容保存在本机浏览器，刷新也不会丢。</p>
            </article>
          </div>
        </section>

        <section className="section about" id="about">
          <div className="about-card">
            <div className="about-head">
              <span className="section-kicker">03 / 一页项目说明</span>
              <h2>次元世界 CYSJ 是什么？</h2>
              <p>一个面向角色扮演与故事创作者的轻量工作台：把“灵感 → 世界 → 对话 → 设定集”收进同一条路径。</p>
            </div>
            <div className="about-grid">
              <div>
                <span className="about-label">问题</span>
                <p>脑洞很多，但世界观、角色设定和对话灵感散落在聊天记录里，很难沉淀成可复用的素材。</p>
              </div>
              <div>
                <span className="about-label">方案</span>
                <p>用角色对话作为入口，让世界自己“说话”，再把关键回复自动沉淀成结构化设定卡。</p>
              </div>
              <div>
                <span className="about-label">给谁用</span>
                <p>网文作者、跑团主持人、角色扮演爱好者，以及需要快速展示世界观的独立创作者。</p>
              </div>
              <div>
                <span className="about-label">当前进展</span>
                <p>本次交付为可对外演示的 MVP：3 个示例世界、6 位角色、模拟 AI、本地保存与卡片导出。</p>
              </div>
              <div>
                <span className="about-label">下一步</span>
                <p>接入真实模型与流式输出、世界书导入、多角色群聊和云端同步；当前界面已预留 AI 接口层。</p>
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
        <span>次元世界 CYSJ · 可交互演示版 MVP</span>
        <span>示例数据 + 模拟 AI · 无需密钥 · 数据仅保存在本机</span>
      </footer>
    </div>
  );
}