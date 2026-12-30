---
title: Slipstream
headline: "A bike dashboard on e-paper"
summary: The screen and the switch are real. The ride is a 100-second script until I add sensors.
listTitle: Bike dashboard on e-paper
vertical: experiments
order: 2
status: Prototype with simulated sensors
built: [ESP32-S3, 3.97-inch e-paper, Arduino]
---

Five pages: ride, navigate, effort, trip and bike. A rotary switch moves between them, and alerts can interrupt any page. For now the script makes up the speed, heart rate, navigation and rear radar.

E-paper flickers when it redraws, and I couldn't tell whether my code or the panel was to blame. So I wrote two tiny test programs. One draws a single frame and never touches the screen again. The other refreshes once every ten seconds.
