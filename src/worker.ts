import { getLocalizedPath, type Lang } from './utils/i18n';
import {
  chooseHomeVariant,
  HOME_EXPERIMENT_ATTRIBUTE,
  HOME_EXPERIMENT_COOKIE,
  HOME_VARIANT_A_QA,
  HOME_VARIANT_B_QA,
  readHomeVariant,
} from './utils/homeExperiment';

interface AssetsBinding {
  fetch(input: Request | string, init?: RequestInit): Promise<Response>;
}

export interface WorkerEnv {
  ASSETS: AssetsBinding;
  HOME_AB_ENABLED?: string;
}

interface CfRequestProperties {
  country?: string;
}

export type WorkerRequest = Request & { cf?: CfRequestProperties };

export const LANG_COOKIE_NAME = 'ranbrandos_lang';
const COOKIE_MAX_AGE_SECONDS = 31536000; // 1 year

const STATIC_PREFIXES = ['/_astro/', '/images/', '/logo/', '/cdn-cgi/'];
const IMMUTABLE_ASSET_CACHE = 'public, max-age=31536000, immutable';
const MEDIA_ASSET_CACHE = 'public, max-age=604800, stale-while-revalidate=86400';
const HTML_BROWSER_CACHE = 'private, max-age=120, stale-while-revalidate=600';

function getStaticCacheControl(pathname: string): string | null {
  if (pathname.startsWith('/_astro/')) {
    return IMMUTABLE_ASSET_CACHE;
  }
  if (
    pathname.startsWith('/images/') ||
    pathname.startsWith('/logo/') ||
    /^\/(favicon[^/]*|apple-touch-icon\.png|brandos-[^/]+\.svg)$/i.test(pathname)
  ) {
    return MEDIA_ASSET_CACHE;
  }
  return null;
}

function withCacheHeaders(
  response: Response,
  cacheControl: string,
  varyHeader?: string
): Response {
  if (response.status !== 200 && response.status !== 304) {
    return response;
  }
  const headers = new Headers(response.headers);
  headers.set('Cache-Control', cacheControl);
  if (varyHeader) {
    headers.set('Vary', varyHeader);
  }
  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
}

/**
 * Search engine crawlers, AI answer engines, and link previewers must receive
 * 200 OK on the exact URL requested so both ZH and EN pages stay indexed.
 */
const CRAWLER_UA_PATTERN =
  /bot\b|crawler|spider|slurp|archiver|bingpreview|googlebot|google-inspectiontool|googleother|google-extended|adsbot-google|mediapartners-google|gptbot|oai-searchbot|chatgpt-user|claudebot|claude-web|anthropic-ai|perplexitybot|perplexity-user|applebot|bytespider|baiduspider|bingbot|yandex|duckduckbot|petalbot|semrushbot|ahrefsbot|mj12bot|dotbot|ccbot|cohere-ai|meta-externalagent|amazonbot|youbot|facebookexternalhit|facebot|twitterbot|linkedinbot|slackbot|discordbot|whatsapp|telegrambot|lighthouse|pagespeed|gtmetrix/i;

export function isCrawlerRequest(request: Request): boolean {
  const ua = request.headers.get('user-agent') || '';
  return CRAWLER_UA_PATTERN.test(ua);
}

export function isHtmlPageRequest(request: Request, pathname: string): boolean {
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    return false;
  }

  for (const prefix of STATIC_PREFIXES) {
    if (pathname.startsWith(prefix)) {
      return false;
    }
  }

  const lastSegment = pathname.split('/').pop() || '';
  if (/\.[a-z0-9]+$/i.test(lastSegment) && !/\.html?$/i.test(lastSegment)) {
    return false;
  }

  const fetchDest = request.headers.get('sec-fetch-dest');
  if (fetchDest && fetchDest !== 'document' && fetchDest !== 'iframe') {
    return false;
  }

  return true;
}

/**
 * Normalize `/index.html` and `*.html` paths to canonical Astro directory URLs.
 */
export function normalizeHtmlPath(pathname: string): string {
  const collapsed = (pathname || '/').replace(/\/{2,}/g, '/');
  if (collapsed === '/index.html' || collapsed === '/index.htm') {
    return '/';
  }
  const withoutIndex = collapsed.replace(/\/index\.html?$/i, '/');
  const withoutHtml = withoutIndex.replace(/\.html?$/i, '');
  if (!withoutHtml || withoutHtml === '/') return '/';
  return withoutHtml.endsWith('/') ? withoutHtml : `${withoutHtml}/`;
}

