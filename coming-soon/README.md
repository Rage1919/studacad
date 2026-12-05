# Studacad coming-soon page

A static page: open `index.html`, or serve the folder (`npx serve coming-soon`).
The 3D scene loads as an ES module, so it only appears when the page is served
over http(s), not opened straight from disk.

## Settings

Edit the `CONFIG` block at the top of `script.js`: launch date, waitlist
endpoint and contact email.

## 3D scene

`scene.js` is a minified bundle of `src/scene.js` plus the parts of three.js it
uses (about 130 KB gzipped). It loads after the page appears. Without WebGL the
page shows no scene, and with reduced motion it renders one still frame.

To rebuild after editing `src/scene.js`:

```sh
npm i --no-save three@0.170 esbuild@0.24
npx esbuild coming-soon/src/scene.js --bundle --minify --format=esm \
  --target=es2020 --legal-comments=none --outfile=coming-soon/scene.js
```
