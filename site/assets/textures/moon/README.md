# Moon albedo map

`moon_albedo_1k.jpg` is a 1024 × 512 greyscale equirectangular map of the Moon's albedo: longitude −180° to 180° from left to right with 0° at the centre, latitude 90° N at the top. Each pixel holds linear luminance encoded with the sRGB curve, so the shader samples it as an sRGB texture and gets linear albedo. `src/atmosphere/moon.js` loads it and normalises it by its near-side mean.

## Source

NASA Scientific Visualization Studio, CGI Moon Kit (visualizer Ernie Wright), <https://svs.gsfc.nasa.gov/4720>, file `lroc_color_2k.jpg` (2048 × 1024, the 2019 colour map). The kit's map is adapted from the LRO Wide Angle Camera "Hapke normalized" global mosaic by the LROC team at Arizona State University.

NASA imagery is generally not subject to copyright in the United States (NASA media usage guidelines, <https://www.nasa.gov/nasa-brand-center/images-and-media/>). The SVS asks that the item be credited to "NASA's Scientific Visualization Studio".

## Processing

1. Decoded the sRGB JPEG to linear RGB and took luminance (Rec. 709 weights). The Moon's colour is applied in the shader from its measured reflectance instead of the map's white-balanced colour.
2. Averaged 2 × 2 blocks in linear light to 1024 × 512.
3. Re-encoded with the sRGB curve as an 8-bit greyscale JPEG at quality 90.

The near-side mean of the decoded linear values, weighted by projected area (cos latitude × cos longitude × cos latitude), is 0.3969; `MAP_MEAN` in `moon.js` holds it. In linear values the maria (Tranquillitatis 0.19, Imbrium 0.24) are 0.40–0.52 of the highlands (0.46–0.49), close to the Moon's measured contrast, so the shader uses the map without a contrast change.
