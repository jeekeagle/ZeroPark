// scripts/fix-base-paths-v3.mjs
// 第三轮：给 B 加上尾部斜杠（确保 ${B}path 变成 /ZeroPark/path）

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

  // 1) 更新 B 的定义，确保总是以 / 结尾
  // 旧：const B = import.meta.env.BASE_URL;
  // 新：const B = (import.meta.env.BASE_URL || '/').replace(/\/?$/, '/');
  content = content.replace(
    /const B = import\.meta\.env\.BASE_URL;/g,
    "const B = (import.meta.env.BASE_URL || '/').replace(/\\/?$/, '/');"
  );

  if (content !== original) {
    writeFileSync(file, content);
    totalChanged++;
    console.log(`✓ ${file}`);
  }
}

console.log(`\n完成：${totalChanged} 个文件已修改`);