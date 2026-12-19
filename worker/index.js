const DEFAULTS = {
  GITHUB_REPO: 'C6thunder/thunder.github.io',
  GITHUB_BRANCH: 'main',
  ALLOWED_ORIGIN: 'https://c6thunder.github.io',
  POSTS_DIR: 'src/content/posts'
};

const ID_RE = /^[a-zA-Z0-9][a-zA-Z0-9._-]{0,80}$/;
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
// Workers Free 套餐每请求 10ms CPU，30000 次约 4ms，给请求处理留出余量。
const PBKDF2_ITERATIONS = 30000;
// 正文上限 300KB，JSON 转义后可能接近两倍，请求体上限留足余量。
const MAX_BODY_BYTES = 700 * 1024;
const MAX_POST_BYTES = 300 * 1024;

class ApiError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

export default {
  async fetch(request, env) {
    return handleRequest(request, env, fetch);
  }
};

export async function handleRequest(request, env, fetchImpl = fetch) {
  const cors = corsHeaders(request, env);
  const url = new URL(request.url);
  const path = url.pathname.replace(/\/+$/, '') || '/';

  try {
    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: cors });
    }
    if (path === '/api/health' && request.method === 'GET') {
      return json({ ok: true }, 200, cors);
    }

    const match = path.match(/^\/api\/posts(?:\/([^/]+))?$/);
    if (!match) throw new ApiError(404, '接口不存在');

    if (request.method === 'GET') {
      await enforceRateLimit(env, 'READ_RATE_LIMITER', `read:${clientIp(request)}`, '请求过于频繁，请稍后再试');
    }

    if (match[1] === undefined) {
      if (request.method !== 'GET') throw new ApiError(405, '不支持的请求方法');
      return await listPosts(env, fetchImpl, cors);
    }

    const id = decodeId(match[1]);
    if (request.method === 'GET') return await getPost(env, fetchImpl, id, cors);
    if (request.method === 'PUT') return await putPost(request, env, fetchImpl, id, cors);
    if (request.method === 'DELETE') return await deletePost(request, env, fetchImpl, id, cors);
    throw new ApiError(405, '不支持的请求方法');
  } catch (error) {
    if (error instanceof ApiError) {
      return json({ message: error.message }, error.status, cors);
    }
    console.error(error);
    return json({ message: '服务端内部错误' }, 500, cors);
  }
}

function corsHeaders(request, env) {
  const configured = setting(env, 'ALLOWED_ORIGIN')
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean);
  const origin = request.headers.get('Origin') || '';
  let allowOrigin = configured[0] || '';
  if (configured.includes('*')) allowOrigin = '*';
  else if (origin && configured.includes(origin)) allowOrigin = origin;
  return {
    'Access-Control-Allow-Origin': allowOrigin,
    'Access-Control-Allow-Methods': 'GET, PUT, DELETE, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Max-Age': '86400',
    'Cache-Control': 'no-store',
    Vary: 'Origin'
  };
}

function clientIp(request) {
  return request.headers.get('CF-Connecting-IP') || 'unknown';
}

async function enforceRateLimit(env, bindingName, key, message) {
  const limiter = env && env[bindingName];
  if (!limiter || typeof limiter.limit !== 'function') return;
  const result = await limiter.limit({ key });
  if (!result || result.success === false) {
    throw new ApiError(429, message);
  }
}

async function enforceWriteRateLimit(request, env) {
  await enforceRateLimit(env, 'WRITE_RATE_LIMITER', 'write:global', '发布过于频繁，请稍后再试');
  await enforceRateLimit(env, 'WRITE_RATE_LIMITER', `write:${clientIp(request)}`, '发布过于频繁，请稍后再试');
}

function json(data, status, cors) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8', ...cors }
  });
}

function setting(env, key) {
  return env && env[key] ? String(env[key]) : DEFAULTS[key];
}

function postsDir(env) {
  return setting(env, 'POSTS_DIR').replace(/^\/+|\/+$/g, '');
}

