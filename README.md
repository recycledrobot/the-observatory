# An Egg

## Project direction

**An Egg** is a focused egg-training game with a clear long-term destination: a roster of increasingly formidable War Eggs, eventually ready to fight in an arena.

The player starts with one ordinary egg and trains it through clicks. Training changes the egg's appearance and rank. The long-term ambition is player-versus-player (PvP) egg combat.

The current project is the **single-egg training prototype**. The arena, battles, multiplayer and account systems are not part of the current build.

This README is the project plan and source of truth. Check it before making changes. Update it when a decision is agreed. Do not invent new features or change direction while implementing an unrelated task.

## Core principles

- **KISS:** keep the game small, understandable and focused.
- **One egg:** the training screen centres on the egg and its stand.
- **Visible progression:** the egg itself must visibly change as it becomes more experienced. A rank label alone is not an upgrade.
- **Consistent identity:** every stage remains recognisably the same egg, with an egg-shaped silhouette.
- **Preserve existing work:** do not remove files, features, controls or behaviour unless explicitly instructed.
- **Plan before building:** agree the purpose and behaviour of a feature before implementing it.
- **No unrequested extras:** do not add menus, currencies, inventory, characters, combat systems or other mechanics without discussing and agreeing them first.

## Current game

The main screen currently contains:

- One clickable egg on its stand.
- A visible click counter.
- A rank label and progress bar.
- A rattle animation when the egg is trained.
- A short input lock while the rattle animation is running.
- Visual upgrades driven by the egg's training rank.
- A brief upgrade notification when a new rank is reached.

The click counter is essential. **Never remove it.**

The egg should remain unclickable while its training animation is active. The rattle should become shorter and more controlled at higher ranks, allowing training to feel quicker as the egg improves.

## Training ranks and visual plan

The rank thresholds are:

| Clicks | Rank | Intended visual identity |
|---:|---|---|
| 0 | Egg | Plain, fragile-looking recruit. No battle equipment. |
| 10 | Hardened Egg | A thicker shell, natural reinforcement seams and early battle-worn details. |
| 25 | Armoured Egg | Overlapping shell-grown plates that follow the egg's natural curves. |
| 50 | Fighter Egg | Deeper shell ridges and reinforced overlapping growth, integrated into the egg. |
| 100 | Warrior Egg | A raised crown ridge formed from the shell itself, with substantial natural reinforcement. |
| 200 | Arena Champion | The most elaborate shell: layered natural ridges, fine mineral inlay and distinctive champion markings. |

### Visual design rules

- The egg remains the main character; do not turn it into a human-shaped soldier.
- Keep the same basic egg proportions and recognisable shell through every rank.
- Each rank must be a meaningful visual step, not simply the previous design with one tiny extra decoration.
- Any protection or decoration must follow the egg's natural surface; nothing should look like human clothing or equipment scaled down.
- Build each upgrade into the shell itself: thicker shell, overlapping growth, ridges, seams and mineral-like detailing.
- Make the stages distinct enough that a player can recognise the rank from the artwork.
- Facial features must fit within the egg and remain legible.
- Facial features must remain fully visible at every rank; shell upgrades must never cover the eyes. Use restrained, focused expressions; avoid oversized cartoon eyes, smiles and comic exaggeration.
- The overall tone is serious and battle-ready. Use natural shell tones, dark mineral seams, restrained bronze-like inlay and deep red markings rather than separate metal armour.
- The Arena Champion should feel like the culmination of the egg's own natural evolution, not an ordinary egg wearing a crown or costume.
- Avoid silly or mascot-like styling. The eggs should look like formidable fighters while remaining unmistakably eggs.

The six-stage showcase at `levels.html` should reflect the same visual designs used by the main game. It is a reference page, not a separate character-design system.

## Development plan

Work through these phases in order. Do not skip ahead to future game systems.

### Phase 1 — Establish the training prototype

- Keep the single egg, stand, click counter, rank and progress display working.
- Keep the click-to-train interaction and animation lockout reliable.
- Keep the rattle behaviour appropriate to each rank.
- Keep the six agreed rank thresholds and names consistent.
- Keep automated testing separate from normal player-facing code.

### Phase 2 — Complete and review the War Egg designs

- Treat the six ranks as one planned visual progression.
- Make each stage visibly different and increasingly battle-ready.
- Keep the artwork consistent between `index.html` and `levels.html`.
- Review the designs at their actual display size, including smaller screens.
- Fix visual problems without changing unrelated mechanics or removing existing features.

### Phase 3 — Review the training experience

