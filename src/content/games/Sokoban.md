---
title: "Sokoban"
description: "Group project as 5 Gameplay Programmers, inspired by the classic Sokoban game, with a windy special feature!"
gametype: "Puzzle Game"
order: 3
engine: "Godot C#"
heroImage: "/SokobanHero.jpg"
heroVideo: "C4gK01bcz6bMvVGCHbzKmmqC9L9wVspz8mWrVN2TmB00Y"
previewStart: 232
role: "Gameplay Programmer"
teamSize: "5 Gameplay Programmers"
duration: "2 months"
# Game page sections (see content.config.ts). Empty = section not shown.
features:
  - title: "Tiles that slightly sag under the player"
    start: 84 # 1:24
    end: 88 # 1:28
    zoom: 1.5
    focus: "85% 50%" # right side, middle
  - title: "Golden glitter along the pathfinding path"
    start: 253 # 4:13
    end: 256 # 4:16
  - title: "Level design of the last and most difficult level"
    text: "The goal was to design a level that pushes the game's mechanics to their limits and takes the puzzle-solving a step further, with new puzzle situations that players can still understand thanks to what they learned in the previous levels."
    start: 200 # 3:20
    end: 278 # 4:38
code: []
skills: ["Git", "Juiciness", "Level Design", "Gameplay Systems"]
---

This was my first group project. The goal was to make a classic Sokoban game, which is a puzzle game where the player has to push boxes around to help them reach their targets, with a special feature. We chose to add wind currents that can push both the player and lighter boxes but can be blocked by heavier boxes. Through this project, I learned how to use Git.

<h2>My main tasks were:</h2>

- Development of the special feature system and main gameplay system: I coded all the interactions between the player and boxes, as well as all interactions with the wind.

- Implementation of the wind current visuals through object pooling for trails, reactive to their environment as they can be blocked.

- Development of the save and login system, using JSON to save and load data.

- Designed a level of the game.

- Implemented many player feedback and game feel effects.


<h2>Game feel of the game:</h2>

We wanted a dreamlike experience for the player that feels light and relaxing. I implemented several effects to achieve this:

- The tiles the player walks on slightly sag, emphasizing the feeling of walking on a cloud.

- The cloud islands each float slowly at their own speed.

- The path the player will follow using pathfinding glitters in gold, giving a magical feeling to movement.

- The clouds slowly drop small particles.