function filePath(env, id) {
  return `${postsDir(env)}/${id}.md`;
}

function encodePath(path) {
  return path.split('/').map(encodeURIComponent).join('/');
}

function decodeId(raw) {
  let id;
  try {
    id = decodeURIComponent(raw);
  } catch (error) {
    throw new ApiError(400, '文章 ID 格式不正确');
  }
  if (!ID_RE.test(id)) {
    throw new ApiError(400, '文章 ID 只能包含字母、数字、点、-、_，且以字母或数字开头');
  }
  return id;
}

async function github(env, fetchImpl, path, init = {}) {
  const token = env && env.GITHUB_TOKEN;
  if (!token) throw new ApiError(500, '服务端未配置 GITHUB_TOKEN');
  const repo = setting(env, 'GITHUB_REPO');
  return fetchImpl(`https://api.github.com/repos/${repo}/${path}`, {
    ...init,
    headers: {
      Accept: 'application/vnd.github+json',
      Authorization: `Bearer ${token}`,
      'User-Agent': 'thunder-blog-editor',
      ...(init.headers || {})
    }
  });
}

async function githubError(res) {
  let detail = '';
  try {
    const data = await res.clone().json();
    if (data && data.message) detail = String(data.message);
  } catch (error) {
    // 忽略无法解析的错误响应
  }
  if (res.status === 409 || res.status === 422) {
    return new ApiError(409, `仓库写入冲突${detail ? `：${detail}` : ''}`);
  }
  if (res.status === 401 || res.status === 403) {
    return new ApiError(502, `GitHub 鉴权失败或权限不足${detail ? `：${detail}` : ''}`);
  }
  return new ApiError(502, `GitHub API 错误（${res.status}）${detail ? `：${detail}` : ''}`);
}

async function readRepoFile(env, fetchImpl, id) {
  const branch = encodeURIComponent(setting(env, 'GITHUB_BRANCH'));
  const res = await github(env, fetchImpl, `contents/${encodePath(filePath(env, id))}?ref=${branch}`);
  if (res.status === 404) return null;
  if (!res.ok) throw await githubError(res);
  const data = await res.json();
  if (!data || typeof data.content !== 'string') {
    throw new ApiError(502, 'GitHub 返回的文件内容无法解析');
  }
  return { sha: data.sha, content: decodeBase64(data.content) };
}

function decodeBase64(value) {
  const binary = atob(String(value).replace(/\s/g, ''));
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
  return new TextDecoder().decode(bytes);
}

function encodeBase64(text) {
  const bytes = new TextEncoder().encode(text);
  let binary = '';
  const chunk = 0x8000;
  for (let i = 0; i < bytes.length; i += chunk) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunk));
  }
  return btoa(binary);
}

function parseFrontMatter(content) {
  const match = content.match(/^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/);
  if (!match) return null;
  return { frontMatter: match[1], body: content.slice(match[0].length) };
}

function frontMatterPasswordHash(frontMatter) {
  const match = frontMatter.match(/^passwordHash:\s*(.+?)\s*$/m);
  if (!match) return null;
  const raw = match[1];
  if (raw.startsWith('"')) {
    try {
      return String(JSON.parse(raw));
    } catch (error) {
      return null;
    }
  }
  return raw.replace(/^'(.*)'$/, '$1');
}

