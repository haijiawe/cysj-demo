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
    <ModalShell title="照着做，3 分钟就能演示" kicker="DEMO SCRIPT" onClose={onClose}>
      <ol className="guide-list">
        <li>
          <b>0:00–0:20 · 开场</b>
          <p>展示首页：三个示例世界与「对话 → 设定卡」的核心价值。说一句：“它解决的是灵感和设定散落、留不下来的问题。”</p>
        </li>
        <li>
          <b>0:20–0:50 · 进入世界</b>
          <p>点击「雾港钟楼 → 进入」。指出左侧的世界简介、角色列表和开场对话——页面不是空的，打开就有内容。</p>
        </li>
        <li>
          <b>0:50–1:50 · 聊两句</b>
          <p>点预设追问“带我去钟楼顶层看看”，或自己输入“你师傅在隐瞒什么？”。等待角色回复，指出回复会延续刚才的线索。</p>
        </li>
        <li>
          <b>1:50–2:30 · 收卡与导出</b>
          <p>第一次回复后，右侧会自动出现一张新设定卡。再点「从对话提炼」生成第二张，然后点「导出 Markdown」下载设定集。</p>
        </li>
        <li>
          <b>2:30–3:00 · 收尾</b>
          <p>刷新页面证明内容没丢；切到手机宽度展示响应式；最后打开「项目简介」说明当前进展与下一步。</p>
        </li>
      </ol>
      <div className="modal-note">
        <IconSpark width={15} height={15} />
        当前使用模拟 AI，零密钥、零费用；演示前建议先点“重置演示数据”，从最干净的状态开始。
      </div>
      <div className="modal-actions">
        <button className="btn btn-ghost btn-sm" type="button" onClick={onReset}>
          重置演示数据
        </button>
        <button className="btn btn-primary" type="button" onClick={onStart}>
          直接进入雾港钟楼
          <IconArrowLeft width={16} height={16} style={{ transform: "rotate(180deg)" }} />
        </button>
      </div>
    </ModalShell>
  );
}

export function AboutModal({ onClose, onStart }: { onClose: () => void; onStart: () => void }) {
  return (
    <ModalShell title="次元世界 CYSJ · 一页项目简介" kicker="ONE-PAGER" onClose={onClose}>
      <div className="onepager">
        <div>
          <h3>一句话</h3>
          <p>给角色扮演与故事创作者，把灵感变成可继续对话、可沉淀设定的世界工作台。</p>
        </div>
        <div>
          <h3>问题</h3>
          <p>脑洞、角色设定和对话片段散落在聊天记录里，难以复用，也很难在 3 分钟内展示给合作者或用户。</p>
        </div>
        <div>
          <h3>方案</h3>
          <p>以“选世界 → 和角色对话 → 自动生成设定卡 → 导出”为主线，用示例世界与模拟 AI 保证零配置可演示。</p>
        </div>
        <div>
          <h3>给谁用</h3>
          <p>网文作者、跑团主持人、角色扮演爱好者、独立创作者与需要展示世界观产品的团队。</p>
        </div>
        <div>
          <h3>当前进展</h3>
          <p>可运行 MVP：3 个世界、6 位角色、18 条种子消息、6 张示例设定卡；支持本地保存、Markdown / JSON 导出与三套主题。</p>
        </div>
        <div>
          <h3>下一步</h3>
          <p>接入真实模型流式输出、世界书导入、多角色群聊、云端同步与更细的设定卡分类。</p>
        </div>
        <div>
          <h3>技术说明</h3>
          <p>React + Vite + TypeScript，纯前端；AI 接口封装在 src/lib/ai.ts，默认 mock，配置 .env 后可切换到 OpenAI 兼容接口。</p>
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