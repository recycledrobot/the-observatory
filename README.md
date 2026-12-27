# An Egg

## Game direction

A simple, daft egg-training game. Train one egg until it is tough enough to enter an arena and fight other eggs. The eventual goal is PvP egg fighting.

The current game is only the training stage. Do not build the arena or PvP yet.

## Core game

- Keep the game focused on one egg and its stand.
- Keep the click counter visible at all times. It is essential and must not be removed.
- Clicking trains the egg and triggers its erratic rattle.
- The egg must not accept another click while it is rattling.
- Keep the training stage and progress display visible.
- Preserve the existing simple presentation. Do not add unrelated objects, characters, menus or mechanics.

## Training progression

The egg should visibly become tougher as it gains experience. Progression must change the egg itself, not just its name.

| Clicks | Stage | Visual direction |
|---:|---|---|
| 0 | Egg | Ordinary, fragile-looking egg. |
| 10 | Hardened Egg | Shell looks noticeably stronger and tougher. |
| 25 | Armoured Egg | Protective armour or shell plating. |
| 50 | Fighter Egg | Clearly ready to fight; give it a determined, fighting expression. |
| 100 | Warrior Egg | More substantial reinforced armour and a battle helmet. |
| 200 | Arena Champion | Fully battle-ready, suitably ridiculous champion egg. |

These are the current proposed thresholds and stage names. Keep the visual changes clear and progressive. It should remain recognisably the same egg throughout.

## Testing

- Keep automated play/testing separate from the normal game code.
- The test system lives in `test.js`.
- Load it only when the URL includes `?test=1`.
- Normal players must not see the test controls.
- Do not mix test-only functionality into the normal game logic.

## Technical constraints

- GitHub Pages static hosting.
- Plain HTML, CSS and vanilla JavaScript.
- No frameworks, build tools, server or database.
- Keep the implementation simple (KISS).
- Avoid restructuring or changing existing behaviour unless specifically requested.

## Non-negotiable preservation

**Never remove the click counter.** Preserve the egg's stand, erratic rattle, click-to-train interaction, progression display and separate test system when making changes.

## Future direction

Once the training and visible upgrades work well, the game can grow towards an arena and PvP battles. Those features are future work, not part of the current build.
