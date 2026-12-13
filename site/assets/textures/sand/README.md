# Sand textures

Photoscanned PBR sets from Poly Haven, released under CC0 1.0 (public domain
dedication, https://creativecommons.org/publicdomain/zero/1.0/). No
attribution is required; it is given here for provenance.

| Files | Asset | Author | Tile | Source |
|---|---|---|---|---|
| `sand_03_*` | Sand 03 | Charlotte Baglioni | 2.0 m | https://polyhaven.com/a/sand_03 |
| `damp_beach_sand_02_*` | Damp Beach Sand 02 | Dimitrios Savva | 1.87 m | https://polyhaven.com/a/damp_beach_sand_02 |

Downloaded 2026-12-11 from `https://dl.polyhaven.org/file/ph-assets/Textures/jpg/<res>/<asset>/`
(API: `https://api.polyhaven.com/files/<asset>`). Maps: `diff` (albedo,
sRGB), `nor_gl` (OpenGL normal), `rough`, `disp` (displacement), each at 1K
and 2K. The files are unmodified; `src/world/sand/sandTextures.js` packs them
into two RGBA textures per set at load time and the shaders recolour them to
the scene palette.
