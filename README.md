# Webcam Filters & Face Detection

An interactive graphics programming project built with JavaScript and p5.js. The application uses a webcam to explore pixel manipulation, colour-space conversion, thresholding and frontal-face detection in the browser.

Developed as a Graphics Programming coursework project.

## Features

- Capture a webcam frame and compare multiple processed versions side by side.
- Apply grayscale conversion with a 20% brightness increase.
- Display individual red, green and blue channels.
- Adjust RGB thresholds using interactive sliders.
- Explore CMY and HSV component visualisations and threshold controls.
- Detect frontal faces in a live feed and apply grayscale or CMY effects to the detected regions.
- Experiment with sepia, red-channel inversion (labelled “Anaglyph 3D”) and green-channel inversion (labelled “Psychedelic Colour”) photobooth effects.
- Explore an experimental polygon visualiser with mouse-controlled polygon sides.

## Technologies

- JavaScript and HTML
- p5.js for canvas rendering, webcam capture and pixel manipulation
- objectdetect.js and its frontal-face classifier for face detection

Dependencies are included in `libraries/`; no npm installation or build step is required. The HTML also loads bundled p5.sound and Matter.js scripts, although the main functionality does not use their APIs.

## Run Locally

You need a webcam, a browser with camera support, and a local web server.

If Python 3 is installed, open Terminal in this project folder and run:

```bash
python3 -m http.server 8000 --bind 127.0.0.1
```

Open **http://localhost:8000** and allow camera access when prompted. Keep the server running while using the application; press **Ctrl+C** in Terminal to stop it.

Alternatively, serve `index.html` using a local development server such as VS Code Live Server.

Use localhost for local development or HTTPS when hosting the application so the browser can grant camera access.

## How to Use

1. Allow webcam access and wait for the live preview.
2. Click **save picture** to capture a frame for the comparison grid. This captures an image in the application; it does not download a file.
3. Adjust the sliders to explore RGB, CMY and HSV threshold effects.
4. Click the canvas to focus the page, then use the number keys below.
5. Face the camera for the frontal-face detection panel.

| Control | Effect |
| --- | --- |
| `1` | Grayscale effect on detected face regions |
| `2` | CMY effect on detected face regions |
| `3` | Sepia photobooth effect |
| `4` | Red-channel inversion, labelled “Anaglyph 3D” |
| `5` | Green-channel inversion, labelled “Psychedelic Colour” |
| `6` | Experimental polygon visualiser on the live preview |
| Mouse click in polygon mode | Change the number of polygon sides |

The comparison grid and photobooth use the captured frame. The face-detection panel and polygon visualiser use live camera feeds. Selecting another numbered mode replaces the current mode.

## Project Structure

```text
index.html                 Page entry point and script imports
main.js                    Setup, webcam capture, layout and controls
grayscaleFilter.js         Grayscale and brightness processing
rgbChannels.js             RGB channel extraction
rgbThreshold.js            RGB threshold processing
colourSpaceOne.js          CMY conversion and threshold processing
colourSpaceTwo.js          HSV conversion and threshold processing
faceDetection.js           Effects applied to detected face regions
faceDetectionExtension.js  Photobooth effects and polygon drawing
libraries/                 Bundled third-party JavaScript libraries
assets/                    Supporting image assets
```

## Implementation Notes

Image filters manipulate RGBA pixel arrays directly. The HSV visualisation maps H, S and V components into display channels; it is a component visualisation rather than a conversion back to natural RGB colours.

Face detection uses a bundled frontal-face classifier. It locates faces, rather than identifying people.

## Limitations and Future Improvements

- The interface uses a fixed 1000 × 1000 canvas and is best viewed on a desktop.
- Face detection depends on lighting, face orientation and camera quality.
- The polygon rotation variable currently needs initialisation before the animation can work reliably.
- Repeated captures create additional slider elements; these could be reused instead.
- Blur and pixelation face filters are not implemented.
- Future improvements include responsive layout, clearer capture controls and an image-download option.

## Acknowledgements

This project draws on Graphics Programming course lessons and the colour-space conversion material referenced in the source comments.

Additional resources credited in the code:

- [p5.js image-processing examples](https://idmnyu.github.io/p5.js-image/index.html)
- [Polygon visualisation tutorial](https://www.youtube.com/watch?v=PBPOZ5mscp8)
- [Referenced p5.js polygon sketch](https://editor.p5js.org/shfitz/sketches/W2WKDm0dn)

Third-party libraries retain their respective authorship and licence notices.
