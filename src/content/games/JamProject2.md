---
title: "Space Janitors"
description: "Made for the ISART Game Week 2026. Theme: **Footprint**."
gametype: "Action"
order: 2
engine: "Unity C#"
category: "jams"
# Shown on the card (accent badge)
award: "Best Technical Challenge"
role: "Gameplay Programmer"
teamSize: "3 gameplay programmers, 2 game designers, 3 game artists and 1 sound designer"
duration: "4 days"
heroImage: "/SpaceJanitorsHero.jpg"
heroVideo: "YewswJPY4bHsOMqOs497jYYa9Vi9ldzmJuTex2YDmCI"
previewStart: 206 # card preview on hover: 3:26 -> 3:30
features:
  - title: "Custom A* pathfinding on a sphere"
    text: "I first tried stitching several NavMeshes together, but it didn't feel reliable enough. So I adapted A* to work on a sphere: I spread points evenly across the planet with the Fibonacci sphere algorithm, linked them to their neighbors, and used spherical distances for A*."
    file: "/videos/space-janitors-pathfinding.mp4" # 2x speed, already cut
    label: "Development footage"
  - title: "Sports event at the stadium"
    text: "When a sports event starts, every nearby human finds their way to the stadium and disappears inside. When it ends, they reappear at random points around the building, while squash and stretch effects bring the stadium to life."
    file: "/videos/space-janitors-stadium.mp4" # normal speed, no audio
code:
  - file: "Fibonacci sphere: spreading the pathfinding points evenly on the planet"
    lang: "csharp"
    code: |
      private void PlacePointOnSphere()
      {
          // Golden angle (in radians): each point turns by this angle from the previous one
          float phi = Mathf.PI * (Mathf.Sqrt(5f) - 1f);

          for (int i = 0; i < pointNumber; i++)
          {
              // Height goes from 1 (top) to -1 (bottom) at regular intervals
              float y = 1 - (i / ((float)pointNumber - 1f)) * 2f;
              // Radius of the circle at this height
              float lRadius = Mathf.Sqrt(1 - y * y);

              float theta = phi * i;

              float x = Mathf.Cos(theta) * lRadius;
              float z = Mathf.Sin(theta) * lRadius;

              PathfindSphere lSphere = Instantiate(spherePrefab, new Vector3(x, y, z) * radius,
                  Quaternion.identity, transform);

              lSphere.position = new Vector3(x, y, z) * radius;

              WalkablePathfindPoints.Add(lSphere);
              allSpheres.Add(lSphere);
          }
      }
skills: ["Game Feel", "Juiciness", "Git"]
itch: "https://ystos.itch.io/space-janitors"
---

The humans keep trashing their only planet, so you've been sent as a Space Janitor to tidy up their mess! Vacuum the garbage they throw away and the pollution they cause, put out forest fires and try to avoid irreversible damage to the planet. See how long you can last before the humans trash everything anyway.

The game takes place on a tiny planet, like in Super Mario Galaxy, filled with small assets in a playful, bouncy cartoon style. It's an endless, score-based game: losing is inevitable, so the goal is to hold out as long as possible and beat your high score. It won the Best Technical Challenge award.

My main task was creating the AI for the humans and cars: first getting it to work, then making it feel a bit more alive. It mainly involved manipulating graphs.

- A* pathfinding adapted to a sphere.

- Making the AI react to events: a sports event draws every nearby human to the stadium.

- Prison and stadium system for humans: I implemented a way to get them in and out. They disappear once inside, and reappear at random neighboring points around the building when they get out.

- Focus on the cartoon feel with squash and stretch effects.
