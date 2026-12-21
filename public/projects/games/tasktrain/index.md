---
title: TaskTrain
summary: Educational browser game teaching algorithms with Python.
date: 2026-01-01
featured: true
tags: [Godot, Educational]
thumbnail: StartMenuLeaderboard.png
links:
  - label: Itch.io
    url: https://nat00n.itch.io/tasktrain
---

---

## Overview

Task Train was designed and developed for my undergraduate dissertation whilst studying Computer Science at Aberdeen University.

The purpose of the game was to examine the effectiveness of Game-Based Learning for teaching algorithms in Python.

The design was structured around studied methods for delivering educational material using methods such as scaffolding.

Development utilised the Godot engine along side pre-made assets which have been credited in my dissertation and on the Itch page.

## Task Train

### Gameplay Loop

Players are able to access the game for free on Itch.io.
On start there is a leaderboard alongside a username input field and the play button.
The level seletion screen contains nodes linked by train tracks, white nodes being unlocked and not yet progressed through, grey padlocked nodes are locked, half green nodes represente partially completed levels with full green nodes having all their tasks completed in the level.
Upon selecting a level the individual tasks can be navigated using the arrows on the left and right, with each task representing a different algorithm of the same type such as sorting or searching.
With each level housing the different types progresseing in difficulty.

Each task has a dedicated guide explaining the purpose of the algorithm and how it operates.
Paired with this are custom functions the players can use to interact with the game through the Python code.

Upon completing at least 1 task the next levels are unlocked.
The levels are structured in a way such that they build upon each other and their techniques.

The ultimate goal of the game is to encourage the player to progress through the levels, learning the different techniques for alogirthms along the way in an enjoyable and easy to understand way.

### Features

Pyodide enables using python in the web browser without having to install anything externally.
This allows users to access the game and all its functions without any prior setup requirements.

To support players as they learn and implement their solutions, the code they write reflects the process animated in game. This allows players to understand how exactly their implementations are operating and guides them to improvements.

The built in IDE features inline error checking on running the code, relaying the error message and highlighting which line specifically caused the error.

An AI helper that is locally ran on the WebGPU, users can click a button to request help from a locally ran Qwen ollama model which processes the current solution the user has and a pre-made description of the task and what the goal is, then providing inisght into how it could improve through guiding questions.
As the model is operated locally, the data isn't sent anywhere else ensuring the users privacy and work remains uncomprimised.

When players progress through the game they gain score for the levels and tasks they have complete, this is reflected by their position on the leaderboard visible on the main screen. The leaderboard was implemented using SilentWolf (closed Nov 2025) to automatically update the positions from a data base with the scores, communicating through a Google Apps Script.

A core goal for the project was accessiblity, because of this the game was planned with web deployement in mind and without any external resources being required.
Along side this, persistence across sessions was implemented for ease of use, allowing users to continue playing the game over a longer period of time without having to reset when revisiting.

## Images From Task Train

![Start Menu](StartMenuLeaderboard.png)
![Level Select](LevelSelectAllProgressionSteps.png)
![Level 1](Level_1.png)
![Level 2](Level_2.png)
![Code Editor Tab](CodeEditorTab.png)
![Guide Tab](GuideTab.png)

<!-- This is a comment -->