# 💦 ManyCam Mayhem 💦 — by STROKENET

<p align="center"><img src="images/logo.png" alt="ManyCam Mayhem logo" width="25%"></p>

> **Chaturbate + top camsites, more efficient — multicam viewer, highlight notifications, recorder, DVR rewind, toggleable features.**
>
> **The 96, by category:**
> - **Stream intelligence (9)** — auto-revive, dead-air + idle recycling, highlight alerts, latency badges, bandwidth governor, auto-quality, duplicate + co-stream detection.
> - **Layout & viewing (12)** — focus mode, saved layouts, PiP, keyboard director, hover audio, blur, ambient glow, zoom lens, slow-mo, session restore, stealth, panic key.
> - **Discovery (9)** — fill-by-tag, new-face filter, schedule memory, cross-reference, rising radar, follow suggestions, prune, chat keywords, tip-goal badge.
> - **Recording (4)** — scheduled record, clip stitcher, screenshot burst, highlight export.
> - **Audio/chat/captions (4)** — audio mixer, speech captions, chat ticker, token tracker.
> - **Power user (7)** — hotkey macros, export/import, stats, phone remote, OBS bridge, multi-angle sync, browser notifications.
> - **Competitor catch-up (14)** — notes, blocklist, hover preview, snapshot, speed, chat translation, DVR rewind, segmented record, card size/sort, info badges, full-page video, bio peek, other-site links, CDN badge.
> - **GUI & theme (17)** — density, theater, sticky mini-player, full-width, font scale, accent, card pills, skeleton, focus ring, chat colors, reduced clutter, cursors, UI sounds, transitions, sidebar tools, personalized tags, tour.
> - **Navigation & discovery (10)** — infinite scroll, sticky filters, sort, seen dimming, watchlist row, recently-offline, command palette, global hotkeys, room surf, update checker.
> - **Room page (6)** — chat spam shield, tip-menu parser, goal ring, bio cleanup, private price, room health.
> - **Session & multicam viewer extras (4)** — session timer, bandwidth meter, snap presets, empty-state starter.

## Before you install: how this stays free

That's the pitch, and it's free — no paid tier, no account, nothing locked. So, up top where you can actually see it instead of buried at the bottom: the one way it pays for itself is the signup link below.

Disclosure, plainly: it's an affiliate link. If you don't have a Chaturbate account yet and were making one anyway, signing up through it costs you nothing extra and pays me a commission. Already have an account? Then it does nothing for you — ignore it and skip to Install.

