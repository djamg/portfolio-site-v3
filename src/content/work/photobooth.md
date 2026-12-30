---
title: Photobooth
headline: "A photobooth that prints stickers, for rent"
summary: Press the button, pose, get a 62 mm sticker. You can rent it.
vertical: hardware
order: 2
date: May 2026
pin: 4
status: Working. You can rent it.
built: [Raspberry Pi, Node.js, Brother label printer, Razorpay UPI, Relay lighting]
cover: ../../assets/photobooth.jpg
coverAlt: A grey and white photobooth with a screen and a large red button, standing on a small table
coverCaption: The booth.
posts:
  - { text: "So happy to see my Retro Photobooth being used by 4000+ people at @atherenergy Community Day", day: 31 August 2026, id: "2094450282113741224" }
---

You scan a QR code, pay ₹10 with any UPI app, press the button and pose. There are three seconds to think of something. Then it prints a sticker. Hosts can also make it free. There's no app and no sign-up.

A Raspberry Pi runs the camera, screen, lights, payments and printer. The server is one Node.js program with no framework, and it has an admin page for whoever is running the event. The printer is a Brother label printer, so it needs no ink.

Nobody has to stand next to it. The ₹10 covers paper and upkeep.

To rent it, message me on [Instagram](https://instagram.com/amg.init).
