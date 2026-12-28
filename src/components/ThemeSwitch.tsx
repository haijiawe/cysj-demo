import type { ThemeId } from "../types";
import { IconContrast, IconMoon, IconSun } from "./Icons";

const OPTIONS: Array<{ id: ThemeId; label: string; icon: typeof IconMoon }> = [
  { id: "night", label: "星夜主题", icon: IconMoon },
  { id: "white", label: "纯白主题", icon: IconSun },
  { id: "black", label: "纯黑主题", icon: IconContrast },
];

export function ThemeSwitch({
  theme,
  onChange,
}: {
  theme: ThemeId;
  onChange: (theme: ThemeId) => void;
}) {
  return (
    <div className="theme-switch" role="group" aria-label="切换主题">
      {OPTIONS.map((opt) => {
        const Icon = opt.icon;
        return (
          <button
            key={opt.id}
            type="button"
            className={`theme-btn ${theme === opt.id ? "is-on" : ""}`}
            aria-label={opt.label}
            aria-pressed={theme === opt.id}
            title={opt.label}
            onClick={() => onChange(opt.id)}
          >
            <Icon width={15} height={15} />
          </button>
        );
      })}
    </div>
  );
}