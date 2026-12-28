import { useEffect, useMemo, useState } from "react";
import { getModel, getProfile, MODELS } from "../data/models";
import type { ModelProfile, ModelSettings } from "../types";
import { IconCheck, IconClose, IconKey, IconSettings, IconSpark } from "./Icons";

interface ModelModalProps {
  settings: ModelSettings;
  initialProviderId?: string;
  onClose: () => void;
  onSave: (providerId: string, profile: ModelProfile) => void;
  onUseDemo: () => void;
}

export function ModelModal({ settings, initialProviderId, onClose, onSave, onUseDemo }: ModelModalProps) {
  const initial =
    initialProviderId && MODELS.some((m) => m.id === initialProviderId)
      ? initialProviderId
      : settings.activeId !== "cysj-rp-1"
        ? settings.activeId
        : "deepseek";
  const [providerId, setProviderId] = useState(initial);
  const option = useMemo(() => getModel(providerId), [providerId]);
  const [baseUrl, setBaseUrl] = useState("");
  const [modelName, setModelName] = useState("");
  const [apiKey, setApiKey] = useState("");
  const [displayName, setDisplayName] = useState("");
  const [showKey, setShowKey] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const profile = getProfile(settings, providerId);
    setBaseUrl(profile.baseUrl);
    setModelName(profile.model);
    setApiKey(profile.apiKey);
    setDisplayName(profile.name ?? "");
    setShowKey(false);
    setError("");
  }, [providerId, settings]);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose]);

  function submit() {
    if (option.kind === "demo") {
      onUseDemo();
      return;
    }
    const base = baseUrl.trim().replace(/\/$/, "");
    const model = modelName.trim();
    const key = apiKey.trim();
    if (!base) {
      setError("请填写 API Base URL");
      return;
    }
    if (!/^https?:\/\//i.test(base)) {
      setError("API Base URL 需要以 http:// 或 https:// 开头");
      return;
    }
    if (window.location.protocol === "https:" && base.startsWith("http://")) {
      setError("线上页面是 HTTPS，浏览器会拦截 http:// 接口，请填写 https:// 地址");
      return;
    }
    if (!model) {
      setError(option.id === "doubao" ? "请填写模型 ID 或方舟推理接入点 ID" : "请填写模型 ID");
      return;
    }
    if (!key) {
      setError("请填写 API Key");
      return;
    }
    onSave(providerId, {
      baseUrl: base,
      model,
      apiKey: key,
      name: providerId === "custom" ? displayName.trim() : "",
    });
  }

  return (
    <div className="modal-scrim" role="presentation" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <section className="modal-panel model-modal" role="dialog" aria-modal="true" aria-label="模型与密钥设置">
        <header className="modal-head">
          <div>
            <span className="section-kicker">MODEL & API KEY</span>
            <h2>模型与密钥设置</h2>
          </div>
          <button className="icon-btn" type="button" aria-label="关闭" onClick={onClose}>
            <IconClose />
          </button>
        </header>

        <div className="modal-body">
          <div className="model-provider-grid" role="tablist" aria-label="选择模型供应商">
            {MODELS.map((m) => {
              const active = m.id === providerId;
              return (
                <button
                  key={m.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  className={`model-provider ${active ? "is-on" : ""}`}
                  onClick={() => setProviderId(m.id)}
                >
                  <b>{m.name}</b>
                  <em>{m.kind === "demo" ? "免密钥" : settings.profiles[m.id]?.apiKey ? "已保存密钥" : m.vendor}</em>
                </button>
              );
            })}
          </div>

          {option.kind === "demo" ? (
            <div className="model-demo-note">
              <IconSpark width={16} height={16} />
              <div>
                <b>CYSJ-RP-1 演示模型</b>
                <p>内置角色扮演演示模型，无需密钥，可直接体验单人对话与多人群聊。切换演示模型不会消耗任何接口额度。</p>
              </div>
            </div>
          ) : (
            <div className="model-form">
              {option.id === "custom" && (
                <label className="field">
                  <span>显示名称</span>
                  <input
                    type="text"
                    value={displayName}
                    onChange={(e) => setDisplayName(e.target.value)}
                    placeholder="例如 我的本地模型 / 公司网关"
                    autoComplete="off"
                  />
                </label>
              )}
              <label className="field">
                <span>API Base URL</span>
                <input
                  type="url"
                  value={baseUrl}
                  onChange={(e) => setBaseUrl(e.target.value)}
                  placeholder={option.baseUrl || "https://your-api.example.com/v1"}
                  autoComplete="off"
                  spellCheck={false}
                />
                <small>OpenAI 兼容接口地址，实际请求会发往 <code>/chat/completions</code></small>
              </label>
              <label className="field">
                <span>模型 ID{option.id === "doubao" ? " / 推理接入点 ID" : ""}</span>
                <input
                  type="text"
                  value={modelName}
                  onChange={(e) => setModelName(e.target.value)}
                  placeholder={option.modelPlaceholder || "例如 deepseek-chat"}
                  autoComplete="off"
                  spellCheck={false}
                />
              </label>
              <label className="field">
                <span>API Key</span>
                <div className="key-row">
                  <input
                    type={showKey ? "text" : "password"}
                    value={apiKey}
                    onChange={(e) => setApiKey(e.target.value)}
                    placeholder={option.keyPlaceholder || "填写接口 API Key"}
                    autoComplete="off"
                    spellCheck={false}
                  />
                  <button className="btn btn-ghost btn-sm key-toggle" type="button" onClick={() => setShowKey((v) => !v)}>
                    {showKey ? "隐藏" : "显示"}
                  </button>
                </div>
              </label>
              {error && <p className="form-error" role="alert">{error}</p>}
              <div className="model-security-note">
                <IconKey width={14} height={14} />
                <span>
                  密钥仅保存在当前浏览器 localStorage，不会上传到本站服务器；对话会由浏览器直接请求你填写的 API 地址。
                  若接口不支持浏览器跨域（CORS）或密钥无效，会自动回退到演示模型。
                </span>
              </div>
            </div>
          )}

          <div className="modal-actions">
            <button className="btn btn-ghost btn-sm" type="button" onClick={onClose}>
              取消
            </button>
            {option.kind === "demo" ? (
              <button className="btn btn-primary" type="button" onClick={onUseDemo}>
                <IconCheck width={15} height={15} />
                使用演示模型
              </button>
            ) : (
              <button className="btn btn-primary" type="button" onClick={submit}>
                <IconSettings width={15} height={15} />
                保存并启用
              </button>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}