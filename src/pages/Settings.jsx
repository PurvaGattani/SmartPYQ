
import { useTheme } from "../context/themeContext";
import { Link } from "react-router-dom";
import { ArrowLeft, RotateCcw, Palette } from "lucide-react";
import "./Settings.css";

const presets = [
  {
    name: "Light",
    mode: "light",
    primary: "#6256D9",
    accent: "#8B7CF6",
    background: "#F7F8FC",
    surface: "#FFFFFF",
    text: "#20243A",
  },
  {
    name: "Dark",
    mode: "dark",
    primary: "#8B7CF6",
    accent: "#B5A9FF",
    background: "#171827",
    surface: "#25263A",
    text: "#F4F3FF",
  },
  {
    name: "Ocean",
    mode: "light",
    primary: "#1976D2",
    accent: "#42A5F5",
    background: "#EAF2FF",
    surface: "#FFFFFF",
    text: "#193B64",
  },
  {
    name: "Purple",
    mode: "light",
    primary: "#8046C8",
    accent: "#B388EB",
    background: "#F3EFFF",
    surface: "#FFFFFF",
    text: "#35204F",
  },
  {
    name: "Forest",
    mode: "light",
    primary: "#238653",
    accent: "#52B788",
    background: "#E9F8F0",
    surface: "#FFFFFF",
    text: "#174B34",
  },
  {
    name: "Sunset",
    mode: "light",
    primary: "#D45B35",
    accent: "#F29A63",
    background: "#FFF0E8",
    surface: "#FFFFFF",
    text: "#66301E",
  },
];

function Settings() {
  const { settings, updateSetting, resetSettings } = useTheme();

  const applyPreset = (preset) => {
    Object.entries(preset).forEach(([key, value]) => {
      updateSetting(key, value);
    });
  };

  return (
    <div className="settings-page">
      <header className="settings-header">
        <Link to="/dashboard" className="settings-back">
          <ArrowLeft size={18} /> Back to Dashboard
        </Link>
        <h1><Palette size={25} /> Appearance Studio</h1>
        <p>Personalize your SmartPYQ experience.</p>
      </header>

      <main className="settings-content">
        <section className="settings-section">
          <h2>Choose a theme</h2>
          <div className="theme-grid">
            {presets.map((preset) => (
              <button
                key={preset.name}
                className="theme-card"
                onClick={() => applyPreset(preset)}
              >
                <div
                  className="theme-preview"
                  style={{ background: preset.background }}
                >
                  <div
                    className="theme-preview-sidebar"
                    style={{ background: preset.primary }}
                  />
                  <div className="theme-preview-card"
                    style={{ background: preset.surface }}
                  />
                </div>
                <span>{preset.name}</span>
              </button>
            ))}
          </div>
        </section>

        <section className="settings-section">
          <h2>Appearance mode</h2>
          <select
            value={settings.mode}
            onChange={(e) => updateSetting("mode", e.target.value)}
          >
            <option value="light">Light Mode</option>
            <option value="dark">Dark Mode</option>
            <option value="system">Use System Settings</option>
          </select>
        </section>

        <section className="settings-section">
          <h2>Custom colours</h2>
          <div className="colour-grid">
            {[
              ["Primary Colour", "primary"],
              ["Accent Colour", "accent"],
              ["Background Colour", "background"],
              ["Card Colour", "surface"],
              ["Text Colour", "text"],
            ].map(([label, key]) => (
              <label className="colour-control" key={key}>
                <span>{label}</span>
                <input
                  type="color"
                  value={settings[key]}
                  onChange={(e) => updateSetting(key, e.target.value)}
                />
              </label>
            ))}
          </div>
        </section>

        <section className="settings-section">
          <h2>Typography</h2>
          <label className="settings-control">
            Font family
            <select
              value={settings.font}
              onChange={(e) => updateSetting("font", e.target.value)}
            >
              <option value="Inter">Inter</option>
              <option value="Poppins">Poppins</option>
              <option value="Roboto">Roboto</option>
            </select>
          </label>

          <label className="settings-control">
            Font size
            <select
              value={settings.fontSize}
              onChange={(e) => updateSetting("fontSize", e.target.value)}
            >
              <option value="14px">Small</option>
              <option value="16px">Medium</option>
              <option value="18px">Large</option>
              <option value="20px">Extra Large</option>
            </select>
          </label>
        </section>

        <section className="settings-section">
          <h2>Layout customization</h2>
          <label className="settings-control">
            Corner style
            <select
              value={settings.radius}
              onChange={(e) => updateSetting("radius", e.target.value)}
            >
              <option value="4px">Sharp</option>
              <option value="12px">Rounded</option>
              <option value="22px">Extra Rounded</option>
            </select>
          </label>

          <label className="settings-control">
            Layout spacing
            <select
              value={settings.layout}
              onChange={(e) => updateSetting("layout", e.target.value)}
            >
              <option value="compact">Compact</option>
              <option value="comfortable">Comfortable</option>
            </select>
          </label>
        </section>

        <section className="settings-section live-preview">
          <h2>Live Preview</h2>
          <div className="preview-card">
            <h3>Welcome to SmartPYQ</h3>
            <p>Your personalized study workspace.</p>
            <button>Sample Button</button>
          </div>
        </section>

        <button className="reset-settings" onClick={resetSettings}>
          <RotateCcw size={17} /> Reset to Default
        </button>
      </main>
    </div>
  );
}

export default Settings;