[Create a free account](https://chaturbate.com/in/?tour=LQps&campaign=hXDFK&track=manycam-mayhem&room=unfortunatelydayruiner)

And because we're being honest about the economics: performers are not pixels. They're people doing creative, physical, emotional labor in real time, inside a system that profits from the fetishization of exploitation and takes its cut first. I take a smaller cut for building tools around their work, and I know it. Tip performers directly, respect their rules and their no.

18+ only. Not affiliated with any camsite. Bug or feature idea? Leave feedback.

Anyway — the script itself:

## For YOU, the power gooners — err, users.

Yes, it's a lot. That's rather the point.

Most scripts pick one job. This one looked at the whole evening and took notes: a self-healing **MULTICAM VIEWER**, **💦 IT'S GOING DOWN!** highlight notifications, recorder, DVR rewind, collections, discovery, chat tools, Pretty Mode, and a sidebar dock that covers no streams — **toggleable features**, **10 camsites**, userscript **and** extension. Free, no paid tier, no account.

None of this is magic, and other scripts aren't bad at their one job. Running five at once is the problem: they fight over the page and the grid still dies buffering. Here, keeping streams alive is somebody's job.

**Want the verbose version of every tool? [Read the Glossary](GLOSSARY.md)** — all 96 explained, development-time notes, caveats, privacy, and support/affiliate disclosure.

## Install — free, about 2 minutes, no coding

Never installed a userscript before? That's fine. Here's the whole thing in plain language.

**What is this, exactly?** ManyCam Mayhem is a *userscript* — a small file (ending in `.user.js`) that changes how Chaturbate and the other supported sites look and work in your browser. A userscript can't run by itself. It needs a free browser add-on called **Tampermonkey** to run it, the same way a document needs an app to open it. So: install Tampermonkey once, then install ManyCam Mayhem into it. That's it. You never open, edit, or type any code.

### Step 1 — Install Tampermonkey (free, one time)

Click the link for your browser, then click the install button on that page (**Add to Chrome** / **Add to Firefox** / **Get**) and confirm if your browser asks:

- **Chrome, Brave, Opera, Vivaldi:** [Tampermonkey on the Chrome Web Store](https://chromewebstore.google.com/detail/tampermonkey/dhdgffkkebhmkfjojejmpbldmpobfkfo)
- **Firefox:** [Tampermonkey on Firefox Add-ons](https://addons.mozilla.org/firefox/addon/tampermonkey/)
- **Edge:** [Tampermonkey on Edge Add-ons](https://microsoftedge.microsoft.com/addons/detail/tampermonkey/iikmkjmpaadaobahmlepeloendndfphd)
- **Anything else:** [tampermonkey.net](https://www.tampermonkey.net/)

When it's done, a small Tampermonkey icon appears near the top-right of your browser, next to the address bar. (If you don't see it, click the puzzle-piece icon up there and pin it.)

**Chrome/Edge users, one extra switch:** newer Chrome and Edge won't let Tampermonkey run scripts until you allow it. Go to `chrome://extensions` (Edge: `edge://extensions`), find **Tampermonkey**, click **Details**, and turn on **Allow User Scripts**. If there's no such switch, turn on **Developer mode** on that same page instead. Firefox users: skip this, nothing extra needed.

### Step 2 — Install ManyCam Mayhem

1. Click this link: **[Install manycam-mayhem.user.js](https://raw.githubusercontent.com/STROKENET/manycam-mayhem/main/manycam-mayhem.user.js)**
2. Tampermonkey will open its own install page showing the script's name and the sites it runs on. That's normal — it's Tampermonkey asking "are you sure?"
3. Click the **Install** button on that page.
4. Done. There's no app to open and nothing to launch. The script just sits in Tampermonkey and switches itself on whenever you visit a supported site.

> If clicking the link only shows you a wall of code text instead of Tampermonkey's install page, Tampermonkey isn't installed or isn't enabled yet — redo Step 1, then click the link again.

### Step 3 — Use it

1. Go to [Chaturbate](https://chaturbate.com) (or any of the other 9 supported sites).
2. If the page was already open, **refresh it** (F5, or Ctrl+R / Cmd+R). Scripts only load when a page loads.
3. The first time, a short **FIRST LAUNCH TOUR** pops up and walks you through the main buttons. It only shows once.
4. Right-click any performer's thumbnail → **Add to MULTICAM VIEWER** to start building your grid. The ✨ **Features** button opens every toggle.

**Updating:** when a new version comes out, just click the install link in Step 2 again — Tampermonkey will offer to update/reinstall over the old one. Keep only one copy enabled (see troubleshooting).

### Alternative: browser extension instead of Tampermonkey

Prefer not to use Tampermonkey? There's a Chrome/Firefox extension build:

1. Download **`manycam-mayhem-extension.zip`** from the [latest Release](https://github.com/STROKENET/manycam-mayhem/releases).
2. **Unzip it** (right-click the file → Extract All on Windows, double-click on Mac). Remember which folder it unzipped into.
3. In Chrome/Edge/Brave/Opera, go to `chrome://extensions`, turn on **Developer mode** (top-right), click **Load unpacked**, and select the unzipped folder.
4. Firefox: go to `about:debugging` → **This Firefox** → **Load Temporary Add-on**, and pick the `manifest.firefox.json` file inside the unzipped folder. (Temporary means Firefox removes it when you close the browser — the Tampermonkey version above is the permanent option on Firefox.)
5. Refresh Chaturbate. Same tour, same tools.

Note: with the extension, your settings and queue are stored per-site instead of all in one place, so your MULTICAM VIEWER queue won't carry over between different camsites. Tampermonkey doesn't have that limit.

### Troubleshooting

- **Nothing changed on Chaturbate.** Refresh the page first. Still nothing? Click the Tampermonkey icon (top-right) — it should list ManyCam Mayhem as running on this page. If it doesn't: open Tampermonkey's **Dashboard** (click its icon → Dashboard) and make sure the toggle next to ManyCam Mayhem is **on**, and that Tampermonkey itself is enabled in your browser's extensions page. Chrome/Edge: also check the **Allow User Scripts** switch from Step 1.
- **Weird double menus, doubled buttons, or glitches.** You probably have two copies installed, or an old version still enabled. Open Tampermonkey's Dashboard and **disable or delete every older copy** (anything named ManyCam Mayhem / Chaturbate Ultimate / older versions), leaving exactly one enabled. Then refresh.
- **MULTICAM VIEWER window won't open.** Your browser's popup blocker stopped it. When you click to open it, watch the right end of the address bar for a "popup blocked" icon, click it, and choose **Always allow popups from this site**. Then click again.
- **It worked yesterday, now it's gone.** Check the Tampermonkey Dashboard toggle didn't get switched off, and that a browser update didn't disable Tampermonkey. Re-clicking the Step 2 install link reinstalls/updates it safely — your settings and collections stay.
- **Still stuck?** Disable other Chaturbate scripts/extensions temporarily and refresh — two scripts rewriting the same page is the most common cause of breakage. Then re-enable them one at a time to find the clash.

![MULTICAM VIEWER](images/multicam-viewer-ui.webp)

![Features panel](images/features-panel-ui.webp)

## By the numbers

**96** toggleable features · **10** camsites (Chaturbate, Stripchat, BongaCams, CamSoda, MyFreeCams, LiveJasmin, xHamsterLive, Streamate, Flirt4Free, ImLive) · **2** install forms · **6** safe defaults ON · **32** obtrusive ⚠ OFF by default · **0** dollars, accounts, auto-tips, PM spam, or bypasses.

Chaturbate is deepest; other sites are best-effort and may honestly say “stream not found” for signed/WebRTC/DRM streams. Details and caveats: [Glossary](GLOSSARY.md).

## All 96 tools

Names only, grouped as in the searchable **✨ Features** panel. What each does, defaults, and caveats: **[Glossary](GLOSSARY.md)**.

### 📡 Stream intelligence (9)

1. Auto-revive favorites, 2. Dead-air detector, 3. Highlight markers + alerts, 4. Latency + bitrate badges, 5. Bandwidth governor, 6. Idle slot recycler, 7. Auto-quality by slot size, 8. Duplicate performer guard, 9. Co-stream detector.

### 🖥 Layout & viewing (12)

10. Focus mode, 11. Saved layouts, 12. Picture-in-picture MULTICAM VIEWER, 13. Keyboard director, 14. Hover preview audio, 15. Blur until hover, 16. Ambient glow, 17. Slot zoom lens, 18. Slow-mo replay, 19. Session restore, 20. Stealth mode, 21. Panic key.

### 🔎 Discovery (9)

22. Similar / fill grid by tag, 23. New-face filter, 24. Schedule memory, 25. Username cross-reference, 26. Rising rooms radar, 27. Follow-graph suggestions, 28. Offline collection prune, 29. Chat keyword watch, 30. Tip-goal badge.

### ⏺ Recording (4)

31. Scheduled record when live, 32. Clip stitcher, 33. Screenshot burst, 34. Highlight export.

### 🎛 Audio, chat & captions (4)

35. Audio mixer board, 36. Speech captions, 37. Chat overlay ticker, 38. Token spend tracker.

### ⚙ Power user (7)

39. Hotkey macros, 40. Export / import collections, 41. Stats dashboard, 42. Phone remote control, 43. OBS bridge, 44. Multi-angle sync, 45. Browser notifications.

### 🏆 Competitor catch-up (v7.3) (14)

46. Per-performer notes, 47. Blocklist / hide rooms, 48. Hover live preview, 49. Snapshot button, 50. Playback speed control, 51. Chat translation, 52. DVR rewind (buffer), 53. Segmented auto-save recording, 54. Card size + sort by viewers, 55. Age / location / price badges, 56. Full-page video, 57. Bio peek, 58. Other-site search links, 59. CDN / host badge.

### 🎨 GUI & theme (v8) (17)

60. Density: compact / comfortable, 61. Theater room layout, 62. Sticky mini-player, 63. Hide sidebar / full-width, 64. Font-size slider, 65. Accent color picker, 66. Card info overlay pills, 67. Skeleton loading shimmer, 68. Keyboard focus ring, 69. Chat username colors + tip glow, 70. Reduced clutter mode, 71. Cursor states, 72. UI sound pack, 73. Animated transitions, 74. Sidebar tools (replace tags section), 75. Personalized tags (For you), 76. Onboarding tour.

### 🧭 Navigation & discovery (v8) (10)

77. Infinite scroll, 78. Sticky filter presets, 79. Sort rooms client-side, 80. Seen-room dimming, 81. Watchlist live row, 82. Recently-offline favorites, 83. Command palette (Ctrl+K), 84. Global hotkeys, 85. Next-room surf, 86. Update checker.

### 💬 Room page (v8) (6)

87. Chat spam shield, 88. Tip-menu parser, 89. Goal progress ring, 90. Bio cleanup, 91. Private price badge, 92. Room health traffic light.

### ⏱ Session & MULTICAM VIEWER extras (v8) (4)

93. Session timer + break reminder, 94. Bandwidth meter, 95. MULTICAM VIEWER snap presets, 96. MULTICAM VIEWER empty-state starter.

## Install it. See what you stop opening.

Free · by **STROKENET** · 18+ only · MIT · Not affiliated with any camsite.

**Also searched as:** "Chaturbate multicam viewer" OR "Chaturbate multi-cam grid" AND (userscript OR Tampermonkey OR "Chrome extension" OR "Firefox extension"), "Chaturbate enhancer" OR "Chaturbate enhanced" OR "Chaturbate enhancer plus" OR "Chaturbate reloaded" OR "Chaturbate ultimate" alternative, cam site enhancer AND multicam viewer AND recorder, "highlight notifications" OR "highlight alerts" OR "it's going down" alerts, "stream recorder" OR "cam recorder" OR "record Chaturbate" AND "DVR rewind" OR timeshift OR "rewind live stream", "dark mode" OR "pretty mode" AND "ad cleanup" OR "ad remover" OR "clean interface", "video zoom" OR "zoom lens" AND "voice boost" OR "audio boost" OR "music lowering", collections OR "saved layouts" OR "session restore" AND "watchdog auto-revive" OR "auto reconnect" OR "stream watchdog", "hover preview" OR "live thumbnail preview" AND "force highest resolution" OR "force HD", for Chaturbate AND Stripchat OR BongaCams OR CamSoda OR MyFreeCams OR LiveJasmin OR xHamsterLive OR Streamate OR Flirt4Free OR ImLive — a multicam viewer for top camsites and adult content site power user tools with toggleable features.
