# An Egg

## Game direction

A simple, daft egg-training game. Train one egg until it is tough enough to enter an arena and fight other eggs. The eventual goal is PvP egg fighting.

The current game is only the training stage. Do not build the arena or PvP yet.

## Core game

- Keep the game focused on one egg and its stand.
- Keep the click counter visible at all times. It is essential and must not be removed.
- Clicking trains the egg and triggers its rattle.
- The egg cannot be clicked again while its rattle animation is running.
- The rattle becomes shorter and less forceful as the egg progresses, so higher-level eggs can be trained more quickly.
- Keep the training stage and progress display visible.
- Preserve the simple presentation. Do not add unrelated objects, characters, menus or mechanics.

## Training progression

The egg should visibly become tougher as it gains experience. Progression must change the egg itself, not just its name. It should remain recognisably the same egg throughout.

| Clicks | Stage | Visual direction |
|---:|---|---|
| 0 | Egg | Ordinary, fragile-looking egg. |
| 10 | Hardened Egg | Stronger shell outline and seam. |
| 25 | Armoured Egg | Protective side plates and lower armour band. |
| 50 | Fighter Egg | Fighting expression with eyes, pupils, eyebrows and a determined mouth. |
| 100 | Warrior Egg | Reinforced armour, battle helmet and a fiercer expression. |
| 200 | Arena Champion | Champion crest, decorative armour and a confident expression. |

The face should sit neatly within the egg's outline. Facial features should remain visible and fit the egg at every upgraded stage.

## Testing

- Keep automated play/testing separate from the normal game code.
- The test system lives in `test.js`.
- Load it only when the URL includes the `?test=1` query parameter.
- Test mode adds an autoplay control to the information panel.
- Normal players must not see the test controls.
- Do not mix test-only functionality into the normal game logic.

Test URL: https://recycledrobot.github.io/the-observatory/?test=1

Normal game URL: https://recycledrobot.github.io/the-observatory/

## Technical constraints

- GitHub Pages static hosting.
- Plain HTML, CSS and vanilla JavaScript.
- No frameworks, build tools, server or database.
- Keep the implementation simple (KISS).
- Avoid restructuring or changing existing behaviour unless specifically requested.

## Non-negotiable preservation

**Never remove the click counter.** Preserve the egg, its stand, click-to-train interaction, stage progression, progress display and separate test system when making changes.

Do not remove or rewrite existing files or features unless explicitly asked. Make only the changes requested.

## Future direction

Once the training and visible upgrades work well, the game can grow towards an arena and PvP battles. Those features are future work, not part of the current build.
