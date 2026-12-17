# Merry Christmas, from Akshansh Gusain

A full-screen animated Christmas card (Next.js 16, no backend). Open the page and the scene plays: the snow hills rise, the tree grows and its lights come on, the gifts drop onto a stack, baubles fall in on their strings and swing, the village windows light up, the greeting writes itself in, and Santa's sleigh crosses the sky. Tap or click the baubles, tree, gifts, village or moon to make them react.

## Music

"A Holly Jolly One" by Arthur Benson, licensed through Epidemic Sound (the Creator plan covers websites). It's stored as `public/audio/holly-jolly.m4a`: AAC at 128 kbps, about 2.1 MB, with the trailing silence trimmed so the loop is tight. Browsers block sound until a visitor interacts with the page, so the track starts on their first tap or key press anywhere on the card. The gold button in the top-left corner turns it off and on, and the music pauses when the tab is hidden. The file loads only once music starts, so it never slows the opening animation. To swap the track, encode the new one with `afconvert -f m4af -d aac -b 128000 -q 127 in.wav out.m4a` and update `MUSIC` in `lib/scene-data.ts`.

## Run it

```bash
bun install
node node_modules/.bin/next dev
```

Build with node, not bun: `node node_modules/.bin/next build`.

## Where things live

- `components/card-scene.tsx`: the stage, pointer/tilt parallax and tap reactions
- `components/music.tsx`: background music and the sound button
- `components/sky.tsx`, `ground.tsx`, `ornaments.tsx`, `greeting.tsx`: the scene layers
- `app/globals.css`: all of the choreography (keyframes and delays) and the desktop/phone layouts
- `lib/scene-data.ts`: sender name, plus light, window and gift positions measured from the art
- `public/art/`: transparent cutouts used by the scene
- `public/generated/`: the original generated illustrations the cutouts come from
- `app/opengraph-image.jpg`: the link preview (a still of the finished card)

## Regenerating the art

`scripts/cutout_art.py` cuts the subjects out of `public/generated/*.png`, writes them to `public/art/`, and prints the light and window coordinates for `lib/scene-data.ts`:

```bash
python3 -I scripts/cutout_art.py .
```
