import {
  cpSync,
  mkdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";

const rootDir = resolve(fileURLToPath(new URL("..", import.meta.url)));
const distDir = resolve(rootDir, "dist");
const assetsDir = resolve(rootDir, "assets");
const imageDir = resolve(rootDir, "image");

rmSync(assetsDir, { recursive: true, force: true });
mkdirSync(assetsDir, { recursive: true });
cpSync(resolve(distDir, "assets"), assetsDir, { recursive: true });
rmSync(imageDir, { recursive: true, force: true });
cpSync(resolve(distDir, "image"), imageDir, { recursive: true });
cpSync(
  resolve(distDir, "Sourav_Das_Frontend_Developer_Resume.pdf"),
  resolve(rootDir, "Sourav_Das_Frontend_Developer_Resume.pdf"),
);
const indexHtml = readFileSync(resolve(distDir, "index.html"), "utf8").replace(
  /\r\n?/g,
  "\n",
);
writeFileSync(resolve(rootDir, "index.html"), indexHtml);
