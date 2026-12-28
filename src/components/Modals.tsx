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
          <p>展示首页：四大名著 + 多种题材、角色扮演 Agent 定位，以及“正在开发打磨中”的状态说明。说一句：“CYSJ 让用户直接和故事里的角色对话，支持单人和多人群聊。”</p>
        </li>
        <li>
          <b>0:20–0:50 · 进入世界</b>
          <p>点击首页预览窗的「进入真实对话」，或点击「西游记 → 进入」。指出左侧的世界简介、角色列表、「全员群聊」入口和开场对话——页面不是空的，打开就有内容。</p>
        </li>
        <li>
          <b>0:50–1:50 · 单人对话 + 群聊</b>
          <p>在「西游记 · 孙悟空」里点预设追问或自己输入，等待角色回复。然后点顶部「群聊」，同一句话会让孙悟空和唐三藏分别按各自性格接话，展示多角色同场能力。</p>
        </li>
        <li>
          <b>1:50–2:20 · 模型与密钥</b>
          <p>点对话顶部模型选择器或齿轮按钮，展示「CYSJ-RP-1 演示模型」与豆包 / DeepSeek / GPT-4o / 自定义模型。可在弹窗填写自己的 API Key、Base URL 和模型 ID，保存后直接对话；密钥只存在本机浏览器。</p>
        </li>
        <li>
          <b>2:20–3:00 · 收卡、导出与收尾</b>
          <p>第一次回复后，右侧会自动出现新设定卡；点「从对话提炼」或「下载 Markdown」展示沉淀能力。最后切到红楼梦 / 星海纪元展示题材覆盖，打开「项目简介」说明进展与下一步。</p>
        </li>
      </ol>
      <div className="modal-note">
        <IconSpark width={15} height={15} />
        默认使用演示模型模拟回复；在模型设置里填写自己的密钥后，会由浏览器直连真实的 OpenAI 兼容接口。演示前建议先点“重置演示数据”。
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
          <p>以“选世界 → 选模型 → 单人对话 / 多人群聊 → 自动生成设定卡 → 导出”为主线，先覆盖四大名著，再扩展到武侠、悬疑、科幻、西幻等题材。</p>
        </div>
        <div>
          <h3>给谁用</h3>
          <p>网文作者、编剧、跑团主持人、角色扮演爱好者，以及需要角色互动能力的 IP 方与内容平台。</p>
        </div>
        <div>
          <h3>当前进展</h3>
          <p>可交互 MVP：8 个世界、16 位角色、48 条单人种子消息 + 8 段群聊开场、16 张示例设定卡；支持单人 / 多人群聊切换、模型选择与自定义 API（Base URL / 模型 ID / 密钥）、本地保存、Markdown / JSON 导出与三套主题。产品正在开发打磨中。</p>
        </div>
        <div>
          <h3>下一步</h3>
          <p>流式输出、角色长期记忆、世界书导入与自建世界、群聊角色间互相接话与@指定角色、云端同步与分享链接。</p>
        </div>
        <div>
          <h3>技术说明</h3>
          <p>React + Vite + TypeScript，纯前端；AI 接口封装在 src/lib/ai.ts，默认使用演示模型；可在界面中填写 OpenAI 兼容接口的 Base URL、模型 ID 与 API Key，密钥仅保存在本机浏览器。</p>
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