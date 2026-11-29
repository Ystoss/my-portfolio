---
title: "Stellar Outlaw"
description: "First project, in association with a Sound Design student. Arcade Shmup with a boss phase in sync with music"
gametype: "Shmup"
order: 1
engine: "Godot C#"
heroImage: "/ShmupHero.png"
heroVideo: "pf02f00Q01f67WE2XIS6JrkuoFWn8a02h00LHV1O01uEKBIPM"
previewStart: 80
role: "Solo developer, with music and sound by a sound design student"
teamSize: "Solo"
duration: "1.5 months"
# Game page sections (see content.config.ts). Empty = section not shown.
features:
  - title: "Boss fight in sync with the music"
    text: "I fully designed and programmed the boss patterns, synced to the music. The track was composed by a sound design student I worked with: together, we defined its rhythm and its three phases, which became the three phases of the boss. In Audacity, we created a track of ticks placed on key moments of the song; a Godot plugin made by our teacher reads it and triggers each boss action on the matching tick."
    start: 126 # 2:06
    end: 179 # 2:59
  - title: "Special ability: bullet-time dash"
    text: "I designed and implemented the player's special ability, a bullet-time dash inspired by Red Dead Redemption 2, which sets the game apart from a classic shmup. I polished its game feel with slow motion, a vignette and a trail, and made it forgiving: the hitbox that hits and kills enemies is three times bigger than the one that hits walls and kills the player."
    start: 38 # 0:38
    end: 47 # 0:47
code:
  - file: "Inheritance overview and classes"
    image: "/diagrams/ShmupClasses.png"
    alt: "Class diagram of the game: GameObject and its subclasses (Movable, Collectable, Obstacle, enemies, player), the TickEvent classes and the managers"
skills: ["Game Feel", "Juiciness", "Game UI / UX", "Game Design"]
---

The goal was to create a fast-paced action game satisfying to play with the use of a lot of player feedback and effects.

I developed 100% of the game except for all the music and sound design part. 
Through this project, I learned and worked on:

- Usage of the Godot 4 engine.

- Object-Oriented Programming principles: Encapsulation, Inheritance, and Polymorphism.

- Basics of the GLSL language through a vignette shader.

- Game feel through juiciness, player feedback, and forgiveness mechanics.

- Game design for enemy and boss movement and shooting patterns, with the use of mathematics for implementation.

- Design and implementation of a player special ability: bullet-time dashes using a simple state machine.

- Basics of Photoshop for UI and in-game assets.

- Level Design.

- Implementation and design of the First Time User Experience (FTUE).



<h2> I was heavily focused on game feel while developing this project: </h2>

Forgiveness mechanics: the player hitbox is smaller than its visual, but its hitbox for dealing damage to enemies while dashing is larger. This setup allows the player to make precise moves while still feeling challenged, without the game explicitly assisting or overpunishing them.

Visual feedback: enemies flash white when hit, the player sprite blinks when invincible after taking damage, and bullets create particle splashes when hitting walls.

Visual effects: screen shakes to emphasize laser impacts, enemy explosions made with particles, thruster trails for spaceships and rocket trails for projectiles.

UI feedback: score popups move toward the score counter and make it bounce when reached; collectibles behave similarly, moving toward their UI icon with a small bounce on arrival.