Once the six designs are in place, review the complete training loop:
- Is it obvious that clicking trains the egg?
- Is the click count always visible?
- Is progress to the next rank clear?
- Does each rank-up feel noticeable, with a clear upgrade notification?
- Does the egg remain responsive without accepting clicks during its rattle?
- Does the game remain simple and enjoyable?

Only make changes that address an identified problem and have been agreed.

### Phase 4 — Plan the arena separately

The arena is a future project phase. Before building it, agree a separate design plan covering the battle concept, rules, player interaction, progression implications and technical approach.

Do not start arena or PvP implementation just because the training prototype reaches its final rank.

## Development philosophy

The ambition is to make **An Egg** a small game with a strong identity: a game people might initially discover because the idea is amusing, then become genuinely invested in as their egg grows into a formidable fighter.

The goal is not to make a generic clicker with an egg pasted onto it. The training experience, artwork, animation, interface and progression should work together to give the game its own character and make time spent with an egg enjoyable.

Use these principles to guide development:

- **Think big, build small:** keep the long-term ambition in view, but deliver it in manageable, well-considered steps.
- **Plan before coding:** decide what a change is for and agree its scope before implementation. Do not invent features along the way.
- **Make quality matter:** give the artwork, animation, interface and mechanics proper attention.
- **Keep it lean:** prefer straightforward HTML, CSS, SVG and vanilla JavaScript over unnecessary complexity.
- **Protect what works:** preserve existing files, features and behaviour unless an explicit change is agreed.
- **Be honest about progress:** distinguish implemented work from plans, and never claim something has been tested or verified unless it has.
- **Challenge ideas constructively:** assess suggestions against the game's purpose and explain concerns rather than agreeing automatically.

The central design question is:

> **What would make somebody genuinely enjoy spending time with their egg?**

Use that question to evaluate proposed changes. Do not assume the answer requires extra systems such as currencies, daily rewards, inventories or menus. Any new feature must first be discussed and agreed.

## Current development status

- **Training prototype:** established — one egg, its stand, clicking, a visible counter, rattling and training lockout.
- **Six-stage progression:** established — the agreed ranks and thresholds are defined.
- **Visual identity:** egg-integrated shell progression being redesigned across the game and stage showcase; continue reviewing the artwork at its actual display size.
- **Training experience:** the next area for review and refinement, using the questions in Phase 3 below.
- **Arena and PvP:** long-term ambition only; not implemented and not part of the current scope.

This status describes the project direction and known implementation state. It is not a claim that the live GitHub Pages site has been browser-tested.

## Testing and autoplay

Automated testing must remain separate from the normal game.

- Test-only code lives in `test.js`.
- It is loaded only when the URL includes `?test=1`.
- Test mode adds an autoplay control to the information panel.
- Normal players must not see test controls.
- Do not move test-only functionality into the main game logic.
- Keep the test mode available as the game develops; do not remove it without explicit instruction.

Test URL: https://recycledrobot.github.io/the-observatory/?test=1

Normal game URL: https://recycledrobot.github.io/the-observatory/

## Technical constraints

- Host: GitHub Pages.
- Plain HTML, CSS and vanilla JavaScript.
- No frameworks, build tools, server or database.
- Keep the implementation small and understandable.
- Avoid unnecessary file or code restructuring.
- Keep the test system separate from the player-facing game.

## File responsibilities

| File | Responsibility |
|---|---|
| `index.html` | Main training game, egg artwork, counter, rank, progress and training interaction. |
| `levels.html` | Showcase of the six agreed training stages, using the same visual direction as the game. |
| `test.js` | Test-only autoplay controls, loaded through the `?test=1` query parameter. |
| `README.md` | This plan: agreed direction, design rules, constraints and development order. |

Do not create additional files or move responsibilities between files without a reason and agreement.

## Preservation rules

These are non-negotiable:

- Never remove the click counter.
- Preserve the egg and stand.
- Preserve click-to-train behaviour and the animation lockout.
- Preserve rank progression and the progress display.
- Preserve the separate autoplay test system.
- Do not delete, replace or omit existing project files or features unless explicitly instructed.
- Make only the changes requested. If a proposed change affects other behaviour, explain that before making it.

## Current scope and out of scope

**In scope now:** the single-egg training prototype, its six visual ranks, the stage showcase and reliable test autoplay.

**Not in scope yet:** arena battles, PvP, multiplayer networking, accounts, inventories, currencies, equipment selection, breeding, egg collections or monetisation. These may be considered later, but none should be added without an agreed plan.

## Working rule

Before implementing a new feature or changing an existing system:

1. Check this README and the current repository files.
2. Confirm the change fits the agreed direction.
3. Identify exactly which files and behaviours need changing.
4. Preserve everything else.
5. Update this README if the project plan or an agreed decision changes.
6. Report exactly what changed; do not claim testing that has not been performed.
