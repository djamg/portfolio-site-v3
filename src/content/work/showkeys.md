---
title: ShowKeys
headline: "The GO key that says what it's about to do"
summary: A keyboard for running shows in QLab. Each key has a small screen, so GO tells you what it is about to do. PANIC only works if you hold it.
vertical: production
order: 2
date: November 2026
status: Working
built: [LilyGO T-Keyboard S3 Pro, Arduino, Python, OSC, QLab]
visual: keys
posts:
  - { text: "Hardware interface for running shows with @QLabApp @lilygo9 for @jagritiyatra built by me :)", day: 25 November 2026, id: "2125574947259191615" }
---

In a live show the operator presses GO and the next cue fires. On a normal keyboard that key looks the same whatever is coming. Here the key shows the next cue's number, its name and a thumbnail or waveform.

- GO fires the next cue the moment you press it.
- PAUSE pauses or resumes everything and shows the time left.
- FADE fades out everything except the most recent cue, and names the one it keeps.
- PANIC does nothing on a tap. Hold it for 0.6 seconds and everything stops.
- The knob moves through the cue list. Hold it in to lock the keys.

In the last ten seconds of a cue, all 14 lights blink red.

It talks to a small Python program on the show Mac over USB. There's no WiFi involved. If that link drops, the keys say so in red and the board turns into an ordinary USB keyboard, so GO and PANIC still work.
