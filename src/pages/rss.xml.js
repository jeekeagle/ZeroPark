import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';

export async function GET(context) {
  const posts = await getCollection('posts', ({ data }) => !data.draft);
  return rss({
    title: 'Apodex · 博客',
    description: '阅读、电影、项目、工作与女儿的成长',
    site: context.site ?? 'https://apodex.com',
    items: posts
      .sort((a, b) => b.data.date.getTime() - a.data.date.getTime())
      .map((post) => ({
        title: post.data.title,
        description: post.data.summary ?? '',
        pubDate: post.data.date,
        link: `/blog/${post.slug}/`,
        categories: post.data.tags,
      })),
    customData: '<language>zh-CN</language>',
  });
}