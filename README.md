# AURELIA — Happy New Year 2027

A cinematic, responsive, no-build website made with HTML, CSS, JavaScript, Canvas, Three.js (loaded for extension), and GSAP. Ready for GitHub Pages.

## Publish on GitHub Pages
1. Unzip this folder.
2. Create a new GitHub repository (for example `new-year-2027`).
3. Upload **all files and folders** in this project to the repository root.
4. In GitHub, open **Settings → Pages**.
5. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/ (root)`, then Save.
6. Open the published URL after GitHub finishes deploying.

No build command is required. GSAP and Three.js are loaded from CDNs, so an internet connection is required for those libraries and Google Fonts. The page and Canvas fireworks still work if a CDN is unavailable.

## Replace your media
- **Photos:** real generated gallery images are included in `assets/images/` (`city-night.jpg`, `golden-particles.jpg`, `midnight-sky.jpg`) plus the full `aurelia-new-year-2027.jpg` artwork. Replace them with your own photos whenever you like.
- **Video:** the showcase now loads a playable fireworks clip from YouTube when the visitor presses Play. It requires an internet connection. To use your own MP4 instead, replace the iframe in `index.html` with a `<video>` element and point it to `assets/videos/your-celebration-video.mp4`.
- **Music:** add your own MP3 at `assets/music/your-song.mp3`. Music intentionally starts only after a visitor presses the music button.
- **Video and audio:** use media you own or have permission to publish. Large files can make GitHub Pages slow; compress them and consider hosting very large videos elsewhere.

## Features
- Cinematic opening typography and countdown motif
- Full-screen Canvas fireworks with multiple palettes and burst styles
- Scroll-triggered GSAP reveals, card movement and parallax
- Responsive gallery and full-screen video feature
- User-initiated music player, volume control and equalizer
- Native share support with clipboard fallback
- Reduced-motion accessibility support

## Notes
`three.js` is included via CDN as requested and is available for additional 3D scenes. The current visual direction uses CSS 3D transforms and Canvas particles to keep the initial experience lightweight and reliable. Replace the placeholder SVG artwork with your own photos for a personal result.


## Included video source
The default fireworks showcase embeds [Free HD Stock Footage — Fireworks](https://www.youtube.com/watch?v=Hrc1WrC8ihE). The uploader describes it as CC0/public-domain; check the source and applicable terms before commercial use.
