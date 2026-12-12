import packageJson from "../../package.json";

const currentYear = new Date().getFullYear();

export const APP_CONFIG = {
  name: "Sistema de Cursos",
  url: "https://localhost",
  repository: "",
  version: packageJson.version,
  copyright: `© ${currentYear}, Studio Admin.`,
  meta: {
    title: "Sistema de Cursos",
    description: "Sistema de Cursos",
  },
};