function frontMatterFormat(frontMatter) {
  const match = frontMatter.match(/^format:\s*["']?([a-zA-Z0-9_-]+)/m);
  return match ? match[1].toLowerCase() : 'markdown';
}

function stripPasswordHash(frontMatter) {
  return frontMatter
    .split(/\r?\n/)
    .filter((line) => !/^passwordHash\s*:/.test(line))
    .join('\n');
}

function buildContent(fields, hash) {
  const lines = [
    `title: ${JSON.stringify(fields.title)}`,
    `date: ${fields.date}`,
    `tags: [${fields.tags.map((tag) => JSON.stringify(tag)).join(', ')}]`,
    `excerpt: ${JSON.stringify(fields.excerpt)}`
  ];
  if (fields.author) lines.push(`author: ${JSON.stringify(fields.author)}`);
  lines.push('format: markdown');
  if (hash) lines.push(`passwordHash: ${JSON.stringify(hash)}`);
  const body = fields.body === '' || fields.body.endsWith('\n') ? fields.body : `${fields.body}\n`;
  return `---\n${lines.join('\n')}\n---\n${body}`;
}

function bytesToBase64(bytes) {
  let binary = '';
  for (let i = 0; i < bytes.length; i++) binary += String.fromCharCode(bytes[i]);
  return btoa(binary);
}

function base64ToBytes(value) {
  const binary = atob(value);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
  return bytes;
}

async function deriveKey(password, salt, iterations) {
  const key = await crypto.subtle.importKey(
    'raw',
    new TextEncoder().encode(password),
    'PBKDF2',
    false,
    ['deriveBits']
  );
  const bits = await crypto.subtle.deriveBits(
    { name: 'PBKDF2', salt, iterations, hash: 'SHA-256' },
    key,
    256
  );
  return new Uint8Array(bits);
}

async function hashPassword(password) {
  const salt = new Uint8Array(16);
  crypto.getRandomValues(salt);
  const hash = await deriveKey(password, salt, PBKDF2_ITERATIONS);
  return `pbkdf2-sha256$${PBKDF2_ITERATIONS}$${bytesToBase64(salt)}$${bytesToBase64(hash)}`;
}

async function verifyPassword(password, stored) {
  const parts = String(stored || '').split('$');
  if (parts.length !== 4 || parts[0] !== 'pbkdf2-sha256') return false;
  const iterations = Number(parts[1]);
  if (!Number.isInteger(iterations) || iterations < 10000 || iterations > 200000) return false;
  let salt;
  let expected;
  try {
    salt = base64ToBytes(parts[2]);
    expected = base64ToBytes(parts[3]);
  } catch (error) {
    return false;
  }
  const actual = await deriveKey(password, salt, iterations);
  if (actual.length !== expected.length) return false;
  let diff = 0;
  for (let i = 0; i < actual.length; i++) diff |= actual[i] ^ expected[i];
  return diff === 0;
}

function readPassword(value, name) {
  if (value === undefined || value === null || value === '') return null;
  if (typeof value !== 'string') throw new ApiError(400, `${name}格式不正确`);
  if (value.length > 128) throw new ApiError(400, `${name}过长（最多 128 字）`);
  return value;
}

function requireString(value, name, maxLength) {
  if (typeof value !== 'string') throw new ApiError(400, `${name}格式不正确`);
  const trimmed = value.trim();
  if (!trimmed) throw new ApiError(400, `${name}不能为空`);
  if (trimmed.length > maxLength) throw new ApiError(400, `${name}过长（最多 ${maxLength} 字）`);
  return trimmed;
}

function validatePostPayload(payload) {
  if (payload.format !== undefined && payload.format !== 'markdown') {
    throw new ApiError(400, '网页编辑器只支持 Markdown 格式文章');
  }
  const title = requireString(payload.title, '标题', 200);
  if (typeof payload.date !== 'string' || !DATE_RE.test(payload.date)) {
    throw new ApiError(400, '日期格式应为 YYYY-MM-DD');
  }
  const dateCheck = new Date(`${payload.date}T00:00:00Z`);
  if (Number.isNaN(dateCheck.getTime()) || dateCheck.toISOString().slice(0, 10) !== payload.date) {
    throw new ApiError(400, '日期无效');
  }

  let tags = [];
  if (payload.tags !== undefined) {
    if (!Array.isArray(payload.tags)) throw new ApiError(400, '标签格式不正确');
    if (payload.tags.length > 30) throw new ApiError(400, '标签过多（最多 30 个）');
    tags = payload.tags
      .map((tag) => {
        if (typeof tag !== 'string') throw new ApiError(400, '标签格式不正确');
        const value = tag.trim();
        if (value.length > 50) throw new ApiError(400, '单个标签过长（最多 50 字）');
        return value;
      })
      .filter(Boolean);
  }

  let excerpt = '';
  if (payload.excerpt !== undefined) {
    if (typeof payload.excerpt !== 'string') throw new ApiError(400, '摘要格式不正确');
    excerpt = payload.excerpt.trim();
    if (excerpt.length > 1000) throw new ApiError(400, '摘要过长（最多 1000 字）');
  }

  if (typeof payload.body !== 'string') throw new ApiError(400, '正文格式不正确');
  if (new TextEncoder().encode(payload.body).length > MAX_POST_BYTES) {
    throw new ApiError(413, '正文过大（最多 300 KB）');
  }

  let author = '';
  if (payload.author !== undefined && payload.author !== null && payload.author !== '') {
    if (typeof payload.author !== 'string') throw new ApiError(400, '作者格式不正确');
    author = payload.author.trim();
    if (author.length > 60) throw new ApiError(400, '作者过长（最多 60 字）');
  }

  return { title, date: payload.date, tags, excerpt, body: payload.body, author };
}

async function readJson(request, { optional = false } = {}) {
  const text = await request.text();
  if (optional && !text.trim()) return {};
  const bytes = new TextEncoder().encode(text).length;
  if (bytes > MAX_BODY_BYTES) throw new ApiError(413, '提交内容过大');
  let data;
  try {
    data = JSON.parse(text);
  } catch (error) {
    throw new ApiError(400, '请求体不是有效的 JSON');
  }
  if (!data || typeof data !== 'object' || Array.isArray(data)) {
    throw new ApiError(400, '请求体格式不正确');
  }
  return data;
}

async function listPosts(env, fetchImpl, cors) {
  const branch = encodeURIComponent(setting(env, 'GITHUB_BRANCH'));
  const res = await github(env, fetchImpl, `contents/${encodePath(postsDir(env))}?ref=${branch}`);
  if (res.status === 404) return json({ posts: [] }, 200, cors);
  if (!res.ok) throw await githubError(res);
  const files = await res.json();
  const posts = (Array.isArray(files) ? files : [])
    .filter((file) => file && file.type === 'file' && typeof file.name === 'string' && file.name.endsWith('.md'))
    .map((file) => ({ id: file.name.slice(0, -3), sha: file.sha }))
    .sort((a, b) => a.id.localeCompare(b.id));
  return json({ posts }, 200, cors);
}

async function getPost(env, fetchImpl, id, cors) {
  const file = await readRepoFile(env, fetchImpl, id);
  if (!file) throw new ApiError(404, '文章不存在');
  const fm = parseFrontMatter(file.content);
  const hasPassword = !!(fm && frontMatterPasswordHash(fm.frontMatter));
  const content = fm ? `---\n${stripPasswordHash(fm.frontMatter)}\n---\n${fm.body}` : file.content;
  return json(
    {
      id,
      sha: file.sha,
      content,
      hasPassword,
      format: fm ? frontMatterFormat(fm.frontMatter) : 'markdown'
    },
    200,
    cors
  );
}

async function putPost(request, env, fetchImpl, id, cors) {
  await enforceWriteRateLimit(request, env);
  const payload = await readJson(request);
  const fields = validatePostPayload(payload);
  const password = readPassword(payload.password, '修改密码');
  const newPassword = readPassword(payload.newPassword, '新修改密码');
  if (payload.sha !== undefined && typeof payload.sha !== 'string') {
    throw new ApiError(400, '文件版本信息格式不正确');
  }
  if (payload.clearPassword !== undefined && typeof payload.clearPassword !== 'boolean') {
    throw new ApiError(400, '取消密码保护参数格式不正确');
  }

  const existing = await readRepoFile(env, fetchImpl, id);
  let hash = null;
  let sha = null;

  if (existing) {
    if (!payload.sha) {
      throw new ApiError(409, `文章 ${id} 已存在，请更换 ID 或在列表中选择它编辑`);
    }
    if (payload.sha !== existing.sha) {
      throw new ApiError(409, '文章已被修改，请重新加载后再保存');
    }
    const existingFm = parseFrontMatter(existing.content);
    if (existingFm && frontMatterFormat(existingFm.frontMatter) === 'html') {
      throw new ApiError(400, '旧版 HTML 文章不支持在网页编辑器中保存，请直接在仓库中修改');
    }
    const existingHash = existingFm ? frontMatterPasswordHash(existingFm.frontMatter) : null;
    if (existingHash) {
      if (!password) throw new ApiError(401, '该文章需要修改密码');
      await enforceRateLimit(
        env,
        'PASSWORD_RATE_LIMITER',
        `password:${clientIp(request)}:${id}`,
        '密码尝试过于频繁，请稍后再试'
      );
      if (!(await verifyPassword(password, existingHash))) {
        throw new ApiError(403, '修改密码不正确');
      }
      if (payload.clearPassword === true) hash = null;
      else hash = newPassword ? await hashPassword(newPassword) : existingHash;
    } else {
      hash = password ? await hashPassword(password) : null;
    }
    sha = existing.sha;
  } else {
    if (payload.sha) throw new ApiError(409, '文章不存在或已被删除，请刷新列表');
    hash = password ? await hashPassword(password) : null;
  }

  const content = buildContent(fields, hash);
  const body = {
    message: `${existing ? 'update' : 'create'} post: ${id}`,
    content: encodeBase64(content),
    branch: setting(env, 'GITHUB_BRANCH')
  };
  if (sha) body.sha = sha;

  const res = await github(env, fetchImpl, `contents/${encodePath(filePath(env, id))}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body)
  });
  if (!res.ok) throw await githubError(res);
  const data = await res.json();
  return json({ id, sha: (data && data.content && data.content.sha) || null, hasPassword: !!hash }, 200, cors);
}

async function deletePost(request, env, fetchImpl, id, cors) {
  await enforceWriteRateLimit(request, env);
  const payload = await readJson(request, { optional: true });
  if (typeof payload.sha !== 'string' || !payload.sha) {
    throw new ApiError(400, '缺少文件版本信息，请重新加载文章后再删除');
  }
  const existing = await readRepoFile(env, fetchImpl, id);
  if (!existing) throw new ApiError(404, '文章不存在');
  if (payload.sha !== existing.sha) {
    throw new ApiError(409, '文章已被修改，请重新加载后再删除');
  }

  const existingFm = parseFrontMatter(existing.content);
  if (existingFm && frontMatterFormat(existingFm.frontMatter) === 'html') {
    throw new ApiError(400, '旧版 HTML 文章不支持在网页编辑器中删除，请直接在仓库中修改');
  }
  const existingHash = existingFm ? frontMatterPasswordHash(existingFm.frontMatter) : null;
  if (existingHash) {
    const password = readPassword(payload.password, '修改密码');
    if (!password) throw new ApiError(401, '该文章需要修改密码');
    await enforceRateLimit(
      env,
      'PASSWORD_RATE_LIMITER',
      `password:${clientIp(request)}:${id}`,
      '密码尝试过于频繁，请稍后再试'
    );
    if (!(await verifyPassword(password, existingHash))) {
      throw new ApiError(403, '修改密码不正确');
    }
  }

  const res = await github(env, fetchImpl, `contents/${encodePath(filePath(env, id))}`, {
    method: 'DELETE',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      message: `delete post: ${id}`,
      sha: existing.sha,
      branch: setting(env, 'GITHUB_BRANCH')
    })
  });
  if (!res.ok) throw await githubError(res);
  return json({ id, deleted: true }, 200, cors);
}
