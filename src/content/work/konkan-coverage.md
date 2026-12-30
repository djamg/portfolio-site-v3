---
title: Konkan Railway coverage map
headline: "53 minutes without signal on the Konkan Railway"
summary: I logged Airtel 4G on the train from Madgaon towards Mumbai. 33 dead zones, and the longest was 53 minutes.
vertical: experiments
order: 1
date: 16 October 2026
status: Live
built: [JavaScript, Leaflet, SVG]
link:
  label: Open the full map
  href: https://djamg.github.io/konkan-coverage-dashboard/
visual: route
madeFor: blocktrain-2
---

This was part of [BlockTrain 2.0](/work/blocktrain-2/). I wanted to know where people would lose signal, so I rode the same train two weeks before.

I took train 22120 and recorded the signal the whole way: 537 km, about 14 hours, 9,746 measurements.

The internet worked for about two-thirds of the trip. In the longest dead zone there was no service at all for 25 km.

On the map you can colour the route by internet, signal strength or train speed, and see every stop and dead zone. The tunnels are a guess. If GPS vanished for 15 seconds or more while the train kept moving, I counted it as one.

This is one train on one day with one network.
