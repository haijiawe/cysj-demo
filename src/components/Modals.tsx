import { useEffect } from "react";
import { IconArrowLeft, IconClose, IconSpark } from "./Icons";

function useEscape(onClose: () => void) {
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose]);
}

function ModalShell({
  title,
  kicker,
  children,
  onClose,
}: {
  title: string;
  kicker: string;
  children: React.ReactNode;
  onClose: () => void;
}) {
  useEscape(onClose);
  return (
    <div className="modal-scrim" role="presentation" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <section className="modal-panel" role="dialog" aria-modal="true" aria-label={title}>
        <header className="modal-head">
          <div>
            <span className="section-kicker">{kicker}</span>
            <h2>{title}</h2>
          </div>
          <button className="icon-btn" type="button" aria-label="关闭" onClick={onClose}>
            <IconClose />
          </button>
        </header>
        <div className="modal-body">{children}</div>
      </section>
    </div>
  );
}

interface GuideProps {
  onClose: () => void;
  onStart: () => void;
  onReset: () => void;
}

export function GuideModal({ onClose, onStart, onReset }: GuideProps) {
  return (
    <ModalShell title="照着做，3 分钟演示角色扮演 Agent" kicker="DEMO SCRIPT" onClose={onClose}>
      <ol className="guide-list">
        <li>
          <b>0:00–0:20 · 开场</b>
          <p>展示首页：四大名著 + 多种题材、角色扮演 Agent 定位，以及“正在开发打磨中”的状态说明。说一句：“CYSJ 让用户直接和故事里的角色对话。”</p>
        </li>
        <li>
          <b>0:20–0:50 · 进入世界</b>
          <p>点击「西游记 → 进入」。指出左侧的世界简介、角色列表和开场对话——页面不是空的，打开就有内容。</p>
        </li>
        <li>
          <b>0:50–1:50 · 选模型，聊两句</b>
          <p>指一下对话顶部的模型选择器（CYSJ-RP-1 / 豆包 / DeepSeek / GPT 接入中），点预设追问“大圣，白骨精到底是真是假？”，或自己输入“师父为什么总不信悟空？”。等待角色回复，指出回复延续了人物性格与原著线索。</p>
        </li>
        <li>
          <b>1:50–2:30 · 收卡与导出</b>
          <p>第一次回复后，右侧会自动出现一张新设定卡。再点「从对话提炼」生成第二张，然后点「下载 Markdown」导出设定集。</p>
        </li>
        <li>
          <b>2:30–3:00 · 收尾</b>
          <p>切到「红楼梦 / 三国演义 / 星海纪元」展示题材覆盖；切模型证明可选；最后打开「项目简介」说明当前进展与下一步。</p>
        </li>
      </ol>
      <div className="modal-note">
        <IconSpark width={15} height={15} />
        当前为可交互演示版，使用模拟回复，真实模型接口正在开发打磨中；演示前建议先点“重置演示数据”。
      </div>
      <div className="modal-actions">
        <button className="btn btn-ghost btn-sm" type="button" onClick={onReset}>
          重置演示数据
        </button>
        <button className="btn btn-primary" type="button" onClick={onStart}>
          直接进入西游记
          <IconArrowLeft width={16} height={16} style={{ transform: "rotate(180deg)" }} />
        </button>
      </div>
    </ModalShell>
  );
}

export function AboutModal({ onClose, onStart }: { onClose: () => void; onStart: () => void }) {
  return (
    <ModalShell title="次元世界 CYSJ · 角色扮演 Agent 一页简介" kicker="ONE-PAGER" onClose={onClose}>
      <div className="onepager">
        <div>
          <h3>一句话</h3>
          <p>CYSJ 是一个角色扮演 Agent（Roleplay Agent）：把任何故事里的角色，变成能接住你话头、延续世界观、可沉淀设定的对话对象。</p>
        </div>
        <div>
          <h3>问题</h3>
          <p>读者想和喜欢的角色聊两句，创作者想让角色“活起来”；现有 AI 工具偏写作与问答，角色感弱，对话也很难沉淀为可复用的设定。</p>
        </div>
        <div>
          <h3>方案</h3>
          <p>以“选世界 → 选模型 → 和角色对话 → 自动生成设定卡 → 导出”为主线，先覆盖四大名著，再扩展到武侠、悬疑、科幻、西幻等题材。</p>
        </div>
        <div>
          <h3>给谁用</h3>
          <p>网文作者、编剧、跑团主持人、角色扮演爱好者，以及需要角色互动能力的 IP 方与内容平台。</p>
        </div>
        <div>
          <h3>当前进展</h3>
          <p>可交互 MVP：8 个世界、16 位角色、48 条种子消息、16 张示例设定卡；支持模型选择（演示模型 + 多模型接入位）、本地保存、Markdown / JSON 导出与三套主题。产品正在开发打磨中。</p>
        </div>
        <div>
          <h3>下一步</h3>
          <p>接入真实模型流式输出与多模型路由、角色长期记忆、世界书导入与自建世界、多角色群聊、云端同步与分享链接。</p>
        </div>
        <div>
          <h3>技术说明</h3>
          <p>React + Vite + TypeScript，纯前端；AI 接口封装在 src/lib/ai.ts，默认使用演示模型，配置 .env 后可切换 OpenAI 兼容接口。</p>
        </div>
      </div>
      <div className="modal-actions">
        <button className="btn btn-ghost btn-sm" type="button" onClick={onClose}>
          先看看首页
        </button>
        <button className="btn btn-primary" type="button" onClick={onStart}>
          开始体验
          <IconArrowLeft width={16} height={16} style={{ transform: "rotate(180deg)" }} />
        </button>
      </div>
    </ModalShell>
  );
}