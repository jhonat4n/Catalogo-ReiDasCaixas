import { buildLegacyTheme } from "sanity";

// Paleta da marca aplicada ao Studio: marrom profundo na navegação,
// vermelho da marca nas ações principais e dourado no foco.
export const studioTheme = buildLegacyTheme({
  "--black": "#1C140E",
  "--white": "#FFFDF9",
  "--gray": "#8A7A6C",
  "--gray-base": "#8A7A6C",
  "--component-bg": "#FFFDF9",
  "--component-text-color": "#2A1D14",
  "--brand-primary": "#B8322C",
  "--default-button-color": "#6F6155",
  "--default-button-primary-color": "#B8322C",
  "--default-button-success-color": "#16803F",
  "--default-button-warning-color": "#C98A00",
  "--default-button-danger-color": "#B8322C",
  "--state-info-color": "#3B2A1E",
  "--state-success-color": "#16803F",
  "--state-warning-color": "#C98A00",
  "--state-danger-color": "#B8322C",
  "--main-navigation-color": "#2A1D14",
  "--main-navigation-color--inverted": "#FDF6EC",
  "--focus-color": "#D9A21B",
});
