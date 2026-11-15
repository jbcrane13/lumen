// Copies the stylesheets and tokens.json into dist/ next to the JS build.
import { copyFileSync, mkdirSync } from "node:fs";
mkdirSync("dist", { recursive: true });
for (const f of ["tokens.css", "lumen.css", "styles.css", "fonts.css"]) copyFileSync(`src/${f}`, `dist/${f}`);
copyFileSync("../Design/tokens.json", "dist/tokens.json");
