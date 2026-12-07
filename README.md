# World Jumping

A 3D platformer in the browser: run and jump from island to island up to the flag. Works on desktop and phones, free and open source.

**Play:** https://andreaaca.altervista.org/platform3D/ (preview builds: https://andreaacanfora.github.io/world-jumping/)

![Gameplay](docs/gameplay.png)

World Jumping started in 2018 as a first-person game built on Three.js r71. Version 2 is a full rewrite: hand-made levels instead of random ones, a real physics engine, a character you can see, touch controls and a test suite that plays every level.

## How to play

| | Keyboard and mouse | Phone |
|---|---|---|
| Move | WASD or arrows | left joystick |
| Look around | mouse | drag on the right |
| Jump (hold for higher) | Space | green button |
| Turbo | Shift | » |
| Jetpack (hold) | E | ▲ |
| Magic block under your feet | Q | ◆ |
| First or third person | C | Settings |
| Pause | Esc | II |

Gamepads work too: left stick to move, right stick to look, A to jump, X or RB for turbo, B or RT for the jetpack, Y for the magic block, Back to switch view, Start to pause.

Each level has a gold, silver and bronze time, coins along the jumps and three hidden gems. Turbo, jetpack and the magic block have limited charges per level.

## Level design rules

Version 1 placed platforms at random, and the 2026 rework drew heights up or down at random. Too often the player went downhill, or a single long drop reached the flag. Version 2 levels are designed by hand and checked by the tests:

- every jump on the main route goes up or stays level;
- every jump stays within 70% of what the physics allows, so it is comfortable, not pixel-perfect;
- jumps that need an ability (turbo, jetpack, spring) are marked and checked against that ability;
- an autopilot plays each level with the real physics in the browser (`e2e/levels.spec.ts`); a level it cannot finish fails CI.

Levels live in `src/levels/`, written as a sequence of jumps:

```ts
route([0, 0, 0], 'block-grass-overhang-large', [
  { d: [0, 1.5, 3.6] },              // next island: 1.5 up, 3.6 ahead
  { d: [0, 0, 6.0], needs: 'dash' }, // a gap you can only clear with the turbo
]);
```

## Development

```bash
npm install
npm run dev         # http://localhost:5174
npm test            # movement, level, input and medal rules
npm run typecheck
npx playwright test # the autopilot finishes every level; menus on desktop and mobile
```

`?autopilot` in the URL makes the game play itself.

```
src/player/movement.ts   jump, run, coyote time, jump buffering, turbo, jetpack (pure, unit tested)
src/player/Player.ts     Rapier character controller, moving platforms, springs, animations
src/level/               level format, runtime, reachability checks
src/levels/              the levels
src/camera/              third and first person camera
src/input/               keyboard, mouse, gamepad, touch
src/ui/                  menus, HUD, Italian and English
src/debug/Autopilot.ts   plays a level for the tests
```

## Website

`site/` holds what runs on andreaaca.altervista.org around the game:

- `landing/page.php`: the landing page in 11 languages (one URL each, kept from 2018 for search ranking), with `VideoGame` and `FAQPage` structured data and the 2018 hall of fame;
- `landing/i18n/`: the landing texts;
- `platform3D-classic/`: the original 2018 game, with a safe score endpoint;
- `sitemap.xml`, `img/`.

`landing/preview.php?lang=xx` shows the landing in any language without indexing.

## Deployment

GitHub Actions run the tests on every push, publish a preview on GitHub Pages and upload the game to `/platform3D/` on Altervista over FTPS (`.github/workflows/altervista.yml`, needs the `ALTERVISTA_FTP_PASSWORD` secret). Altervista accepts FTP only from the countries enabled in its panel.

By hand: `node scripts/deploy-ftp.mjs dist /platform3D/` or `node scripts/deploy-ftp.mjs site /` (resumable, never deletes files).

## Support

If you enjoy the game, you can [support it on PayPal](https://www.paypal.me/AndreaAca). Contributions are welcome: open an issue or a pull request.

## License

Code: MIT. Assets: CC0, see [CREDITS.md](CREDITS.md).
