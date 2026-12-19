import { defineConfig } from 'astro/config';
import { satteri } from '@astrojs/markdown-satteri';

// 文章可由访客提交：丢弃 Markdown 中的原始 HTML，并拦截危险协议，避免存储型 XSS。
const SAFE_URL = /^(?:https?:|mailto:|tel:|#|\/|\.|\?)/i;

function sanitizeMarkdown() {
  return {
    name: 'sanitize-markdown',
    raw(_node, ctx) {
      ctx.removeNode(_node);
    },
    element: [
      {
        filter: [
          'script',
          'iframe',
          'object',
          'embed',
          'style',
          'form',
          'input',
          'button',
          'textarea',
          'select',
          'option',
          'link',
          'meta',
          'base'
        ],
        visit(node, ctx) {
          ctx.removeNode(node);
        }
      },
      {
        filter: ['a', 'img'],
        visit(node, ctx) {
          const properties = node.properties || {};
          for (const key of ['href', 'src']) {
            const value = properties[key];
            if (typeof value !== 'string') continue;
            const trimmed = value.trim();
            if (!trimmed.startsWith('#') && !SAFE_URL.test(trimmed)) {
              ctx.removeNode(node);
              return;
            }
          }
        }
      }
    ]
  };
}

export default defineConfig({
  site: 'https://c6thunder.github.io',
  base: '/thunder.github.io',
  trailingSlash: 'always',
  build: { format: 'directory' },

  markdown: {
    processor: satteri({ hastPlugins: [sanitizeMarkdown] })
  }
});