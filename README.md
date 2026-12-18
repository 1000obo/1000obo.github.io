# Inês Lobo · pixel-art CV

An interactive CV: a small pixel-art room where clicking furniture (or walking up to it and pressing **E**) opens a section of the CV. The header links to GitHub, Google Scholar and the PDF CV (`assets/cv/Ines_Lobo_CV.pdf`: replace that file to update it).

## Files

```
index.html                  page structure (header, room, hint bar, dialog)
css/style.css               all styling (colours at the top, in :root)
js/content.js               ← ALL CV TEXT: projects, sections, hover labels, hints
js/game.js                  the room: drawing, walking, collisions, dialogs, progress
assets/room/room.js         positions of objects, colliders, interaction spots (generated)
assets/room/background.png  the room with furniture baked in (generated)
assets/room/highlights/     yellow hover outline per object (generated)
assets/room/layers/         furniture drawn in front of Inês when she walks behind it (generated)
assets/character/           Amelia sprite sheets + hover outlines (generated)
assets/projects/            project pictures and short video clips (keep clips ~10 s, a few hundred KB)
tools/build_room.py         rebuilds everything in assets/room
tools/make_character.py     rebuilds everything in assets/character
tools/single_file.py        bundles everything (images and clips too) into one file: dist/index.html
tools/sprites/              furniture pieces cut from the asset packs
```

## Common edits

**Change CV text** – edit `js/content.js` only.
- Add a project: copy one entry in `projects`. `d` is `'bsc'`, `'msc'` or `'phd'` (decides which diploma it appears under and its filter tab), `c` is the card stripe colour, `f` an optional main finding, `links` a list of `['Label', url]` pairs, and `m` the media: image paths and/or `{v:'clip.mp4', poster:'image.jpg'}` for short video loops. Put the files in `assets/projects/`. With more than one item the card becomes a small gallery; pictures open large when clicked.
- Edit a window: find its key in `S` (`about`, `bsc`, `msc`, `phd`, `projects`, `research`, `pubs`, `teach`, `awards`, `board`, `skills`, `contact`).
- Add your Google Scholar link: search for `link to add`.

**Change colours or fonts** – the variables at the top of `css/style.css`.

**Move furniture or add an object** – edit the LAYOUT section of `tools/build_room.py`, then run:
```
pip install pillow numpy scipy
python tools/build_room.py
```
A new clickable object needs: an id passed to `put(...)` / `gbottom(...)`, an entry in `spots`, a collider in `cols` if it stands on the floor, and then a matching entry in `S`, `names`, `tips` and `order` in `js/content.js`.

**Change the character** – `python tools/make_character.py idle_sheet.png run_sheet.png` (24 frames of 16×32: right, up, left, down × 6).

## Little extras

The floor lamp switches on and off (with a flicker), the plant drops a leaf, each click on the clock moves
its minute hand on 5 minutes, clicking the paintings makes all three swing gently on their nails, and the printer next to the desk
"prints" the CV and then shows a link to the PDF.
They are "toys" in `tools/build_room.py` (drawn live instead of baked into the background) and in the TOYS section of `js/game.js`;
they don't count towards "explored" and aren't in the hints.

## On phones

When the room would be shown smaller than ~1.2× its pixel size (screens under ~580px wide), the page switches to phone mode
(`layout()` in `js/game.js`): the room is shown at 2× and the camera follows Inês. Tap the floor to walk, tap an object to open it,
drag sideways (or use the ‹ › arrows) to look around (the view stays there until Inês moves); vertical swipes still scroll the page. A row of section buttons appears under
the room (their labels are `short` in `js/content.js`) and a label appears above the object Inês is standing next to.

## Running it

Double-click `index.html` – it works straight from your computer. To preview like a real site, run `python -m http.server` in this folder and open http://localhost:8000.

## Putting it online (GitHub Pages)

1. Create a repository and upload the whole folder (keep the structure).
2. Settings → Pages → Source: *Deploy from a branch* → `main` / root.
3. The site appears at `https://<username>.github.io/<repository>/`.

## Credits

Pixel-art assets used and inspired by 0-mem0ry: https://0-mem0ry.itch.io/

Furniture and the Amelia character come from third-party pixel-art asset packs: check their licences allow use on a public website, and credit the artists if the licence asks for it. The globe, arcade cabinet, diplomas and trophies were drawn to match.
