---
title: NetPal
headline: "It chimes when someone complains about the WiFi"
summary: A pocket WiFi tester for the network team.
vertical: production
order: 1
date: November 2026
partOf: devcon
status: Built for Devcon
built: [ESP32-S3, Arduino, Google Apps Script, Python]
---

It has a quick connection test, a radio scan, floor plans you can zoom, the talk schedule so you can see which rooms are about to fill up, and a list of open complaints that the team shares through a Google Sheet. When someone adds a complaint to the sheet, every NetPal on the staff network chimes and shows it.

The radio only does 2.4 GHz and the conference networks were on 5 GHz, so NetPal can't join them. It can still catch a 5 GHz network leaking onto 2.4, which is a common mistake. A dual-band board would fix the rest.

It runs on the same board as [Cheeko Gotchi](/work/cheeko-gotchi/).
