---
title: TIM3
headline: "A clock that counts down to whatever's next"
summary: A desk timer that follows my Google Calendar. When someone invites me to a meeting, it starts counting down.
vertical: experiments
order: 4
date: June 2021
built: [ESP8266, LED matrix, Google Apps Script, Firebase, Flask, 3D printing]
link:
  label: See the code on GitHub
  href: https://github.com/djamg/TIM3
cover: ../../assets/tim3.jpg
coverAlt: A small white desk clock with red LED digits reading 0:43, wired to a circuit board
coverCaption: TIM3 on my desk.
gallery:
  - src: ../../assets/tim3-web.jpg
    alt: A black web page asking for a task title and a scheduled time, with a red Schedule Now button
    caption: The web page for adding a countdown.
posts:
  - { text: "TIM3 - An IoT Timer which syncs with Google Calendar and a custom Web App to countdown to your \"Next Big Thing!\" :D", day: 5 June 2021, id: "1401052139577696258" }
---

When someone invites me to a meeting or tags me on an event, the clock picks it up from Google Calendar and counts down to the start.

There's also a web page where you can type a task and a time, and the clock counts down to that instead. The case is 3D printed.
