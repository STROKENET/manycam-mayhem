# 💦 ManyCam Mayhem Glossary 💦 — by STROKENET

Verbose reference for every tool. Succinct front page: [README](README.md).

![ManyCam Mayhem logo](images/logo.png)


> **Chaturbate + top camsites for power users. Multicam viewer, highlight notifications, recorder, DVR rewind, toggleable features.**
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

## Yes, it's a lot. That's rather the point.

**Most scripts here pick one job. This one looked at the whole evening and took notes.**

You are here to watch cams and jack off more efficiently. ManyCam Mayhem is what happens when you stop bolting on one trick at a time and just build the control room: every performer you care about in one self-healing **MULTICAM VIEWER**, a **💦 IT'S GOING DOWN!** notification the moment a room actually gets good, recording, rewind, collections, discovery, chat tools, a full Pretty Mode reskin, a sidebar dock that doesn't cover a single stream — and **toggleable features** on top. On **10 camsites**. As a **userscript AND a browser extension**. **Free. No paid tier. No account. 30 seconds to install.**

None of this is magic, and the other scripts aren't bad at their one job — a grid here, a recorder there, a dark theme somewhere else. The problem is running five of them at once: they fight over the page, none of them know the others exist, and the grid still buffers itself to death in two minutes because keeping streams alive was nobody's job. Here it is somebody's job. One install, one settings panel, everything aware of everything else. That's the pitch. It's not subtle, but it is specific — the table below is the whole argument.

> **⬇ Install it now — free, 30 seconds**
> 1. Install **Tampermonkey** (Chrome / Edge / Brave / Opera / Firefox).
> 2. Open **`manycam-mayhem.user.js`** from this repo / the Release and confirm install.
> 3. Open Chaturbate, allow popups, right-click any thumbnail → **Add to MULTICAM VIEWER**. Done. You're in the grid.
>
> Prefer an extension? Grab `manycam-mayhem-extension.zip` from the Release, unzip, `chrome://extensions` → Developer mode → **Load unpacked**. Firefox build included. ⏱ *The extension port was its own run of evenings — same script, new home, fresh ways for storage to behave differently.*

![MULTICAM VIEWER](images/multicam-viewer-ui.webp)
![Features panel](images/features-panel-ui.webp)

### By the numbers

| | |
|---|---|
| **96** | toggleable features, searchable, grouped, every one explained below |
| **10** | camsites: Chaturbate, Stripchat, BongaCams, CamSoda, MyFreeCams, LiveJasmin, xHamsterLive, Streamate, Flirt4Free, ImLive |
| **2** | ways to run it: userscript + Chrome/Edge/Brave/Opera/Firefox extension |
| **6** | safe features ON by default — the other 90 wait for your say-so |
| **32** | obtrusive features badged ⚠ and OFF until you deliberately enable them |
| **0** | dollars, accounts, auto-tips, PM spam, or sketchy bypasses |
| **weeks** | of evenings, more rebuilds than we'll admit to — see below |

### How long did this take? Longer than is reasonable.

Nobody kept a timesheet — which is just as well, because the number would be embarrassing. Call it **weeks of evenings**: one grid that kept dying, then a watchdog to stop it dying, then recording, then collections because rebuilding the same queue every night got old, then discovery, then a theme, then a sidebar, then nine more sites, then an extension port, because apparently the userscript wasn't enough surfaces to maintain. There were **more full rebuilds of the MULTICAM VIEWER than anyone would admit to in public**, at least one version that was "fundamentally broken" in ways that took another version to confess to, and a highlight detector that needed tuning until it could tell the difference between *something is happening* and *someone waved at the camera*.

That's the honest shape of it: not one clever weekend, but a long accumulation of small annoyances, each one fixed properly instead of worked around. Which is also why it feels different from a one-trick script — somebody already spent the evenings. You just install the result.

### What changes the second you install

- The page gets **clean and pretty**: ads, promos, cookie/signup nags gone; off-white Pretty Mode, bold usernames, gradient title bar **💦 ManyCam Mayhem 💦 — by STROKENET**.
- A **sidebar tools dock** takes over the useless tags rail — tools where the void was, **nothing covering your streams**, tags in a searchable dropdown with **★ For you** first.
- **Right-click any thumbnail** → Add to MULTICAM VIEWER, record immediately, notes, block, Google username. Every action, one right-click, plus a tiny overlay.
- Open the **MULTICAM VIEWER**: a permanent popup grid, player-only slots, **no black bars**, drag-resize, drag-reorder, per-slot mute/max/record/remove, additions past your limit append and scroll.
- Streams **heal themselves**: paused resumes, buffering gets a fresh URL, behind-live jumps to the edge, silent staggered refresh like the main player. **No click-to-pause trap.**
- Players push to **highest resolution**, zoom is Ctrl+wheel / `+` / `-` / `0`, voice boost lifts her over the music.
- A 4-step **first launch tour** spotlights everything once, then never nags you again.

### Before / after

| Before | After ManyCam Mayhem |
|---|---|
| 14 tabs, alt-tabbing, missing the good part in the wrong room | One grid, every room at once, highlight notification when it goes down 💦 |
| Grid scripts that freeze, buffer, and die in two minutes | Watchdog self-healing, live-edge jumps, silent refresh |
| Click a stream, it pauses. Click again, fullscreen. Rage. | Shielded slots. No click-to-pause. Ever. |
| Five single-purpose scripts fighting over the page | One install: grid + recorder + DVR + discovery + theme + chat tools |
| Ads, nags, clutter, muddy low-res starts | Clean UI, Pretty Mode, forced highest resolution |
| Queue gone when you close the tab | Persistent queue, named collections, session restore |
| "Is she live yet?" refresh-refresh-refresh | Auto-revive favorites, rising radar, chat keyword alerts |

### Where it actually pulls ahead

To be fair to the competition: a typical script does **one** of these rows, sometimes very well. The difference isn't any single row — it's that all of them live here, together, sharing one queue and one settings panel, each behind its own toggle:

| Capability | Typical single-purpose script | 💦 ManyCam Mayhem 💦 |
|---|---|---|
| Multicam grid | ✅ basic grid, dies buffering | ✅ permanent popup MULTICAM VIEWER, drag-resize/reorder, no black bars, append-past-limit |
| Self-healing watchdog | ❌ refresh it yourself | ✅ resume / fresh URL / live-edge / staggered silent refresh |
| Highlight alerts | ❌ watch every room yourself | ✅ motion+audio detection → **💦 IT'S GOING DOWN!** browser notification |
| DVR rewind | ⚠ sometimes, one room | ✅ rolling buffer + rewind + slow-mo replay |
| Recording | ⚠ one stream, maybe | ✅ single stream, whole-grid composite, buffer save, record-from-thumbnail, segmented auto-save |
| Collections & restore | ❌ | ✅ named collections, saved layouts, session restore, export/import |
| Discovery | ❌ | ✅ fill-by-tag, rising radar, new-face filter, schedule memory, follow-graph, cross-reference |
| Chat tools | ⚠ translation only | ✅ keyword watch, translation, spam shield, tip-menu parser, goal badge/ring |
| Theme / layout | ⚠ dark mode | ✅ Pretty Mode, sidebar dock, ★ For you tags, density, theater, sticky mini, font/accent |
| Sites | 1 | **10** — Chaturbate deepest, top-9 more included |
| Install forms | userscript only | userscript **+** Chrome/Edge/Brave/Opera/Firefox extension |
| Control | take it or leave it | **96 searchable toggles**, obtrusive OFF by default, off = timers don't run |
| Price | free / freemium | **free, no paid tier** |

Honest caveats, because we'd rather you hear them from us: Chaturbate is the deepest integration (direct streams, watchdog, highlights, hover preview, bio/tip-goal). Other sites are best-effort — signed/WebRTC/DRM streams may honestly say "stream not found" instead of faking it, and page-reading features fail quietly if a site redesigns. Nothing auto-tips, messages anyone, bypasses age checks/geoblocks, or peeks at private shows. Ever.

### No-risk install

**Free. 30 seconds. Fully reversible.** Only 6 safe features default ON; 32 obtrusive ones are badged ⚠ and stay OFF until you opt in. Don't like a behavior? Toggle it off — off means its timers and scrapers do not run. Don't like Pretty Mode? One toggle back to stock. Uninstall leaves the site exactly as it was; your settings/queue/collections live locally in your browser, nothing uploads.

> **⬇ Enough reading** — Tampermonkey → `manycam-mayhem.user.js` → right-click a thumbnail → **Add to MULTICAM VIEWER**. Or the extension zip from the Release: unzip → Load unpacked. Thirty seconds, and the fourteen-tab routine becomes a choice instead of a habit.

## Core tools (always available, no toggle hunting)

