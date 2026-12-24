import fs from 'node:fs';
import path from 'node:path';

const POSTS_ROOT = path.resolve('docs/posts');
const HTML_PATH = path.resolve('blog-console/index.html');

const FOLDER_TO_CAT = {
  'Agent与编排': 'agent',
  'LLM推理与RAG': 'rag',
  'CS与408底层': 'cs',
  '后端与系统工具': 'infra',
  '项目实战与UI': 'projects',
  '思考与方法论': 'thinking'
};

function parseFrontmatter(raw) {
  const normalized = raw.replace(/\r\n/g, '\n');
  const m = normalized.match(/^---\n([\s\S]*?)\n---\n\n?([\s\S]*)$/);
  if (!m) return { meta: {}, body: normalized.trim() };

  const meta = {};
  for (const line of m[1].split('\n')) {
    const kv = line.match(/^([A-Za-z0-9_-]+):\s*(.*)$/);
    if (!kv) continue;
    const key = kv[1].trim();
    let val = kv[2].trim();
    if (val.startsWith('[') && val.endsWith(']')) {
      meta[key] = val
        .slice(1, -1)
        .split(/[,，]/)
        .map(s => s.trim().replace(/^['"]|['"]$/g, ''))
        .filter(Boolean);
    } else if (val === 'true') {
      meta[key] = true;
    } else if (val === 'false') {
      meta[key] = false;
    } else if (/^\d+$/.test(val)) {
      meta[key] = Number(val);
    } else {
      meta[key] = val.replace(/^['"]|['"]$/g, '');
    }
  }
  return { meta, body: m[2].trim() };
}

function extractSummary(body, fallbackTitle) {
  const lines = body.split('\n');
  let inCode = false;
  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (line.startsWith('```')) { inCode = !inCode; continue; }
    if (inCode || !line) continue;
    if (line.startsWith('#') || line.startsWith('|') || line.startsWith('>') || /^[-*]\s+/.test(line) || /^\d+\.\s+/.test(line)) {
      continue;
    }
    const clean = line.replace(/\*\*([^*]+)\*\*/g, '$1').replace(/`([^`]+)`/g, '$1').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1');
    if (clean.length >= 16) return clean.length > 96 ? clean.slice(0, 95) + '…' : clean;
  }
  return fallbackTitle;
}

function extractKeywords(meta, body) {
  if (Array.isArray(meta.keywords) && meta.keywords.length > 0) {
    return meta.keywords.map((entry, idx) => {
      const parts = String(entry).split(':');
      const word = parts[0].trim();
      const weight = parts[1] ? Number(parts[1]) : Math.max(66, 96 - idx * 5);
      return { word, weight: Number.isFinite(weight) ? weight : 80 };
    });
  }
  const seen = new Set();
  const list = [];
  const pushKw = (word, weight) => {
    const w = word.trim();
    if (!w || w.length > 16 || seen.has(w.toLowerCase())) return;
    seen.add(w.toLowerCase());
    list.push({ word: w, weight });
  };
  (meta.tags || []).forEach((t, i) => pushKw(t, Math.max(76, 94 - i * 4)));
  const boldMatches = body.match(/\*\*([^*\n]{2,14})\*\*/g) || [];
  for (const bm of boldMatches) {
    if (list.length >= 7) break;
    const term = bm.slice(2, -2).replace(/[：:，,。！？?]/g, '').trim();
    if (term.length >= 2 && term.length <= 12) pushKw(term, Math.max(66, 86 - list.length * 3));
  }
  return list.slice(0, 8);
}

function makeDocId(dateStr, cat, index) {
  const prefix = { agent: 'AG', rag: 'RG', cs: 'CS', infra: 'IN', projects: 'PR', thinking: 'TH' }[cat] || 'DC';
  const compact = String(dateStr || '2026-01-01').replace(/-/g, '');
  return `DOC-${compact}-${prefix}${String(index).padStart(2, '0')}`;
}

function walkMdFiles(dir) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walkMdFiles(full));
    else if (entry.isFile() && entry.name.endsWith('.md')) out.push(full);
  }
  return out;
}

function buildPosts() {
  const files = walkMdFiles(POSTS_ROOT);
  const rawList = files.map((filePath, idx) => {
    const rel = path.relative(POSTS_ROOT, filePath).replace(/\\/g, '/');
    const folder = rel.includes('/') ? rel.split('/')[0] : '';
    const baseName = path.basename(filePath, '.md');
    const { meta, body } = parseFrontmatter(fs.readFileSync(filePath, 'utf8'));

    const category = FOLDER_TO_CAT[folder] || meta.category || 'projects';
    const title = meta.title || baseName;
    const date = meta.date || '2026-08-06';
    const tags = Array.isArray(meta.tags) && meta.tags.length > 0 ? meta.tags : [folder || '笔记'];
    const isDigest = meta.statusLabel === '知识库合辑' || String(date).startsWith('2026-12');
    const status = meta.status || (meta.roadmap ? 'featured' : 'published');
    const statusLabel = meta.statusLabel || (isDigest ? '知识库合辑' : (status === 'featured' ? '精选置顶' : '已发布'));
    const relTime = meta.relTime || (isDigest ? '知识库合辑' : date);
    const timeSuffix = meta.time || `${String(11 + (idx % 12)).padStart(2, '0')}:${String(12 + ((idx * 7) % 45)).padStart(2, '0')}:${String(10 + ((idx * 13) % 48)).padStart(2, '0')}`;
    const summary = meta.summary || extractSummary(body, title);
    const keywords = extractKeywords(meta, body);

    const bodyBytes = Buffer.byteLength(body, 'utf8');
    const parseMs = Math.max(3, Math.round(bodyBytes / 900));
    const astMs = Math.max(8, Math.round(bodyBytes / 320));
    const kwMs = Math.max(5, Math.round(keywords.length * 1.1));
    const distMs = Math.max(8, Math.round(bodyBytes / 420));

    return {
      id: meta.id || makeDocId(date, category, idx + 1),
      slug: meta.slug || baseName,
      sourcePath: `docs/posts/${rel}`,
      title,
      date,
      timestamp: `${date} ${timeSuffix}`,
      relTime,
      category,
      status,
      statusLabel,
      roadmap: Boolean(meta.roadmap),
      stage: meta.stage || 2,
      order: meta.order || 50,
      tags,
      keywords,
      summary,
      traceSpans: [
        { name: 'Frontmatter 元数据解析', start: 0, dur: parseMs, color: category },
        { name: 'Markdown AST 语法树构建', start: parseMs, dur: astMs, color: category },
        { name: '关键词 TF 权重索引提取', start: parseMs + astMs, dur: kwMs, color: 'projects' },
        { name: '静态产物校验与边节点分发', start: parseMs + astMs + kwMs, dur: distMs, color: 'cs' }
      ],
      markdown: body
    };
  });

  // Sort newest date first, then order ascending, then title
  rawList.sort((a, b) => {
    const d = b.date.localeCompare(a.date);
    if (d !== 0) return d;
    if (a.order !== b.order) return a.order - b.order;
    return a.title.localeCompare(b.title, 'zh-CN');
  });

  return rawList;
}

const posts = buildPosts();
let html = fs.readFileSync(HTML_PATH, 'utf8');

const START = '/* __SYNC_POSTS_START__ */';
const END = '/* __SYNC_POSTS_END__ */';
const startIdx = html.indexOf(START);
const endIdx = html.indexOf(END);

if (startIdx === -1 || endIdx === -1 || endIdx <= startIdx) {
  throw new Error(`Sync markers ${START} / ${END} not found in ${HTML_PATH}`);
}

const payload = JSON.stringify(posts, null, 2).replace(/\n/g, '\n      ');
const nextBlock = `${START}\n      const SEED_POSTS = ${payload};\n      ${END}`;
html = html.slice(0, startIdx) + nextBlock + html.slice(endIdx + END.length);

fs.writeFileSync(HTML_PATH, html, 'utf8');

// Validate generated JS syntax
const scriptMatch = html.match(/<script>([\s\S]*?)<\/script>/);
if (!scriptMatch) throw new Error('Script tag missing after sync');
new Function(scriptMatch[1]);

const byCat = posts.reduce((acc, p) => { acc[p.category] = (acc[p.category] || 0) + 1; return acc; }, {});
const roadmapCount = posts.filter(p => p.roadmap).length;
console.log(`Synced ${posts.length} posts from docs/posts/ -> blog-console/index.html`, { byCat, roadmapCount });
