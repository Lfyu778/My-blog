const BASE_VISIT_COUNT = 7684;
const BASE_TODAY_COUNT = 18;
const VISIT_STEP = 2;

function resolveUpstashCredentials() {
  if (process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN) {
    return {
      url: process.env.UPSTASH_REDIS_REST_URL,
      token: process.env.UPSTASH_REDIS_REST_TOKEN
    };
  }
  if (process.env.KV_REST_API_URL && process.env.KV_REST_API_TOKEN) {
    return {
      url: process.env.KV_REST_API_URL,
      token: process.env.KV_REST_API_TOKEN
    };
  }
  // 兼容 Vercel Marketplace 自定义环境变量前缀（如 BLOG_KV_REST_API_URL）
  for (const [key, val] of Object.entries(process.env)) {
    if (!val) continue;
    if (key.endsWith('_REST_API_URL') || key.endsWith('_REDIS_REST_URL')) {
      const tokenKey = key.replace(/_URL$/, '_TOKEN');
      if (process.env[tokenKey]) {
        return { url: val, token: process.env[tokenKey] };
      }
    }
  }
  return null;
}

function getBeijingDateKey() {
  const bj = new Date(Date.now() + 8 * 3600 * 1000);
  return bj.toISOString().slice(0, 10);
}

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store, max-age=0');

  if (req.method !== 'GET' && req.method !== 'POST') {
    return res.status(405).json({ error: 'Method Not Allowed' });
  }

  const creds = resolveUpstashCredentials();
  if (!creds) {
    return res.status(503).json({ error: 'Upstash Redis environment variables not configured' });
  }

  const todayKey = getBeijingDateKey();
  const totalRedisKey = 'fieldnote:visits:total';
  const dayRedisKey = `fieldnote:visits:day:${todayKey}`;

  // POST 累加 +2；GET 仅读取当前值方便排查
  const commands =
    req.method === 'POST'
      ? [
          ['INCRBY', totalRedisKey, VISIT_STEP],
          ['INCRBY', dayRedisKey, VISIT_STEP],
          ['EXPIRE', dayRedisKey, 172800]
        ]
      : [
          ['GET', totalRedisKey],
          ['GET', dayRedisKey]
        ];

  try {
    const resp = await fetch(`${creds.url.replace(/\/$/, '')}/pipeline`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${creds.token}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(commands)
    });

    if (!resp.ok) {
      return res.status(502).json({ error: `Upstash HTTP ${resp.status}` });
    }

    const data = await resp.json();
    const realTotal = Number(data?.[0]?.result) || 0;
    const realToday = Number(data?.[1]?.result) || 0;

    return res.status(200).json({
      total: BASE_VISIT_COUNT + realTotal,
      today: BASE_TODAY_COUNT + realToday,
      date: todayKey,
      source: 'redis'
    });
  } catch (err) {
    return res.status(502).json({ error: 'Failed to reach Upstash Redis' });
  }
}