- **MULTICAM VIEWER** — Right-click any thumbnail → **Add to MULTICAM VIEWER**, or use the sidebar dock. The grid opens in its own permanent popup window (allow popups for the site), not a throwaway tab. Slots are player-only (no site chat/CSS bloat), fill their tile with **no black bars**, and can be click-drag resized, drag-reordered, muted, maximized, refreshed, or removed per-slot. Additions past your visible limit append at the bottom and scroll instead of failing. ⏱ *This grid was rebuilt from scratch more times than is dignified — popup instead of tab, player-only slots, append-past-limit — each rebuild fixing the previous one's best idea.*
- **Self-healing streams** — A watchdog checks slots every few seconds: paused streams resume, buffering streams get a fresh stream URL, streams that fall behind live jump back to the live edge, and every slot silently refreshes on a staggered schedule like the main player. This is the fix for grids that buffer themselves out of existence in two minutes. There is **no click-to-pause** trap in the MULTICAM VIEWER. ⏱ *The watchdog is the single most-rebuilt thing here: nights of watching slots die in new and creative ways so yours don't.*
- **Queue, collections & session restore** — Your queue persists between sessions. Save named collections (performers + layout) and recall them later; reopening the MULTICAM VIEWER restores slots, sizes, mutes, and scroll position.
- **Highlight detection 💦** — With Highlights + Browser notifications enabled, motion and audio spikes are watched per slot; when a room actually gets good you get **“💦 IT'S GOING DOWN!”** even in another tab, the slot flashes, and the timestamp is logged for export. ⏱ *Tuned over weeks of evenings; false alarms were the enemy, and they were winning for a while.*
- **Recording & rolling buffer** — Record a single stream, record the whole MULTICAM VIEWER grid as one composite, or keep a rolling buffer running and save the last chunk after something happens. Record immediately from a thumbnail right-click. Files download through your browser (WebM). ⏱ *Whole-grid composite recording — every slot plus audio in one file — was an evenings-long project on its own.*
- **Zoom** — Ctrl+mouse-wheel, `+` / `-`, and `0` to reset on the main player; drag to pan while zoomed. Slot zoom lens is a separate toggle below.
- **Voice boost / music lowering** — WebAudio EQ + compression that lifts voice presence and cuts bass/music so you can hear her over the playlist. CORS-guarded: if a stream blocks audio processing it tells you instead of muting you.
- **Force highest resolution** — Players are pushed to their best available quality instead of starting muddy, with an HD toggle in the controls.
- **Clean UI** — Ads, promos, cookie/signup nags, and footer clutter removed, rescanned as the page changes, never touching the player, chat input, or this script's own UI.
- **Pretty Mode** — A full sweeping theme: off-white page, bold usernames, gradient sticky title bar **“💦 ManyCam Mayhem 💦 — by STROKENET”**, rounded cards, pill tags, cleaned chat/modals/scrollbars. One toggle back to stock. ⏱ *Reskinned, re-coloured, and re-argued over more evenings than a theme should need. Off-white won.*
- **Sidebar tools dock** — Tools live in the right-hand tags-section void instead of covering streams. The tags rail is replaced by the dock, with a scrollable **tags dropdown + search** near the top, grouped **★ For you** (suggested-account tags, highlighted) → Discover categories → All A–Z. One click restores the original tags section. ⏱ *Several rebuilds to live in the tags void without ever covering a stream.*
- **Right-click menu + tiny overlay** — Every action (add, record, buffer, notes, block, Google username, features, Pretty Mode) is on right-click, mirrored by a small overlay bar/dock so nothing big sits on top of a stream.
- **First-launch tour** — On first launch only, the page dims and spotlights each element in turn, labeled **first launch tour 1/4** … 4/4, with a curt heading and explanation per step. Replayable from ✨ Features. ⏱ *Four steps; embarrassingly many evenings. Spotlight positioning is a liar.*
- **Top-10 camsites** — Chaturbate first and deepest (direct HLS, watchdog, highlights, hover preview, bio/tip-goal parsing), plus Stripchat, BongaCams, CamSoda, MyFreeCams, LiveJasmin, xHamsterLive, Streamate, Flirt4Free, and ImLive. Queues/collections/notes are namespaced per site. Signed/WebRTC/DRM streams on other sites may honestly report “stream not found” instead of faking it. ⏱ *Nine extra site adapters, each with its own slug patterns and stream quirks — evenings per site, some ruder than others.*
- **No sketchy automation** — No auto-tipping, no PM spam, no age-verification or geoblock bypass, no private-show peeking, no link hijacking. Affiliate support (below) is a disclosed plain link you may ignore.

## All toggleable features

Every feature below is a real toggle in the searchable **✨ Features** panel, grouped exactly as in the panel. Only 6 safe features default ON; 32 are badged ⚠ obtrusive and default OFF until you opt in. If you do not want a behavior, leave it off — off means its timers/scrapers do not run.

### 📡 Stream intelligence (9)

> ⏱ **Development time:** weeks of evenings, mostly spent watching grids buffer themselves to death and taking it personally. The watchdog alone went through more rebuilds than the rest of the script combined — every "fixed" version found a new way for a stream to quietly give up.

#### 1. Auto-revive favorites

Watchlist performers join MULTICAM VIEWER automatically when they go live. Turn it on/off in **✨ Features** (search “Auto-revive favorites”), in the **📡 Stream intelligence** group. It works inside the MULTICAM VIEWER / watchlist system, so build your queue first (right-click thumbnails → Add to MULTICAM VIEWER), open the MULTICAM VIEWER popup, then enable it in ✨ Features and watch the slots/badges react live. **Default: OFF** ⚠ obtrusive — opt-in only. Caveats: Flagged ⚠ obtrusive in the panel, so it stays off until you deliberately enable it.

#### 2. Dead-air detector

Frozen/silent slot swaps in next live watchlist performer. Turn it on/off in **✨ Features** (search “Dead-air detector”), in the **📡 Stream intelligence** group. It works inside the MULTICAM VIEWER / watchlist system, so build your queue first (right-click thumbnails → Add to MULTICAM VIEWER), open the MULTICAM VIEWER popup, then enable it in ✨ Features and watch the slots/badges react live. **Default: OFF** ⚠ obtrusive — opt-in only. Caveats: Flagged ⚠ obtrusive in the panel, so it stays off until you deliberately enable it.

#### 3. Highlight markers + alerts

Motion/audio spikes marked; browser notification when it is really going down. Turn it on/off in **✨ Features** (search “Highlight markers + alerts”), in the **📡 Stream intelligence** group. It works inside the MULTICAM VIEWER / watchlist system, so build your queue first (right-click thumbnails → Add to MULTICAM VIEWER), open the MULTICAM VIEWER popup, then enable it in ✨ Features and watch the slots/badges react live. **Default: OFF** ⚠ obtrusive — opt-in only. Caveats: Browser notifications need your permission and the master browser notifications toggle; no permission, no popups; flagged ⚠ obtrusive in the panel, so it stays off until you deliberately enable it. ⏱ *Tuning this took longer than building it: weeks of evenings teaching motion-plus-audio detection the difference between "it's going down" and "she adjusted her chair."*

#### 4. Latency + bitrate badges

Each MULTICAM VIEWER slot shows seconds behind live and quality. Turn it on/off in **✨ Features** (search “Latency + bitrate badges”), in the **📡 Stream intelligence** group. It works inside the MULTICAM VIEWER / watchlist system, so build your queue first (right-click thumbnails → Add to MULTICAM VIEWER), open the MULTICAM VIEWER popup, then enable it in ✨ Features and watch the slots/badges react live. **Default: OFF**. Caveats: It can use extra bandwidth/cpu, which is why it is a toggle and not forced on.

#### 5. Bandwidth governor

Background slots capped low quality; hovered/focused gets full. Turn it on/off in **✨ Features** (search “Bandwidth governor”), in the **📡 Stream intelligence** group. It works inside the MULTICAM VIEWER / watchlist system, so build your queue first (right-click thumbnails → Add to MULTICAM VIEWER), open the MULTICAM VIEWER popup, then enable it in ✨ Features and watch the slots/badges react live. **Default: OFF** ⚠ obtrusive — opt-in only. Caveats: It can use extra bandwidth/cpu, which is why it is a toggle and not forced on; flagged ⚠ obtrusive in the panel, so it stays off until you deliberately enable it.

#### 6. Idle slot recycler

Frozen-frame (away) slots refresh, then swap if still dead. Turn it on/off in **✨ Features** (search “Idle slot recycler”), in the **📡 Stream intelligence** group. It works inside the MULTICAM VIEWER / watchlist system, so build your queue first (right-click thumbnails → Add to MULTICAM VIEWER), open the MULTICAM VIEWER popup, then enable it in ✨ Features and watch the slots/badges react live. **Default: OFF** ⚠ obtrusive — opt-in only. Caveats: Flagged ⚠ obtrusive in the panel, so it stays off until you deliberately enable it.

#### 7. Auto-quality by slot size

Small slot = low res, big slot = high res, follows resizing. Turn it on/off in **✨ Features** (search “Auto-quality by slot size”), in the **📡 Stream intelligence** group. It works inside the MULTICAM VIEWER / watchlist system, so build your queue first (right-click thumbnails → Add to MULTICAM VIEWER), open the MULTICAM VIEWER popup, then enable it in ✨ Features and watch the slots/badges react live. **Default: OFF**. Caveats: If a site does not expose the data or player hook it needs, it fails quietly instead of breaking your session.

#### 8. Duplicate performer guard

Warns on near-identical usernames already in MULTICAM VIEWER. Turn it on/off in **✨ Features** (search “Duplicate performer guard”), in the **📡 Stream intelligence** group. It works inside the MULTICAM VIEWER / watchlist system, so build your queue first (right-click thumbnails → Add to MULTICAM VIEWER), open the MULTICAM VIEWER popup, then enable it in ✨ Features and watch the slots/badges react live. **Default: OFF**. Caveats: If a site does not expose the data or player hook it needs, it fails quietly instead of breaking your session.

#### 9. Co-stream detector

Badges slots with near-identical titles/tags as same show. Best effort. Turn it on/off in **✨ Features** (search “Co-stream detector”), in the **📡 Stream intelligence** group. It works inside the MULTICAM VIEWER / watchlist system, so build your queue first (right-click thumbnails → Add to MULTICAM VIEWER), open the MULTICAM VIEWER popup, then enable it in ✨ Features and watch the slots/badges react live. **Default: OFF**. Caveats: Best-effort: it reads what the page exposes, so a site redesign or a room that hides that data can make it quietly do nothing rather than break the page; it parses visible page text/dom, so missing or renamed labels mean no badge instead of a fake one.

