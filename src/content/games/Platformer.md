---
title: "Afterlife Museum"
description: "Group project with a team of gameplay programmers, game artists and sound designers."
gametype: "Platformer"
order: 0
engine: "Unity C#"
heroImage: "/PlatformerHero.png"
heroVideo: "6mcAGqUqeiI176R1cFBhSismZp7ySEneoMlPUL2ZHfo"
previewStart: 400
role: "Gameplay Programmer / Level Designer / Game Designer"
teamSize: "12 people"
duration: "2 months"
# Game page sections (see content.config.ts). Empty = section not shown.
features:
  - title: "Implemented an interactive scale and designed the level around it"
    text: "I fully implemented the interactive scale system, from integrating the game artist's asset to programming it and using it in the level. The goal was to design a section that combines puzzle-solving and platforming through our special feature: swapping between puppets."
    start: 171 # 2:51
    end: 207 # 3:27
  - title: "Custom physics & collisions"
    text: "Every platform type runs on my custom physics and collision system: normal, one-way, moving and breaking platforms, plus trampolines."
    start: 352 # 5:52
    end: 370 # 6:10
  - title: "Interactive piano"
    text: "I implemented this interactive piano in collaboration with a music and sound design student and a game art student."
    start: 248 # 4:08
    end: 257 # 4:17
code:
  - file: "Ground detection: multiple raycasts, one-way platforms and step-on interactions"
    lang: "csharp"
    code: |
      private void CheckGround()
      {
          Collider2D lFloor = null;
          // HashSet: an object hit by several rays only reacts once
          _Steppables.Clear();

          // Several rays along the bottom of the character, so edges are detected too
          for (int i = 0; i < _NRayCastTopBot; i++)
          {
              _Hit = Physics2D.Raycast(transform.position + _BottomRaycastsOriginsOffsets[i],
                  Vector2.down, _GroundRayLength, _RaycastLayerMask);

              if (!_Hit.collider)
                  continue;

              if (_Hit.collider.TryGetComponent(out ISteppable lSteppable))
                  _Steppables.Add(lSteppable);

              if (!lFloor && IsValidGround(_Hit.collider))
                  lFloor = _Hit.collider;
          }

          bool lIsFloorTrampo = lFloor && lFloor.TryGetComponent(out Trampoline _);

          // Landing: stop falling and snap the character on top of the floor
          if (lFloor && !IsOnFloor && _Velocity.y <= 0f)
          {
              _Velocity.y = 0f;
              if (!lIsFloorTrampo)
                  RuntimeManager.PlayOneShot(FALL_PATH, transform.position);
              transform.position = new(
                  transform.position.x,
                  lFloor.bounds.max.y + _HalfSize.y,
                  transform.position.z);
              OnFloorHit?.Invoke();
          }
          IsOnFloor = lFloor && !lIsFloorTrampo;

          // Each steppable object handles its own reaction (breaking platform, etc.)
          foreach (ISteppable lObj in _Steppables)
              lObj.DoStepOnInteraction(this);
      }

      private bool IsValidGround(Collider2D pCollider)
      {
          if (!pCollider)
              return false;

          if (pCollider.CompareTag(_PlatformTag))
              return true;

          if (checkOneWay && pCollider.CompareTag(_OneWayPlatformTag))
              return true;

          return false;
      }
skills: ["Custom Physics & Collisions", "Game Feel", "Level Design", "Game Design", "Git"]
---

This platformer project was made over the course of 2 months with a team of 12 people: 3 gameplay programmers, 7 game artists and 2 sound designers.

You play as a puppet dwelling in a cabinet of curiosities, awakened by the soul of its owner. The game's unique mechanic allows this soul to travel freely across puppets, changing the character you control. This creates engaging puzzle situations centered around interactions with the surrounding environment that enhance the platforming gameplay.

The game features two levels with distinct atmospheres and design intentions. The first is calmer, emphasizing curiosity and reflection, while in the second, curiosity gives way to apprehension as things become stranger and more unsettling.

I learned a lot during this project:

- Implementation of a hand-made physics system for character movements, with a range of various tweakable parameters.

- Tweaking the character control to reach our desired game feel.

- Implementation of a hand-made collision system using raycasts.

- Implementation of multiple interactive objects, such as the scale and the piano (cf. video)

- Complete level design of the first level, with multiple puzzle and platforming situations and a focus on camera settings.

- Close collaboration with game artists and sound designers during all phases of the project: conception, level design, implementation of interactive objects...

- Juicy effects such as speed lines and dust particles.