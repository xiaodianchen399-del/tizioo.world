import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://tizioo.world',
  trailingSlash: 'always',
  build: { format: 'directory' },
  // 机场推荐搬到了首页，旧地址 /jichang/ 跳过去；/jichang/<分类>/ 还在
  redirects: { '/jichang/': '/', '/paihang/': '/tizi/' },
});