### 🖥 Layout & viewing (12)

> ⏱ **Development time:** more rebuilds than there are layouts. Drag-resize, drag-reorder, no black bars, append-past-the-limit — each one sounds like an afternoon until a slot decides to be 4:3 in a 16:9 world at 1 a.m.

#### 10. Focus mode

Click a slot shield with F held / menu: grows to ~70%, others shrink. Turn it on/off in **✨ Features** (search “Focus mode”), in the **🖥 Layout & viewing** group. It changes how the MULTICAM VIEWER grid itself behaves. Open the MULTICAM VIEWER popup, enable it in ✨ Features on the main page (reopen the MULTICAM VIEWER if a layout change does not apply instantly), then use it directly on the slots. **Default: OFF**. Caveats: If a site does not expose the data or player hook it needs, it fails quietly instead of breaking your session.

#### 11. Saved layouts

Collections also save slot sizes, order and mute states. Turn it on/off in **✨ Features** (search “Saved layouts”), in the **🖥 Layout & viewing** group. It changes how the MULTICAM VIEWER grid itself behaves. Open the MULTICAM VIEWER popup, enable it in ✨ Features on the main page (reopen the MULTICAM VIEWER if a layout change does not apply instantly), then use it directly on the slots. **Default: ON** (safe, non-obtrusive). Caveats: If a site does not expose the data or player hook it needs, it fails quietly instead of breaking your session. ⏱ *An evening to save a layout; several more to restore one exactly, including the slot you swore you'd resized.*

#### 12. Picture-in-picture MULTICAM VIEWER

Whole grid into one floating PiP window (MULTICAM VIEWER GUI button). Turn it on/off in **✨ Features** (search “Picture-in-picture MULTICAM VIEWER”), in the **🖥 Layout & viewing** group. It changes how the MULTICAM VIEWER grid itself behaves. Open the MULTICAM VIEWER popup, enable it in ✨ Features on the main page (reopen the MULTICAM VIEWER if a layout change does not apply instantly), then use it directly on the slots. **Default: OFF** ⚠ obtrusive — opt-in only. Caveats: Flagged ⚠ obtrusive in the panel, so it stays off until you deliberately enable it.

#### 13. Keyboard director

MULTICAM VIEWER: 1-9 focus, M solo-mute, R record focused, arrows swap slots. Turn it on/off in **✨ Features** (search “Keyboard director”), in the **🖥 Layout & viewing** group. It changes how the MULTICAM VIEWER grid itself behaves. Open the MULTICAM VIEWER popup, enable it in ✨ Features on the main page (reopen the MULTICAM VIEWER if a layout change does not apply instantly), then use it directly on the slots. **Default: OFF**. Caveats: Capture depends on the browser allowing canvas/mediarecorder access to that stream; drm/webrtc-only streams on non-chaturbate sites may refuse and will say so.

#### 14. Hover preview audio

Hover a slot 1s to hear only it; move away to re-mute. Turn it on/off in **✨ Features** (search “Hover preview audio”), in the **🖥 Layout & viewing** group. It changes how the MULTICAM VIEWER grid itself behaves. Open the MULTICAM VIEWER popup, enable it in ✨ Features on the main page (reopen the MULTICAM VIEWER if a layout change does not apply instantly), then use it directly on the slots. **Default: OFF** ⚠ obtrusive — opt-in only. Caveats: Flagged ⚠ obtrusive in the panel, so it stays off until you deliberately enable it.

#### 15. Blur until hover

Slots blurred until hovered. Shoulder-surf protection. Turn it on/off in **✨ Features** (search “Blur until hover”), in the **🖥 Layout & viewing** group. It changes how the MULTICAM VIEWER grid itself behaves. Open the MULTICAM VIEWER popup, enable it in ✨ Features on the main page (reopen the MULTICAM VIEWER if a layout change does not apply instantly), then use it directly on the slots. **Default: OFF** ⚠ obtrusive — opt-in only. Caveats: Flagged ⚠ obtrusive in the panel, so it stays off until you deliberately enable it.

#### 16. Ambient glow

MULTICAM VIEWER background glows with focused slot average color. Turn it on/off in **✨ Features** (search “Ambient glow”), in the **🖥 Layout & viewing** group. It changes how the MULTICAM VIEWER grid itself behaves. Open the MULTICAM VIEWER popup, enable it in ✨ Features on the main page (reopen the MULTICAM VIEWER if a layout change does not apply instantly), then use it directly on the slots. **Default: OFF** ⚠ obtrusive — opt-in only. Caveats: Flagged ⚠ obtrusive in the panel, so it stays off until you deliberately enable it.

#### 17. Slot zoom lens

Hold Z and hover a slot for magnified crop following mouse. Turn it on/off in **✨ Features** (search “Slot zoom lens”), in the **🖥 Layout & viewing** group. It changes how the MULTICAM VIEWER grid itself behaves. Open the MULTICAM VIEWER popup, enable it in ✨ Features on the main page (reopen the MULTICAM VIEWER if a layout change does not apply instantly), then use it directly on the slots. **Default: OFF**. Caveats: If a site does not expose the data or player hook it needs, it fails quietly instead of breaking your session.

#### 18. Slow-mo replay

Replay last recorded buffer clip at 0.25x in a player overlay. Turn it on/off in **✨ Features** (search “Slow-mo replay”), in the **🖥 Layout & viewing** group. It changes how the MULTICAM VIEWER grid itself behaves. Open the MULTICAM VIEWER popup, enable it in ✨ Features on the main page (reopen the MULTICAM VIEWER if a layout change does not apply instantly), then use it directly on the slots. **Default: OFF**. Caveats: Capture depends on the browser allowing canvas/mediarecorder access to that stream; drm/webrtc-only streams on non-chaturbate sites may refuse and will say so.

#### 19. Session restore

MULTICAM VIEWER slots/sizes/mutes/scroll restored automatically on reopen. Turn it on/off in **✨ Features** (search “Session restore”), in the **🖥 Layout & viewing** group. It changes how the MULTICAM VIEWER grid itself behaves. Open the MULTICAM VIEWER popup, enable it in ✨ Features on the main page (reopen the MULTICAM VIEWER if a layout change does not apply instantly), then use it directly on the slots. **Default: ON** (safe, non-obtrusive). Caveats: It can use extra bandwidth/cpu, which is why it is a toggle and not forced on; data is stored locally in your browser only. ⏱ *Built after one too many closed tabs took a perfect queue with them. Grief is a great product manager.*

#### 20. Stealth mode

MULTICAM VIEWER window title disguised as "Dashboard". Turn it on/off in **✨ Features** (search “Stealth mode”), in the **🖥 Layout & viewing** group. It changes how the MULTICAM VIEWER grid itself behaves. Open the MULTICAM VIEWER popup, enable it in ✨ Features on the main page (reopen the MULTICAM VIEWER if a layout change does not apply instantly), then use it directly on the slots. **Default: OFF** ⚠ obtrusive — opt-in only. Caveats: Flagged ⚠ obtrusive in the panel, so it stays off until you deliberately enable it.

#### 21. Panic key

