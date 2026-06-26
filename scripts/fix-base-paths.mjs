// scripts/fix-base-paths.mjs
// 给所有内部链接加上 base URL 前缀（适配项目级 GitHub Pages 部署）
//
// 替换规则：
//   href="/reading"  →  href={`${B}reading`}
//   href="/blog/welcome"  →  href={`${B}blog/welcome`}
//
// 并在每个 .astro 文件的 frontmatter 顶部加：
//   const B = import.meta.env.BASE_URL;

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

  // 1) 在第一个 --- 后插入 const B
  if (content.startsWith('---\n')) {
    const idx = content.indexOf('\n---\n', 4);
    if (idx > -1) {
      const insertAt = idx + 1; // 在第一个 \n 之后
      const before = content.slice(0, insertAt);
      const after = content.slice(insertAt);
      // 已经在前面定义过就不重复加
      if (!before.includes('import.meta.env.BASE_URL')) {
        content = before + 'const B = import.meta.env.BASE_URL;\n' + after;
      }
    }
  }

  // 2) 替换 href="/X" 为 href={`${B}X`}
  //    不替换外链、协议相对链接、已经是模板字面量的
  content = content.replace(
    /href="\/([a-zA-Z0-9][a-zA-Z0-9_\-/]*)"/g,
    'href={`${B}$1`}'
  );

  // 3) 同样的规则也用于 src 属性（如果以后图片路径用绝对路径）
  content = content.replace(
    /src="\/([a-zA-Z0-9][a-zA-Z0-9_\-/]*\.(jpg|jpeg|png|webp|gif|svg|mp3|mp4|webm))"/g,
    'src={`${B}$1`}'
  );

  if (content !== original) {
    writeFileSync(file, content);
    totalChanged++;
    console.log(`✓ ${file}`);
  }
}

console.log(`\n完成：${totalChanged} 个文件已修改`);