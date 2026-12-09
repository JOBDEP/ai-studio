# 📞 Family Caller · اتصال بالأهل

A small personal web app to **call landlines and mobiles in Sudan (+249)** from
your laptop or phone browser. No SIM card or app install is needed on your side,
and your family just answers their normal phone.

```
Your browser ──(internet / WebRTC)──▶ Twilio ──(phone network)──▶ Landline in Sudan
```

## Features
- Keypad that accepts local Sudanese format (`0183 123456`) or international (`+249…`, `00249…`)
- Saved family contacts with one-tap calling
- Mute, call timer, keypad tones during a call (for menus)
- A password lock, so nobody else can spend your credit
- Only calls the countries you allow (Sudan by default), with an automatic hang-up after a time limit

## What it costs
You pay Twilio per minute (pay-as-you-go, no subscription), plus about $1–2 a month
for the phone number used as your caller ID. Calls to Sudan **landlines and mobiles
are expensive** compared with calls to most countries. Check the current price before
topping up: https://www.twilio.com/en-us/voice/pricing (choose *Sudan*).

## Setup (about 20 minutes)

### 1. Twilio account
1. Sign up at https://www.twilio.com/try-twilio and upgrade (add credit, e.g. $20).
   A trial account can only call verified numbers.
2. **Allow calls to Sudan:** Console → Voice → Settings → **Geo permissions** → tick **Sudan**.
   Calls fail without this.
3. **Buy a number** (Console → Phone Numbers → Buy a number). This is the caller ID
   your family sees. You can also verify your own mobile under *Verified Caller IDs* and use that.
4. **Create an API key:** Console → Account → API keys & tokens → *Create API key* (Standard).
   Save the SID (`SK…`) and the Secret.

### 2. Run the app
```bash
cd family-caller
npm install
cp .env.example .env     # fill in every value
npm start                # http://localhost:3000
```

### 3. Make it reachable by Twilio
Twilio must reach your `/voice` URL over HTTPS, so do one of the following:
- **Deploy it** (Render, Railway, Fly.io or a VPS). It's a plain Node app with start command `npm start`.
- **Or for testing:** `npx ngrok http 3000` and use the `https://…ngrok…` URL.

Set `PUBLIC_URL` in `.env` to that URL.

### 4. Create the TwiML App
Console → Voice → Manage → **TwiML Apps** → Create:
- **Voice Request URL:** `https://YOUR-PUBLIC-URL/voice` (HTTP **POST**)

Copy its SID (`AP…`) into `TWILIO_TWIML_APP_SID`, then restart the app.

### 5. Call
Open your public URL, enter your `APP_PASSWORD`, allow microphone access, type the
number and press **Call**.

## Tips for calling Sudan
- Landline numbers have 9 digits after +249. For Khartoum landlines, `0183 xxxxxx` becomes `+249 183 xxxxxx`.
- If a call fails straight away, check the Geo permissions in step 1.2 first, then
  Console → Monitor → Logs → Calls for the error code.
- The Sudanese networks are sometimes down or congested. If the call rings with no
  answer or drops, try again later. The app can't fix a network outage.
- Use headphones for the clearest audio.

## Files
- `server.js`: Express server (token endpoint, Twilio webhook, number checks)
- `public/index.html`: the dialer page
