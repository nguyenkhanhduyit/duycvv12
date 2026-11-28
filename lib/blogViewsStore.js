import { kv } from '@vercel/kv';

export const BLOG_VIEWS_KEY = 'blog_post_views';

export async function getBlogViewsMap() {
  try {
    const raw = await kv.get(BLOG_VIEWS_KEY);
    if (!raw) return {};
    return typeof raw === 'string' ? JSON.parse(raw) : raw;
  } catch {
    return {};
  }
}

export function resolveViewCount(slug, viewsMap, embeddedViews = 0) {
  const stored = parseInt(viewsMap?.[slug], 10);
  const embedded = parseInt(embeddedViews, 10) || 0;
  if (!Number.isFinite(stored) || stored < 0) return embedded;
  return Math.max(embedded, stored);
}

export async function getViewCount(slug, embeddedViews = 0) {
  const map = await getBlogViewsMap();
  return resolveViewCount(slug, map, embeddedViews);
}

export async function incrementViewCount(slug, embeddedViews = 0) {
  const map = await getBlogViewsMap();
  const next = resolveViewCount(slug, map, embeddedViews) + 1;
  map[slug] = next;
  await kv.set(BLOG_VIEWS_KEY, JSON.stringify(map));
  return next;
}

export function mergeViewsIntoPosts(data, viewsMap) {
  if (!data?.blog?.posts?.length || !viewsMap) return data;
  return {
    ...data,
    blog: {
      ...data.blog,
      posts: data.blog.posts.map((post) => {
        const slug = post?.slug;
        if (!slug) return post;
        const views = resolveViewCount(slug, viewsMap, post.views);
        const embedded = parseInt(post.views, 10) || 0;
        return views === embedded ? post : { ...post, views };
      }),
    },
  };
}

export async function mergeBlogViewsIntoData(data) {
  if (!data) return data;
  const map = await getBlogViewsMap();
  return mergeViewsIntoPosts(data, map);
}

export function isCountableBlogPost(post) {
  return (
    post &&
    post.status === 'published' &&
    (post.visible !== false || Boolean(post.featured))
  );
}

export function findCountablePostBySlug(posts, slug) {
  return (posts || []).find((p) => p.slug === slug && isCountableBlogPost(p));
}
