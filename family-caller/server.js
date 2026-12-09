// Family Caller — call phones in Sudan from your browser using Twilio.
//
//   Browser (Twilio Voice SDK)  --WebRTC-->  Twilio  --PSTN-->  Landline in Sudan
//
// This server does three small things:
//   1. Serves the dialer web page.
//   2. Hands the page a short-lived Twilio access token (after a password check).
//   3. Answers Twilio's webhook with TwiML telling it which number to dial.

require('dotenv').config();
const crypto = require('crypto');
const path = require('path');
const express = require('express');
const twilio = require('twilio');

const {
  TWILIO_ACCOUNT_SID,
  TWILIO_AUTH_TOKEN,
  TWILIO_API_KEY,
  TWILIO_API_SECRET,
  TWILIO_TWIML_APP_SID,
  TWILIO_CALLER_ID,
  APP_PASSWORD,
  PUBLIC_URL,
} = process.env;
const PORT = Number(process.env.PORT || 3000);
const ALLOWED = (process.env.ALLOWED_COUNTRY_CODES || '249')
  .split(',')
  .map((s) => s.trim())
  .filter(Boolean);
const MAX_CALL_MINUTES = Number(process.env.MAX_CALL_MINUTES || 30);

const missing = [
  'TWILIO_ACCOUNT_SID',
  'TWILIO_AUTH_TOKEN',
  'TWILIO_API_KEY',
  'TWILIO_API_SECRET',
  'TWILIO_TWIML_APP_SID',
  'TWILIO_CALLER_ID',
  'APP_PASSWORD',
].filter((k) => !process.env[k]);
if (missing.length) {
  console.warn(`⚠  Missing settings in .env: ${missing.join(', ')} — calls will not work until set.`);
}

/**
 * Turn whatever the user typed into +E.164.
 * Sudan examples: "0183 123456" -> "+249183123456", "00249912345678" -> "+249912345678".
 */
function normalizeNumber(raw) {
  let n = String(raw || '').replace(/[^\d+]/g, '');
  if (n.startsWith('00')) n = '+' + n.slice(2);
  if (!n.startsWith('+')) {
    // Local Sudanese format: drop the trunk "0" and add +249
    n = '+249' + n.replace(/^0+/, '');
  }
  return n;
}

function isAllowed(e164) {
  if (!/^\+\d{8,15}$/.test(e164)) return false;
  return ALLOWED.some((cc) => e164.startsWith('+' + cc));
}

function safeEqual(a, b) {
  const ab = Buffer.from(String(a));
  const bb = Buffer.from(String(b));
  return ab.length === bb.length && crypto.timingSafeEqual(ab, bb);
}

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(express.static(path.join(__dirname, 'public')));
// Serve the Twilio Voice browser SDK from node_modules (no CDN needed)
app.use(
  '/sdk',
  express.static(path.join(__dirname, 'node_modules', '@twilio', 'voice-sdk', 'dist'))
);

// 1) Access token for the browser — password protected.
app.post('/token', (req, res) => {
  if (!APP_PASSWORD || !safeEqual(req.body.password || '', APP_PASSWORD)) {
    return res.status(401).json({ error: 'Wrong password' });
  }
  const { AccessToken } = twilio.jwt;
  const token = new AccessToken(TWILIO_ACCOUNT_SID, TWILIO_API_KEY, TWILIO_API_SECRET, {
    identity: 'family-caller',
    ttl: 3600,
  });
  token.addGrant(
    new AccessToken.VoiceGrant({
      outgoingApplicationSid: TWILIO_TWIML_APP_SID,
      incomingAllow: false,
    })
  );
  res.json({ token: token.toJwt(), allowed: ALLOWED, maxMinutes: MAX_CALL_MINUTES });
});

// Number check used by the UI before dialing.
app.get('/normalize', (req, res) => {
  const e164 = normalizeNumber(req.query.number);
  res.json({ e164, allowed: isAllowed(e164) });
});

// 2) Twilio calls this when the browser places a call. Reply with TwiML.
const validate =
  PUBLIC_URL && TWILIO_AUTH_TOKEN
    ? twilio.webhook(TWILIO_AUTH_TOKEN, { url: PUBLIC_URL.replace(/\/$/, '') + '/voice' })
    : (req, res, next) => {
        console.warn('⚠  PUBLIC_URL not set — skipping Twilio signature check.');
        next();
      };

app.post('/voice', validate, (req, res) => {
  const vr = new twilio.twiml.VoiceResponse();
  const to = normalizeNumber(req.body.To);

  if (!isAllowed(to)) {
    vr.say('Sorry, that number is not allowed.');
  } else {
    const dial = vr.dial({
      callerId: TWILIO_CALLER_ID,
      timeLimit: MAX_CALL_MINUTES * 60,
      answerOnBridge: true, // browser hears real ringing / busy tones
    });
    dial.number(to);
    console.log(`📞 Calling ${to}`);
  }
  res.type('text/xml').send(vr.toString());
});

app.get('/health', (_req, res) => res.json({ ok: true }));

if (require.main === module) {
  app.listen(PORT, () => console.log(`Family Caller running on http://localhost:${PORT}`));
}

module.exports = { app, normalizeNumber, isAllowed };
