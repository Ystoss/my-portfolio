---
title: "Infiltration"
description: "First-person stealth game with Mirror's Edge-style parkour, made solo in Unreal Engine. In development."
gametype: "Stealth / Parkour"
order: 2
engine: "Unreal Engine Blueprint"
category: "games"
role: "Solo developer"
teamSize: "Solo"
duration: "In development (since October 2026)"
heroImage: "/InfiltrationHero.jpg"
heroVideo: "YZFTRdXjOcolz3s0200WNnibagH00i42iDQ02JOAE3EMDTA" # temporary video
previewStart: 40 # card preview on hover: 0:40 -> 0:44 (drone)
features: []
code: []
skills: ["Game Feel", "Gameplay Systems", "Game Design", "Level Design", "Perforce"]
---

A runner sneaks at night into a skyscraper under construction, in the heart of a cyberpunk megacity, to map the building for an anti-system sabotage, then reach the extraction point. No combat, no takedowns: you slip past security robots, drones and cameras with Mirror's Edge-style parkour, in a readable stealth inspired by Volume. The game is intentionally kept in blocking, to focus on gameplay and game feel.

As the only developer, I handle the whole game, including:

- First-person parkour: vault, climb, slide and a silent landing roll, using motion warping and mirrored animations depending on the side of the wall.

- A first-person camera that follows the head during animations, with speed-based FOV, head bob and tilt, and that never clips into walls.

- Guard AI with AI Perception (sight and hearing), a Behavior Tree and a NavMesh: patrol, investigation, search and detection.

- Security drones patrolling on splines and surveillance cameras, with detection computed mathematically (dot products, cone geometry) to match their light cones.

- A crane activated by a button, whose moving load can be used for parkour.

- The level design of a rooftop level, with a tutorial and checkpoints.