export function getRouteLang(normalizedPath: string): Lang {
  return normalizedPath === '/en' || normalizedPath.startsWith('/en/') ? 'en' : 'zh';
}

export function parseLangCookie(cookieHeader: string | null): Lang | null {
  if (!cookieHeader) return null;
  for (const part of cookieHeader.split(';')) {
    const eqIndex = part.indexOf('=');
    if (eqIndex === -1) continue;
    const name = part.slice(0, eqIndex).trim();
    if (name !== LANG_COOKIE_NAME) continue;
    const rawValue = part.slice(eqIndex + 1).trim();
    if (rawValue === 'zh' || rawValue === 'en') {
      return rawValue;
    }
  }
  return null;
}

export function hasChineseAcceptLanguage(acceptLanguage: string | null | undefined): boolean {
  if (!acceptLanguage) return false;
  for (const rawPart of acceptLanguage.split(',')) {
    const [rawTag, ...params] = rawPart.trim().split(';');
    const tag = rawTag?.trim().toLowerCase();
    if (!tag || !/^zh(?:$|[-_])/.test(tag)) continue;
    let q = 1;
    for (const param of params) {
      const match = param.trim().match(/^q\s*=\s*([0-9.]+)$/i);
      if (match) {
        const parsed = Number(match[1]);
        if (Number.isFinite(parsed)) q = parsed;
      }
    }
    if (q > 0) return true;
  }
  return false;
}

export function resolvePreferredLang(
  cookieLang: Lang | null,
  countryCode: string | undefined,
  acceptLanguage?: string | null
): Lang | null {
  if (cookieLang) {
    return cookieLang;
  }
  if (hasChineseAcceptLanguage(acceptLanguage)) {
    return 'zh';
  }
  const country = typeof countryCode === 'string' ? countryCode.trim().toUpperCase() : '';
  if (!/^[A-Z]{2}$/.test(country) || country === 'XX') {
    return null;
  }
  // Without a language cookie or Chinese Accept-Language, only Mainland China (CN) defaults to zh on `/`.
  return country === 'CN' ? 'zh' : 'en';
}

function buildCookieHeader(lang: Lang, protocol: string): string {
  const secureFlag = protocol === 'https:' ? '; Secure' : '';
  return `${LANG_COOKIE_NAME}=${lang}; Path=/; Max-Age=${COOKIE_MAX_AGE_SECONDS}; SameSite=Lax${secureFlag}`;
}

function createRedirectResponse(location: string, setCookie?: string): Response {
  const headers = new Headers({
    Location: location,
    'Cache-Control': 'private, no-store, max-age=0',
    Vary: 'Accept-Language, CF-IPCountry, Cookie',
  });
  if (setCookie) {
    headers.set('Set-Cookie', setCookie);
  }
  return new Response(null, { status: 302, headers });
}

async function targetRouteExists(env: WorkerEnv, origin: string, targetPath: string): Promise<boolean> {
  const probeUrl = new URL(targetPath, origin).toString();
  const res = await env.ASSETS.fetch(new Request(probeUrl, { method: 'HEAD' }));
  return res.status >= 200 && res.status < 300;
}

declare class HTMLRewriter {
  on(selector: string, handlers: {
    element(element: { setAttribute(name: string, value: string): void }): void;
  }): HTMLRewriter;
  transform(response: Response): Response;
}

function fetchHomeAsset(request: Request, env: WorkerEnv, pathname: string): Promise<Response> {
  const assetUrl = new URL(pathname, request.url);
  const headers = new Headers(request.headers);
  // ETags from the other version must never result in a 304 response.
  for (const name of ['If-None-Match', 'If-Modified-Since', 'Range', 'If-Range']) headers.delete(name);
  return env.ASSETS.fetch(new Request(assetUrl, { method: request.method, headers }));
}

async function serveHomeQa(request: WorkerRequest, env: WorkerEnv, path: string): Promise<Response> {
  const asset = await fetchHomeAsset(request, env, path === HOME_VARIANT_A_QA ? '/' : HOME_VARIANT_B_QA);
  const headers = new Headers(asset.headers);
  headers.set('X-Robots-Tag', 'noindex');
  headers.set('Cache-Control', 'private, no-store');
  return new Response(asset.body, { status: asset.status, statusText: asset.statusText, headers });
}

