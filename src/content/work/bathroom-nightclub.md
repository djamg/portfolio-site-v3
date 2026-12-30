---
title: Bathroom Nightclub
headline: "Press the button and the bathroom turns into a nightclub"
summary: Press the button in a bar's bathroom in Indiranagar and the lights drop and a song plays. Videos of it have passed 5 million views on Instagram.
vertical: hardware
order: 1
date: April 2026
pin: 3
status: v1 is at the bar. v2 is on my bench.
built: [ESP32, DFPlayer Mini, KiCad, PlatformIO, 3D printing]
press:
  - { label: Outlook Traveller, href: "https://oteats.outlooktraveller.com/features/guides/in-2026-the-parties-and-the-pictures-are-headed-to-the-restroom" }
  - { label: The Good City, href: "https://thegoodcity.in/living/whats-in-a-name/" }
cover: ../../assets/disco-room.jpg
coverAlt: A small bathroom with cartoon murals, lit by red, green and blue disco beams
coverCaption: The bathroom, mid-song.
gallery:
  - src: ../../assets/disco-v1-bench.jpg
    alt: A desk covered in tools, wires and a multimeter around an open white junction box
    caption: v1 on my desk.
  - src: ../../assets/disco-v1-install.jpg
    alt: An open junction box with loose wires mounted on a mural-covered wall
    caption: v1 going in at the bar.
  - src: ../../assets/board-bench.jpg
    alt: A hand holding the finished green v2 board in front of a laptop showing its layout
    caption: The v2 board, in front of its design.
  - src: ../../assets/disco-box.jpg
    alt: A blue box with a yellow lid and a big red button, wired to a pair of small speakers
    caption: The v2 box, 3D printed.
posts:
  - { text: "Indiranagar bars needed better bathroom energy. I fixed it 🪩", day: 27 April 2026, id: "2048735217649885514" }
---

There's a button on the wall of the bathroom. Press it and the light goes off, the disco light comes on, and a random song plays through the bar's amp. When the song ends the bathroom goes back to normal.

If the board crashes, resets or loses power, the bathroom light has to stay on. Most of the design follows from that.

v1 was an Arduino Nano, an MP3 module and a relay, wired by hand in a junction box. Then the videos went viral. One reel got 2.6 million views, all of them together have passed 5 million on Instagram, and people started coming to the bar to see the bathroom.

v2 is [my first circuit board](/work/mushenzhen/). It's 150 × 110 mm with 61 parts, and I soldered all of them by hand. Mains is on one side and low voltage on the other, with slots milled in between. Five bare boards cost about $10.

Claude generated the schematic, layout and firmware, and Gemini checked them. I carried designs between the two, decided which one to trust, bought the parts, soldered and measured.

## Notes from the bench

- Copper twice as thick cost five times more. I went with the standard thickness and had the tracks checked again for the real load.
- Laptop USB can't power the relays, because a protection diode blocks it.
- The speaker hisses a little. No simulation predicted it and I'm still looking.
