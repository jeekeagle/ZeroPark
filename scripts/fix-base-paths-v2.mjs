// scripts/fix-base-paths-v2.mjs
// 第二轮修复：处理模板字面量和剩余情况
//
// 第一轮已经处理：
//   href="/path"  →  href={`${B}path`}
//   src="/path"   →  src={`${B}path`}
//
// 这一轮处理：
//   href={`/path`}                       →  href={`${B}path`}
//   href={`/path/${var}`}                →  href={`${B}path/${var}`}
//   href={`/path/${var}/more`}           →  href={`${B}path/${var}/more`}
//   src={`/path/${var}`}                 →  src={`${B}path/${var}`}

import { readFileSync, writeFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

function walk(dir) {
  const out = [];
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    const s = statSync(p);
    if (s.isDirectory()) out.push(...walk(p));
    else if (name.endsWith('.astro')) out.push(p);
  }
  return out;
}

const files = walk('src');

let totalChanged = 0;
for (const file of files) {
  let content = readFileSync(file, 'utf8');
  const original = content;

  // 模板字面量里的路径：href={`/X`} 或 href={`/X/${var}`} 等
  // 模式：以 / 开头，后跟字母数字/_/-，可后接 ${...} 表达式（递归），最后是 `}
  // 简化处理：只匹配一级和两级的简单情况

  // href={`/X`}  (literal only inside backticks)
  content = content.replace(
    /href=\{`\/([a-zA-Z0-9_\-/]+)`\}/g,
    'href={`${B}$1`}'
  );

  // href={`/X/${var}`} (one template literal segment)
  content = content.replace(
    /href=\{`\/([a-zA-Z0-9_\-/]+)\$\{([^}]+)\}`\}/g,
    'href={`${B}$1${$2}`}'
  );

  // src={`/X/${var}`} 同理
  content = content.replace(
    /src=\{`\/([a-zA-Z0-9_\-/]+)\$\{([^}]+)\}`\}/g,
    'src={`${B}$1${$2}`}'
  );

  if (content !== original) {
    writeFileSync(file, content);
    totalChanged++;
    console.log(`✓ ${file}`);
  }
}

console.log(`\n完成：${totalChanged} 个文件已修改`);