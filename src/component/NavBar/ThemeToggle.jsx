import React from "react";
import { IoSunny, IoMoon, IoDesktopOutline } from "react-icons/io5";
import { useTheme } from "../../Context/ThemeContext";

const ThemeToggle = ({ showLabels = false }) => {
  const { theme, setTheme, THEMES, mounted } = useTheme();

  if (!mounted) {
    return (
      <div
        className={`h-10 rounded-lg border border-gray-300 dark:border-gray-600 ${showLabels ? "w-full" : "w-[88px]"}`}
        aria-hidden="true"
      />
    );
  }

  const options = [
    { value: THEMES.LIGHT, icon: IoSunny, label: "Light mode", shortLabel: "Light" },
    { value: THEMES.DARK, icon: IoMoon, label: "Dark mode", shortLabel: "Dark" },
    { value: THEMES.SYSTEM, icon: IoDesktopOutline, label: "System theme", shortLabel: "System" },
  ];

  return (
    <div
      className={`flex items-center rounded-lg border border-gray-300 dark:border-gray-600 overflow-hidden ${showLabels ? "w-full" : ""}`}
      role="group"
      aria-label="Theme"
    >
      {options.map(({ value, icon: Icon, label, shortLabel }) => (
        <button
          key={value}
          type="button"
          onClick={() => setTheme(value)}
          title={label}
          aria-label={label}
          aria-pressed={theme === value}
          className={`flex-1 flex items-center justify-center gap-1.5 min-h-10 min-w-10 p-2 transition-colors ${
            theme === value
              ? "bg-primary-600 text-white"
              : "text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
          }`}
        >
          <Icon size={18} className="shrink-0" />
          {showLabels && (
            <span className="hidden sm:inline text-xs font-medium truncate">
              {shortLabel}
            </span>
          )}
        </button>
      ))}
    </div>
  );
};

export default ThemeToggle;
