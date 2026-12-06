
import { useEffect, useState, useSyncExternalStore } from "react";
import { ThemeContext } from "./context/themeContext";

const defaultSettings = {
  mode: "light",
  primary: "#6256D9",
  accent: "#8B7CF6",
  background: "#F7F8FC",
  surface: "#FFFFFF",
  text: "#20243A",
  font: "Inter",
  fontSize: "16px",
  radius: "12px",
  layout: "comfortable",
};

const darkModeQuery = "(prefers-color-scheme: dark)";

function subscribeToSystemTheme(callback) {
  const query = window.matchMedia(darkModeQuery);
  query.addEventListener("change", callback);
  return () => query.removeEventListener("change", callback);
}

function useSystemPrefersDark() {
  return useSyncExternalStore(
    subscribeToSystemTheme,
    () => window.matchMedia(darkModeQuery).matches,
    () => false
  );
}

export function ThemeProvider({ children }) {
  const [settings, setSettings] = useState(() => {
    try {
      const saved = localStorage.getItem("smartpyq-settings");
      return saved ? { ...defaultSettings, ...JSON.parse(saved) } : defaultSettings;
    } catch {
      return defaultSettings;
    }
  });
  const systemDark = useSystemPrefersDark();

  // "system" mode stays in sync with the OS theme while the app is open.
  const isDark =
    settings.mode === "dark" || (settings.mode === "system" && systemDark);

  useEffect(() => {
    const root = document.documentElement;

    root.style.setProperty("--primary", settings.primary);
    root.style.setProperty("--accent", settings.accent);
    root.style.setProperty("--background", isDark ? "#171827" : settings.background);
    root.style.setProperty("--surface", isDark ? "#25263A" : settings.surface);
    root.style.setProperty("--text", isDark ? "#F4F3FF" : settings.text);
    root.style.setProperty("--font-family", settings.font);
    root.style.setProperty("--font-size", settings.fontSize);
    root.style.setProperty("--radius", settings.radius);
    root.style.setProperty(
      "--content-gap",
      settings.layout === "compact" ? "10px" : "20px"
    );

    root.dataset.theme = isDark ? "dark" : "light";

    localStorage.setItem("smartpyq-settings", JSON.stringify(settings));
  }, [settings, isDark]);

  const updateSetting = (key, value) => {
    setSettings((previous) => ({ ...previous, [key]: value }));
  };

  const resetSettings = () => setSettings(defaultSettings);

  return (
    <ThemeContext.Provider
      value={{ settings, updateSetting, resetSettings, isDark }}
    >
      {children}
    </ThemeContext.Provider>
  );
}
