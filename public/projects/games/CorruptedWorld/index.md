---
title: Corrupted World
summary: Wave based enemy rush game
date: 2026-08-24
featured: true
tags: [Godot, Game Jam]
thumbnail: Picture1.png
links:
  - label: Itch.io
    url: https://nat00n.itch.io/corrupted-world
---

## Corrupted World

Developed for the Do You WANNA Jam?! 2026 game jam.

> Game Jam Theme: Unstable

### Gameplay Loop

The premise of the game is to progress through the waves of enemies, gaining more score the faster you accomplish this.

The player's character type changes randomly affecting how they can attack.
The attack method matches one of the 4 enemy types.

Enemies spawn in groups at the start of each wave.
The next wave can be started by map being cleared of enemies or by a set time increment.

### Development of Corrupted World

For this game jam I wanted to work with a team so I made a post on the game jam's online forum.
I managed to assembled a team with two others, a music composer and another programmer who handled the tile system and implemented both a custom post processing pipeline and lighting system.

Coming up with the idea of the game was a group effort where we combined features from each team member.

My part in development was for the gameplay systems and features.
Specifically I implemented the menu and pause functionality, enemy path finding, finite state machines to control enemy behaviour.
As well as the player controls and capabiltiies, wave spawning and score mechanics.
The enemies and player were implemented in a way such that they can all use any weapon from the 4 available as a means to attack, allowing me to easily implement the player's constantly changing mode.

From the planning stage of development there was many features we planned to implement, most of which I managed, however due to the time constraints there was one main feature that didn't make the cut.
This included a feature where the evnironment changes and applies affects to the ground tiles based on events such as enemies attacking, dying, the players movement or wave changes.

## Images From Corrupted World

![Image 3](Picture3.png)
![Image 1](Picture1.png)
![Image 2](Picture2.png)
