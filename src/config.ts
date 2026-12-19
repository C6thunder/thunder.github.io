export const BASE = import.meta.env.BASE_URL.endsWith('/')
  ? import.meta.env.BASE_URL
  : import.meta.env.BASE_URL + '/';

const env = import.meta.env as Record<string, string | undefined>;
const DEFAULT_EDITOR_API = 'https://thunder-blog-editor.c6thunder-blog.workers.dev';
export const EDITOR_API = (env.PUBLIC_EDITOR_API_URL || DEFAULT_EDITOR_API).replace(/\/+$/, '');

export const SITE = {
  title: 'Thunder 的笔记',
  subtitle: '记录生活点滴',
  author: 'Thunder',
  email: '15346046526@163.com',
  github: 'https://github.com/C6thunder',
  githubName: 'C6thunder',
  repo: 'C6thunder/thunder.github.io',
  profile: {
    role: '学生',
    location: '中国',
    interests: '编程、阅读'
  },
  giscus: {
    repo: 'C6thunder/thunder.github.io',
    repoId: 'R_kgDOQSOcVA',
    category: 'Announcements',
    categoryId: 'DIC_kwDOQSOcVM4DNx1g'
  }
};

export function url(path = ''): string {
  return BASE + path.replace(/^\/+/, '');
}
