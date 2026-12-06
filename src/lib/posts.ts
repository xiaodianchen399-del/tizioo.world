// 读取 src/content/<栏目>/*.md。新增文章只需要在对应栏目目录里加一个 Markdown 文件。
// frontmatter：title / description / date / updated（可选）

const mods = import.meta.glob('../content/*/*.md', { eager: true }) as Record<string, any>;

export type Post = {
  section: string;
  slug: string;
  url: string;
  title: string;
  description: string;
  date: string;
  updated?: string;
  Content: any;
};

export const posts: Post[] = Object.entries(mods)
  .map(([path, m]) => {
    const [, section, slug] = path.match(/content\/([^/]+)\/([^/]+)\.md$/)!;
    return { section, slug, url: `/${section}/${slug}/`, ...m.frontmatter, Content: m.Content } as Post;
  })
  .sort((a, b) => (a.date < b.date ? 1 : -1));

export const bySection = (s: string) => posts.filter((p) => p.section === s);
