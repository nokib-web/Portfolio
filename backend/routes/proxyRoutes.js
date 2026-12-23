const express = require('express');
const router = express.Router();
const https = require('https');

const ALLOWED_HOSTS = new Set([
  'drive.google.com',
  'drive.usercontent.google.com',
  'docs.google.com',
  'www.dropbox.com',
  'dl.dropboxusercontent.com',
  'www.soundhelix.com',
]);

function isAllowedUrl(raw) {
  try {
    const parsed = new URL(raw);
    return parsed.protocol === 'https:' && ALLOWED_HOSTS.has(parsed.hostname.toLowerCase());
  } catch {
    return false;
  }
}

function fetchStream(url, res, depth = 0) {
  if (depth > 5) {
    return res.status(502).json({ error: 'Too many redirects from upstream' });
  }
  if (!isAllowedUrl(url)) {
    return res.status(403).json({ error: 'Upstream host is not permitted' });
  }

  const req = https.get(
    url,
    {
      headers: {
        'User-Agent': 'Mozilla/5.0 (compatible; PortfolioAudioProxy/1.0)',
        Accept: 'audio/*,*/*;q=0.8',
      },
      timeout: 15000,
    },
    (upstreamRes) => {
      if (
        upstreamRes.statusCode >= 300 &&
        upstreamRes.statusCode < 400 &&
        upstreamRes.headers.location
      ) {
        let redirectUrl = upstreamRes.headers.location;
        if (!redirectUrl.startsWith('http')) {
          const u = new URL(url);
          redirectUrl = `${u.protocol}//${u.host}${redirectUrl}`;
        }
        // Only follow redirects to allowed HTTPS Google/media hosts
        const redirectHost = (() => {
          try {
            return new URL(redirectUrl).hostname.toLowerCase();
          } catch {
            return '';
          }
        })();
        if (
          !isAllowedUrl(redirectUrl) &&
          !redirectHost.endsWith('.googleusercontent.com')
        ) {
          upstreamRes.resume();
          return res.status(502).json({ error: 'Redirect target is not permitted' });
        }
        upstreamRes.resume();
        return fetchStream(redirectUrl, res, depth + 1);
      }

      if (upstreamRes.statusCode !== 200 && upstreamRes.statusCode !== 206) {
        upstreamRes.resume();
        return res.status(upstreamRes.statusCode || 502).json({
          error: `Upstream returned status ${upstreamRes.statusCode}`,
        });
      }

      res.setHeader('Content-Type', upstreamRes.headers['content-type'] || 'audio/mpeg');
      if (upstreamRes.headers['content-length']) {
        res.setHeader('Content-Length', upstreamRes.headers['content-length']);
      }
      if (upstreamRes.headers['accept-ranges']) {
        res.setHeader('Accept-Ranges', upstreamRes.headers['accept-ranges']);
      }
      res.setHeader('Access-Control-Allow-Origin', '*');
      res.setHeader('Cache-Control', 'public, max-age=86400');

      upstreamRes.pipe(res);
    }
  );

  req.on('timeout', () => {
    req.destroy(new Error('Upstream timeout'));
  });

  req.on('error', (err) => {
    console.error('Audio proxy error:', err.message);
    if (!res.headersSent) {
      res.status(502).json({ error: 'Failed to stream audio' });
    }
  });
}

// @route   GET /api/proxy-audio
// @desc    Stream audio from allowlisted Google Drive / audio hosts
// @access  Public
router.get('/', (req, res) => {
  const { id, url } = req.query;

  let targetUrl = '';
  if (id) {
    if (!/^[a-zA-Z0-9_-]{8,120}$/.test(String(id))) {
      return res.status(400).json({ error: 'Invalid file id' });
    }
    targetUrl = `https://drive.usercontent.google.com/download?id=${id}&export=download&confirm=t`;
  } else if (url) {
    const raw = String(url);
    const driveMatch =
      raw.match(/\/file\/d\/([a-zA-Z0-9_-]+)/) || raw.match(/[?&]id=([a-zA-Z0-9_-]+)/);
    if (driveMatch && driveMatch[1]) {
      targetUrl = `https://drive.usercontent.google.com/download?id=${driveMatch[1]}&export=download&confirm=t`;
    } else if (isAllowedUrl(raw)) {
      targetUrl = raw;
    } else {
      return res.status(403).json({ error: 'URL host is not permitted' });
    }
  } else {
    return res.status(400).json({ error: 'Missing file id or url parameter' });
  }

  fetchStream(targetUrl, res);
});

module.exports = router;