Press ` (backtick): mute all, blur MULTICAM VIEWER, retitle window instantly. Turn it on/off in **✨ Features** (search “Panic key”), in the **🖥 Layout & viewing** group. It changes how the MULTICAM VIEWER grid itself behaves. Open the MULTICAM VIEWER popup, enable it in ✨ Features on the main page (reopen the MULTICAM VIEWER if a layout change does not apply instantly), then use it directly on the slots. **Default: OFF** ⚠ obtrusive — opt-in only. Caveats: Flagged ⚠ obtrusive in the panel, so it stays off until you deliberately enable it.

### 🔎 Discovery (9)

> ⏱ **Development time:** evenings of staring at tag pages and viewer counts so you don't have to. Half of discovery is scraping; the other half is apologising to the page for scraping it and adding caching.

#### 22. Similar / fill grid by tag

Fill MULTICAM VIEWER from live rooms matching a tag you enter. Best effort scrape. Turn it on/off in **✨ Features** (search “Similar / fill grid by tag”), in the **🔎 Discovery** group. It helps you find the next room without doom-scrolling tabs. Enable it in ✨ Features, then use the related button in the Features action row, the sidebar dock, or the badges/rows it adds to the front page and room pages. **Default: OFF**. Caveats: Best-effort: it reads what the page exposes, so a site redesign or a room that hides that data can make it quietly do nothing rather than break the page; it parses visible page text/dom, so missing or renamed labels mean no badge instead of a fake one.

#### 23. New-face filter

Hide front-page rooms seen/added in last 7 days. Turn it on/off in **✨ Features** (search “New-face filter”), in the **🔎 Discovery** group. It helps you find the next room without doom-scrolling tabs. Enable it in ✨ Features, then use the related button in the Features action row, the sidebar dock, or the badges/rows it adds to the front page and room pages. **Default: OFF** ⚠ obtrusive — opt-in only. Caveats: Flagged ⚠ obtrusive in the panel, so it stays off until you deliberately enable it.

#### 24. Schedule memory

Learns when favorites go live; shown in Features panel. Turn it on/off in **✨ Features** (search “Schedule memory”), in the **🔎 Discovery** group. It helps you find the next room without doom-scrolling tabs. Enable it in ✨ Features, then use the related button in the Features action row, the sidebar dock, or the badges/rows it adds to the front page and room pages. **Default: OFF**. Caveats: If a site does not expose the data or player hook it needs, it fails quietly instead of breaking your session.

#### 25. Username cross-reference

Slot badges link same handle search on OF/Fansly/X/IG. Links only, not verified. Turn it on/off in **✨ Features** (search “Username cross-reference”), in the **🔎 Discovery** group. It helps you find the next room without doom-scrolling tabs. Enable it in ✨ Features, then use the related button in the Features action row, the sidebar dock, or the badges/rows it adds to the front page and room pages. **Default: OFF**. Caveats: It parses visible page text/dom, so missing or renamed labels mean no badge instead of a fake one; links/searches only — a matching handle elsewhere is not proof it is the same person.

#### 26. Rising rooms radar

Tracks front-page viewer counts, lists fastest-rising rooms. Turn it on/off in **✨ Features** (search “Rising rooms radar”), in the **🔎 Discovery** group. It helps you find the next room without doom-scrolling tabs. Enable it in ✨ Features, then use the related button in the Features action row, the sidebar dock, or the badges/rows it adds to the front page and room pages. **Default: OFF**. Caveats: If a site does not expose the data or player hook it needs, it fails quietly instead of breaking your session. ⏱ *Viewer-count maths over evenings of samples — rising fast and merely busy look identical until you've watched both for a while.*

#### 27. Follow-graph suggestions

Suggests rooms from tags/links on current room page. Best effort. Turn it on/off in **✨ Features** (search “Follow-graph suggestions”), in the **🔎 Discovery** group. It helps you find the next room without doom-scrolling tabs. Enable it in ✨ Features, then use the related button in the Features action row, the sidebar dock, or the badges/rows it adds to the front page and room pages. **Default: OFF**. Caveats: Best-effort: it reads what the page exposes, so a site redesign or a room that hides that data can make it quietly do nothing rather than break the page; links/searches only — a matching handle elsewhere is not proof it is the same person.

#### 28. Offline collection prune

Flag collection performers not seen live in 30 days; prune button. Turn it on/off in **✨ Features** (search “Offline collection prune”), in the **🔎 Discovery** group. It helps you find the next room without doom-scrolling tabs. Enable it in ✨ Features, then use the related button in the Features action row, the sidebar dock, or the badges/rows it adds to the front page and room pages. **Default: OFF**. Caveats: If a site does not expose the data or player hook it needs, it fails quietly instead of breaking your session.

#### 29. Chat keyword watch

Ping + notification when chosen words appear in room chat. Turn it on/off in **✨ Features** (search “Chat keyword watch”), in the **🔎 Discovery** group. It helps you find the next room without doom-scrolling tabs. Enable it in ✨ Features, then use the related button in the Features action row, the sidebar dock, or the badges/rows it adds to the front page and room pages. **Default: OFF** ⚠ obtrusive — opt-in only. Caveats: Browser notifications need your permission and the master browser notifications toggle; no permission, no popups; flagged ⚠ obtrusive in the panel, so it stays off until you deliberately enable it.

#### 30. Tip-goal badge

Best-effort parse of room goal text into a badge. Turn it on/off in **✨ Features** (search “Tip-goal badge”), in the **🔎 Discovery** group. It helps you find the next room without doom-scrolling tabs. Enable it in ✨ Features, then use the related button in the Features action row, the sidebar dock, or the badges/rows it adds to the front page and room pages. **Default: OFF**. Caveats: Best-effort: it reads what the page exposes, so a site redesign or a room that hides that data can make it quietly do nothing rather than break the page; it parses visible page text/dom, so missing or renamed labels mean no badge instead of a fake one.

### ⏺ Recording (4)

> ⏱ **Development time:** the whole-grid composite recorder ate more evenings than the single-stream one by an order of magnitude — syncing nine videos and their audio into one file is the kind of problem that looks solved right up until you press play.

#### 31. Scheduled record when live

Watchlist performer goes live -> open room and auto-record. Turn it on/off in **✨ Features** (search “Scheduled record when live”), in the **⏺ Recording** group. It is about capturing what you are already watching. Enable it in ✨ Features, start from the record/buffer controls in the sidebar dock, right-click menu, or MULTICAM VIEWER slot controls, and check your browser downloads folder for the saved file. **Default: OFF** ⚠ obtrusive — opt-in only. Caveats: Capture depends on the browser allowing canvas/mediarecorder access to that stream; drm/webrtc-only streams on non-chaturbate sites may refuse and will say so; flagged ⚠ obtrusive in the panel, so it stays off until you deliberately enable it. ⏱ *The scheduling was easy; trusting a browser tab to still be alive when she goes live took the evenings.*

#### 32. Clip stitcher

Lists saved buffer clips from session; exports stitch manifest. Browsers cannot merge webm natively. Turn it on/off in **✨ Features** (search “Clip stitcher”), in the **⏺ Recording** group. It is about capturing what you are already watching. Enable it in ✨ Features, start from the record/buffer controls in the sidebar dock, right-click menu, or MULTICAM VIEWER slot controls, and check your browser downloads folder for the saved file. **Default: OFF**. Caveats: Capture depends on the browser allowing canvas/mediarecorder access to that stream; drm/webrtc-only streams on non-chaturbate sites may refuse and will say so. ⏱ *Stitching clips sounds like one ffmpeg command until timestamps, codecs, and reality get involved.*

#### 33. Screenshot burst

Hotkey/button grabs every MULTICAM VIEWER slot into one contact sheet. Turn it on/off in **✨ Features** (search “Screenshot burst”), in the **⏺ Recording** group. It is about capturing what you are already watching. Enable it in ✨ Features, start from the record/buffer controls in the sidebar dock, right-click menu, or MULTICAM VIEWER slot controls, and check your browser downloads folder for the saved file. **Default: OFF**. Caveats: If a site does not expose the data or player hook it needs, it fails quietly instead of breaking your session.

#### 34. Highlight export

Export highlight timestamps list as text file. Turn it on/off in **✨ Features** (search “Highlight export”), in the **⏺ Recording** group. It is about capturing what you are already watching. Enable it in ✨ Features, start from the record/buffer controls in the sidebar dock, right-click menu, or MULTICAM VIEWER slot controls, and check your browser downloads folder for the saved file. **Default: OFF**. Caveats: It parses visible page text/dom, so missing or renamed labels mean no badge instead of a fake one.

### 🎛 Audio, chat & captions (4)

> ⏱ **Development time:** voice-over-music tuning is a special circle of evenings. Too little boost and she's buried under the playlist; too much and everyone sounds like a podcast recorded inside a tin.

#### 35. Audio mixer board

Per-slot volume sliders + solo/mute + master in MULTICAM VIEWER GUI. Turn it on/off in **✨ Features** (search “Audio mixer board”), in the **🎛 Audio, chat & captions** group. It affects sound, chat, or on-screen text while you watch. Enable it in ✨ Features, open a room or the MULTICAM VIEWER, and use the controls/badges it adds there; browser permissions (notifications/microphone) are only requested when the feature needs them. **Default: OFF**. Caveats: If a site does not expose the data or player hook it needs, it fails quietly instead of breaking your session. ⏱ *Nine volume sliders, one shared audio graph, and more evenings than the sliders deserve.*

#### 36. Speech captions

Browser speech recognition captions for focused slot. Mic/Chrome dependent, best effort. Turn it on/off in **✨ Features** (search “Speech captions”), in the **🎛 Audio, chat & captions** group. It affects sound, chat, or on-screen text while you watch. Enable it in ✨ Features, open a room or the MULTICAM VIEWER, and use the controls/badges it adds there; browser permissions (notifications/microphone) are only requested when the feature needs them. **Default: OFF** ⚠ obtrusive — opt-in only. Caveats: Best-effort: it reads what the page exposes, so a site redesign or a room that hides that data can make it quietly do nothing rather than break the page; flagged ⚠ obtrusive in the panel, so it stays off until you deliberately enable it.

#### 37. Chat overlay ticker

Translucent chat ticker over MULTICAM VIEWER slot. Needs room chat data; best effort. Turn it on/off in **✨ Features** (search “Chat overlay ticker”), in the **🎛 Audio, chat & captions** group. It affects sound, chat, or on-screen text while you watch. Enable it in ✨ Features, open a room or the MULTICAM VIEWER, and use the controls/badges it adds there; browser permissions (notifications/microphone) are only requested when the feature needs them. **Default: OFF** ⚠ obtrusive — opt-in only. Caveats: Best-effort: it reads what the page exposes, so a site redesign or a room that hides that data can make it quietly do nothing rather than break the page; flagged ⚠ obtrusive in the panel, so it stays off until you deliberately enable it.

#### 38. Token spend tracker

Best-effort parse of token balance/spend text on page. Turn it on/off in **✨ Features** (search “Token spend tracker”), in the **🎛 Audio, chat & captions** group. It affects sound, chat, or on-screen text while you watch. Enable it in ✨ Features, open a room or the MULTICAM VIEWER, and use the controls/badges it adds there; browser permissions (notifications/microphone) are only requested when the feature needs them. **Default: OFF**. Caveats: Best-effort: it reads what the page exposes, so a site redesign or a room that hides that data can make it quietly do nothing rather than break the page; it parses visible page text/dom, so missing or renamed labels mean no badge instead of a fake one.

### ⚙ Power user (7)

> ⏱ **Development time:** the "while we're in here" group. Each feature started as a sentence beginning "it would be trivial to also…" — a sentence that has cost more evenings than any other in software.

#### 39. Hotkey macros

Shift+1..3 run saved action sequences you define as text. Turn it on/off in **✨ Features** (search “Hotkey macros”), in the **⚙ Power user** group. It is a workflow/automation extra for heavy users. Enable it in ✨ Features and use the matching action button, hotkey, or panel it exposes; most data stays in local browser storage and nothing is sent anywhere unless the feature explicitly says so. **Default: OFF**. Caveats: It parses visible page text/dom, so missing or renamed labels mean no badge instead of a fake one.

#### 40. Export / import collections

Collections + settings as JSON file, share between machines. Turn it on/off in **✨ Features** (search “Export / import collections”), in the **⚙ Power user** group. It is a workflow/automation extra for heavy users. Enable it in ✨ Features and use the matching action button, hotkey, or panel it exposes; most data stays in local browser storage and nothing is sent anywhere unless the feature explicitly says so. **Default: ON** (safe, non-obtrusive). Caveats: If a site does not expose the data or player hook it needs, it fails quietly instead of breaking your session. ⏱ *An evening of JSON and a longer evening of making old exports still import after every rebuild.*

#### 41. Stats dashboard

Local watch time, adds, records, highlights. Nothing leaves browser. Turn it on/off in **✨ Features** (search “Stats dashboard”), in the **⚙ Power user** group. It is a workflow/automation extra for heavy users. Enable it in ✨ Features and use the matching action button, hotkey, or panel it exposes; most data stays in local browser storage and nothing is sent anywhere unless the feature explicitly says so. **Default: OFF**. Caveats: Capture depends on the browser allowing canvas/mediarecorder access to that stream; drm/webrtc-only streams on non-chaturbate sites may refuse and will say so; data is stored locally in your browser only.

#### 42. Phone remote control

Shows control codes; true LAN remote needs a local server, so this is a limited in-page remote panel. Turn it on/off in **✨ Features** (search “Phone remote control”), in the **⚙ Power user** group. It is a workflow/automation extra for heavy users. Enable it in ✨ Features and use the matching action button, hotkey, or panel it exposes; most data stays in local browser storage and nothing is sent anywhere unless the feature explicitly says so. **Default: OFF** ⚠ obtrusive — opt-in only. Caveats: Data is stored locally in your browser only; flagged ⚠ obtrusive in the panel, so it stays off until you deliberately enable it.

#### 43. OBS bridge

Copies MULTICAM VIEWER layout JSON + instructions for OBS browser source. MULTICAM VIEWER is a popup, not a hosted URL. Turn it on/off in **✨ Features** (search “OBS bridge”), in the **⚙ Power user** group. It is a workflow/automation extra for heavy users. Enable it in ✨ Features and use the matching action button, hotkey, or panel it exposes; most data stays in local browser storage and nothing is sent anywhere unless the feature explicitly says so. **Default: OFF**. Caveats: If a site does not expose the data or player hook it needs, it fails quietly instead of breaking your session.

#### 44. Multi-angle sync

Aligns duplicate slots playback offset to live edge together. Turn it on/off in **✨ Features** (search “Multi-angle sync”), in the **⚙ Power user** group. It is a workflow/automation extra for heavy users. Enable it in ✨ Features and use the matching action button, hotkey, or panel it exposes; most data stays in local browser storage and nothing is sent anywhere unless the feature explicitly says so. **Default: OFF**. Caveats: If a site does not expose the data or player hook it needs, it fails quietly instead of breaking your session.

#### 45. Browser notifications

Master switch for highlight/keyword/live alerts. Permission asked on enable. Turn it on/off in **✨ Features** (search “Browser notifications”), in the **⚙ Power user** group. It is a workflow/automation extra for heavy users. Enable it in ✨ Features and use the matching action button, hotkey, or panel it exposes; most data stays in local browser storage and nothing is sent anywhere unless the feature explicitly says so. **Default: OFF** ⚠ obtrusive — opt-in only. Caveats: Browser notifications need your permission and the master browser notifications toggle; no permission, no popups; flagged ⚠ obtrusive in the panel, so it stays off until you deliberately enable it.

### 🏆 Competitor catch-up (v7.3) (14)

> ⏱ **Development time:** a long stretch of reading every other script in the space, making a list, and then stubbornly implementing the list. Some of these took an evening; DVR rewind took the kind of evenings you don't get back.

#### 46. Per-performer notes

Your private note badge on thumbnails; edit via right-click. Stored locally only. Turn it on/off in **✨ Features** (search “Per-performer notes”), in the **🏆 Competitor catch-up (v7.3)** group. This is a catch-up feature other enhancer scripts charge attention for, rebuilt as a clean toggle. Enable it in ✨ Features, then use it from thumbnails, the right-click menu, the player, or the MULTICAM VIEWER slot controls depending on the feature. **Default: OFF**. Caveats: It parses visible page text/dom, so missing or renamed labels mean no badge instead of a fake one; data is stored locally in your browser only. ⏱ *Simple feature, long tail: notes had to survive site namespaces, renames, and our own storage migrations.*

#### 47. Blocklist / hide rooms

Hide rooms you never want to see; manage/unhide in Features actions. Turn it on/off in **✨ Features** (search “Blocklist / hide rooms”), in the **🏆 Competitor catch-up (v7.3)** group. This is a catch-up feature other enhancer scripts charge attention for, rebuilt as a clean toggle. Enable it in ✨ Features, then use it from thumbnails, the right-click menu, the player, or the MULTICAM VIEWER slot controls depending on the feature. **Default: OFF**. Caveats: If a site does not expose the data or player hook it needs, it fails quietly instead of breaking your session.

#### 48. Hover live preview

Hover a thumbnail ~0.6s for muted live preview. Uses bandwidth. Turn it on/off in **✨ Features** (search “Hover live preview”), in the **🏆 Competitor catch-up (v7.3)** group. This is a catch-up feature other enhancer scripts charge attention for, rebuilt as a clean toggle. Enable it in ✨ Features, then use it from thumbnails, the right-click menu, the player, or the MULTICAM VIEWER slot controls depending on the feature. **Default: OFF** ⚠ obtrusive — opt-in only. Caveats: It can use extra bandwidth/cpu, which is why it is a toggle and not forced on; flagged ⚠ obtrusive in the panel, so it stays off until you deliberately enable it. ⏱ *Hover previews are where good intentions go to buffer. Getting them fast without melting the grid took real tuning.*

#### 49. Snapshot button

Save current player frame as PNG; also per-slot 📷 in MULTICAM VIEWER. Turn it on/off in **✨ Features** (search “Snapshot button”), in the **🏆 Competitor catch-up (v7.3)** group. This is a catch-up feature other enhancer scripts charge attention for, rebuilt as a clean toggle. Enable it in ✨ Features, then use it from thumbnails, the right-click menu, the player, or the MULTICAM VIEWER slot controls depending on the feature. **Default: OFF**. Caveats: If a site does not expose the data or player hook it needs, it fails quietly instead of breaking your session.

#### 50. Playback speed control

Cycle 0.5x-2x on player / MULTICAM VIEWER slots. Live edge will drift at slow speeds. Turn it on/off in **✨ Features** (search “Playback speed control”), in the **🏆 Competitor catch-up (v7.3)** group. This is a catch-up feature other enhancer scripts charge attention for, rebuilt as a clean toggle. Enable it in ✨ Features, then use it from thumbnails, the right-click menu, the player, or the MULTICAM VIEWER slot controls depending on the feature. **Default: OFF**. Caveats: If a site does not expose the data or player hook it needs, it fails quietly instead of breaking your session.

#### 51. Chat translation

Best-effort auto-translate chat lines to English (free MyMemory API, rate-limited). Turn it on/off in **✨ Features** (search “Chat translation”), in the **🏆 Competitor catch-up (v7.3)** group. This is a catch-up feature other enhancer scripts charge attention for, rebuilt as a clean toggle. Enable it in ✨ Features, then use it from thumbnails, the right-click menu, the player, or the MULTICAM VIEWER slot controls depending on the feature. **Default: OFF** ⚠ obtrusive — opt-in only. Caveats: Best-effort: it reads what the page exposes, so a site redesign or a room that hides that data can make it quietly do nothing rather than break the page; flagged ⚠ obtrusive in the panel, so it stays off until you deliberately enable it.

#### 52. DVR rewind (buffer)

Seekable replay of your rolling buffer. Only what you buffered, not server DVR. Turn it on/off in **✨ Features** (search “DVR rewind”), in the **🏆 Competitor catch-up (v7.3)** group. This is a catch-up feature other enhancer scripts charge attention for, rebuilt as a clean toggle. Enable it in ✨ Features, then use it from thumbnails, the right-click menu, the player, or the MULTICAM VIEWER slot controls depending on the feature. **Default: OFF** ⚠ obtrusive — opt-in only. Caveats: Capture depends on the browser allowing canvas/mediarecorder access to that stream; drm/webrtc-only streams on non-chaturbate sites may refuse and will say so; flagged ⚠ obtrusive in the panel, so it stays off until you deliberately enable it. ⏱ *Rolling-buffer rewind was one of the longest single builds here — live streams do not enjoy being rewound, and they let you know.*

#### 53. Segmented auto-save recording

Auto-save + restart recording every N minutes (Settings). Crash-safe chunks. Turn it on/off in **✨ Features** (search “Segmented auto-save recording”), in the **🏆 Competitor catch-up (v7.3)** group. This is a catch-up feature other enhancer scripts charge attention for, rebuilt as a clean toggle. Enable it in ✨ Features, then use it from thumbnails, the right-click menu, the player, or the MULTICAM VIEWER slot controls depending on the feature. **Default: OFF** ⚠ obtrusive — opt-in only. Caveats: Capture depends on the browser allowing canvas/mediarecorder access to that stream; drm/webrtc-only streams on non-chaturbate sites may refuse and will say so; flagged ⚠ obtrusive in the panel, so it stays off until you deliberately enable it. ⏱ *Born from losing one long recording to one dead tab. Never again took several evenings to arrange.*

#### 54. Card size + sort by viewers

Slider for thumbnail card size; sort front page by viewer count. Turn it on/off in **✨ Features** (search “Card size + sort by viewers”), in the **🏆 Competitor catch-up (v7.3)** group. This is a catch-up feature other enhancer scripts charge attention for, rebuilt as a clean toggle. Enable it in ✨ Features, then use it from thumbnails, the right-click menu, the player, or the MULTICAM VIEWER slot controls depending on the feature. **Default: OFF**. Caveats: If a site does not expose the data or player hook it needs, it fails quietly instead of breaking your session.

#### 55. Age / location / price badges

Best-effort badges parsed from card text when the site shows it. Turn it on/off in **✨ Features** (search “Age / location / price badges”), in the **🏆 Competitor catch-up (v7.3)** group. This is a catch-up feature other enhancer scripts charge attention for, rebuilt as a clean toggle. Enable it in ✨ Features, then use it from thumbnails, the right-click menu, the player, or the MULTICAM VIEWER slot controls depending on the feature. **Default: OFF**. Caveats: Best-effort: it reads what the page exposes, so a site redesign or a room that hides that data can make it quietly do nothing rather than break the page; it parses visible page text/dom, so missing or renamed labels mean no badge instead of a fake one.

#### 56. Full-page video

Player fills the whole page (Esc exits). Bigger than theater, not fullscreen. Turn it on/off in **✨ Features** (search “Full-page video”), in the **🏆 Competitor catch-up (v7.3)** group. This is a catch-up feature other enhancer scripts charge attention for, rebuilt as a clean toggle. Enable it in ✨ Features, then use it from thumbnails, the right-click menu, the player, or the MULTICAM VIEWER slot controls depending on the feature. **Default: OFF** ⚠ obtrusive — opt-in only. Caveats: Flagged ⚠ obtrusive in the panel, so it stays off until you deliberately enable it.

#### 57. Bio peek

Read a performer bio panel without entering the room/chat. Turn it on/off in **✨ Features** (search “Bio peek”), in the **🏆 Competitor catch-up (v7.3)** group. This is a catch-up feature other enhancer scripts charge attention for, rebuilt as a clean toggle. Enable it in ✨ Features, then use it from thumbnails, the right-click menu, the player, or the MULTICAM VIEWER slot controls depending on the feature. **Default: OFF**. Caveats: If a site does not expose the data or player hook it needs, it fails quietly instead of breaking your session.

#### 58. Other-site search links

Search same handle on Stripchat / Camsoda / BongaCams. Links only. Turn it on/off in **✨ Features** (search “Other-site search links”), in the **🏆 Competitor catch-up (v7.3)** group. This is a catch-up feature other enhancer scripts charge attention for, rebuilt as a clean toggle. Enable it in ✨ Features, then use it from thumbnails, the right-click menu, the player, or the MULTICAM VIEWER slot controls depending on the feature. **Default: OFF**. Caveats: Links/searches only — a matching handle elsewhere is not proof it is the same person.

#### 59. CDN / host badge

Shows which CDN edge host is serving the current stream. Turn it on/off in **✨ Features** (search “CDN / host badge”), in the **🏆 Competitor catch-up (v7.3)** group. This is a catch-up feature other enhancer scripts charge attention for, rebuilt as a clean toggle. Enable it in ✨ Features, then use it from thumbnails, the right-click menu, the player, or the MULTICAM VIEWER slot controls depending on the feature. **Default: OFF**. Caveats: If a site does not expose the data or player hook it needs, it fails quietly instead of breaking your session.

### 🎨 GUI & theme (v8) (17)

> ⏱ **Development time:** Pretty Mode and the sidebar dock were rewritten more times than the theme has colours. Moving tools into the tags rail without covering a single stream sounds obvious in hindsight, which is how you know it took a while.

#### 60. Density: compact / comfortable

Toggle in Features actions. Compact fits more rooms; comfortable adds breathing room. Turn it on/off in **✨ Features** (search “Density: compact / comfortable”), in the **🎨 GUI & theme (v8)** group. It restyles the site around the streams instead of covering them. Enable it in ✨ Features (some have a matching control in the Features action row), refresh if the page layout does not repaint immediately, and toggle it off to instantly restore the stock look. **Default: OFF**. Caveats: If a site does not expose the data or player hook it needs, it fails quietly instead of breaking your session.

#### 61. Theater room layout

Player max-width, chat as collapsible sidebar feel. Turn it on/off in **✨ Features** (search “Theater room layout”), in the **🎨 GUI & theme (v8)** group. It restyles the site around the streams instead of covering them. Enable it in ✨ Features (some have a matching control in the Features action row), refresh if the page layout does not repaint immediately, and toggle it off to instantly restore the stock look. **Default: OFF** ⚠ obtrusive — opt-in only. Caveats: Flagged ⚠ obtrusive in the panel, so it stays off until you deliberately enable it.

#### 62. Sticky mini-player

Scroll room page: player shrinks to corner and follows. Turn it on/off in **✨ Features** (search “Sticky mini-player”), in the **🎨 GUI & theme (v8)** group. It restyles the site around the streams instead of covering them. Enable it in ✨ Features (some have a matching control in the Features action row), refresh if the page layout does not repaint immediately, and toggle it off to instantly restore the stock look. **Default: OFF** ⚠ obtrusive — opt-in only. Caveats: It can use extra bandwidth/cpu, which is why it is a toggle and not forced on; flagged ⚠ obtrusive in the panel, so it stays off until you deliberately enable it.

#### 63. Hide sidebar / full-width

Reclaim horizontal space for the room grid. Turn it on/off in **✨ Features** (search “Hide sidebar / full-width”), in the **🎨 GUI & theme (v8)** group. It restyles the site around the streams instead of covering them. Enable it in ✨ Features (some have a matching control in the Features action row), refresh if the page layout does not repaint immediately, and toggle it off to instantly restore the stock look. **Default: OFF** ⚠ obtrusive — opt-in only. Caveats: Flagged ⚠ obtrusive in the panel, so it stays off until you deliberately enable it.

#### 64. Font-size slider

UI/chat scale via Features actions (80-140%). Turn it on/off in **✨ Features** (search “Font-size slider”), in the **🎨 GUI & theme (v8)** group. It restyles the site around the streams instead of covering them. Enable it in ✨ Features (some have a matching control in the Features action row), refresh if the page layout does not repaint immediately, and toggle it off to instantly restore the stock look. **Default: OFF**. Caveats: If a site does not expose the data or player hook it needs, it fails quietly instead of breaking your session.

#### 65. Accent color picker

Orange / pink / teal / purple accent via Features actions. Turn it on/off in **✨ Features** (search “Accent color picker”), in the **🎨 GUI & theme (v8)** group. It restyles the site around the streams instead of covering them. Enable it in ✨ Features (some have a matching control in the Features action row), refresh if the page layout does not repaint immediately, and toggle it off to instantly restore the stock look. **Default: OFF**. Caveats: If a site does not expose the data or player hook it needs, it fails quietly instead of breaking your session.

#### 66. Card info overlay pills

Viewer/HD/tag pills overlaid on thumbnails. Turn it on/off in **✨ Features** (search “Card info overlay pills”), in the **🎨 GUI & theme (v8)** group. It restyles the site around the streams instead of covering them. Enable it in ✨ Features (some have a matching control in the Features action row), refresh if the page layout does not repaint immediately, and toggle it off to instantly restore the stock look. **Default: OFF**. Caveats: If a site does not expose the data or player hook it needs, it fails quietly instead of breaking your session.

#### 67. Skeleton loading shimmer

Shimmer placeholders while thumbnails load. Turn it on/off in **✨ Features** (search “Skeleton loading shimmer”), in the **🎨 GUI & theme (v8)** group. It restyles the site around the streams instead of covering them. Enable it in ✨ Features (some have a matching control in the Features action row), refresh if the page layout does not repaint immediately, and toggle it off to instantly restore the stock look. **Default: OFF**. Caveats: If a site does not expose the data or player hook it needs, it fails quietly instead of breaking your session.

#### 68. Keyboard focus ring

Visible focus outline for keyboard navigation. Turn it on/off in **✨ Features** (search “Keyboard focus ring”), in the **🎨 GUI & theme (v8)** group. It restyles the site around the streams instead of covering them. Enable it in ✨ Features (some have a matching control in the Features action row), refresh if the page layout does not repaint immediately, and toggle it off to instantly restore the stock look. **Default: OFF**. Caveats: If a site does not expose the data or player hook it needs, it fails quietly instead of breaking your session.

#### 69. Chat username colors + tip glow

Colored usernames; big tips glow gold. Turn it on/off in **✨ Features** (search “Chat username colors + tip glow”), in the **🎨 GUI & theme (v8)** group. It restyles the site around the streams instead of covering them. Enable it in ✨ Features (some have a matching control in the Features action row), refresh if the page layout does not repaint immediately, and toggle it off to instantly restore the stock look. **Default: OFF**. Caveats: If a site does not expose the data or player hook it needs, it fails quietly instead of breaking your session.

#### 70. Reduced clutter mode

Hide counts/tags/social noise; video + chat only. Turn it on/off in **✨ Features** (search “Reduced clutter mode”), in the **🎨 GUI & theme (v8)** group. It restyles the site around the streams instead of covering them. Enable it in ✨ Features (some have a matching control in the Features action row), refresh if the page layout does not repaint immediately, and toggle it off to instantly restore the stock look. **Default: OFF** ⚠ obtrusive — opt-in only. Caveats: Flagged ⚠ obtrusive in the panel, so it stays off until you deliberately enable it.

#### 71. Cursor states

Grab/zoom/record cursor feedback. Turn it on/off in **✨ Features** (search “Cursor states”), in the **🎨 GUI & theme (v8)** group. It restyles the site around the streams instead of covering them. Enable it in ✨ Features (some have a matching control in the Features action row), refresh if the page layout does not repaint immediately, and toggle it off to instantly restore the stock look. **Default: OFF**. Caveats: Capture depends on the browser allowing canvas/mediarecorder access to that stream; drm/webrtc-only streams on non-chaturbate sites may refuse and will say so.

#### 72. UI sound pack

Soft clicks/pings. Volume in Features actions. Turn it on/off in **✨ Features** (search “UI sound pack”), in the **🎨 GUI & theme (v8)** group. It restyles the site around the streams instead of covering them. Enable it in ✨ Features (some have a matching control in the Features action row), refresh if the page layout does not repaint immediately, and toggle it off to instantly restore the stock look. **Default: OFF** ⚠ obtrusive — opt-in only. Caveats: Browser notifications need your permission and the master browser notifications toggle; no permission, no popups; flagged ⚠ obtrusive in the panel, so it stays off until you deliberately enable it.

#### 73. Animated transitions

Panels/slots slide and fade instead of popping. Turn it on/off in **✨ Features** (search “Animated transitions”), in the **🎨 GUI & theme (v8)** group. It restyles the site around the streams instead of covering them. Enable it in ✨ Features (some have a matching control in the Features action row), refresh if the page layout does not repaint immediately, and toggle it off to instantly restore the stock look. **Default: OFF**. Caveats: Browser notifications need your permission and the master browser notifications toggle; no permission, no popups.

#### 74. Sidebar tools (replace tags section)

Tools live in the right tags-sidebar void instead of overlaying thumbnails/player. Off restores the site tags section + floating bar. Turn it on/off in **✨ Features** (search “Sidebar tools”), in the **🎨 GUI & theme (v8)** group. It restyles the site around the streams instead of covering them. Enable it in ✨ Features (some have a matching control in the Features action row), refresh if the page layout does not repaint immediately, and toggle it off to instantly restore the stock look. **Default: ON** (safe, non-obtrusive). Caveats: If a site does not expose the data or player hook it needs, it fails quietly instead of breaking your session. ⏱ *Rebuilt more than once: the tags rail fought back, the dock had to live in page flow, and nothing was allowed to cover a stream. Ever.*

#### 75. Personalized tags (For you)

Tags from your Discover/suggested accounts highlighted first in the tags dropdown. Dynamic per user, cached 6h, best-effort scrape. Turn it on/off in **✨ Features** (search “Personalized tags”), in the **🎨 GUI & theme (v8)** group. It restyles the site around the streams instead of covering them. Enable it in ✨ Features (some have a matching control in the Features action row), refresh if the page layout does not repaint immediately, and toggle it off to instantly restore the stock look. **Default: ON** (safe, non-obtrusive). Caveats: Best-effort: it reads what the page exposes, so a site redesign or a room that hides that data can make it quietly do nothing rather than break the page; it parses visible page text/dom, so missing or renamed labels mean no badge instead of a fake one. ⏱ *Scraping your Discover categories and suggested accounts into a tidy dropdown took evenings of cache-wrangling so it stays fast.*

#### 76. Onboarding tour

First-run 4-step tour, on by default once. Replay in Features actions. Turn it on/off in **✨ Features** (search “Onboarding tour”), in the **🎨 GUI & theme (v8)** group. It restyles the site around the streams instead of covering them. Enable it in ✨ Features (some have a matching control in the Features action row), refresh if the page layout does not repaint immediately, and toggle it off to instantly restore the stock look. **Default: ON** (safe, non-obtrusive). Caveats: If a site does not expose the data or player hook it needs, it fails quietly instead of breaking your session. ⏱ *Four steps, dimmed background, spotlight rings — and more evenings than four steps should need, because a tour that nags is worse than no tour.*

### 🧭 Navigation & discovery (v8) (10)

> ⏱ **Development time:** infinite scroll is one evening to write and several more to stop it eating the page, the filters, and eventually your place in the grid. The command palette was the reward we gave ourselves afterwards.

#### 77. Infinite scroll

Front page loads next pages as you scroll. No pagination clicks. Turn it on/off in **✨ Features** (search “Infinite scroll”), in the **🧭 Navigation & discovery (v8)** group. It speeds up moving around the front page and between rooms. Enable it in ✨ Features, then use it on the homepage/grid or with the listed keyboard shortcut; shortcuts ignore typing in chat/search boxes. **Default: OFF** ⚠ obtrusive — opt-in only. Caveats: It can use extra bandwidth/cpu, which is why it is a toggle and not forced on; flagged ⚠ obtrusive in the panel, so it stays off until you deliberately enable it. ⏱ *One evening to add, several to civilise: deduping cards, keeping filters honest, and not losing your scroll position.*

#### 78. Sticky filter presets

Filter bar pinned top; presets saved locally. Turn it on/off in **✨ Features** (search “Sticky filter presets”), in the **🧭 Navigation & discovery (v8)** group. It speeds up moving around the front page and between rooms. Enable it in ✨ Features, then use it on the homepage/grid or with the listed keyboard shortcut; shortcuts ignore typing in chat/search boxes. **Default: OFF**. Caveats: Data is stored locally in your browser only.

#### 79. Sort rooms client-side

Sort visible cards: viewers / name / seen. Features actions. Turn it on/off in **✨ Features** (search “Sort rooms client-side”), in the **🧭 Navigation & discovery (v8)** group. It speeds up moving around the front page and between rooms. Enable it in ✨ Features, then use it on the homepage/grid or with the listed keyboard shortcut; shortcuts ignore typing in chat/search boxes. **Default: OFF**. Caveats: If a site does not expose the data or player hook it needs, it fails quietly instead of breaking your session.

#### 80. Seen-room dimming

Rooms visited this session dimmed; fresh rooms pop. Turn it on/off in **✨ Features** (search “Seen-room dimming”), in the **🧭 Navigation & discovery (v8)** group. It speeds up moving around the front page and between rooms. Enable it in ✨ Features, then use it on the homepage/grid or with the listed keyboard shortcut; shortcuts ignore typing in chat/search boxes. **Default: OFF**. Caveats: If a site does not expose the data or player hook it needs, it fails quietly instead of breaking your session.

#### 81. Watchlist live row

Favorites live now pinned atop front page. Turn it on/off in **✨ Features** (search “Watchlist live row”), in the **🧭 Navigation & discovery (v8)** group. It speeds up moving around the front page and between rooms. Enable it in ✨ Features, then use it on the homepage/grid or with the listed keyboard shortcut; shortcuts ignore typing in chat/search boxes. **Default: OFF**. Caveats: If a site does not expose the data or player hook it needs, it fails quietly instead of breaking your session.

#### 82. Recently-offline favorites

Favorites seen live recently but not now, with notify hint. Turn it on/off in **✨ Features** (search “Recently-offline favorites”), in the **🧭 Navigation & discovery (v8)** group. It speeds up moving around the front page and between rooms. Enable it in ✨ Features, then use it on the homepage/grid or with the listed keyboard shortcut; shortcuts ignore typing in chat/search boxes. **Default: OFF**. Caveats: If a site does not expose the data or player hook it needs, it fails quietly instead of breaking your session.

#### 83. Command palette (Ctrl+K)

Type performer/feature/action and jump. Turn it on/off in **✨ Features** (search “Command palette”), in the **🧭 Navigation & discovery (v8)** group. It speeds up moving around the front page and between rooms. Enable it in ✨ Features, then use it on the homepage/grid or with the listed keyboard shortcut; shortcuts ignore typing in chat/search boxes. **Default: OFF**. Caveats: If a site does not expose the data or player hook it needs, it fails quietly instead of breaking your session. ⏱ *A power-user evening that turned into a weekend once every action wanted to be searchable.*

#### 84. Global hotkeys

M mute, F fullscreen, arrows next/prev room, / search. Ignores typing. Turn it on/off in **✨ Features** (search “Global hotkeys”), in the **🧭 Navigation & discovery (v8)** group. It speeds up moving around the front page and between rooms. Enable it in ✨ Features, then use it on the homepage/grid or with the listed keyboard shortcut; shortcuts ignore typing in chat/search boxes. **Default: OFF** ⚠ obtrusive — opt-in only. Caveats: Browser notifications need your permission and the master browser notifications toggle; no permission, no popups; links/searches only — a matching handle elsewhere is not proof it is the same person; flagged ⚠ obtrusive in the panel, so it stays off until you deliberately enable it.

#### 85. Next-room surf

Arrow keys hop live rooms, next preloaded. Turn it on/off in **✨ Features** (search “Next-room surf”), in the **🧭 Navigation & discovery (v8)** group. It speeds up moving around the front page and between rooms. Enable it in ✨ Features, then use it on the homepage/grid or with the listed keyboard shortcut; shortcuts ignore typing in chat/search boxes. **Default: OFF** ⚠ obtrusive — opt-in only. Caveats: It can use extra bandwidth/cpu, which is why it is a toggle and not forced on; flagged ⚠ obtrusive in the panel, so it stays off until you deliberately enable it. ⏱ *Preloading the next room without preloading nine rooms' worth of bandwidth took some restraint and some evenings.*

#### 86. Update checker

Checks GreasyFork version (set URL constant) and toasts if newer. Turn it on/off in **✨ Features** (search “Update checker”), in the **🧭 Navigation & discovery (v8)** group. It speeds up moving around the front page and between rooms. Enable it in ✨ Features, then use it on the homepage/grid or with the listed keyboard shortcut; shortcuts ignore typing in chat/search boxes. **Default: OFF**. Caveats: If a site does not expose the data or player hook it needs, it fails quietly instead of breaking your session.

### 💬 Room page (v8) (6)

> ⏱ **Development time:** evenings of reading other people's chat so the spam shield could learn what spam looks like. A sacrifice we're prepared to describe as noble and never repeat.

#### 87. Chat spam shield

Collapse repeated messages and caps walls. Turn it on/off in **✨ Features** (search “Chat spam shield”), in the **💬 Room page (v8)** group. It cleans up or annotates the individual room page. Enable it in ✨ Features, open any room, and look around the player, chat, and bio area for the badge, table, or cleaned-up layout it adds. **Default: OFF**. Caveats: If a site does not expose the data or player hook it needs, it fails quietly instead of breaking your session. ⏱ *Trained on evenings of chat nobody should have to read twice.*

#### 88. Tip-menu parser

Room tip menu as clean table overlay. Turn it on/off in **✨ Features** (search “Tip-menu parser”), in the **💬 Room page (v8)** group. It cleans up or annotates the individual room page. Enable it in ✨ Features, open any room, and look around the player, chat, and bio area for the badge, table, or cleaned-up layout it adds. **Default: OFF**. Caveats: If a site does not expose the data or player hook it needs, it fails quietly instead of breaking your session.

#### 89. Goal progress ring

Circular goal progress badge on player. Best-effort parse. Turn it on/off in **✨ Features** (search “Goal progress ring”), in the **💬 Room page (v8)** group. It cleans up or annotates the individual room page. Enable it in ✨ Features, open any room, and look around the player, chat, and bio area for the badge, table, or cleaned-up layout it adds. **Default: OFF**. Caveats: Best-effort: it reads what the page exposes, so a site redesign or a room that hides that data can make it quietly do nothing rather than break the page; it parses visible page text/dom, so missing or renamed labels mean no badge instead of a fake one.

#### 90. Bio cleanup

Social links as icon buttons; long bio collapsed. Turn it on/off in **✨ Features** (search “Bio cleanup”), in the **💬 Room page (v8)** group. It cleans up or annotates the individual room page. Enable it in ✨ Features, open any room, and look around the player, chat, and bio area for the badge, table, or cleaned-up layout it adds. **Default: OFF**. Caveats: Links/searches only — a matching handle elsewhere is not proof it is the same person.

#### 91. Private price badge

Private/spy rates badge when site exposes them. Turn it on/off in **✨ Features** (search “Private price badge”), in the **💬 Room page (v8)** group. It cleans up or annotates the individual room page. Enable it in ✨ Features, open any room, and look around the player, chat, and bio area for the badge, table, or cleaned-up layout it adds. **Default: OFF**. Caveats: It parses visible page text/dom, so missing or renamed labels mean no badge instead of a fake one.

#### 92. Room health traffic light

Bitrate/fps/latency dot on player. Turn it on/off in **✨ Features** (search “Room health traffic light”), in the **💬 Room page (v8)** group. It cleans up or annotates the individual room page. Enable it in ✨ Features, open any room, and look around the player, chat, and bio area for the badge, table, or cleaned-up layout it adds. **Default: OFF**. Caveats: If a site does not expose the data or player hook it needs, it fails quietly instead of breaking your session.

### ⏱ Session & MULTICAM VIEWER extras (v8) (4)

> ⏱ **Development time:** the finishing-touches group, which in practice means the features added after we'd already told ourselves it was finished. Twice.

#### 93. Session timer + break reminder

Gentle nudge after set hours. Features actions set interval. Turn it on/off in **✨ Features** (search “Session timer + break reminder”), in the **⏱ Session & MULTICAM VIEWER extras (v8)** group. It tracks or arranges your viewing session and the MULTICAM VIEWER window itself. Enable it in ✨ Features and use the matching Features action-row control or the MULTICAM VIEWER popup; estimates and window placement can vary by browser. **Default: OFF** ⚠ obtrusive — opt-in only. Caveats: Flagged ⚠ obtrusive in the panel, so it stays off until you deliberately enable it. ⏱ *Five minutes to build, added after a session that made the case for it all by itself.*

#### 94. Bandwidth meter

Session data estimate in bar (resource timing). Turn it on/off in **✨ Features** (search “Bandwidth meter”), in the **⏱ Session & MULTICAM VIEWER extras (v8)** group. It tracks or arranges your viewing session and the MULTICAM VIEWER window itself. Enable it in ✨ Features and use the matching Features action-row control or the MULTICAM VIEWER popup; estimates and window placement can vary by browser. **Default: OFF**. Caveats: If a site does not expose the data or player hook it needs, it fails quietly instead of breaking your session.

#### 95. MULTICAM VIEWER snap presets

Snap MULTICAM VIEWER popup left/right/ultrawide strip. Features actions. Turn it on/off in **✨ Features** (search “MULTICAM VIEWER snap presets”), in the **⏱ Session & MULTICAM VIEWER extras (v8)** group. It tracks or arranges your viewing session and the MULTICAM VIEWER window itself. Enable it in ✨ Features and use the matching Features action-row control or the MULTICAM VIEWER popup; estimates and window placement can vary by browser. **Default: OFF**. Caveats: If a site does not expose the data or player hook it needs, it fails quietly instead of breaking your session. ⏱ *Window snapping across monitors is the kind of feature that works perfectly on the developer's desk and nowhere else — evenings were spent.*

#### 96. MULTICAM VIEWER empty-state starter

Helpful starter panel instead of black void when MULTICAM VIEWER empty. Turn it on/off in **✨ Features** (search “MULTICAM VIEWER empty-state starter”), in the **⏱ Session & MULTICAM VIEWER extras (v8)** group. It tracks or arranges your viewing session and the MULTICAM VIEWER window itself. Enable it in ✨ Features and use the matching Features action-row control or the MULTICAM VIEWER popup; estimates and window placement can vary by browser. **Default: OFF**. Caveats: If a site does not expose the data or player hook it needs, it fails quietly instead of breaking your session.

## Install it. See what you stop opening.

You scrolled past **96 features**, 10 sites, a self-healing MULTICAM VIEWER, 💦 highlight notifications, recording, DVR, collections, discovery, chat tools, Pretty Mode, and a sidebar dock — in one free install, as a userscript or an extension, with everything obtrusive OFF until you say otherwise.

**30 seconds:** Tampermonkey → install → Chaturbate → right-click thumbnail → **Add to MULTICAM VIEWER**. Or unzip the extension and Load unpacked.

If you already run two or three scripts to cover pieces of this list, you know exactly which ones this replaces. If you run none, this is a pleasant way to find out what you were missing.

**⬇ Install ManyCam Mayhem — free** · by **STROKENET** · 18+ only

## Support development

Free script, no paid tier.

Performers are not pixels. They are people doing creative, physical, emotional labor in real time, inside a system that profits from fetishized exploitation and takes its cut first. I take a smaller cut for building tools around their work, and I know it.

No account yet and making one anyway? This link costs you nothing extra and pays me a commission. Already have one? Ignore it. Tip performers directly, respect their rules and their no.

[Create a free account](https://chaturbate.com/in/?tour=LQps&campaign=hXDFK&track=manycam-mayhem&room=unfortunatelydayruiner)

18+ only. Not affiliated with any camsite. Bug or feature idea? Leave feedback.

## Privacy & safety

Settings, queue, collections, notes, blocklist, and stats are stored locally in your browser. Nothing auto-tips, messages anyone, or uploads your viewing data. Chat translation (opt-in) sends chat lines to the free MyMemory API; the update checker (opt-in) fetches a version number. Everything else is local page reading.

## License

MIT. 18+ only. Not affiliated with Chaturbate or any other camsite.

**Also searched as:** "Chaturbate multicam viewer" OR "Chaturbate multi-cam grid" AND (userscript OR Tampermonkey OR "Chrome extension" OR "Firefox extension"), "Chaturbate enhancer" OR "Chaturbate enhanced" OR "Chaturbate enhancer plus" OR "Chaturbate reloaded" OR "Chaturbate ultimate" alternative, cam site enhancer AND multicam viewer AND recorder, "highlight notifications" OR "highlight alerts" OR "it's going down" alerts, "stream recorder" OR "cam recorder" OR "record Chaturbate" AND "DVR rewind" OR timeshift OR "rewind live stream", "dark mode" OR "pretty mode" AND "ad cleanup" OR "ad remover" OR "clean interface", "video zoom" OR "zoom lens" AND "voice boost" OR "audio boost" OR "music lowering", collections OR "saved layouts" OR "session restore" AND "watchdog auto-revive" OR "auto reconnect" OR "stream watchdog", "hover preview" OR "live thumbnail preview" AND "force highest resolution" OR "force HD", for Chaturbate AND Stripchat OR BongaCams OR CamSoda OR MyFreeCams OR LiveJasmin OR xHamsterLive OR Streamate OR Flirt4Free OR ImLive — a multicam viewer for top camsites and adult content site power user tools with toggleable features.