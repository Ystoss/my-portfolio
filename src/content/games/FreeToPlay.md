---
title: "Free to Play"
description: "Mobile free to play survivor game"
gametype: "Survivor"
order: 4
engine: "Unity C#"
heroImage: "/F2PHero.png"
heroVideo: "qalmx8ORCNWXVtg01NFfCS02lR700onOEgSVkyN4b54VBQ"
previewStart: 125
teamSize: "4 gameplay programmers and 4 game designers"
duration: "1 month"
# Game page sections (see content.config.ts). Empty = section not shown.
features:
  - title: "Enemies and crowd physics"
    text: "I implemented different enemy types, with a custom physics system that pushes them apart from each other to create a crowd effect. Hitting and killing them gives satisfying feedback: a scale pop, white flashes, dynamic damage number pop-ups and particle explosions."
    start: 82 # 1:22
    end: 92 # 1:32
  - title: "Laser VFX"
    text: "I hand-made the laser VFX with particle systems and shaders, and emphasized it with two animation principles: anticipation, with a preview before it fires, and exaggeration, with a screen shake on impact."
    start: 34 # 0:34
    end: 39 # 0:39
  - title: "Satisfying XP and level-up effects"
    text: "Inspired by other Vampire Survivors-like games, I worked on making XP collection and leveling up feel rewarding. When you get in range, each XP orb first moves away from you, then rushes back to you, creating a fast and satisfying pickup. The augment selection menu also feels fun and rewarding, with rainbows and pop effects."
    start: 50 # 0:50
    end: 54 # 0:54
code: []
skills: ["Game Feel", "Juiciness", "Custom Physics & Collisions", "Git", "QA Testing", "Game UI / UX"]
---
The goal was to create a free-to-play mobile game prototype in one month, in a team of 8: 4 gameplay programmers and 4 game designers.

It was my first time working with game design students, and this collaboration taught me a lot.

The game is a Vampire Survivors-like, with a twist: the player doesn’t control their movement; instead, they are pushed around by the recoil of their weapons.

I managed to accomplish a lot of tasks during this project:

- Implementation of a fully custom physics system using a grid, object pooling, and batch processing to optimize performance as much as possible

- Implementation of different enemy behaviors

- Extensive QA testing and bug fixing

- A strong focus on game feel (“juiciness”), taking inspiration from games such as Vampire Survivors, Holocure, Megabonk, Survivor.io, Diep.io, and even the temporary Swarm mode in League of Legends

- Work on a couple of VFX, including the laser and stomp weapon previews and their associated visual effects

