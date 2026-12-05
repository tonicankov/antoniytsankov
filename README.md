# antoniytsankov

My personal site: a 3D desk you can inspect. Click the monitor for projects, the corkboard for about me, the watch for my last workout and the folder for my CV and files. The desk lamp switches between day and night, and the drawers open.

Static files, no build step, so GitHub Pages serves them as is:

- `index.html`: page, styles and the content object (`window.site`). Edit `site` to change what the desk and the zoomed views show. Placeholder text is in square brackets.
- `desk.js`: the three.js scene and the interactions.
- `vendor/`: three.js r170 (MIT) and two of its add-ons.
- CV: add `cv.pdf` to the repository root; the folder links to it.
