import { Actor } from 'apify';

const API_BASE = 'https://99plug.com/api/v1/plug/preview';

function normalizeUrl(raw) {
  const trimmed = String(raw || '').trim();
  if (!trimmed) return null;
  const withScheme = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
  try {
    const u = new URL(withScheme);
    if (!['http:', 'https:'].includes(u.protocol)) return null;
    return u.toString();
  } catch {
    return null;
  }
}

async function auditUrl(targetUrl) {
  const endpoint = `${API_BASE}?url=${encodeURIComponent(targetUrl)}`;
  const res = await fetch(endpoint, {
    headers: { 'Accept': 'application/json', 'User-Agent': '99plug-apify-actor/1.0' },
    signal: AbortSignal.timeout(25000),
  });
  if (!res.ok) {
    throw new Error(`HTTP ${res.status} from 99plug audit API`);
  }
  const data = await res.json();
  return {
    auditedAt: new Date().toISOString(),
    inputUrl: targetUrl,
    domain: data.domain,
    brandName: data.brandName,
    httpStatus: data.httpStatus,
    ttfbMs: data.ttfbMs,
    overallScore: data.scores?.overall ?? null,
    technicalSeoScore: data.scores?.technicalSeo ?? null,
    geoAiVisibilityScore: data.scores?.geoAiVisibility ?? null,
    edgeSpeedScore: data.scores?.edgeSpeed ?? null,
    securityTrustScore: data.scores?.securityTrust ?? null,
    finopsSovereigntyScore: data.scores?.finopsSovereignty ?? null,
    hasLlmsTxt: Boolean(data.hasLlmsTxt),
    hasSitemap: Boolean(data.hasSitemap),
    hasOrgSchema: Boolean(data.hasOrgSchema),
    aiBotsAllowedCount: Array.isArray(data.aiBotsAllowed) ? data.aiBotsAllowed.length : 0,
    aiBotsBlocked: data.aiBotsBlocked || [],
    techStack: data.techStack || [],
    detectedPaidSaas: data.detectedPaidSaas || [],
    estimatedMonthlySaasSavingsUsd: data.estimatedMonthlySaasSavingsUsd ?? 0,
    estimatedAnnualSaasSavingsUsd: (data.estimatedMonthlySaasSavingsUsd ?? 0) * 12,
    securityHeaders: data.securityHeaders || {},
    liveScorecardUrl: `https://99plug.com/plug?url=${encodeURIComponent(data.normalizedUrl || targetUrl)}`,
    poweredBy: 'https://99plug.com',
  };
}

await Actor.init();
try {
  const input = (await Actor.getInput()) || {};
  const rawUrls = Array.isArray(input.urls) ? input.urls : [];
  const concurrency = Math.max(1, Math.min(5, Number(input.concurrency || 3)));
  const urls = rawUrls.map(normalizeUrl).filter(Boolean).slice(0, 100);

  if (urls.length === 0) {
    throw new Error('Provide at least one valid URL in input.urls');
  }

  for (let i = 0; i < urls.length; i += concurrency) {
    const batch = urls.slice(i, i + concurrency);
    const settled = await Promise.allSettled(batch.map((u) => auditUrl(u)));
    for (let j = 0; j < settled.length; j++) {
      const outcome = settled[j];
      if (outcome.status === 'fulfilled') {
        await Actor.pushData(outcome.value);
        if (typeof Actor.charge === 'function') {
          await Actor.charge({ eventName: 'audit-completed', count: 1 });
        }
      } else {
        await Actor.pushData({
          auditedAt: new Date().toISOString(),
          inputUrl: batch[j],
          error: String(outcome.reason?.message || outcome.reason),
          poweredBy: 'https://99plug.com',
        });
      }
    }
  }
} finally {
  await Actor.exit();
}
