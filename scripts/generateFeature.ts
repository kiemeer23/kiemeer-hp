import { mkdirSync, writeFileSync, existsSync } from "fs";
import { join } from "path";

// PascalCase / camelCase 判定用
function toPascalCase(str: string) {
  return str
    .replace(/[-_ ]+./g, s => s.charAt(s.length - 1).toUpperCase()) // -や_の後を大文字化
    .replace(/^\w/, c => c.toUpperCase());
}

const rawName = process.argv[2];
if (!rawName) {
  console.error("❌ usage: bun run scripts/generate.ts <Name>");
  process.exit(1);
}

const name = toPascalCase(rawName); // キャメルをPascalに
const baseDir = join(process.cwd(), "features", name);
const containerDir = join(baseDir, "container");
const presenterDir = join(baseDir, "presenter");

// ディレクトリ作成
if (!existsSync(containerDir)) mkdirSync(containerDir, { recursive: true });
if (!existsSync(presenterDir)) mkdirSync(presenterDir, { recursive: true });

// Container ファイル
const containerFile = join(containerDir, `${name}Container.tsx`);
if (!existsSync(containerFile)) {
  const containerTemplate = `export function ${name}Container() {
  return (
    <>
      <h1>${name}Container</h1>
    </>
  );
}
`;
  writeFileSync(containerFile, containerTemplate, "utf-8");
  console.log(`✅ created ${containerFile}`);
} else {
  console.log(`⚠️ already exists: ${containerFile}`);
}

// Presenter ファイル
const presenterFile = join(presenterDir, "index.ts");
if (!existsSync(presenterFile)) {
  const presenterTemplate = `// presenter for ${name}
export {};
`;
  writeFileSync(presenterFile, presenterTemplate, "utf-8");
  console.log(`✅ created ${presenterFile}`);
} else {
  console.log(`⚠️ already exists: ${presenterFile}`);
}