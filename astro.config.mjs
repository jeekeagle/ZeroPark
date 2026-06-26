// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

// 项目级 GitHub Pages 部署配置：
// 用户名：jeekeagle
// 仓库名：ZeroPark
// 部署后地址：https://jeekeagle.github.io/ZeroPark
//
// 如果以后绑定了自定义域名，把 site 和 base 改成对应值即可。

const SITE_URL = 'https://jeekeagle.github.io/ZeroPark';

export default defineConfig({
  site: SITE_URL,
  base: '/ZeroPark',
  integrations: [
    mdx(),
    sitemap(),
  ],
  markdown: {
    shikiConfig: {
      theme: 'github-dark-dimmed',
      wrap: true,
    },
  },
  build: {
    inlineStylesheets: 'auto',
  },
});