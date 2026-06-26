// ============================================================================
// Apodex · 统一内容模型
// 所有模块都基于「内容对象」骨架：title + date + tags + cover + draft
// 各模块在自己的 schema 中扩展 metadata
// ============================================================================

import { defineCollection, z, reference } from 'astro:content';

// 公共字段
const commonFields = {
  title: z.string(),
  date: z.coerce.date(),
  updated: z.coerce.date().optional(),
  tags: z.array(z.string()).default([]),
  cover: z.string().optional(),
  draft: z.boolean().default(false),
  summary: z.string().optional(),
};

// ----------------------------------------------------------------------------
// 1. 博客（posts）
// ----------------------------------------------------------------------------
const posts = defineCollection({
  type: 'content',
  schema: z.object({
    ...commonFields,
    category: z.string().optional(),
    relatedBooks: z.array(reference('books')).optional(),
    relatedProjects: z.array(reference('projects')).optional(),
  }),
});

// ----------------------------------------------------------------------------
// 2. 书单（books）
// ----------------------------------------------------------------------------
const books = defineCollection({
  type: 'content',
  schema: z.object({
    ...commonFields,
    author: z.string(),
    isbn: z.string().optional(),
    publisher: z.string().optional(),
    publishYear: z.number().int().optional(),
    pages: z.number().int().optional(),
    // 状态：想读 / 在读 / 已读 / 弃读
    status: z.enum(['wishlist', 'reading', 'read', 'abandoned']).default('wishlist'),
    // 0-5 分
    rating: z.number().min(0).max(5).optional(),
    startedAt: z.coerce.date().optional(),
    finishedAt: z.coerce.date().optional(),
    relatedPosts: z.array(reference('posts')).optional(),
  }),
});

// ----------------------------------------------------------------------------
// 3. 电影单（films）
// ----------------------------------------------------------------------------
const films = defineCollection({
  type: 'content',
  schema: z.object({
    ...commonFields,
    director: z.string(),
    year: z.number().int(),
    region: z.string().optional(),
    genre: z.array(z.string()).default([]),
    duration: z.number().int().optional(), // 分钟
    rating: z.number().min(0).max(5).optional(),
    watchedAt: z.coerce.date().optional(),
    // 短评 / 长评：markdown 写在 content 里
  }),
});

// ----------------------------------------------------------------------------
// 4. 项目集（projects）
// ----------------------------------------------------------------------------
const projects = defineCollection({
  type: 'content',
  schema: z.object({
    ...commonFields,
    role: z.string().optional(),          // 我的角色
    team: z.string().optional(),           // 团队
    client: z.string().optional(),
    duration: z.string().optional(),      // 例如 "2023.03 - 2024.06"
    tech: z.array(z.string()).default([]), // 技术栈
    status: z.enum(['planning', 'active', 'shipped', 'archived']).default('active'),
    featured: z.boolean().default(false),
    links: z
      .object({
        demo: z.string().url().optional(),
        repo: z.string().url().optional(),
        article: z.string().url().optional(),
      })
      .optional(),
    relatedPosts: z.array(reference('posts')).optional(),
  }),
});

// ----------------------------------------------------------------------------
// 5. 工作日志（logs）
// 三档粒度：daily / weekly / monthly，都放在 logs 集合
// ----------------------------------------------------------------------------
const logs = defineCollection({
  type: 'content',
  schema: z.object({
    ...commonFields,
    // 粒度
    period: z.enum(['daily', 'weekly', 'monthly', 'quarterly']),
    // 起止时间（便于按时间范围筛选）
    periodStart: z.coerce.date(),
    periodEnd: z.coerce.date(),
    // 模板类型（可选）
    template: z.enum(['kpt', 'okr', 'free', 'reflection']).optional(),
    // 关联项目
    relatedProjects: z.array(reference('projects')).optional(),
    // 是否公开（默认私密）
    visibility: z.enum(['private', 'unlisted', 'public']).default('private'),
  }),
});

// ----------------------------------------------------------------------------
// 6. 女儿的成长记录（daughter）
// 三种子类型：artwork / story / milestone
// ----------------------------------------------------------------------------
const daughter = defineCollection({
  type: 'content',
  schema: z.object({
    ...commonFields,
    // 子类型
    kind: z.enum(['artwork', 'story', 'milestone', 'photo']),
    // 女儿当时的年龄
    ageYears: z.number().int().min(0).max(20).optional(),
    ageMonths: z.number().int().min(0).max(11).optional(),
    // 画作/故事的多个媒体（图片、音频、视频）
    media: z
      .array(
        z.object({
          type: z.enum(['image', 'audio', 'video']),
          src: z.string(),
          caption: z.string().optional(),
        })
      )
      .default([]),
    // 相关的家人（爸爸视角）
    narrator: z.string().default('爸爸'),
    // 心情 / 标签
    mood: z.string().optional(),
  }),
});

export const collections = {
  posts,
  books,
  films,
  projects,
  logs,
  daughter,
};