async function serveHomeExperiment(request: WorkerRequest, env: WorkerEnv): Promise<Response> {
  if (env.HOME_AB_ENABLED !== 'true') return env.ASSETS.fetch(request);

  const existing = readHomeVariant(request.headers.get('cookie'));
  const isGet = request.method === 'GET';
  const variant = existing || (isGet ? chooseHomeVariant() : 'A');
  const selected = await fetchHomeAsset(request, env, variant === 'B' ? HOME_VARIANT_B_QA : '/');
  const selectedHtml = selected.status === 200 && selected.headers.get('content-type')?.includes('text/html');
  const asset = selectedHtml ? selected : await fetchHomeAsset(request, env, '/');
  const headers = new Headers(asset.headers);
  headers.set('Cache-Control', 'private, no-store');
  headers.set('Vary', 'Accept-Language, CF-IPCountry, Cookie');

  if (selectedHtml && isGet && !existing) {
    const secure = new URL(request.url).protocol === 'https:' ? '; Secure' : '';
    headers.append('Set-Cookie', HOME_EXPERIMENT_COOKIE + '=' + variant + '; Path=/; Max-Age=2592000; HttpOnly; SameSite=Lax' + secure);
  }

  const measure = request.headers.get('sec-gpc') !== '1' && request.headers.get('dnt') !== '1';
  if (!selectedHtml || !isGet || !measure) {
    return new Response(asset.body, { status: asset.status, statusText: asset.statusText, headers });
  }

  headers.delete('Content-Length');
  headers.delete('ETag');
  return new HTMLRewriter()
    .on('html', { element: element => element.setAttribute(HOME_EXPERIMENT_ATTRIBUTE, variant) })
    .transform(new Response(asset.body, { status: asset.status, statusText: asset.statusText, headers }));
}

export async function handleGeoLanguageRequest(
  request: WorkerRequest,
  env: WorkerEnv
): Promise<Response> {
  const url = new URL(request.url);
  const staticCache = getStaticCacheControl(url.pathname);

  if (!isHtmlPageRequest(request, url.pathname)) {
    const assetRes = await env.ASSETS.fetch(request);
    return staticCache ? withCacheHeaders(assetRes, staticCache) : assetRes;
  }

  const normalizedPath = normalizeHtmlPath(url.pathname);
  if (normalizedPath === HOME_VARIANT_A_QA || normalizedPath === HOME_VARIANT_B_QA) {
    return serveHomeQa(request, env, normalizedPath);
  }

  if (isCrawlerRequest(request)) {
    return url.pathname === '/' ? serveHomeExperiment(request, env) : env.ASSETS.fetch(request);
  }

  const explicitParam = url.searchParams.get('lang');

  if (explicitParam === 'zh' || explicitParam === 'en') {
    const targetUrl = new URL(url.toString());
    targetUrl.searchParams.delete('lang');
    const candidatePath = getLocalizedPath(normalizedPath, explicitParam);
    targetUrl.pathname = (await targetRouteExists(env, url.origin, candidatePath))
      ? candidatePath
      : normalizedPath;
    return createRedirectResponse(
      targetUrl.toString(),
      buildCookieHeader(explicitParam, url.protocol)
    );
  }

  if (normalizedPath === '/') {
    const cookieLang = parseLangCookie(request.headers.get('cookie'));
    const preferredLang = resolvePreferredLang(
      cookieLang,
      request.cf?.country,
      request.headers.get('accept-language')
    );

    if (preferredLang === 'en' && (await targetRouteExists(env, url.origin, '/en/'))) {
      const targetUrl = new URL(url.toString());
      targetUrl.pathname = '/en/';
      return createRedirectResponse(targetUrl.toString());
    }

    return serveHomeExperiment(request, env);
  }

  // Deep/localized routes (/essays/*, /modules/*, /about/, /en/*) serve
  // the exact requested language directly without Geo-IP or Accept-Language redirects.
  const res = await env.ASSETS.fetch(request);
  return withCacheHeaders(res, HTML_BROWSER_CACHE, 'Cookie');
}

export default {
  async fetch(request: WorkerRequest, env: WorkerEnv): Promise<Response> {
    return handleGeoLanguageRequest(request, env);
  },
};