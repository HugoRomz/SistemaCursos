import packageJson from "../../package.json";

const currentYear = new Date().getFullYear();

export const APP_CONFIG = {
  name: "SIGESTs",
  url: "https://localhost",
  repository: "",
  version: packageJson.version,
  copyright: `© ${currentYear}, Studio Admin.`,
  meta: {
    title: "SIGEST",
    description: "Sistema",
  },
};
