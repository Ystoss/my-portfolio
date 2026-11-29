---
title: "Free to Play"
description: "Mobile free to play survivor game"
gametype: "Survivor"
order: 4
engine: "Unity C#"
heroImage: "/F2PHero.png"
heroVideo: "qalmx8ORCNWXVtg01NFfCS02lR700onOEgSVkyN4b54VBQ"
previewStart: 125
role: "Gameplay Programmer"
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
code:
  - file: "Generic entity manager: object pooling and update batching"
    lang: "csharp"
    code: |
      // Generic base for every entity type (enemies, bullets...): object pooling and batches
      public abstract class EntityManager<T> : MonoBehaviour where T : GameEntity
      {
          // Entities are split into batches, so each frame only processes some of them
          protected const int N_BATCH = 4;

          protected List<T>[] m_Batches = new List<T>[N_BATCH];
          protected int[] m_BatchesCounts = new int[N_BATCH];

          // One pool per prefab: inactive entities waiting to be reused
          protected Queue<T>[] m_EntityPool;

          [SerializeField] protected T[] m_EntityPrefab;

          protected int m_FrameCount;

          public virtual void Awake()
          {
              for (int i = 0; i < N_BATCH; i++)
              {
                  m_Batches[i] = new List<T>();
              }

              m_EntityPool = new Queue<T>[m_EntityPrefab.Length];

              for (int i = 0; i < m_EntityPrefab.Length; i++)
              {
                  m_EntityPool[i] = new Queue<T>();
              }
          }

          public T GetNewEntity(T pPrefab, Vector3 pPosition, Quaternion pRotation)
          {
              int lPrefabIndex = Array.IndexOf(m_EntityPrefab, pPrefab);

              T lEntity;

              // Reuse an inactive entity of the same type if there is one, otherwise create it
              if (m_EntityPool[lPrefabIndex].Count > 0)
              {
                  lEntity = m_EntityPool[lPrefabIndex].Dequeue();
                  lEntity.gameObject.SetActive(true);

                  lEntity.transform.position = pPosition;
                  lEntity.transform.rotation = pRotation;

                  lEntity.ResetEntity();

                  AssignEntityValues(lEntity, lPrefabIndex);

                  return lEntity;
              }

              lEntity = Instantiate(pPrefab, pPosition, pRotation, transform);
              AssignEntityValues(lEntity, lPrefabIndex);

              return lEntity;
          }

          private void AssignEntityValues(T pEntity, int pIndex)
          {
              pEntity.OnKill += e => DestroyEntity((T)e);
              AddEntityToBestBatch(pEntity);
              pEntity.prefabIndex = pIndex;
          }

          // Not destroyed: deactivated and put back in its pool
          public virtual void DestroyEntity(T pEntity)
          {
              m_Batches[pEntity.batchNumber].Remove(pEntity);
              m_BatchesCounts[pEntity.batchNumber]--;

              pEntity.gameObject.SetActive(false);

              pEntity.ClearEvents();

              m_EntityPool[pEntity.prefabIndex].Enqueue(pEntity);
          }

          // The entity goes to the least filled batch, to keep the batches balanced
          private void AddEntityToBestBatch(T pEntity)
          {
              int lBestBatch = 0;

              for (int i = 1; i < N_BATCH; i++)
              {
                  if (m_Batches[i].Count < m_Batches[lBestBatch].Count)
                  {
                      lBestBatch = i;
                  }
              }

              m_Batches[lBestBatch].Add(pEntity);
              pEntity.batchNumber = lBestBatch;
              m_BatchesCounts[lBestBatch]++;
          }
      }
  - file: "Crowd separation: spatial grid and time slicing"
    lang: "csharp"
    code: |
      // One single pass per enemy: separation, then shooting range and contact damage
      // (not shown), so the enemies are only looped over once per update
      private void EnemySeparation()
      {
          Enemy lEnemy;

          // Only some batches are processed each frame, to spread the cost over several frames
          for (int i = m_FrameCount % SEPARATION_FRAME_DIVIDE; i < N_BATCH;
              i += SEPARATION_FRAME_DIVIDE)
          {
              for (int j = 0; j < m_Batches[i].Count; j++)
              {
                  lEnemy = m_Batches[i][j];
                  lEnemy.separationForce = Vector3.zero;

                  _CurrentNearbyEnnemies.Clear();

                  bool isPlayerNear;

                  // Spatial grid: only the enemies in the neighboring cells are checked
                  if (!lEnemy.myData.isShootingEnemy)
                      isPlayerNear = _GridManager.GetNearbyEnemiesAndPlayer(
                          lEnemy.gridPos, _CurrentNearbyEnnemies, 1);

                  else
                  {
                      isPlayerNear = _GridManager.IsPlayerNearby(lEnemy.gridPos,
                          Mathf.CeilToInt(lEnemy.myData.shootRange / GridManager.CELL_SIZE));
                      _GridManager.GetNearbyEnemiesAndPlayer(
                          lEnemy.gridPos, _CurrentNearbyEnnemies, 1);
                  }

                  lEnemy.nearbyCount = _CurrentNearbyEnnemies.Count;

                  // Push away from close enemies: the closer they are, the stronger the push
                  for (int k = 0; k < _CurrentNearbyEnnemies.Count; k++)
                  {
                      Enemy lOtherEnemy = _CurrentNearbyEnnemies[k];

                      if (lOtherEnemy == lEnemy) continue;

                      Vector3 lDifference =
                          lOtherEnemy.transform.position - lEnemy.transform.position;
                      float lSqrDistance = lDifference.sqrMagnitude; // no square root needed

                      if (lSqrDistance < SEPARATION_RADIUS * SEPARATION_RADIUS)
                      {
                          lEnemy.separationForce -= lDifference.normalized
                              / Mathf.Max(lSqrDistance, MIN_DIST_SEPARATION_STRENGHT);
                      }
                  }

                  // ...then the same push with the player (isPlayerNear),
                  // plus shooting range and contact damage
              }
          }
      }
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

