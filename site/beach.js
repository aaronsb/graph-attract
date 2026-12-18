var Kp=Object.defineProperty;var oc=a=>e=>{var t=a[e];if(t)return t();throw new Error("Module not found in bundle: "+e)};var Xt=(a,e,t)=>()=>{if(t)throw t[0];try{return a&&(e=a(a=0)),e}catch(o){throw t=[o],o}};var ha=(a,e)=>{for(var t in e)Kp(a,t,{get:e[t],enumerable:!0})};import*as Cl from"./vendor/three-0.187.0/three.module.js";var kh,Ns,m1,nt,It=Xt(()=>{kh={SAND_DRY:"#C8B48E",SAND_WET:"#8A7A60",SAND_HEAVY:"#4A4440",SAND_PALE:"#D6C6A2",ROCK_GREY:"#9C948A",ROCK_WARM:"#B8A58C",ROCK_DARK:"#5A5550",LICHEN_O:"#C08A3E",LICHEN_B:"#2E2C2A",BLUFF:"#B08A5E",BLUFF_DARK:"#8A6644",BLUFF_PALE:"#C8A878",SCRUB:"#4A4E31",SAGE:"#616959",ICE_G:"#4B5D30",ICE_R:"#8A4436",SCRUB_OLIVE:"#5E5A34",SCRUB_BROWN:"#6A5236",SCRUB_GOLD:"#86704A",SCRUB_GREY:"#66684F",SCRUB_DARK:"#3A4128",GRASS_G1:"#3F5530",GRASS_G2:"#485B34",GRASS_GOLD:"#A28B5D",GRASS_TAN:"#95815D",CANYON:"#2F3E2A",DIRT:"#8E7656",ASPHALT:"#4A4A4C",LINE_Y:"#D8A830",LINE_W:"#E0E0D8",WRACK:"#3A3222",ALGAE:"#3E4A2E"},Ns=a=>new Cl.Color(kh[a]),m1=a=>{let e=new Cl.Color(a);return`vec3(${e.r.toFixed(5)}, ${e.g.toFixed(5)}, ${e.b.toFixed(5)})`},nt=Object.entries(kh).map(([a,e])=>`#define C_${a} ${m1(e)}`).join(`
`)});var ud={};ha(ud,{glslColor:()=>he});import*as dd from"./vendor/three-0.187.0/three.module.js";function he(a){let e=new dd.Color(a);return`vec3(${e.r.toFixed(5)}, ${e.g.toFixed(5)}, ${e.b.toFixed(5)})`}var Ca=Xt(()=>{});var fd={};ha(fd,{default:()=>W1});var N1,W1,pd=Xt(()=>{It();Ca();N1=`
${nt}
#define C_BINDER ${he("#454546")}
#define C_SEAL ${he("#1A1919")}
#define C_CHIP ${he("#7C7A76")}
#define C_CHIP_DARK ${he("#4A4846")}
#define C_CHIP_WARM ${he("#80766A")}

// Wheel path: 1 in the longitudinal band where traffic polishes the stones.
float wheelPath(vec2 uv) {
  float v = uv.y + 0.03 * txFbm(uv, vec2(3.0, 1.0), 3, 0.5, 4);
  float d = abs(fract(v - 0.35 + 0.5) - 0.5);           // tile units from the band centre
  return (1.0 - smoothstep(0.08, 0.17, d)) * (0.75 + 0.25 * txFbm(uv, vec2(6.0, 6.0), 2, 0.5, 5));
}

// A crack line (distance m to it) wandering about a straight path.
float crackLine(float along, float across, float centre, float wander, int seed) {
  float w = wander * txFbm(vec2(along, 0.37 + float(seed) * 0.11), vec2(5.0, 1.0), 4, 0.5, seed);
  return abs(fract(across - centre - w + 0.5) - 0.5) * 2.0;   // 2 m tile
}

// Long runs along a crack line: 1 where the crack is present.
float run(float along, float k, float lo, int seed) {
  return smoothstep(lo, lo + 0.25, txFbm(vec2(along, k), vec2(2.0, 1.0), 3, 0.5, seed));
}

// Crack network: crack (1 in an open crack) and sealant coverage. Long
// longitudinal and transverse cracks, and block cracking on the borders of a
// low-jitter Voronoi grid (so its borders run mostly along and across the
// road). Sealant follows one longitudinal crack and some block borders; the
// bands taper where a run ends. The rest stay open.
void cracks(vec2 uv, out float crack, out float seal) {
  float dl1 = crackLine(uv.x, uv.y, 0.12, 0.012, 31), r1 = run(uv.x, 0.1, -0.25, 41);
  float dl2 = crackLine(uv.x, uv.y, 0.62, 0.015, 32), r2 = run(uv.x, 0.6, -0.2, 42);
  float dt1 = crackLine(uv.y, uv.x, 0.21, 0.02, 33), q1 = run(uv.y, 0.2, -0.1, 43);
  float dt2 = crackLine(uv.y, uv.x, 0.58, 0.02, 34), q2 = run(uv.y, 0.5, -0.4, 44);
  float dt3 = crackLine(uv.y, uv.x, 0.86, 0.02, 35), q3 = run(uv.y, 0.8, 0.0, 45);
  // Block cracking on some Voronoi borders between them.
  vec2 wq = txWarp(uv, vec2(8.0, 8.0), 0.008, 3, 7);
  TxCell blk = txVoronoiEdge(wq, vec2(6.0, 6.0), 0.5, 11);
  float dB = blk.edge * (2.0 / 6.0);                      // 0.33 m cells
  float rB = smoothstep(-0.05, 0.2, txFbm(uv, vec2(3.0, 3.0), 3, 0.5, 46));
  // Widths vary along each crack.
  float wv = txSat(0.5 + txFbm(uv, vec2(24.0, 24.0), 2, 0.5, 16));
  float wl = 0.0012 + 0.0016 * wv, wt = 0.0009 + 0.0012 * wv, wb = 0.0006 + 0.0008 * wv;
  float c = 0.0;
  c = max(c, r1 * (1.0 - smoothstep(wl * 0.5, wl, dl1)));
  c = max(c, r2 * (1.0 - smoothstep(wl * 0.5, wl, dl2)));
  c = max(c, q1 * (1.0 - smoothstep(wt * 0.5, wt, dt1)));
  c = max(c, q2 * (1.0 - smoothstep(wt * 0.5, wt, dt2)));
  c = max(c, q3 * (1.0 - smoothstep(wt * 0.5, wt, dt3)));
  c = max(c, rB * (1.0 - smoothstep(wb * 0.5, wb, dB)));
  crack = c;
  float rag = 0.004 * txFbm(uv, vec2(60.0, 60.0), 3, 0.5, 18);
  float band = 0.022 + 0.006 * txFbm(uv, vec2(5.0, 5.0), 2, 0.5, 19) + rag;
  float sB = rB * smoothstep(0.05, 0.3, txFbm(uv, vec2(4.0, 4.0), 3, 0.5, 47));
  float b1 = band * smoothstep(0.2, 0.9, r1), b3 = band * 0.8 * smoothstep(0.2, 0.9, sB);
  float s1 = (1.0 - smoothstep(b1 - 0.003, b1, dl1)) * step(0.004, b1);
  float s3 = (1.0 - smoothstep(b3 - 0.003, b3, dB)) * step(0.004, b3);
  seal = max(s1, s3);
}

#ifdef TX_STAGE_HEIGHT
vec4 txHeight(vec2 uv) {
  // Stones: rounded, partly embedded, ~9 mm apart with binder between;
  // a finer stone population fills some gaps.
  TxCell c = txVoronoi(uv, vec2(220.0, 220.0), 0.9, 21);
  float r = 0.32 + 0.12 * fract(c.id * 13.1);
  float d = c.f1 / r;
  float dome = sqrt(txSat(1.0 - d * d)) * step(0.1, c.id);
  float lump = 1.0 + 0.25 * txFbm(uv, vec2(700.0, 700.0), 1, 0.5, 25);
  float stoneH = dome * 0.0016 * (0.7 + 0.3 * fract(c.id * 31.7)) * lump;
  float id = c.id;
  TxCell c2 = txVoronoi(uv, vec2(480.0, 480.0), 0.9, 24);
  float d2 = c2.f1 / 0.38;
  float h2 = sqrt(txSat(1.0 - d2 * d2)) * step(0.45, c2.id) * 0.0008;
  if (h2 > stoneH) { stoneH = h2; id = c2.id; }
  // Binder: rises around the stones off the wheel path, worn low in it.
  float wp = wheelPath(uv);
  float binder = 0.00045 * (1.0 - 0.6 * wp) + 0.00012 * txFbm(uv, vec2(300.0, 300.0), 2, 0.5, 22);
  float h = max(stoneH, binder);
  float crack, seal;
  cracks(uv, crack, seal);
  h -= crack * 0.0025;
  // Sealant: a flat film 1-2 mm proud of the binder.
  float sealH = 0.0016 + 0.0003 * txFbm(uv, vec2(30.0, 30.0), 2, 0.5, 26);
  h = mix(h, max(h, sealH), seal);
  float isStone = step(binder, stoneH) * (1.0 - step(0.5, seal));
  return vec4(0.5 + h / uHeightScale, crack, seal, isStone * (1.0 + 0.5 * id));
}
#endif

#ifdef TX_STAGE_SURFACE
void txSurface(vec2 uv, TxGeo g, inout TxOut o) {
  float crack = g.aux.x, seal = g.aux.y;
  float isStone = step(0.5, g.aux.z), id = fract(g.aux.z * 2.0);
  float wp = wheelPath(uv);
  float v = fract(id * 47.3);
  vec3 chip = id < 0.65 ? C_CHIP : (id < 0.88 ? C_CHIP_DARK : C_CHIP_WARM);
  chip *= 0.8 + 0.35 * v;
  // Stones keep a dull binder film except their tops in the wheel path.
  float top = smoothstep(0.0, 0.6, g.convex * 4.0 + 0.2);
  float bare = isStone * mix(0.45, 0.95, wp * top);
  vec3 binder = C_BINDER * (0.85 + 0.3 * txSat(0.5 + txFbm(uv, vec2(60.0, 60.0), 3, 0.5, 31)));
  vec3 c = mix(binder, chip, bare);
  float oil = smoothstep(0.1, 0.6, txFbm(uv, vec2(2.0, 2.0), 4, 0.5, 32)) * (0.7 + 0.3 * txFbm(uv, vec2(24.0, 24.0), 2, 0.5, 33));
  c *= 1.0 - 0.25 * txSat(oil) * (0.5 + 0.5 * wp);
  c = mix(c, C_SEAL * 0.6, crack);
  c = mix(c, C_SEAL * (0.9 + 0.2 * txFbm(uv, vec2(40.0, 40.0), 2, 0.5, 34)), seal);
  o.albedo = c;
  float rough = mix(0.85, 0.42, isStone * wp * top);
  rough = mix(rough, 0.7, txSat(oil) * 0.5);
  o.rough = mix(rough, 0.45, seal);
  o.ao = 1.0 - 0.5 * crack;
  // Specular: binder and sealant are plain dielectrics (F0 0.04); quartz and
  // feldspar faces on the stones glint, most where the wheel path has
  // polished them bare; the dull binder film and sealant cover them.
  o.f0 = 0.04;
  float glassy = id < 0.65 ? 0.7 : (id < 0.88 ? 0.25 : 0.45);
  o.sparkle = isStone * glassy * mix(0.25, 1.0, wp * top) * (1.0 - seal) * (1.0 - crack);
}
#endif
`,W1={name:"asphalt",description:"Aged chip-seal asphalt: embedded rounded stones, near-black binder, polished wheel path, longitudinal/transverse cracks, flat sealant overbands",size:[2,2],res:[1024,1024],heightScale:.006,aoRadius:.006,curvRadius:.003,aoStrength:.8,glsl:N1,glint:{facets:.15,spread:.3,tolerance:.03,coverage:.2,f0:.045}}});var md={};ha(md,{BLUFF_CREST_V:()=>Mr,BLUFF_UV_GLSL:()=>ji,default:()=>G1});var Mr,ji,B1,G1,ql=Xt(()=>{It();Ca();Mr=.97,ji=`
#ifndef TX_BLUFF_UV
#define TX_BLUFF_UV
// Bluff texture coordinates from distance along the bluff (m) and depth below
// the crest (m). Tile 4 m; topsoil band once at the crest, sediment repeats.
vec2 bluffUV(float alongM, float depthM) {
  float d = max(depthM, 0.0);
  const float zone = (${Mr.toFixed(2)} - 0.5) * 4.0;   // 1.88 m
  float v = d < zone ? ${Mr.toFixed(2)} - d / 4.0 : 0.5 - mod(d - zone, 2.0) / 4.0;
  return vec2(alongM / 4.0, v);
}
#endif
`,B1=`
${nt}
#define C_TOPSOIL ${he("#4C3D30")}
#define C_TOPSOIL_D ${he("#33291F")}
#define C_BHOR ${he("#9C6A44")}
#define C_IRON ${he("#B8763E")}
#define C_SILT ${he("#C9B08A")}
#define C_MATRIX ${he("#A48C6C")}
#define C_ROOT ${he("#A88E6C")}
const float V_CREST = ${Mr.toFixed(2)};
const float NB = 6.0;            // beds per 2 m sediment period
const float CELLM = 4.0 / 48.0;  // cobble cell (m)

// Sediment coordinate: one period per 2 m of depth (w = 2v), so v + 1 -> w + 2.
float sedW(vec2 uv) { return uv.y * 2.0; }

// Bed coordinate: floor() is the bed, fract() the position within it.
// A monotone periodic warp of w varies bed thickness; noise makes the
// contacts gently wavy along the bluff.
float bedCoord(vec2 uv, float w) {
  float ww = w + 0.03 * sin(TX_TAU * w * 2.0 + 1.3) + 0.01 * sin(TX_TAU * w * 5.0 + 0.4);
  return ww * NB + 0.3 * txFbm(vec2(uv.x, w), vec2(3.0, 2.0), 3, 0.5, 5) + 0.06 * txFbm(vec2(uv.x, w), vec2(12.0, 4.0), 2, 0.5, 6);
}
int bedIndex(float L) { return int(mod(floor(L), NB)); }

// Lamina phase within a bed: flat laminae, or (in cross-bedded beds)
// laminae that dip and undulate along the bluff like trough cross-sets.
float lamPhase(vec2 uv, float f, vec3 hb) {
  float n = 8.0 + 14.0 * hb.z;
  float dip = hb.x > 0.55 ? 2.5 * sin(TX_TAU * uv.x * 3.0 + hb.z * 6.0) + 1.2 * sin(TX_TAU * uv.x * 7.0 + hb.y * 6.0) : 0.0;
  return f * n + dip * smoothstep(0.0, 0.3, f);
}

// Cobble-lens probability at (u, w): bed 1 is the lens, pinching out along
// the bluff; the coarse beds hold scattered pebbles.
float gravelAt(vec2 uv, float w) {
  float L = bedCoord(uv, w);
  int b = bedIndex(L);
  float f = fract(L);
  vec3 hb = txHash3(ivec2(b, 0), 7);
  float lens = smoothstep(-0.3, 0.05, txFbm(vec2(uv.x, w), vec2(3.0, 2.0), 3, 0.5, 9)) * smoothstep(0.0, 0.1, f) * smoothstep(1.0, 0.8, f);
  if (b == 1) return 0.95 * lens;
  return hb.x < 0.35 ? 0.025 : 0.006;
}

// Rills: vertical runnels, one per column cell (if any), meandering and
// fading in and out down the face. Returns depth (m).
float rills(vec2 uv, float w, float cellsU, float density, float wMin, float wMax, float dMax, int seed) {
  int c = int(floor(uv.x * cellsU));
  float depth = 0.0;
  for (int i = -1; i <= 1; i++) {
    int cc = c + i;
    ivec2 wc = txWrap(ivec2(cc, 0), ivec2(int(cellsU + 0.5), 1));
    vec3 h = txHash3(wc, seed);
    if (h.x > density) continue;
    float cu = (float(wc.x) + 0.5) / cellsU;
    float uc = (float(cc) + 0.5 + 0.5 * (h.y - 0.5)) / cellsU;
    float mean = (0.5 * txPerlin(vec2(cu, w), vec2(cellsU, 2.0), seed + 1) + 0.12 * txPerlin(vec2(cu, w), vec2(cellsU, 5.0), seed + 2)) / cellsU;
    float act = smoothstep(-0.3, 0.3, txPerlin(vec2(cu, w), vec2(cellsU, 2.0), seed + 3) + 0.4 * (h.z - 0.5));
    float d = (uv.x - uc - mean) * uSize.x;
    float wr = mix(wMin, wMax, h.z) * (0.6 + 0.4 * act);
    float x = d / wr;
    depth = max(depth, dMax * act * (0.5 + 0.5 * h.z) * pow(txSat(1.0 - x * x), 2.0));
  }
  return depth;
}

// Depth below the crest (m) and topsoil weight (1 in the band, fading out
// above the crest into the filler).
float crestDepth(vec2 uv) { return (V_CREST - uv.y) * uSize.y; }
float topsoilBase(vec2 uv) {
  return 0.45 + 0.1 * txFbm(uv, vec2(3.0, 1.0), 3, 0.5, 31) + 0.18 * pow(txSat(txFbm(uv, vec2(7.0, 1.0), 2, 0.5, 32)), 2.0);
}
float topsoilAmt(vec2 uv) {
  float dc = crestDepth(uv);
  float zb = topsoilBase(uv);
  float a = smoothstep(zb + 0.04, zb - 0.04, dc);
  return a * smoothstep(1.0, V_CREST + 0.005, uv.y);
}

// Cobbles: rounded, flattened ovals in a Voronoi lattice of ~8 cm cells.
float cobbles(vec2 uv, float w, inout float mask, inout float pid) {
  TxCell pc = txVoronoi(vec2(uv.x, w), vec2(48.0, 24.0), 0.8, 41);
  float p = gravelAt(vec2(pc.centre.x, pc.centre.y * 0.5), pc.centre.y);
  if (pc.id >= p) return 0.0;
  float hh = fract(pc.id * 131.7);
  float r = 0.018 + 0.032 * hh * hh + 0.01 * fract(pc.id * 57.3);
  float e = 0.15 + 0.25 * fract(pc.id * 17.9);
  vec2 dm = pc.toF1 * CELLM;
  float d = length(dm / vec2(r * (1.0 + e), r * (1.0 - e * 0.7)));
  if (d >= 1.0) return 0.0;
  float contact = smoothstep(0.0, 0.01, pc.edge * CELLM);
  mask = max(mask, smoothstep(1.0, 0.85, d) * contact);
  pid = pc.id;
  return r * 0.6 * sqrt(1.0 - d * d) * contact;
}

#ifdef TX_STAGE_HEIGHT
vec4 txHeight(vec2 uv) {
  float w = sedW(uv);
  float L = bedCoord(uv, w);
  int b = bedIndex(L);
  float f = fract(L);
  vec3 hb = txHash3(ivec2(b, 0), 7);
  // Differential erosion: cemented beds stand out as low ledges, soft ones recess.
  float res = hb.y - 0.5;
  float hBed = res * 0.035 * smoothstep(0.0, 0.1, f) * smoothstep(1.0, 0.88, f);
  float lp = lamPhase(uv, f, hb);
  float lamRelief = txHash1(ivec2(int(mod(floor(lp), 64.0)), b), 14) - 0.5;
  float hLam = lamRelief * 0.003 * smoothstep(0.0, 0.25, fract(lp)) * smoothstep(1.0, 0.75, fract(lp));
  float grit = txFbm(uv, vec2(96.0, 96.0), 3, 0.55, 11) * 0.0025;
  float face = txFbm(uv, vec2(2.0, 2.0), 4, 0.5, 12) * 0.035;
  float cm = 0.0, pid = 0.0;
  float hCob = cobbles(uv, w, cm, pid);
  float top = topsoilAmt(uv);
  float dc = crestDepth(uv);
  // Rills start below the topsoil (roots hold it) and cut down the face.
  float rillOn = 1.0 - smoothstep(-0.05, 0.15, topsoilBase(uv) + 0.15 - dc) * step(0.5, uv.y) * smoothstep(1.0, V_CREST + 0.005, uv.y);
  float rill = rills(uv, w, 10.0, 0.7, 0.12, 0.3, 0.06, 21) + rills(uv, w, 28.0, 0.45, 0.03, 0.07, 0.012, 23);
  rill *= rillOn;
  // Topsoil: proud, cohesive, broken into blocky peds.
  TxCell ped = txVoronoi(txWarp(uv, vec2(8.0, 8.0), 0.01, 2, 35), vec2(32.0, 32.0), 1.0, 33);
  float hTop = 0.025 - 0.007 * smoothstep(0.008, 0.0, ped.edge / 32.0 * uSize.x) + txFbm(uv, vec2(32.0, 32.0), 3, 0.55, 34) * 0.008;
  float hSed = hBed + hLam + grit + face + hCob - rill;
  float h = mix(hSed, hTop + face * 0.6, top);
  return vec4(0.5 + h / uHeightScale, cm, rill / 0.06, top);
}
#endif

#ifdef TX_STAGE_SURFACE
void txSurface(vec2 uv, TxGeo g, inout TxOut o) {
  float cm = g.aux.x, rill = txSat(g.aux.y), top = g.aux.z;
  float w = sedW(uv);
  float L = bedCoord(uv, w);
  int b = bedIndex(L);
  float f = fract(L);
  vec3 hb = txHash3(ivec2(b, 0), 7), hb2 = txHash3(ivec2(b, 1), 7);
  // Bed tone.
  vec3 c = mix(C_BLUFF, C_BLUFF_PALE, hb.z * 0.8);
  if (hb2.x < 0.3) c = mix(c, C_IRON, 0.65);
  else if (hb2.x > 0.8) c = mix(c, C_SILT, 0.7);
  else if (hb2.y < 0.2) c = mix(c, C_BLUFF_DARK, 0.6);
  if (b == 1) c = mix(c, C_MATRIX, 0.6);
  // Laminae and cross-bedded sets.
  float lp = lamPhase(uv, f, hb);
  float lt = txHash1(ivec2(int(mod(floor(lp), 64.0)), b), 13);
  c *= 0.92 + 0.14 * lt;
  // Clay partings along the bed contacts.
  c = mix(c, C_BLUFF_DARK * 0.75, (1.0 - smoothstep(0.0, 0.03, f)) * 0.6);
  // Grain speckle and wash streaks down the face.
  c *= 0.9 + 0.2 * txSat(0.5 + txFbm(uv, vec2(160.0, 160.0), 2, 0.6, 51));
  c *= 1.0 + 0.08 * txFbm(vec2(uv.x, w), vec2(48.0, 2.0), 3, 0.5, 52);
  // Specular: matte sediment; quartz and mica grains in the sandy beds glint
  // faintly, fresh granitic and quartz cobble faces more; clay partings and
  // topsoil not at all.
  float clayLine = 1.0 - smoothstep(0.0, 0.03, f);
  float sandy = (hb2.x > 0.8 || hb2.y < 0.2) ? 0.35 : 1.0;
  float spark = 0.22 * sandy * (1.0 - clayLine);
  // Cobbles.
  if (cm > 0.0) {
    float cm2 = 0.0, pid = 0.0;
    cobbles(uv, w, cm2, pid);
    float k = fract(pid * 7.31);
    vec3 pc = k < 0.35 ? ${he("#A79E94")} : k < 0.6 ? ${he("#55514C")} : k < 0.72 ? ${he("#7E4A38")} : k < 0.93 ? ${he("#9C8668")} : ${he("#CFC8BC")};
    // Iron staining from the matrix.
    pc = mix(pc, C_IRON * 0.8, 0.25 * fract(pid * 23.1));
    pc *= 0.85 + 0.3 * fract(pid * 91.3) + 0.15 * txFbm(uv, vec2(256.0, 256.0), 2, 0.5, 53);
    c = mix(c, pc, cm);
    spark = mix(spark, k < 0.35 ? 0.6 : k >= 0.93 ? 0.5 : 0.15, cm);
  }
  // Rill floors: fine, moister wash, a little darker and smoother.
  c *= 1.0 - 0.15 * smoothstep(0.2, 0.9, rill);
  // Topsoil band: dark loam with a reddish-brown B horizon beneath and roots.
  float dc = crestDepth(uv), zb = topsoilBase(uv);
  float bh = smoothstep(zb + 0.14, zb + 0.02, dc) * step(0.5, uv.y) * smoothstep(1.0, V_CREST + 0.005, uv.y);
  c = mix(c, C_BHOR, bh * 0.55);
  vec3 ts = mix(C_TOPSOIL, C_TOPSOIL_D, smoothstep(zb * 0.6, 0.0, dc));
  ts *= 0.88 + 0.24 * txSat(0.5 + txFbm(uv, vec2(40.0, 40.0), 3, 0.5, 54));
  float root = smoothstep(0.93, 0.985, 1.0 - abs(txPerlin(uv + vec2(0.004 * txPerlin(uv, vec2(8.0, 40.0), 56), 0.0), vec2(150.0, 6.0), 55)));
  float rootZone = top * smoothstep(zb + 0.25, zb * 0.3, dc);
  ts = mix(ts, C_ROOT, root * 0.7);
  c = mix(c, ts, top);
  c = mix(c, C_ROOT * 0.9, root * rootZone * (1.0 - top) * 0.6);
  c = mix(c, vec3(dot(c, vec3(0.2126, 0.7152, 0.0722))), 0.12);
  o.f0 = mix(0.037, 0.045, cm);
  o.sparkle = spark * (1.0 - top) * (1.0 - 0.5 * rill);
  o.albedo = c;
  o.rough = mix(mix(0.92, 0.72, cm), 0.95, top) - 0.05 * rill;
  o.ao = 1.0 - 0.15 * rill;
}
#endif
`,G1={name:"bluff",description:"Bluff sediment: bedded orange-tan terrace sands, cobble lens, rills; topsoil band once at the crest (bluffUV)",size:[4,4],res:[1024,1024],heightScale:.16,aoRadius:.06,curvRadius:.02,glsl:B1}});var vd={};ha(vd,{WOOD_GLSL:()=>Cr});var Cr,Ki=Xt(()=>{Cr=`
// Long splits along the grain. Cells of 1/cellsU along u by linesPerCell grain
// lines; each cell may hold one check centred on a grain line. Returns depth
// (m) and raises mask (1 inside the opening).
float txChecks(vec2 uv, float psi, float nLines, float cellsU, float linesPerCell, float density,
               float maxW, float maxD, int seed, inout float mask) {
  float spacing = uSize.y / nLines;
  float texel = uSize.y / uRes.y;
  float rows = nLines / linesPerCell;
  vec2 a = vec2(uv.x * cellsU, psi / linesPerCell);
  ivec2 c = ivec2(floor(a));
  float depth = 0.0;
  for (int j = -1; j <= 1; j++) for (int i = -2; i <= 2; i++) {
    ivec2 cc = c + ivec2(i, j);
    ivec2 wc = txWrap(cc, ivec2(int(cellsU + 0.5), int(rows + 0.5)));
    vec3 h = txHash3(wc, seed);
    if (h.x > density) continue;
    vec3 h2 = txHash3(wc, seed + 1);
    float uc = (float(cc.x) + h.y) / cellsU;
    float halfL = (0.45 + 1.1 * h.z) / cellsU;
    float s = uv.x - uc;
    float du = s / halfL;
    if (abs(du) >= 1.0) continue;
    float pc = (float(cc.y) + 0.15 + 0.7 * h2.x) * linesPerCell;
    float w = maxW * (0.25 + 0.75 * h2.y) * pow(1.0 - du * du, 0.6);
    float we = max(w, 1.6 * texel);
    float off = (psi - pc + 0.25 * sin(s * 31.0 + h2.z * 6.28) + 0.15 * sin(s * 97.0 + h2.z * 17.0)) * spacing;
    float x = abs(off) / (0.5 * we);
    float d = maxD * (0.3 + 0.7 * w / maxW) * (w / we);
    // V-shaped opening with weathered, rounded shoulders.
    depth = max(depth, d * txSat(1.0 - x) + 0.25 * d * pow(txSat(1.0 - x / 3.0), 2.0));
    mask = max(mask, smoothstep(1.1, 0.5, x) * (w / we));
  }
  return depth;
}
`});var gd={};ha(gd,{default:()=>I1});var O1,I1,xd=Xt(()=>{It();Ki();Ca();O1=`
${nt}
#define C_SILVER ${he("#CDCBC5")}
#define C_SILVER_WARM ${he("#CAC6BD")}
#define C_SALT ${he("#E6E5E1")}
#define C_GROOVE ${he("#97928B")}
#define C_CHECK ${he("#3A332C")}
#define C_HOLE ${he("#241F1A")}
#define C_LINING ${he("#CFC8B8")}
#define C_DAMP ${he("#857868")}
${Cr}
const float N_LINES = 150.0;

float grainPsi(vec2 uv) {
  return uv.y * N_LINES
    + txFbm(uv, vec2(1.0, 1.0), 3, 0.5, 3) * 3.0
    + txFbm(uv, vec2(2.0, 12.0), 3, 0.5, 4) * 1.8
    + txFbm(uv, vec2(6.0, 8.0), 3, 0.5, 5) * 0.35;
}

// Borer holes and exposed shipworm tunnels: depth (m), mask.
float holes(vec2 uv, inout float mask, inout float lining) {
  vec2 cells = vec2(32.0, 16.0);
  vec2 cellM = uSize / cells;
  float cl = txRemap(txFbm(uv, vec2(3.0, 2.0), 3, 0.5, 52), -0.05, 0.5);
  TxCell hc = txVoronoi(uv, cells, 0.85, 51);
  float depth = 0.0;
  if (hc.id < 0.03 + 0.22 * cl) {
    float r = 0.0011 + 0.0022 * fract(hc.id * 37.1);
    vec2 dm = hc.toF1 * cellM * vec2(0.75, 1.0);
    float d = length(dm) / r;
    depth = 0.008 * smoothstep(1.0, 0.65, d);
    mask = max(mask, smoothstep(1.05, 0.8, d));
  }
  // Shipworm tunnels: meandering grooves, mostly along the grain.
  vec2 gc = vec2(4.0, 8.0);
  vec2 a = uv * gc;
  ivec2 c = ivec2(floor(a));
  for (int j = -1; j <= 1; j++) for (int i = -1; i <= 1; i++) {
    ivec2 cc = c + ivec2(i, j);
    vec3 h = txHash3(txWrap(cc, ivec2(gc)), 57);
    if (h.x > 0.14) continue;
    vec3 h2 = txHash3(txWrap(cc, ivec2(gc)), 58);
    vec2 cen = (vec2(cc) + h.yz) / gc;
    float halfL = (0.04 + 0.08 * h2.x) / uSize.x;
    float s = clamp(uv.x - cen.x, -halfL, halfL);
    float vline = cen.y + (0.005 * sin(s * uSize.x * 28.0 + h2.y * 6.28) + 0.0015 * sin(s * uSize.x * 71.0 + h2.z * 9.0)) / uSize.y;
    vec2 dm = vec2((uv.x - cen.x - s) * uSize.x, (uv.y - vline) * uSize.y);
    float r = 0.0022 + 0.0014 * h2.z;
    float d = length(dm) / r;
    if (d < 1.6) {
      depth = max(depth, 0.0035 * sqrt(txSat(1.0 - d * d)));
      mask = max(mask, smoothstep(1.0, 0.7, d) * 0.85);
      lining = max(lining, smoothstep(0.55, 0.85, d) * smoothstep(1.25, 0.95, d));
    }
  }
  return depth;
}

#ifdef TX_STAGE_HEIGHT
vec4 txHeight(vec2 uv) {
  float psi = grainPsi(uv);
  float line = floor(psi), ph = psi - line;
  vec3 lh = txHash3(ivec2(int(mod(line, N_LINES)), 0), 11);
  // Sand-blasting cuts the soft earlywood of each growth line into a groove
  // and leaves the latewood as a flat-topped ridge. Groove width and depth
  // vary per line and fade in and out along it.
  float ew = 0.3 + 0.45 * lh.x;
  float groove = pow(txSat(1.0 - abs(ph - 0.4) / (0.5 * ew)), 0.7);
  float along = txPerlin(vec2(uv.x, (line + 0.5) / N_LINES), vec2(5.0, N_LINES), 13);
  float gd = (0.35 + 0.65 * lh.y) * txSat(0.55 + 0.9 * along);
  float weather = txRemap(txFbm(uv, vec2(3.0, 2.0), 4, 0.5, 21), -0.45, 0.45);
  float grain = -groove * gd * (0.0006 + 0.002 * weather);
  float ridge = 1.0 - groove;
  // Fibres along the grain and a gentle undulation of the surface.
  float fib = txFbm(vec2(uv.x, psi / N_LINES), vec2(6.0, 450.0), 3, 0.55, 31) * 0.00025;
  float und = txFbm(uv, vec2(3.0, 2.0), 4, 0.5, 41) * 0.0016;
  float ck = 0.0, hole = 0.0, lining = 0.0;
  float d = txChecks(uv, psi, N_LINES, 3.0, 10.0, 0.42, 0.0055, 0.0075, 61, ck);
  d = max(d, txChecks(uv, psi, N_LINES, 11.0, 3.0, 0.3, 0.0012, 0.002, 71, ck));
  d = max(d, holes(uv, hole, lining));
  float h = grain + fib + und - d;
  return vec4(0.5 + h / uHeightScale, ck, hole, ridge);
}
#endif

#ifdef TX_STAGE_SURFACE
void txSurface(vec2 uv, TxGeo g, inout TxOut o) {
  float ck = g.aux.x, hole = g.aux.y, ridge = g.aux.z;
  float hm = (g.h - 0.5) * uHeightScale;
  float psi = grainPsi(uv);
  float streak = txFbm(vec2(uv.x, psi / N_LINES), vec2(2.0, 24.0), 4, 0.5, 81);
  float patchy = txFbm(uv, vec2(2.0, 1.0), 4, 0.5, 82);
  vec3 c = mix(C_SILVER, C_SILVER_WARM, txSat(0.45 + patchy * 1.3));
  // Weathering streaks along the grain and patches that bleached less.
  c *= (1.0 + 0.16 * streak) * (1.0 - 0.15 * smoothstep(0.05, 0.45, patchy));
  // Earlywood grooves keep grime and stay darker; latewood ridges bleach.
  float exposed = txSat(0.5 + g.convex * 2.5);
  c = mix(C_GROOVE * (0.9 + 0.2 * patchy), c, 0.35 + 0.65 * exposed);
  c *= mix(0.94, 1.04, ridge);
  // Salt-whitened high points.
  float salt = smoothstep(0.0012, 0.0028, hm + 0.0006 * txFbm(uv, vec2(16.0, 16.0), 3, 0.5, 83));
  c = mix(c, C_SALT, salt * 0.55);
  // Sand lodged in hollows and the bottoms of checks.
  float cav = txCavity(uv, 0.004);
  float grains = txSat(0.5 + 0.9 * txFbm(uv, vec2(160.0, 80.0), 2, 0.6, 84));
  float sandAmt = txSat(smoothstep(0.0004, 0.0016, cav) * (0.5 + 0.8 * txFbm(uv, vec2(6.0, 3.0), 3, 0.5, 85)));
  vec3 sand = C_SAND_DRY * (0.75 + 0.45 * grains);
  // Check and hole interiors.
  c = mix(c, C_CHECK, ck * 0.85);
  c = mix(c, sand * 0.8, sandAmt * (0.3 + 0.5 * ck) * (1.0 - hole));
  float lining = smoothstep(0.25, 0.6, hole) * (1.0 - smoothstep(0.8, 0.95, hole));
  c = mix(c, C_HOLE, smoothstep(0.75, 1.0, hole));
  c = mix(c, C_LINING, lining * 0.5);
  float rough = mix(0.9, 0.7, exposed) - 0.06 * ridge;
  rough = mix(rough, 0.95, max(ck, sandAmt * 0.6));
  o.ao = 1.0 - 0.55 * ck - 0.6 * smoothstep(0.6, 1.0, hole);
#ifdef DAMP
  // Damp: water darkens the porous wood, sand sticks, a faint green film.
  vec3 d = mix(C_DAMP, c * vec3(0.92, 0.88, 0.82), 0.45) * 0.55;
  float film = smoothstep(0.1, 0.6, txFbm(uv, vec2(3.0, 2.0), 4, 0.5, 91)) * (1.0 - exposed * 0.6);
  d = mix(d, C_ALGAE * 0.7, film * 0.35);
  float wetSand = txSat(sandAmt * 1.4 + 0.25 * smoothstep(0.2, 0.7, txFbm(uv, vec2(4.0, 2.0), 3, 0.5, 92)));
  d = mix(d, C_SAND_WET * (0.75 + 0.4 * grains), wetSand * 0.6 * (1.0 - hole));
  c = d;
  rough = mix(0.5, 0.68, exposed) + 0.15 * wetSand;
#endif
  // Specular. Sand-scoured latewood crests are polished: a sheen along the
  // fibres (anisotropy, direction = the grain streamlines, tangent to the
  // level sets of psi). Salt crystals on the high points glint.
  vec2 e = vec2(1.0 / uRes.x, 0.0);
  vec2 gpsi = vec2(grainPsi(uv + e.xy) - grainPsi(uv - e.xy), grainPsi(uv + e.yx * uRes.x / uRes.y) - grainPsi(uv - e.yx * uRes.x / uRes.y)) / uSize;
  o.aniso = normalize(vec2(gpsi.y, -gpsi.x) * sign(gpsi.y + 1e-6));
  o.anisoStrength = (0.25 + 0.45 * exposed * ridge) * (1.0 - ck);
  o.f0 = 0.04;
  // Salt crystals crust the exposed latewood crests in patches (wind-dried
  // spray); sand grains lodged in hollows glint too; polished crests a little.
  float crust = smoothstep(-0.1, 0.35, txFbm(uv, vec2(6.0, 3.0), 4, 0.5, 86));
  float saltSpark = crust * smoothstep(0.35, 0.8, exposed) * (0.4 + 0.6 * ridge);
  o.sparkle = txSat(0.9 * saltSpark + 0.6 * sandAmt + 0.12 * ridge * exposed) * (1.0 - hole) * (1.0 - ck);
  // Fibre sheen: strongest on the sand-polished crests, none in checks and holes.
  o.sheen = (0.3 + 0.4 * exposed * ridge) * (1.0 - ck) * (1.0 - hole);
#ifdef DAMP
  // Damp, not wet: a thin discontinuous water film in the hollows and on wet sand.
  o.coat = txSat(0.25 + 0.6 * (1.0 - exposed)) * 0.6;
  o.coatRough = 0.18;
  o.sparkle = wetSand * 0.35;
  o.sheen *= 0.4;
  o.anisoStrength *= 0.5;
#endif
  o.albedo = c;
  o.rough = rough;
}
#endif
`,I1={name:"driftwood",description:"Bleached driftwood, side grain: latewood ridges, checks, borer holes, sand in crevices, salt-whitened highs",size:[1.6,.8],res:[1536,768],heightScale:.012,aoRadius:.008,curvRadius:.0025,anisotropy:!0,glint:{facets:.5,spread:.4,tolerance:.035,coverage:.25,f0:.045},glsl:O1,variants:[{name:"driftwood-damp",description:"Driftwood, damp underside: same relief, darker, wet sand, faint algae film",defines:{DAMP:1}}]}});var wd={};ha(wd,{default:()=>V1});var U1,V1,bd=Xt(()=>{It();Ca();U1=`
${nt}
#define C_GREY ${he("#B9B5AD")}
#define C_SAP ${he("#C2B8A4")}
#define C_HEART ${he("#A08268")}
#define C_CHECK ${he("#2E2822")}
#define C_ROT ${he("#6A584A")}
#define C_ROT_PALE ${he("#C4B9A3")}
#define C_ZONE ${he("#1C1714")}
const vec2 PITH = vec2(0.525, 0.482);
const float EDGE = 0.4;   // bark radius, metres

// Ring coordinate: whole numbers are ring boundaries. Rings are wider near
// the pith, eccentric (compression side narrower) and wavy.
float ringCoord(vec2 uv, out float r, out float th) {
  vec2 d = (uv - PITH) * uSize;
  r = length(d); th = atan(d.y, d.x);
  float rr = r * (1.0 + 0.08 * cos(th - 0.6)) + 0.005 * txFbm(uv, vec2(3.0), 4, 0.5, 7) + 0.0012 * txFbm(uv, vec2(14.0), 3, 0.5, 8);
  float R = 330.0 * pow(max(rr, 0.0), 1.15);
  return R + 1.4 * txFbm(vec2(rr * 5.0, 0.37), vec2(8.0, 1.0), 3, 0.5, 9);
}

// Radial checks: depth (m); mask = 1 in the opening.
float checks(float r, float th, inout float mask) {
  float texel = uSize.x / uRes.x;
  float depth = 0.0;
  const float NS = 30.0;
  float a = th / TX_TAU * NS;
  float s0 = floor(a);
  for (int i = -1; i <= 1; i++) {
    float s = s0 + float(i);
    int si = int(mod(s, NS));
    vec3 h = txHash3(ivec2(si, 3), 101);
    bool major = si == 4 || si == 14;
    if (!major && h.x > 0.5) continue;
    float tk = (s + 0.2 + 0.6 * h.y) / NS * TX_TAU;
    float rin = major ? 0.02 + 0.03 * h.z : 0.14 + 0.22 * h.z;
    if (r < rin) continue;
    float t = min((r - rin) / (EDGE - rin), 1.6);
    float dth = th - tk; dth = atan(sin(dth), cos(dth));
    float off = r * sin(dth) + 0.0025 * t * sin(r * 70.0 + h.y * 20.0) + 0.0008 * sin(r * 300.0 + h.z * 9.0);
    float wmax = major ? 0.009 + 0.004 * h.y : 0.0012 + 0.0022 * h.y;
    float w = wmax * pow(t, 0.9);
    float we = max(w, 1.5 * texel);
    float x = abs(off) / (0.5 * we);
    float dmax = major ? 0.012 : 0.004 + 0.004 * h.x;
    depth = max(depth, dmax * (0.3 + 0.7 * t) * (w / we) * txSat(1.0 - x) + 0.15 * dmax * t * pow(txSat(1.0 - x / 3.0), 2.0));
    mask = max(mask, smoothstep(1.1, 0.5, x) * (w / we));
  }
  // Star check at the pith: short splits, widest at the centre.
  for (int k = 0; k < 4; k++) {
    vec3 h = txHash3(ivec2(k, 9), 103);
    float rmax = 0.04 + 0.07 * h.x;
    if (r > rmax) continue;
    float dth = th - (float(k) * 1.5708 + h.y); dth = atan(sin(dth), cos(dth));
    float w = 0.003 * (1.0 - r / rmax) * (0.5 + 0.5 * h.z);
    float we = max(w, 1.5 * texel);
    float x = abs(r * sin(dth)) / (0.5 * we);
    if (abs(dth) < 1.5) {
      depth = max(depth, 0.007 * (w / we) * txSat(1.0 - x));
      mask = max(mask, smoothstep(1.1, 0.5, x) * (w / we));
    }
  }
  return depth;
}

// Decay: heart rot around the pith and scattered pockets (0..1), and the
// field whose level set draws the black zone lines.
float decay(vec2 uv, float r, out float field) {
  field = txFbm(uv, vec2(4.0), 5, 0.5, 31) + 0.25 * txFbm(uv, vec2(16.0), 3, 0.5, 32);
  float heart = smoothstep(0.09, 0.03, r) * smoothstep(-0.25, 0.1, field + 0.1);
  float pockets = smoothstep(0.46, 0.58, field) * smoothstep(0.05, 0.12, r);
  return txSat(max(heart, pockets));
}

#ifdef TX_STAGE_HEIGHT
vec4 txHeight(vec2 uv) {
  float r, th;
  float R = ringCoord(uv, r, th);
  float ph = fract(R);
  float late = smoothstep(0.62, 0.78, ph) * (1.0 - smoothstep(0.9, 1.0, ph));
  float lh = txHash1(ivec2(int(floor(R)), 1), 11);
  float grain = (late * (0.5 + 0.5 * lh) - 0.4) * 0.0009;
  float fib = txFbm(uv, vec2(160.0), 2, 0.5, 21) * 0.00012;
  float und = txFbm(uv, vec2(2.0), 4, 0.5, 41) * 0.0018 - 0.003 * smoothstep(EDGE - 0.04, EDGE + 0.04, r);
  float field;
  float rot = decay(uv, r, field);
  float rotH = -rot * (0.004 + 0.002 * txFbm(uv, vec2(40.0), 3, 0.6, 33)) + rot * txFbm(uv, vec2(64.0, 64.0), 2, 0.5, 34) * 0.0008;
  float ck = 0.0;
  float d = checks(r, th, ck);
  float h = grain * (1.0 - 0.7 * rot) + fib + und + rotH - d;
  return vec4(0.5 + h / uHeightScale, ck, rot, late);
}
#endif

#ifdef TX_STAGE_SURFACE
void txSurface(vec2 uv, TxGeo g, inout TxOut o) {
  float ck = g.aux.x, rot = g.aux.y, late = g.aux.z;
  float r, th;
  float R = ringCoord(uv, r, th);
  float field;
  decay(uv, r, field);
  // Weathered grey outside, sapwood paler band, browner heartwood inside.
  float heart = smoothstep(0.3, 0.16, r);
  vec3 c = mix(C_GREY, C_SAP, 0.35 * smoothstep(0.38, 0.3, r));
  c = mix(c, C_HEART, heart * 0.55);
  c *= 1.0 + 0.12 * txFbm(uv, vec2(3.0), 4, 0.5, 51);
  // Latewood bands darker, varying ring to ring.
  float lh = txHash1(ivec2(int(floor(R)), 1), 11);
  c *= mix(1.06, 0.6 + 0.15 * lh, late);
  // Exposed high points bleach.
  c = mix(c, c * 1.15 + 0.03, txSat(g.convex * 3.0) * 0.5);
  // Decay: dark brown, fibrous, with pale white-rot flecks and zone lines.
  float flecks = smoothstep(0.35, 0.6, txFbm(uv, vec2(48.0), 3, 0.5, 52));
  vec3 rc = mix(C_ROT, C_ROT_PALE, flecks * 0.45) * (0.85 + 0.3 * txFbm(uv, vec2(90.0), 2, 0.5, 53));
  c = mix(c, rc, rot * 0.85);
  float zone = 1.0 - smoothstep(0.0, 0.012, abs(field - 0.44));
  zone = max(zone, (1.0 - smoothstep(0.0, 0.01, abs(field - 0.05))) * smoothstep(0.14, 0.06, r));
  c = mix(c, C_ZONE, zone * 0.8 * smoothstep(0.05, 0.12, r + 0.05));
  // Checks: dark, partly filled with sand.
  float cav = txCavity(uv, 0.004);
  float sandAmt = txSat(smoothstep(0.0006, 0.003, cav) * (0.4 + 0.8 * txFbm(uv, vec2(6.0), 3, 0.5, 54)));
  c = mix(c, C_CHECK, ck * 0.9);
  c = mix(c, C_SAND_DRY * (0.7 + 0.5 * txSat(0.5 + txFbm(uv, vec2(220.0), 2, 0.6, 55))), sandAmt * (0.25 + 0.6 * ck));
  o.albedo = c;
  o.rough = mix(0.86, 0.78, late * (1.0 - rot));
  o.rough = mix(o.rough, 0.95, max(rot, max(ck, sandAmt * 0.7)));
  o.ao = 1.0 - 0.6 * ck - 0.25 * rot;
  // Specular: end grain is open pores, isotropic and dull; rot is matte with
  // a lower F0; sand grains in the cracks glint a little.
  o.f0 = mix(0.04, 0.032, rot);
  o.sparkle = sandAmt * (0.25 + 0.5 * ck) * (1.0 - rot);
}
#endif
`,V1={name:"driftwood-end",description:"Driftwood end grain disc (not tileable): eccentric growth rings, radial and star checks, decay pockets with zone lines, sand in cracks",size:[.8,.8],res:[1024,1024],heightScale:.016,aoRadius:.008,curvRadius:.003,tileable:!1,glint:{coverage:.2},glsl:U1}});var yd={};ha(yd,{default:()=>q1});var $1,q1,_d=Xt(()=>{It();Ca();$1=`
${nt}
#define C_PLAG ${he("#C8C6BE")}
#define C_QTZ ${he("#6E6F70")}
#define C_KFS ${he("#C6BBB0")}
#define C_MAFIC ${he("#1F1E1D")}
#define C_GRIME ${he("#77716A")}
#define C_CRUST ${he("#A9AC9A")}
#define C_BARNACLE ${he("#D6D2C6")}
#define C_VERRUCARIA ${he("#1B1B19")}

// Joint network: a few warped, straight-ish fractures.
// Returns the joint's strength (0 where a crack dies out along its length).
float joints(vec2 uv, out float edge) {
  vec2 w = txWarp(uv, vec2(3.0), 0.02, 3, 7);
  TxCell j = txVoronoiEdge(w, vec2(2.0), 0.95, 3);
  edge = j.edge / 2.0 * uSize.x;   // metres to the nearest joint
  return smoothstep(-0.15, 0.25, txFbm(uv, vec2(4.0), 3, 0.5, 8));
}

float txErosionInit(vec2 uv) {
  vec2 w = txWarp(uv, vec2(2.0), 0.06, 3, 5);
  float base = txFbm(w, vec2(2.0), 6, 0.5, 1) * 0.5 + 0.5;
  float ridge = txRidged(w, vec2(3.0), 4, 0.5, 2);
  float e; float js = joints(uv, e);
  float groove = (1.0 - smoothstep(0.0, 0.04, e)) * js;
  return 0.6 * base + 0.3 * ridge - 0.2 * groove;
}

// Crystal mosaic: class 0 plagioclase, 1 quartz, 2 K-feldspar, 3 mafic.
// Returns the class; shade is a per-crystal value in [0,1); edge in metres.
float crystal(vec2 uv, out float shade, out float edge) {
  vec2 w = txWarp(uv, vec2(16.0), 0.004, 2, 11);
  TxCell g = txVoronoi(w, vec2(170.0), 1.0, 12);
  shade = fract(g.id * 13.7);
  edge = g.edge / 170.0 * uSize.x;
  float id = g.id;
  float cls = id < 0.5 ? 0.0 : id < 0.8 ? 1.0 : 2.0;
  // Biotite and hornblende: smaller flakes and prisms, loosely clustered.
  float clot = txFbm(uv, vec2(20.0), 3, 0.5, 14);
  TxCell m = txVoronoi(txWarp(uv, vec2(32.0), 0.002, 2, 13), vec2(360.0), 1.0, 17);
  float mr = 0.32 + 0.25 * fract(m.id * 3.9);
  if (m.id < 0.2 + 0.25 * smoothstep(-0.2, 0.4, clot) && m.f1 < mr) { cls = 3.0; shade = fract(m.id * 5.7); edge = min(edge, (mr - m.f1) / 360.0 * uSize.x); }
  // Larger K-feldspar phenocrysts, 1-3 cm.
  TxCell p = txVoronoi(txWarp(uv, vec2(8.0), 0.006, 2, 15), vec2(36.0), 0.9, 16);
  float r = 0.004 + 0.009 * fract(p.id * 5.3);
  vec2 dm = p.toF1 / 36.0 * uSize;
  // Rectangular-ish (tabular) crystals, randomly oriented.
  float a = p.id * 31.4;
  vec2 q = mat2(cos(a), sin(a), -sin(a), cos(a)) * dm;
  float box = max(abs(q.x) / 1.6, abs(q.y)) / r;
  if (p.id < 0.2 && box < 1.0) { cls = 2.0; shade = 0.5 + 0.5 * fract(p.id * 9.1); edge = min(edge, (1.0 - box) * r); }
  return cls;
}

// Shallow salt-weathering pits: depth (m).
float pits(vec2 uv) {
  float zone = smoothstep(0.0, 0.5, txFbm(uv, vec2(3.0), 3, 0.5, 21));
  TxCell c = txVoronoi(uv, vec2(14.0), 0.9, 22);
  float r = 0.012 + 0.02 * fract(c.id * 3.7);
  float d = length(c.toF1 / 14.0 * uSize) / r;
  return c.id < 0.6 * zone ? 0.006 * (1.0 - d * d) * step(d, 1.0) : 0.0;
}

#ifdef TX_STAGE_HEIGHT
vec4 txHeight(vec2 uv) {
  vec4 er = txEroded(uv);
  float macro = er.x * 0.035;
  float shade, cedge;
  float cls = crystal(uv, shade, cedge);
  // Grain relief: quartz proud, biotite pitted, grain boundaries etched.
  float grain = (cls == 1.0 ? 0.00035 : cls == 3.0 ? -0.0004 : 0.0) + 0.00012 * shade;
  grain -= 0.00025 * (1.0 - smoothstep(0.0, 0.0006, cedge));
  float je; float js = joints(uv, je);
  float crack = (1.0 - smoothstep(0.0, 0.0015, je)) * js;
  float h = macro + grain - pits(uv) - 0.004 * crack;
  return vec4(0.5 + (h - 0.0175) / uHeightScale, cls + 0.9 * shade, er.w, crack);
}
#endif

#ifdef TX_STAGE_SURFACE
void txSurface(vec2 uv, TxGeo g, inout TxOut o) {
  float cls = floor(g.aux.x), shade = fract(g.aux.x) / 0.9;
  float flow = txSat(g.aux.y * FLOW_GAIN);
  float crack = g.aux.z;
  vec3 c = cls == 0.0 ? C_PLAG : cls == 1.0 ? C_QTZ : cls == 2.0 ? C_KFS : C_MAFIC;
  c *= 0.85 + 0.3 * shade;
  float rough = cls == 1.0 ? 0.45 : cls == 3.0 ? 0.6 : 0.72;
  // Weathering dulls the crystals toward buff grime; strongest in hollows.
  float weather = txSat(0.45 + 0.8 * txFbm(uv, vec2(3.0), 5, 0.5, 31) - 3.0 * g.convex);
  c = mix(c, C_ROCK_WARM * (0.75 + 0.25 * shade), 0.15 * weather);
  c = mix(c, C_GRIME, 0.22 * weather);
  c *= 0.92;
  // Iron staining along the flow paths.
  c *= mix(vec3(1.0), vec3(0.85, 0.72, 0.58), 0.6 * flow);
  // Joints: dark, dirt-filled.
  c = mix(c, C_ROCK_DARK * 0.4, crack * 0.8);
  rough = mix(rough, 0.85, 0.5 * weather);
  o.ao = 1.0 - 0.5 * crack;
  float hm = (g.h - 0.5) * uHeightScale;
  float exposed = txSat(0.5 + 6.0 * g.convex) * smoothstep(-0.01, 0.01, hm);
#ifndef WET
  // Orange Xanthoria rosettes with lobed margins, on exposed highs.
  // Colonies cluster where birds perch: a low-frequency density field.
  float colony = smoothstep(-0.15, 0.3, txFbm(uv, vec2(2.0), 3, 0.5, 40)) * (0.35 + 0.65 * exposed);
  TxCell L = txVoronoi(uv, vec2(16.0), 0.95, 41);
  float lr = 0.006 + 0.03 * pow(fract(L.id * 7.7), 2.0);
  vec2 ld = L.toF1 / 16.0 * uSize;
  float lobe = 1.0 + 0.35 * txFbm(uv, vec2(96.0), 3, 0.55, 42);
  float inLich = 1.0 - smoothstep(0.9, 1.0, length(ld) / (lr * lobe));
  float orange = inLich * step(L.id, 1.1 * colony);
  // Older colonies die back in the centre.
  orange *= 1.0 - 0.7 * smoothstep(0.45, 0.25, length(ld) / lr) * step(0.75, fract(L.id * 11.3));
  vec3 lc = C_LICHEN_O * (0.85 + 0.3 * txFbm(uv, vec2(256.0), 2, 0.5, 43));
  // Darker apothecia dots toward the centre.
  float apo = step(0.55, txFbm(uv, vec2(320.0), 1, 0.5, 44)) * smoothstep(0.7, 0.2, length(ld) / lr);
  lc = mix(lc, lc * vec3(0.75, 0.55, 0.35), apo);
  c = mix(c, lc, orange);
  // Black crusts and pale grey-green crustose dots.
  float black = smoothstep(0.32, 0.45, txFbm(uv, vec2(6.0), 5, 0.6, 45)) * (0.3 + 0.7 * exposed);
  c = mix(c, C_LICHEN_B, black * 0.8 * (1.0 - orange));
  TxCell D = txVoronoi(uv, vec2(40.0), 0.9, 46);
  float dot1 = (1.0 - smoothstep(0.7, 1.0, D.f1 / (0.2 + 0.3 * fract(D.id * 5.0)))) * step(D.id, 0.3);
  c = mix(c, C_CRUST * (0.9 + 0.2 * shade), dot1 * 0.8 * (1.0 - orange));
  rough = mix(rough, 0.88, max(orange, max(black, dot1)));
  // Specular: biotite cleavage flakes are the mirrors; a few fresh quartz
  // faces and feldspar cleavages flash too, plagioclase barely. Grime and
  // lichen kill the glints, so they cluster on fresh, exposed crystals
  // instead of glittering uniformly.
  float lich = max(orange, max(black * 0.8, dot1));
  float fresh = mix(0.45, 1.0, (1.0 - smoothstep(0.2, 0.8, weather)) * (0.5 + 0.5 * exposed));
  o.f0 = mix(cls == 3.0 ? 0.05 : 0.045, 0.03, max(lich, 0.5 * weather));
  o.sparkle = (cls == 3.0 ? 1.0 : cls == 1.0 ? 0.35 : cls == 2.0 ? 0.15 : 0.08) * fresh * (1.0 - lich) * (1.0 - crack);
#else
  // Intertidal: wet rock, algae film in hollows and along flow paths, black
  // Verrucaria patches, barnacle clusters.
  float porous = 0.4;
  float hollow = txSat(0.5 - 10.0 * g.convex);
  // A soft green-brown film that collects in hollows and along runnels.
  float film = txSat(0.35 * hollow + 0.9 * flow + 0.45 * txFbm(uv, vec2(3.0), 5, 0.5, 51) + 0.15);
  film = smoothstep(0.25, 0.85, film);
  float fil = 0.75 + 0.5 * txFbm(uv, vec2(12.0, 96.0), 3, 0.5, 52);
  vec3 algaeC = mix(C_ALGAE, C_ALGAE * vec3(0.8, 1.05, 0.7), txSat(0.5 + txFbm(uv, vec2(6.0), 3, 0.5, 56)));
  c = mix(c, algaeC * fil, film * 0.8);
  // Verrucaria: thin tar-black crust, fuzzy-edged, on the drier exposed rock.
  float verr = smoothstep(0.2, 0.55, txFbm(uv, vec2(4.0), 6, 0.6, 53) + 0.3 * exposed) * (1.0 - film);
  c = mix(c, C_VERRUCARIA, verr * 0.75);
  // Barnacle clusters on exposed highs: white cones, dark opercula.
  float cluster = smoothstep(-0.2, 0.2, txFbm(uv, vec2(5.0), 4, 0.5, 54)) * smoothstep(0.05, 0.5, exposed) * (1.0 - film);
  TxCell B = txVoronoi(uv, vec2(80.0), 0.8, 55);
  float br = 0.3 + 0.18 * fract(B.id * 3.3);
  float bd = B.f1 / br;
  float barn = step(B.id, cluster) * (1.0 - smoothstep(0.85, 1.0, bd));
  vec3 bc = mix(C_BARNACLE * (0.85 + 0.2 * fract(B.id * 7.0)), C_ROCK_DARK * 0.35, smoothstep(0.42, 0.28, bd));
  c = mix(c, bc, barn);
  o.ao *= 1.0 - 0.35 * barn * smoothstep(0.42, 0.28, bd);
  float algae = film;
  // Wet darkening (as txWet in sample.glsl.js; not part of the bake toolkit).
  float wet = 1.0 - barn * 0.7;
  c *= mix(1.0, mix(0.85, 0.35, porous), wet);
  rough = mix(rough, mix(0.08, 0.35, porous), wet * 0.85);
  rough = mix(rough, 0.32, algae);
  rough = mix(rough, 0.7, barn);   // chalky shells
  // Water film as clearcoat: pooled and glassy in hollows and runnels, thin
  // and broken (rougher, partial) over exposed highs, almost gone on the
  // barnacle shells, which drain and dry first. Under water the mineral
  // interface reflects less (F0 ~0.02); a few glints survive where the film
  // is thin over fresh crystals.
  float pool = txSat(max(hollow, flow) * 1.2);
  o.coat = mix(0.65, 1.0, pool) * mix(1.0, 0.15, barn) * (1.0 - 0.25 * verr);
  o.coatRough = mix(mix(0.13, 0.03, pool), 0.06, algae * (1.0 - pool));
  o.f0 = 0.02;
  o.sparkle = 0.25 * (cls == 3.0 ? 1.0 : cls == 1.0 ? 0.3 : 0.05) * (1.0 - pool) * (1.0 - film) * (1.0 - barn);
#endif
  o.albedo = c;
  o.rough = rough;
}
#endif
`,q1={name:"granite",description:"Granodiorite: crystal speckle, joints, eroded rills and rounding, salt pits, orange and black lichen",size:[1,1],res:[1024,1024],heightScale:.05,aoRadius:.02,curvRadius:.01,defines:{FLOW_GAIN:"1.0"},erosion:{scale:.5,iterations:60,dt:.08,relief:24,capacity:2},glint:{facets:.8,spread:.3,tolerance:.03,coverage:.3,f0:.05},glsl:$1,variants:[{name:"granite-wet",description:"Intertidal granodiorite: wet, algae film, black Verrucaria, barnacles",defines:{WET:1}}]}});var Ed={};ha(Ed,{default:()=>K1});var j1,K1,Sd=Xt(()=>{It();Ca();j1=`
${nt}
#define C_STRAW ${he("#D6C79C")}
#define C_WEATHERED ${he("#9C8E72")}
const float N_BLADES = 8.0;

// Blade frame at uv: x across the blade in -1..1 (|x| > 1 outside), tip
// fade, blade index and its hash.
struct Blade { float x; float inside; float idx; vec3 h; float v; };
Blade blade(vec2 uv) {
  Blade b;
  b.idx = floor(uv.x * N_BLADES);
  b.h = txHash3(ivec2(int(b.idx), 3), 17);
  float lx = fract(uv.x * N_BLADES) - 0.5;                 // column units
  float v = uv.y;
  float vEnd = b.h.y < 0.3 ? 0.72 + 0.2 * b.h.z : 0.995;   // some tips broken off
  b.v = v / vEnd;
  float w0 = 0.26 + 0.1 * b.h.x;
  float taper = b.h.y < 0.3 ? 1.0 - 0.35 * b.v : pow(max(0.0, 1.0 - pow(b.v, 2.2)), 0.7);
  float w = w0 * taper * smoothstep(-0.02, 0.03, v);
  float bend = (b.h.z - 0.5) * 0.24;
  float xc = bend * v * v;
  b.x = (lx - xc) / max(w, 1e-4);
  float px = 1.0 / (uRes.x / N_BLADES);                     // one texel in column units
  b.inside = txSat((1.0 - abs(b.x)) * w / px + 0.5) * step(b.v, 1.0) * step(0.0, v);
  if (b.h.y < 0.3) b.inside *= txSat((1.0 - b.v) * vEnd * uRes.y * 0.5 + 0.5);
  return b;
}

#ifdef TX_STAGE_HEIGHT
vec4 txHeight(vec2 uv) {
  Blade b = blade(uv);
  float ax = min(abs(b.x), 1.0);
  // Channelled blade: margins curl up, a groove along the midrib, fine veins.
  float h = 0.5 + 0.25 * ax * ax - 0.06 * (1.0 - smoothstep(0.0, 0.12, ax));
  h -= 0.03 * pow(abs(cos(ax * 3.14159 * 4.5)), 6.0);
  return vec4(mix(0.5, h, b.inside), b.inside, 0.0, 0.0);
}
#endif

#ifdef TX_STAGE_SURFACE
void txSurface(vec2 uv, TxGeo g, inout TxOut o) {
  Blade b = blade(uv);
  float id = b.idx;
  float v = clamp(b.v, 0.0, 1.0);
  float ax = min(abs(b.x), 1.0);
  vec3 base, mid, tip;
  // Physical albedo: dry blades ~0.25-0.4 luminance, green bases ~0.1.
  if (id < 4.0) { base = C_GRASS_TAN * 0.85; mid = C_GRASS_GOLD * 0.85; tip = C_STRAW * 0.65; }
  else if (id < 6.0) { base = C_GRASS_G1 * 0.42; mid = C_GRASS_G2 * 0.55; tip = C_GRASS_GOLD * 0.8; }
  else { base = C_WEATHERED * 0.95; mid = C_GRASS_TAN * 0.8; tip = C_WEATHERED; }
  vec3 c = v < 0.45 ? mix(base, mid, v / 0.45) : mix(mid, tip, (v - 0.45) / 0.55);
  c *= 0.9 + 0.2 * b.h.x;
  // Streaks along the blade, pale midrib, darker veins, a few fungal specks.
  c *= 1.0 + 0.12 * txFbm(vec2(b.x * 0.05 + id * 0.13, uv.y), vec2(8.0, 6.0), 2, 0.5, 21);
  c = mix(c, c * 1.25, 1.0 - smoothstep(0.0, 0.1, ax));
  c *= 1.0 - 0.12 * pow(abs(cos(ax * 3.14159 * 4.5)), 6.0);
  TxCell sc = txVoronoi(uv, vec2(64.0, 160.0), 0.9, 23);
  float speck = step(sc.id, 0.1) * smoothstep(0.38, 0.22, sc.f1) * step(5.5, id);
  c = mix(c, c * 0.45, speck * 0.8);
  // Edges darker and drier.
  c *= 1.0 - 0.15 * smoothstep(0.7, 1.0, ax);
  o.albedo = c;
  o.rough = id >= 4.0 && id < 6.0 ? mix(0.5, 0.65, v) : 0.68;
  o.ao = b.inside;   // alpha (aoStrength 0)
  // Waxy cuticle: specular stretched across the blade by its parallel veins
  // (anisotropy along v, the blade's length) and a cuticle sheen, stronger on
  // the living green bases.
  float green = (id >= 4.0 && id < 6.0) ? 1.0 - v : 0.0;
  o.f0 = 0.04;
  o.aniso = vec2(0.0, 1.0);
  o.anisoStrength = 0.5 + 0.2 * green;
  o.sheen = 0.3 + 0.3 * green;
}
#endif
`,K1={name:"grass-blade",description:"Dry grass blade atlas: 8 blades (base v=0, tip v=1), veins, midrib; A.a = alpha",size:[.08,.5],res:[256,1024],heightScale:8e-4,aoRadius:5e-4,curvRadius:3e-4,aoStrength:0,tileable:!1,glsl:j1,anisotropy:!0}});var Td={};ha(Td,{default:()=>Y1});var X1,Y1,Rd=Xt(()=>{It();Ca();X1=`
${nt}
#define C_LEAF_BASE ${he("#8E9A4C")}
#define C_GLAUCOUS ${he("#8A9C70")}
#define C_LEAF_LIGHT ${he("#9AB04C")}
#define C_DEAD ${he("#8C6E44")}
#define C_DEAD_D ${he("#5A4630")}
#define C_LITTER ${he("#3A3024")}
const float CELLS = 12.0;     // shoot tips per metre per layer
const int LAYERS = 4;
const float LAYER_DZ = 0.007; // m between layers (a narrow band keeps displacement usable)

// Top-most leaf at uv: (height m or -1, along-leaf 0..1, leaf hash, layer
// 0..1; dead leaves get layer -0.5). Also returns |across| / half-width.
vec4 iceLeaves(vec2 uv, out float across) {
  float best = -1.0, bx = 0.0, bh = 0.0, bl = -1.0;
  across = 1.0;
  for (int L = 0; L < LAYERS; L++) {
    vec2 a = uv * CELLS + txHash2(ivec2(L, 3), 5) * CELLS;
    ivec2 c = ivec2(floor(a));
    for (int j = -2; j <= 2; j++) for (int i = -2; i <= 2; i++) {
      ivec2 cc = c + ivec2(i, j);
      ivec2 wc = txWrap(cc, ivec2(int(CELLS)));
      vec3 h = txHash3(wc, 10 + L * 7);
      vec3 h2 = txHash3(wc, 11 + L * 7);
      vec2 node = vec2(cc) + 0.1 + 0.8 * h.xy;
      vec2 rel = (a - node) / CELLS * uSize.x;
      if (dot(rel, rel) > 0.01) continue;
      bool dead = L == 0 && h2.z < 0.55;
      // Shoots trail in runs: orientation follows a slowly varying field, with spread.
      vec2 nodeUv = (node - txHash2(ivec2(L, 3), 5) * CELLS) / CELLS;
      float ang = txFbm(nodeUv, vec2(3.0, 3.0), 2, 0.5, 70 + L) * 5.0 + (h.z - 0.5) * 2.4;
      // A shoot tip seen from above: an older pair and a younger, shorter,
      // more upright pair at right angles (decussate), splayed a little.
      for (int k = 0; k < 4; k++) {
        if (dead && k > 1) break;
        float young = k > 1 ? 1.0 : 0.0;
        float th = ang + float(k & 1) * (3.14159 + (h2.x - 0.5) * 0.9) + young * (1.5708 + (h2.z - 0.5) * 0.6);
        vec2 dir = vec2(cos(th), sin(th));
        // Projected (foreshortened) length: the leaves angle up 30-60 degrees.
        float Lk = (0.055 + 0.03 * fract(h2.y * 7.0 + float(k) * 0.37)) * (1.0 - 0.3 * young) * (dead ? 1.3 : 1.0);
        float W = (0.017 + 0.006 * fract(h2.y * 13.0 + float(k) * 0.61)) * (1.0 - 0.1 * young);
        if (dead) { W *= 0.8; }
        float s = dot(rel, dir);
        if (s <= 0.0 || s >= Lk) continue;
        float x = s / Lk;
        // Bend sideways along the leaf (curved fingers).
        float t = dot(rel, vec2(-dir.y, dir.x)) - (fract(h2.x * 5.0 + float(k) * 0.5) - 0.5) * 0.45 * Lk * x * x;
        float wd = 0.5 * W * pow(sin(3.14159 * min(x * 0.8 + 0.2, 1.0)), 0.3);
        float q = abs(t) / wd;
        if (q >= 1.0) continue;
        // Sharp keel with plump, slightly convex faces (about as thick as
        // wide); tips curve up. The leaf's own elevation eases off toward its
        // edges so overlaps step down gently instead of in cliffs.
        float thick = W * (dead ? 0.2 : 0.55) * (1.0 - pow(q, 1.6)) * (1.0 - pow(x, 5.0));
        float lift = float(L) * LAYER_DZ + 0.003 * h2.z + x * x * Lk * (dead ? 0.03 : 0.25 + 0.15 * young) + 0.004 * young;
        float z = lift * (0.6 + 0.4 * smoothstep(1.0, 0.45, q)) + thick;
        if (z > best) { best = z; bx = x; bh = fract(h.x * 17.0 + float(k) * 0.29); bl = dead ? -0.5 : float(L) / float(LAYERS - 1); across = q; }
      }
    }
  }
  return vec4(best, bx, bh, bl);
}

#ifdef TX_STAGE_HEIGHT
vec4 txHeight(vec2 uv) {
  float q;
  vec4 lf = iceLeaves(uv, q);
  float ground = 0.003 * txFbm(uv, vec2(32.0, 32.0), 3, 0.5, 41);
  float h = lf.x < 0.0 ? ground : max(lf.x, ground);
  // aux: along-leaf position, leaf hash, layer (-1 litter, -0.5 dead leaf).
  return vec4(h / uHeightScale, lf.x < 0.0 ? 0.0 : lf.y, lf.z, lf.x < 0.0 ? -1.0 : lf.w);
}
#endif

#ifdef TX_STAGE_SURFACE
void txSurface(vec2 uv, TxGeo g, inout TxOut o) {
  float x = g.aux.x, lh = g.aux.y, layer = g.aux.z;
  // Sun-stressed patches flush red-bronze.
  float stress = smoothstep(0.2, 0.6, txFbm(uv, vec2(3.0, 3.0), 4, 0.5, 61));
  vec3 c;
  if (layer < -0.75) {
    c = C_LITTER * (0.6 + 0.5 * txSat(0.5 + txFbm(uv, vec2(64.0, 64.0), 2, 0.5, 62)));
    o.rough = 0.95;
  } else if (layer < 0.0) {
    c = mix(C_DEAD, C_DEAD_D, lh) * 0.8 * (0.85 + 0.3 * txSat(0.5 + txFbm(uv, vec2(200.0, 200.0), 2, 0.5, 63)));
    o.rough = 0.85;
  } else {
    // Fresh succulent leaves are dark (albedo luminance ~0.1); under a low
    // sun their brightness comes from the waxy cuticle (clearcoat), not albedo.
    vec3 body = mix(C_ICE_G * 0.62, C_LEAF_LIGHT * 0.3, 0.3 + 0.5 * lh);
    body = mix(body, C_GLAUCOUS * 0.4, 0.25 * fract(lh * 7.3));
    c = mix(C_LEAF_BASE * 0.42, body, smoothstep(0.0, 0.3, x));
    // Red tips, and the whole leaf reddening where stressed.
    float tip = smoothstep(0.78 - 0.25 * stress, 1.0, x) * (0.45 + 0.55 * fract(lh * 3.7));
    c = mix(c, mix(C_ICE_G * 0.6, C_ICE_R * 0.8, 0.6), stress * (0.3 + 0.4 * fract(lh * 11.1)));
    c = mix(c, C_ICE_R * 0.8, tip);
    c *= 0.9 + 0.2 * fract(lh * 29.0);
    // Lower layers sit in the canopy's shade: darker and yellower.
    c = mix(c * vec3(0.8, 0.85, 0.65), c, layer);
    o.rough = 0.5;
    o.coat = 0.45 + 0.2 * layer + 0.05 * fract(lh * 5.3);
    o.coatRough = 0.3 + 0.08 * fract(lh * 13.7);
    o.f0 = 0.04;
  }
  o.albedo = c;
  o.ao = layer < -0.75 ? 0.45 : mix(0.55, 1.0, txSat(layer));
}
#endif
`,Y1={name:"iceplant",description:"Ice plant mat (Carpobrotus): overlapping triangular finger leaves, red tips and stressed patches, dead leaves and litter beneath",size:[1,1],res:[1024,1024],heightScale:.05,aoRadius:.025,curvRadius:.004,glsl:X1}});var Md={};ha(Md,{default:()=>Q1});var Ad,Q1,Cd=Xt(()=>{Ca();It();Ad=`
${nt}
#define C_KELP ${he("#4E3F1E")}
#define C_KELP_DARK ${he("#2C2414")}
#define C_KELP_EDGE ${he("#7A6A30")}
#define C_KELP_BLEACH ${he("#8E8256")}
#define C_SCUFF ${he("#8A7A58")}

float edgeDist(vec2 uv) { return min(uv.y, 1.0 - uv.y); }   // 0 at the blade edges

// Sand grains stuck to the surface: mask and grain id.
float stuckSand(vec2 uv, vec2 cells, float amount, out float id) {
  TxCell c = txVoronoi(uv, cells, 0.9, 61);
  id = c.id;
  float patchy = txSat(0.5 + txFbm(uv, vec2(4.0, 2.0), 3, 0.5, 62));
  return step(c.id, amount * patchy) * smoothstep(0.42, 0.25, c.f1);
}

#ifdef TX_STAGE_HEIGHT
vec4 txHeight(vec2 uv) {
  float sid;
#ifdef STIPE
  float stri = txFbm(uv, vec2(3.0, 40.0), 3, 0.5, 11) * 0.00012;
  float und = txFbm(uv, vec2(4.0, 2.0), 3, 0.5, 12) * 0.0004;
  float sand = stuckSand(uv, vec2(600.0, 60.0), 0.025, sid);
  return vec4(0.5 + (stri + und + sand * 0.0005) / uHeightScale, sand, sid, 0.0);
#else
  float e = edgeDist(uv);
  float edgeF = 1.0 - smoothstep(0.0, 0.3, e);
  // Margins: soft, irregular ruffles that die out toward the middle.
  float ruffle = txFbm(uv, vec2(14.0, 2.0), 3, 0.5, 13) * edgeF * edgeF * 0.0035;
  // Bullate surface: low, irregular blisters (Voronoi domes, smoothed by a
  // warp) and fine longitudinal striation.
  TxCell bc = txVoronoi(txWarp(uv, vec2(8.0, 2.0), 0.02, 2, 16), vec2(36.0, 9.0), 0.9, 17);
  float blister = smoothstep(0.85, 0.1, bc.f1) * (0.5 + 0.5 * fract(bc.id * 7.3)) * 0.0006;
  float rib = txFbm(uv, vec2(3.0, 60.0), 3, 0.5, 14) * 0.00012;
  float bump = txFbm(uv, vec2(16.0, 4.0), 3, 0.5, 15) * 0.0003;
  float sand = stuckSand(uv, vec2(500.0, 125.0), 0.02, sid);
  return vec4(0.5 + (ruffle + blister + rib + bump + sand * 0.0005) / uHeightScale, sand, sid, edgeF);
#endif
}
#endif

#ifdef TX_STAGE_SURFACE
void txSurface(vec2 uv, TxGeo g, inout TxOut o) {
  float sand = g.aux.x, sid = g.aux.y;
  float tone = txFbm(uv, vec2(3.0, 2.0), 4, 0.5, 21);
  vec3 sandC = C_SAND_DRY * (0.7 + 0.5 * fract(sid * 37.0));
#ifdef STIPE
  vec3 c = mix(C_KELP_DARK, C_KELP, txSat(0.5 + tone));
  c *= 1.0 + 0.12 * txFbm(uv, vec2(4.0, 30.0), 2, 0.5, 22);
  float scuff = smoothstep(0.45, 0.75, txFbm(uv, vec2(4.0, 8.0), 3, 0.5, 23));
  c = mix(c, C_SCUFF, scuff * 0.3);
  float rough = mix(0.3, 0.5, scuff);
  c *= 1.3;            // dark brown, luminance ~0.05
  float dry = scuff * 0.5;
#else
  float edgeF = g.aux.z;
  vec3 c = mix(C_KELP_DARK, C_KELP, txSat(0.55 + 1.2 * tone));
  // Thinner, paler margins; streaks along the blade.
  c = mix(c, C_KELP_EDGE, edgeF * 0.6);
  c *= 1.0 + 0.15 * txFbm(uv, vec2(3.0, 20.0), 3, 0.5, 24);
  // Drying patches bleach to a pale straw colour and lose their gloss.
  float dry = smoothstep(0.4, 0.7, txFbm(uv, vec2(3.0, 1.0), 4, 0.5, 25) + 0.2 * edgeF);
  c = mix(c, C_KELP_BLEACH, dry * 0.55);
  float rough = mix(0.32, 0.62, dry);
#endif
  c = mix(c, sandC, sand);
  o.albedo = c;
  o.rough = mix(rough, 0.85, sand);
  // Wet kelp: a mucilage water film (clearcoat) over a striated surface whose
  // highlight stretches across the fibres (anisotropy along u, the blade's
  // length), plus a soft sheen; drying patches and stuck sand lose the film.
  o.f0 = 0.04;
  o.coat = mix(0.95, 0.25, dry) * (1.0 - sand);
  o.coatRough = mix(0.06, 0.2, dry);
  o.aniso = vec2(1.0, 0.0);
  o.anisoStrength = mix(0.6, 0.3, dry) * (1.0 - sand);
  o.sheen = mix(0.35, 0.1, dry) * (1.0 - sand);
  o.sparkle = sand * 0.6;
}
#endif
`,Q1=[{name:"kelp",description:"Bull kelp blade strip: u along the blade, v across it (edges at v = 0/1); olive-brown, soft ruffled pale margins, bullate surface, drying patches",size:[1,.25],res:[1024,256],heightScale:.01,aoRadius:.006,curvRadius:.003,aoStrength:.6,glsl:Ad,anisotropy:!0,glint:{facets:.05,spread:.35,tolerance:.03,coverage:.2,f0:.045}},{name:"kelp-stipe",description:"Bull kelp stipe strip: u along the stipe, v around it (0.1 m); glossy dark brown, striations, scuffs, sand",size:[1,.1],res:[1024,128],heightScale:.002,aoRadius:.002,curvRadius:.001,aoStrength:.5,defines:{STIPE:1},glsl:Ad,anisotropy:!0,glint:{facets:.05,spread:.35,tolerance:.03,coverage:.2,f0:.045}}]});var kd={};ha(kd,{default:()=>J1});var Z1,J1,Ld=Xt(()=>{It();Ki();Ca();Z1=`
${nt}
#define C_SILVER ${he("#BAB7B1")}
#define C_BROWN ${he("#9C8873")}
#define C_CHECK ${he("#2F2923")}
#define C_LICHEN_G ${he("#B2B8A2")}
#define C_LICHEN_Y ${he("#C9A23A")}
${Cr}
const float RING_W = 0.0032;   // growth ring width, metres
const float N_CHECK_LINES = 100.0;

// Ring coordinate on the sawn face (whole numbers are ring boundaries).
float rings(vec2 uv) {
  float y = uSize.y / TX_TAU * sin(TX_TAU * (uv.y - 0.25)) + 0.006 * txFbm(uv, vec2(3.0, 4.0), 3, 0.5, 3);
  float d = 0.045 + 0.022 * sin(TX_TAU * (uv.x + 0.13)) + 0.012 * txFbm(uv, vec2(2.0, 1.0), 3, 0.5, 4);
  float r = sqrt(y * y + d * d);
  return r / RING_W + 1.2 * txFbm(vec2(r * 8.0, 0.4), vec2(12.0, 1.0), 3, 0.5, 5);
}

float checkPsi(vec2 uv) {
  return uv.y * N_CHECK_LINES + txFbm(uv, vec2(2.0, 2.0), 3, 0.5, 6) * 2.0;
}

// Crustose lichen colonies: lobed patches of varied size with an areolate
// (finely cracked) crust and a paler growing rim. Returns coverage; kind
// 0 = grey-green, 1 = yellow-orange; areole = crack lines inside the crust.
float lichen(vec2 uv, out float kind, out float rim, out float areole) {
  float cov = 0.0; kind = 0.0; rim = 0.0; areole = 0.0;
  vec2 cells = vec2(10.0, 5.0);
  vec2 cellM = uSize / cells;
  TxCell c = txVoronoi(uv, cells, 0.9, 61);
  float cl = txRemap(txFbm(uv, vec2(2.0, 1.0), 3, 0.5, 62), -0.2, 0.4);
  if (c.id < 0.25 + 0.45 * cl) {
    float sz = fract(c.id * 53.3);
    float r = 0.006 + 0.026 * sz * sz;
      vec2 rel = c.toF1 * cellM;
    float lobes = 0.35 * txFbm(uv, vec2(24.0, 12.0), 2, 0.5, 63) + 0.15 * txFbm(uv, vec2(80.0, 40.0), 2, 0.5, 68);
    float d = length(rel) / r + lobes;
    cov = smoothstep(1.0, 0.88, d);
    rim = smoothstep(0.65, 0.92, d) * cov;
    kind = step(0.78, fract(c.id * 91.7));
    TxCell a = txVoronoi(uv, vec2(260.0, 130.0), 0.9, 65);
    areole = (1.0 - smoothstep(0.04, 0.14, a.edge)) * cov * (1.0 - rim);
  }
  // Scattered small satellite colonies.
  TxCell s2 = txVoronoi(uv, vec2(40.0, 20.0), 0.9, 66);
  if (s2.id < 0.06 + 0.12 * cl) {
    float d = length(s2.toF1 * uSize / vec2(40.0, 20.0)) / (0.002 + 0.003 * fract(s2.id * 17.0)) + 0.3 * txFbm(uv, vec2(80.0, 40.0), 2, 0.5, 67);
    float c2 = smoothstep(1.0, 0.85, d);
    if (c2 > cov) { kind = step(0.7, fract(s2.id * 33.1)); rim = 0.0; }
    cov = max(cov, c2);
  }
  return cov;
}

#ifdef TX_STAGE_HEIGHT
vec4 txHeight(vec2 uv) {
  float R = rings(uv);
  float ph = fract(R);
  float late = smoothstep(0.6, 0.76, ph) * (1.0 - smoothstep(0.88, 1.0, ph));
  float lh = txHash1(ivec2(int(floor(R)), 2), 11);
  // Weathering has eroded the earlywood; the latewood stands proud.
  float weather = txRemap(txFbm(uv, vec2(2.0, 2.0), 3, 0.5, 21), -0.4, 0.4);
  float grain = (late * (0.5 + 0.5 * lh) - 0.45) * (0.0004 + 0.0008 * weather);
  float fib = txFbm(uv, vec2(8.0, 220.0), 3, 0.55, 31) * 0.00012;
  // Faint saw marks across the face.
  float saw = sin(TX_TAU * (uv.x * 260.0 + 0.6 * txFbm(uv, vec2(2.0, 2.0), 2, 0.5, 32))) * 0.00004 * (1.0 - weather);
  float und = txFbm(uv, vec2(2.0, 2.0), 3, 0.5, 41) * 0.0006;
  float ck = 0.0;
  float psi = checkPsi(uv);
  float d = txChecks(uv, psi, N_CHECK_LINES, 2.0, 10.0, 0.4, 0.0045, 0.006, 71, ck);
  d = max(d, txChecks(uv, psi, N_CHECK_LINES, 7.0, 4.0, 0.3, 0.001, 0.0015, 72, ck));
  float kind, rim, areole;
  float lc = lichen(uv, kind, rim, areole);
  float h = grain + fib + saw + und - d;
  h = mix(h, max(h, 0.0) + 0.0003 + 0.00012 * txFbm(uv, vec2(120.0, 60.0), 2, 0.5, 64) - 0.00015 * areole, lc);
  return vec4(0.5 + h / uHeightScale, ck, lc, late);
}
#endif

#ifdef TX_STAGE_SURFACE
void txSurface(vec2 uv, TxGeo g, inout TxOut o) {
  float ck = g.aux.x, lc = g.aux.y, late = g.aux.z;
  float tone = txFbm(uv, vec2(2.0, 2.0), 4, 0.5, 51);
  float streak = txFbm(vec2(uv.x, checkPsi(uv) / N_CHECK_LINES), vec2(3.0, 30.0), 3, 0.5, 52);
  // Silvered surface; brown survives in the eroded earlywood and patches.
  float exposed = txSat(0.5 + g.convex * 3.0);
  vec3 c = mix(C_BROWN, C_SILVER, txSat(0.65 + 0.35 * exposed + 0.6 * tone));
  c *= (1.0 + 0.12 * streak) * mix(1.03, 0.8, late);
  // Water-stain darkening in places, as on posts in the fog belt.
  c *= 1.0 - 0.18 * smoothstep(0.1, 0.5, txFbm(uv, vec2(1.0, 2.0), 3, 0.5, 53));
  c = mix(c, C_CHECK, ck * 0.85);
  float kind, rim, areole;
  lichen(uv, kind, rim, areole);
  vec3 lic = kind > 0.5 ? C_LICHEN_Y : C_LICHEN_G;
  lic *= (0.8 + 0.3 * txSat(0.5 + txFbm(uv, vec2(60.0, 30.0), 2, 0.5, 54))) * (1.0 + 0.12 * rim) * (1.0 - 0.35 * areole);
  c = mix(c, lic, lc);
  o.albedo = c;
  o.rough = mix(0.86, 0.76, late * exposed);
  o.rough = mix(o.rough, 0.95, max(ck, lc));
  o.ao = 1.0 - 0.55 * ck;
  // Specular: a weak sheen along the sawn grain (u), strongest on the
  // weathered-proud latewood; lichen crust is matte, low F0 and isotropic.
  o.aniso = vec2(1.0, 0.0);
  o.anisoStrength = (0.12 + 0.25 * late * exposed) * (1.0 - ck) * (1.0 - lc);
  o.sheen = 0.12 * late * (1.0 - lc);
  o.f0 = mix(0.04, 0.03, lc);
  o.sparkle = 0.0;
}
#endif
`,J1={name:"post",description:"Weathered sawn post: flat-sawn cathedral grain, silvering, checks, crustose lichen, faint saw marks",size:[1,.5],res:[1024,512],heightScale:.008,aoRadius:.006,curvRadius:.002,anisotropy:!0,glsl:Z1}});var zd={};ha(zd,{default:()=>tg});var eg,tg,Fd=Xt(()=>{It();Ca();eg=`
${nt}
#define C_RED ${he("#8E5A43")}
#define C_RED_LIGHT ${he("#9E6849")}
#define C_SILVER ${he("#B6AFA6")}
#define C_FURROW ${he("#3E2A20")}

// Braided ridges: furrows run along grain lines psi = const that wander
// toward and away from each other; each furrow fades in and out along its
// length, and where it fades the two ridges beside it merge. Returns the
// furrow depth factor (0 on ridge crowns, 1 at a furrow's bottom).
const float N_FURROWS = 18.0;
float furrowField(vec2 uv, out float psi) {
  psi = uv.y * N_FURROWS + txFbm(uv, vec2(2.0, 6.0), 4, 0.5, 11) * 1.4 + txFbm(uv, vec2(1.0, 2.0), 3, 0.5, 12) * 1.5;
  float k = floor(psi + 0.5);
  float d = abs(psi - k);
  vec3 h = txHash3(ivec2(int(mod(k, N_FURROWS)), 0), 13);
  float presence = smoothstep(-0.45, -0.05, txPerlin(vec2(uv.x, (k + 0.5) / N_FURROWS), vec2(2.0, N_FURROWS), 14) + 0.2 * h.x);
  float wf = 0.18 + 0.2 * h.y;
  return presence * pow(txSat(1.0 - d / wf), 1.3);
}

// Per-ridge wear along the ridge (ridges lie between furrows, index
// floor(psi)): x = abraded (crown worn smooth and flat), y = broken (crown
// chipped away in steps), z = fraying (strands lifting).
vec3 ridgeWearAt(vec2 uv, float k) {
  vec3 h = txHash3(ivec2(int(mod(k, N_FURROWS)), 1), 15);
  vec2 q = vec2(uv.x, (k + 0.5) / N_FURROWS);
  float abr = smoothstep(-0.1, 0.35, txPerlin(q, vec2(3.0, N_FURROWS), 16) + 0.3 * (h.x - 0.5));
  float brk = smoothstep(0.1, 0.4, txPerlin(q, vec2(9.0, N_FURROWS), 17)) * step(0.45, h.y);
  float fray = smoothstep(0.0, 0.4, txPerlin(q, vec2(4.0, N_FURROWS), 18)) * (1.0 - abr) * step(0.35, h.z);
  return vec3(abr, brk, fray);
}
// Blended across neighbouring ridges, so merged ridges show no step.
vec3 ridgeWear(vec2 uv, float psi) {
  float t = psi - 0.5, k = floor(t);
  return mix(ridgeWearAt(uv, k), ridgeWearAt(uv, k + 1.0), smoothstep(0.0, 1.0, t - k));
}

// Strands of fibre: thin raised strings along u, with lifted loose ends.
float strands(vec2 uv, float fray, out float lift) {
  const float N = 260.0;
  float v = uv.y * N + txFbm(uv, vec2(3.0, 6.0), 3, 0.5, 41) * 6.0 + txFbm(uv, vec2(8.0, 30.0), 2, 0.5, 42) * 1.2;
  float line = floor(v), ph = v - line;
  vec3 h = txHash3(ivec2(int(mod(line, N)), 0), 43);
  float s = smoothstep(0.5, 0.0, abs(ph - 0.5) / (0.25 + 0.3 * h.x));
  // Each strand comes and goes along its length; some lift free of the bark.
  float along = txPerlin(vec2(uv.x, (line + 0.5) / N), vec2(6.0, N), 44);
  lift = smoothstep(0.35, 0.7, along) * step(0.7 - 0.45 * fray, h.y);
  return s * (0.4 + 0.6 * h.z) * smoothstep(-0.3, 0.3, along);
}

#ifdef TX_STAGE_HEIGHT
vec4 txHeight(vec2 uv) {
  float psi;
  float f = furrowField(uv, psi);
  float ridge = 1.0 - f;
  // Deep furrows between broad, slightly crowned ridges.
  float crown = 1.0 - pow(abs(fract(psi) - 0.5) * 2.0, 2.0);
  vec3 wear = ridgeWear(uv, psi);
  float h = 0.016 * (1.0 - f) + 0.003 * crown * (1.0 - 0.7 * wear.x);
  // Abraded crowns are planed flat; broken ones chipped down in steps.
  h = mix(h, min(h, 0.016), wear.x * 0.8);
  h -= 0.004 * wear.y * crown;
  // Long, thin secondary fissures on the ridges (Voronoi borders of cells
  // stretched ~20:1 along the grain).
  vec2 w = txWarp(uv, vec2(2.0, 8.0), 0.012, 3, 25);
  TxCell c2 = txVoronoiEdge(w, vec2(4.0, 40.0), 0.95, 21);
  float e2 = c2.edge * uSize.y / 40.0;
  h -= 0.004 * exp(-e2 / 0.0012) * ridge;
  // Fibrous surface: fine stretched noise and raised strands.
  float lift;
  float st = strands(uv, wear.z, lift);
  h += (0.0022 * st * ridge + 0.0025 * lift * st) * (1.0 - 0.75 * wear.x);
  h += txFbm(uv, vec2(6.0, 220.0), 3, 0.6, 31) * 0.0011 * (0.4 + 0.6 * ridge) * (1.0 - 0.6 * wear.x);
  h += txFbm(uv, vec2(2.0, 3.0), 3, 0.5, 32) * 0.003;
  return vec4(0.12 + h / uHeightScale, ridge, st, lift);
}
#endif

#ifdef TX_STAGE_SURFACE
void txSurface(vec2 uv, TxGeo g, inout TxOut o) {
  float ridge = g.aux.x, st = g.aux.y, lift = g.aux.z;
  float tone = txFbm(uv, vec2(3.0, 4.0), 4, 0.5, 51);
  vec3 red = mix(C_RED, C_RED_LIGHT, txSat(0.5 + tone * 1.4));
  red *= 0.85 + 0.3 * txSat(0.5 + txFbm(uv, vec2(8.0, 160.0), 2, 0.5, 52));
  // Weathering: exposed ridges and the tops of strands silver over.
  float psi;
  furrowField(uv, psi);
  vec3 wear = ridgeWear(uv, psi);
  // Weathering: the exposed ridges are silver-grey like the driftwood;
  // abraded crowns are paler and smoother, broken ones show fresher red.
  float exposed = txSat(smoothstep(0.35, 0.8, ridge) * (0.75 + 0.5 * txSat(0.5 + g.convex * 2.0)) + 0.2 * tone);
  exposed *= 1.0 - 0.35 * wear.y;
  vec3 silver = C_SILVER * (0.82 + 0.25 * st + 0.12 * wear.x) * (1.0 + 0.12 * txFbm(uv, vec2(3.0, 24.0), 3, 0.5, 55));
  vec3 c = mix(red, silver, exposed * 0.95);
  // Furrows: dark, with soil and sand packed in.
  float furrow = 1.0 - smoothstep(0.15, 0.6, ridge);
  // Furrow walls keep the fresh red-brown; the bottoms are dark.
  float wall = smoothstep(0.1, 0.45, furrow) * (1.0 - smoothstep(0.75, 1.0, furrow));
  c = mix(c, red * 1.05, wall * 0.7);
  c = mix(c, C_FURROW, smoothstep(0.6, 1.0, furrow) * 0.7);
  float soilN = txFbm(uv, vec2(5.0, 10.0), 3, 0.5, 53);
  float soil = smoothstep(0.45, 0.95, furrow) * smoothstep(-0.25, 0.2, soilN);
  float grains = txSat(0.5 + 0.9 * txFbm(uv, vec2(240.0, 120.0), 2, 0.6, 54));
  c = mix(c, mix(C_DIRT * 0.65, C_SAND_DRY * 0.9, smoothstep(-0.1, 0.3, soilN)) * (0.7 + 0.5 * grains), soil * 0.8);
  // Fraying strands: grey on top, a little red where they lift free.
  c = mix(c, mix(silver * 1.08, C_RED_LIGHT, 0.35), lift * st * 0.5);
  o.albedo = c;
  o.rough = mix(0.84, 0.94, max(furrow, soil)) - 0.08 * lift * st;
  o.ao = 1.0 - 0.35 * furrow;
  // Specular: fibrous, so anisotropic along the fibres (tangent to the
  // furrow streamlines psi = const); lifted strands carry a sheen; sand in
  // the furrows glints a little.
  vec2 e = vec2(1.0 / uRes.x, 0.0), e2 = vec2(0.0, 1.0 / uRes.y);
  float p1, p2, p3, p4;
  furrowField(uv + e, p1); furrowField(uv - e, p2); furrowField(uv + e2, p3); furrowField(uv - e2, p4);
  vec2 gp = vec2(p1 - p2, p3 - p4) / uSize;
  o.aniso = normalize(vec2(gp.y, -gp.x) * sign(gp.y + 1e-6));
  o.anisoStrength = (0.2 + 0.4 * ridge) * (1.0 - soil);
  o.sheen = txSat(0.6 * lift * st + 0.1 * st * ridge);
  o.f0 = 0.04;
  o.sparkle = soil * smoothstep(-0.1, 0.3, soilN) * 0.4;
}
#endif
`,tg={name:"redwood-root",description:"Redwood root wad / bark remnant: braided fibrous ridges weathered silver-grey, red-brown on furrow walls, abraded, broken and fraying crowns, sand in furrows",size:[1,.5],res:[1024,512],heightScale:.025,aoRadius:.012,curvRadius:.004,anisotropy:!0,glint:{coverage:.25},glsl:eg}});var Dd={};ha(Dd,{default:()=>ag});var Hd,ag,Pd=Xt(()=>{It();Ca();Hd=`
${nt}
#define C_QUARTZ ${he("#D2C29E")}
#define C_QUARTZ_IRON ${he("#C09A6A")}
#define C_FELD_PINK ${he("#DCC0A8")}
#define C_FELD_WHITE ${he("#E2DCCC")}
#define C_LITHIC ${he("#8E877C")}
#define C_MAGNETITE ${he("#2A2826")}
#define C_GARNET ${he("#8A3A34")}

struct Grain { float h; float id; };
// One grain population: rounded domes centred on the Voronoi feature points,
// pinched apart where cells touch. h is 0 in the gaps.
Grain grainLayer(vec2 uv, vec2 cells, int seed) {
  TxCell c = txVoronoi(uv, cells, 0.9, seed);
  float sz = 0.7 + 0.6 * fract(c.id * 17.31);
  float d = c.f1 / (0.62 * sz);
  float dome = sqrt(txSat(1.0 - d * d)) * smoothstep(0.0, 0.1, c.edge);
  Grain g;
  g.h = dome * sz * (0.75 + 0.5 * fract(c.id * 91.7));
  g.id = c.id;
  return g;
}

Grain sandGrains(vec2 uv) {
#ifdef RIPPLE
  return grainLayer(uv, vec2(420.0), 11);
#else
  Grain a = grainLayer(uv, vec2(170.0), 11);
  Grain b = grainLayer(uv, vec2(390.0), 12);
  b.h *= 0.5;
  b.id = fract(b.id + 0.37);
  if (a.h >= b.h) return a;
  return b;
#endif
}

#ifdef RIPPLE
const float N_RIPPLE = 11.0;
// Ripple phase: crests are lines of constant phase, gently meandering, with
// pairs of dislocations (opposite winding) that insert a short extra crest
// between two Y-junctions. Each pair's branch cut is the segment between its
// two defects (a one-cycle jump, invisible); the pair fades out inside a
// window well clear of that segment, so the phase stays periodic.
float ripplePhase(vec2 uv) {
  float ph = uv.y * N_RIPPLE + txFbm(uv, vec2(1.0, 2.0), 3, 0.5, 21) * 0.9
           + txFbm(uv, vec2(4.0, 6.0), 2, 0.5, 22) * 0.12;
  vec2 gc = vec2(2.0, 3.0);
  ivec2 c = ivec2(floor(uv * gc));
  for (int j = -1; j <= 1; j++) for (int i = -1; i <= 1; i++) {
    ivec2 cc = c + ivec2(i, j);
    vec3 h = txHash3(txWrap(cc, ivec2(gc)), 31);
    if (h.x > 0.75) continue;
    vec3 h2 = txHash3(txWrap(cc, ivec2(gc)), 32);
    vec2 p = uv - (vec2(cc) + 0.35 + 0.3 * h.yz) / gc;
    float ang = (h2.x - 0.5) * 0.5;
    vec2 dir = vec2(cos(ang), sin(ang));
    float sep = 0.14 + 0.14 * h2.y;
    vec2 pa = p + 0.5 * sep * dir, pb = p - 0.5 * sep * dir;
    float ta = atan(dir.x * pa.y - dir.y * pa.x, -dot(dir, pa));
    float tb = atan(dir.x * pb.y - dir.y * pb.x, -dot(dir, pb));
    float w = 1.0 - smoothstep(0.16, 0.3, length(p * vec2(1.0, 1.6)));
    ph += (h.x < 0.37 ? 1.0 : -1.0) * w * (ta - tb) / TX_TAU;
  }
  return ph;
}
// Peaked crest, broad trough; returns 1 at the crest, 0 in the trough.
float rippleProfile(float ph) {
  float t = fract(ph);
  float x = t < 0.58 ? (0.58 - t) / 0.58 : (t - 0.58) / 0.42;
  return pow(1.0 - x, 1.7);
}
#endif

#ifdef TX_STAGE_HEIGHT
vec4 txHeight(vec2 uv) {
  Grain g = sandGrains(uv);
#ifdef RIPPLE
  float ph = ripplePhase(uv);
  float amp = 0.75 + 0.35 * txFbm(uv, vec2(3.0, 2.0), 3, 0.5, 23);
  float r = rippleProfile(ph) * amp;
  float hm = 0.0085 * r + 0.0007 * g.h;
  return vec4(0.2 + hm / uHeightScale, g.id, r, 0.0);
#else
  float hm = 0.0011 * g.h;
  return vec4(0.15 + hm / uHeightScale, g.id, g.h, 0.0);
#endif
}
#endif

#ifdef TX_STAGE_SURFACE
// Mineral by grain id, with its roughness, F0 and glint (sparkle) density:
// clear quartz faces and feldspar cleavage planes glint, magnetite is
// near-metallic (high F0, kept <= 0.08), garnet n ~1.75, lithics dull.
struct Min { vec3 c; float rough; float f0; float sparkle; };
Min mineral(float id, float heavy) {
  float v = fract(id * 53.7);
  Min m; m.rough = 0.6; m.f0 = 0.045; m.sparkle = 0.0;
  if (id < heavy) {
    if (id < heavy * 0.85) { m.c = C_MAGNETITE; m.rough = 0.35; m.f0 = 0.075; m.sparkle = 0.7; }
    else { m.c = C_GARNET; m.rough = 0.3; m.f0 = 0.07; m.sparkle = 0.6; }
  }
  else if (id < 0.47) { m.c = C_QUARTZ; m.rough = 0.4; m.sparkle = 0.9; }
  else if (id < 0.58) { m.c = C_QUARTZ_IRON; m.rough = 0.5; m.sparkle = 0.4; }
  else if (id < 0.72) { m.c = C_FELD_PINK; m.rough = 0.55; m.sparkle = 0.75; }
  else if (id < 0.84) { m.c = C_FELD_WHITE; m.rough = 0.55; m.sparkle = 0.75; }
  else { m.c = C_LITHIC * (0.7 + 0.5 * v); m.rough = 0.75; m.f0 = 0.04; m.sparkle = 0.15; }
  m.c *= 0.82 + 0.3 * v;
  return m;
}
void txSurface(vec2 uv, TxGeo g, inout TxOut o) {
  float id = g.aux.x;
#ifdef RIPPLE
  // Heavy minerals settle in the troughs, in streaky laminae.
  float trough = 1.0 - g.aux.y;
  float streak = txSat(0.5 + txFbm(uv, vec2(4.0, 8.0), 3, 0.5, 41));
  float heavy = 0.04 + 0.5 * smoothstep(0.55, 0.95, trough) * streak;
  float grainH = 1.0;
#else
  float heavy = 0.065;
  float grainH = g.aux.y;
#endif
  Min m = mineral(id, heavy);
  vec3 c = m.c;
  // Gaps between grains: darker (finer grains and shadowed pores), no glints.
  float gap = 1.0 - smoothstep(0.0, 0.25, grainH);
  c = mix(c, c * 0.55, gap * 0.6);
#ifdef RIPPLE
  // At this scale a texel spans a grain or two: soften the speckle.
  c = mix(c, C_SAND_DRY * 0.82, 0.3);
#endif
  // Dry coarse granitic sand: mean luminance ~0.4 (linear).
  o.albedo = c * vec3(0.92, 0.9, 0.82);
  o.rough = mix(m.rough, 0.92, gap * 0.7);
  o.f0 = m.f0;
  o.sparkle = m.sparkle * (1.0 - gap);
}
#endif
`,ag=[{name:"sand",description:"Coarse granitic sand grains 0.5-2 mm: quartz, feldspar, lithics, magnetite and garnet flecks",size:[.25,.25],res:[1024,1024],heightScale:.0015,aoRadius:.0012,curvRadius:4e-4,aoStrength:.8,glsl:Hd,glint:{facets:.12,spread:.35,tolerance:.03,coverage:.3,f0:.045}},{name:"sand-ripple",description:"Coarse sand on wave ripples (~9 cm), bifurcating crests, heavy minerals in the troughs; v across the crests",size:[1,1],res:[1024,1024],heightScale:.012,aoRadius:.012,curvRadius:.004,aoStrength:.7,defines:{RIPPLE:1},glsl:Hd,glint:{facets:.35,spread:.35,tolerance:.03,coverage:.3,f0:.045}}]});var og,jl=Xt(()=>{og=oc({"./asphalt.js":()=>Promise.resolve().then(()=>(pd(),fd)),"./bluff.js":()=>Promise.resolve().then(()=>(ql(),md)),"./driftwood.js":()=>Promise.resolve().then(()=>(xd(),gd)),"./driftwoodEnd.js":()=>Promise.resolve().then(()=>(bd(),wd)),"./granite.js":()=>Promise.resolve().then(()=>(_d(),yd)),"./grass.js":()=>Promise.resolve().then(()=>(Sd(),Ed)),"./iceplant.js":()=>Promise.resolve().then(()=>(Rd(),Td)),"./index.js":()=>Kl().then(()=>Nd),"./kelp.js":()=>Promise.resolve().then(()=>(Cd(),Md)),"./post.js":()=>Promise.resolve().then(()=>(Ld(),kd)),"./redwoodRoot.js":()=>Promise.resolve().then(()=>(Fd(),zd)),"./sand.js":()=>Promise.resolve().then(()=>(Pd(),Dd)),"./util.js":()=>Promise.resolve().then(()=>(Ca(),ud)),"./wood.glsl.js":()=>Promise.resolve().then(()=>(Ki(),vd))})});var Nd={};ha(Nd,{SET_DEFS:()=>Us,SET_LOAD_ERRORS:()=>Wd});var Xl,sg,Wd,Us,Kl=Xt(async()=>{jl();Xl=["driftwood","driftwoodEnd","redwoodRoot","post","granite","bluff","iceplant","sand","asphalt","kelp","grass"],sg=await Promise.allSettled(Xl.map(a=>og(`./${a}.js`))),Wd=[],Us=sg.flatMap((a,e)=>a.status==="fulfilled"?[a.value.default].flat():(Wd.push({file:`${Xl[e]}.js`,error:String(a.reason)}),console.error(`texture set module ${Xl[e]}.js failed to load; its sets are skipped:`,a.reason),[]))});var Mo=class a{constructor(e,t,o,s,r="div"){this.parent=e,this.object=t,this.property=o,this._disabled=!1,this._hidden=!1,this.initialValue=this.getValue(),this.domElement=document.createElement(r),this.domElement.classList.add("lil-controller"),this.domElement.classList.add(s),this.$name=document.createElement("div"),this.$name.classList.add("lil-name"),a.nextNameID=a.nextNameID||0,this.$name.id=`lil-gui-name-${++a.nextNameID}`,this.$widget=document.createElement("div"),this.$widget.classList.add("lil-widget"),this.$disable=this.$widget,this.domElement.appendChild(this.$name),this.domElement.appendChild(this.$widget),this.domElement.addEventListener("keydown",i=>i.stopPropagation()),this.domElement.addEventListener("keyup",i=>i.stopPropagation()),this.parent.children.push(this),this.parent.controllers.push(this),this.parent.$children.appendChild(this.domElement),this._listenCallback=this._listenCallback.bind(this),this.name(o)}name(e){return this._name=e,this.$name.textContent=e,this}onChange(e){return this._onChange=e,this}_callOnChange(){this.parent._callOnChange(this),this._onChange!==void 0&&this._onChange.call(this,this.getValue()),this._changed=!0}onFinishChange(e){return this._onFinishChange=e,this}_callOnFinishChange(){this._changed&&(this.parent._callOnFinishChange(this),this._onFinishChange!==void 0&&this._onFinishChange.call(this,this.getValue())),this._changed=!1}reset(){return this.setValue(this.initialValue),this._callOnFinishChange(),this}enable(e=!0){return this.disable(!e)}disable(e=!0){return e===this._disabled?this:(this._disabled=e,this.domElement.classList.toggle("lil-disabled",e),this.$disable.toggleAttribute("disabled",e),this)}show(e=!0){return this._hidden=!e,this.domElement.style.display=this._hidden?"none":"",this}hide(){return this.show(!1)}options(e){let t=this.parent.add(this.object,this.property,e);return t.name(this._name),this.destroy(),t}min(e){return this}max(e){return this}step(e){return this}decimals(e){return this}listen(e=!0){return this._listening=e,this._listenCallbackID!==void 0&&(cancelAnimationFrame(this._listenCallbackID),this._listenCallbackID=void 0),this._listening&&this._listenCallback(),this}_listenCallback(){this._listenCallbackID=requestAnimationFrame(this._listenCallback);let e=this.save();e!==this._listenPrevValue&&this.updateDisplay(),this._listenPrevValue=e}getValue(){return this.object[this.property]}setValue(e){return this.getValue()!==e&&(this.object[this.property]=e,this._callOnChange(),this.updateDisplay()),this}updateDisplay(){return this}load(e){return this.setValue(e),this._callOnFinishChange(),this}save(){return this.getValue()}destroy(){this.listen(!1),this.parent.children.splice(this.parent.children.indexOf(this),1),this.parent.controllers.splice(this.parent.controllers.indexOf(this),1),this.parent.$children.removeChild(this.domElement)}},Nn=class extends Mo{constructor(e,t,o){super(e,t,o,"lil-boolean","label"),this.$input=document.createElement("input"),this.$input.setAttribute("type","checkbox"),this.$input.setAttribute("aria-labelledby",this.$name.id),this.$widget.appendChild(this.$input),this.$input.addEventListener("change",()=>{this.setValue(this.$input.checked),this._callOnFinishChange()}),this.$disable=this.$input,this.updateDisplay()}updateDisplay(){return this.$input.checked=this.getValue(),this}};function Wn(a){let e,t;return(e=a.match(/(#|0x)?([a-f0-9]{6})/i))?t=e[2]:(e=a.match(/rgb\(\s*(\d*)\s*,\s*(\d*)\s*,\s*(\d*)\s*\)/))?t=parseInt(e[1]).toString(16).padStart(2,0)+parseInt(e[2]).toString(16).padStart(2,0)+parseInt(e[3]).toString(16).padStart(2,0):(e=a.match(/^#?([a-f0-9])([a-f0-9])([a-f0-9])$/i))&&(t=e[1]+e[1]+e[2]+e[2]+e[3]+e[3]),t?"#"+t:!1}var Xp={isPrimitive:!0,match:a=>typeof a=="string",fromHexString:Wn,toHexString:Wn},nr={isPrimitive:!0,match:a=>typeof a=="number",fromHexString:a=>parseInt(a.substring(1),16),toHexString:a=>"#"+a.toString(16).padStart(6,0)},Yp={isPrimitive:!1,match:a=>Array.isArray(a)||ArrayBuffer.isView(a),fromHexString(a,e,t=1){let o=nr.fromHexString(a);e[0]=(o>>16&255)/255*t,e[1]=(o>>8&255)/255*t,e[2]=(o&255)/255*t},toHexString([a,e,t],o=1){o=255/o;let s=a*o<<16^e*o<<8^t*o<<0;return nr.toHexString(s)}},Qp={isPrimitive:!1,match:a=>Object(a)===a,fromHexString(a,e,t=1){let o=nr.fromHexString(a);e.r=(o>>16&255)/255*t,e.g=(o>>8&255)/255*t,e.b=(o&255)/255*t},toHexString({r:a,g:e,b:t},o=1){o=255/o;let s=a*o<<16^e*o<<8^t*o<<0;return nr.toHexString(s)}},Zp=[Xp,nr,Yp,Qp];function Jp(a){return Zp.find(e=>e.match(a))}var Bn=class extends Mo{constructor(e,t,o,s){super(e,t,o,"lil-color"),this.$input=document.createElement("input"),this.$input.setAttribute("type","color"),this.$input.setAttribute("tabindex",-1),this.$input.setAttribute("aria-labelledby",this.$name.id),this.$text=document.createElement("input"),this.$text.setAttribute("type","text"),this.$text.setAttribute("spellcheck","false"),this.$text.setAttribute("aria-labelledby",this.$name.id),this.$display=document.createElement("div"),this.$display.classList.add("lil-display"),this.$display.appendChild(this.$input),this.$widget.appendChild(this.$display),this.$widget.appendChild(this.$text),this._format=Jp(this.initialValue),this._rgbScale=s,this._initialValueHexString=this.save(),this._textFocused=!1,this.$input.addEventListener("input",()=>{this._setValueFromHexString(this.$input.value)}),this.$input.addEventListener("blur",()=>{this._callOnFinishChange()}),this.$text.addEventListener("input",()=>{let r=Wn(this.$text.value);r&&this._setValueFromHexString(r)}),this.$text.addEventListener("focus",()=>{this._textFocused=!0,this.$text.select()}),this.$text.addEventListener("blur",()=>{this._textFocused=!1,this.updateDisplay(),this._callOnFinishChange()}),this.$disable=this.$text,this.updateDisplay()}reset(){return this._setValueFromHexString(this._initialValueHexString),this}_setValueFromHexString(e){if(this._format.isPrimitive){let t=this._format.fromHexString(e);this.setValue(t)}else this._format.fromHexString(e,this.getValue(),this._rgbScale),this._callOnChange(),this.updateDisplay()}save(){return this._format.toHexString(this.getValue(),this._rgbScale)}load(e){return this._setValueFromHexString(e),this._callOnFinishChange(),this}updateDisplay(){return this.$input.value=this._format.toHexString(this.getValue(),this._rgbScale),this._textFocused||(this.$text.value=this.$input.value.substring(1)),this.$display.style.backgroundColor=this.$input.value,this}},ir=class extends Mo{constructor(e,t,o){super(e,t,o,"lil-function"),this.$button=document.createElement("button"),this.$button.appendChild(this.$name),this.$widget.appendChild(this.$button),this.$button.addEventListener("click",s=>{s.preventDefault(),this.getValue().call(this.object),this._callOnChange()}),this.$button.addEventListener("touchstart",()=>{},{passive:!0}),this.$disable=this.$button}},Gn=class extends Mo{constructor(e,t,o,s,r,i){super(e,t,o,"lil-number"),this._initInput(),this.min(s),this.max(r);let n=i!==void 0;this.step(n?i:this._getImplicitStep(),n),this.updateDisplay()}decimals(e){return this._decimals=e,this.updateDisplay(),this}min(e){return this._min=e,this._onUpdateMinMax(),this}max(e){return this._max=e,this._onUpdateMinMax(),this}step(e,t=!0){return this._step=e,this._stepExplicit=t,this}updateDisplay(){let e=this.getValue();if(this._hasSlider){let t=(e-this._min)/(this._max-this._min);t=Math.max(0,Math.min(t,1)),this.$fill.style.width=t*100+"%"}return this._inputFocused||(this.$input.value=this._decimals===void 0?e:e.toFixed(this._decimals)),this}_initInput(){this.$input=document.createElement("input"),this.$input.setAttribute("type","text"),this.$input.setAttribute("aria-labelledby",this.$name.id),window.matchMedia("(pointer: coarse)").matches&&(this.$input.setAttribute("type","number"),this.$input.setAttribute("step","any")),this.$widget.appendChild(this.$input),this.$disable=this.$input;let t=()=>{let g=parseFloat(this.$input.value);isNaN(g)||(this._stepExplicit&&(g=this._snap(g)),this.setValue(this._clamp(g)))},o=g=>{let w=parseFloat(this.$input.value);isNaN(w)||(this._snapClampSetValue(w+g),this.$input.value=this.getValue())},s=g=>{g.key==="Enter"&&this.$input.blur(),g.code==="ArrowUp"&&(g.preventDefault(),o(this._step*this._arrowKeyMultiplier(g))),g.code==="ArrowDown"&&(g.preventDefault(),o(this._step*this._arrowKeyMultiplier(g)*-1))},r=g=>{this._inputFocused&&(g.preventDefault(),o(this._step*this._normalizeMouseWheel(g)))},i=!1,n,l,h,c,u,d=5,f=g=>{n=g.clientX,l=h=g.clientY,i=!0,c=this.getValue(),u=0,window.addEventListener("mousemove",p),window.addEventListener("mouseup",m)},p=g=>{if(i){let w=g.clientX-n,E=g.clientY-l;Math.abs(E)>d?(g.preventDefault(),this.$input.blur(),i=!1,this._setDraggingStyle(!0,"vertical")):Math.abs(w)>d&&m()}if(!i){let w=g.clientY-h;u-=w*this._step*this._arrowKeyMultiplier(g),c+u>this._max?u=this._max-c:c+u<this._min&&(u=this._min-c),this._snapClampSetValue(c+u)}h=g.clientY},m=()=>{this._setDraggingStyle(!1,"vertical"),this._callOnFinishChange(),window.removeEventListener("mousemove",p),window.removeEventListener("mouseup",m)},v=()=>{this._inputFocused=!0},x=()=>{this._inputFocused=!1,this.updateDisplay(),this._callOnFinishChange()};this.$input.addEventListener("input",t),this.$input.addEventListener("keydown",s),this.$input.addEventListener("wheel",r,{passive:!1}),this.$input.addEventListener("mousedown",f),this.$input.addEventListener("focus",v),this.$input.addEventListener("blur",x)}_initSlider(){this._hasSlider=!0,this.$slider=document.createElement("div"),this.$slider.classList.add("lil-slider"),this.$fill=document.createElement("div"),this.$fill.classList.add("lil-fill"),this.$slider.appendChild(this.$fill),this.$widget.insertBefore(this.$slider,this.$input),this.domElement.classList.add("lil-has-slider");let e=(x,g,w,E,b)=>(x-g)/(w-g)*(b-E)+E,t=x=>{let g=this.$slider.getBoundingClientRect(),w=e(x,g.left,g.right,this._min,this._max);this._snapClampSetValue(w)},o=x=>{this._setDraggingStyle(!0),t(x.clientX),window.addEventListener("mousemove",s),window.addEventListener("mouseup",r)},s=x=>{t(x.clientX)},r=()=>{this._callOnFinishChange(),this._setDraggingStyle(!1),window.removeEventListener("mousemove",s),window.removeEventListener("mouseup",r)},i=!1,n,l,h=x=>{x.preventDefault(),this._setDraggingStyle(!0),t(x.touches[0].clientX),i=!1},c=x=>{x.touches.length>1||(this._hasScrollBar?(n=x.touches[0].clientX,l=x.touches[0].clientY,i=!0):h(x),window.addEventListener("touchmove",u,{passive:!1}),window.addEventListener("touchend",d))},u=x=>{if(i){let g=x.touches[0].clientX-n,w=x.touches[0].clientY-l;Math.abs(g)>Math.abs(w)?h(x):(window.removeEventListener("touchmove",u),window.removeEventListener("touchend",d))}else x.preventDefault(),t(x.touches[0].clientX)},d=()=>{this._callOnFinishChange(),this._setDraggingStyle(!1),window.removeEventListener("touchmove",u),window.removeEventListener("touchend",d)},f=this._callOnFinishChange.bind(this),p=400,m,v=x=>{if(Math.abs(x.deltaX)<Math.abs(x.deltaY)&&this._hasScrollBar)return;x.preventDefault();let w=this._normalizeMouseWheel(x)*this._step;this._snapClampSetValue(this.getValue()+w),this.$input.value=this.getValue(),clearTimeout(m),m=setTimeout(f,p)};this.$slider.addEventListener("mousedown",o),this.$slider.addEventListener("touchstart",c,{passive:!1}),this.$slider.addEventListener("wheel",v,{passive:!1})}_setDraggingStyle(e,t="horizontal"){this.$slider&&this.$slider.classList.toggle("lil-active",e),document.body.classList.toggle("lil-dragging",e),document.body.classList.toggle(`lil-${t}`,e)}_getImplicitStep(){return this._hasMin&&this._hasMax?(this._max-this._min)/1e3:.1}_onUpdateMinMax(){!this._hasSlider&&this._hasMin&&this._hasMax&&(this._stepExplicit||this.step(this._getImplicitStep(),!1),this._initSlider(),this.updateDisplay())}_normalizeMouseWheel(e){let{deltaX:t,deltaY:o}=e;return Math.floor(e.deltaY)!==e.deltaY&&e.wheelDelta&&(t=0,o=-e.wheelDelta/120,o*=this._stepExplicit?1:10),t+-o}_arrowKeyMultiplier(e){let t=this._stepExplicit?1:10;return e.shiftKey?t*=10:e.altKey&&(t/=10),t}_snap(e){let t=0;return this._hasMin?t=this._min:this._hasMax&&(t=this._max),e-=t,e=Math.round(e/this._step)*this._step,e+=t,e=parseFloat(e.toPrecision(15)),e}_clamp(e){return e<this._min&&(e=this._min),e>this._max&&(e=this._max),e}_snapClampSetValue(e){this.setValue(this._clamp(this._snap(e)))}get _hasScrollBar(){let e=this.parent.root.$children;return e.scrollHeight>e.clientHeight}get _hasMin(){return this._min!==void 0}get _hasMax(){return this._max!==void 0}},On=class extends Mo{constructor(e,t,o,s){super(e,t,o,"lil-option"),this.$select=document.createElement("select"),this.$select.setAttribute("aria-labelledby",this.$name.id),this.$display=document.createElement("div"),this.$display.classList.add("lil-display"),this.$select.addEventListener("change",()=>{this.setValue(this._values[this.$select.selectedIndex]),this._callOnFinishChange()}),this.$select.addEventListener("focus",()=>{this.$display.classList.add("lil-focus")}),this.$select.addEventListener("blur",()=>{this.$display.classList.remove("lil-focus")}),this.$widget.appendChild(this.$select),this.$widget.appendChild(this.$display),this.$disable=this.$select,this.options(s)}options(e){return this._values=Array.isArray(e)?e:Object.values(e),this._names=Array.isArray(e)?e:Object.keys(e),this.$select.replaceChildren(),this._names.forEach(t=>{let o=document.createElement("option");o.textContent=t,this.$select.appendChild(o)}),this.updateDisplay(),this}updateDisplay(){let e=this.getValue(),t=this._values.indexOf(e);return this.$select.selectedIndex=t,this.$display.textContent=t===-1?e:this._names[t],this}},In=class extends Mo{constructor(e,t,o){super(e,t,o,"lil-string"),this.$input=document.createElement("input"),this.$input.setAttribute("type","text"),this.$input.setAttribute("spellcheck","false"),this.$input.setAttribute("aria-labelledby",this.$name.id),this.$input.addEventListener("input",()=>{this.setValue(this.$input.value)}),this.$input.addEventListener("keydown",s=>{s.code==="Enter"&&this.$input.blur()}),this.$input.addEventListener("blur",()=>{this._callOnFinishChange()}),this.$widget.appendChild(this.$input),this.$disable=this.$input,this.updateDisplay()}updateDisplay(){return this.$input.value=this.getValue(),this}},em=`.lil-gui {
  font-family: var(--font-family);
  font-size: var(--font-size);
  line-height: 1;
  font-weight: normal;
  font-style: normal;
  text-align: left;
  color: var(--text-color);
  user-select: none;
  -webkit-user-select: none;
  touch-action: manipulation;
  --background-color: #1f1f1f;
  --text-color: #ebebeb;
  --title-background-color: #111111;
  --title-text-color: #ebebeb;
  --widget-color: #424242;
  --hover-color: #4f4f4f;
  --focus-color: #595959;
  --number-color: #2cc9ff;
  --string-color: #a2db3c;
  --font-size: 11px;
  --input-font-size: 11px;
  --font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif;
  --font-family-mono: Menlo, Monaco, Consolas, "Droid Sans Mono", monospace;
  --padding: 4px;
  --spacing: 4px;
  --widget-height: 20px;
  --title-height: calc(var(--widget-height) + var(--spacing) * 1.25);
  --name-width: 45%;
  --slider-knob-width: 2px;
  --slider-input-width: 27%;
  --color-input-width: 27%;
  --slider-input-min-width: 45px;
  --color-input-min-width: 45px;
  --folder-indent: 7px;
  --widget-padding: 0 0 0 3px;
  --widget-border-radius: 2px;
  --checkbox-size: calc(0.75 * var(--widget-height));
  --scrollbar-width: 5px;
}
.lil-gui, .lil-gui * {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}
.lil-gui.lil-root {
  width: var(--width, 245px);
  display: flex;
  flex-direction: column;
  background: var(--background-color);
}
.lil-gui.lil-root > .lil-title {
  background: var(--title-background-color);
  color: var(--title-text-color);
}
.lil-gui.lil-root > .lil-children {
  overflow-x: hidden;
  overflow-y: auto;
}
.lil-gui.lil-root > .lil-children::-webkit-scrollbar {
  width: var(--scrollbar-width);
  height: var(--scrollbar-width);
  background: var(--background-color);
}
.lil-gui.lil-root > .lil-children::-webkit-scrollbar-thumb {
  border-radius: var(--scrollbar-width);
  background: var(--focus-color);
}
@media (pointer: coarse) {
  .lil-gui.lil-allow-touch-styles, .lil-gui.lil-allow-touch-styles .lil-gui {
    --widget-height: 28px;
    --padding: 6px;
    --spacing: 6px;
    --font-size: 13px;
    --input-font-size: 16px;
    --folder-indent: 10px;
    --scrollbar-width: 7px;
    --slider-input-min-width: 50px;
    --color-input-min-width: 65px;
  }
}
.lil-gui.lil-force-touch-styles, .lil-gui.lil-force-touch-styles .lil-gui {
  --widget-height: 28px;
  --padding: 6px;
  --spacing: 6px;
  --font-size: 13px;
  --input-font-size: 16px;
  --folder-indent: 10px;
  --scrollbar-width: 7px;
  --slider-input-min-width: 50px;
  --color-input-min-width: 65px;
}
.lil-gui.lil-auto-place, .lil-gui.autoPlace {
  max-height: 100%;
  position: fixed;
  top: 0;
  right: 15px;
  z-index: 1001;
}

.lil-controller {
  display: flex;
  align-items: center;
  padding: 0 var(--padding);
  margin: var(--spacing) 0;
}
.lil-controller.lil-disabled {
  opacity: 0.5;
}
.lil-controller.lil-disabled, .lil-controller.lil-disabled * {
  pointer-events: none !important;
}
.lil-controller > .lil-name {
  min-width: var(--name-width);
  flex-shrink: 0;
  white-space: pre;
  padding-right: var(--spacing);
  line-height: var(--widget-height);
}
.lil-controller .lil-widget {
  position: relative;
  display: flex;
  align-items: center;
  width: 100%;
  min-height: var(--widget-height);
}
.lil-controller.lil-string input {
  color: var(--string-color);
}
.lil-controller.lil-boolean {
  cursor: pointer;
}
.lil-controller.lil-color .lil-display {
  width: 100%;
  height: var(--widget-height);
  border-radius: var(--widget-border-radius);
  position: relative;
}
@media (hover: hover) {
  .lil-controller.lil-color .lil-display:hover:before {
    content: " ";
    display: block;
    position: absolute;
    border-radius: var(--widget-border-radius);
    border: 1px solid #fff9;
    top: 0;
    right: 0;
    bottom: 0;
    left: 0;
  }
}
.lil-controller.lil-color input[type=color] {
  opacity: 0;
  width: 100%;
  height: 100%;
  cursor: pointer;
}
.lil-controller.lil-color input[type=text] {
  margin-left: var(--spacing);
  font-family: var(--font-family-mono);
  min-width: var(--color-input-min-width);
  width: var(--color-input-width);
  flex-shrink: 0;
}
.lil-controller.lil-option select {
  opacity: 0;
  position: absolute;
  width: 100%;
  max-width: 100%;
}
.lil-controller.lil-option .lil-display {
  position: relative;
  pointer-events: none;
  border-radius: var(--widget-border-radius);
  height: var(--widget-height);
  line-height: var(--widget-height);
  max-width: 100%;
  overflow: hidden;
  word-break: break-all;
  padding-left: 0.55em;
  padding-right: 1.75em;
  background: var(--widget-color);
}
@media (hover: hover) {
  .lil-controller.lil-option .lil-display.lil-focus {
    background: var(--focus-color);
  }
}
.lil-controller.lil-option .lil-display.lil-active {
  background: var(--focus-color);
}
.lil-controller.lil-option .lil-display:after {
  font-family: "lil-gui";
  content: "\u2195";
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  padding-right: 0.375em;
}
.lil-controller.lil-option .lil-widget,
.lil-controller.lil-option select {
  cursor: pointer;
}
@media (hover: hover) {
  .lil-controller.lil-option .lil-widget:hover .lil-display {
    background: var(--hover-color);
  }
}
.lil-controller.lil-number input {
  color: var(--number-color);
}
.lil-controller.lil-number.lil-has-slider input {
  margin-left: var(--spacing);
  width: var(--slider-input-width);
  min-width: var(--slider-input-min-width);
  flex-shrink: 0;
}
.lil-controller.lil-number .lil-slider {
  width: 100%;
  height: var(--widget-height);
  background: var(--widget-color);
  border-radius: var(--widget-border-radius);
  padding-right: var(--slider-knob-width);
  overflow: hidden;
  cursor: ew-resize;
  touch-action: pan-y;
}
@media (hover: hover) {
  .lil-controller.lil-number .lil-slider:hover {
    background: var(--hover-color);
  }
}
.lil-controller.lil-number .lil-slider.lil-active {
  background: var(--focus-color);
}
.lil-controller.lil-number .lil-slider.lil-active .lil-fill {
  opacity: 0.95;
}
.lil-controller.lil-number .lil-fill {
  height: 100%;
  border-right: var(--slider-knob-width) solid var(--number-color);
  box-sizing: content-box;
}

.lil-dragging .lil-gui {
  --hover-color: var(--widget-color);
}
.lil-dragging * {
  cursor: ew-resize !important;
}
.lil-dragging.lil-vertical * {
  cursor: ns-resize !important;
}

.lil-gui .lil-title {
  height: var(--title-height);
  font-weight: 600;
  padding: 0 var(--padding);
  width: 100%;
  text-align: left;
  background: none;
  text-decoration-skip: objects;
}
.lil-gui .lil-title:before {
  font-family: "lil-gui";
  content: "\u25BE";
  padding-right: 2px;
  display: inline-block;
}
.lil-gui .lil-title:active {
  background: var(--title-background-color);
  opacity: 0.75;
}
@media (hover: hover) {
  body:not(.lil-dragging) .lil-gui .lil-title:hover {
    background: var(--title-background-color);
    opacity: 0.85;
  }
  .lil-gui .lil-title:focus {
    text-decoration: underline var(--focus-color);
  }
}
.lil-gui.lil-root > .lil-title:focus {
  text-decoration: none !important;
}
.lil-gui.lil-closed > .lil-title:before {
  content: "\u25B8";
}
.lil-gui.lil-closed > .lil-children {
  transform: translateY(-7px);
  opacity: 0;
}
.lil-gui.lil-closed:not(.lil-transition) > .lil-children {
  display: none;
}
.lil-gui.lil-transition > .lil-children {
  transition-duration: 300ms;
  transition-property: height, opacity, transform;
  transition-timing-function: cubic-bezier(0.2, 0.6, 0.35, 1);
  overflow: hidden;
  pointer-events: none;
}
.lil-gui .lil-children:empty:before {
  content: "Empty";
  padding: 0 var(--padding);
  margin: var(--spacing) 0;
  display: block;
  height: var(--widget-height);
  font-style: italic;
  line-height: var(--widget-height);
  opacity: 0.5;
}
.lil-gui.lil-root > .lil-children > .lil-gui > .lil-title {
  border: 0 solid var(--widget-color);
  border-width: 1px 0;
  transition: border-color 300ms;
}
.lil-gui.lil-root > .lil-children > .lil-gui.lil-closed > .lil-title {
  border-bottom-color: transparent;
}
.lil-gui + .lil-controller {
  border-top: 1px solid var(--widget-color);
  margin-top: 0;
  padding-top: var(--spacing);
}
.lil-gui .lil-gui .lil-gui > .lil-title {
  border: none;
}
.lil-gui .lil-gui .lil-gui > .lil-children {
  border: none;
  margin-left: var(--folder-indent);
  border-left: 2px solid var(--widget-color);
}
.lil-gui .lil-gui .lil-controller {
  border: none;
}

.lil-gui label, .lil-gui input, .lil-gui button {
  -webkit-tap-highlight-color: transparent;
}
.lil-gui input {
  border: 0;
  outline: none;
  font-family: var(--font-family);
  font-size: var(--input-font-size);
  border-radius: var(--widget-border-radius);
  height: var(--widget-height);
  background: var(--widget-color);
  color: var(--text-color);
  width: 100%;
}
@media (hover: hover) {
  .lil-gui input:hover {
    background: var(--hover-color);
  }
  .lil-gui input:active {
    background: var(--focus-color);
  }
}
.lil-gui input:disabled {
  opacity: 1;
}
.lil-gui input[type=text],
.lil-gui input[type=number] {
  padding: var(--widget-padding);
  -moz-appearance: textfield;
}
.lil-gui input[type=text]:focus,
.lil-gui input[type=number]:focus {
  background: var(--focus-color);
}
.lil-gui input[type=checkbox] {
  appearance: none;
  width: var(--checkbox-size);
  height: var(--checkbox-size);
  border-radius: var(--widget-border-radius);
  text-align: center;
  cursor: pointer;
}
.lil-gui input[type=checkbox]:checked:before {
  font-family: "lil-gui";
  content: "\u2713";
  font-size: var(--checkbox-size);
  line-height: var(--checkbox-size);
}
@media (hover: hover) {
  .lil-gui input[type=checkbox]:focus {
    box-shadow: inset 0 0 0 1px var(--focus-color);
  }
}
.lil-gui button {
  outline: none;
  cursor: pointer;
  font-family: var(--font-family);
  font-size: var(--font-size);
  color: var(--text-color);
  width: 100%;
  border: none;
}
.lil-gui .lil-controller button {
  height: var(--widget-height);
  text-transform: none;
  background: var(--widget-color);
  border-radius: var(--widget-border-radius);
}
@media (hover: hover) {
  .lil-gui .lil-controller button:hover {
    background: var(--hover-color);
  }
  .lil-gui .lil-controller button:focus {
    box-shadow: inset 0 0 0 1px var(--focus-color);
  }
}
.lil-gui .lil-controller button:active {
  background: var(--focus-color);
}

@font-face {
  font-family: "lil-gui";
  src: url("data:application/font-woff2;charset=utf-8;base64,d09GMgABAAAAAALkAAsAAAAABtQAAAKVAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHFQGYACDMgqBBIEbATYCJAMUCwwABCAFhAoHgQQbHAbIDiUFEYVARAAAYQTVWNmz9MxhEgodq49wYRUFKE8GWNiUBxI2LBRaVnc51U83Gmhs0Q7JXWMiz5eteLwrKwuxHO8VFxUX9UpZBs6pa5ABRwHA+t3UxUnH20EvVknRerzQgX6xC/GH6ZUvTcAjAv122dF28OTqCXrPuyaDER30YBA1xnkVutDDo4oCi71Ca7rrV9xS8dZHbPHefsuwIyCpmT7j+MnjAH5X3984UZoFFuJ0yiZ4XEJFxjagEBeqs+e1iyK8Xf/nOuwF+vVK0ur765+vf7txotUi0m3N0m/84RGSrBCNrh8Ee5GjODjF4gnWP+dJrH/Lk9k4oT6d+gr6g/wssA2j64JJGP6cmx554vUZnpZfn6ZfX2bMwPPrlANsB86/DiHjhl0OP+c87+gaJo/gY084s3HoYL/ZkWHTRfBXvvoHnnkHvngKun4KBE/ede7tvq3/vQOxDXB1/fdNz6XbPdcr0Vhpojj9dG+owuSKFsslCi1tgEjirjXdwMiov2EioadxmqTHUCIwo8NgQaeIasAi0fTYSPTbSmwbMOFduyh9wvBrESGY0MtgRjtgQR8Q1bRPohn2UoCRZf9wyYANMXFeJTysqAe0I4mrherOekFdKMrYvJjLvOIUM9SuwYB5DVZUwwVjJJOaUnZCmcEkIZZrKqNvRGRMvmFZsmhP4VMKCSXBhSqUBxgMS7h0cZvEd71AWkEhGWaeMFcNnpqyJkyXgYL7PQ1MoSq0wDAkRtJIijkZSmqYTiSImfLiSWXIZwhRh3Rug2X0kk1Dgj+Iu43u5p98ghopcpSo0Uyc8SnjlYX59WUeaMoDqmVD2TOWD9a4pCRAzf2ECgwGcrHjPOWY9bNxq/OL3I/QjwEAAAA=") format("woff2");
}`;function tm(a){let e=document.createElement("style");e.innerHTML=a;let t=document.querySelector("head link[rel=stylesheet], head style");t?document.head.insertBefore(e,t):document.head.appendChild(e)}var sc=!1,Xr=class a{constructor({parent:e,autoPlace:t=e===void 0,container:o,width:s,title:r="Controls",closeFolders:i=!1,injectStyles:n=!0,touchStyles:l=!0}={}){if(this.parent=e,this.root=e?e.root:this,this.children=[],this.controllers=[],this.folders=[],this._closed=!1,this._hidden=!1,this.domElement=document.createElement("div"),this.domElement.classList.add("lil-gui"),this.$title=document.createElement("button"),this.$title.classList.add("lil-title"),this.$title.setAttribute("aria-expanded",!0),this.$title.addEventListener("click",()=>this.openAnimated(this._closed)),this.$title.addEventListener("touchstart",()=>{},{passive:!0}),this.$children=document.createElement("div"),this.$children.classList.add("lil-children"),this.domElement.appendChild(this.$title),this.domElement.appendChild(this.$children),this.title(r),this.parent){this.parent.children.push(this),this.parent.folders.push(this),this.parent.$children.appendChild(this.domElement);return}this.domElement.classList.add("lil-root"),l&&this.domElement.classList.add("lil-allow-touch-styles"),!sc&&n&&(tm(em),sc=!0),o?o.appendChild(this.domElement):t&&(this.domElement.classList.add("lil-auto-place","autoPlace"),document.body.appendChild(this.domElement)),s&&this.domElement.style.setProperty("--width",s+"px"),this._closeFolders=i}add(e,t,o,s,r){if(Object(o)===o)return new On(this,e,t,o);let i=e[t];switch(typeof i){case"number":return new Gn(this,e,t,o,s,r);case"boolean":return new Nn(this,e,t);case"string":return new In(this,e,t);case"function":return new ir(this,e,t)}console.error(`gui.add failed
	property:`,t,`
	object:`,e,`
	value:`,i)}addColor(e,t,o=1){return new Bn(this,e,t,o)}addFolder(e){let t=new a({parent:this,title:e});return this.root._closeFolders&&t.close(),t}load(e,t=!0){return e.controllers&&this.controllers.forEach(o=>{o instanceof ir||o._name in e.controllers&&o.load(e.controllers[o._name])}),t&&e.folders&&this.folders.forEach(o=>{o._title in e.folders&&o.load(e.folders[o._title])}),this}save(e=!0){let t={controllers:{},folders:{}};return this.controllers.forEach(o=>{if(!(o instanceof ir)){if(o._name in t.controllers)throw new Error(`Cannot save GUI with duplicate property "${o._name}"`);t.controllers[o._name]=o.save()}}),e&&this.folders.forEach(o=>{if(o._title in t.folders)throw new Error(`Cannot save GUI with duplicate folder "${o._title}"`);t.folders[o._title]=o.save()}),t}open(e=!0){return this._setClosed(!e),this.$title.setAttribute("aria-expanded",!this._closed),this.domElement.classList.toggle("lil-closed",this._closed),this}close(){return this.open(!1)}_setClosed(e){this._closed!==e&&(this._closed=e,this._callOnOpenClose(this))}show(e=!0){return this._hidden=!e,this.domElement.style.display=this._hidden?"none":"",this}hide(){return this.show(!1)}openAnimated(e=!0){return this._setClosed(!e),this.$title.setAttribute("aria-expanded",!this._closed),requestAnimationFrame(()=>{let t=this.$children.clientHeight;this.$children.style.height=t+"px",this.domElement.classList.add("lil-transition");let o=r=>{r.target===this.$children&&(this.$children.style.height="",this.domElement.classList.remove("lil-transition"),this.$children.removeEventListener("transitionend",o))};this.$children.addEventListener("transitionend",o);let s=e?this.$children.scrollHeight:0;this.domElement.classList.toggle("lil-closed",!e),requestAnimationFrame(()=>{this.$children.style.height=s+"px"})}),this}title(e){return this._title=e,this.$title.textContent=e,this}reset(e=!0){return(e?this.controllersRecursive():this.controllers).forEach(o=>o.reset()),this}onChange(e){return this._onChange=e,this}_callOnChange(e){this.parent&&this.parent._callOnChange(e),this._onChange!==void 0&&this._onChange.call(this,{object:e.object,property:e.property,value:e.getValue(),controller:e})}onFinishChange(e){return this._onFinishChange=e,this}_callOnFinishChange(e){this.parent&&this.parent._callOnFinishChange(e),this._onFinishChange!==void 0&&this._onFinishChange.call(this,{object:e.object,property:e.property,value:e.getValue(),controller:e})}onOpenClose(e){return this._onOpenClose=e,this}_callOnOpenClose(e){this.parent&&this.parent._callOnOpenClose(e),this._onOpenClose!==void 0&&this._onOpenClose.call(this,e)}destroy(){this.parent&&(this.parent.children.splice(this.parent.children.indexOf(this),1),this.parent.folders.splice(this.parent.folders.indexOf(this),1)),this.domElement.parentElement&&this.domElement.parentElement.removeChild(this.domElement),Array.from(this.children).forEach(e=>e.destroy())}controllersRecursive(){let e=Array.from(this.controllers);return this.folders.forEach(t=>{e=e.concat(t.controllersRecursive())}),e}foldersRecursive(){let e=Array.from(this.folders);return this.folders.forEach(t=>{e=e.concat(t.foldersRecursive())}),e}};import*as Ie from"./vendor/three-0.187.0/three.module.js";import{HalfFloatType as lm,NoBlending as cm,Timer as hm,Vector2 as nc,WebGLRenderTarget as dm}from"./vendor/three-0.187.0/three.module.js";var bs={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};import{ShaderMaterial as ic,UniformsUtils as nm}from"./vendor/three-0.187.0/three.module.js";import{BufferGeometry as am,Float32BufferAttribute as rc,OrthographicCamera as om,Mesh as sm}from"./vendor/three-0.187.0/three.module.js";var Pt=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},rm=new om(-1,1,1,-1,0,1),Un=class extends am{constructor(){super(),this.setAttribute("position",new rc([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new rc([0,2,0,0,2,0],2))}},im=new Un,Gt=class{constructor(e){this._mesh=new sm(im,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,rm)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var ys=class extends Pt{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof ic?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=nm.clone(e.uniforms),this.material=new ic({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Gt(this.material)}render(e,t,o){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=o.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var lr=class extends Pt{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,o){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let i,n;this.inverse?(i=0,n=1):(i=1,n=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,i,4294967295),r.buffers.stencil.setClear(n),r.buffers.stencil.setLocked(!0),e.setRenderTarget(o),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Yr=class extends Pt{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var Qr=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let o=e.getSize(new nc);this._width=o.width,this._height=o.height,t=new dm(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:lm}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new ys(bs),this.copyPass.material.blending=cm,this.timer=new hm}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),o=!1;for(let s=0,r=this.passes.length;s<r;s++){let i=this.passes[s];if(i.enabled!==!1){if(i.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),i.render(this.renderer,this.writeBuffer,this.readBuffer,e,o),i.needsSwap){if(o){let n=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(n.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(n.EQUAL,1,4294967295)}this.swapBuffers()}lr!==void 0&&(i instanceof lr?o=!0:i instanceof Yr&&(o=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new nc);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let o=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(o,s),this.renderTarget2.setSize(o,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(o,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};import{AdditiveBlending as fm,Color as cc,HalfFloatType as Vn,MeshBasicMaterial as pm,ShaderMaterial as Zr,UniformsUtils as hc,Vector2 as Co,Vector3 as cr,WebGLRenderTarget as $n}from"./vendor/three-0.187.0/three.module.js";import{Color as um}from"./vendor/three-0.187.0/three.module.js";var lc={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new um(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var _s=class a extends Pt{constructor(e,t=1,o,s){super(),this.strength=t,this.radius=o,this.threshold=s,this.resolution=e!==void 0?new Co(e.x,e.y):new Co(256,256),this.clearColor=new cc(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),i=Math.round(this.resolution.y/2);this.renderTargetBright=new $n(r,i,{type:Vn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let c=0;c<this.nMips;c++){let u=new $n(r,i,{type:Vn,depthBuffer:!1});u.texture.name="UnrealBloomPass.h"+c,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let d=new $n(r,i,{type:Vn,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+c,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),i=Math.round(i/2)}let n=lc;this.highPassUniforms=hc.clone(n.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Zr({uniforms:this.highPassUniforms,vertexShader:n.vertexShader,fragmentShader:n.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),i=Math.round(this.resolution.y/2);for(let c=0;c<this.nMips;c++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[c])),this.separableBlurMaterials[c].uniforms.invSize.value=new Co(1/r,1/i),r=Math.round(r/2),i=Math.round(i/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let h=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=h,this.bloomTintColors=[new cr(1,1,1),new cr(1,1,1),new cr(1,1,1),new cr(1,1,1),new cr(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=hc.clone(bs.uniforms),this.blendMaterial=new Zr({uniforms:this.copyUniforms,vertexShader:bs.vertexShader,fragmentShader:bs.fragmentShader,premultipliedAlpha:!0,blending:fm,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new cc,this._oldClearAlpha=1,this._basic=new pm,this._fsQuad=new Gt(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let o=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(o,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(o,s),this.renderTargetsVertical[r].setSize(o,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Co(1/o,1/s),o=Math.round(o/2),s=Math.round(s/2)}render(e,t,o,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let i=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=o.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=o.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let n=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=n.texture,this.separableBlurMaterials[l].uniforms.direction.value=a.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=a.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),n=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(o),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=i}_getSeparableBlurMaterial(e){let t=[],o=e/3;for(let i=0;i<e;i++)t.push(.39894*Math.exp(-.5*i*i/(o*o))/o);let s=[],r=[];for(let i=1;i<e;i+=2){let n=t[i],l=i+1<e?t[i+1]:0,h=n+l;s.push((i*n+(i+1)*l)/h),r.push(h)}return new Zr({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new Co(.5,.5)},direction:{value:new Co(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new Zr({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};_s.BlurDirectionX=new Co(1,0);_s.BlurDirectionY=new Co(0,1);import{ColorManagement as mm,RawShaderMaterial as vm,UniformsUtils as gm,LinearToneMapping as xm,ReinhardToneMapping as wm,CineonToneMapping as bm,AgXToneMapping as ym,ACESFilmicToneMapping as _m,NeutralToneMapping as Em,CustomToneMapping as Sm,SRGBTransfer as Tm}from"./vendor/three-0.187.0/three.module.js";var hr={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var Jr=class extends Pt{constructor(){super(),this.isOutputPass=!0,this.uniforms=gm.clone(hr.uniforms),this.material=new vm({name:hr.name,uniforms:this.uniforms,vertexShader:hr.vertexShader,fragmentShader:hr.fragmentShader}),this._fsQuad=new Gt(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,o){this.uniforms.tDiffuse.value=o.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},mm.getTransfer(this._outputColorSpace)===Tm&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===xm?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===wm?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===bm?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===_m?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===ym?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Em?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Sm&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};import*as ta from"./vendor/three-0.187.0/three.module.js";import*as ga from"./vendor/three-0.187.0/three.module.js";var dr=20,da={lat:36.42,lon:-121.915},xa=new Date("2026-12-22T00:21:00Z"),U={uTime:{value:0},uSunDir:{value:new ga.Vector3(-.82,.096,.56).normalize()},uSunColor:{value:new ga.Color(dr*.5,dr*.32,dr*.16)},uPreExposure:{value:1},uSkyCube:{value:null},uCloudShadowMap:{value:null},uCloudShadowMatrix:{value:new ga.Matrix4},uHeightMap:{value:null},uHeightBounds:{value:new ga.Vector4(0,0,1,1)},uMoonDir:{value:new ga.Vector3(.29,.32,-.9).normalize()},uMoonSunDir:{value:new ga.Vector3(-.82,.096,.56).normalize()},uMoonPhase:{value:new ga.Vector4(.94,.5,.0048,0)},uMoonFrame:{value:new ga.Matrix3},uMoonRadiance:{value:0},uMoonMean:{value:0}},dc=6e4,ur=.3;var Za=64,lo=36,fc=-16,pc=32,uc=6400,Rm=.3,Am=-2.5,Mm=1,Cm=[3,5.5],km=[.04,.12],Lm=.75,zm=[1.5,3.5],Fm=[.01,.1],Hm=2,Dm=.25,Pm=2.5,Nm={uniforms:{tDiffuse:{value:null},uTexel:{value:new ta.Vector2}},vertexShader:`
    varying vec2 vUv;
    void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,fragmentShader:`
    precision highp float;
    precision highp sampler2D;
    uniform sampler2D tDiffuse;
    uniform vec2 uTexel;   // size of one grid cell in uv
    varying vec2 vUv;
    void main() {
      // Average log luminance over a 4x4 pattern inside this grid cell.
      float acc = 0.0;
      for (int j = 0; j < 4; j++) for (int i = 0; i < 4; i++) {
        vec2 o = (vec2(float(i), float(j)) + 0.5) / 4.0 - 0.5;
        vec3 c = texture2D(tDiffuse, vUv + o * uTexel).rgb;
        float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
        acc += log2(clamp(l, 1e-5, 6e4));
      }
      float v = clamp((acc / 16.0 - ${fc.toFixed(1)}) / ${pc.toFixed(1)}, 0.0, 1.0);
      // Two-byte fixed point in R (high) and G (low).
      float hi = floor(v * 255.0) / 255.0;
      float lo = fract(v * 255.0);
      gl_FragColor = vec4(hi, lo, 0.0, 1.0);
    }`},ei=class extends Pt{constructor(e,t={}){super(),this.needsSwap=!1,this.renderer=e,this.enabled=!0,this.key=t.key??.11,this.daylight=0,this.compensation=t.compensation??0,this.tauUp=t.tauUp??1.2,this.tauDown=t.tauDown??.6,this.minExposure=.02,this.maxExposure=.85*uc,this.absExposure=null,this.follower=null,this.glare=0,this.adaptLuminance=1e3,this._readPre=1,this._lastSet=null,this.target=new ta.WebGLRenderTarget(Za,lo,{type:ta.UnsignedByteType,depthBuffer:!1}),this.quad=new Gt(new ta.ShaderMaterial(Nm)),this.pixels=new Uint8Array(Za*lo*4),this.weights=this._meterWeights(),this.flatWeights=new Float32Array(Za*lo).fill(1),this.submerged=!1,this.average=null,this.pending=!1,this.frame=0,this.lastTime=performance.now()}_meterWeights(){let e=new Float32Array(Za*lo);for(let t=0;t<lo;t++)for(let o=0;o<Za;o++){let s=(o+.5)/Za-.5,r=(t+.5)/lo,i=Math.exp(-(s*s)/.18),n=r<.66?1:1-.7*(r-.66)/.34;e[t*Za+o]=i*n}return e}reset(){this.average=null,this.absExposure=null,this.follower=null}render(e,t,o){let s=performance.now(),r=Math.min(.25,(s-this.lastTime)/1e3);if(this.lastTime=s,!this.pending&&this.frame++%3===0){let h=this.quad.material;h.uniforms.tDiffuse.value=o.texture,h.uniforms.uTexel.value.set(1/Za,1/lo),e.setRenderTarget(this.target),this.quad.render(e),this.pending=!0;let c=U.uPreExposure.value;e.readRenderTargetPixelsAsync(this.target,0,0,Za,lo,this.pixels).then(()=>{this._readPre=c,this._ingest()}).catch(()=>{}).finally(()=>{this.pending=!1})}let i=U.uPreExposure.value,n=2**this.compensation,l=this.maxExposure*n;if(this.average==null)e.toneMappingExposure=Math.min(e.toneMappingExposure,l/i);else{(this.absExposure==null||e.toneMappingExposure!==this._lastSet)&&(this.absExposure=this.follower=e.toneMappingExposure*i);let h=this.average/this._readPre;this.adaptLuminance=h*uc;let c=ta.MathUtils.smoothstep(Math.log10(Math.max(this.adaptLuminance,1e-9)),Am,Mm),u=this.key*ta.MathUtils.lerp(Rm,1,c)*2**(1.2*this.daylight),[d,f]=this.submerged?Fm:km,p=2**(-(this.submerged?Hm:Lm)*ta.MathUtils.smoothstep(this.glare,d,f)),m=ta.MathUtils.clamp(u*n*p/h,this.minExposure,l),v=this.absExposure,x=m>v?this.tauUp:this.tauDown,g=this._snap,w=g?1:1-Math.exp(-r/x);this._snap=!1,this.absExposure=Math.exp(Math.log(v)+(Math.log(m)-Math.log(v))*w);let E=g?1:1-Math.exp(-r/Pm);this.follower=Math.exp(Math.log(this.follower)+(Math.log(this.absExposure)-Math.log(this.follower))*E);let b=Dm*Math.min(0,Math.log(this.absExposure)-Math.log(this.follower)),y=ta.MathUtils.clamp(this.absExposure*Math.exp(b),this.minExposure,l);e.toneMappingExposure=this._lastSet=y/i}}_ingest(){let e=this.pixels,t=this.submerged?this.flatWeights:this.weights,o=new Float32Array(Za*lo);for(let f=0;f<o.length;f++)o[f]=(e[4*f]+e[4*f+1]/255)/255*pc+fc;let s=Float32Array.from(o).sort(),r=s[Math.floor(s.length*.97)],i=0,n=0;for(let f=0;f<o.length;f++){let p=Math.min(o[f],r);i+=p*t[f],n+=t[f]}let l=this.average==null,h=i/n;this.average=2**h;let c=0,[u,d]=this.submerged?zm:Cm;for(let f=0;f<o.length;f++)c+=t[f]*ta.MathUtils.smoothstep(o[f]-h,u,d);this.glare=c/n,l&&(this._snap=!0)}setSize(){}dispose(){this.target.dispose(),this.quad.dispose()}};import*as ai from"./vendor/three-0.187.0/three.module.js";var Wm=.65,Bm=.5,Gm=-2.5,Om={uniforms:{tDiffuse:{value:null},uStrength:{value:0}},vertexShader:`
    varying vec2 vUv;
    void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,fragmentShader:`
    precision highp float;
    precision highp sampler2D;
    uniform sampler2D tDiffuse;
    uniform float uStrength;
    varying vec2 vUv;
    void main() {
      vec3 c = texture2D(tDiffuse, vUv).rgb;
      // Scotopic luminance, normalised so white keeps its luminance.
      float rod = dot(c, vec3(0.02, 0.45, 0.53));
      // A cool cast of luminance 1.
      vec3 tint = vec3(0.86, 0.98, 1.22) / dot(vec3(0.86, 0.98, 1.22), vec3(0.2126, 0.7152, 0.0722));
      gl_FragColor = vec4(mix(c, rod * tint, uStrength), 1.0);
    }`},ti=class extends Pt{constructor(e){super(),this.autoExposure=e,this.quad=new Gt(new ai.ShaderMaterial(Om)),this.enabled=!1}update(){let e=Math.max(this.autoExposure.enabled?this.autoExposure.adaptLuminance:1e3,1e-9),t=Wm*(1-ai.MathUtils.smoothstep(Math.log10(e),Gm,Bm));this.quad.material.uniforms.uStrength.value=t,this.enabled=t>.003}render(e,t,o){this.quad.material.uniforms.tDiffuse.value=o.texture,e.setRenderTarget(this.renderToScreen?null:t),this.quad.render(e)}dispose(){this.quad.dispose(),this.quad.material.dispose()}};import*as mc from"./vendor/three-0.187.0/three.module.js";import{Vector2 as Im}from"./vendor/three-0.187.0/three.module.js";var qn={name:"FXAAShader",uniforms:{tDiffuse:{value:null},resolution:{value:new Im(1/1024,1/512)}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec2 resolution;
		varying vec2 vUv;

		#define EDGE_STEP_COUNT 6
		#define EDGE_GUESS 8.0
		#define EDGE_STEPS 1.0, 1.5, 2.0, 2.0, 2.0, 4.0
		const float edgeSteps[EDGE_STEP_COUNT] = float[EDGE_STEP_COUNT]( EDGE_STEPS );

		float _ContrastThreshold = 0.0312;
		float _RelativeThreshold = 0.063;
		float _SubpixelBlending = 1.0;

		vec4 Sample( sampler2D  tex2D, vec2 uv ) {

			return texture( tex2D, uv );

		}

		float SampleLuminance( sampler2D tex2D, vec2 uv ) {

			return dot( Sample( tex2D, uv ).rgb, vec3( 0.3, 0.59, 0.11 ) );

		}

		float SampleLuminance( sampler2D tex2D, vec2 texSize, vec2 uv, float uOffset, float vOffset ) {

			uv += texSize * vec2(uOffset, vOffset);
			return SampleLuminance(tex2D, uv);

		}

		struct LuminanceData {

			float m, n, e, s, w;
			float ne, nw, se, sw;
			float highest, lowest, contrast;

		};

		LuminanceData SampleLuminanceNeighborhood( sampler2D tex2D, vec2 texSize, vec2 uv ) {

			LuminanceData l;
			l.m = SampleLuminance( tex2D, uv );
			l.n = SampleLuminance( tex2D, texSize, uv,  0.0,  1.0 );
			l.e = SampleLuminance( tex2D, texSize, uv,  1.0,  0.0 );
			l.s = SampleLuminance( tex2D, texSize, uv,  0.0, -1.0 );
			l.w = SampleLuminance( tex2D, texSize, uv, -1.0,  0.0 );

			l.ne = SampleLuminance( tex2D, texSize, uv,  1.0,  1.0 );
			l.nw = SampleLuminance( tex2D, texSize, uv, -1.0,  1.0 );
			l.se = SampleLuminance( tex2D, texSize, uv,  1.0, -1.0 );
			l.sw = SampleLuminance( tex2D, texSize, uv, -1.0, -1.0 );

			l.highest = max( max( max( max( l.n, l.e ), l.s ), l.w ), l.m );
			l.lowest = min( min( min( min( l.n, l.e ), l.s ), l.w ), l.m );
			l.contrast = l.highest - l.lowest;
			return l;

		}

		bool ShouldSkipPixel( LuminanceData l ) {

			float threshold = max( _ContrastThreshold, _RelativeThreshold * l.highest );
			return l.contrast < threshold;

		}

		float DeterminePixelBlendFactor( LuminanceData l ) {

			float f = 2.0 * ( l.n + l.e + l.s + l.w );
			f += l.ne + l.nw + l.se + l.sw;
			f *= 1.0 / 12.0;
			f = abs( f - l.m );
			f = clamp( f / l.contrast, 0.0, 1.0 );

			float blendFactor = smoothstep( 0.0, 1.0, f );
			return blendFactor * blendFactor * _SubpixelBlending;

		}

		struct EdgeData {

			bool isHorizontal;
			float pixelStep;
			float oppositeLuminance, gradient;

		};

		EdgeData DetermineEdge( vec2 texSize, LuminanceData l ) {

			EdgeData e;
			float horizontal =
				abs( l.n + l.s - 2.0 * l.m ) * 2.0 +
				abs( l.ne + l.se - 2.0 * l.e ) +
				abs( l.nw + l.sw - 2.0 * l.w );
			float vertical =
				abs( l.e + l.w - 2.0 * l.m ) * 2.0 +
				abs( l.ne + l.nw - 2.0 * l.n ) +
				abs( l.se + l.sw - 2.0 * l.s );
			e.isHorizontal = horizontal >= vertical;

			float pLuminance = e.isHorizontal ? l.n : l.e;
			float nLuminance = e.isHorizontal ? l.s : l.w;
			float pGradient = abs( pLuminance - l.m );
			float nGradient = abs( nLuminance - l.m );

			e.pixelStep = e.isHorizontal ? texSize.y : texSize.x;

			if (pGradient < nGradient) {

				e.pixelStep = -e.pixelStep;
				e.oppositeLuminance = nLuminance;
				e.gradient = nGradient;

			} else {

				e.oppositeLuminance = pLuminance;
				e.gradient = pGradient;

			}

			return e;

		}

		float DetermineEdgeBlendFactor( sampler2D  tex2D, vec2 texSize, LuminanceData l, EdgeData e, vec2 uv ) {

			vec2 uvEdge = uv;
			vec2 edgeStep;
			if (e.isHorizontal) {

				uvEdge.y += e.pixelStep * 0.5;
				edgeStep = vec2( texSize.x, 0.0 );

			} else {

				uvEdge.x += e.pixelStep * 0.5;
				edgeStep = vec2( 0.0, texSize.y );

			}

			float edgeLuminance = ( l.m + e.oppositeLuminance ) * 0.5;
			float gradientThreshold = e.gradient * 0.25;

			vec2 puv = uvEdge + edgeStep * edgeSteps[0];
			float pLuminanceDelta = SampleLuminance( tex2D, puv ) - edgeLuminance;
			bool pAtEnd = abs( pLuminanceDelta ) >= gradientThreshold;

			for ( int i = 1; i < EDGE_STEP_COUNT && !pAtEnd; i++ ) {

				puv += edgeStep * edgeSteps[i];
				pLuminanceDelta = SampleLuminance( tex2D, puv ) - edgeLuminance;
				pAtEnd = abs( pLuminanceDelta ) >= gradientThreshold;

			}

			if ( !pAtEnd ) {

				puv += edgeStep * EDGE_GUESS;

			}

			vec2 nuv = uvEdge - edgeStep * edgeSteps[0];
			float nLuminanceDelta = SampleLuminance( tex2D, nuv ) - edgeLuminance;
			bool nAtEnd = abs( nLuminanceDelta ) >= gradientThreshold;

			for ( int i = 1; i < EDGE_STEP_COUNT && !nAtEnd; i++ ) {

				nuv -= edgeStep * edgeSteps[i];
				nLuminanceDelta = SampleLuminance( tex2D, nuv ) - edgeLuminance;
				nAtEnd = abs( nLuminanceDelta ) >= gradientThreshold;

			}

			if ( !nAtEnd ) {

				nuv -= edgeStep * EDGE_GUESS;

			}

			float pDistance, nDistance;
			if ( e.isHorizontal ) {

				pDistance = puv.x - uv.x;
				nDistance = uv.x - nuv.x;

			} else {

				pDistance = puv.y - uv.y;
				nDistance = uv.y - nuv.y;

			}

			float shortestDistance;
			bool deltaSign;
			if ( pDistance <= nDistance ) {

				shortestDistance = pDistance;
				deltaSign = pLuminanceDelta >= 0.0;

			} else {

				shortestDistance = nDistance;
				deltaSign = nLuminanceDelta >= 0.0;

			}

			if ( deltaSign == ( l.m - edgeLuminance >= 0.0 ) ) {

				return 0.0;

			}

			return 0.5 - shortestDistance / ( pDistance + nDistance );

		}

		vec4 ApplyFXAA( sampler2D  tex2D, vec2 texSize, vec2 uv ) {

			LuminanceData luminance = SampleLuminanceNeighborhood( tex2D, texSize, uv );
			if ( ShouldSkipPixel( luminance ) ) {

				return Sample( tex2D, uv );

			}

			float pixelBlend = DeterminePixelBlendFactor( luminance );
			EdgeData edge = DetermineEdge( texSize, luminance );
			float edgeBlend = DetermineEdgeBlendFactor( tex2D, texSize, luminance, edge, uv );
			float finalBlend = max( pixelBlend, edgeBlend );

			if (edge.isHorizontal) {

				uv.y += edge.pixelStep * finalBlend;

			} else {

				uv.x += edge.pixelStep * finalBlend;

			}

			return Sample( tex2D, uv );

		}

		void main() {

			gl_FragColor = ApplyFXAA( tDiffuse, resolution.xy, vUv );

		}`};var Um=`
precision highp float;
precision highp int;
precision highp sampler2D;
`;function Vm(){let a=qn.fragmentShader,e=(t,o,s)=>{t.test(a)?a=a.replace(t,o):console.warn(`fxaa: FXAAShader changed; ${s} stays at three's default`)};return e(/float\s+_SubpixelBlending\s*=\s*[0-9.]+\s*;/,"uniform float _SubpixelBlending;","subpixel blending"),e(/#define EDGE_STEP_COUNT 6\s*#define EDGE_GUESS 8\.0\s*#define EDGE_STEPS [^\n]*/,`#define EDGE_STEP_COUNT 10
#define EDGE_GUESS 12.0
#define EDGE_STEPS 1.0, 1.5, 2.0, 2.0, 2.0, 2.0, 2.0, 2.0, 4.0, 8.0`,"the edge search"),{name:"FXAA",uniforms:{tDiffuse:{value:null},resolution:{value:new mc.Vector2(1/1024,1/512)},_SubpixelBlending:{value:.5}},vertexShader:qn.vertexShader,fragmentShader:Um+a}}var oi=class extends ys{constructor({subpixel:e=.5}={}){super(Vm()),this.material.name="fxaa",this.uniforms._SubpixelBlending&&(this.uniforms._SubpixelBlending.value=e)}get subpixel(){return this.uniforms._SubpixelBlending?.value??1}set subpixel(e){this.uniforms._SubpixelBlending&&(this.uniforms._SubpixelBlending.value=e)}setSize(e,t){this.uniforms.resolution.value.set(1/e,1/t)}};var $m=["SAMPLER_2D","SAMPLER_3D","SAMPLER_CUBE","SAMPLER_2D_SHADOW","SAMPLER_2D_ARRAY","SAMPLER_2D_ARRAY_SHADOW","SAMPLER_CUBE_SHADOW","INT_SAMPLER_2D","INT_SAMPLER_3D","INT_SAMPLER_CUBE","INT_SAMPLER_2D_ARRAY","UNSIGNED_INT_SAMPLER_2D","UNSIGNED_INT_SAMPLER_3D","UNSIGNED_INT_SAMPLER_CUBE","UNSIGNED_INT_SAMPLER_2D_ARRAY"],qm=a=>a.replace(/\/\*[\s\S]*?\*\//g," ").replace(/\/\/[^\n]*/g,"");function vc(a){let e=qm(a),t=new Map,o=(f,p)=>{t.has(f)||t.set(f,[]),t.get(f).push(p)},s=e.replace(/\\\r?\n/g," ").split(`
`),r=[];for(let f of s){let p=/^\s*#\s*define\s+([A-Za-z_]\w*)(\([^)]*\))?\s*(.*)$/.exec(f);p&&o(p[1],p[3]),/^\s*#/.test(f)||r.push(f)}let i=r.join(`
`),n=0,l=-1,h=null;for(let f=0;f<i.length;f++){let p=i[f];if(p==="{"){if(n===0){let m=i.slice(Math.max(0,f-400),f),v=/([A-Za-z_]\w*)\s*\([^(){};]*\)\s*$/.exec(m);h=v?v[1]:null,l=f}n++}else p==="}"&&(n--,n===0&&h&&(o(h,i.slice(l,f+1)),h=null))}let c=new Set(["main"]),u=["main"],d="";for(;u.length;)for(let f of t.get(u.pop())||[]){d+=`${f}
`;for(let p of f.match(/[A-Za-z_]\w*/g)||[])t.has(p)&&!c.has(p)&&(c.add(p),u.push(p))}return d}function jm(a,e,t,o){let s=t.program,r=a.getProgramParameter(s,a.ACTIVE_UNIFORMS),i=vc(a.getShaderSource(t.vertexShader)||""),n=vc(a.getShaderSource(t.fragmentShader)||""),l=[],h=0,c=0,u=0;for(let d=0;d<r;d++){let f=a.getActiveUniform(s,d),p=e.get(f.type);if(!p)continue;let m=f.name.replace(/\[0\]$/,""),v=m.split(".").pop().replace(/\[\d+\]/g,""),x=new RegExp(`\\b${v}\\b`),g=[];x.test(i)&&g.push("vertex"),(x.test(n)||!g.length)&&g.push("fragment"),l.push({name:m,type:p,size:f.size,stages:g}),u+=f.size,g.includes("vertex")&&(h+=f.size),g.includes("fragment")&&(c+=f.size)}return l.sort((d,f)=>d.name.localeCompare(f.name)),{name:o||t.name||"(unnamed)",id:t.id,total:u,vertex:h,fragment:c,samplers:l}}function gc(a,e=new Map,t=[]){let o=a.getContext(),s=new Map;for(let[l,h]of t){let c=h&&a.properties.get(h).programs;if(!c)continue;let u=`${l.name||l.type} / ${h.name||h.type}`;for(let d of c.values())s.has(d)||s.set(d,u)}let r=new Map;for(let l of $m)o[l]!==void 0&&r.set(o[l],l);for(let l of a.info.programs)!l.program||e.has(l.cacheKey)||o.getProgramParameter(l.program,o.LINK_STATUS)&&e.set(l.cacheKey,jm(o,r,l,s.get(l)));let i=[...e.values()].sort((l,h)=>h.total-l.total||h.fragment-l.fragment||l.name.localeCompare(h.name)),n={total:0,vertex:0,fragment:0};for(let l of i)for(let h in n)n[h]=Math.max(n[h],l[h]);return{programs:i,max:n,limits:{fragment:o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),vertex:o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),combined:o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS)}}}import*as Je from"./vendor/three-0.187.0/three.module.js";var Km=1024,ko=`
#ifndef BEACH_DATA_ATLAS
#define BEACH_DATA_ATLAS
uniform highp sampler2D uDataAtlas;   // RGBA32F, texelFetch only (src/lib/dataAtlas.js)
// The row is exact: the width is a power of two and i < 2^24.
vec4 da_texel(int i) {
  int w = textureSize(uDataAtlas, 0).x, y = int(float(i) / float(w));
  return texelFetch(uDataAtlas, ivec2(i - y * w, y), 0);
}
vec4 da_block(ivec4 region, ivec2 ij) { return texelFetch(uDataAtlas, region.xy + ij, 0); }
#endif
`,xc=new Je.DataTexture(new Float32Array(4),1,1,Je.RGBAFormat,Je.FloatType);xc.needsUpdate=!0;var jn=class{constructor(){this.uniform={value:xc},this.tables=[],this.texels=0,this.blocks=new Map,this.rt=null,this.width=0,this.height=0,this.layoutDirty=!0,this.staticDirty=!0}addTable(e){if(!(e instanceof Float32Array)||e.length%4)throw new Error("dataAtlas.addTable: RGBA Float32Array expected");let t=this.texels,o=e.length/4;return this.tables.push({data:e,base:t,texels:o}),this.texels+=o,this.layoutDirty=this.staticDirty=!0,t}block(e,t,o){let s=this.blocks.get(e);return s||(s={w:0,h:0,region:new Je.Vector4},this.blocks.set(e,s)),(s.w!==t||s.h!==o)&&(s.w=t,s.h=o,this.layoutDirty=!0),s.region}_layout(e){let t=Math.ceil(this.texels/e),o=0,s=0;for(let r of this.blocks.values())o+r.w>e&&(t+=s,o=0,s=0),r.region.set(o,t,r.w,r.h),o+=r.w,s=Math.max(s,r.h);return Math.max(1,t+s)}update(e){if(this.layoutDirty){let t=Km;for(let s of this.blocks.values())for(;t<s.w;)t*=2;t=Math.max(t,this.width);let o=this._layout(t);if(this.layoutDirty=!1,o>this.height||t!==this.width){let s=this.width===t?this.rt:null,r=this.height;s||this.rt?.dispose(),this.width=t,this.height=o+64,this.rt=new Je.WebGLRenderTarget(t,this.height,{type:Je.FloatType,format:Je.RGBAFormat,depthBuffer:!1,generateMipmaps:!1,minFilter:Je.NearestFilter,magFilter:Je.NearestFilter,wrapS:Je.ClampToEdgeWrapping,wrapT:Je.ClampToEdgeWrapping}),this.rt.texture.name="data-atlas",e.initRenderTarget(this.rt),s?(e.copyTextureToTexture(s.texture,this.rt.texture,new Je.Box2(new Je.Vector2(0,0),new Je.Vector2(t,r)),new Je.Vector2(0,0)),s.dispose()):this.staticDirty=!0,this.uniform.value=this.rt.texture}}if(this.staticDirty&&this.rt){let t=this.width,o=Math.ceil(this.texels/t);if(o){let s=new Float32Array(t*o*4);for(let i of this.tables)s.set(i.data,i.base*4);let r=new Je.DataTexture(s,t,o,Je.RGBAFormat,Je.FloatType);e.copyTextureToTexture(r,this.rt.texture,null,new Je.Vector2(0,0))}this.staticDirty=!1}}copy(e,t,o){this.update(e),e.copyTextureToTexture(t,this.rt.texture,new Je.Box2(new Je.Vector2(0,0),new Je.Vector2(o.z,o.w)),new Je.Vector2(o.x,o.y))}draw(e,t,o,s){this.update(e);let r=e.getRenderTarget();this.rt.viewport.set(s.x,s.y,s.z,s.w),this.rt.scissor.set(s.x,s.y,s.z,s.w),this.rt.scissorTest=!0,e.setRenderTarget(this.rt),e.render(t,o),e.setRenderTarget(r)}},Lt=new jn;var Xe=Math.PI/180;function Ko(a,e,t){let s=(a.getTime()/864e5+24405875e-1-2451545)/36525,r=(280.46646+s*(36000.76983+3032e-7*s))%360,i=357.52911+s*(35999.05029-1537e-7*s),n=.016708634-s*(42037e-9+1267e-10*s),l=Math.sin(i*Xe)*(1.914602-s*(.004817+14e-6*s))+Math.sin(2*i*Xe)*(.019993-101e-6*s)+Math.sin(3*i*Xe)*289e-6,h=r+l,c=125.04-1934.136*s,u=h-.00569-.00478*Math.sin(c*Xe),f=23+(26+(21.448-s*(46.815+s*(59e-5-s*.001813)))/60)/60+.00256*Math.cos(c*Xe),p=Math.asin(Math.sin(f*Xe)*Math.sin(u*Xe))/Xe,m=Math.tan(f/2*Xe)**2,v=4/Xe*(m*Math.sin(2*r*Xe)-2*n*Math.sin(i*Xe)+4*n*m*Math.sin(i*Xe)*Math.cos(2*r*Xe)-.5*m*m*Math.sin(4*r*Xe)-1.25*n*n*Math.sin(2*i*Xe)),g=(a.getUTCHours()*60+a.getUTCMinutes()+a.getUTCSeconds()/60+v+4*t+1440)%1440,w=g/4<0?g/4+180:g/4-180,E=Math.sin(e*Xe)*Math.sin(p*Xe)+Math.cos(e*Xe)*Math.cos(p*Xe)*Math.cos(w*Xe),b=Math.acos(Math.min(1,Math.max(-1,E)))/Xe,y=Math.acos(Math.min(1,Math.max(-1,(Math.sin(e*Xe)*E-Math.sin(p*Xe))/(Math.cos(e*Xe)*Math.sin(b*Xe)))))/Xe;return y=w>0?(y+180)%360:(540-y)%360,{elevation:90-b,azimuth:y}}function _c(a,e,t){let o=a*Xe,s=e*Xe;return t.set(Math.cos(o)*Math.sin(s),Math.sin(o),-Math.cos(o)*Math.cos(s)),t}var wc=69.2,We=a=>a*Xe,Kn=a=>(a%360+360)%360,Xm=[[0,0,1,0,6288774,-20905355],[2,0,-1,0,1274027,-3699111],[2,0,0,0,658314,-2955968],[0,0,2,0,213618,-569925],[0,1,0,0,-185116,48888],[0,0,0,2,-114332,-3149],[2,0,-2,0,58793,246158],[2,-1,-1,0,57066,-152138],[2,0,1,0,53322,-170733],[2,-1,0,0,45758,-204586],[0,1,-1,0,-40923,-129620],[1,0,0,0,-34720,108743],[0,1,1,0,-30383,104755],[2,0,0,-2,15327,10321],[0,0,1,2,-12528,0],[0,0,1,-2,10980,79661],[4,0,-1,0,10675,-34782],[0,0,3,0,10034,-23210],[4,0,-2,0,8548,-21636],[2,1,-1,0,-7888,24208],[2,1,0,0,-6766,30824],[1,0,-1,0,-5163,-8379],[1,1,0,0,4987,-16675],[2,-1,1,0,4036,-12831],[2,0,2,0,3994,-10445],[4,0,0,0,3861,-11650],[2,0,-3,0,3665,14403],[0,1,-2,0,-2689,-7003],[2,0,-1,2,-2602,0],[2,-1,-2,0,2390,10056],[1,0,1,0,-2348,6322],[2,-2,0,0,2236,-9884],[0,1,2,0,-2120,5751],[0,2,0,0,-2069,0],[2,-2,-1,0,2048,-4950],[2,0,1,-2,-1773,4130],[2,0,0,2,-1595,0],[4,-1,-1,0,1215,-3958],[0,0,2,2,-1110,0],[3,0,-1,0,-892,3258],[2,1,1,0,-810,2616],[4,-1,-2,0,759,-1897],[0,2,-1,0,-713,-2117],[2,2,-1,0,-700,2354],[2,1,-2,0,691,0],[2,-1,0,-2,596,0],[4,0,1,0,549,-1423],[0,0,4,0,537,-1117],[4,-1,0,0,520,-1571],[1,0,-2,0,-487,-1739],[2,1,0,-2,-399,0],[0,0,2,-2,-381,-4421],[1,1,1,0,351,0],[3,0,-2,0,-340,0],[4,0,-3,0,330,0],[2,-1,2,0,327,0],[0,2,1,0,-323,1165],[1,1,-1,0,299,0],[2,0,3,0,294,0],[2,0,-1,-2,0,8752]],Ym=[[0,0,0,1,5128122],[0,0,1,1,280602],[0,0,1,-1,277693],[2,0,0,-1,173237],[2,0,-1,1,55413],[2,0,-1,-1,46271],[2,0,0,1,32573],[0,0,2,1,17198],[2,0,1,-1,9266],[0,0,2,-1,8822],[2,-1,0,-1,8216],[2,0,-2,-1,4324],[2,0,1,1,4200],[2,1,0,-1,-3359],[2,-1,-1,1,2463],[2,-1,0,1,2211],[2,-1,-1,-1,2065],[0,1,-1,-1,-1870],[4,0,-1,-1,1828],[0,1,0,1,-1794],[0,0,0,3,-1749],[0,1,-1,1,-1565],[1,0,0,1,-1491],[0,1,1,1,-1475],[0,1,1,-1,-1410],[0,1,0,-1,-1344],[1,0,0,-1,-1335],[0,0,3,1,1107],[4,0,0,-1,1021],[4,0,-1,1,833],[0,0,1,-3,777],[4,0,-2,1,671],[2,0,0,-3,607],[2,0,2,-1,596],[2,-1,1,-1,491],[2,0,-2,1,-451],[0,0,3,-1,439],[2,0,2,1,422],[2,0,-3,-1,421],[2,1,-1,1,-366],[2,1,0,1,-351],[4,0,0,1,331],[2,-1,1,1,315],[2,-2,0,-1,302],[0,0,1,3,-283],[2,1,1,-1,-229],[1,1,0,-1,223],[1,1,0,1,223],[0,1,-2,-1,-220],[2,1,-1,-1,-220],[1,0,1,1,-185],[2,-1,-2,-1,181],[0,1,2,1,-177],[4,0,-2,-1,176],[4,-1,-1,-1,166],[1,0,1,-1,-164],[4,0,1,-1,132],[1,0,-1,-1,-119],[4,-1,0,-1,115],[2,-2,0,1,107]],Qm=1737.4,Xn=6378.14,bc=1495978707e-1;function Zm(a){let e=218.3164477+a*(481267.88123421+a*(-.0015786+a*(1855835023689734e-21-a/65194e3))),t=297.8501921+a*(445267.1114034+a*(-.0018819+a*(1/545868-a/113065e3))),o=357.5291092+a*(35999.0502909+a*(-1536e-7+a/2449e4)),s=134.9633964+a*(477198.8675055+a*(.0087414+a*(1/69699-a/14712e3))),r=93.272095+a*(483202.0175233+a*(-.0036539+a*(-1/3526e3+a/86331e4))),i=119.75+131.849*a,n=53.09+479264.29*a,l=313.45+481266.484*a,h=1-a*(.002516+74e-7*a),c=[1,h,h*h],u=0,d=0,f=0;for(let[p,m,v,x,g,w]of Xm){let E=We(p*t+m*o+v*s+x*r),b=c[Math.abs(m)];u+=g*b*Math.sin(E),d+=w*b*Math.cos(E)}for(let[p,m,v,x,g]of Ym)f+=g*c[Math.abs(m)]*Math.sin(We(p*t+m*o+v*s+x*r));return u+=3958*Math.sin(We(i))+1962*Math.sin(We(e-r))+318*Math.sin(We(n)),f+=-2235*Math.sin(We(e))+382*Math.sin(We(l))+175*Math.sin(We(i-r))+175*Math.sin(We(i+r))+127*Math.sin(We(e-s))-115*Math.sin(We(e+s)),{lambda:e+u/1e6,beta:f/1e6,dist:385000.56+d/1e3}}function Jm(a){let e=280.46646+a*(36000.76983+3032e-7*a),t=357.52911+a*(35999.05029-1537e-7*a),o=.016708634-a*(42037e-9+1267e-10*a),s=Math.sin(We(t))*(1.914602-a*(.004817+14e-6*a))+Math.sin(We(2*t))*(.019993-101e-6*a)+Math.sin(We(3*t))*289e-6,r=t+s,i=1.000001018*(1-o*o)/(1+o*Math.cos(We(r)));return{lambda:e+s,beta:0,dist:i}}function yc(a,e,t){let o=We(a),s=We(e),r=We(t),i=Math.cos(s)*Math.cos(o),n=Math.cos(s)*Math.sin(o),l=Math.sin(s);return[i,n*Math.cos(r)-l*Math.sin(r),n*Math.sin(r)+l*Math.cos(r)]}var Lo=(a,e)=>a[0]*e[0]+a[1]*e[1]+a[2]*e[2],Yn=(a,e)=>[a[1]*e[2]-a[2]*e[1],a[2]*e[0]-a[0]*e[2],a[0]*e[1]-a[1]*e[0]],co=(a,e)=>[a[0]*e,a[1]*e,a[2]*e],zo=(a,e)=>[a[0]-e[0],a[1]-e[1],a[2]-e[2]],jo=a=>co(a,1/Math.hypot(a[0],a[1],a[2]));function Ec(a,e,t){let o=a.getTime()/864e5+24405875e-1,s=(o+wc/86400-2451545)/36525,r=125.04452-1934.136261*s,i=280.4665+36000.7698*s,n=218.3165+481267.8813*s,l=(-17.2*Math.sin(We(r))-1.32*Math.sin(We(2*i))-.23*Math.sin(We(2*n))+.21*Math.sin(We(2*r)))/3600,h=(9.2*Math.cos(We(r))+.57*Math.cos(We(2*i))+.1*Math.cos(We(2*n))-.09*Math.cos(We(2*r)))/3600,u=23+26/60+(21.448-s*(46.815+s*(59e-5-.001813*s)))/3600+h,d=Zm(s),f=co(yc(d.lambda+l,d.beta,u),d.dist),p=Jm(s),m=co(yc(p.lambda+l-20.4898/3600/p.dist,0,u),p.dist*bc),x=280.46061837+360.98564736629*(o-2451545)+(387933e-9-s/3871e4)*s*s,g=We(Kn(x+l*Math.cos(We(u))+t)),w=We(e),E=Math.atan(.99664719*Math.tan(w)),b=.99664719*Math.sin(E),y=Math.cos(E),S=[Xn*y*Math.cos(g),Xn*y*Math.sin(g),Xn*b],R=zo(f,S),A=Math.hypot(...R),C=zo(m,S),H=Math.sin(g),D=Math.cos(g),G=Math.sin(w),K=Math.cos(w),Z=Fe=>{let ye=-H*Fe[0]+D*Fe[1],Qe=-G*D*Fe[0]-G*H*Fe[1]+K*Fe[2],lt=K*D*Fe[0]+K*H*Fe[1]+G*Fe[2];return[ye,lt,-Qe]},ee=jo(Z(R)),V=Math.asin(ee[1])/Xe,W=Kn(Math.atan2(ee[0],-ee[2])/Xe),Y=Math.max(V,-1.5),q=1.02/Math.tan(We(Y+10.3/(Y+5.11)))/60,ue=V+(V>-1.5?q:0),I=jo(zo(C,R)),L=jo(co(R,-1)),_=Math.max(-1,Math.min(1,Lo(I,L))),M=Math.acos(_)/Xe,z=jo(R),P=jo(zo([0,0,1],co(z,z[2]))),k=Yn(P,z),T=Fe=>Kn(Math.atan2(Lo(Fe,k),Lo(Fe,P))/Xe),F=T(zo(I,co(z,Lo(I,z)))),B=o+wc/86400-2451545,N=[125.045-.0529921*B,250.089-.1059842*B,260.008+13.0120009*B,176.625+13.3407154*B,357.529+.9856003*B,311.589+26.4057084*B,134.963+13.064993*B,276.617+.3287146*B,34.226+1.7484877*B,15.134-.1589763*B,119.743+.0036096*B,239.961+.1643573*B,25.053+12.9590088*B].map(Fe=>We(Fe)),[te,J,ae,me,ie,ve,we,de,X,se,be,Ke,Re]=N,fe=Math.sin,Ee=Math.cos,vt=269.9949+.0031*s-3.8787*fe(te)-.1204*fe(J)+.07*fe(ae)-.0172*fe(me)+.0072*fe(ve)-.0052*fe(se)+.0043*fe(Re),yt=66.5392+.013*s+1.5419*Ee(te)+.0239*Ee(J)-.0278*Ee(ae)+.0068*Ee(me)-.0029*Ee(ve)+9e-4*Ee(we)+8e-4*Ee(se)-9e-4*Ee(Re),la=38.3213+13.17635815*B-14e-13*B*B+3.561*fe(te)+.1208*fe(J)-.0642*fe(ae)+.0158*fe(me)+.0252*fe(ie)-.0066*fe(ve)-.0047*fe(we)-.0046*fe(de)+.0028*fe(X)+.0052*fe(se)+.004*fe(be)+.0019*fe(Ke)-.0044*fe(Re),va=[Ee(We(yt))*Ee(We(vt)),Ee(We(yt))*fe(We(vt)),fe(We(yt))],ea=[-fe(We(vt)),Ee(We(vt)),0],O=We(la),Q=zo(co(ea,Ee(O)),co(Yn(ea,va),fe(O))),oe=We((2306.2181*s+.30188*s*s+.017998*s**3)/3600),le=We((2306.2181*s+1.09468*s*s+.018203*s**3)/3600),ge=We((2004.3109*s-.42665*s*s-.041833*s**3)/3600),ze=Fe=>{let ye=Ee(oe)*Fe[0]-fe(oe)*Fe[1],Qe=fe(oe)*Fe[0]+Ee(oe)*Fe[1],lt=Fe[2],To=Ee(ge)*ye-fe(ge)*lt,ca=fe(ge)*ye+Ee(ge)*lt;return ye=To,lt=ca,[Ee(le)*ye-fe(le)*Qe,fe(le)*ye+Ee(le)*Qe,lt]},ke=jo(ze(va)),Se=jo(ze(Q)),Te=Yn(ke,Se),j=Math.asin(Lo(L,ke))/Xe,ne=Math.atan2(Lo(L,Te),Lo(L,Se))/Xe,_e=T(zo(ke,co(z,Lo(ke,z)))),Ae=We(ue),Ue=We(W);return{elevation:ue,azimuth:W,distanceKm:A,illumination:(1+_)/2,phaseAngle:M,brightLimbAngle:F,poleAngle:_e,subObserverLon:ne,subObserverLat:j,angularRadius:Math.asin(Qm/A),sunDistanceAu:Math.hypot(...zo(m,f))/bc,dir:[Math.cos(Ae)*Math.sin(Ue),Math.sin(Ae),-Math.cos(Ae)*Math.cos(Ue)],sunDir:Z(I),frame:[Z(Se),Z(Te),Z(ke)]}}import*as wt from"./vendor/three-0.187.0/three.module.js";function Yt(a,e,t){let o=Math.imul(a+65536,2376512323)^Math.imul(e+65536,3625334849)^Math.imul(t+65536,3407524639);return o=Math.imul(o^o>>>13,2246822507),o^=o>>>16,(o>>>0)/4294967296}function si(a,e){return Yt(a,e,0)}var fr=a=>a*a*a*(a*(a*6-15)+10);function Pe(a,e){let t=Math.floor(a),o=Math.floor(e),s=a-t,r=e-o,i=fr(s),n=fr(r),l=si(t,o),h=si(t+1,o),c=si(t,o+1),u=si(t+1,o+1);return l+(h-l)*i+(c-l)*n+(l-h-c+u)*i*n}function wa(a,e,t){let o=Math.floor(a),s=Math.floor(e),r=Math.floor(t),i=a-o,n=e-s,l=t-r,h=fr(i),c=fr(n),u=fr(l),d=Yt(o,s,r),f=Yt(o+1,s,r),p=Yt(o,s+1,r),m=Yt(o+1,s+1,r),v=Yt(o,s,r+1),x=Yt(o+1,s,r+1),g=Yt(o,s+1,r+1),w=Yt(o+1,s+1,r+1),E=d+(f-d)*h,b=p+(m-p)*h,y=v+(x-v)*h,S=g+(w-g)*h,R=E+(b-E)*c,A=y+(S-y)*c;return R+(A-R)*u}function Ot(a,e,t=5,o=2.03,s=.5){let r=0,i=.5,n=0;for(let l=0;l<t;l++){r+=i*Pe(a,e),n+=i;let h=.8*a-.6*e,c=.6*a+.8*e;a=h*o+17.3,e=c*o+9.1,i*=s}return r/n}function Qn(a,e,t=5,o=2.07,s=.5){let r=0,i=.5,n=0,l=1;for(let h=0;h<t;h++){let c=1-Math.abs(Pe(a,e)*2-1);c*=c,c*=l,l=Math.min(1,Math.max(0,c*1.6)),r+=i*c,n+=i;let u=.8*a-.6*e,d=.6*a+.8*e;a=u*o+31.7,e=d*o+3.3,i*=s}return r/n}function He(a){let e=a>>>0;return function(){e=e+1831565813>>>0;let t=e;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}var Sc={MHHW:2.657,MHW:2.443,MSL:1.893,MTL:1.904,MLW:1.364,MLLW:1.031},my=Sc.MSL-Sc.MLLW,ev=[["M2",.491,181.3,28.984104],["S2",.13,180.1,30],["N2",.112,155,28.43973],["K1",.366,219.6,15.041069],["M4",.001,272.7,57.96821],["O1",.229,203.5,13.943035],["S4",.001,343.5,60],["MN4",.001,233.4,57.423832],["NU2",.022,160.9,28.512583],["MU2",.013,114.7,27.968208],["2N2",.014,125.4,27.895355],["OO1",.011,246.4,16.139101],["LAM2",.003,213.6,29.455626],["S1",.008,317.1,15],["M1",.013,224.9,14.496694],["J1",.022,232.3,15.5854435],["SSA",.02,264.6,.0821373],["SA",.062,198.5,.0410686],["MF",.011,138.1,1.0980331],["RHO",.007,197,13.471515],["Q1",.041,194.8,13.398661],["T2",.007,165.3,29.958933],["R2",.001,163.2,30.041067],["2Q1",.005,191.7,12.854286],["P1",.115,215.8,14.958931],["2SM2",.001,348.1,31.015896],["M3",.003,7,43.47616],["L2",.011,213.4,29.528479],["2MK3",.001,126.8,42.92714],["K2",.037,170.6,30.082138],["MS4",.001,264,58.984104]],Yo=Math.PI/180,Xo=a=>(a%360+360)%360;function Tc(a){let t=(a/864e5+24405875e-1-2415020)/36525,o=(a/36e5%24+24)%24;return{T:Xo(180+15*o),s:Xo(270.434164+481267.8831*t-.001133*t*t+19e-7*t*t*t),h:Xo(279.696678+36000.768925*t+303e-6*t*t),p:Xo(334.329556+4069.0340329*t-.010325*t*t-12e-6*t*t*t),N:Xo(259.183275-1934.142008*t+.002078*t*t+2e-6*t*t*t),p1:Xo(281.220833+1.719175*t+453e-6*t*t+3e-6*t*t*t),omega:23.452294-.0130125*t}}function tv(a){let e=5.145*Yo,t=a.omega*Yo,o=a.N*Yo,s=Math.acos(Math.cos(e)*Math.cos(t)-Math.sin(e)*Math.sin(t)*Math.cos(o)),r=Math.atan(Math.cos(.5*(t-e))/Math.cos(.5*(t+e))*Math.tan(.5*o)),i=Math.atan(Math.sin(.5*(t-e))/Math.sin(.5*(t+e))*Math.tan(.5*o));r-=.5*o,i-=.5*o;let n=-(r+i),l=r-i,h=Math.atan2(Math.sin(2*s)*Math.sin(l),Math.sin(2*s)*Math.cos(l)+.3347),c=Math.atan2(Math.sin(s)**2*Math.sin(2*l),Math.sin(s)**2*Math.cos(2*l)+.0727),u=a.p*Yo-n,d=Math.tan(.5*s)**2,f=Math.atan2(Math.sin(2*u),1/(6*d)-Math.cos(2*u)),p=Math.sqrt(1-12*d*Math.cos(2*u)+36*d*d),m=Math.atan2((5*Math.cos(s)-1)*Math.sin(u),(7*Math.cos(s)+1)*Math.cos(u)),v=Math.sqrt(.25+1.5*Math.cos(s)*Math.cos(2*u)/Math.cos(.5*s)**2+2.25*Math.cos(s)**2/Math.cos(.5*s)**4);return{I:s,xi:n,nu:l,nup:h,nupp2:c,R:f,invRa:p,Q:m,invQa:v}}function av(a){let{I:e,nu:t}=a,o=Math.sin(e),s=Math.cos(.5*e),r=Math.sin(.5*e);return{Mf:o*o/.1578,O1:o*s*s/.38,J1:Math.sin(2*e)/.7214,OO1:o*r*r/.0164,M2:s**4/.9154,K1:Math.sqrt(.8965*Math.sin(2*e)**2+.6001*Math.sin(2*e)*Math.cos(t)+.1006),K2:Math.sqrt(19.0444*o**4+2.7702*o*o*Math.cos(2*t)+.0981)}}var tt=(a,e,t,o,s,r,i,n)=>({v:[a,e,t,o,s,r],u:i,f:n}),ba=a=>2*a.xi-2*a.nu,ri=a=>2*a.xi-a.nu,ov={M2:tt(2,-2,2,0,0,0,ba,a=>a.M2),S2:tt(2,0,0,0,0,0,()=>0,()=>1),N2:tt(2,-3,2,1,0,0,ba,a=>a.M2),K1:tt(1,0,1,0,0,-90,a=>-a.nup,a=>a.K1),M4:tt(4,-4,4,0,0,0,a=>2*ba(a),a=>a.M2**2),O1:tt(1,-2,1,0,0,90,ri,a=>a.O1),S4:tt(4,0,0,0,0,0,()=>0,()=>1),MN4:tt(4,-5,4,1,0,0,a=>2*ba(a),a=>a.M2**2),NU2:tt(2,-3,4,-1,0,0,ba,a=>a.M2),MU2:tt(2,-4,4,0,0,0,ba,a=>a.M2),"2N2":tt(2,-4,2,2,0,0,ba,a=>a.M2),OO1:tt(1,2,1,0,0,-90,a=>-2*a.xi-a.nu,a=>a.OO1),LAM2:tt(2,-1,0,1,0,180,ba,a=>a.M2),S1:tt(1,0,0,0,0,0,()=>0,()=>1),M1:tt(1,-1,1,1,0,-90,a=>a.xi-a.nu+a.Q,(a,e)=>a.O1*e.invQa),J1:tt(1,1,1,-1,0,-90,a=>-a.nu,a=>a.J1),SSA:tt(0,0,2,0,0,0,()=>0,()=>1),SA:tt(0,0,1,0,0,0,()=>0,()=>1),MF:tt(0,2,0,0,0,0,a=>-2*a.xi,a=>a.Mf),RHO:tt(1,-3,3,-1,0,90,ri,a=>a.O1),Q1:tt(1,-3,1,1,0,90,ri,a=>a.O1),T2:tt(2,0,-1,0,1,0,()=>0,()=>1),R2:tt(2,0,1,0,-1,180,()=>0,()=>1),"2Q1":tt(1,-4,1,2,0,90,ri,a=>a.O1),P1:tt(1,0,-1,0,0,90,()=>0,()=>1),"2SM2":tt(2,2,-2,0,0,0,a=>-ba(a),a=>a.M2),M3:tt(3,-3,3,0,0,0,a=>1.5*ba(a),a=>a.M2**1.5),L2:tt(2,-1,2,-1,0,180,a=>ba(a)-a.R,(a,e)=>a.M2*e.invRa),"2MK3":tt(3,-4,3,0,0,90,a=>2*ba(a)+a.nup,a=>a.M2**2*a.K1),K2:tt(2,0,2,0,0,0,a=>-a.nupp2,a=>a.K2),MS4:tt(4,-2,2,0,0,0,ba,a=>a.M2)};var Rc=new Map;function sv(a){let e=Rc.get(a);if(e)return e;let t=Date.UTC(a,0,1),o=Date.UTC(a,6,2),s=Tc(t),r=Tc(o),i=tv(r),n=av(i),l=[],h=[],c=[];for(let[u,d,f,p]of ev){let m=ov[u],v=m.v[0]*s.T+m.v[1]*s.s+m.v[2]*s.h+m.v[3]*s.p+m.v[4]*s.p1+m.v[5];l.push(d*m.f(n,i)),h.push(Xo(v+m.u(i)/Yo-f)*Yo),c.push(p*Yo/3600)}return e={t0:t,amp:Float64Array.from(l),phase:Float64Array.from(h),speed:Float64Array.from(c)},Rc.set(a,e),e}function ii(a){let e=typeof a=="number"?a:a.getTime(),t=sv(new Date(e).getUTCFullYear()),o=(e-t.t0)/1e3,s=0;for(let r=0;r<t.amp.length;r++)s+=t.amp[r]*Math.cos(t.speed[r]*o+t.phase[r]);return s}var uo=class{constructor(e){this.z=e.map(o=>o[0]),this.v=e.map(o=>o[1]);let t=this.z.length;this.m=new Float64Array(t);for(let o=1;o<t-1;o++){let s=this.z[o]-this.z[o-1],r=this.z[o+1]-this.z[o],i=(this.v[o]-this.v[o-1])/s,n=(this.v[o+1]-this.v[o])/r;this.m[o]=i*n>0?3*(s+r)/((2*r+s)/i+(r+2*s)/n):0}}seg(e){let t=this.z,o=0,s=t.length-1;for(;s-o>1;){let r=o+s>>1;t[r]<=e?o=r:s=r}return o}at(e){let t=this.z;if(e<=t[0])return this.v[0];if(e>=t[t.length-1])return this.v[t.length-1];let o=this.seg(e),s=t[o+1]-t[o],r=(e-t[o])/s,i=r*r,n=i*r;return(2*n-3*i+1)*this.v[o]+(n-2*i+r)*s*this.m[o]+(-2*n+3*i)*this.v[o+1]+(n-i)*s*this.m[o+1]}d(e){let t=this.z;if(e<=t[0]||e>=t[t.length-1])return 0;let o=this.seg(e),s=t[o+1]-t[o],r=(e-t[o])/s,i=r*r;return((6*i-6*r)*this.v[o]+(3*i-4*r+1)*s*this.m[o]+(-6*i+6*r)*this.v[o+1]+(3*i-2*r)*s*this.m[o+1])/s}},_t=new uo([[-7e3,1900],[-4800,900],[-3200,380],[-2200,90],[-1500,-110],[-1150,-185],[-900,-150],[-600,-72],[-300,-18],[0,0],[260,-18],[460,-64],[610,-125],[740,-195],[900,-240],[1200,-215],[1700,-260],[2600,-420],[4200,-620],[6e3,-820],[8500,-1050],[11e3,-1300],[14e3,-1500]]),rv=new uo([[-3e3,6],[-1350,8],[-1120,10],[-1e3,24],[-850,36],[-600,48],[-300,46],[0,43],[250,38],[450,30],[600,19],[700,8],[800,2],[1500,3],[6e3,3]]),iv=new uo([[-3e3,9],[-1300,6],[-1060,3.5],[-900,3.4],[-700,4.4],[-400,5.2],[0,5.6],[300,6.1],[450,8],[600,14],[720,26],[860,38],[1500,30],[6e3,40]]),nv=new uo([[-3e3,30],[-1e3,30],[-500,24],[0,22],[400,18],[700,14],[1500,14]]),lv=new uo([[-7e3,0],[440,0],[650,45],[850,170],[1100,200],[2e3,140],[6e3,90]]),cv=new uo([[-3e3,4],[-1100,3],[-900,2],[0,1.5],[400,2],[650,6],[850,24],[1100,30],[2e3,12]]),hv=new uo([[-7e3,.8],[-2200,.7],[-1400,.42],[-1e3,.4],[-650,.72],[0,1],[700,1.1],[3e3,1.2]]),dv=[{name:"south",a:[-175,900],b:[-600,905],r0:135,r1:95,h0:165,h1:95,rough:1},{name:"north-horn",a:[-110,-1110],b:[-300,-1135],r0:80,r1:45,h0:12,h1:5,rough:1},{name:"south-1",a:[650,2900],b:[-980,3420],r0:430,r1:170,h0:390,h1:120,rough:1},{name:"south-2",a:[950,5600],b:[-1750,6550],r0:620,r1:240,h0:570,h1:170,rough:1},{name:"south-3",a:[1300,9200],b:[-2650,10650],r0:920,r1:360,h0:760,h1:230,rough:1},{name:"north-far",a:[900,-4600],b:[-420,-5250],r0:320,r1:130,h0:70,h1:22,rough:.7}],uv=(()=>{let a=[],e=(t,o,s,r)=>a.push({x:t,z:o,r:s,h:r});return e(-640,880,22,9),e(-610,840,12,4),e(-560,812,9,2.5),e(-680,930,30,16),e(-500,820,7,1.6),e(-450,800,6,1.2),e(-720,860,10,3),e(-395,790,8,.8),e(-330,760,5,.9),e(-290,742,4,.5),e(-330,-1120,14,4),e(-350,-1150,8,2),e(-300,-1090,7,1.5),e(-255,-1065,6,.8),e(-370,-1100,5,1),e(-220,-1040,4,.5),a})(),Jn=(a,e,t)=>a<e?e:a>t?t:a,at=(a,e,t)=>{let o=Jn((t-a)/(e-a),0,1);return o*o*(3-2*o)},el=(a,e,t)=>{let o=Jn(.5+.5*(e-a)/t,0,1);return a*(1-o)+e*o+t*o*(1-o)},fv=2.8,Lc=.09,Ac=[14,40],pv=3,mv=.03,vv=1.8,gv=3,zc=.12,Mc=Math.pow(2/3*zc*31,3),xv=(a,e,t)=>-el(-a,-e,t),ho={s:NaN,fade:0,c1:0,a1:0,c2:0,a2:0};function wv(a){return a===ho.s||(ho.s=a,ho.fade=at(-1250,-950,a)*at(760,560,a),ho.c1=58+12*Math.sin(a/260*2*Math.PI+.7)+(Pe(a/90,1.7)-.5)*12,ho.a1=vv*(.85+.3*Pe(a/150,3.3)),ho.c2=115+18*Math.sin(a/520*2*Math.PI+2.1)+(Pe(a/160,6.1)-.5)*16,ho.a2=gv*(.85+.3*Pe(a/230,8.9))),ho}var Qo={on:!1,z:325,head:170,width:55,depth:12};function Fc(a){Qo.on=!!a}function bv(a,e){if(!Qo.on)return 0;let t=Math.exp(-(((e-Qo.z)/Qo.width)**2));return t<.001?0:t*Qo.depth*at(Qo.head-40,Qo.head+120,a)*at(650,380,a)}function yv(a,e=0){let t=d=>zc*(Math.pow(d+Mc,.6666666666666666)-Math.pow(Mc,.6666666666666666))+mv*d,o=bv(a,e),s=t(a)+o;if(a>400)return-s;let r=wv(e),i=Math.exp(-(((a-r.c1)/14)**2)),n=Math.exp(-(((a-r.c2)/24)**2)),l=s-(Math.max(t(r.c1)-r.a1,0)*i+Math.max(t(r.c2)-r.a2,0)*n*(1-Math.min(o/4,1)))*r.fade,h=s+(pv-s)*r.fade,c=r.fade>0?r.c1:60,u=xv(Lc*a,h,.4)*(1-at(c-26,c-6,a)*r.fade);return-el(l,u,.3)}var _v=.6,Zn=[.15,.45],Hc=17,Ev=1,Es=Math.PI*Ev/Hc,Dc=a=>{let e=Math.sin(Math.PI*a);return(Math.sqrt(e*e+Es*Es)-Es)/(Math.sqrt(1+Es*Es)-Es)},Sv=(()=>{let a=0;for(let e=0;e<1e3;e++)a+=Dc((e+.5)/1e3);return a/1e3})();function Cc(a,e){let t=at(-1050,-900,a)*at(720,600,a);if(t<=0||e<-3.4||e>2.8)return 0;let o=a/190+.45*(Pe(a/420,12.7)-.5),s=_v*(.55+.45*Pe(a/300,14.1))*Math.sin(2*Math.PI*o),r=at(-3.4,-1.8,e)*at(2.8,1.2,e),i=a/Hc+1.3*(Pe(a/55,16.3)-.5)+.6*(Pe(a/21,18.9)-.5),n=i-Math.floor(i),l=2*(Sv-Dc(n)),h=Zn[0]+(Zn[1]-Zn[0])*Pe(a/80,20.5),c=at(-1.5,-.6,e)*at(2.3,1.4,e);return t*(s*r+.5*h*l*c)}function kc(a){let e=at(Ac[0],Ac[1],a);return Lc*a*(1-e)+fv*e}function Tv(a){return 250*(1-Math.exp(-a/600))+.09*a}function Rv(a,e,t,o){let s=hv.at(e),r=Tv(t),i=e+340*(Ot(t/800+3.1,e/800-1.7,3)-.5)+.12*t,n=Ot(i/430+11.3,t/2600+.4,3),l=1-Math.min(1,Math.abs(n-.5)*2),h=l*l*(3-2*l),c=i+60*(Pe(t/150+7.7,e/150)-.5),u=Pe(c/95+5.5,t/600+2.2),d=1-Math.min(1,Math.abs(u-.5)*3.2),f=d*Math.sqrt(d),p=at(10,400,t),m=at(0,60,t),v=r*(1.08-.36*h*p)-(8+.1*r)*f*m;return v+=(Ot(a/1500+2,e/1500,3)-.5)*260*at(300,2500,t),v+=(Ot(a/120,e/120,3)-.5)*14*at(20,200,t),o.canyon=Math.max(h*p,.55*f*m),v*s}function Av(a,e,t,o,s,r){let i=s-t,n=r-o,l=Jn(((a-t)*i+(e-o)*n)/(i*i+n*n),0,1),h=a-(t+i*l),c=e-(o+n*l);return[Math.sqrt(h*h+c*c),l]}function Mv(a,e,t,o){let[s,r]=Av(e,t,a.a[0],a.a[1],a.b[0],a.b[1]),i=Math.max(a.r0,a.r1);if(s>i*1.6+60)return-1/0;let n=Math.min(Math.max(a.r0,60),400),l=(Pe(e/(.45*n),t/(.45*n))-.5)*.5+(Pe(e/(.15*n)+5,t/(.15*n))-.5)*.12,h=(a.r0+(a.r1-a.r0)*r)*(1+l*a.rough),c=a.h0+(a.h1-a.h0)*Math.pow(r,1.3),u=s/h,d;if(u<1){let f=Math.max(a.r0,120),p=Ot(e/(.7*f)+3.3,t/(.7*f),3),m=c*Math.pow(1-u*u,.8)*(.7+.55*p),v=(Qn(e/(.3*f),t/(.3*f),3)-.45)*.1*c*a.rough;d=m+v*(1-u);let x=at(.62,1,u+.12*(Pe(e/(.2*f),t/(.2*f))-.5));d=d*(1-x)+-7*x+x*(1-x)*c*.35}else d=-7-(u-1)*30;return o&&(o.headland=Math.max(o.headland,at(1.05,.7,u)),o.headlandQ=Math.min(o.headlandQ,u)),d}function Cv(a,e,t){let o=e-a.x,s=t-a.z,r=(o*o+s*s)/(a.r*a.r);if(r>=1.4)return-1/0;let i=.75+.5*Pe(e/(a.r*.45)+a.x,t/(a.r*.45));return-3+(a.h+3)*Math.pow(Math.max(0,1-r),.45)*i}function Et(a,e,t={}){let o=_t.at(e),s=_t.d(e),r=1/Math.sqrt(1+s*s),i=(a-o)*r;t.n=i,t.s=e,t.headland=0,t.headlandQ=99,t.rock=0,t.canyon=0;let n=rv.at(e)+(Pe(e/90,3.1)-.5)*8,l=iv.at(e)*(.9+.2*Pe(e/60,7.7)),h=Math.exp(-(((e+165)/22)**2));l*=1-.75*h;let c=((Pe(e/2.1,5.1)-.5)*.9+(Pe(e/.8,9.3)-.5)*.35)*Math.min(1,l/4),u=Math.max(0,Pe(e/23,2.2)*2-1),d=u*u*(1-h),f=n+(Ot(e/11,1.3,2)-.5)*3+c-1.5*d,p=Math.max(3.2,l/1.5)+7*d,m=f+p,v=kc(f),x=v+l+cv.at(e)*(1-.6*h),g=nv.at(e),w=n+Math.max(3.2,l/1.5)+g,E=lv.at(e),b;if(i<0)b=yv(-i,e),b+=Cc(e,b);else{let H=Math.min(i,f);b=kc(H),b+=Cc(e,b);let D=(Ot(a/6,e/6,3)-.5)*.35*at(1.6,2.4,b);if(b+=D,i>f){let G=(i-f)/p,K=at(0,1,G),Z=.18*at(0,.35,G);if(b=v+l*Math.max(K,Math.min(Z,K+.1))+D*(1-K),b+=(Ot(a/3,e/3,3)-.5)*.6*K*(1-K)*4,i>m){let ee=at(0,g+E,i-m);b=v+l+(x-v-l)*ee,b+=(Ot(a/9,e/9,3)-.5)*.7*at(0,3,i-m);let V=i-w-E-8;if(V>0){let W=(Rv(a,e,V,t)-h*25*at(0,120,V))*at(0,30,V);b+=Math.max(W,-.5*W)}}}}for(let H of dv){let D=Mv(H,a,e,t);D>-1/0&&(b=el(b,D,10))}for(let H of uv){let D=Cv(H,a,e);D>b&&(t.rock=Math.max(t.rock,at(b-.5,b+.5,D)),b=D)}if(b<0){let H=at(450,700,e)+at(-950,-1150,e)*at(-1700,-1400,e);H>0&&(b+=(Qn(a/40,e/40,3)-.35)*3*H*at(0,-6,b)),b=Math.max(b,-60)}let R=-((o+w/r+E/r-a)*r),A=4.2,C=Math.abs(R);if(C<A+14&&i>0){let H=1-at(A,A+14,C);b=b*(1-H)+x*H}return t.y=b,t.beachW=n,t.toeN=f,t.crestN=m,t.bluffH=l,t.roadDist=R,t.roadY=x,t.zone=i<0?"sea":i<f?"beach":i<m?"bluff":"land",t}var kv={};function xe(a,e){return Et(a,e,kv).y}function ya(a){let e=_t.at(a),t=_t.d(a),o=Math.sqrt(1+t*t);return{x:e,z:a,nx:1/o,nz:-t/o}}var zt=[-1e3,690],fo=[-1060,735];function Pc(a,e){let t=ya(a),o=l=>xe(t.x+t.nx*l,t.z+t.nz*l),s=-40,r=28;for(let l=0;l<40;l++){let h=(s+r)/2;o(h)<e?s=h:r=h}let i=(s+r)/2,n=l=>Math.round(l*100)/100;return{x:n(t.x+t.nx*i),z:n(t.z+t.nz*i)}}var Nc=ii(xa.getTime()),tl=2.55,Ve={...Pc(0,Nc+tl),eye:1.7},Wc=Pc(-10,Nc+.35);import*as Nt from"./vendor/three-0.187.0/three.module.js";var St=`
#ifndef BEACH_NOISE
#define BEACH_NOISE
float hash3i(ivec3 p) {
  uvec3 q = uvec3(p + 65536);
  uint h = (q.x * 0x8da6b343u) ^ (q.y * 0xd8163841u) ^ (q.z * 0xcb1ab31fu);
  h = (h ^ (h >> 13u)) * 0x85ebca6bu;
  h ^= h >> 16u;
  return float(h) * (1.0 / 4294967296.0);
}
float hash2i(ivec2 p) { return hash3i(ivec3(p, 0)); }

vec3 quintic3(vec3 t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
vec2 quintic2(vec2 t) { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }

float vnoise2(vec2 x) {
  vec2 fl = floor(x);
  ivec2 i = ivec2(fl);
  vec2 f = x - fl;
  vec2 u = quintic2(f);
  float a = hash2i(i), b = hash2i(i + ivec2(1, 0));
  float c = hash2i(i + ivec2(0, 1)), d = hash2i(i + ivec2(1, 1));
  return a + (b - a) * u.x + (c - a) * u.y + (a - b - c + d) * u.x * u.y;
}

float vnoise3(vec3 x) {
  vec3 fl = floor(x);
  ivec3 i = ivec3(fl);
  vec3 f = x - fl;
  vec3 u = quintic3(f);
  float n000 = hash3i(i), n100 = hash3i(i + ivec3(1, 0, 0));
  float n010 = hash3i(i + ivec3(0, 1, 0)), n110 = hash3i(i + ivec3(1, 1, 0));
  float n001 = hash3i(i + ivec3(0, 0, 1)), n101 = hash3i(i + ivec3(1, 0, 1));
  float n011 = hash3i(i + ivec3(0, 1, 1)), n111 = hash3i(i + ivec3(1, 1, 1));
  float x00 = mix(n000, n100, u.x), x10 = mix(n010, n110, u.x);
  float x01 = mix(n001, n101, u.x), x11 = mix(n011, n111, u.x);
  return mix(mix(x00, x10, u.y), mix(x01, x11, u.y), u.z);
}

float fbm2(vec2 p, int octaves) {
  float sum = 0.0, amp = 0.5, norm = 0.0;
  for (int i = 0; i < 8; i++) {
    if (i >= octaves) break;
    sum += amp * vnoise2(p);
    norm += amp;
    p = vec2(0.8 * p.x - 0.6 * p.y, 0.6 * p.x + 0.8 * p.y) * 2.03 + vec2(17.3, 9.1);
    amp *= 0.5;
  }
  return sum / norm;
}

float fbm3(vec3 p, int octaves) {
  float sum = 0.0, amp = 0.5, norm = 0.0;
  for (int i = 0; i < 8; i++) {
    if (i >= octaves) break;
    sum += amp * vnoise3(p);
    norm += amp;
    p = vec3(0.8 * p.x - 0.6 * p.z, p.y, 0.6 * p.x + 0.8 * p.z) * 2.03 + vec3(17.3, 5.7, 9.1);
    amp *= 0.5;
  }
  return sum / norm;
}
#endif
`;var ua={DURATION:4096,SAMPLES:65536,TRAINS:[{Hs:2.25,Tp:13,gamma:3.3},{Hs:.9,Tp:17,gamma:7}],TP:13,SEED:20261211,IG_BAND:[1/400,1/25],IG_RESPONSE:20,BEAT_MEMORY:150,BIN:1},Ja=Math.sqrt(ua.TRAINS.reduce((a,e)=>a+e.Hs*e.Hs,0)),Lv=[[1,9],[Ja,ua.TP],[4.6,15]];function Gc(a){let e=Lv;if(a<=e[0][0])return e[0][1];for(let t=1;t<e.length;t++){let[o,s]=e[t],[r,i]=e[t-1];if(a<=o)return i+(s-i)*(a-r)/(o-r)}return e[e.length-1][1]}var Bc=9.81;function zv(a,e,t){if(a<=0)return 0;let o=1/e,s=a<=o?.07:.09,r=Math.exp(-((a-o)**2)/(2*s*s*o*o));return Bc*Bc*Math.pow(2*Math.PI,-4)*Math.pow(a,-5)*Math.exp(-1.25*Math.pow(o/a,4))*Math.pow(t,r)}function Fv(a=ua){let e=a.SAMPLES,t=a.DURATION,o=1/t,s=new Float64Array(e/2);for(let r of a.TRAINS){let i=new Float64Array(e/2),n=0;for(let h=1;h<e/2;h++)i[h]=zv(h*o,r.Tp,r.gamma),n+=i[h]*o;let l=r.Hs*r.Hs/16/n;for(let h=1;h<e/2;h++)s[h]+=i[h]*l}return{S:s,df:o}}function al(a,e,t){let o=a.length;for(let s=1,r=0;s<o;s++){let i=o>>1;for(;r&i;i>>=1)r^=i;if(r^=i,s<r){let n=a[s];a[s]=a[r],a[r]=n,n=e[s],e[s]=e[r],e[r]=n}}for(let s=2;s<=o;s<<=1){let r=t*2*Math.PI/s,i=Math.cos(r),n=Math.sin(r);for(let l=0;l<o;l+=s){let h=1,c=0;for(let u=0;u<s/2;u++){let d=l+u,f=d+s/2,p=a[f]*h-e[f]*c,m=a[f]*c+e[f]*h;a[f]=a[d]-p,e[f]=e[d]-m,a[d]+=p,e[d]+=m;let v=h*i-c*n;c=h*n+c*i,h=v}}}}function Hv(a=ua){let e=a.SAMPLES,t=a.DURATION,{S:o,df:s}=Fv(a),r=He(a.SEED),i=()=>{let h=Math.max(r(),1e-12),c=r();return Math.sqrt(-2*Math.log(h))*Math.cos(2*Math.PI*c)},n=new Float64Array(e),l=new Float64Array(e);for(let h=1;h<e/2;h++){let c=Math.sqrt(o[h]*s);n[h]=c*i(),l[h]=c*i()}return al(n,l,1),{re:n,im:l,dt:t/e}}function Dv(a,e){let t=a.length,o=[];for(let l=0;l<t;l++){let h=a[l],c=a[(l+1)%t];h<0&&c>=0&&o.push(l+h/(h-c))}let s=[],r=[],i=[];for(let l=0;l<o.length;l++){let h=o[l],c=l+1<o.length?o[l+1]:o[0]+t,u=-1,d=-1/0,f=1/0;for(let w=Math.ceil(h);w<=Math.floor(c);w++){let E=a[w%t];E>d&&(d=E,u=w),E<f&&(f=E)}let p=a[(u-1+t)%t],m=d,v=a[(u+1)%t],x=p-2*m+v,g=x<0?Math.max(-.5,Math.min(.5,.5*(p-v)/x)):0;s.push(((u+g)*e+t*e)%(t*e)),r.push(d-f),i.push((c-h)*e)}let n=s.map((l,h)=>h).sort((l,h)=>s[l]-s[h]);return{t:n.map(l=>s[l]),H:n.map(l=>r[l]),Tz:n.map(l=>i[l])}}function Pv(a,e=ua){let t=a.re.length,o=a.dt,s=new Float64Array(t),r=new Float64Array(t);for(let g=0;g<t;g++)s[g]=a.re[g]*a.re[g]+a.im[g]*a.im[g];al(s,r,-1);let[i,n]=e.IG_BAND,l=1/(t*o);for(let g=0;g<t;g++){let w=Math.min(g,t-g)*l,E=w<i?0:w>n?Math.max(0,Math.cos(Math.min(1,(w-n)/n)*Math.PI*.5))**2:1;s[g]*=E/t,r[g]*=E/t}al(s,r,1);let h=1-Math.exp(-o/e.IG_RESPONSE),c=0,u=new Float64Array(t);for(let g=0;g<2;g++)for(let w=0;w<t;w++)c+=(s[w]-c)*h,u[w]=c;let d=0;for(let g=0;g<t;g++)d+=u[g];d/=t;let f=0;for(let g=0;g<t;g++)u[g]-=d,f+=u[g]*u[g];let p=Math.sqrt(f/t)||1,m=Math.round(e.BIN/o),v=Math.round(t*o/e.BIN),x=new Float32Array(v);for(let g=0;g<v;g++)x[g]=u[g*m]/p;return x}function Oc(a=ua){let e=Hv(a),t=Dv(e.re,e.dt),o=Pv(e,a),s=a.DURATION,r=t.t.length,i=o.length,n=Math.max(r+1,i),l=new Float32Array(n*2*4),h=n*4,c=Math.round(a.BEAT_MEMORY/a.BIN),u=-1;for(let d=0;d<i;d++){let f=d*a.BIN;for(;u+1<r&&t.t[u+1]<=f;)u++;let p=-1/0;for(let m=0;m<=c;m++)p=Math.max(p,o[(d-m+i)%i]);l[h+d*4]=u,l[h+d*4+1]=o[d],l[h+d*4+2]=p}for(let d=0;d<r;d++){let f=Math.fround(t.t[d]),p=d+1<r?t.t[d+1]:t.t[0]+s,m=f/a.BIN,v=Math.floor(m),x=m-v;l[d*4]=f,l[d*4+1]=t.H[d],l[d*4+2]=p-t.t[d],l[d*4+3]=o[v%i]*(1-x)+o[(v+1)%i]*x}return{duration:s,count:r,bins:i,bin:a.BIN,width:n,table:l,waves:t,beat:o}}var ce={G:9.81,HS:Ja,H0_MEAN:.627*Ja,TP:ua.TP,GAMMA_B:.62,GAMMA_S:.35,DISS_K:.12,LEVEL_MIN:.4,LEVEL_RATIO:Math.pow(20,1/7),BEACH_SLOPE:.09,SETUP_C:.35,INC_C:.75,IG_C:.06,R2_C:1.1,SURF_DEPTH:2.5,SWASH_LOW:.35,SWASH_PEAK:.36,SWASH_DUR:.92,SWASH_MIN_T:6,PLUNGE_XI:[.4,2],PLUNGE_FACE:1.18,SECTION:[16,1.2,3,.8,4,1.6],SECTION_DEPTH:[.04,.18],SECTION_HAND:.1,CURL:[1,2],SQUASH:[.12,.9,.38],PERIOD_MEMORY:ua.IG_RESPONSE};ce.LEVELS=Array.from({length:8},(a,e)=>ce.LEVEL_MIN*Math.pow(ce.LEVEL_RATIO,e));var ut={ENTRAIN:[.12,.4],ROLLER_AREA:.9,VOID:[.3,.45],PLUME:[.5,1],RISE:.25,BUBBLE:.0017,ASYM:.85,YIELD:.015,LIFE:30,SURF_C:.78},il=[.482,.94,1.511],za=24,mr=70,nl=Array.from({length:za},(a,e)=>mr*(e/(za-1))**2);function Uc(a,e,t){let o=ut.ENTRAIN[0]+(ut.ENTRAIN[1]-ut.ENTRAIN[0])*t,s=.5*Math.max(Math.min((ut.PLUME[0]+(ut.PLUME[1]-ut.PLUME[0])*t)*a,e),.01);return{V:o*a*a*a/(4*Math.max(e,.02)*s),tau:s/ut.RISE}}function Vc(a){let e=Math.min(Math.max(a,0),.999);return 2*e/(1-e)*ut.BUBBLE/((1-ut.ASYM)*1.5)}var li=ce.G*ce.TP*ce.TP/(2*Math.PI),ol=Math.sqrt(ce.HS*li),Fo={setup:ce.SETUP_C*ce.BEACH_SLOPE*ol,beat:ce.IG_C*ol/4,swash:ce.INC_C*ce.BEACH_SLOPE*ol,L0:li},Ss=(a,e,t)=>a<e?e:a>t?t:a;function Ts(a,e,t){let o=Ss((t-a)/(e-a),0,1);return o*o*(3-2*o)}var Do=24;function Rs(a,e,t){let o=a.data,s=a.n-1;for(;s>0&&e<o[4*s+t];)s--;return 4*s}function Ho(a,e){let t=a.clock;if(!t)return e;let o=Rs(t,e,0),s=t.data;return s[o+1]+(e-s[o])*s[o+3]}function $c(a,e){let t=a.clock;if(!t)return e;let o=Rs(t,e,1),s=t.data;return s[o]+(e-s[o+1])*s[o+2]}function Zo(a,e){let t=a.clock;if(!t)return 1;let o=ce.PERIOD_MEMORY,s=Rs(t,e,0);return s===Rs(t,e-o,0)?t.data[s+2]:o/(Ho(a,e)-Ho(a,e-o))}function ni(a,e,t){let o=Math.floor((e+.5)/a.count),s=(e-o*a.count)*4,r=a.table;return t[0]=r[s]+o*a.duration,t[1]=r[s+1],t[2]=r[s+2],t[3]=r[s+3],t}function As(a,e,t=[0,0,0,0]){ni(a,e,t),t[1]*=a.energy??1;let o=a.clock;if(o){let s=t[0],r=Rs(o,s,1),i=o.data;t[0]=i[r]+(s-i[r+1])*i[r+2],t[2]=r===Rs(o,s+t[2],1)?t[2]*i[r+2]:$c(a,s+t[2])-t[0]}return t}var rl=[0,0,0,0];function po(a,e){return $c(a,ni(a,e,rl)[0])}function sl(a,e){let t=Math.floor((e+.5)/a.count);return a.table[(e-t*a.count)*4]+t*a.duration}function Po(a,e){return jc(a,Ho(a,e))}function qc(a,e,t){let o=a.clock?.lo??-1/0;if(e>=o)return Po(a,t-e);let s=t-o,r=ce.PERIOD_MEMORY,i=Ho(a,s);return jc(a,i+(o-e)*(i-Ho(a,s-r))/r)}function jc(a,e){let t=a.duration,o=Math.floor(e/t),s=e-o*t,r=Math.min(Math.floor(s/a.bin),a.bins-1),i=a.table[a.width*4+r*4],n=sl(a,i),l=sl(a,i+1);for(let h=0;h<2&&l<=s;h++)i++,n=l,l=sl(a,i+1);return o*a.count+i+(s-n)/(l-n)}function Kc(a,e){let t=Ho(a,e),o=a.duration,r=(t-Math.floor(t/o)*o)/a.bin,i=Math.floor(r),n=r-i,l=a.table,h=a.width*4,c=h+i%a.bins*4,u=h+(i+1)%a.bins*4;return[l[c+1]*(1-n)+l[u+1]*n,l[c+2]*(1-n)+l[u+2]*n]}function Cs(a,e,t){let o=Math.floor(t),s=t-o,r=ni(a,o,rl)[1],i=ni(a,o+1,rl)[1];return(r+(i-r)*s)*(a.energy??1)*(.88+.24*wa(e/85,t,3.7))}function Ms(a,e,t,o=1,s=1){return a+Math.sqrt(e*o)*s*(Fo.setup+Fo.beat*t)}function ci(a){return 1-Ts(0,ce.SURF_DEPTH,a)}var Nv=(2*Math.PI/ua.TP)**2/ce.G;function Ic(a){let e=a*Math.pow(1-Math.exp(-Math.pow(a,1.25)),-.4);return Math.tanh(e)*(1+2*e/Math.sinh(2*e))}function Wv(a,e){if(e===1)return 1;let t=Nv*a;return Math.sqrt(Ic(t)/Ic(t/(e*e)))}function ll(a,e,t,o,s,r=1){let i=Math.max(-o,.15),n=Math.max(s-o,.02);t*=Wv(n,r);let l=t*i/n,h=ce.LEVELS,c=Ss(l,h[0],h[h.length-1]),u=$v(c),d=0,f=0;for(let p=0;p<h.length;p++)u[p]&&(d+=u[p]*a[p],f+=u[p]*e[p]);return{H:t*d*(1+(c/l-1)*Ss(f,0,1)),beta:f}}function Bv(a,e=1){return .5*ce.R2_C*ce.INC_C*ce.BEACH_SLOPE*Math.sqrt(Math.max(a,0)*li)*e}function Gv(a){let e=ce.SWASH_DUR*Math.max(a,ce.SWASH_MIN_T);return{tUp:ce.SWASH_PEAK*e,dur:e}}function Ov(a,e){return 1+.6*(.65*wa(a/2.7,e,51.3)+.35*wa(a/.9,e,57.9)-.5)}function Xc(a,e,t,o,s){let r=As(a,s),i=As(a,s+1)[3],n=Cs(a,e,s),l=a.energy??1,h=Zo(a,r[0]),c=Zo(a,r[0]+r[2]),{tUp:u,dur:d}=Gv(r[2]),f=-ce.SWASH_LOW*Fo.swash*Math.sqrt(t*l);return{m:s,t:r[0],H0:n,I:r[2],B0:Ms(o,t,r[3],l,h),B1:Ms(o,t,i,l,c),R:Bv(n*t,h)*Ov(e,s),lo:f*h,lo1:f*c,tUp:u,dur:d}}function cl(a,e){return a.B0+(a.B1-a.B0)*Ss(e/a.I,0,1)}function Yc(a,e){return a.lo+(a.lo1-a.lo)*Ss(e/a.I,0,1)}function hi(a,e){let t=cl(a,e),o=Yc(a,e);if(e<0||e>=a.dur)return t+o;if(e<a.tUp){let r=1-e/a.tUp;return t+o+(a.R-o)*(1-r*r)}let s=(e-a.tUp)/(a.dur-a.tUp);return t+a.R-(a.R-o)*Math.pow(s,1.6)}function di(a){return cl(a,a.tUp)+a.R}function Qc(a,e){let t=a.tUp;for(let o=0;o<2;o++){let s=Math.pow(Ss((a.R-(e-cl(a,t)))/Math.max(a.R-Yc(a,t),.001),0,1),.625);t=a.tUp+s*(a.dur-a.tUp)}return t}function hl(a,e,t,o,s,r=1){let i=Math.min(Math.max(t/(ce.H0_MEAN*o),.5),1.6),n=wa(a/30,e,21.7),l=Ts(.34-.12*(i-1),.6,n)*Math.min(Math.max(.3+.6*i,0),1),h=10+24*wa(a/80,e,33.1)+8*(i-1),c=(.02+.05*wa(a/50,e,41.3))*Math.min(Math.max(t/ce.H0_MEAN,.5),1.6);return{amount:Math.min(l*s,1),lifetime:Math.max(h,8)*r,bandWidth:c}}var ui=6,fi=12,pi=38.8,Iv=9,pr=[.15,.4],dl=.3,vr=3;function Zc(a,e,t,o){let[s,r,i,n,l]=ce.SECTION,h=Ts(pr[0],pr[1],o);if(h<=0)return 0;let c=a/s,u=Math.floor(c),d=vr,f=Iv;for(let x=-2;x<=2;x++){let g=u+x;if(Yt(g,e,431)<dl)continue;let w=(g+.1+.8*Yt(g,e,401))*s,E=r+(i-r)*Yt(g,e,409),b=a-w;f=Math.min(f,n*Yt(g,e,419)+(Math.sqrt(b*b+d*d)-d)/E)}let p=f/l,m=p*p,v=f/Math.sqrt(Math.sqrt(1+m*m))-ce.SECTION[5];return h*(v>0?v*Ts(ce.SECTION_DEPTH[0],ce.SECTION_DEPTH[1],t):v)}function mi(a,e,t=1){let o=a*t/Math.sqrt(Math.max(e,.03)/li),[s,r]=ce.PLUNGE_XI;return Ts(.75*s,1.25*s,o)*(1-Ts(.75*r,1.25*r,o))}var Uv=Math.log(ce.LEVEL_RATIO),Vv=new Float64Array(8);function $v(a,e=Vv){let t=ce.LEVELS.length,o=Math.min(Math.max(Math.log(Math.max(a,1e-6)/ce.LEVEL_MIN)/Uv,0),t-1);e.fill(0);let s=Math.min(Math.floor(o),t-2),r=o-s;return e[s]=1-r,e[s+1]=r,e}var Be=a=>Number.isInteger(a)?a.toFixed(1):String(a),ul=St+ko+`
#ifndef BEACH_WAVE_CREST
#define BEACH_WAVE_CREST
uniform float uWaveTime;
// The tables live in the data atlas (WaveField.gpu): base texel and row width of
// x the far ground, y the shore table, z the sea table, w the beach table.
uniform ivec4 uWaveTableBase;
uniform ivec4 uWaveTableWidth;
// Shore table: row 0 per along-shore sample: (Tshore, Q, Kr, x of waterline) at mean sea level;
// row 1 + k: (T, x) of the waterline at water level z0 + k dz.
vec4 wv_shoreTexel(ivec2 ij) { return da_texel(uWaveTableBase.y + ij.y * uWaveTableWidth.y + ij.x); }
// Sea table (seaState.js): row 0 crests, row 1 time bins.
vec4 wv_seaTexel(ivec2 ij) { return da_texel(uWaveTableBase.z + ij.y * uWaveTableWidth.z + ij.x); }
uniform vec3 uWaveShoreGrid;      // s0, ds, count
uniform vec3 uWaveShoreLevels;    // z0, dz, count
uniform vec4 uWaveSeaGrid;        // duration (s), crest count, bin (s), bins
uniform vec4 uWaveTide;           // tide now, seepage line of the beach face (m above MSL), the sea's height scale E (WaveField.setSwell),
                                  // the beach foam supply S (WaveField.beachFoamSupply; 1 at the default sea)
uniform vec4 uWaveClock[${Do}];  // the sea clock's breakpoints (u_k, tau_k, s_k, 1 / s_k), oldest first (crest.js seaClock)
uniform vec4 uWaveFoamWater;      // the water's foam (waterCondition.js waterFoam): residual yield, residual lifetime (s), relative persistence, agitation
uniform float uWaveFoamCarry[${za}];   // residual foam flux the bores carry in (m^3 of air / s / m of beach) at travel times ${mr} (k / ${za-1})^2 s from the waterline (WaveField.carriedFoam)
uniform vec2 uWaveClockN;         // breakpoints in use (>= 1), the travel time seaward of which the far rule applies (crestCountAt)

const float WV_PI = 3.14159265;
const float WV_G = ${Be(ce.G)};
const float WV_HS = ${Be(ce.HS)};
const float WV_H0_MEAN = ${Be(ce.H0_MEAN)};
const float WV_L0 = ${Be(Fo.L0)};
const float WV_GAMMA_B = ${Be(ce.GAMMA_B)};
const float WV_GAMMA_S = ${Be(ce.GAMMA_S)};
// Breaking levels: WV_LEVEL_MIN x ratio^i, i = 0..7 (crest.js WAVE.LEVELS).
const float WV_LEVEL_MIN = ${Be(ce.LEVEL_MIN)};
const float WV_LEVEL_MAX = ${Be(ce.LEVELS[7])};
const float WV_LEVEL_LOGR = ${Be(Math.log(ce.LEVEL_RATIO))};
const float WV_PERIOD_MEMORY = ${Be(ce.PERIOD_MEMORY)};
const float WV_SETUP = ${Be(Fo.setup)};
const float WV_BEAT = ${Be(Fo.beat)};
const float WV_RUNUP_INC = ${Be(.5*ce.R2_C*ce.INC_C*ce.BEACH_SLOPE)};
const float WV_SWASH_LO = ${Be(ce.SWASH_LOW*Fo.swash)};
const float WV_SURF_DEPTH = ${Be(ce.SURF_DEPTH)};
const float WV_PEAK = ${Be(ce.SWASH_PEAK)};
const float WV_DUR = ${Be(ce.SWASH_DUR)};
const float WV_MIN_T = ${Be(ce.SWASH_MIN_T)};
const vec2 WV_PLUNGE_XI = vec2(${ce.PLUNGE_XI.map(Be).join(", ")});
const float WV_PLUNGE_FACE = ${Be(ce.PLUNGE_FACE)};
const float WV_SEC_L = ${Be(ce.SECTION[0])};
const vec4 WV_SEC = vec4(${ce.SECTION.slice(1,5).map(Be).join(", ")});   // peel speeds, peak delay, longest delay
const vec2 WV_SEC_DEPTH = vec2(${ce.SECTION_DEPTH.map(Be).join(", ")});
const float WV_SEC_EARLY = ${Be(ce.SECTION[5])};
const float WV_SEC_HAND = ${Be(ce.SECTION_HAND)};
const vec3 WV_SQUASH = vec3(${ce.SQUASH.map(Be).join(", ")});
const float WV_BEACH_SLOPE = ${Be(ce.BEACH_SLOPE)};
// Foam from breaking (crest.js FOAM): entrainment share and plume depth over
// H (spilling, plunging), bubble rise speed (m/s), reduced optical depth per
// m of air, residual-foam yield and lifetime (s; the water's condition's,
// uWaveFoamWater), surf water's beam attenuation (/m).
const vec2 WV_FOAM_ENTRAIN = vec2(${ut.ENTRAIN.map(Be).join(", ")});
const vec2 WV_FOAM_PLUME = vec2(${ut.PLUME.map(Be).join(", ")});
const float WV_FOAM_RISE = ${Be(ut.RISE)};
const float WV_FOAM_OPT = ${Be((1-ut.ASYM)*1.5/ut.BUBBLE)};
#define WV_FOAM_YIELD uWaveFoamWater.x
#define WV_FOAM_LIFE uWaveFoamWater.y
// The stranded foam's crest window (crest.js STRAND_CRESTS).
const int WV_STRAND_CRESTS = ${ui};
const int WV_STRAND_CRESTS_MAX = ${fi};
const float WV_STRAND_LIFE_MAX = ${Be(pi)};
const float WV_SURF_C = ${Be(ut.SURF_C)};
const vec2 WV_FOAM_VOID = vec2(${ut.VOID.map(Be).join(", ")}) * ${Be(ut.ROLLER_AREA)};   // roller void fraction x its area over H^2

// --- Sea table and sea clock (seaClock, crestRecord, crestTime, crestCount, beatAt, crestH0) ---

// The sea clock's segment holding v: a retarded time (byTau false) or a record time.
int wv_clockSeg(float v, bool byTau) {
  int k = int(uWaveClockN.x) - 1;
  for (; k > 0; k--) if (v >= (byTau ? uWaveClock[k].y : uWaveClock[k].x)) break;
  return k;
}
// Record time at retarded time u (seaClock).
float wv_seaClock(float u) {
  vec4 c = uWaveClock[wv_clockSeg(u, false)];
  return c.y + (u - c.x) * c.w;
}
// Retarded time at record time tau (seaClockInv).
float wv_seaClockInv(float tau) {
  vec4 c = uWaveClock[wv_clockSeg(tau, true)];
  return c.x + (tau - c.y) * c.z;
}
// The sea's period at retarded time u over the record's: the mean over the
// last WV_PERIOD_MEMORY s of crests (seaScale).
float wv_seaScale(float u) {
  int k = wv_clockSeg(u, false);
  if (k == wv_clockSeg(u - WV_PERIOD_MEMORY, false)) return uWaveClock[k].z;
  return WV_PERIOD_MEMORY / (wv_seaClock(u) - wv_seaClock(u - WV_PERIOD_MEMORY));
}

// Crest m's record entry: (record time, height at E = 1, record interval, surf beat).
vec4 wv_crestRaw(float m) {
  float n = floor((m + 0.5) / uWaveSeaGrid.y);   // m is whole; + 0.5 keeps the lap exact
  vec4 r = wv_seaTexel(ivec2(int(m - n * uWaveSeaGrid.y), 0));
  r.x += n * uWaveSeaGrid.x;
  return r;
}

// Crest m's record: (retarded time u_m, height H_m, interval to the next, surf beat at u_m).
vec4 wv_crestRec(float m) {
  vec4 r = wv_crestRaw(m);
  r.y *= uWaveTide.z;
  int k = wv_clockSeg(r.x, true);
  vec4 c = uWaveClock[k];
  float tau = r.x;
  r.x = c.x + (tau - c.y) * c.z;
  r.z = k == wv_clockSeg(tau + r.z, true) ? r.z * c.z : wv_seaClockInv(tau + r.z) - r.x;
  return r;
}

// Retarded time at which crest m passes (crest m reaches p at T(p) + this).
float wv_crestTime(float m) { return wv_seaClockInv(wv_crestRaw(m).x); }

// Continuous crest count at record time tau, and d count / d tau.
vec2 wv_recordCount(float tau) {
  float D = uWaveSeaGrid.x, n = floor(tau / D), r = tau - n * D;
  int b = int(min(floor(r / uWaveSeaGrid.z), uWaveSeaGrid.w - 1.0));
  float i = wv_seaTexel(ivec2(b, 1)).x;
  float ta = wv_crestRaw(i).x, tb = wv_crestRaw(i + 1.0).x;
  for (int k = 0; k < 2; k++) if (tb <= r) { i += 1.0; ta = tb; tb = wv_crestRaw(i + 1.0).x; }
  return vec2(n * uWaveSeaGrid.y + i + (r - ta) / (tb - ta), 1.0 / (tb - ta));
}

// Continuous crest count at retarded time u = t - T(p), and d count / du.
vec2 wv_crestCount(float u) {
  vec4 c = uWaveClock[wv_clockSeg(u, false)];
  vec2 r = wv_recordCount(c.y + (u - c.x) * c.w);
  return vec2(r.x, r.y * c.w);
}

// The same at time t at a point of travel time T, seaward of the field too (crestCountAt).
vec2 wv_crestCountAt(float T, float t) {
  float lo = uWaveClockN.y;
  if (T >= lo) return wv_crestCount(t - T);
  float uB = t - lo, tauB = wv_seaClock(uB);
  float rate = (tauB - wv_seaClock(uB - WV_PERIOD_MEMORY)) / WV_PERIOD_MEMORY;
  vec2 r = wv_recordCount(tauB + (lo - T) * rate);
  return vec2(r.x, r.y * rate);
}

// Surf beat (unit std) at retarded time u, and its highest value over the memory window.
vec2 wv_beat(float u) {
  float tau = wv_seaClock(u);
  float D = uWaveSeaGrid.x, r = tau - floor(tau / D) * D;
  float f = r / uWaveSeaGrid.z, b0 = floor(f), w = f - b0;
  float nb = uWaveSeaGrid.w;
  vec4 a = wv_seaTexel(ivec2(int(mod(b0, nb)), 1));
  vec4 b = wv_seaTexel(ivec2(int(mod(b0 + 1.0, nb)), 1));
  return a.yz * (1.0 - w) + b.yz * w;
}

// Short-crestedness: a crest's height varies along its length (+-12 %, ~85 m).
float wv_alongCrest(float Q, float w) { return 0.88 + 0.24 * vnoise3(vec3(Q / 85.0, w, 3.7)); }

// Deep-water height (m) at continuous crest count w on ray Q.
float wv_crestH0(float Q, float w) {
  float m = floor(w), a = wv_crestRaw(m).y, b = wv_crestRaw(m + 1.0).y;
  return (a + (b - a) * (w - m)) * uWaveTide.z * wv_alongCrest(Q, w);
}

// Seconds that breaking starts late (early if negative) on ray Q for crest m in water h deep:
// crests break in sections that peel away from their peaks (breakDelay in crest.js).
float wv_breakDelay(float Q, float m, float h, float P) {
  // No sections where breakers spill; cells two either side, some without
  // a peak, delays clamped at 9 s, each peak's start rounded (breakDelay).
  float sec = smoothstep(${Be(pr[0])}, ${Be(pr[1])}, P);
  if (sec <= 0.0) return 0.0;
  float f = Q / WV_SEC_L, i = floor(f), d = 9.0;
  for (int k = -2; k <= 2; k++) {
    int c = int(i) + k;
    if (hash3i(ivec3(c, int(m), 431)) < ${Be(dl)}) continue;
    float peak = (float(c) + 0.1 + 0.8 * hash3i(ivec3(c, int(m), 401))) * WV_SEC_L;
    float v = mix(WV_SEC.x, WV_SEC.y, hash3i(ivec3(c, int(m), 409)));
    float dq = Q - peak;
    d = min(d, WV_SEC.z * hash3i(ivec3(c, int(m), 419)) + (sqrt(dq * dq + ${Be(vr*vr)}) - ${Be(vr)}) / v);
  }
  float r = d / WV_SEC.w, r2 = r * r;
  float late = d * inversesqrt(sqrt(1.0 + r2 * r2)) - WV_SEC_EARLY;
  return sec * (late > 0.0 ? late * smoothstep(WV_SEC_DEPTH.x, WV_SEC_DEPTH.y, h) : late);
}

// Plunging (1) against spilling or surging (0) for a crest of height H (m)
// with mean bed slope S to the shoreline, in a sea of period scale ps
// (wv_seaScale) (plungeFactor in crest.js).
float wv_plunge(float S, float H, float ps) {
  float xi = S * ps * inversesqrt(max(H, 0.03) / WV_L0);
  return smoothstep(0.75 * WV_PLUNGE_XI.x, 1.25 * WV_PLUNGE_XI.x, xi) * (1.0 - smoothstep(0.75 * WV_PLUNGE_XI.y, 1.25 * WV_PLUNGE_XI.y, xi));
}

// Interpolation weights of deep-water height H0 over the eight breaking
// levels, linear in log H0 (levelWeights in crest.js): levels 0-3 in w0, 4-7 in w1.
void wv_levelW(float H0, out vec4 w0, out vec4 w1) {
  float f = clamp(log(max(H0, 1e-6) / WV_LEVEL_MIN) / WV_LEVEL_LOGR, 0.0, 7.0);
  w0 = max(vec4(0.0), 1.0 - abs(vec4(f) - vec4(0.0, 1.0, 2.0, 3.0)));
  w1 = max(vec4(0.0), 1.0 - abs(vec4(f) - vec4(4.0, 5.0, 6.0, 7.0)));
}

// --- Water level ---

// Mean level at the shoreline: tide, setup and surf beat b for factor Kr and period scale ps.
float wv_shoreLevel(float Kr, float b, float ps) { return uWaveTide.x + sqrt(Kr * uWaveTide.z) * ps * (WV_SETUP + WV_BEAT * b); }

// Setup and surf beat fade out across the surf zone (hT: depth below the tide).
float wv_surfWeight(float hT) { return 1.0 - smoothstep(0.0, WV_SURF_DEPTH, hT); }

// Along the shore the sea's edge is not a ruled line: lobes a few metres
// across (a slowly changing pattern, wv_edgeLobes in 0..1) pull it back by
// up to 10 cm of elevation in the last 40 cm of depth h. The ocean draws its
// edge there, fading its water in over the first WV_EDGE_FADE of depth, and
// sandWetness keeps the sand the sea covers beyond that out of the wet-sand
// gloss, so both read the same pattern.
const float WV_EDGE_FADE = 0.01;
float wv_edgeLobes(vec2 p, float t) {
  return 0.6 * vnoise3(vec3(p.y / 3.1, p.x / 6.0, t * 0.05)) + 0.4 * vnoise3(vec3(p.y / 1.2, p.x / 2.5, t * 0.11 + 3.0));
}
float wv_seaLobe(float lobes, float h) { return 0.1 * smoothstep(0.3, 0.8, lobes) * (1.0 - smoothstep(0.0, 0.4, h)); }

// A crest of deep-water height H0 at ground g under water level z, from the
// Ks(ps TP, h) / Ks(TP, h): shoalRatio in crest.js.
const float WV_X0_TP = ${Be((2*Math.PI/ce.TP)**2/ce.G)};
float wv_shoalD(float x0) {
  float kh = x0 * pow(1.0 - exp(-pow(x0, 1.25)), -0.4);
  return tanh(kh) * (1.0 + 2.0 * kh / sinh(min(2.0 * kh, 80.0)));
}
float wv_shoalRatio(float h, float ps) {
  if (ps == 1.0) return 1.0;
  float x0 = WV_X0_TP * h;
  return sqrt(wv_shoalD(x0) / wv_shoalD(x0 / (ps * ps)));
}

// fields transported at mean sea level (K and broken flag of levels 0-3 and
// 4-7), in a sea of period scale ps: (height, broken flag). See crestAtDepth.
vec2 wv_crestAtDepth(vec4 KL0, vec4 KL1, vec4 BL0, vec4 BL1, float H0, float g, float z, float ps) {
  float hM = max(-g, 0.15), h = max(z - g, 0.02);
  H0 *= wv_shoalRatio(h, ps);
  float He = H0 * hM / h;
  float Hc = clamp(He, WV_LEVEL_MIN, WV_LEVEL_MAX);
  vec4 w0, w1;
  wv_levelW(Hc, w0, w1);
  float beta = dot(BL0, w0) + dot(BL1, w1);
  return vec2(H0 * (dot(KL0, w0) + dot(KL1, w1)) * (1.0 + (Hc / He - 1.0) * clamp(beta, 0.0, 1.0)), beta);
}

// --- Shore table ---

// Shore table at along-shore position s (= z). inside = 1 within the table.
vec4 wv_shore(float s, out float inside) {
  float f = (s - uWaveShoreGrid.x) / uWaveShoreGrid.y;
  float n = uWaveShoreGrid.z;
  inside = step(0.0, f) * step(f, n - 1.0);
  f = clamp(f, 0.0, n - 1.001);
  float i = floor(f);
  vec4 a = wv_shoreTexel(ivec2(int(i), 0));
  vec4 b = wv_shoreTexel(ivec2(int(i) + 1, 0));
  return mix(a, b, f - i);
}

// (T, x) of the waterline at along-shore s for mean water level z.
vec2 wv_shoreAtLevel(float s, float z) {
  float f = clamp((s - uWaveShoreGrid.x) / uWaveShoreGrid.y, 0.0, uWaveShoreGrid.z - 1.001);
  float g = clamp((z - uWaveShoreLevels.x) / uWaveShoreLevels.y, 0.0, uWaveShoreLevels.z - 1.001);
  ivec2 i = ivec2(int(f), int(g) + 1);
  float u = fract(f);
  vec2 a = mix(wv_shoreTexel(i).xy, wv_shoreTexel(i + ivec2(1, 0)).xy, u);
  vec2 b = mix(wv_shoreTexel(i + ivec2(0, 1)).xy, wv_shoreTexel(i + ivec2(1, 1)).xy, u);
  return mix(a, b, fract(g));
}

// Fades setup and surf beat out at the ends of the shore table (20 m).
float wv_shoreTaper(float s) {
  float a = uWaveShoreGrid.x, b = a + (uWaveShoreGrid.z - 1.0) * uWaveShoreGrid.y;
  return smoothstep(a, a + 20.0, s) * (1.0 - smoothstep(b - 20.0, b, s));
}

// Mean water level (m above MSL) over ground g at along-shore s at time t,
// where the waves' travel time is T: the tide, and in the surf zone setup
// and the surf beat arriving with the waves. sh, inside: wv_shore(s).
float wv_level(vec4 sh, float inside, float s, float g, float T, float t) {
  float surfK = inside * wv_shoreTaper(s) * sqrt(sh.z * uWaveTide.z) * wv_seaScale(t - T);
  return uWaveTide.x + surfK * wv_surfWeight(uWaveTide.x - g) * (WV_SETUP + WV_BEAT * wv_beat(t - T).x);
}

// Time since crest 0 reached the waterline of the moment at s (shore sample sh):
// crest m is there when this equals wv_crestTime(m).
float wv_shoreSince(vec4 sh, float s, float t) {
  return t - wv_shoreAtLevel(s, wv_shoreLevel(sh.z, wv_beat(t - sh.x).x, wv_seaScale(t - sh.x))).x;
}

// --- Swash (crestSwash, swashEdge, swashPeak, swashUncover) ---

struct WvSwash {
  float m, t;      // crest index, its retarded arrival time (wv_crestTime)
  float H0, I;     // deep-water height (m), interval to the next crest (s)
  float B0, B1;    // mean level at its arrival and at the next crest's (m)
  float R, lo;     // run-up above the mean level, backwash low relative to it (m)
  float lo1;       // the backwash low at the next crest's arrival (m)
  float tUp, dur;  // rise time and swash duration (s)
};

// Along the beach a crest's run-up comes in tongues: lobes about 3 m and
// 1 m across reach up to 30% further or shorter, a pattern of their own for
// each crest (without them every swash edge is a contour, a ruled line on
// this straight beach). Q: the ray label (m along the beach). Same as
// swashLobes() in crest.js.
float wv_swashLobes(float Q, float m) {
  return 1.0 + 0.6 * (0.65 * vnoise3(vec3(Q / 2.7, m, 51.3)) + 0.35 * vnoise3(vec3(Q / 0.9, m, 57.9)) - 0.5);
}

WvSwash wv_crestSwash(vec4 sh, float m) {
  vec4 a = wv_crestRec(m);
  WvSwash c;
  c.m = m; c.t = a.x; c.I = a.z;
  c.H0 = a.y * wv_alongCrest(sh.y, m);
  float s0 = wv_seaScale(a.x), s1 = wv_seaScale(a.x + a.z);
  c.B0 = wv_shoreLevel(sh.z, a.w, s0);
  c.B1 = wv_shoreLevel(sh.z, wv_crestRaw(m + 1.0).w, s1);
  c.R = WV_RUNUP_INC * sqrt(max(c.H0 * sh.z, 0.0) * WV_L0) * s0 * wv_swashLobes(sh.y, m);
  // (Not lobed per crest: a drained crest's water stands at this low until
  // the next crest's front reaches it, and the two must agree.)
  float lo = -WV_SWASH_LO * sqrt(sh.z * uWaveTide.z);
  c.lo = lo * s0; c.lo1 = lo * s1;
  c.dur = WV_DUR * max(c.I, WV_MIN_T);
  c.tUp = WV_PEAK * c.dur;
  return c;
}

float wv_swashBase(WvSwash c, float tau) { return mix(c.B0, c.B1, clamp(tau / c.I, 0.0, 1.0)); }
float wv_swashLow(WvSwash c, float tau) { return mix(c.lo, c.lo1, clamp(tau / c.I, 0.0, 1.0)); }

// Swash edge elevation (m above MSL) tau s after the crest reached the waterline.
float wv_swashEdge(WvSwash c, float tau) {
  float b = wv_swashBase(c, tau), lo = wv_swashLow(c, tau);
  if (tau < 0.0 || tau >= c.dur) return b + lo;
  if (tau < c.tUp) { float x = 1.0 - tau / c.tUp; return b + lo + (c.R - lo) * (1.0 - x * x); }
  float x = (tau - c.tUp) / (c.dur - c.tUp);
  return b + c.R - (c.R - lo) * pow(x, 1.6);
}

float wv_swashPeak(WvSwash c) { return wv_swashBase(c, c.tUp) + c.R; }

// Time after arrival at which the draining edge uncovers elevation y (below the peak).
float wv_swashUncover(WvSwash c, float y) {
  float tau = c.tUp;
  for (int i = 0; i < 2; i++) {
    float x = pow(clamp((c.R - (y - wv_swashBase(c, tau))) / max(c.R - wv_swashLow(c, tau), 1e-3), 0.0, 1.0), 1.0 / 1.6);
    tau = c.tUp + x * (c.dur - c.tUp);
  }
  return tau;
}

// Cellular lace: a foam network around rounded holes (0 in the holes).
float wv_lace(vec2 p, int seed) {
  vec2 i = floor(p), fr = p - i;
  float d1 = 9.0;
  for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
    ivec3 c = ivec3(ivec2(i) + ivec2(x, y), seed);
    vec2 o = 0.15 + 0.7 * vec2(hash3i(c), hash3i(c + ivec3(0, 0, 101)));
    vec2 d = vec2(x, y) + o - fr;
    float r = 0.75 + 0.5 * hash3i(c + ivec3(0, 0, 211));   // hole size varies
    d1 = min(d1, dot(d, d) / (r * r));
  }
  return smoothstep(0.18, 0.42, sqrt(d1));
}

// Bubble lace pattern at world point p (0 in hole centres, 1 on the network).
float wv_lacePat(vec2 p) {
  vec2 wq = p * 2.2 + 0.6 * vec2(vnoise3(vec3(p * 0.9, 1.0)), vnoise3(vec3(p * 0.9, 5.0)));
  return 0.65 * wv_lace(wq, 17) + 0.35 * wv_lace(wq * 2.7 + 9.0, 23);
}

// Edge softness of the lace threshold for pixel footprint fw (m).
float wv_laceSoft(float fw) { return 0.06 + clamp(fw * 2.5, 0.0, 0.5); }

// Bubble lace coverage for foam density dens (0..1) at world point p: as dens
// falls the holes grow, the network opens up and breaks into dots. fw is the
// pixel footprint (m); unresolved lace fades to its mean coverage.
float wv_bubbleLace(vec2 p, float dens, float fw) {
  if (dens <= 0.0) return 0.0;
  // Threshold chosen so coverage is exactly 0 at zero density (pat <= 1).
  float soft = wv_laceSoft(fw), thr = 1.0 + soft - dens * (1.0 + 2.0 * soft);
  float c = smoothstep(thr - soft, thr + soft, wv_lacePat(p));
  return mix(c, 0.9 * dens * dens, smoothstep(0.04, 0.25, fw));
}

// Inverse of smoothstep(0, 1, x) on [0, 1].
float wv_invSmooth(float y) { return 0.5 - sin(asin(1.0 - 2.0 * clamp(y, 0.0, 1.0)) / 3.0); }

// Swash film thickness (m) at elevation e below the edge, tau s after the
// bore's arrival (timing tm = rise, duration): thick sheet in the uprush,
// thin draining film after.
float wv_filmThick(float e, float tau, vec2 tm) {
  if (e <= 0.0) return 0.0;
  float drain = clamp((tau - tm.x) / (tm.y - tm.x), 0.0, 1.0);
  return min(e * mix(0.35, 0.2, drain), mix(0.07, 0.02, drain));
}

// --- Foam from breaking (crest.js FOAM: entrainedAir, foamWhite) ---

// Plume of a broken crest of height H in water h deep with plunging factor
// P: (air, m^3 per m^2 of surface; s for it to degas). The share of the
// dissipation rho g H^3 / (4 h) that pulls air down to the plume's mean depth.
vec2 wv_entrainedAir(float H, float h, float P) {
  float a = mix(WV_FOAM_ENTRAIN.x, WV_FOAM_ENTRAIN.y, P);
  float zbar = 0.5 * max(min(mix(WV_FOAM_PLUME.x, WV_FOAM_PLUME.y, P) * H, h), 0.01);
  return vec2(a * H * H * H / (4.0 * max(h, 0.02) * zbar), zbar / WV_FOAM_RISE);
}

// Air (m^3 per m^2) in the roller of a broken crest of height H, plunging
// factor P, len x H long: its void fraction over its cross-section.
float wv_rollerAir(float H, float P, float len) {
  return mix(WV_FOAM_VOID.x, WV_FOAM_VOID.y, P) * H / len;
}

// Whiteness (coverage 0..1) of V m^3 of air per m^2 in bubbles: the
// two-stream reflectance t / (2 + t) of its reduced optical depth.
float wv_foamWhite(float V) {
  float t = WV_FOAM_OPT * max(V, 0.0);
  return t / (2.0 + t);
}

// Residual foam flux (m^3 of air per s per m of beach) the bores carry in
// at tau s of travel time before the mean-sea-level waterline: the table of
// WaveField.carriedFoam, at travel times ${mr} (k / ${za-1})^2 s.
float wv_carriedFoam(float tau) {
  float x = min(sqrt(max(tau, 0.0) / ${Be(mr)}), 1.0) * ${Be(za-1)};
  int i = int(min(floor(x), ${Be(za-2)}));
  return mix(uWaveFoamCarry[i], uWaveFoamCarry[i + 1], x - float(i));
}

// Stranded foam that crest m (deep-water height H0) leaves on the sand at
// along-shore s: (amount 0..1, lifetime s, band width m of elevation). About
// 70 % of crests leave some, patchy along the beach; the sea's bigger crests
// leave more. The amount follows the beach foam supply (uWaveTide.w), the
// lifetime the water's foam persistence (uWaveFoamWater.z), the band's
// width the crest's height. strandParams in crest.js.
vec3 wv_strandParams(float s, float m, float H0) {
  float big = clamp(H0 / (WV_H0_MEAN * uWaveTide.z), 0.5, 1.6);
  float n = vnoise3(vec3(s / 30.0, m, 21.7));
  float amt = smoothstep(0.34 - 0.12 * (big - 1.0), 0.6, n) * clamp(0.3 + 0.6 * big, 0.0, 1.0);
  float life = 10.0 + 24.0 * vnoise3(vec3(s / 80.0, m, 33.1)) + 8.0 * (big - 1.0);
  float bw = (0.02 + 0.05 * vnoise3(vec3(s / 50.0, m, 41.3))) * clamp(H0 / WV_H0_MEAN, 0.5, 1.6);
  return vec3(min(amt * uWaveTide.w, 1.0), max(life, 8.0) * uWaveFoamWater.z, bw);
}

// Fresh stranded-foam density of a crest at ground elevation y (world p):
// a lacy band along its run-up line and streaks down the uncovered slope.
float wv_strandDensity(vec3 sp, float R, float y, vec2 p, float m) {
  // The foam line meanders (up to ~3 cm of elevation over 0.5-6 m along the
  // beach), so its limits don't follow the straight elevation contours.
  y += 0.04 * (vnoise3(vec3(p * 0.17, m + 0.9)) - 0.5) + 0.03 * (vnoise3(vec3(p * 0.45, m + 0.7)) - 0.5)
     + 0.012 * (vnoise3(vec3(p * 1.7, m + 0.3)) - 0.5);
  float band = exp(-pow((R - y) / sp.z, 2.0));
  // Streaks down the slope, from domain-warped noise (unwarped value noise
  // thresholded this sharply shows its axis-aligned lattice).
  vec2 q = p + 2.5 * vec2(vnoise3(vec3(p * 0.21, m + 0.15)), vnoise3(vec3(p * 0.21, m + 0.55))) - 1.25;
  float streak = smoothstep(0.45, 0.9, vnoise3(vec3(q.y / 1.4, q.x / 5.0, m + 0.5)));
  // Ragged upper edge: the foam line wanders just below the run-up limit.
  float rag = vnoise3(vec3(p.y / 0.6, p.x / 0.6, m + 0.25));
  float below = smoothstep(R + 0.01, R - 0.05, y) * smoothstep(R - 0.3, R - 0.1, y);
  return sp.x * max(band, 0.5 * streak * below) * smoothstep(R, R - 0.004 - 0.02 * rag, y);
}
#endif
`,_a=ul+`
#ifndef BEACH_WAVE_FIELD
#define BEACH_WAVE_FIELD
uniform highp sampler2DArray uWaveField;    // layer 0: T, dT/dx, dT/dz, ground; layer 1: K, Q, bed slope along the ray
uniform highp sampler2DArray uWaveLevels;   // layer 0: K per height level, levels 0-3 in rows 0..nz-1, 4-7 in rows nz..2nz-1;
                                            // layer 1: broken flag per height level, the same layout (half float)
// Far ground (50 m cells) and accurate ground over the beach face (rows: s, columns: n), in the data atlas.
vec4 wv_farTexel(ivec2 ij) { return da_texel(uWaveTableBase.x + ij.y * uWaveTableWidth.x + ij.x); }
vec4 wv_beachTexel(ivec2 ij) { return da_texel(uWaveTableBase.w + ij.y * uWaveTableWidth.w + ij.x); }
uniform vec4 uWaveGrid;       // x0, z0, cell
uniform vec2 uWaveGridN;
uniform vec4 uWaveFarGrid;
uniform vec2 uWaveFarN;
uniform vec4 uWaveDir;        // deep-water direction (x, z), 1/c0, period
uniform vec3 uWaveBeachGrid;  // n0, dn, columns (rows follow uWaveShoreGrid)

struct WvField { float T; vec2 gT; float g; float K; float Q; float S; vec4 KL0; vec4 KL1; vec4 BL0; vec4 BL1; };

// In the inner surf the bores' fronts are not the crests' ruled lines: they
// run ahead in tongues and lag in bays a metre or so along the beach. A
// travel-time offset (s) over ground shallower than 2.5 m, a pattern a few
// metres and about one metre across. Same as boreJitter() in waveField.js.
float wv_boreJitter(vec2 p, float g) {
  float w = smoothstep(-2.5, -1.2, g);
  if (w <= 0.0) return 0.0;
  return w * 0.8 * (0.65 * vnoise3(vec3(p.y / 2.6, p.x / 5.0, 71.3)) + 0.35 * vnoise3(vec3(p.y / 0.9, p.x / 1.7, 77.9)) - 0.5);
}

vec4 wv_tex4(sampler2DArray tx, int layer, ivec2 ii, vec2 t) {
  ivec3 i = ivec3(ii, layer);
  vec4 a = texelFetch(tx, i, 0), b = texelFetch(tx, i + ivec3(1, 0, 0), 0);
  vec4 c = texelFetch(tx, i + ivec3(0, 1, 0), 0), d = texelFetch(tx, i + ivec3(1, 1, 0), 0);
  return mix(mix(a, b, t.x), mix(c, d, t.x), t.y);
}

void wv_bilin(vec2 f, inout WvField r, bool withGround) {
  f = clamp(f, vec2(0.0), uWaveGridN - 1.001);
  vec2 i = floor(f); vec2 t = f - i; ivec2 ii = ivec2(i);
  vec4 A = wv_tex4(uWaveField, 0, ii, t), B = wv_tex4(uWaveField, 1, ii, t);
  r.T = A.x; r.gT = A.yz; if (withGround) r.g = A.w;
  r.K = B.x; r.Q = B.y; r.S = B.z;
  ivec2 hi = ii + ivec2(0, int(uWaveGridN.y));
  r.KL0 = wv_tex4(uWaveLevels, 0, ii, t); r.KL1 = wv_tex4(uWaveLevels, 0, hi, t);
  r.BL0 = wv_tex4(uWaveLevels, 1, ii, t); r.BL1 = wv_tex4(uWaveLevels, 1, hi, t);
}

float wv_groundFar(vec2 p) {
  vec2 f = (p - uWaveFarGrid.xy) / uWaveFarGrid.z;
  if (any(lessThan(f, vec2(0.0))) || any(greaterThan(f, uWaveFarN - 1.0))) return -60.0;
  f = min(f, uWaveFarN - 1.001);
  vec2 i = floor(f); vec2 t = f - i; ivec2 ii = ivec2(i);
  float a = wv_farTexel(ii).x, b = wv_farTexel(ii + ivec2(1, 0)).x;
  float c = wv_farTexel(ii + ivec2(0, 1)).x, d = wv_farTexel(ii + ivec2(1, 1)).x;
  return mix(mix(a, b, t.x), mix(c, d, t.x), t.y);
}

// Accurate ground from the beach table at p (x, z). ok: its weight, 1
// inside, falling to 0 over the table's last 3 m (and two rows) so the ground
// hands over to the 3 m grid without a step (a step of a few centimetres
// showed as a straight seam in the thin swash film).
float wv_beachGround(vec2 p, out float ok) {
  ok = 0.0;
  float fr = (p.y - uWaveShoreGrid.x) / uWaveShoreGrid.y;
  if (fr < 0.0 || fr > uWaveShoreGrid.z - 1.0) return 0.0;
  float r = min(floor(fr), uWaveShoreGrid.z - 2.0), u = fr - r;
  int ri = int(r);
  float xa = wv_shoreTexel(ivec2(ri, 0)).w, xb = wv_shoreTexel(ivec2(ri + 1, 0)).w;
  float xs = mix(xa, xb, u), d = (xb - xa) / uWaveShoreGrid.y;
  float fc = ((p.x - xs) * inversesqrt(1.0 + d * d) - uWaveBeachGrid.x) / uWaveBeachGrid.y;
  if (fc < 0.0 || fc > uWaveBeachGrid.z - 1.0) return 0.0;
  float c = min(floor(fc), uWaveBeachGrid.z - 2.0), v = fc - c;
  ivec2 ii = ivec2(int(c), ri);
  float a = wv_beachTexel(ii).x, b = wv_beachTexel(ii + ivec2(1, 0)).x;
  float e = wv_beachTexel(ii + ivec2(0, 1)).x, g = wv_beachTexel(ii + ivec2(1, 1)).x;
  ok = smoothstep(0.0, 12.0, fc) * smoothstep(0.0, 12.0, uWaveBeachGrid.z - 1.0 - fc)
     * smoothstep(0.0, 2.0, fr) * smoothstep(0.0, 2.0, uWaveShoreGrid.z - 1.0 - fr);
  return mix(mix(a, b, v), mix(e, g, v), u);
}

// Ground height only: the beach table where it covers, else the 3 m grid.
float wv_ground(vec2 p) {
  float ok;
  float bg = wv_beachGround(p, ok);
  if (ok >= 1.0) return bg;
  vec2 f = clamp((p - uWaveGrid.xy) / uWaveGrid.z, vec2(0.0), uWaveGridN - 1.001);
  vec2 i = floor(f); vec2 t = f - i; ivec2 ii = ivec2(i);
  ivec3 i3 = ivec3(ii, 0);
  float a = texelFetch(uWaveField, i3, 0).w, b = texelFetch(uWaveField, i3 + ivec3(1, 0, 0), 0).w;
  float c = texelFetch(uWaveField, i3 + ivec3(0, 1, 0), 0).w, d = texelFetch(uWaveField, i3 + ivec3(1, 1, 0), 0).w;
  return mix(mix(mix(a, b, t.x), mix(c, d, t.x), t.y), bg, ok);
}

// Same rule as WaveField.sample(): grid inside, else the plane wave, except
// beyond the outflow edge (the south edge for a swell travelling south, the
// north for one travelling north), continued along straight rays.
WvField wv_field(vec2 p) {
  WvField r;
  vec2 gmax = uWaveGrid.xy + (uWaveGridN - 1.0) * uWaveGrid.z;
  vec2 d = uWaveDir.xy;
  if (all(greaterThanEqual(p, uWaveGrid.xy)) && all(lessThanEqual(p, gmax))) {
    wv_bilin((p - uWaveGrid.xy) / uWaveGrid.z, r, true);
    float ok;
    float bg = wv_beachGround(p, ok);
    r.g = mix(r.g, bg, ok);
    r.T += wv_boreJitter(p, r.g);
    return r;
  }
  r.g = wv_groundFar(p);
  // Beyond the outflow edge: back-trace along the deep-water direction to the
  // edge and continue its T at deep-water speed (WaveField._outflowEdge).
  bool south = d.y > 0.0;
  float ze = south ? gmax.y : uWaveGrid.y;
  float s = (p.y - ze) / d.y;
  if (abs(d.y) > 1e-6 && s > 0.0) {
    float xe = p.x - d.x * s;
    if (xe >= uWaveGrid.x && xe <= gmax.x) {
      wv_bilin(vec2((xe - uWaveGrid.x) / uWaveGrid.z, south ? uWaveGridN.y - 1.001 : 0.0), r, false);
      r.T += s * uWaveDir.z;
      return r;
    }
  }
  r.T = dot(p, d) * uWaveDir.z;
  r.gT = d * uWaveDir.z;
  r.K = 1.0;
  r.Q = dot(p, vec2(-d.y, d.x));
  r.S = 0.0;
  r.KL0 = r.KL1 = vec4(1.0);
  r.BL0 = r.BL1 = vec4(0.0);
  return r;
}

struct WvWave {
  float level;    // mean water level (m above MSL): tide, and setup and surf beat in the surf zone
  float eta;      // elevation above the mean level (m)
  vec2 grad;      // d eta / d(x, z)
  float H;        // local height, crest to trough (m)
  float h;        // water depth below the mean level (m)
  float b;        // steepening index of this crest, H / (GAMMA_B h); breaks near 1
  float surf;     // 0..1 fraction of a mean crest's energy already lost (surf zone)
  float w;        // continuous crest count
  float v;        // phase in (-0.5, 0.5]: 0 crest, < 0 front face, > 0 back
  float delta;    // front-face fraction of the wavelength
  float brk;      // 0..1 crest is broken (spilling bore)
  float fresh;    // 0..1 crest has just broken (heavy whitewater)
  float collapse; // 0..1 broken and settled into a bore
  float top;      // 0..1 height within the wave (1 = crest)
  vec2 k;         // propagation direction
  float L;        // local wavelength (m)
  float sharp;    // profile exponent (wv_shape)
  float plunge;   // 0..1 a plunging crest's face stands up while its lip is thrown (breakers.js)
  float ps;       // the sea's period here over the record's (wv_seaScale)
  float passed;   // 0..1 the crest that last passed p was broken here (the foam trail's source)
  float Hw;       // height (m) of the crest that last passed p, as it passed (the trail's plume)
};

// Asymmetric peaked profile: back face u in [0, 1-delta], front face
// [1-delta, 1], crest at u = 0. Returns (shape in [0,1], d shape / du).
vec2 wv_shape(float u, float delta, float p) {
  float th, dth;
  if (u < 1.0 - delta) { dth = WV_PI / (1.0 - delta); th = u * dth; }
  else { dth = WV_PI / delta; th = WV_PI + (u - (1.0 - delta)) * dth; }
  float c = max(0.5 + 0.5 * cos(th), 1e-5);
  float s = pow(c, p);
  return vec2(s, p * s / c * (-0.5 * sin(th)) * dth);
}

// Wave state at p. The crest's height and broken flag come from the
// breaking transport, interpolated by its deep-water height and the water
// level (wv_crestAtDepth). The breaking stage is a property of each crest,
// so it is evaluated where this crest is, not at p, with the setup and surf
// beat that crest carries; near the trough it blends back to the local
// value to keep eta continuous.
WvWave wv_wave(WvField f, vec2 p, float t) {
  WvWave r;
  vec2 cc = wv_crestCountAt(f.T, t);
  r.w = cc.x;
  float u = fract(r.w);
  r.v = u > 0.5 ? u - 1.0 : u;
  float inside;
  vec4 sh = wv_shore(p.y, inside);
  r.ps = wv_seaScale(t - max(f.T, uWaveClockN.y));   // seaward of the field, the edge's (wv_crestCountAt)
  float surfK = inside * wv_shoreTaper(p.y) * sqrt(sh.z * uWaveTide.z) * r.ps;
  float tide = uWaveTide.x;
  r.level = wv_level(sh, inside, p.y, f.g, f.T, t);
  r.h = r.level - f.g;
  float gl = max(length(f.gT), 1e-5);
  r.k = f.gT / gl;
  r.L = 1.0 / (gl * cc.y);   // crest spacing here (m)
  r.eta = 0.0; r.grad = vec2(0.0); r.H = 0.0; r.b = 0.0; r.surf = 0.0;
  r.delta = 0.5; r.brk = 0.0; r.fresh = 0.0; r.collapse = 0.0; r.top = 0.0; r.sharp = 1.0; r.plunge = 0.0; r.passed = 0.0; r.Hw = 0.0;
  if (r.h <= 0.0) return r;
  float hh = max(r.h, 0.01);
  vec2 cd = wv_crestAtDepth(f.KL0, f.KL1, f.BL0, f.BL1, wv_crestH0(f.Q, r.w), f.g, r.level, r.ps);
  r.H = cd.x;
  float beta = cd.y;
  float b = r.H / (WV_GAMMA_B * hh);
  float rs = r.H / (WV_GAMMA_S * hh);
  vec4 mw0, mw1;
  wv_levelW(WV_H0_MEAN * uWaveTide.z, mw0, mw1);
  r.surf = clamp(1.0 - (dot(f.KL0, mw0) + dot(f.KL1, mw1)) / max(f.K, 1e-3), 0.0, 1.0);
  float wt = smoothstep(0.3, 0.5, abs(r.v));
  float crestDepth = hh;
  float Sc = f.S, Hc = r.H;   // mean bed slope to the shore and height at the crest
  float betaHere = beta;      // the broken flag here, without sections
  if (wt < 1.0 && (b > 0.3 || beta > 0.02)) {
    // The crest's breaking state at its own place (pass 0), and where it
    // was wv_breakDelay s ago (pass 1). On the front face that is the crest
    // now; behind it, the crest as it passed this point, so the whitewater
    // it leaves starts where it broke and widens as the break peels along
    // it (a wedge from the peak), instead of the whole trail behind a
    // section turning white the moment its crest breaks. The delay only moves the onset of
    // breaking: a late section takes the delayed state only while it is
    // less broken than its own (an early one only while it is more), so
    // where the crest re-forms, and once its bore is established, every
    // section reads the same state. (Delaying the whole state shifted every
    // zone of the surf, each re-forming and breaking line, by a different
    // distance per section, and their edges showed as ruled stripes.)
    float mc = floor(r.w + 0.5);
    vec4 rc = wv_crestRaw(mc);   // its height (times E below) and surf beat
    rc.y *= uWaveTide.z;
    float dly = wv_breakDelay(f.Q, mc, hh, wv_plunge(f.S, r.H, r.ps));
    vec4 st = vec4(0.0); vec2 sh = vec2(0.0);   // (b, rs, beta, S), (H, h)
    for (int i = 0; i < 2; i++) {
      vec2 pc = p + r.k * (min(r.v, 0.0) * r.L - (i == 0 ? 0.0 : dly) / gl);
      WvField fc = wv_field(pc);
      float zc = tide + surfK * wv_surfWeight(tide - fc.g) * (WV_SETUP + WV_BEAT * rc.w);
      float hc = max(zc - fc.g, 0.01);
      vec2 cdc = wv_crestAtDepth(fc.KL0, fc.KL1, fc.BL0, fc.BL1, rc.y * wv_alongCrest(fc.Q, mc), fc.g, zc, r.ps);
      vec4 s4 = vec4(cdc.x / (WV_GAMMA_B * hc), cdc.x / (WV_GAMMA_S * hc), cdc.y, fc.S);
      if (i == 0) {
        st = s4; sh = vec2(cdc.x, hc);
        if (abs(dly) < 0.01) break;
      } else {
        float use = smoothstep(0.0, WV_SEC_HAND, sign(dly) * (st.z - s4.z));
        st = mix(st, s4, use); sh = mix(sh, vec2(cdc.x, hc), use);
      }
    }
    b = mix(st.x, b, wt);
    rs = mix(st.y, rs, wt);
    beta = mix(st.z, beta, wt);
    Sc = mix(st.w, Sc, wt);
    Hc = mix(sh.x, Hc, wt);
    crestDepth = mix(sh.y, hh, wt);
  }
  r.b = b;
  float shallow = smoothstep(0.2, 0.03, hh / r.L);
  r.brk = smoothstep(0.3, 0.7, beta);
  r.fresh = r.brk * smoothstep(1.3, 1.8, rs);
  r.collapse = r.brk * (1.0 - r.fresh);
  float pre = smoothstep(0.55, 1.0, b) * (1.0 - r.brk);
  // Spilling breakers: a moderately steep front carrying the roller.
  r.delta = mix(0.5 - 0.1 * shallow - 0.3 * pre * pre, mix(0.12, 0.18, r.collapse), r.brk);
  float sharp = mix(1.0 + 1.0 * shallow + 1.3 * pre * pre, mix(1.9, 1.5, r.collapse), r.brk);
  // Plunging: the front face stands up as the crest breaks, while its
  // broken flag is switching on (0.25-0.72, the crest's first metre or two
  // of travel after the break) and it is still at the breaking limit (b >
  // 0.8; a bore further in has relaxed to ~0.6, and near the waterline,
  // where b rises again, its flag is past 0.85). It collapses into the
  // roller as the lip (breakers.js's sheet) lands.
  r.plunge = wv_plunge(Sc, Hc, r.ps) * smoothstep(0.25, 0.45, beta) * (1.0 - smoothstep(0.62, 0.88, beta)) * smoothstep(0.75, 0.9, b);
  // Brief secondary pitch of a strong bore at the shoreLip depth
  // (waveField.js). Let the face round back out before the swash.
  float pitch = smoothstep(1.05, 1.65, uWaveTide.z) * smoothstep(0.22, 0.38, Hc)
    * smoothstep(0.5, 0.8, beta) * smoothstep(0.40, 0.64, crestDepth)
    * (1.0 - smoothstep(0.88, 1.04, crestDepth));
  r.plunge = max(r.plunge, pitch);
  r.delta = mix(r.delta, max(min(r.delta, WV_PLUNGE_FACE * r.H / r.L), 0.008), r.plunge);
  // It stays glassy until the lip lands: the whitewater (the roller and its
  // foam) starts as the plunge ends.
  float glassy = 1.0 - r.plunge;
  r.brk *= glassy; r.fresh *= glassy; r.collapse *= glassy;
  // Ahead of this crest the water was last passed by the one before it:
  // its trail follows that crest's state here, not this crest's (which,
  // broken in sections, drew each section's footprint ahead of it). Past
  // half a wavelength behind a crest its state is the local one too.
  r.passed = r.v >= 0.0 ? r.brk : smoothstep(0.3, 0.7, betaHere);
  // Its height as it passed: behind a crest, the crest's own here; ahead of
  // one, the crest before it (floor of the count).
  r.Hw = r.v >= 0.0 ? Hc : wv_crestAtDepth(f.KL0, f.KL1, f.BL0, f.BL1, wv_crestH0(f.Q, floor(r.w)), f.g, r.level, r.ps).x;
  // A broken crest squashes flat as the water shallows: its front lengthens
  // and its profile rounds (its height already follows GAMMA_S h), so the
  // roller, which spans the front, thins and spreads.
  float squash = r.brk * (1.0 - smoothstep(WV_SQUASH.x, WV_SQUASH.y, hh));
  r.delta = mix(r.delta, max(r.delta, WV_SQUASH.z), squash);
  sharp = mix(sharp, 1.1, squash);
  r.sharp = sharp;
  vec2 s = wv_shape(u, r.delta, sharp);
  float mean = inversesqrt(WV_PI * (sharp + 0.25));
  r.top = s.x;
  r.eta = r.H * (s.x - mean);
  r.grad = -r.H * s.y * f.gT * cc.y;
  return r;
}
#endif
`;import*as Ze from"./vendor/three-0.187.0/three.module.js";var mo=32,Jo=33,ks=class{constructor(e){this.field=e,this.profiles=new Map,this.version=0}update(e,t){let o=this.field,s=o.tide(e),r=o.sea.energy;this.swell===r&&this.wind===t&&Math.abs(s-this.tide)<.15&&Math.abs(o.epoch-this.epoch)<18e5||(this.swell=r,this.tide=s,this.wind=t,this.epoch=o.epoch,this.version++)}row(e){let t=this.profiles.get(e);if(!t){let o=e*mo,s=ya(o),r=s.x;for(;r>s.x-900&&xe(r,o)>0;)r-=12;for(let n=6;n>=.375;n/=2)xe(r+n,o)<=0&&(r+=n);let i=Array.from({length:16},(n,l)=>xe(r-(l+.5)*10,o));t={x:r,z:o,bed:i},this.profiles.size>=Jo*4&&this.profiles.delete(this.profiles.keys().next().value),this.profiles.set(e,t)}if(t.version!==this.version){let o=0;for(let s of t.bed){let r=Math.max(1,this.tide-s+.5*this.swell);o+=10*Math.max(0,1/Math.sqrt(9.81*r)-1/this.field.c0)}t.delay=24*Math.tanh(o/24),t.version=this.version}return t}sample(e){let t=Math.floor(e/mo),o=this.row(t),s=this.row(t+1),r=e/mo-t,i=o.x+r*(s.x-o.x),n=o.delay+r*(s.delay-o.delay),{dir:l,c0:h}=this.field;return{x:i,delay:n,time:(i*l.x+e*l.z)/h+n}}};import*as go from"./vendor/three-0.187.0/three.module.js";var vi=12.3,Jc={min:9,max:18,step:.1},ml=.4,eh={min:.1,max:1.5,step:.05},fl=.16,qv=.0335,th=a=>1+Math.max(a,0)/fl;function ah(a,e=qv){let t=42844e-9+1/(.157*(a+64.993)**2-91.296),o=1.541+.01998*a-952e-7*a*a,s=7.974-.07561*a+4724e-7*a*a;return t*(1+o*e+s*e*e)}function jv(a,e){let t=o=>(846e-7+163e-8*o-335e-10*o*o)*(Math.max(a,0)+3.354-.062*o)**2;return t(e)/t(vi)}var Fa={t:vi,c:ml,foam:null},pl=new Set,oh=(a,e,t)=>Math.min(t,Math.max(e,a));function sh(){return Fa.t}function rh(){return Fa.c}function ih(a){let e=oh(Number.isFinite(Number(a))?Number(a):vi,Jc.min,Jc.max);e!==Fa.t&&(Fa.t=e,ch())}function nh(a){let e=oh(Number.isFinite(Number(a))?Number(a):ml,eh.min,eh.max);e!==Fa.c&&(Fa.c=e,ch())}function lh(a){return pl.add(a),()=>pl.delete(a)}function ch(){Fa.foam=null;for(let a of pl)a()}function vo(){if(!Fa.foam){let a=Fa.c,e=ml,t=Fa.t,o=th(a)/th(e),s=o*(ah(t)/ah(vi));Fa.foam={yield:ut.YIELD*(a/(a+fl)/(e/(e+fl))),life:ut.LIFE*s,persist:s,whitecapLife:s,whitecapCover:r=>o*jv(r,t)}}return Fa.foam}var br=16,xr=3,xo=br*xr,xl=8,xi=3,wl=xl*xi,wo=3,Ls=2.4,wi=.017,wr=Math.pow(Ls/wi,1/(br-1)),hh=2*Math.PI/(wi/Math.sqrt(wr)),gl=1e5,qa=9.81,Kv=a=>.003+.00512*a,bl=a=>384e-8*Math.pow(Math.max(a,0),3.41),uh=(a=aa.u10)=>bl(a)*vo().whitecapCover(a),ct={AXES:[.2,.4],GROW:.1,FADE:.7,LIFE:3.5,BREAKER:.25,DRIFT:.03};{let a=ct.GROW,e=ct.FADE,t=o=>o-(1+e)*o*o/2+e*o*o*o/3;ct.SHAPE=a/2-(1+e)*a*a/3+e*a*a*a/4+t(1)-t(a)}ct.MEAN_AREA=Math.PI*ct.AXES[0]*ct.AXES[1]*ct.SHAPE;var gi=(a,e,t)=>{let o=Math.min(Math.max((t-a)/(e-a),0),1);return o*o*(3-2*o)};function Xv(a){let e=Math.max(a,.05),t=qa*gl/(e*e),o=3.5*(qa/e)*Math.pow(t,-.33),s=.877*qa/(2*Math.PI*e),r=Math.max(o,s),i=.0016*Math.sqrt(qa*gl)*e/qa,n=.21*e*e/qa,l=Math.max(.076*Math.pow(Math.min(t,14300*1e3),-.22),.0081);return{lp:qa/(2*Math.PI*r*r),hs:Math.min(i,n),wp:2*Math.PI*r,alpha:l}}var Yv=(a,e)=>a<.3?gi(1,2.2,e):1,fh=370,gr=.23,vl=a=>Math.sqrt(qa/a*(1+(a/fh)**2));function Qv(a){let e=Math.max(a,.2),t=qa/(e*e),o=.84*Math.pow(Math.tanh(Math.pow(t*gl/22e3,.4)),-.75),s=t*o*o,r=vl(s),i=Math.sqrt((.8+.065*e)*.001)*e,n=Math.max(0,.01*(1+(i<=gr?1:3)*Math.log(i/gr))),l=.006*Math.sqrt(o),h=o<1?1.7:1.7+6*Math.log(o),c=.08*(1+4*Math.pow(o,-3)),u=p=>{let m=vl(p),v=Math.exp(-1.25*(s/p)**2),x=Math.pow(h,Math.exp(-((Math.sqrt(p/s)-1)**2)/(2*c*c))),g=v*x*Math.exp(-o/Math.sqrt(10)*(Math.sqrt(p/s)-1)),w=Math.exp(-.25*(p/fh-1)**2);return .5*l*(r/m)*g+.5*n*(gr/m)*w};return{mss:(p,m,v=()=>1)=>{let g=Math.log(p),w=(Math.log(m)-g)/48,E=0;for(let b=0;b<48;b++){let y=Math.exp(g+(b+.5)*w);E+=u(y)*v(y)*w}return E},spread:p=>{let m=vl(p);return Math.tanh(Math.log(2)/4+4*Math.pow(m/r,2.5)+.13*(i/gr)*Math.pow(gr/m,2.5))},kp:s}}function dh(a,e){let t=Math.PI*(a-.5);for(let o=0;o<6;o++)t-=((t+Math.PI/2+.5*e*Math.sin(2*t))/Math.PI-a)*Math.PI/(1+e*Math.cos(2*t));return t}var aa={u10:wo,sea:null,wave:null,params:null};lh(()=>yi());function oa(){return aa.u10}function yl(a){aa.u10=Math.max(0,Math.min(Number(a)||0,30)),yi()}function bi(a){if(!aa.sea){let e=He(4711),t=a*Math.PI/180,o=[];for(let r=0;r<br;r++){let i=Ls*Math.pow(wi/Ls,r/(br-1));for(let n=0;n<xr;n++){let l=r*xr+n;o.push({band:r,lam:i*Math.pow(wr,.86*(e()-.5)),q:(n+e())/xr,back:l%8===5})}}o.sort((r,i)=>i.lam-r.lam);let s=o.map(r=>{let i=2*Math.PI/r.lam;return new go.Vector4(i,0,Math.sqrt(qa*i+.074/1e3*i*i*i),0)});aa.sea={parts:o,base:t,uniforms:{uWindSea:{value:s},uWindSeaTail:{value:Array.from({length:xo+2>>1},()=>new go.Vector4)},uWindDir:{value:new go.Vector2(Math.sin(t),-Math.cos(t))},uWindParams:{value:new go.Vector4},uWhitecap:{value:new go.Vector4}}},yi()}return aa.sea.uniforms}function zs(a){if(!aa.wave){let e=He(1234),t=a*Math.PI/180,o=[];for(let r=0;r<xl;r++)for(let i=0;i<xi;i++)o.push({band:r,at:e(),q:(i+e())/xi});let s=o.map(()=>new go.Vector4(1,0,0,0));aa.wave={parts:o,base:t,uniform:{value:s},chop:{value:new go.Vector4(2.5,0,0,0)}},yi()}return{uWaveWind:aa.wave.uniform,uWindChop:aa.wave.chop}}function yi(){let a=aa.u10,e=wo,t=Qv(a),o=Kv(a)/t.mss(.05,2e4);if(aa.sea){let{parts:s,base:r,uniforms:i}=aa.sea,n=i.uWindSea.value,l=new Array(xo),h=new Array(xo);s.forEach((x,g)=>{let w=Ls*Math.pow(wi/Ls,x.band/(br-1)),E=2*Math.PI/w,b=2*Math.PI/x.lam,y=o*t.mss(E/Math.sqrt(wr),E*Math.sqrt(wr))/xr*Yv(x.lam,a),S=dh(x.q,t.spread(b)),R=r+S+(x.back?Math.PI:0);n[g].set(b*Math.sin(R),-b*Math.cos(R),n[g].z,Math.sqrt(2*y)),l[g]=y,h[g]=y*Math.cos(2*S)});let c=gi(1,2.2,a),u=Math.max(o*t.mss(hh,2e4)*c,4e-4),d=o*t.mss(hh,2e4,x=>.5*t.spread(x))*c,f=i.uWindSeaTail.value,p=x=>{let g=f[x>>1];x&1?(g.z=u,g.w=d):(g.x=u,g.y=d)};p(xo);for(let x=xo-1;x>=0;x--)u+=l[x],d+=h[x],p(x);let m=a<e?.3+.25*gi(.5,e,a):.55+.45*gi(4,7,a);i.uWindParams.value.set(.8,m,0,a);let v=.5*ct.BREAKER*Xv(a).lp/(2*ct.AXES[1]);i.uWhitecap.value.set(Math.min(uh(a),ct.MEAN_AREA),v,ct.LIFE*vo().whitecapLife/ct.SHAPE,ct.DRIFT*a)}if(aa.wave){let{parts:s,base:r,uniform:i,chop:n}=aa.wave,l=Ls*Math.sqrt(wr),h=2*Math.PI/t.kp,c=Math.max(1.15,Math.pow(1.5*h/l,1/xl));s.forEach((d,f)=>{let p=l*Math.pow(c,d.band),m=p*c,v=p*Math.pow(c,.07+.86*d.at),x=2*Math.PI/v,g=r+dh(d.q,t.spread(x)),w=o*t.mss(2*Math.PI/m,2*Math.PI/p)/xi;i.value[f].set(x*Math.sin(g),-x*Math.cos(g),Math.sqrt(qa*x),Math.min(Math.sqrt(2*w),.1)/x)});let u=4*Math.sqrt(i.value.reduce((d,f)=>d+.5*f.w*f.w,0));n.value.set(Math.max(.4/Math.max(u,.001),1),0,0,0)}}function Zv(a,e,t){let o=eo(-2.5,-1.2,t);return o<=0?0:o*.8*(.65*wa(e/2.6,a/5,71.3)+.35*wa(e/.9,a/1.7,77.9)-.5)}var Fs=ce.G,Jv={wsw:65,wnw:110},e1={period:13,dirDeg:Jv.wnw,cell:3,bounds:[-1500,-2400,300,1300],far:{cell:50,bounds:[-5e3,-16e3,6e3,16e3]},shoreStep:1,levels:[-2.4,.2,25],sampleStep:5,iterations:2,transportIterations:2};function t1(a,e){let o=a*a/Fs*e,s=o*Math.pow(1-Math.exp(-Math.pow(o,1.25)),-.4)/e;for(let r=0;r<3;r++){let i=Math.tanh(s*e),n=Fs*s*i-a*a,l=Fs*i+Fs*s*e*(1-i*i);s-=n/l}return s}var ft=20,a1=.5,o1=1,s1=7,r1=17,i1=8*3600,n1=.15/3600,ja=(a,e,t)=>a<e?e:a>t?t:a,ph=a=>{let e=new Uint16Array(a.length);for(let t=0;t<a.length;t++)e[t]=Ze.DataUtils.toHalfFloat(a[t]);return e},eo=(a,e,t)=>{let o=ja((t-a)/(e-a),0,1);return o*o*(3-2*o)},mh=100,l1=.5,c1=.25;function _l(a,e=-1/0){let t=new Float32Array(4*Do);return t.set([0,0,a,1/a]),{n:1,data:t,v:0,lo:e}}var yr=null;function es(){return yr||(yr=new El),yr}var El=class a{constructor(e={}){let t=performance.now(),o={...e1,...e};this.period=o.period;let s=Oc();this.sea={duration:s.duration,count:s.count,bins:s.bins,bin:s.bin,width:s.width,table:s.table,energy:1,clock:_l(1)},this.epoch=o.epoch??xa.getTime(),this.tideMode="real",this.tideOffset=0,this.dirDeg=o.dirDeg,this.omega=2*Math.PI/o.period;let r=o.dirDeg*Math.PI/180;this.dir={x:Math.sin(r),z:-Math.cos(r)},this.c0=Fs/this.omega,this.cg0=this.c0/2,this.cell=o.cell;let[i,n,l,h]=o.bounds;this.x0=i,this.z0=n,this.nx=Math.floor((l-i)/o.cell)+1,this.nz=Math.floor((h-n)/o.cell)+1,this.x1=i+(this.nx-1)*o.cell,this.z1=n+(this.nz-1)*o.cell;let c=1e-6;this.inflow={west:this.dir.x>c,east:this.dir.x<-c,north:this.dir.z>c,south:this.dir.z<-c},this.outflowZ=this.dir.z<-c?this.z0:this.dir.z>c?this.z1:null,this._solve(o);let u=performance.now();this._buildFar(o.far);let d=performance.now();this._buildShore(o),this._buildBeach(),this._buildShoreLevels(o.levels),this.timings={solve:u-t,far:d-u,shoreAndBeach:performance.now()-d},this.sea.clock.lo=this._seaWindow().lo,this.buildMs=performance.now()-t,yr||(yr=this)}_solve(e){let{nx:t,nz:o,cell:s,x0:r,z0:i,x1:n,z1:l,inflow:h}=this,c=t*o,u=new Float32Array(c),d=new Float32Array(c),f=new Float32Array(c),p=new Float32Array(c),m=new Uint8Array(c),v=new Float64Array(c).fill(1/0),x=this.dir,g=this.c0,w=this.cg0,E=this.omega,b=512,y=.05,S=200,R=new Float32Array(b),A=new Float32Array(b);for(let O=0;O<b;O++){let Q=y*Math.pow(S/y,O/(b-1)),oe=t1(E,Q),le=E/oe,ge=2*oe*Q,ze=.5*(1+(ge>50?0:ge/Math.sinh(ge)));R[O]=le,A[O]=ze*le}let C=Math.log(S/y),H=(O,Q)=>{let oe=ja(Math.log(Math.max(Q,y)/y)/C*(b-1),0,b-1.001),le=Math.floor(oe),ge=oe-le;return O[le]+(O[le+1]-O[le])*ge};this.ks6=Math.sqrt(w/H(A,6));let D={},G=.15;for(let O=0;O<o;O++){let Q=i+O*s,oe=_t.at(Q);for(let le=0;le<t;le++){let ge=r+le*s,ze=O*t+le;if(ge-oe>70){u[ze]=10;continue}Et(ge,Q,D);let ke=D.y;u[ze]=ke;let Se;if(ke<-G)Se=-ke;else if(ke<=.2&&D.rock<.5)Se=G;else if(D.zone==="beach"&&D.rock<.3&&D.headland<.3&&ke<3.5)Se=G;else continue;let Te=H(R,Se)*Math.sqrt(1+.7*Math.exp(-Se/1.5)),j=H(A,Se),ne=Math.min(h.west?ge-r:1/0,h.east?n-ge:1/0,h.north?Q-i:1/0,h.south?l-Q:1/0),_e=eo(0,400,ne);Te=g+(Te-g)*_e,j=w+(j-w)*_e,d[ze]=1/Te,f[ze]=j,p[ze]=Se}}for(let O=0;O<o;O++)for(let Q=0;Q<t;Q++){if(!(h.west&&Q===0||h.east&&Q===t-1||h.north&&O===0||h.south&&O===o-1))continue;let oe=O*t+Q;if(d[oe]===0)continue;let le=r+Q*s,ge=i+O*s;v[oe]=(le*x.x+ge*x.z)/g,m[oe]=1}let K=[[1,1],[-1,1],[1,-1],[-1,-1]];for(let O=0;O<e.iterations;O++)for(let[Q,oe]of K){let le=oe>0?0:o-1,ge=oe>0?o:-1,ze=Q>0?0:t-1,ke=Q>0?t:-1;for(let Se=le;Se!==ge;Se+=oe){let Te=Se*t;for(let j=ze;j!==ke;j+=Q){let ne=Te+j,_e=d[ne];if(_e===0||m[ne])continue;let Ae=Math.min(j>0?v[ne-1]:1/0,j<t-1?v[ne+1]:1/0),Ue=Math.min(Se>0?v[ne-t]:1/0,Se<o-1?v[ne+t]:1/0),Fe=_e*s,ye,Qe=Ae-Ue;Qe>=Fe||Qe<=-Fe?ye=Math.min(Ae,Ue)+Fe:ye=.5*(Ae+Ue+Math.sqrt(2*Fe*Fe-Qe*Qe)),ye<v[ne]&&(v[ne]=ye)}}}let Z=new Float32Array(c),ee=new Float32Array(c),V=O=>d[O]!==0&&v[O]<1/0;for(let O=0;O<o;O++)for(let Q=0;Q<t;Q++){let oe=O*t+Q;if(!V(oe))continue;let le=Q>0&&V(oe-1),ge=Q<t-1&&V(oe+1),ze=O>0&&V(oe-t),ke=O<o-1&&V(oe+t);Z[oe]=le&&ge?(v[oe+1]-v[oe-1])/(2*s):ge?(v[oe+1]-v[oe])/s:le?(v[oe]-v[oe-1])/s:x.x/g,ee[oe]=ze&&ke?(v[oe+t]-v[oe-t])/(2*s):ke?(v[oe+t]-v[oe])/s:ze?(v[oe]-v[oe-t])/s:x.z/g}let W=ce.LEVELS.length,Y=new Float32Array(c),q=new Float32Array(c),ue=new Float32Array(c*W),I=new Float32Array(c*W),L=new Float32Array(c),_=new Float32Array(c),M=-x.z,z=x.x;for(let O=0;O<c;O++){if(!V(O))continue;let Q=Math.hypot(Z[O],ee[O])||1;if(L[O]=f[O]*Z[O]/Q,_[O]=f[O]*ee[O]/Q,m[O]){let oe=O%t,le=(O-oe)/t;Y[O]=1;for(let ge=0;ge<W;ge++)ue[O*W+ge]=1;q[O]=(r+oe*s)*M+(i+le*s)*z}}let P=9,k=new Int32Array(4),T=new Float64Array(4),F=new Float64Array(W),B=new Float64Array(W),N=ce.DISS_K*s,te=ce.GAMMA_B,J=ce.GAMMA_S,ae=Float64Array.from(ce.LEVELS,O=>1/(O*O)),me=new Int32Array(c*4).fill(-1),ie=new Float32Array(c*2);for(let O=0;O<c;O++){if(!V(O)||m[O]||!f[O])continue;let Q=O%t,oe=(O-Q)/t,le=L[O]/f[O],ge=_[O]/f[O];if(!le&&!ge)continue;let ze=Math.min(Math.sqrt(Fs*J*p[O])/f[O],1);for(let ke=0;ke<2;ke++){let Se=ke?-1:1,Te=le-Se*ze*ge,j=ge+Se*ze*le,ne,_e,Ae;if(Math.abs(Te)>=Math.abs(j)){let ye=Q-Math.sign(Te),Qe=-j/Math.abs(Te),lt=oe+Math.sign(Qe);if(ye<0||ye>=t)continue;ne=oe*t+ye,_e=lt>=0&&lt<o?lt*t+ye:-1,Ae=Math.abs(Qe)}else{let ye=oe-Math.sign(j),Qe=-Te/Math.abs(j),lt=Q+Math.sign(Qe);if(ye<0||ye>=o)continue;ne=ye*t+Q,_e=lt>=0&&lt<t?ye*t+lt:-1,Ae=Math.abs(Qe)}let Ue=V(ne),Fe=_e>=0&&V(_e);!Ue&&!Fe||(Fe?Ue||(ne=_e,Ae=1):(_e=ne,Ae=0),me[O*4+ke*2]=ne,me[O*4+ke*2+1]=_e,ie[O*2+ke]=Ae)}}let ve=new Uint8Array(c);for(let O=0;O<e.transportIterations;O++)for(let[Q,oe]of K){let le=oe>0?0:o-1,ge=oe>0?o:-1,ze=Q>0?0:t-1,ke=Q>0?t:-1;for(let Se=le;Se!==ge;Se+=oe)for(let Te=ze;Te!==ke;Te+=Q){let j=Se*t+Te;if(m[j]||d[j]===0)continue;let ne=0,_e=0,Ae=0;for(let it=0;it<4;it++){let At,pt,qt;if(it===0){if(Te===0){ne+=Math.max(0,-L[j]);continue}At=j-1,pt=-1,qt=0}else if(it===1){if(Te===t-1){ne+=Math.max(0,L[j]);continue}At=j+1,pt=1,qt=0}else if(it===2){if(Se===0){ne+=Math.max(0,-_[j]);continue}At=j-t,pt=-1,qt=1}else{if(Se===o-1){ne+=Math.max(0,_[j]);continue}At=j+t,pt=1,qt=1}let Mt=qt===0?L[j]:_[j];if(d[At]===0){let Ao=pt*Mt;Ao>0&&(ne+=Ao);continue}let io=pt*.5*(Mt+(qt===0?L[At]:_[At]));io>0?ne+=io:(k[Ae]=At,T[Ae]=-io,Ae++,_e+=-io)}let Ue=j*W;if(_e<=0){Y[j]=0,ue.fill(0,Ue,Ue+W);continue}let Fe=0,ye=0;F.fill(0),B.fill(0);for(let it=0;it<Ae;it++){let At=k[it],pt=T[it],qt=At*W;Fe+=Y[At]*pt,ye+=q[At]*pt;for(let Mt=0;Mt<W;Mt++)F[Mt]+=ue[qt+Mt]*pt,B[Mt]+=I[qt+Mt]*pt}q[j]=ye/_e;let Qe=ne>1e-9?1/ne:0;Y[j]=Qe?Math.min(P,Fe*Qe):P;let lt=p[j],To=Math.exp(-N/lt),ca=1/_e,rr=(te*lt)**2,Vt=(J*lt)**2,Va=j*4,Me=j*2,Kt=me[Va],ro=me[Va+1],$t=me[Va+2],$a=me[Va+3],xs=Kt>=0&&ve[Kt]|ve[ro]||$t>=0&&ve[$t]|ve[$a],Ro=ie[Me],Kr=ie[Me+1],ws=0;for(let it=0;it<W;it++){let At=Qe?Math.min(P,F[it]*Qe):P,pt=B[it]*ca;if(xs){let Mt=Kt>=0?I[Kt*W+it]+(I[ro*W+it]-I[Kt*W+it])*Ro:0,io=$t>=0?I[$t*W+it]+(I[$a*W+it]-I[$t*W+it])*Kr:0,Ao=Math.max(Mt,io);Ao>.5&&Ao>pt&&(pt=Ao)}let qt=rr*ae[it];if(At>qt&&(At=qt,pt=1),pt>.5){let Mt=Vt*ae[it];At>Mt?At=Mt+(At-Mt)*To:pt=0}ue[Ue+it]=At,I[Ue+it]=pt,pt>0&&(ws=1)}ve[j]=ws}}let we=(O,Q,oe)=>{let le=O;for(let ge=0;ge<oe;ge++){let ze=new Float32Array(le.length);for(let ke=0;ke<o;ke++)for(let Se=0;Se<t;Se++){let Te=ke*t+Se;if(V(Te))for(let j=0;j<Q;j++){let ne=0,_e=0;for(let Ae=-1;Ae<=1;Ae++)for(let Ue=-1;Ue<=1;Ue++){let Fe=Se+Ue,ye=ke+Ae;if(Fe<0||ye<0||Fe>=t||ye>=o)continue;let Qe=ye*t+Fe;if(!V(Qe))continue;let lt=(Ue===0?2:1)*(Ae===0?2:1);ne+=le[Qe*Q+j]*lt,_e+=lt}ze[Te*Q+j]=ne/_e}}le=ze}return le};for(let O=0;O<c;O++)Y[O]=Math.sqrt(Y[O]);for(let O=0;O<ue.length;O++)ue[O]=Math.sqrt(ue[O]);let de=we(Y,1,2),X=we(ue,W,1),se=we(I,W,1),be=new Float32Array(c),Ke=new Uint8Array(c);for(let O=0;O<c;O++)V(O)&&(be[O]=v[O],Ke[O]=1);let Re=6+2*W,fe=[[-1,0],[1,0],[0,-1],[0,1]],Ee=new Float64Array(Re*4096);for(let O=0;O<4;O++){let Q=0;for(let oe=0;oe<o;oe++)for(let le=0;le<t;le++){let ge=oe*t+le;if(Ke[ge])continue;let ze=0;for(let[Se,Te]of fe){let j=le+Se,ne=oe+Te;j>=0&&ne>=0&&j<t&&ne<o&&Ke[ne*t+j]&&ze++}if(!ze)continue;if((Q+1)*Re>Ee.length){let Se=new Float64Array(Ee.length*2);Se.set(Ee),Ee=Se}let ke=Q++*Re;Ee.fill(0,ke,ke+Re),Ee[ke]=ge;for(let[Se,Te]of fe){let j=le+Se,ne=oe+Te;if(j<0||ne<0||j>=t||ne>=o)continue;let _e=ne*t+j;if(Ke[_e]){Ee[ke+1]+=(be[_e]-(Z[_e]*Se+ee[_e]*Te)*s)/ze,Ee[ke+2]+=Z[_e]/ze,Ee[ke+3]+=ee[_e]/ze,Ee[ke+4]+=de[_e]/ze,Ee[ke+5]+=q[_e]/ze;for(let Ae=0;Ae<W;Ae++)Ee[ke+6+Ae]+=X[_e*W+Ae]/ze,Ee[ke+6+W+Ae]+=se[_e*W+Ae]/ze}}}for(let oe=0;oe<Q;oe++){let le=oe*Re,ge=Ee[le];be[ge]=Ee[le+1],Z[ge]=Ee[le+2],ee[ge]=Ee[le+3],de[ge]=Ee[le+4],q[ge]=Ee[le+5];for(let ze=0;ze<W;ze++)X[ge*W+ze]=Ee[le+6+ze],se[ge*W+ze]=Ee[le+6+W+ze];Ke[ge]=1}}for(let O=0;O<o;O++)for(let Q=0;Q<t;Q++){let oe=O*t+Q;if(Ke[oe])continue;let le=r+Q*s,ge=i+O*s;be[oe]=(le*x.x+ge*x.z)/g,Z[oe]=x.x/g,ee[oe]=x.z/g,de[oe]=0,q[oe]=le*M+ge*z}let vt=new Float32Array(c);for(let O=0;O<o;O++){let Q=i+O*s,oe=_t.at(Q);for(let le=0;le<t;le++){let ge=O*t+le;V(ge)&&(vt[ge]=ja(Math.max(-u[ge],0)/Math.max(oe-(r+le*s),2),0,.3))}}let yt=new Float32Array(c*4),la=new Float32Array(c*4),va=new Float32Array(c*W),ea=new Float32Array(c*W);for(let O=0;O<c;O++){yt[O*4]=be[O],yt[O*4+1]=Z[O],yt[O*4+2]=ee[O],yt[O*4+3]=u[O],la[O*4]=de[O],la[O*4+1]=q[O],la[O*4+2]=vt[O];for(let Q=0;Q<W;Q++){let oe=(Q<4?O*4:(c+O)*4)+(Q&3);va[oe]=X[O*W+Q],ea[oe]=se[O*W+Q]}}this.dataA=yt,this.dataB=la;for(let O=0;O<va.length;O++)va[O]=Ze.DataUtils.fromHalfFloat(Ze.DataUtils.toHalfFloat(va[O])),ea[O]=Ze.DataUtils.fromHalfFloat(Ze.DataUtils.toHalfFloat(ea[O]));this.dataC=va,this.dataD=ea}_buildFar(e){let[t,o,s,r]=e.bounds,i=e.cell,n=Math.floor((s-t)/i)+1,l=Math.floor((r-o)/i)+1,h=new Float32Array(n*l*4),c={};for(let u=0;u<l;u++){let d=o+u*i,f=_t.at(d);for(let p=0;p<n;p++){let m=t+p*i,v;m-f>200?v=50:v=Et(m,d,c).y,h[(u*n+p)*4]=v}}this.far={x0:t,z0:o,cell:i,nx:n,nz:l,data:h}}sample(e,t,o={}){let{x0:s,z0:r,x1:i,z1:n,dir:l,c0:h}=this;if(o.KL||(o.KL=new Float64Array(8),o.BL=new Float64Array(8)),e>=s&&e<=i&&t>=r&&t<=n){this._bilin(e,t,o);let u=this.beach?this.beachGround(e,t):null;return u!==null&&(o.g+=(u-o.g)*this._beachW),o.T+=Zv(e,t,o.g),o}let c=this.groundFar(e,t);return this._outflowEdge(e,t,o)?(o.g=c,o):(o.g=c,o.T=(e*l.x+t*l.z)/h,o.gx=l.x/h,o.gz=l.z/h,o.K=1,o.Q=e*-l.z+t*l.x,o.S=0,o.KL.fill(1),o.BL.fill(0),o)}_outflowEdge(e,t,o){let{x0:s,x1:r,z0:i,nz:n,cell:l,dir:h,c0:c,outflowZ:u}=this;if(u===null)return!1;let d=(t-u)/h.z;if(!(d>0))return!1;let f=e-h.x*d;return f<s||f>r?!1:(this._bilin(f,u===i?i:i+(n-1.001)*l,o),o.T+=d/c,!0)}_bilin(e,t,o){let{x0:s,z0:r,cell:i,nx:n,nz:l}=this;o.KL||(o.KL=new Float64Array(8),o.BL=new Float64Array(8));let h=ja((e-s)/i,0,n-1.0001),c=ja((t-r)/i,0,l-1.0001),u=Math.floor(h),d=Math.floor(c),f=h-u,p=c-d,m=(d*n+u)*4,v=m+4,x=m+n*4,g=x+4,w=(1-f)*(1-p),E=f*(1-p),b=(1-f)*p,y=f*p,S=(H,D)=>H[m+D]*w+H[v+D]*E+H[x+D]*b+H[g+D]*y,R=this.dataA,A=this.dataB;o.T=S(R,0),o.gx=S(R,1),o.gz=S(R,2),o.g=S(R,3),o.K=S(A,0),o.Q=S(A,1),o.S=S(A,2);let C=n*l*4;for(let H=0;H<4;H++)o.KL[H]=S(this.dataC,H),o.BL[H]=S(this.dataD,H),o.KL[H+4]=S(this.dataC,C+H),o.BL[H+4]=S(this.dataD,C+H);return o}groundFar(e,t){let o=this.far,s=(e-o.x0)/o.cell,r=(t-o.z0)/o.cell;if(s<0||r<0||s>o.nx-1||r>o.nz-1)return-60;let i=Math.min(Math.floor(s),o.nx-2),n=Math.min(Math.floor(r),o.nz-2),l=s-i,h=r-n,c=o.data,u=o.nx,d=c[(n*u+i)*4],f=c[(n*u+i+1)*4],p=c[((n+1)*u+i)*4],m=c[((n+1)*u+i+1)*4];return(d*(1-l)+f*l)*(1-h)+(p*(1-l)+m*l)*h}_buildShore(e){let[t,o]=fo,s=t-20,r=o+20,i={},n=[],l=new Float32Array(ft*131072),h=0;for(let d=s;d<=r+1e-6;d+=e.sampleStep){let f=_t.at(d);this.sample(f,d,i);let p=i.T,m=i.Q,v=h,x=f,g=d,w=null;for(let E=0;E<1500;E++){this.sample(x,g,i);let b=-i.g;if((h+1)*ft>l.length){let A=new Float32Array(l.length*2);A.set(l),l=A}let y=h++*ft;l[y]=x,l[y+1]=g,l[y+2]=b,l[y+3]=i.T;for(let A=0;A<8;A++)l[y+4+A]=i.KL[A],l[y+12+A]=i.BL[A];if(w===null&&b>=6&&(w=i.K/this.ks6),b>r1&&E>40)break;let S=Math.hypot(i.gx,i.gz)||1,R=b>s1?o1:a1;x-=i.gx/S*R,g-=i.gz/S*R}n.push({s:d,xs:f,Tshore:p,Q:m,Kr:Math.min(w??1,1.3),o:v,n:h-v})}this.profiles={s0:s,ds:e.sampleStep,rows:n,pk:l.slice(0,h*ft)};let c=Math.floor((r-s)/e.shoreStep)+1,u=new Float32Array(c*4);for(let d=0;d<c;d++){let f=s+d*e.shoreStep,p=_t.at(f);this.sample(p,f,i);let m=ja((f-s)/e.sampleStep,0,n.length-1.0001),v=Math.floor(m),x=m-v;u[d*4]=i.T,u[d*4+1]=i.Q,u[d*4+2]=n[v].Kr*(1-x)+n[v+1].Kr*x,u[d*4+3]=p}this.shoreTable={s0:s,ds:e.shoreStep,n:c,data:u},this.shoreSamples=[];for(let d=t;d<=o+1e-6;d+=e.sampleStep){let f=this._row(d),p=this._breaks(f,ce.H0_MEAN,0,0,0),m=p[0]||{brk:{x:f.xs,z:d},tBreak:f.Tshore};this.shoreSamples.push({s:d,shore:{x:f.xs,z:d},brk:m.brk,Tshore:f.Tshore,Tbreak:m.tBreak,Kr:f.Kr,Q:f.Q,breaks:p})}}_buildBeach(){let e=this.shoreTable,t=-60,o=.25,s=Math.round((44-t)/o)+1,r=e.n,i=new Float32Array(s*r*4);for(let n=0;n<r;n++){let l=e.s0+n*e.ds,h=_t.at(l),c=_t.d(l),u=Math.sqrt(1+c*c);for(let d=0;d<s;d++)i[(n*s+d)*4]=xe(h+(t+d*o)*u,l)}this.beach={n0:t,dn:o,nn:s,rows:r,data:i}}beachGround(e,t){let o=this.shoreTable,s=this.beach,r=(t-o.s0)/o.ds;if(r<0||r>s.rows-1)return null;let i=_t.at(t),n=_t.d(t),l=((e-i)/Math.sqrt(1+n*n)-s.n0)/s.dn;if(l<0||l>s.nn-1)return null;let h=Math.min(Math.floor(r),s.rows-2),c=Math.min(Math.floor(l),s.nn-2),u=r-h,d=l-c,f=s.data,p=s.nn;this._beachW=eo(0,12,l)*eo(0,12,p-1-l)*eo(0,2,r)*eo(0,2,s.rows-1-r);let m=f[(h*p+c)*4],v=f[(h*p+c+1)*4],x=f[((h+1)*p+c)*4],g=f[((h+1)*p+c+1)*4];return(m*(1-d)+v*d)*(1-u)+(x*(1-d)+g*d)*u}_buildShoreLevels([e,t,o]){let s=this.shoreTable,r=this.beach,i=new Float32Array(s.n*(1+o)*4);i.set(s.data);let n={},l=-220;for(let h=0;h<s.n;h++){let c=s.s0+h*s.ds,u=_t.at(c),d=_t.d(c),f=Math.sqrt(1+d*d),p=w=>{if(w>=r.n0){let E=Math.min((w-r.n0)/r.dn,r.nn-1.0001),b=Math.floor(E),y=E-b;return r.data[(h*r.nn+b)*4]*(1-y)+r.data[(h*r.nn+b+1)*4]*y}return this._bilin(u+w*f,c,n).g},m=o-1,v=(r.nn-1)*r.dn+r.n0,x=p(v),g=(w,E)=>{let b=u+E*f,y=((1+w)*s.n+h)*4;i[y]=this.sample(b,c,n).T,i[y+1]=b};for(;m>=0&&x<e+m*t;)g(m--,v);for(let w=v;m>=0&&w>l;){let E=w>r.n0?r.dn:1;w-=E;let b=p(w);for(;m>=0&&b<e+m*t;){let y=e+m*t;g(m--,w+E*((y-b)/Math.max(x-b,1e-6)))}x=b}for(;m>=0;)g(m--,l)}s.data=i,s.levels={z0:e,dz:t,count:o}}_row(e){let t=this.profiles;return t.rows[ja(Math.round((e-t.s0)/t.ds),0,t.rows.length-1)]}shoreAt(e){let t=this.shoreTable,o=ja((e-t.s0)/t.ds,0,t.n-1.0001),s=Math.floor(o),r=o-s,i=t.data,n=l=>i[s*4+l]*(1-r)+i[s*4+4+l]*r;return[n(0),n(1),n(2),n(3)]}shoreAtLevel(e,t){let o=this.shoreTable,s=o.levels,r=o.data,i=ja((e-o.s0)/o.ds,0,o.n-1.001),n=ja((t-s.z0)/s.dz,0,s.count-1.001),l=Math.floor(i),h=Math.floor(n)+1,c=i-l,u=n-Math.floor(n),d=(f,p)=>r[(f*o.n+l)*4+p]*(1-c)+r[(f*o.n+l+1)*4+p]*c;return[d(h,0)*(1-u)+d(h+1,0)*u,d(h,1)*(1-u)+d(h+1,1)*u]}_taper(e){let t=this.shoreTable,o=t.s0,s=t.s0+(t.n-1)*t.ds,r=(i,n,l)=>{let h=ja((l-i)/(n-i),0,1);return h*h*(3-2*h)};return r(o,o+20,e)*(1-r(s-20,s,e))}crestSetup(e,t){let o=Zo(this.sea,po(this.sea,t)),s=As(this.sea,t)[3];return this._taper(e)*Ms(0,this.shoreAt(e)[2],s,this.sea.energy,o)}_breaks(e,t,o,s,r,i=!1){let n=this.profiles.pk,l=e.n,h=[],c=this._brkKL||(this._brkKL=new Float64Array(8)),u=this._brkBL||(this._brkBL=new Float64Array(8)),d=this.sea,f=po(d,o),p=Zo(d,f),m=this._brkScratch&&this._brkScratch.B.length>=l?this._brkScratch:this._brkScratch={B:new Float64Array(l*2),H:new Float64Array(l*2),h:new Float64Array(l*2)};for(let w=l-1;w>=0;w--){let E=(e.o+w)*ft,b=-n[E+2],y=n[E+1],S=s+this._taper(y)*Math.sqrt(this.shoreAt(y)[2])*ci(s-b)*Ms(0,1,r,d.energy,p);for(let A=0;A<8;A++)c[A]=n[E+4+A],u[A]=n[E+12+A];let R=ll(c,u,t,b,S,p);m.B[w]=R.beta,m.H[w]=R.H,m.h[w]=S-b}let v=w=>n[(e.o+w)*ft+3],x=!0,g=l-1;for(let w=l-1;w>=0;w--){let E=(e.o+w)*ft,b=Math.max(n[E+2],0)/Math.max(Math.hypot(n[E]-n[e.o*ft],n[E+1]-n[e.o*ft+1]),2),y=v(w)-Zc(e.Q,o,m.h[w],mi(b,m.H[w],p));for(;g>0&&v(g-1)<=y;)g--;let S=m.B[g],R=m.H[g];if(g>0&&v(g)<y){let C=(y-v(g))/Math.max(v(g-1)-v(g),1e-9);S+=(m.B[g-1]-S)*C,R+=(m.H[g-1]-R)*C}let A=y-v(w);if(Math.abs(A)>=.01){let C=eo(0,ce.SECTION_HAND,Math.sign(-A)*(m.B[w]-S));S=m.B[w]+(S-m.B[w])*C,R=m.H[w]+(R-m.H[w])*C}else S=m.B[w],R=m.H[w];if(x&&S>.5&&m.h[w]>.05){let C=(e.o+w)*ft,H=(e.o+g)*ft,D=Math.max(n[H+2],0)/Math.max(Math.hypot(n[H]-n[e.o*ft],n[H+1]-n[e.o*ft+1]),2);h.push({tBreak:n[C+3]+f,brk:{x:n[C],z:n[C+1]},Hb:R,depth:m.h[w],P:mi(D,R,p),from:{x:n[H],z:n[H+1],depth:m.h[g]}}),x=!1}else!x&&S<.3&&(x=!0)}if(i&&d.energy>1.05)for(let w=2;w<l;w++){if(m.h[w]<.85)continue;let E=v(w)+f,b=eo(1.05,1.65,d.energy)*eo(.22,.38,m.H[w]);if(b>.05&&m.h[w]<1.02&&m.B[w]>.65&&!h.some(y=>Math.abs(y.tBreak-E)<1.25)){let y=(e.o+w)*ft;h.push({tBreak:E,brk:{x:n[y],z:n[y+1]},Hb:m.H[w]*b,depth:m.h[w],P:.95,shoreLip:!0})}break}return h}setClock(e,t=0){this.epoch=(typeof e=="number"?e:e.getTime())-1e3*t}setSwell(e,{immediate:t=!1}={}){let o=Math.max(Number(e)||Ja,.1);this.sea.energy=o/Ja,this._seaTarget=Gc(o)/ua.TP,(t||this._seaTick===void 0&&!this.deserialized)&&this._setSeaClock(_l(this._seaTarget,this.sea.clock.lo))}get swell(){return Ja*(this.sea.energy??1)}get seaPeriod(){return ua.TP*(this._seaTarget??1)}periodAt(e){return ua.TP*Zo(this.sea,e)}tickSea(e){let t=this._seaTick,o=Math.fround(this._seaTarget??1);this._seaTick=e;let s=this.sea.clock,r=s.data,i=this._seaWindow();if(t!==void 0&&e<t-1){(s.n>1||r[2]!==o)&&this._setSeaClock(_l(o,s.lo));return}let n=!1;for(;s.n>1&&r[4]<e-i.hi-mh;)r.copyWithin(0,4,4*s.n),s.n--,n=!0;let l=4*(s.n-1),h=e-i.lo;if(r[l+2]!==o){if(s.n>1&&r[l]>h+c1)r[l-2]===o?s.n--:(r[l+2]=o,r[l+3]=Math.fround(1/o)),n=!0;else if(s.n<Do){let c=Math.fround(Math.max(h+l1,s.n>1?r[l]+i.spacing:-1/0)),u=Math.fround(Ho(this.sea,c));r.set([c,u,o,Math.fround(1/o)],4*s.n),s.n++,n=!0}}n&&s.v++}_seaWindow(){if(this._seaWin)return this._seaWin;let e=1/0,t=-1/0;for(let o=0;o<this.dataA.length;o+=4){let s=this.dataA[o];s<e&&(e=s),s>t&&(t=s)}return this._seaWin={lo:e,hi:t,spacing:(t-e+mh)/(Do-2)}}getSeaClock(){let e=this.sea.clock;return{n:e.n,data:e.data.slice(),v:e.v,lo:e.lo}}setSeaClock(e){this._setSeaClock(e)}_setSeaClock(e){let t=this.sea.clock;t.data.set(e.data),t.n=e.n,t.lo=e.lo??t.lo,t.v=Math.max(t.v,e.v??0)+1}setTide(e=this.tideMode,t=this.tideOffset){this.tideMode=e==="fixed"?"fixed":"real",this.tideOffset=Number(t)||0}tide(e){return(this.tideMode==="fixed"?0:ii(this.epoch+1e3*e))+this.tideOffset}seepLevel(e){let t=-1/0;for(let o=0;o<=i1;o+=600)t=Math.max(t,this.tide(e-o)-n1*o);return t}levelAt(e,t){let[o,,s]=this.shoreAt(e);return this.tide(t)+this._taper(e)*Ms(0,s,Kc(this.sea,t-o)[0],this.sea.energy,Zo(this.sea,t-o))}_since(e,t){return t-this.shoreAtLevel(e,this.levelAt(e,t))[0]}_arrival(e,t){let o=po(this.sea,t),s=this.shoreAt(e)[0]+o;for(let r=0;r<4;r++)s=this.shoreAtLevel(e,this.levelAt(e,s))[0]+o;return s}_swash(e,t,o){let[,s,r]=this.shoreAt(e);return Xc(this.sea,s,r,this.tide(o),t)}crestInfo(e,t,o=!1){let s=this._arrival(e,t),r=this._swash(e,t,s),i=this._row(e),n=i.s===e?r.H0:Cs(this.sea,this.shoreAt(i.s)[1],t),l=i.s===e?s:this._arrival(i.s,t),h=this._breaks(i,n,t,this.tide(l),As(this.sea,t)[3],o),c=h[0]||{tBreak:s,brk:{x:this.shoreAtLevel(e,r.B0)[1],z:e},Hb:0,depth:0};return{s:e,m:t,H0:r.H0,Hb:c.Hb,breakDepth:c.depth,brk:c.brk,tBreak:c.tBreak,tShore:s,level:r.B0,runup:di(r),backwash:r.B0+r.lo,swashUp:r.tUp,swashDur:r.dur,breaks:h,strandedFoam:hl(e,t,r.H0,this.sea.energy??1,this.beachFoamSupply(),vo().persist)}}crestOnRay(e,t,o,s={}){let r=this._row(e),i=this.profiles.pk,n=y=>i[(r.o+y)*ft+3],l=o-po(this.sea,t),h=0,c=r.n-1;if(r.n<2||l>n(0)||l<n(c))return null;for(;c-h>1;){let y=h+c>>1;n(y)>=l?h=y:c=y}let u=(r.o+h)*ft,d=(r.o+c)*ft,f=i[u+3]-i[d+3],p=f>0?(i[u+3]-l)/f:0;s.x=i[u]+(i[d]-i[u])*p,s.z=i[u+1]+(i[d+1]-i[u+1])*p;let m=Math.max(h-2,0),v=Math.min(c+2,r.n-1),x=(r.o+m)*ft,g=(r.o+v)*ft,w=i[x]-i[g],E=i[x+1]-i[g+1],b=Math.hypot(w,E)||1;return s.kx=w/b,s.kz=E/b,s.c=b/Math.max(i[x+3]-i[g+3],.001),s}crestAmplitude(e,t){let o=this._breaks(this._row(e),Cs(this.sea,this.shoreAt(e)[1],t),t,this.tide(this._arrival(e,t)),As(this.sea,t)[3]);return o.length?o[0].Hb:0}runup(e,t){return di(this._swash(e,t,this._arrival(e,t)))}crestTime(e){return po(this.sea,e)}crestCountAt(e,t){return qc(this.sea,e,t)}crestIndexAt(e,t){return Math.floor(Po(this.sea,this._since(e,t)))}swashEdgeAt(e,t){let o=this._since(e,t),s=Math.floor(Po(this.sea,o)),r=this._swash(e,s,t),i=this._swash(e,s-1,t),n=hi(r,o-po(this.sea,s)),l=o-po(this.sea,s-1);return l<i.dur?Math.max(n,hi(i,l)):n}foamPopRate(e,t){let o=this._since(e,t),s=Math.floor(Po(this.sea,o)),r=-1/0,i=0,n=this.sea.energy??1,l=this.beachFoamSupply(),h=vo().persist;for(let c=0;c<fi;c++){let u=s-c,d=o-po(this.sea,u),f=this._swash(e,u,t);if(c>=ui&&(h<=1||d-f.tUp>pi*h))break;let p=di(f),m=hi(f,d),v=hl(e,u,f.H0,n,l,h),x=Math.max(p-2*v.bandWidth,r),g=Math.max(p-.5*v.bandWidth,.5*(x+p));if(c<2&&d<f.dur&&g<m){r=Math.max(r,m);continue}if(v.amount>0&&p>x){let w=(d-Qc(f,g))/v.lifetime;if(w>0&&w<1){let E=(p-x+.03)/ce.BEACH_SLOPE,b=720*.6*v.amount*E;i+=b*6*w*(1-w)/v.lifetime}}r=Math.max(r,d<f.tUp?m:p)}return i}carriedFoam(){let e=this.sea.energy??1,t=this._seaTarget??1,o=oa(),s=vo();if(e!==this._supE||t!==this._supS||o!==this._supU||s!==this._supW){if(!this._carryRef){let n={yield:ut.YIELD,life:ut.LIFE,whitecapLife:1,whitecapCover:()=>1};this._carryRef=this._breakFoamCarry(1,1,n),this._supRef=this._carryRef[0]+this._windFoamFlux(wo,n)}let r=this._breakFoamCarry(e,t,s),i=this._windFoamFlux(o,s);for(let n=0;n<r.length;n++)r[n]+=i;this._carry=r,this._supply=r[0]/this._supRef,this._supE=e,this._supS=t,this._supU=o,this._supW=s}return this._carry}beachFoamSupply(){return this.carriedFoam(),this._supply}_breakFoamCarry(e,t,o){let s=this.profiles.pk,r=this.profiles.rows,i=za,n=new Float64Array(8),l=new Float64Array(8),h=new Float32Array(i),c=0;for(let d=0;d<r.length;d+=2,c++){let f=r[d],p=f.o*ft,m=s[p+3],v=0,x=i-1,g=1/0,w=0;for(let E=f.n-1;E>=0;E--){let b=(f.o+E)*ft,y=s[b+2],S=m-s[b+3];if(E<f.n-1&&(v*=Math.exp(-(s[b+3]-s[b+ft+3])/o.life)),y>.02&&E>0){for(let C=0;C<8;C++)n[C]=s[b+4+C],l[C]=s[b+12+C];let R=Math.hypot(s[b]-s[b-ft],s[b+1]-s[b-ft+1]),A=y/Math.max(Math.hypot(s[b]-s[p],s[b+1]-s[p+1]),2);for(let C of il){let H=ll(n,l,ce.H0_MEAN*e*C,-y,0,t),D=eo(.3,.7,H.beta);D>0&&(v+=D*Uc(H.H,y,mi(A,H.H,t)).V*R/il.length)}}for(;x>=0&&nl[x]>=S;){let R=nl[x];h[x]+=g===1/0||g===S?v:w+(v-w)*(g-R)/(g-S),x--}g=S,w=v}for(;x>=0;x--)h[x]+=v}let u=o.yield/(c*ce.TP*t);for(let d=0;d<i;d++)h[d]*=u;return h}_windFoamFlux(e,t){let o=Math.min(bl(e)*t.whitecapCover(e),ct.MEAN_AREA),s=ct.GROW,r=ct.SHAPE/(s/2+(1-s)*(1-s)/2);return o/r*Vc(r)*ct.SHAPE/(ct.LIFE*t.whitecapLife)*t.yield*t.life*ct.DRIFT*e}shoreTime(e){return this.shoreAt(e)[0]}serialize(){let e=this.profiles,t=this.shoreTable,o=e.pk.slice(),s=t.data.slice(),r=this.sea.table.slice(),i={v:3,period:this.period,dirDeg:this.dirDeg,omega:this.omega,dir:{...this.dir},c0:this.c0,cg0:this.cg0,profiles:{s0:e.s0,ds:e.ds,rows:e.rows,pk:o},shoreTable:{s0:t.s0,ds:t.ds,n:t.n,levels:{...t.levels},data:s},sea:{...this.sea,table:r,clock:this.getSeaClock()},seaTarget:this._seaTarget,epoch:this.epoch,tideMode:this.tideMode,tideOffset:this.tideOffset,shoreSamples:this.shoreSamples,timings:this.timings,buildMs:this.buildMs};return{data:i,transfer:[o.buffer,s.buffer,r.buffer,i.sea.clock.data.buffer]}}static deserialize(e){if(!e||e.v!==3)throw new Error("WaveField.deserialize: unknown format");let t=Object.create(a.prototype);return Object.assign(t,e),t._seaTarget=e.seaTarget,delete t.v,delete t.seaTarget,t.deserialized=!0,t}gpu(){if(this._gpu)return this._gpu;let e=(u,d,f,p)=>{let m=new u[0].constructor(u.reduce((x,g)=>x+g.length,0));u.forEach((x,g)=>m.set(x,g*x.length));let v=new Ze.DataArrayTexture(m,d,f,u.length);return v.format=Ze.RGBAFormat,v.type=p,v.minFilter=v.magFilter=Ze.NearestFilter,v.wrapS=v.wrapT=Ze.ClampToEdgeWrapping,v.generateMipmaps=!1,v.needsUpdate=!0,v},t=this.far,o=this.shoreTable,s=[[t.data,t.nx],[o.data,o.n],[this.sea.table,this.sea.width],[this.beach.data,this.beach.nn]],r=s.map(([u])=>Lt.addTable(u)),i=new ks(this),n=new Ze.Vector4(0,0,0,0),l=Array.from({length:Jo},()=>new Ze.Vector2),h,c;return this._gpu={followCoast:(u,d,f)=>{if(n.set(u.x,u.z,0,0),u.z>this.z0+500&&u.z<this.z1-500&&u.x<this.x1)return;let p=Math.round(u.z/mo)-(Jo-1)/2;n.z=p*mo,n.w=1,i.update(d,f),!(h===i.version&&c===p)&&(h=i.version,c=p,l.forEach((m,v)=>{let x=i.row(c+v);m.set(x.x,x.delay)}))},uniforms:{uCoastStrip:{value:n},uCoastRows:{value:l},uHeightMap:U.uHeightMap,uHeightBounds:U.uHeightBounds,uWaveField:{value:e([this.dataA,this.dataB],this.nx,this.nz,Ze.FloatType)},uWaveLevels:{value:e([ph(this.dataC),ph(this.dataD)],this.nx,2*this.nz,Ze.HalfFloatType)},uWaveTableBase:{value:new Ze.Vector4(...r)},uWaveTableWidth:{value:new Ze.Vector4(...s.map(([,u])=>u))},uDataAtlas:Lt.uniform},shoreLevels:new Ze.Vector3(o.levels.z0,o.levels.dz,o.levels.count),seaGrid:new Ze.Vector4(this.sea.duration,this.sea.count,this.sea.bin,this.sea.bins),beachGrid:new Ze.Vector3(this.beach.n0,this.beach.dn,this.beach.nn),grid:new Ze.Vector4(this.x0,this.z0,this.cell,0),gridN:new Ze.Vector2(this.nx,this.nz),farGrid:new Ze.Vector4(t.x0,t.z0,t.cell,0),farN:new Ze.Vector2(t.nx,t.nz),shoreGrid:new Ze.Vector3(o.s0,o.ds,o.n),dir:new Ze.Vector4(this.dir.x,this.dir.z,1/this.c0,this.period)},this._gpu}};import*as No from"./vendor/three-0.187.0/three.module.js";var Sl=`
precision highp float;
precision highp int;
precision highp sampler2D;
`,vh=new No.DataTexture(new Float32Array(4),1,1,No.RGBAFormat,No.FloatType);vh.needsUpdate=!0;var Ha={uRippleTex:{value:vh},uRippleTile:{value:new No.Vector4(0,0,1,0)},uRippleFlow:{value:1}},to=`
#ifndef BEACH_RIPPLE_SAMPLE
#define BEACH_RIPPLE_SAMPLE
uniform sampler2D uRippleTex;   // h (m), dh/dx, dh/dz, water; mipmapped
uniform vec4 uRippleTile;       // corner x, z (m), size (m), weight

// The tile follows the camera, centred on it, so a round fade about its
// centre (from 0.3 to 0.45 of its edge, 11-16 m at high quality) keeps the
// simulated ripples' edge out of sight: a square fade showed the tile's
// straight edges across the water, and they swept with the camera.
float rp_tileFade(vec2 uv) {
  return 1.0 - smoothstep(0.3, 0.45, length(uv - 0.5));
}

// Weight of the simulated ripples at p for footprint dpx, dpy (0..1).
float rippleWeight(vec2 p, vec2 dpx, vec2 dpy) {
  if (uRippleTile.w <= 0.0) return 0.0;
  vec2 uv = (p - uRippleTile.xy) / uRippleTile.z;
  if (any(lessThan(uv, vec2(0.0))) || any(greaterThan(uv, vec2(1.0)))) return 0.0;
  float fp = sqrt(length(dpx) * length(dpy));
  return uRippleTile.w * rp_tileFade(uv) * (1.0 - smoothstep(0.08, 0.35, fp));
}

vec3 rippleSample(vec2 p, vec2 dpx, vec2 dpy) {
  float w = rippleWeight(p, dpx, dpy);
  if (w <= 0.0) return vec3(0.0);
  vec2 uv = (p - uRippleTile.xy) / uRippleTile.z;
  return textureGrad(uRippleTex, uv, dpx / uRippleTile.z, dpy / uRippleTile.z).xyz * w;
}

float rippleHeightLod(vec2 p, float spacing) {
  if (uRippleTile.w <= 0.0) return 0.0;
  vec2 uv = (p - uRippleTile.xy) / uRippleTile.z;
  if (any(lessThan(uv, vec2(0.0))) || any(greaterThan(uv, vec2(1.0)))) return 0.0;
  float texel = uRippleTile.z / float(textureSize(uRippleTex, 0).x);
  return textureLod(uRippleTex, uv, log2(max(spacing / texel, 1.0))).x * uRippleTile.w * rp_tileFade(uv);
}
#endif
`,Hs=`
#ifndef BEACH_RIPPLE_FLOW
#define BEACH_RIPPLE_FLOW
uniform float uRippleFlow;   // 0: flow-advected ripple detail off
// Landward unit normal of the waterline at along-shore s (= z).
vec2 rp_shoreNormal(float s) {
  float inside;
  float dxs = (wv_shore(s + 2.0, inside).w - wv_shore(s - 2.0, inside).w) * 0.25;
  return normalize(vec2(1.0, -dxs));
}

// Swash film: velocity from the swash edge kinematics. In the uprush the
// sheet moves with its edge (d zeta / d tau over the beach slope), fastest
// as the bore arrives; in the backwash gravity drains it seaward, faster the
// further it has fallen. Turbulence: the bore tongue, roughest at its front,
// then the backwash.
vec3 rp_filmFlow(vec2 p, WvFilm fm, float g, vec2 gradG) {
  if (fm.on < 0.5) return vec3(0.0);
  vec2 n = rp_shoreNormal(p.y);
  float slope = clamp(dot(gradG, n), 0.015, 0.3);
  float drain = smoothstep(fm.tUp, fm.tUp + 0.8, fm.tau);
  float x = clamp(1.0 - fm.tau / fm.tUp, 0.0, 1.0);
  float up = min(2.0 * fm.rise * x / (fm.tUp * slope), 4.0) * step(0.0, fm.tau);
  float back = min(0.55 * sqrt(2.0 * WV_G * max(fm.R - g, 0.0)), 2.2);
  float u = mix(up, -back, drain);
  float e = max(fm.zeta - g, 0.0);
  float bore = x * x * (0.45 + 0.55 * exp(-e / 0.03));
  float turb = clamp(max(bore, 0.3 * drain * back / 2.2), 0.0, 1.0);
  return vec3(n * u, turb);
}

// Sea: depth-averaged shallow-water velocity u = eta c / h along the
// propagation direction (orbital motion; strongly shoreward under a bore),
// and turbulence from the roller and the broken crest's wake.
vec3 rp_seaFlow(WvWave w, float roller) {
  if (w.h <= 0.0) return vec3(0.0);
  float h = max(w.h, 0.15);
  float u = clamp(w.eta * sqrt(WV_G / h), -3.0, 3.0);
  float age = (w.v >= 0.0 ? w.v : w.v + 1.0) * uWaveDir.w * w.ps;
  float turb = clamp(roller + 0.5 * w.passed * exp(-age / 1.5) + 0.04 * w.surf, 0.0, 1.0);
  return vec3(w.k * u, turb);
}
#endif
`,_i=`
const float RP_FLOW_T = 0.9;
WvShort rp_blend(WvShort a, WvShort b, float wa, float wb) {
  float nrm = inversesqrt(wa * wa + wb * wb);
  WvShort r;
  r.h = (wa * a.h + wb * b.h) * nrm;
  r.slope = (wa * a.slope + wb * b.slope) * nrm;
  r.cov = (wa * a.cov + wb * b.cov) / (wa + wb);
  r.kCut = min(a.kCut, b.kCut);
  return r;
}
// In slack water the ripples are the plain field. The advected copies carry
// offsets, so they are a different pattern: cross-fade into them between
// 0.01 and 0.1 m/s, or every line where the flow crosses zero (the swell's
// mean-level crossings, travelling shoreward with each wave) shows a seam.
WvShort rp_flowRipples(vec2 p, float t, float atten, vec2 dx, vec2 dy, vec2 vel) {
  float sv = length(vel);
  if (sv < 0.01) return wv_short(p, t, atten, dx, dy);
  float wa = smoothstep(0.01, 0.1, sv);
  float ph = t / RP_FLOW_T;
  float c0 = floor(ph), c1 = floor(ph + 0.5);
  float f0 = ph - c0, f1 = ph + 0.5 - c1;
  float w0 = 1.0 - abs(2.0 * f0 - 1.0), w1 = 1.0 - w0;
  vec2 o0 = vec2(fract(c0 * 0.618), fract(c0 * 0.382)) * 9.0;
  vec2 o1 = vec2(fract(c1 * 0.618), fract(c1 * 0.382)) * 9.0 + 4.5;
  WvShort moved = rp_blend(wv_short(p - vel * (f0 * RP_FLOW_T) + o0, t, atten, dx, dy),
                           wv_short(p - vel * (f1 * RP_FLOW_T) + o1, t, atten, dx, dy), w0, w1);
  if (wa >= 1.0) return moved;
  return rp_blend(wv_short(p, t, atten, dx, dy), moved, 1.0 - wa, wa);
}
`,gh=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`,xh=a=>Sl+a+`
uniform vec4 uRpTile;     // corner x, z (m), size (m), texel (m)
uniform float uRpSpacing; // the ocean grid's spacing near the camera (m)
varying vec2 vUv;
layout(location = 0) out vec4 oA;   // water margin d (m; > 0 wet), velocity x, z (m/s), turbulence
layout(location = 1) out vec4 oB;   // water surface y, foam, fresh sheen, collision

void main() {
  vec2 p = uRpTile.xy + vUv * uRpTile.z;
  float t = uWaveTime;
  WvField f = wv_localField(p);
  float g = f.g;
  WvWave w = wv_localWave(f, p, t);
  WvFilm fm = wv_film(p, g, t);
  float seaY = w.h > 0.0 ? w.level + w.eta : -1e3;
  float seaD = w.h > 0.0 ? seaY - g : -1.0;
  float filmE = fm.on > 0.5 ? fm.zeta - g : -1.0;
  float d = max(seaD, filmE);
  bool film = fm.on > 0.5 && g + fm.thick >= seaY;
  vec2 e = vec2(0.5, 0.0);
  vec2 gradG = vec2(wv_ground(p + e.xy) - wv_ground(p - e.xy), wv_ground(p + e.yx) - wv_ground(p - e.yx));
  float roller = wv_roller(w);
  vec3 fl = film ? rp_filmFlow(p, fm, g, gradG) : rp_seaFlow(w, roller);

  // Foam that bubbles pop out of: on the swash film the beach's lace (the
  // ocean's, as much as the bores bring: uWaveTide.w) and the foam it
  // strands; in the sea the broken crests' (wv_seaFoam: the air they entrain).
  float foam;
  float patchy = vnoise3(vec3(p * 0.12, t * 0.02 + 7.0));
  if (film) {
    foam = max(min((0.3 + 0.4 * patchy) * exp(-max(fm.tau - fm.tUp, 0.0) / 4.0) * uWaveTide.w, 1.0) * step(0.0, filmE), fm.strand);
  } else {
    float P = uWaveDir.w * w.ps;
    float age = (w.v >= 0.0 ? w.v : w.v + 1.0) * P;
    foam = wv_seaFoam(f, w, p, roller, age, 1.0, patchy * patchy / 0.29);
  }

  // Water the backwash leaves in the surface just behind its edge.
  float sheen = 0.0;
  if (fm.on > 0.5 && fm.tau > fm.tUp && filmE < 0.0 && g < fm.R)
    sheen = exp(-max(fm.tau - fm.uncover, 0.0) / 1.2);

  // Collision: the new bore running up into the previous crest's backwash,
  // at its front, while that backwash is still draining.
  float collide = 0.0;
  if (fm.on > 0.5 && fm.tau < fm.tUp)
    collide = smoothstep(fm.durPrev + 1.5, fm.durPrev - 0.5, fm.tauPrev) * (1.0 - smoothstep(0.0, 0.6 * fm.tUp, fm.tau))
            * exp(-abs(filmE) / 0.05);
  // The surface as the ocean mesh draws it (the underwater view's waterline
  // and water depth); where dry, 2 cm under the ground or the mean level,
  // whichever is lower (behind the beach the wave model's ground is a
  // placeholder metres above the real bluff).
  WvSurface sf = wv_surface(p, t, uRpSpacing, f, w, fm);
  float surfY = sf.wet > 0.5 ? sf.y : min(g, w.level) - 0.02;
  // The roller and the bore's wake are mostly under foam: stir them less.
  oA = vec4(d, fl.xy, film ? fl.z : 0.15 * fl.z);
  oB = vec4(surfY, foam, sheen, collide);
}
`,wh=Sl+St+`
uniform sampler2D uState;
uniform sampler2D uEnvA;
uniform sampler2D uEnvB;
uniform vec4 uRpTile;     // corner x, z (m), size (m), texel (m)
uniform vec4 uRpStep;     // dt (s), t (s), tile shift since the last step (texels, x, z)
uniform vec4 uRpGain;     // source gains: turbulence, swash front, collision, cat's-paws
uniform vec4 uRpParams;   // dispersion kappa (m^4/s^2), pop depth (m), -, restoring omega^2 (1/s^2)
uniform vec4 uRpBody;     // a wading or swimming viewer: x, z (m), radius (m), stirring gain (m/s^2)
uniform vec4 uRpSteps[4]; // footfalls this step: x, z (m), -, dip depth (m; 0 = none)
varying vec2 vUv;
layout(location = 0) out vec4 oS;

void main() {
  float dt = uRpStep.x, t = uRpStep.y, dx = uRpTile.w;
  vec2 texel = 1.0 / vec2(textureSize(uState, 0));
  vec2 p = uRpTile.xy + vUv * uRpTile.z;
  vec4 A = texture(uEnvA, vUv), B = texture(uEnvB, vUv);
  float d = A.x;
  float wet = smoothstep(-0.001, 0.004, d);
  float medium = max(wet, 0.8 * B.z);
  if (medium < 0.01) { oS = vec4(0.0); return; }

  vec2 vel = A.yz;
  // The field is not carried by the flow: per-step resampling would smear
  // the short crests away along it. The ripple normals the ocean shader
  // advects (rp_flowRipples) carry the transport; the sources here ride the
  // moving front and bore.
  vec2 uv = vUv + uRpStep.zw * texel;
  vec2 ex = vec2(texel.x, 0.0), ey = vec2(0.0, texel.y);
  vec2 S = texture(uState, uv).rg;
  if (dt <= 0.0) { oS = vec4(S, 0.0, 0.0); return; }   // carry only (tile moved)
  float h = S.r, hp = S.g;
  float a1 = texture(uState, uv + ex).r + texture(uState, uv - ex).r + texture(uState, uv + ey).r + texture(uState, uv - ey).r;
  float a2 = texture(uState, uv + ex + ey).r + texture(uState, uv - ex + ey).r + texture(uState, uv + ex - ey).r + texture(uState, uv - ex - ey).r;
  float a3 = texture(uState, uv + 2.0 * ex).r + texture(uState, uv - 2.0 * ex).r + texture(uState, uv + 2.0 * ey).r + texture(uState, uv - 2.0 * ey).r;
  float lap = (4.0 * a1 + a2 - 20.0 * h) / (6.0 * dx * dx);
  float bih = (20.0 * h - 8.0 * a1 + 2.0 * a2 + a3) / (dx * dx * dx * dx);

  // One speed, 0.37 m/s: near the phase speed of 5-10 cm capillary-gravity
  // ripples, and the shallow-water speed of a 1.4 cm film (the swash film is
  // mostly 1-7 cm). Slowing waves down in the thin edge would pile them up
  // against the dry sand; the damping below absorbs them there instead.
  const float c2 = 0.14;
  // Damping: ripples last ~1-2 s on open water; they are absorbed where the
  // film thins to dry sand (over the last centimetre of elevation, so a
  // steep face, where that band is narrow, reflects instead), in the sheen,
  // and in a sponge along the tile border.
  vec2 bd = min(vUv, 1.0 - vUv) * uRpTile.z;
  float border = 1.0 - smoothstep(0.0, 1.5, min(bd.x, bd.y));
  float gamma = 0.9 + 14.0 * wet * (1.0 - smoothstep(0.0, 0.012, d)) + 6.0 * (1.0 - wet) + 14.0 * border;

  // Sources.
  float turb = A.w, foam = B.y, collide = B.w;
  float spd = length(vel);
  // Band-limited noise (~5-10 cm), decorrelating faster where the water
  // moves fast so the sources do not paint streaks along the flow.
  float n1 = vnoise3(vec3(p * 18.0, t * (7.0 + 12.0 * spd))) - 0.5;
  // Turbulent water (bore tongue, roller, backwash) stirs the surface.
  float F = uRpGain.x * turb * n1;
  // Wavelets shed along the moving swash front (and the bore's edge).
  float front = exp(-(d * d) / (0.006 * 0.006)) * smoothstep(0.15, 1.0, spd);
  F += uRpGain.y * front * n1;
  // Collision of uprush and backwash: short crests in two families crossing
  // at +-50 degrees to the flow (noise stretched along each family's crests,
  // so the criss-cross stays irregular).
  if (collide > 0.01) {
    vec2 nd = spd > 0.05 ? vel / spd : vec2(1.0, 0.0);
    vec2 a1 = vec2(0.64 * nd.x - 0.77 * nd.y, 0.77 * nd.x + 0.64 * nd.y);
    vec2 a2 = vec2(0.64 * nd.x + 0.77 * nd.y, -0.77 * nd.x + 0.64 * nd.y);
    vec2 q1 = vec2(dot(p, a1), dot(p, vec2(-a1.y, a1.x))), q2 = vec2(dot(p, a2), dot(p, vec2(-a2.y, a2.x)));
    float cr = vnoise3(vec3(q1 * vec2(28.0, 5.0), t * 6.0)) + vnoise3(vec3(q2 * vec2(28.0, 5.0), t * 6.0 + 7.0)) - 1.0;
    F += uRpGain.z * collide * cr;
  }
  // Wind cat's-paws: occasional gust patches a few metres across running
  // downwind (toward azimuth 65 deg) and roughening the water they cross.
  float gust = smoothstep(0.62, 0.86, vnoise3(vec3((p - vec2(0.9063, -0.4226) * 2.5 * t) / 3.5, t * 0.04)));
  if (gust > 0.0) F += uRpGain.w * gust * wet * (vnoise3(vec3(p * 25.0, t * 11.0)) - 0.5);
  // The viewer's body where it cuts the surface: a ring it stirs as it moves.
  if (uRpBody.w > 0.0) {
    float rb = length(p - uRpBody.xy) - uRpBody.z;
    F += uRpBody.w * exp(-rb * rb / (0.06 * 0.06)) * n1;
  }

  // The restoring term (a ~1 Hz oscillator, negligible at ripple scales)
  // keeps the sources' local mean from lifting whole patches of water.
  // Sources act in the water only; the sheen just carries ripples in and
  // absorbs them.
  float hn = h + (h - hp) * (1.0 - gamma * dt) + dt * dt * (c2 * lap - uRpParams.x * bih - uRpParams.w * h + wet * F);

  // Bubble pops in the foam: a tiny crater whose ring spreads. One chance
  // per 30 cm cell every 0.5 s, more likely in denser foam.
  if (foam > 0.02 && uRpParams.y > 0.0) {
    ivec2 ci = ivec2(floor(p / 0.3));
    float ph = hash3i(ivec3(ci, 71));
    float slot = floor(t / 0.5 + ph);
    int si = int(mod(slot, 65536.0)) * 4;
    if (hash3i(ivec3(ci, si + 5)) < 0.45 * foam) {
      float tp = (slot + hash3i(ivec3(ci, si + 6)) - ph) * 0.5;
      if (tp <= t && tp > t - dt) {
        vec2 pp = (vec2(ci) + 0.2 + 0.6 * vec2(hash3i(ivec3(ci, si + 7)), hash3i(ivec3(ci, si + 8)))) * 0.3;
        vec2 q = p - pp;
        hn -= uRpParams.y * exp(-dot(q, q) / (0.03 * 0.03));
      }
    }
  }
  // Footfalls: the foot pushes the water aside over a heel's width, and the
  // dip it leaves rings outward (in the water only).
  for (int i = 0; i < 4; i++) {
    vec4 fs = uRpSteps[i];
    if (fs.w > 0.0) { vec2 q = p - fs.xy; hn -= wet * fs.w * exp(-dot(q, q) / (0.07 * 0.07)); }
  }
  hn = clamp(hn * smoothstep(0.01, 0.25, medium), -0.02, 0.02);
  oS = vec4(hn, h, 0.0, 0.0);
}
`,bh=Sl+`
uniform sampler2D uState;
uniform sampler2D uEnvA;
uniform vec4 uRpTile;
varying vec2 vUv;
layout(location = 0) out vec4 oO;

void main() {
  ivec2 ij = ivec2(gl_FragCoord.xy);
  ivec2 n = textureSize(uState, 0) - 1;
  float h = texelFetch(uState, ij, 0).r;
  float hx1 = texelFetch(uState, min(ij + ivec2(1, 0), n), 0).r, hx0 = texelFetch(uState, max(ij - ivec2(1, 0), ivec2(0)), 0).r;
  float hz1 = texelFetch(uState, min(ij + ivec2(0, 1), n), 0).r, hz0 = texelFetch(uState, max(ij - ivec2(0, 1), ivec2(0)), 0).r;
  float wet = smoothstep(-0.001, 0.004, texture(uEnvA, vUv).x);
  oO = vec4(h, vec2(hx1 - hx0, hz1 - hz0) / (2.0 * uRpTile.w), wet);
}
`;var _r=ul+`
#ifndef BEACH_SWASH
#define BEACH_SWASH
uniform float uWaveReady;

float sandWetness(vec3 worldPos, float shoreT) {
  float y = worldPos.y;
  float tide = uWaveTide.x;
  if (y < tide - 1.0) return 1.0;
  float inside = 0.0;
  vec4 sh = vec4(0.0);
  if (uWaveReady > 0.5 && shoreT > -0.5) sh = wv_shore(worldPos.z, inside);
  if (inside < 0.5) return y < tide - 0.1 ? 1.0 : 0.0;
  vec2 beat = wv_beat(uWaveTime - sh.x);
  float ps = wv_seaScale(uWaveTime - sh.x);
  float level = wv_shoreLevel(sh.z, beat.x, ps);
  // Where the ocean draws its sea, the sand is under it: below the sea's
  // mean level here (wv_level, with the surf beat as it arrives at this
  // height) less the edge lobes and the depth over which the ocean fades
  // its water in (a crest's trough there stays above the ground, its
  // height at most ~0.8 of the depth), the water over it draws the
  // reflection, not the sand. (Left at the swash's own wetness, every
  // finished swash uncovered a band of mirror there, seen through the
  // shallow sea: its edge, where that crest's swash had just ended, swept
  // along the beach with the peel. With the cut at the backwash low, the
  // band between that low and the mean level kept its gloss under
  // knee-deep water, a straight-edged pale patch, and toward the sun the
  // sand's glint showed through the sea, tinted lime by the water column.)
  float sea = wv_level(sh, inside, worldPos.z, y, wv_shoreAtLevel(worldPos.z, y).x, uWaveTime);
  if (y < sea - wv_seaLobe(wv_edgeLobes(worldPos.xz, uWaveTime), sea - y) - WV_EDGE_FADE) return 1.0;
  float since = uWaveTime - wv_shoreAtLevel(worldPos.z, level).x;
  float m = floor(wv_crestCount(since).x);
  float wet = 0.0, Rmax = -1e3;
  for (int k = 0; k < 4; k++) {
    WvSwash c = wv_crestSwash(sh, m - float(k));
    float tau = since - c.t;
    float R = wv_swashPeak(c);
    Rmax = max(Rmax, R);
    // Under a running swash (the previous one can outlast a short interval).
    if (k < 2 && tau < c.dur && y < wv_swashEdge(c, tau)) return 1.0;
    if (y >= R || tau < c.tUp) continue;   // never reached, or the edge is still rising below y
    float dry = max(tau - wv_swashUncover(c, y), 0.0);
    wet = max(wet, 0.45 * exp(-dry / 3.0) + 0.5 * exp(-dry / 150.0));
  }
  // The recent surges' reach and the seepage line leave the sand saturated.
  float Rsurge = wv_shoreLevel(sh.z, beat.y, ps) + WV_RUNUP_INC * sqrt(WV_HS * uWaveTide.z * sh.z * WV_L0) * ps;
  wet = max(wet, 0.42 * smoothstep(Rsurge + 0.02, Rsurge - 0.08, y));
  float Rseep = uWaveTide.y + sqrt(sh.z * uWaveTide.z) * ps * WV_SETUP;
  wet = max(wet, 0.38 * smoothstep(Rseep + 0.05, Rseep - 0.3, y));
  // Capillary fringe: damp sand just above the recent run-up.
  float Rtop = max(Rmax, Rsurge);
  wet = max(wet, 0.45 * smoothstep(Rtop + 0.4, Rtop - 0.02, y));
  // The lowest part of the face is always saturated.
  wet = max(wet, 0.9 * smoothstep(level + 0.08, level - 0.06, y));
  return wet;
}

// Elevation as the swash edges see it: run-up and backwash lines are not
// straight contours (lobes, cusps), so the wipe and uncover tests use a
// wobbled elevation (up to ~3 cm over 1-8 m along the beach).
float wv_edgeY(vec3 p) {
  return p.y + 0.035 * (vnoise3(vec3(p.xz * 0.13, 2.5)) - 0.5) + 0.02 * (vnoise3(vec3(p.xz * 0.5, 6.5)) - 0.5);
}

// Foam on the beach face at worldPos: (coverage, freshness, density, lift).
// Stranded foam on the sand; with withFilm, also the foam the draining film
// is about to strand (lift = film thickness it floats on). fw: footprint (m),
// 0 for full detail (vertex shaders).
vec4 wv_foamAt(vec3 worldPos, float shoreT, float fw, bool withFilm) {
  float y = worldPos.y;
  float ye = wv_edgeY(worldPos);
  float tide = uWaveTide.x;
  if (uWaveReady < 0.5 || shoreT < -0.5 || y < tide - 1.0) return vec4(0.0);
  float inside;
  vec4 sh = wv_shore(worldPos.z, inside);
  if (inside < 0.5) return vec4(0.0);
  // Landward shore normal, for the slight creep downslope as the film drains.
  float dxs = (wv_shore(worldPos.z + 2.0, inside).w - wv_shore(worldPos.z - 2.0, inside).w) * 0.25;
  vec2 nrm = normalize(vec2(1.0, -dxs));
  float since = wv_shoreSince(sh, worldPos.z, uWaveTime);
  float m = floor(wv_crestCount(since).x);
  float reach = -1e3;     // highest elevation a more recent swash has reached
  vec4 res = vec4(0.0);
  for (int k = 0; k < WV_STRAND_CRESTS_MAX; k++) {
    float mk = m - float(k);
    WvSwash c = wv_crestSwash(sh, mk);
    float tau = since - c.t;
    if (k >= WV_STRAND_CRESTS && (uWaveFoamWater.z <= 1.0 || tau - c.tUp > WV_STRAND_LIFE_MAX * uWaveFoamWater.z)) break;   // no older foam is left
    float R = wv_swashPeak(c);
    float edge = wv_swashEdge(c, tau);
    if (k < 2 && tau < c.dur && y < edge) {
      // Under the swash film: only the foam its backwash is stranding.
      if (!withFilm || tau < c.tUp) return vec4(0.0);
      float dens = wv_strandDensity(wv_strandParams(worldPos.z, mk, c.H0), R, y, worldPos.xz, mk) * smoothstep(c.tUp, c.tUp + 1.5, tau);
      return vec4(wv_bubbleLace(worldPos.xz, dens, fw), 1.0, dens, wv_filmThick(edge - y, tau, vec2(c.tUp, c.dur)));
    }
    if (ye < R && ye >= reach) {
      float dry = tau - wv_swashUncover(c, ye);
      if (dry > 0.0) {
        vec3 sp = wv_strandParams(worldPos.z, mk, c.H0);
        float age = dry / sp.y;
        float d0 = wv_strandDensity(sp, R, y, worldPos.xz, mk);
        if (d0 > 0.002 && age < 1.0) {
          float dens = d0 * (1.0 - smoothstep(0.0, 1.0, age));
          float cv = wv_bubbleLace(worldPos.xz + nrm * min(0.004 * dry, 0.15), dens, fw);
          if (cv > res.x) res = vec4(cv, 1.0 - age, dens, 0.0);
        }
      }
    }
    reach = max(reach, tau < c.tUp ? edge : R);
  }
  return res;
}

// A shed bubble with coverage threshold theta at worldPos: born when the
// stranded lace there thins below theta (holes opening, trailing edges), so
// its birth time follows from the dissolve curve. Returns seconds since
// birth (< 0: not born, or no foam to shed from here).
float wv_shedAge(vec3 worldPos, float shoreT, float theta) {
  float y = worldPos.y;
  float ye = wv_edgeY(worldPos);
  float tide = uWaveTide.x;
  if (uWaveReady < 0.5 || shoreT < -0.5 || y < tide - 1.0) return -1.0;
  float inside;
  vec4 sh = wv_shore(worldPos.z, inside);
  if (inside < 0.5) return -1.0;
  float dxs = (wv_shore(worldPos.z + 2.0, inside).w - wv_shore(worldPos.z - 2.0, inside).w) * 0.25;
  vec2 nrm = normalize(vec2(1.0, -dxs));
  float since = wv_shoreSince(sh, worldPos.z, uWaveTime);
  float m = floor(wv_crestCount(since).x);
  float reach = -1e3, best = -1.0, bestD = 0.0;
  for (int k = 0; k < WV_STRAND_CRESTS_MAX; k++) {
    float mk = m - float(k);
    WvSwash c = wv_crestSwash(sh, mk);
    float tau = since - c.t;
    if (k >= WV_STRAND_CRESTS && (uWaveFoamWater.z <= 1.0 || tau - c.tUp > WV_STRAND_LIFE_MAX * uWaveFoamWater.z)) break;   // no older foam is left
    float R = wv_swashPeak(c);
    float edge = wv_swashEdge(c, tau);
    if (k < 2 && tau < c.dur && y < edge) return -1.0;
    if (ye < R && ye >= reach) {
      float dry = tau - wv_swashUncover(c, ye);
      if (dry > 0.0) {
        vec3 sp = wv_strandParams(worldPos.z, mk, c.H0);
        float d0 = wv_strandDensity(sp, R, y, worldPos.xz, mk);
        if (d0 > 0.05 && d0 > bestD) {
          // Density at which coverage crosses theta (inverse of wv_bubbleLace),
          // then the age at which it falls to it.
          float soft = wv_laceSoft(0.0);
          float pat = wv_lacePat(worldPos.xz + nrm * min(0.004 * dry, 0.15));
          float dc = (1.0 - pat + 2.0 * soft * wv_invSmooth(theta)) / (1.0 + 2.0 * soft);
          if (dc < d0) {
            float ageC = dc <= 0.0 ? 1.0 : wv_invSmooth(1.0 - dc / d0);
            best = dry - ageC * sp.y;
            bestD = d0;
          }
        }
      }
    }
    reach = max(reach, tau < c.tUp ? edge : R);
  }
  return best;
}

#ifndef WV_VERTEX
vec2 strandedFoam(vec3 worldPos, float shoreT) {
  vec2 dpx = dFdx(worldPos.xz), dpy = dFdy(worldPos.xz);
  return wv_foamAt(worldPos, shoreT, sqrt(length(dpx) * length(dpy)), false).xy;
}
#endif

// Height (m, 0-0.03) of the stranded foam above the sand, matching the lace
// of strandedFoam (at full detail). Vertex or fragment shader.
float strandedFoamHeight(vec3 worldPos, float shoreT) {
  vec4 f = wv_foamAt(worldPos, shoreT, 0.0, false);
  return 0.03 * f.x * (0.35 + 0.65 * f.z) * (0.4 + 0.6 * f.y);
}
#endif
`,Ei=`#define WV_VERTEX
`+_r,gt={uWaveTime:U.uTime,uDataAtlas:Lt.uniform,uWaveTableBase:{value:new Nt.Vector4},uWaveTableWidth:{value:new Nt.Vector4},uWaveShoreGrid:{value:new Nt.Vector3(0,1,1)},uWaveShoreLevels:{value:new Nt.Vector3(0,1,1)},uWaveSeaGrid:{value:new Nt.Vector4(1,1,1,1)},uWaveTide:{value:new Nt.Vector4(0,0,1,1)},uWaveClock:{value:Array.from({length:Do},()=>new Nt.Vector4(0,0,1,1))},uWaveClockN:{value:new Nt.Vector2(1,-1e9)},uWaveFoamCarry:{value:new Float32Array(za)},uWaveFoamWater:{value:new Nt.Vector4(ut.YIELD,ut.LIFE,1,0)},uUwC:{value:new Nt.Vector3},uUwKd:{value:new Nt.Vector3},uWaveReady:{value:0},...Ha};function bo(a){let e=a.gpu();gt.uWaveTableBase.value.copy(e.uniforms.uWaveTableBase.value),gt.uWaveTableWidth.value.copy(e.uniforms.uWaveTableWidth.value),gt.uWaveShoreGrid.value.copy(e.shoreGrid),gt.uWaveShoreLevels.value.copy(e.shoreLevels),gt.uWaveSeaGrid.value.copy(e.seaGrid),gt.uWaveReady.value=1}var yh=null,_h=-1;function Si(a,e){gt.uWaveTide.value.set(a.tide(e),a.seepLevel(e),a.sea.energy??1,a.beachFoamSupply()),gt.uWaveFoamCarry.value.set(a.carriedFoam());let t=vo(),o=.65*Nt.MathUtils.smoothstep(a.sea.energy??1,.4,1.9)+.35*Nt.MathUtils.smoothstep(oa(),0,15);gt.uWaveFoamWater.value.set(t.yield,t.life,t.persist,o),gt.uUwC.value.set(.95,.64,.74).addScalar(.85*o),gt.uUwKd.value.set(.6,.2,.28).addScalar(.23*o),a.tickSea(e);let s=a.sea.clock;if(yh!==s||_h!==s.v){let r=gt.uWaveClock.value;for(let i=0;i<s.n;i++)r[i].fromArray(s.data,4*i);gt.uWaveClockN.value.set(s.n,Number.isFinite(s.lo)?s.lo:-1e9),yh=s,_h=s.v}}function Eh(a,e=es()){bo(e);let t=a.attributes.position,o=t.count,s=new Float32Array(o).fill(-1),[r,i]=fo;for(let n=0;n<o;n++){let l=t.getX(n),h=t.getY(n),c=t.getZ(n);if(c<r-15||c>i+15||h<-8||h>8)continue;let u=e.shoreAt(c)[3];Math.abs(l-u)>150||(s[n]=e.shoreTime(c))}a.setAttribute("aShoreT",new Nt.BufferAttribute(s,1))}var Ti=Math.PI*2;function Sh({cx:a,cz:e,bounds:t,nTheta:o,nR:s,s0:r,density:i}){let[n,l,h,c]=t,u=8192,d=new Float64Array(u+1);for(let b=0;b<u;b++){let y=(b+.5)/u*Ti,S=h1(Math.cos(y),Math.sin(y));d[b+1]=d[b]+i(S)}let f=d[u];for(let b=0;b<=u;b++)d[b]/=f;let p=new Float64Array(o),m=0;for(let b=0;b<o;b++){let y=b/o;for(;m<u-1&&d[m+1]<y;)m++;let S=(y-d[m])/Math.max(1e-12,d[m+1]-d[m]);p[b]=(m+S)/u*Ti}let v=new Float64Array(o),x=new Float64Array(o),g=new Float64Array(o),w=new Float64Array(o);for(let b=0;b<o;b++){let y=Math.cos(p[b]),S=Math.sin(p[b]);v[b]=y,x[b]=S;let R=1/0;y>1e-9?R=Math.min(R,(h-a)/y):y<-1e-9&&(R=Math.min(R,(n-a)/y)),S>1e-9?R=Math.min(R,(c-e)/S):S<-1e-9&&(R=Math.min(R,(l-e)/S)),g[b]=R;let A=Math.log(2*R/r)/s;for(let C=0;C<40;C++)A=Math.asinh(R*A/r)/s;w[b]=A}return{cx:a,cz:e,bounds:t,nTheta:o,nR:s,s0:r,phi:p,cos:v,sin:x,rmax:g,b:w,radius:(b,y)=>r/w[b]*Math.sinh(w[b]*y),cdf:d}}function h1(a,e){let t=Math.atan2(a,-e)*180/Math.PI;return t<0?t+360:t}function Th(a,e,t,o,s,r){let{cx:i,cz:n,nTheta:l,nR:h,s0:c,b:u,cdf:d}=a,f=h+1,p=d.length-1,[m,v,x,g]=t,w=(x-m)/o,E=(g-v)/s,b=p/Ti,y=1/c;for(let S=0;S<s;S++){let R=v+(S+.5)*E-n,A=R*R;for(let C=0;C<o;C++){let H=m+(C+.5)*w-i,D=Math.sqrt(H*H+A),G=Math.atan2(R,H);G<0&&(G+=Ti);let K=G*b,Z=K>=p?p-1:K|0,ee=(d[Z]+(d[Z+1]-d[Z])*(K-Z))*l,V=ee|0,W=ee-V;V>=l&&(V-=l);let Y=V+1===l?0:V+1,q=u[V],ue=u[Y],I=Math.asinh(D*q*y)/q,L=Math.asinh(D*ue*y)/ue;I>h&&(I=h),L>h&&(L=h);let _=I|0;_>h-1&&(_=h-1);let M=L|0;M>h-1&&(M=h-1);let z=V*f+_,P=Y*f+M,k=e[z]+(e[z+1]-e[z])*(I-_),T=e[P]+(e[P+1]-e[P])*(L-M);r(S*o+C,k+(T-k)*W)}}}import*as Jd from"./vendor/three-0.187.0/three.module.js";import*as Ps from"./vendor/three-0.187.0/three.module.js";var Tt={R_GROUND:636e4,R_TOP:646e4,RAY_SCA:[5802e-9,13558e-9,331e-7],RAY_H:8e3,MIE_SCA:12e-6,MIE_EXT:13e-6,MIE_H:1200,MIE_G:.76,OZONE_ABS:[16e-7,175e-8,3e-7],OZONE_C:25e3,OZONE_W:15e3,FOG_EXT:2e-4,FOG_ANGSTROM:.4,FOG_ALBEDO:.97,FOG_H:90,FOG_W1:.35,FOG_ZI:800,FOG_DZ:150,FOG_G:.75,FOG_AUR_G:.95,FOG_AUR_W:.18,FOG_BACK_G:-.5,FOG_BACK_W:.1,MORNING_HAZE:.5,FOG_LAND:.4,HAZE_WIND:.035,SPRAY_WIND:.08,WIND_LOADING_RANGE:[.6,2.5],SPRAY_EXT:6e-4,SPRAY_H:28,SHAFT_GAIN:4,GROUND_ALBEDO:.08,SUN_ILLUMINANCE:dr,SUN_ANGULAR_RADIUS:.004654},Ea=[{name:"sun",cx:-8034,cz:4137,len:3500,wid:4e3,angle:146,base:830,top:1050,coverage:.82,density:1,scale:1.2,seed:4,roll:236,stretch:3,rolls:1,flat:.85,ragged:.5,boil:1,sway:60,swayPeriod:1200,phase:.75},{name:"nw",type:"cumulus",cx:-18018,cz:-12628,len:9e3,wid:4e3,angle:215,base:750,top:3800,coverage:.8,density:1,scale:1,seed:1,roll:0,stretch:1,rolls:0,flat:0,ragged:1,boil:1.5,sway:500,swayPeriod:2400,phase:0},{name:"w",type:"cumulus",cx:-29940,cz:2093,len:8e3,wid:4e3,angle:176,base:800,top:4500,coverage:.8,density:1,scale:1.1,seed:3,roll:0,stretch:1,rolls:0,flat:0,ragged:1,boil:1.5,sway:500,swayPeriod:2700,phase:0},{name:"congestus",type:"cumulus",cx:-24432,cz:-8893,len:2600,wid:2200,angle:200,base:800,top:5e3,coverage:.95,density:1,scale:1.1,seed:9,roll:0,stretch:1,rolls:1,flat:0,ragged:.15,boil:1.5,sway:200,swayPeriod:2600,phase:0},{name:"humilis",type:"cumulus",cx:-10876,cz:-5071,len:6e3,wid:2500,angle:205,base:650,top:1500,coverage:.55,density:1,scale:.45,seed:7,roll:0,stretch:1,rolls:0,flat:0,ragged:1,boil:1.5,sway:300,swayPeriod:2e3,phase:0},{name:"sw",type:"cumulus",cx:-20944,cz:26792,len:7e3,wid:4e3,angle:128,base:800,top:4e3,coverage:.8,density:1,scale:1,seed:5,roll:0,stretch:1,rolls:0,flat:0,ragged:1,boil:1.5,sway:500,swayPeriod:3e3,phase:0},{name:"south",cx:-2500,cz:9500,len:6500,wid:2800,angle:120,base:380,top:700,coverage:.7,density:.7,scale:1.4,seed:2,roll:120,stretch:2,rolls:.2,flat:.8,ragged:1,boil:1,sway:400,swayPeriod:2e3},{name:"offshore towers",type:"cumulus",cluster:!0,cx:-27300,cz:27800,len:9800,wid:4600,angle:315,base:540,top:8250,coverage:.99,density:.86,scale:1.75,seed:12,roll:0,stretch:1,rolls:0,flat:0,ragged:.55,boil:.85,sway:320,swayPeriod:3400,phase:0},{name:"north stratus",approach:4800,cx:-8300,cz:-17900,len:20500,wid:10800,angle:65,base:235,top:1010,coverage:.94,density:.77,scale:1.65,seed:17,roll:65,stretch:3.4,rolls:.08,puff:.1,flat:.92,ragged:.46,boil:.55,sway:550,swayPeriod:3100,phase:.26},{name:"northern storms",type:"cumulus",storm:!0,cx:-17500,cz:-42100,angle:67,len:42500,wid:11500,base:1e3,top:14600,coverage:1,density:.72,scale:2,seed:23,roll:67,stretch:1,rolls:0,flat:0,ragged:.25,boil:.6,sway:270,swayPeriod:3600}],Ai={offset:46,ragged:30,width:15,side:1,boil:3,wander:1},Wo={el0:6,el1:16,cover:.85,shaftGain:0,haze:.68},$e={EXT:.045,ALBEDO:.985,WIND:{kmh:2.5,toward:65},U10_DEFAULT:3,CI_COUPLING:.15,EVOLVE_WIND:.25,EVOLVE_WIND_RANGE:[.8,1.8],EVOLVE:15e-5,EVOLVE_DETAIL:3.2,BREATH_AMP:.08,BREATH_PERIOD:600,THIN:2.5,RAG_VAR:.5,BOIL:4e-5,CI_BASE:8700,CI_TOP:9400,CI_EXT:6e-4,CI_WIND:{kmh:3,toward:80},CI_SWAY:2500,CI_SWAY_PERIOD:3600},ts=[{az:160,dist:3e3,len:6e4,wid:6e3,angle:250,density:.45,hook:.15,bend:700,seg:14e3,veil:0,bars:0,look:1},{az:228,dist:25e3,len:11e3,wid:4500,angle:75,density:1,hook:.9,bend:1500,seg:9e3,veil:0,bars:0,look:1},{az:186,dist:3e4,len:1e4,wid:5e3,angle:62,density:.8,hook:.5,bend:1500,seg:9e3,veil:0,bars:0,look:1},{az:335,dist:27e3,len:14e3,wid:4e3,angle:48,density:.85,hook:.35,bend:1500,seg:9e3,veil:0,bars:0,look:1},{az:236,dist:55e3,len:22e3,wid:2e4,angle:236,density:.22,hook:0,bend:0,seg:3e4,veil:.85,bars:0,look:1},{az:72,dist:3e4,len:12e3,wid:4500,angle:30,density:.75,hook:.6,bend:1500,seg:9e3,veil:0,bars:0,look:1},{az:237,dist:67e3,len:17e3,wid:2e4,angle:236,density:1,hook:0,bend:0,seg:2e4,veil:0,bars:1,look:.4}];function Mi(a){let e=a.toward*Math.PI/180,t=a.kmh/3.6;return[t*Math.sin(e),-t*Math.cos(e)]}var qe=a=>{let e=Number(a).toPrecision(8);return e.includes(".")||e.includes("e")?e:e+".0"},Ri=a=>`vec3(${qe(a[0])}, ${qe(a[1])}, ${qe(a[2])})`;function Rh(){let a=Tt,e=Math.sqrt((a.R_TOP-a.R_GROUND)*(a.R_TOP+a.R_GROUND));return`
#define PI 3.14159265358979
#define R_GROUND ${qe(a.R_GROUND)}
#define R_TOP ${qe(a.R_TOP)}
#define H_TOP_RHO ${qe(e)}
#define RAY_SCA ${Ri(a.RAY_SCA)}
#define RAY_H ${qe(a.RAY_H)}
#define MIE_SCA ${qe(a.MIE_SCA)}
#define MIE_EXT ${qe(a.MIE_EXT)}
#define MIE_H ${qe(a.MIE_H)}
#define MIE_G ${qe(a.MIE_G)}
#define OZONE_ABS ${Ri(a.OZONE_ABS)}
#define OZONE_C ${qe(a.OZONE_C)}
#define OZONE_W ${qe(a.OZONE_W)}
#define FOG_EXT ${Ri(Tl())}
#define FOG_SCA ${Ri(Tl().map(t=>t*a.FOG_ALBEDO))}
#define FOG_H ${qe(a.FOG_H)}
#define FOG_W1 ${qe(a.FOG_W1)}
#define FOG_ZI ${qe(a.FOG_ZI)}
#define FOG_DZ ${qe(a.FOG_DZ)}
#define FOG_G ${qe(a.FOG_G)}
#define FOG_AUR_G ${qe(a.FOG_AUR_G)}
#define FOG_AUR_W ${qe(a.FOG_AUR_W)}
#define FOG_BACK_G ${qe(a.FOG_BACK_G)}
#define FOG_BACK_W ${qe(a.FOG_BACK_W)}
#define FOG_LAND ${qe(a.FOG_LAND)}
#define SPRAY_EXT ${qe(a.SPRAY_EXT)}
#define SPRAY_H ${qe(a.SPRAY_H)}
#define GROUND_ALBEDO ${qe(a.GROUND_ALBEDO)}
#define SUN_E ${qe(a.SUN_ILLUMINANCE)}
#define SUN_RADIUS ${qe(a.SUN_ANGULAR_RADIUS)}
#define CLOUD_EXT ${qe($e.EXT)}
#define CLOUD_ALBEDO ${qe($e.ALBEDO)}
#define CI_BASE ${qe($e.CI_BASE)}
#define CI_TOP ${qe($e.CI_TOP)}
#define CI_EXT ${qe($e.CI_EXT)}
#define CLOUD_EVOLVE_DETAIL ${qe($e.EVOLVE_DETAIL)}
#define SUN_EDGE_WANDER ${qe(Ai.wander)}
#define CLOUD_OUTLINE_SLIDE ${qe($e.BOIL/$e.EVOLVE)}
#define CLOUD_BREATH_AMP ${qe($e.BREATH_AMP)}
#define CLOUD_THIN ${qe($e.THIN)}
#define CLOUD_RAG_VAR ${qe($e.RAG_VAR)}
#define NUM_BANKS ${Ea.length}
#define NUM_CIRRUS ${ts.length}
`}function Tl(){return[680,550,440].map(a=>Tt.FOG_EXT*(550/a)**Tt.FOG_ANGSTROM)}function d1(a){let e=Tt;return e.FOG_W1*Math.exp(-a/e.FOG_H)+(1-e.FOG_W1)/(1+Math.exp(Math.min((a-e.FOG_ZI)/e.FOG_DZ,60)))}function u1(a,e){let t=Tt,o=Math.exp(-a/t.RAY_H),s=Math.exp(-a/t.MIE_H),r=Math.max(0,1-Math.abs(a-t.OZONE_C)/t.OZONE_W),i=d1(a)*e,n=Tl();return[0,1,2].map(l=>t.RAY_SCA[l]*o+t.MIE_EXT*s+t.OZONE_ABS[l]*r+n[l]*i)}function Rl(a,e,t=1){let o=Tt,s=o.R_GROUND+a,r=(s*e)**2-a*(2*o.R_GROUND+a);if(e<0&&r>=0)return[0,0,0];let i=(o.R_TOP-s)*(o.R_TOP+s)+(s*e)**2,n=-s*e+Math.sqrt(Math.max(0,i)),l=2e3,h=[0,0,0];for(let c=0;c<l;c++){let u=c/l,d=(c+1)/l,f=n*u*u,p=n*d*d,m=.5*(f+p),v=Math.sqrt(m*m+2*s*e*m+s*s)-o.R_GROUND,x=u1(v,t);for(let g=0;g<3;g++)h[g]+=x[g]*(p-f)}return h.map(c=>Math.exp(-c))}var Ah=Ea.filter(a=>a.type!=="cumulus"),Ci=Math.min(...Ah.map(a=>a.base))-60,Al=Math.max(...Ah.map(a=>a.top))+60,Ml=`
#define DOME_LOW 0.6
#define STORM_BANK ${Ea.findIndex(a=>a.storm)}
uniform float uStorm;
#define CU_WARP 300.0
#define ST_WARP 350.0
#define SE_WARP 60.0
#define LOW_MIN ${Ci.toFixed(1)}
#define LOW_MAX ${Al.toFixed(1)}
uniform sampler3D uShapeTex;
uniform sampler3D uDetailTex;
uniform sampler2D uFlatTex;
uniform vec4 uBankA[NUM_BANKS];   // centre x, z (drifting), half length, half width
uniform vec4 uBankB[NUM_BANKS];   // long axis (x, z), base, top
uniform vec4 uBankC[NUM_BANKS];   // coverage, density, noise scale, seed
uniform vec4 uBankD[NUM_BANKS];   // roll axis (x, z), noise stretch along it, roll strength
uniform float uBankFlat[NUM_BANKS]; // 0 cumuliform .. 1 stratiform
uniform float uBankRagged[NUM_BANKS]; // outline noise amplitude (1 = default)
uniform float uBankCumulus[NUM_BANKS]; // 1 for a cumulus field, 0 for a stratiform bank
uniform float uBankPuff[NUM_BANKS];   // 0..1, high-sun rounding of a stratiform bank (HIGH_SUN)
uniform vec4 uBankE[NUM_BANKS];   // cell drift offset (x, z) in m, evolution phase, street phase (cycles)
uniform float uCloudBreath;       // breathing phase (radians)
// The sun edge of bank 0: a ragged boundary beside the beach's sun line,
// fixed relative to the sun so the framing holds while the cloud evolves.
uniform vec4 uSunEdgeA;           // observer x, z; unit axis across the sun line (x, z), toward the bank
uniform vec4 uSunEdgeB;           // edge offset (m), ragged amplitude (m), boil phase, thinning half-width (m)
uniform vec3 uWindOffset;         // low-level wind displacement (m)
uniform vec2 uCirrusOffset;       // cirrus wind displacement (m)
uniform vec4 uCiA[NUM_CIRRUS];    // centre x, z (drifting), half length, half width
uniform vec4 uCiB[NUM_CIRRUS];    // fibre axis (x, z), density, hook
uniform vec4 uCiC[NUM_CIRRUS];    // fibre bend (m), strand segment length (m), veil, bars (0..1)
uniform float uCiLook[NUM_CIRRUS]; // ARTISTIC: density seen by eye relative to the shadow map

// --- Low banks ---------------------------------------------------------------

// The flat-noise channels are fBm with median 0.5 and spread ~0.085; nrm()
// stretches them to zero mean and spread ~0.25 (range about -0.6..0.6).
float nrm(float x) { return (x - 0.5) * 3.0; }

// Horizontal footprint of bank i in [0,1], with a ragged two-scale outline
// that moves with the bank. Also returns the outline noises (large edgeN,
// small smallN), which double as low-frequency masks for the profile, the
// breathing and the density and erosion variation.
// grow: widen the outline by this fraction of the half sizes (the probe's
// allowance for a warp it skips).
float bankFootprint(int i, vec2 xz, float grow, out float edgeN, out float smallN) {
  vec4 A = uBankA[i], B = uBankB[i];
  vec2 d = xz - A.xy;
  vec2 q = vec2(dot(d, B.xy), dot(d, vec2(-B.y, B.x))) / A.zw;
  float r = length(q);
  if (r > 1.9) { edgeN = 0.0; smallN = 0.0; return 0.0; }
  vec2 so = vec2(0.37, 0.71) * uBankC[i].w;
  // The large-scale outline is fixed; the small-scale raggedness boils.
  float n1 = nrm(textureLod(uFlatTex, d / 9000.0 + so, 0.0).r);
  float n2 = nrm(textureLod(uFlatTex, d / 2600.0 + so.yx + uBankE[i].z * CLOUD_OUTLINE_SLIDE * vec2(1.3, -0.9), 0.0).g);
  edgeN = n1;
  smallN = n2;
  float rr = r + (n1 * 0.4 + n2 * 0.18) * uBankRagged[i] - grow;
  return smoothstep(1.0, 0.6, rr);
}

// Breathing in [1 - CLOUD_BREATH_AMP, 1 + CLOUD_BREATH_AMP]: two slow
// sinusoids whose phase follows the fixed large-scale outline noise n
// (bankFootprint's edgeN), so kilometre-sized regions of a bank swell while
// others shrink. No texture fetch.
float cloudBreath(float n) {
  return 1.0 + CLOUD_BREATH_AMP * (0.6 * sin(uCloudBreath + 5.0 * n) + 0.4 * sin(1.7 * uCloudBreath + 7.0 * n + 1.3));
}

// Patchiness, from the outline noises: thin in [0,1] marks semi-transparent
// patches (density times exp(-CLOUD_THIN * thin * weight * (1 - d0)), d0 the
// density before erosion: a dense cloud is opaque until its density falls an
// order of magnitude, and only the rims and flanks of its outline are
// thinned), ero in [0,1] the local
// erosion character (0 crisp and billowy, 1 frayed and wispy; strength
// times 1 -+ CLOUD_RAG_VAR).
vec2 cloudPatchiness(float edgeN, float smallN) {
  return vec2(smoothstep(-0.1, 0.4, smallN), sat(0.5 + 1.5 * (0.8 * edgeN - 0.6 * smallN)));
}
float raggedScale(float ero) { return 1.0 + CLOUD_RAG_VAR * (2.0 * ero - 1.0); }

// A cumulus field: towers of different heights (a cell field sets each
// tower's top), an isotropic 3D billow shape with a flat base at the
// condensation level and rounded tops, eroded by inverted Worley noise at
// two scales (lobes on lobes) with a curl-like distortion that frays the
// edges. dil > 0: the dilated probe for empty-space skipping.
float cumulusDensity(int i, vec3 p, float h, float detail, float fp, float dil, vec2 patchy) {
  vec4 B = uBankB[i], C = uBankC[i], E = uBankE[i];
  vec2 wp = p.xz + E.xy;
  float scale = 3000.0 * C.z;
  // The tower field drifts slowly with height, so towers lean and bulge
  // instead of rising as straight extruded columns.
  float cellN = textureLod(uShapeTex, vec3(wp / (scale * 3.0), 0.37 + C.w * 0.13 + (h - B.z) / 9000.0), 0.0).g;
  // uBankD.w ('rolls', unused by cumulus) is the peak amount: the field's
  // footprint itself lifts the towers into one dominant dome at its centre.
  float tower = max(sat((cellN - 0.25) / 0.35), fp * uBankD[i].w);
  // Three adjacent updrafts. The growing horizontal offset with
  // altitude tilts the crowns and the cell field breaks up each dome.
  bool cluster = i == ${Ea.findIndex(a=>a.cluster)};
  if (cluster) {
    vec2 rel = p.xz - uBankA[i].xy;
    vec2 q = vec2(dot(rel, B.xy), dot(rel, vec2(-B.y, B.x))) / uBankA[i].zw;
    q += vec2(0.06, 0.17) * ((h - B.z) / (B.w - B.z));
    float core = length(q * vec2(2.3, 1.3));
    float south = length((q + vec2(0.47, 0.09)) * vec2(2.9, 1.65));
    float north = length((q - vec2(0.43, 0.14)) * vec2(3.1, 1.5));
    float lift = max(1.0 - core * core, max(0.72 - south * south, 0.84 - north * north));
    tower = sat(0.65 + 0.37 * lift + 0.26 * (cellN - 0.5));
  }
  // Each cloud has its own level base (+-70 m between clouds) with a lumpy,
  // ragged underside; heights are skewed so most clouds stay low and a few
  // grow into tall congestus.
  float cellB = textureLod(uShapeTex, vec3(wp / (scale * 3.0), 0.71 + C.w * 0.13), 0.0).b;
  float lump = textureLod(uFlatTex, wp / 700.0 + C.w * 0.3, 0.0).b - 0.5;
  float baseL = B.z + (cellB - 0.45) * 250.0 + lump * 150.0;
  float topL = baseL + (B.w - B.z) * (0.08 + 0.92 * tower * tower);
  float hf = (h - baseL) / (topL - baseL);
  if (hf <= -0.05 * dil || hf >= 1.05 + 0.15 * dil) return 0.0;
  // Soft, ragged base; tops fall off gently over the upper two thirds, with
  // no hard cut, so the billows set the crowns.
  float grad = dil > 0.0 ? 1.0 : smoothstep(0.0, 0.1, hf) * (1.0 - smoothstep(0.3, 1.05, hf));
  // Deep convective cores carry dense lobes higher before tapering.
  if (cluster && dil == 0.0) grad = smoothstep(0.0, 0.07, hf) * (1.0 - smoothstep(0.62, 1.02, hf));
  // Billows: sphere-like inverted Worley cells at two scales (~1.25 km domes
  // carrying ~500 m domes) dominate the silhouette, with a little
  // Perlin-Worley for irregularity. Isotropic, so lobes are round.
  vec3 q = vec3(wp.x, h - B.z, wp.y) + vec3(0.0, E.z * scale, 0.0);
  vec4 sBig = textureLod(uShapeTex, q / (5000.0 * C.z) + C.w * 0.31, 0.0);
  vec4 sSmall = textureLod(uShapeTex, q / (2000.0 * C.z) + C.w * 0.17 + 0.5, 0.0);
  float big = sat((sBig.g - 0.25) / 0.5);
  float small = sat((sSmall.g - 0.25) / 0.5);
  float pw = sat((sSmall.r - 0.5) / 0.3);
  float shape = (big * 0.5 + small * 0.35 + pw * 0.15) * grad;
  // Only the stronger cells hold cloud: separate clouds with sky between.
  // Towers taper with height, so their sides round into domes instead of
  // standing as straight walls.
  float cov = fp * C.x * smoothstep(0.55, 0.9, tower - (cluster ? 0.12 : 0.3) * sat(hf));
  // Thin patches have a softer edge ramp: translucent rims.
  float d = sat((shape - (1.0 - cov) + 0.06 * dil) / max(cov, 0.05) * 2.5 * (1.0 - 0.4 * patchy.x));
  if (d <= 0.0 || dil > 0.0) return d;
  float d0 = d;   // before erosion: the thinning follows the outline, not the erosion's pattern
  if (detail > 0.0) {
    vec2 curl = textureLod(uFlatTex, wp / 1700.0 + vec2(h / 1100.0, C.w * 0.21), 0.0).rg * 2.0 - 1.0;
    vec3 dp = vec3(wp.x + curl.x * 160.0, h, wp.y + curl.y * 160.0) / (1100.0 * C.z) + vec3(0.0, E.z * CLOUD_EVOLVE_DETAIL, 0.0);
    vec3 d1 = textureLod(uDetailTex, dp, 0.0).rgb;
    float w2 = textureLod(uDetailTex, dp * 2.9 + 0.31, 0.0).g;
    float billow = sat((d1.r * 0.625 + d1.g * 0.25 + d1.b * 0.125 - 0.2) / 0.55) * 0.88 + sat((w2 - 0.2) / 0.55) * 0.12;
    // Inverted Worley frays the thin edges into wisps; dense interiors are
    // left whole, so no cracks are carved into the lobes.
    float edge = 1.0 - smoothstep(0.25, 0.8, d);
    d = sat(remap(d, (1.0 - billow) * 0.45 * edge * detail * raggedScale(patchy.y), 1.0, 0.0, 1.0));
  }
  // Thin patches thin out the lower flanks' rims; the crowns and the dense
  // cores stay whole.
  return d * C.y * exp(-CLOUD_THIN * patchy.x * 0.8 * (1.0 - sat(hf)) * (1.0 - d0));
}

// A line of deep convective cells. Towers share a base and lean
// downwind into a broad ice shelf. Only the strongest cores overshoot.
vec2 stormCell(vec2 q, float z, vec2 origin, float width, float height, float spread) {
  // Each updraft starts as a shallow mound on the same condensation
  // level. The strongest cores deepen first. Only high tops fan out.
  float growth = mix(uStorm * uStorm, uStorm * (2.0 - uStorm), height);
  float top = mix(0.12 + 0.06 * height, height, growth);
  float h = z / top;
  if (h > 1.14) return vec2(0.0);
  float ice = smoothstep(0.54, 0.84, top) * spread;
  vec2 v = (q - origin) / vec2(width, 0.52);
  // Broad bases narrow into buoyant columns. Only mature cells
  // spread ice downwind, leaving the younger crowns rounded.
  vec2 tail = v - vec2(1.18, 0.0);
  tail /= vec2(1.85, 0.62);
  float fall = h - 0.945 + 0.055 * tail.x * tail.x;
  float veil = ice * (1.0 - smoothstep(0.04, 1.0, dot(tail, tail)))
                   * (1.0 - smoothstep(0.02, 0.17, abs(fall)));
  float outflow = smoothstep(0.65, 0.93, h) * ice;
  v.x -= 0.32 * outflow;
  v /= vec2(1.28 - 0.69 * h + outflow, 1.15 - 0.55 * h + 0.4 * outflow);
  float radius = dot(v, v);
  float core = (1.0 - smoothstep(0.12, 1.25, radius)) * (1.0 - smoothstep(0.83, 1.0, h + 0.075 * radius));
  return vec2(core, veil);
}

vec2 stormCoordinates(vec2 xz, float z) {
  vec4 A = uBankA[STORM_BANK], B = uBankB[STORM_BANK];
  vec2 d = xz - A.xy - vec2(4300.0, 900.0) * z * z;
  return vec2(dot(d, B.xy), dot(d, vec2(-B.y, B.x))) / A.zw;
}

float stormDensity(vec3 p, float h, float dil) {
  vec4 B = uBankB[STORM_BANK], E = uBankE[STORM_BANK];
  float z = (h - B.z) / (B.w - B.z);
  if (z <= 0.0 || z >= 1.14) return 0.0;
  vec2 q = stormCoordinates(p.xz, z);
  if (abs(q.x) > 1.0 || abs(q.y) > 1.0) return 0.0;
  vec3 w = vec3(p.x + E.x, h + E.z * 2500.0, p.z + E.y);
  vec4 n = textureLod(uShapeTex, w / 16500.0, 0.0);
  q += vec2(0.105, 0.30) * (n.gb - 0.5);
  vec2 layers = stormCell(q, z, vec2(-0.65, 0.05), 0.15, 0.58, 0.1);
  layers = max(layers, stormCell(q, z, vec2(-0.46, -0.10), 0.16, 0.82, 0.48));
  layers = max(layers, stormCell(q, z, vec2(-0.27, 0.17), 0.17, 0.66, 0.15));
  layers = max(layers, stormCell(q, z, vec2(-0.06, 0.04), 0.23, 0.99, 0.84));
  layers = max(layers, stormCell(q, z, vec2(0.16, -0.22), 0.17, 0.73, 0.16));
  layers = max(layers, stormCell(q, z, vec2(0.41, 0.13), 0.19, 0.89, 0.56));
  layers = max(layers, stormCell(q, z, vec2(0.68, 0.03), 0.16, 0.53, 0.0));
  // The coarse march must see the transparent fringe, too.
  if (dil > 0.0) return max(layers.x, layers.y);
  float body = layers.x;
  if (max(body, layers.y) <= 0.0) return 0.0;
  vec4 billow = textureLod(uShapeTex, w / 5400.0, 0.0);
  float shape = body + 0.67 * (n.g - 0.5) + 0.54 * (billow.g - 0.5);
  float water = uBankC[STORM_BANK].y * smoothstep(0.0, 0.07, z) * smoothstep(0.37, 1.0, shape) * smoothstep(0.0, 0.26, body);
  if (layers.y <= 0.0 || water > 0.025) return water;

  // Stretch ice along the upper wind. The crosswind tilt and curl
  // keep individual strands coherent through the depth of the anvil.
  vec2 air = p.xz + uCirrusOffset;
  float x = dot(air, vec2(0.985, -0.174));
  float y = h + 0.20 * dot(air, vec2(0.174, 0.985));
  y += 510.0 * nrm(textureLod(uFlatTex, vec2(x / 46000.0, y / 17000.0), 1.0).g);
  vec2 fibre = textureLod(uFlatTex, vec2(x / 43000.0, y / 3600.0), 2.0).rb;
  float strand = smoothstep(0.41, 0.65, fibre.x + 0.48 * (fibre.y - 0.5));
  float ridge = 1.0 - smoothstep(0.01, 0.13, abs(fibre.y - 0.5));
  return max(water, (CI_EXT / CLOUD_EXT) * layers.y * strand * (0.31 + 1.42 * ridge));
}

// Density of bank i at p (altitude h). detail = 0 skips the erosion fetch.
// detail < 0 returns a dilated probe for empty-space skipping: no vertical
// profile, a taller slab and a lowered threshold, so it covers every thin
// feature of the real field.
float bankDensity(int i, vec3 p, float h, float detail) {
  float dil = detail < 0.0 ? 1.0 : 0.0;
  if (i == STORM_BANK) return stormDensity(p, h, dil);
  vec4 B = uBankB[i], C = uBankC[i];
  float edgeN, smallN;
  // A cumulus field's outline wanders with height: its footprint is read at
  // a point pushed in or out from the field's centre by smooth 3D noise
  // (~CU_WARP m, kilometre scale), so the towers bulge and neck from base to
  // top on every side. A footprint read straight down extruded every wiggle
  // of the 2D outline into a vertical pipe up the whole tower. (One fetch:
  // a two-axis warp cost 1.5 ms a frame; a 2D lookup sliding with height is
  // cheaper still but shears the towers into slanted streaks.)
  // A stratiform bank, a few hundred metres deep, gets the same treatment
  // with the noise squeezed vertically (it must change within its depth) and
  // a smaller reach (ST_WARP); the sun bank's sun edge wanders with height
  // too (SE_WARP), its mean held, so the beach's sun is unchanged.
  vec2 xzF = p.xz;
  bool cu = uBankCumulus[i] > 0.5;
  float reach = cu ? CU_WARP : ST_WARP;
  // The coarse probe skips the warp and widens the outline by its reach.
  float grow = 0.0, warpN = 0.0;
#ifdef CLOUD_NO_WARP
  // The cloud shadow map (passes.glsl.js) reads the banks unwarped: a few
  // hundred metres of wander is invisible in a shadow cast 10 km away, the
  // 3D fetch at every one of its steps cost 8 ms a refresh, and so the
  // beach's sun (which the shadow map sets) is unchanged by the warp.
  if (false) {
#else
  if (dil > 0.0) grow = reach / min(uBankA[i].z, uBankA[i].w);
  else {
#endif
    vec2 rad = p.xz - uBankA[i].xy;
    // Stratiform banks are a few hundred metres deep: their noise is
    // squeezed vertically so it changes within that depth.
    vec3 wq = cu ? vec3(p.x, h, p.z) / 2400.0 : vec3(p.x / 2400.0, h / 300.0, p.z / 2400.0);
    warpN = (textureLod(uShapeTex, wq + uBankC[i].w * 0.19, 0.0).r - 0.65) / 0.15;
    xzF += rad * (warpN * reach / max(length(rad), 1.0));
  }
  float fp = bankFootprint(i, xzF, grow, edgeN, smallN);
  if (fp <= 0.0) return 0.0;
  float breath = cloudBreath(edgeN);
  vec2 patchy = cloudPatchiness(edgeN, smallN);
  if (uBankCumulus[i] > 0.5) return cumulusDensity(i, p, h, detail, fp * breath, dil, patchy);
  float fl = uBankFlat[i];
  // High sun (pf > 0): a flat bank's outline, the same at every height,
  // would show its sides as vertical walls; it rounds into billows instead.
  float pf = uBankPuff[i];
  // Noise frame stretched along the roll axis; cloud streets (rolls about
  // 1 km apart) with clear lanes between them. Cells flow along the streets
  // (E.xy) and evolve (E.z); the lanes are laid out in the fixed frame so the
  // clear gaps, and the shafts, stay put. For stratiform banks the noise is
  // nearly two-dimensional (no rounded lumps) and the lanes are narrow slits
  // between broad sheets. Under a high sun the noise varies more with height
  // (measured from the base, so the outline at the base holds still as the
  // sun climbs) and the outline wanders from base to top.
  vec4 D = uBankD[i], E = uBankE[i];
  float scale = 4200.0 * C.z;
  vec2 wp = p.xz + E.xy;
  vec2 sp = vec2(dot(wp, D.xy) / D.z, dot(wp, vec2(-D.y, D.x)));
  vec2 sp0 = vec2(dot(p.xz, D.xy) / D.z, dot(p.xz, vec2(-D.y, D.x)));
  vec3 np = vec3(sp.x, h * mix(3.2, 1.3, fl) + (h - B.z) * 4.0 * pf, sp.y) / scale + C.w * 0.31 + vec3(0.0, E.z, 0.0);
  vec4 s = textureLod(uShapeTex, np, 0.0);
  // Perlin-Worley (0.49..0.80) and Worley fBm (0.2..0.75), both normalised
  // to about 0..1 so that coverage is close to the filled fraction.
  float pw = sat((s.r - 0.5) / 0.3);
  float cells = sat((s.g * 0.625 + s.b * 0.25 + s.a * 0.125 - 0.2) / 0.55);
  float lane = nrm(textureLod(uFlatTex, sp0 / (9000.0 * C.z) + C.w * 0.17, 0.0).g);
  float rolls = 0.5 + 0.5 * cos(6.2831853 * (sp0.y / (1000.0 * C.z) + lane * 0.8 + E.w));
  float streets = mix(rolls, smoothstep(0.15, 0.6, rolls), fl);
  // Vertical profile: a base that wanders a little and, for stratus, sags
  // under each street and undulates with the cells (a rolled underside); a
  // lumpy top for stratocumulus, a flat one for stratus.
  float base = B.z + edgeN * 90.0 - fl * (45.0 * streets + 60.0 * (pw - 0.5));
  float top = B.w + edgeN * mix(220.0, 60.0, fl);
  float hf = (h - base) / (top - base);
  if (hf <= -0.1 * dil || hf >= 1.0 + 0.1 * dil) return 0.0;
  // The sun bank's edge (bank 0): its distance ue (m) inside the edge.
  float ue = 1e5;
  if (i == 0) {
    // Ragged, boiling edge a set distance beside the sun line. The low sun
    // crosses it on a 5 km slant, averaging the raggedness: the beach sees a
    // steady fraction of the sun while the edge's shape keeps changing.
    vec2 rel = p.xz - uSunEdgeA.xy;
    float u = dot(rel, uSunEdgeA.zw);
    float along = dot(rel, vec2(uSunEdgeA.w, -uSunEdgeA.z));   // toward the sun
    vec2 eq = vec2(along / 1800.0, u / 700.0) + uSunEdgeB.z * vec2(0.7, 1.1);
    float rag = nrm(textureLod(uFlatTex, eq, 0.0).r) + 0.5 * nrm(textureLod(uFlatTex, eq * 2.7 + 0.3, 0.0).b);
    // A straight edge along the sun's azimuth casts its shadow as the same
    // vertical plane: from the beach you look along it, from the air it is
    // a ruler-straight wall over the sea to the horizon. So the edge wanders,
    // the more the further out to sea this point's shadow lands (its ground
    // point down the key light's rays): kilometre-scale noise (it must vary
    // within the few kilometres where the bank meets the sun line, or it only
    // tilts the line), amplitude SUN_EDGE_WANDER of that distance. Zero for
    // the parts of the bank whose shadow lands at the beach or inland: the
    // observer's own sun ray (whose every point shadows the observer), and
    // the bank nearer than it, which the beach sees just above and right of
    // the sun. Those still cast the straight stretch of wall nearest the beach.
    vec2 land = p.xz - uSunDir.xz * (p.y / max(uSunDir.y, 0.05)) - uSunEdgeA.xy;
    float seaward = max(dot(land, vec2(uSunEdgeA.w, -uSunEdgeA.z)), 0.0);
    float wander = nrm(textureLod(uFlatTex, vec2(along / 1100.0, u / 900.0) + 0.61 + uSunEdgeB.z * 0.3, 0.0).g)
                 + 0.5 * nrm(textureLod(uFlatTex, vec2(along / 420.0, u / 380.0) + 0.17, 0.0).r);
    ue = u - uSunEdgeB.x + rag * uSunEdgeB.y + wander * SUN_EDGE_WANDER * seaward + (dil > 0.0 && grow > 0.0 ? SE_WARP : warpN * SE_WARP);
  }
  // A stratiform bank thins toward its outline and the sun edge, as real
  // ones do: the base stays at the condensation level and the top comes
  // down, to TAPER_MIN of the depth at the very edge. Without it the nearly
  // two-dimensional outline stood as vertical walls, and next to the sun,
  // seen almost end-on with its flat base and top, the bank read as a dark
  // box. The density rises as the depth shrinks, so the optical depth along
  // the low sun's slanted path through it (and the beach's sun) holds.
  float side = smoothstep(0.0, 0.8, fp) * smoothstep(-20.0, 600.0, ue);
  float tf = mix(0.25, 1.0, side * side * (3.0 - 2.0 * side));
  float hfT = hf / tf;
  // High sun: a domed profile instead, applied before the coverage
  // threshold, so only the denser cells reach the full thickness and the
  // sides slope into a flat base.
  // Even under a low sun the cells are partly domed (DOME_LOW): the profile
  // is applied before the coverage threshold, so a cell's thinner parts stop
  // short of the full depth and its sides slope, instead of the flat-topped
  // slab with vertical walls that the nearly 2D noise cut on its own.
  float prof = dil > 0.0 ? 1.0 : mix(smoothstep(0.0, 0.06, hfT) * smoothstep(1.0, mix(0.4, 0.62, fl), hfT),
                                     smoothstep(0.0, 0.12, hfT) * smoothstep(1.0, 0.25, hfT), max(pf, DOME_LOW));
  // Stratiform banks lean on the smooth Perlin-Worley; cumuliform ones (and
  // a stratiform bank under a high sun) on the billowy Worley cells. Clamped
  // to 1 so that zero coverage always means no cloud.
  // Under a high sun the noise varies with height, and the patchiness (thin
  // rims, the erosion's variation) bares that as stacked plates: it fades to
  // a quarter as the bank puffs up.
  patchy = mix(vec2(0.0, 0.5), patchy, 1.0 - 0.75 * pf);
  float shape = min(mix(pw * 0.55 + cells * 0.45, pw * 0.85 + cells * 0.15, fl * (1.0 - 0.6 * pf)) * mix(1.0, 0.25 + 0.95 * streets, D.w), 1.0) * prof;
  float edgeThin = 1.0;
  if (i == 0) {
    fp *= smoothstep(-uSunEdgeB.w, uSunEdgeB.w, ue);
    // The first few hundred metres inside the edge are thin and translucent:
    // the bank thins toward the sun and glows there (the silver lining).
    edgeThin = mix(0.12, 1.0, smoothstep(0.0, 450.0, ue));
    // The breathing and the patchiness stay out of the strip that sets the
    // beach's sun.
    float hold = smoothstep(300.0, 1200.0, ue);
    breath = mix(1.0, breath, hold);
    patchy = vec2(patchy.x * hold, mix(0.5, patchy.y, hold));
  }
  float cov = fp * C.x * breath;
  // Edge ramp: stratiform banks thin out gradually, so their outline is a
  // thin, sunlit rim (the silver lining) rather than a hard wall; softer
  // still in the thin patches.
  float d = sat((shape - (1.0 - cov) + 0.04 * dil) / max(cov, 0.05) * mix(2.5, 1.2, fl) * (1.0 - 0.3 * patchy.x));
  if (d <= 0.0 || dil > 0.0) return d;
  float d0 = d;   // before erosion: the thinning follows the outline, not the erosion's pattern
  if (detail > 0.0) {
    vec3 dp = vec3(p.x + E.x * 1.6, h * 1.5, p.z + E.y * 1.6) / (650.0 * C.z) + vec3(0.0, E.z * CLOUD_EVOLVE_DETAIL, 0.0);
    vec3 dn = textureLod(uDetailTex, dp, 0.0).rgb;
    float dfbm = sat((dn.r * 0.625 + dn.g * 0.25 + dn.b * 0.125 - 0.2) / 0.55);
    // Wispy, fractus-like erosion at the base; billowy at the top (and,
    // under a high sun, billowy and deeper all over). The patchiness moves
    // the wispy band up or down and varies the strength, so some edges stay
    // crisp and others fray.
    float dmod = mix(1.0 - dfbm, dfbm, sat(hf * 3.0 + pf - 1.2 * (patchy.y - 0.5)));
    d = sat(remap(d, dmod * (0.5 + 0.2 * pf) * detail * raggedScale(patchy.y), 1.0, 0.0, 1.0));
  }
  // Semi-transparent patches: the rims and thin flanks of the outline (low
  // d0, before erosion) thin out, most in the lower part of the bank; the
  // cores stay whole. Keyed to d0, not d: thinning the erosion's own low
  // spots bared its ~150 m layering as stacked plates under a high sun.
  return d * C.y * edgeThin / tf * exp(-CLOUD_THIN * patchy.x * mix(1.0, 0.75, hf) * (1.0 - d0));
}

// Ray interval [t0, t1] through the bounding cylinder of bank i (flat xz).
vec2 bankInterval(int i, vec3 ro, vec3 rd) {
  vec4 A = uBankA[i], B = uBankB[i];
  vec2 d = ro.xz - A.xy;
  vec2 axis = B.xy, perp = vec2(-B.y, B.x);
  vec2 scale = A.zw * 1.9;
  vec2 o = vec2(dot(d, axis), dot(d, perp)) / scale;
  vec2 v = vec2(dot(rd.xz, axis), dot(rd.xz, perp)) / scale;
  float a = dot(v, v), b = dot(o, v), c = dot(o, o) - 1.0;
  float disc = b * b - a * c;
  if (disc < 0.0 || a < 1e-12) return vec2(1.0, -1.0);
  float s = sqrt(disc);
  return vec2((-b - s) / a, (-b + s) / a);
}

// Interval of the ray inside the altitude shell [h0, h1] (first crossing),
// starting from a camera at altitude hc with zenith cosine mu.
vec2 shellInterval(float hc, float mu, float h0, float h1) {
  if (hc < h0) {
    if (hitsGround(hc, mu)) return vec2(1.0, -1.0);
    return vec2(distToShell(hc, mu, h0, true), distToShell(hc, mu, h1, true));
  } else if (hc <= h1) {
    float tIn = 0.0;
    float tOut = distToShell(hc, mu, h1, true);
    float tDown = distToShell(hc, mu, h0, false);
    if (tDown > 0.0) tOut = min(tOut, tDown);
    return vec2(tIn, tOut);
  } else {
    if (mu >= 0.0) return vec2(1.0, -1.0);
    float tIn = distToShell(hc, mu, h1, false);
    if (tIn < 0.0) return vec2(1.0, -1.0);
    float tOut = distToShell(hc, mu, h0, false);
    if (tOut < 0.0) tOut = distToShell(hc, mu, h1, true);
    return vec2(tIn, tOut);
  }
}

// --- Cirrus --------------------------------------------------------------------

// Fibrous cirrus (fibratus with uncinus hooks) in [0,1] at horizontal xz:
// the densest of the placed patches. foot: pixel footprint in metres, for
// the texture LOD of the fibre detail.
float cirrusLod(float foot, float scale) { return max(0.0, log2(foot * 512.0 / scale)); }
float cirrusPatch(int i, vec2 xz, float foot, bool seen) {
  vec4 A = uCiA[i], B = uCiB[i], C = uCiC[i];
  vec2 d = xz - A.xy;
  vec2 ax = B.xy, pe = vec2(-ax.y, ax.x);
  vec2 q = vec2(dot(d, ax), dot(d, pe));
  vec2 qn = q / A.zw;
  if (dot(qn, qn) > 4.0) return 0.0;
  vec2 so = vec2(float(i) * 0.137, float(i) * 0.291);
  vec2 w = xz + uCirrusOffset;
  // Ragged outline; the patch is denser at its upwind end.
  float edge = nrm(textureLod(uFlatTex, d / 16000.0 + so, 0.0).r) * 0.45
             + nrm(textureLod(uFlatTex, d / 5000.0 + so.yx, 0.0).b) * 0.2;
  float fp = smoothstep(1.0, 0.45, length(qn) + edge) * (0.75 + 0.25 * sat(0.5 - 0.5 * qn.x));
  if (fp <= 0.0) return 0.0;
  // Feather the far end of the high veil. Its long axis is seen
  // almost end-on at sunset, compressing its boundary to a thin line.
  if (seen && C.z > 0.0) fp *= 1.0 - C.z * smoothstep(0.0, 0.92, abs(qn.x));
  fp *= cloudBreath(edge + float(i) * 0.37);
  // Fibre coordinates in the wind frame (X along, Y across). A slow, gentle
  // warp bends the fibres (slope under ~0.2 for a 1500 m bend).
  vec2 wq = vec2(dot(w, ax), dot(w, pe));
  float warp = nrm(textureLod(uFlatTex, w / 40000.0 + so + vec2(0.4, 0.1), 0.0).g);
  float X = wq.x, Y = wq.y + warp * C.x;
  // Uncinus commas: along each lane a sawtooth s runs from a faint tail
  // (s = 0) to a dense head (s ~ 0.85) and cuts off; the tail curls away
  // across the fibres. The lane phase changes slowly across the fibres so
  // the curl never folds them; the jump at the wrap falls where the
  // intensity is zero.
  float lane = nrm(textureLod(uFlatTex, vec2(0.21, Y / 12000.0) + so, 0.0).r);
  float s = fract(X / 5200.0 + lane * 0.5);
  Y += B.w * 700.0 * (1.0 - s) * (1.0 - s);
  float head = smoothstep(0.0, 0.8, s) * (1.0 - smoothstep(0.88, 1.0, s));
  float I = mix(1.0, head * 1.35, B.w);
  // Strands: one-dimensional noise across the fibres (a line through the
  // noise texture), ridged into thin filaments at two widths...
  float a = nrm(textureLod(uFlatTex, vec2(0.13, Y / 2200.0) + so, cirrusLod(foot, 2200.0)).r);
  float b = nrm(textureLod(uFlatTex, vec2(0.71, Y / 650.0) + so, cirrusLod(foot, 650.0)).g);
  float c = nrm(textureLod(uFlatTex, vec2(0.29, Y / 210.0) + so, cirrusLod(foot, 210.0)).b);
  float fil = 0.6 * pow(sat(1.0 - abs(b) * 1.8), 2.0) + 0.4 * pow(sat(1.0 - abs(c) * 1.6), 2.0);
  // ...broken into kilometre-long segments along them.
  float seg = sat(0.5 + nrm(textureLod(uFlatTex, vec2(X / C.y, Y / 1800.0) + so.yx, cirrusLod(foot, 1800.0)).r) * 1.4);
  float fib = sat(0.45 + a * 1.2) * (0.2 + 0.8 * fil) * seg;
  // Cirrostratus: the strands melt into a smooth, faintly banded sheet.
  fib = mix(fib, 0.45 + 0.25 * a, C.z);
  // Bars: dense bars and clear gaps of irregular width (0.3-1.5 km) from a
  // coarser line through the noise.
  if (C.w > 0.0) {
    float bn = nrm(textureLod(uFlatTex, vec2(0.53, Y / 7000.0) + so, cirrusLod(foot, 7000.0)).g)
             + 0.5 * nrm(textureLod(uFlatTex, vec2(0.17, Y / 2600.0) + so, cirrusLod(foot, 2600.0)).r);
    // As seen (not in the shadow map, whose bars cast the rays overhead),
    // the bars soften and thin out toward the patch's ends: seen nearly
    // end-on along the sun line, an abrupt end is foreshortened into a few
    // pixels and the bars read as boxy slats above the set sun; tapered, they
    // fade like shafts.
    float endT = seen ? smoothstep(0.1, 0.85, abs(qn.x)) : 0.0;
    float barW = 0.4 + 0.9 * endT;
    fib = mix(fib, smoothstep(-barW, barW, bn - 0.35 * endT) * (0.75 + 0.25 * fil) * (1.0 - endT), C.w);
    // Keep a clear lane along the beach's own sun line: the beach and the
    // column over it stand in a lit beam (the bank's edge sets the beach's
    // sun, not these distant bars).
    fib *= mix(1.0, smoothstep(120.0, 380.0, abs(dot(xz - uSunEdgeA.xy, uSunEdgeA.zw))), C.w);
  }
  return sat(fib * I * 1.8 - 0.08) * fp * B.z;
}
// seen: true for what the eye sees (scaled by the artistic look factor),
// false for the shadow map.
float cirrusDensity(vec2 xz, float foot, bool seen) {
  float d = 0.0;
  for (int i = 0; i < NUM_CIRRUS; i++) d = max(d, cirrusPatch(i, xz, foot, seen) * (seen ? uCiLook[i] : 1.0));
  return d;
}

// --- Phase ---------------------------------------------------------------------

// Water droplets: a sharp forward (diffraction) lobe, a broad forward lobe
// and a weak back lobe. k < 1 flattens it for higher scattering orders.
float phaseCloud(float c, float k) {
  return 0.42 * phaseHG(c, 0.9 * k) + 0.43 * phaseHG(c, 0.55 * k) + 0.15 * phaseHG(c, -0.3 * k);
}
// Ice crystals: strong forward peak plus a broad lobe.
float phaseCirrus(float c) {
  return 0.55 * phaseHG(c, 0.86) + 0.45 * phaseHG(c, 0.3);
}
`;var Sa=`
#ifndef BEACH_CLOUD_SHADOW
#define BEACH_CLOUD_SHADOW
uniform sampler2D uCloudShadowMap;
uniform mat4 uCloudShadowMatrix;
float cloudShadow(vec3 worldPos) {
  vec4 c = uCloudShadowMatrix * vec4(worldPos, 1.0);
  vec4 od = texture(uCloudShadowMap, c.xy);
  float h = worldPos.y + dot(worldPos.xz, worldPos.xz) * ${(.5/Tt.R_GROUND).toExponential(6)};
  float f = (h - ${Ci.toFixed(1)}) * ${(3/(Al-Ci)).toExponential(6)};
  float o;
  if (f <= 0.0) o = od.r;
  else if (f < 1.0) o = mix(od.r, od.g, f);
  else if (f < 2.0) o = mix(od.g, od.b, f - 1.0);
  else if (f < 3.0) o = mix(od.b, od.a, f - 2.0);
  else o = od.a * clamp((${$e.CI_TOP.toFixed(1)} - h) / ${($e.CI_TOP-$e.CI_BASE).toFixed(1)}, 0.0, 1.0);
  vec2 e = smoothstep(vec2(0.0), vec2(0.05), c.xy) * smoothstep(vec2(1.0), vec2(0.95), c.xy);
  return exp(-o * e.x * e.y);
}
#endif
`;var Ta=`
#ifndef BEACH_TERRAIN_SHADOW
#define BEACH_TERRAIN_SHADOW
uniform sampler2D uHeightMap;
uniform vec4 uHeightBounds;

float terrainHeightAt(vec2 xz) {
  vec2 uv = (xz - uHeightBounds.xy) / (uHeightBounds.zw - uHeightBounds.xy);
  return texture(uHeightMap, uv).r;
}

float terrainShadow(vec3 p, vec3 n, vec3 L) {
  if (L.y < -0.03) return 0.0;
  vec2 size = uHeightBounds.zw - uHeightBounds.xy;
  vec2 tsz = vec2(textureSize(uHeightMap, 0));
  float texel = max(size.x / tsz.x, size.y / tsz.y);
  // Start above the surface by a fraction of a texel: the bilinear heightmap
  // sits a little above the true surface on convex ground.
  vec3 o = p + n * (0.3 + 0.15 * texel);
  float t = 0.6 * texel;
  float vis = 1.0;
  const float SUN_DIAM = 0.0093;
  for (int i = 0; i < 72; i++) {
    vec3 q = o + L * t;
    vec2 uv = (q.xz - uHeightBounds.xy) / size;
    if (uv.x < 0.0 || uv.y < 0.0 || uv.x > 1.0 || uv.y > 1.0 || q.y > 1100.0) break;
    float h = texture(uHeightMap, uv).r;
    // Height of the ray above the ground, over the sun's half-width at t.
    float d = q.y - h + 0.04 * texel;
    vis = min(vis, clamp(0.5 + d / (SUN_DIAM * t + 0.25 * texel), 0.0, 1.0));
    if (vis <= 0.001) break;
    t += max(0.5 * texel, 0.11 * t);
  }
  return vis * vis * (3.0 - 2.0 * vis);
}

// Fraction of the sky dome (cosine weighted) not hidden by surrounding ground,
// from horizon angles in 8 directions at 3 radii.
float terrainSkyVisibility(vec3 p) {
  float occ = 0.0;
  for (int k = 0; k < 8; k++) {
    float a = float(k) * 0.785398 + 0.3;
    vec2 dir = vec2(cos(a), sin(a));
    float hmax = 0.0;
    float r = 12.0;
    for (int s = 0; s < 4; s++) {
      float dh = terrainHeightAt(p.xz + dir * r) - p.y;
      hmax = max(hmax, dh / r);
      r *= 3.2;
    }
    // sin^2 of the horizon elevation angle.
    occ += hmax * hmax / (1.0 + hmax * hmax);
  }
  return 1.0 - occ / 8.0;
}
#endif
`;import*as ki from"./vendor/three-0.187.0/three.module.js";var Ch={uPCSSParams:{value:new ki.Vector4(1,1,0,0)}},Mh=Math.tan(.265*Math.PI/180),f1=`
uniform vec4 uPCSSParams;
// How much of the shadow map a fragment takes (the ground near the camera
// takes the projected shadows of the small casters instead, grassShadow.js).
float gPCSSWeight = 1.0;

float pcssBlocked(sampler2DShadow map, vec2 uv, vec2 r, float ref, float phi, int n) {
  float lit = 0.0;
  for (int i = 0; i < 8; i++) {
    if (i >= n) break;
    lit += texture(map, vec3(uv + vogelDiskSample(i, n, phi) * r, ref));
  }
  return 1.0 - lit / float(n);
}

float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
  float shadow = 1.0;
  shadowCoord.xyz /= shadowCoord.w;
#ifdef USE_REVERSED_DEPTH_BUFFER
  float zs = -1.0;
#else
  float zs = 1.0;
#endif
  shadowCoord.z += zs * shadowBias;
  bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
  if (!(inFrustum && shadowCoord.z <= 1.0)) return 1.0;
  float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
  vec2 texel = 1.0 / shadowMapSize;
  if (uPCSSParams.w < 0.5) {
    // No light tracked: three's 5-tap PCF.
    shadow = 0.0;
    for (int i = 0; i < 5; i++) shadow += texture(shadowMap, vec3(shadowCoord.xy + vogelDiskSample(i, 5, phi) * shadowRadius * texel, shadowCoord.z));
    return mix(1.0, shadow * 0.2, shadowIntensity * gPCSSWeight);
  }
  float range = uPCSSParams.x;          // metres per unit of shadow depth
  float mPerUV = uPCSSParams.y;         // metres per unit of shadow uv
  // Search disc: the penumbra of a blocker up to 24 m away.
  const float DMAX = 24.0;
  vec2 rs = vec2(max(DMAX * ${Mh.toFixed(6)} / mPerUV, 1.5 * texel.x));
  // Blocker distribution: fraction of taps with a blocker more than D
  // metres sunward of the receiver, at D = 0.05, 0.6, 2.5, 8 m.
  if (gPCSSWeight <= 0.0) return 1.0;
  float b0 = pcssBlocked(shadowMap, shadowCoord.xy, rs, shadowCoord.z - zs * 0.05 / range, phi, 6);
  if (b0 <= 0.0) return 1.0;
  float b1 = pcssBlocked(shadowMap, shadowCoord.xy, rs, shadowCoord.z - zs * 0.6 / range, phi + 1.3, 6);
  float b2 = pcssBlocked(shadowMap, shadowCoord.xy, rs, shadowCoord.z - zs * 2.5 / range, phi + 2.6, 6);
  float b3 = pcssBlocked(shadowMap, shadowCoord.xy, rs, shadowCoord.z - zs * 8.0 / range, phi + 3.9, 6);
  // Mean blocker distance: the integral of the survival function.
  float d = 0.05 + (0.55 * b1 + 1.9 * b2 + 5.5 * b3 + 8.0 * b3) / b0;
  // Penumbra diameter on the receiver, never below a texel.
  float w = max(2.0 * d * ${Mh.toFixed(6)} / mPerUV, 1.2 * texel.x);
  shadow = 0.0;
  for (int i = 0; i < 12; i++) shadow += texture(shadowMap, vec3(shadowCoord.xy + vogelDiskSample(i, 12, phi) * 0.5 * w, shadowCoord.z));
  return mix(1.0, shadow / 12.0, shadowIntensity * gPCSSWeight);
}
`;function fa(a){Object.assign(a.uniforms,Ch);let e=ki.ShaderChunk.shadowmap_pars_fragment,t=e.indexOf(`#if defined( SHADOWMAP_TYPE_PCF )

		float getShadow(`),o=t>=0?t:e.search(/#if defined\( SHADOWMAP_TYPE_PCF \)\s*float getShadow\(/),s=e.indexOf("#elif defined( SHADOWMAP_TYPE_VSM )",o);if(o<0||s<0)return;let r=e.slice(0,o)+`#if defined( SHADOWMAP_TYPE_PCF )
`+f1+`
`+e.slice(s);a.fragmentShader=a.fragmentShader.replace("#include <shadowmap_pars_fragment>",r)}function p1(a){if(!a||!a.shadow||!a.shadow.camera)return;let e=a.shadow.camera;Ch.uPCSSParams.value.set(e.far-e.near,e.right-e.left,0,1)}var Ds=null;function Li(a,e){(!Ds||!Ds.parent)&&(Ds=null,e.traverse(t=>{!Ds&&t.isDirectionalLight&&t.castShadow&&(Ds=t)})),p1(Ds)}function Ra(){return{uSunDir:U.uSunDir,uCloudShadowMap:U.uCloudShadowMap,uCloudShadowMatrix:U.uCloudShadowMatrix,uHeightMap:U.uHeightMap,uHeightBounds:U.uHeightBounds}}var Aa=`
#ifndef BEACH_SUN_DIR
#define BEACH_SUN_DIR
uniform vec3 uSunDir;
#endif
${Sa}
${Ta}
`;function Ma(a,e=null){let t=Ps.ShaderChunk.lights_fragment_begin,o=t.indexOf("#if ( NUM_SUN_LIGHTS > 0 )"),s=t.indexOf("#if ( NUM_RECT_AREA_LIGHTS > 0 )"),r=t.slice(o,s).replace(/getDirectionalLightInfo\( directionalLight, directLight \);/,`$&
		directLight.color *= ${a};`).replace(/getSunLightInfo\( sunLight, directLight \);/,`$&
		directLight.color *= ${a};`);return e&&(r=r.replaceAll("RE_Direct( directLight, geometryPosition, geometryNormal,",`RE_Direct( directLight, geometryPosition, ${e},`)),t.slice(0,o)+r+t.slice(s)}function Er({name:a,roughness:e=.8,side:t=Ps.FrontSide}={}){let o=new Ps.MeshStandardMaterial({color:16777215,roughness:e,metalness:0,side:t,vertexColors:!0});return o.name=a,o.onBeforeCompile=s=>{Object.assign(s.uniforms,Ra()),s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vSunWPos;
varying vec3 vSunWNrm;`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
{
  vec4 wp = vec4(transformed, 1.0);
  vec3 wn = objectNormal;
#ifdef USE_INSTANCING
  wp = instanceMatrix * wp;
  mat3 im = mat3(instanceMatrix);
  wn = im * (wn / vec3(dot(im[0], im[0]), dot(im[1], im[1]), dot(im[2], im[2])));
#endif
  vSunWPos = (modelMatrix * wp).xyz;
  vSunWNrm = normalize(mat3(modelMatrix) * wn);
}`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vSunWPos;
varying vec3 vSunWNrm;
${Aa}`).replace("#include <lights_fragment_begin>",`float propSun = cloudShadow(vSunWPos);
if (propSun > 0.0) propSun *= terrainShadow(vSunWPos, normalize(vSunWNrm) * (gl_FrontFacing ? 1.0 : -1.0), uSunDir);
${Ma("propSun")}`),fa(s)},o.customProgramCacheKey=()=>`beach-sunlit-color-${t}-v2`,o}It();var Lh={SUN:.64,SKY:.72},Ws=`
#define CANOPY_SUN ${Lh.SUN.toFixed(3)}
#define CANOPY_SKY ${Lh.SKY.toFixed(3)}
`;import*as sa from"./vendor/three-0.187.0/three.module.js";var ao=.25,as=[0,64],kl=.05,zh=[Math.sin(70*Math.PI/180),-Math.cos(70*Math.PI/180)],Sr={uContactMap:{value:null},uContactBounds:{value:new sa.Vector4(zt[0],as[0],zt[1],as[1])}},zi=`
#ifndef BEACH_CONTACT
#define BEACH_CONTACT
uniform sampler2D uContactMap;
uniform vec4 uContactBounds;
vec2 contactAt(float s, float n) {
  vec2 uv = vec2((s - uContactBounds.x) / (uContactBounds.z - uContactBounds.x),
                 (n - uContactBounds.y) / (uContactBounds.w - uContactBounds.y));
  if (any(lessThan(uv, vec2(0.0))) || any(greaterThan(uv, vec2(1.0)))) return vec2(0.0);
  vec2 t = texture(uContactMap, uv).rg;
  return vec2(t.r, t.g * ${kl.toFixed(2)});
}
#endif
`;function Fh(a){let e=Math.ceil((zt[1]-zt[0])/ao),t=Math.ceil((as[1]-as[0])/ao),o=new Float32Array(e*t),s=new Float32Array(e*t);for(let n of a){let[l,h]=n.a,[c,u]=n.b,d=n.y0+n.R-n.ground0,f=n.y1+n.R-n.ground1,p=Math.max(d,f)*6+n.R*3+.5,m=Math.min(h,u)-p,v=Math.max(h,u)+p,x=c-l,g=u-h,w=x*x+g*g,E=Math.sqrt(w);for(let b=Math.max(0,Math.floor((m-zt[0])/ao));b<=Math.min(e-1,Math.ceil((v-zt[0])/ao));b++){let y=zt[0]+(b+.5)*ao,S=_t.at(y),R=_t.d(y),A=1/Math.sqrt(1+R*R),C=Math.min(l,c)-p,H=Math.max(l,c)+p,D=(C-S)*A,G=(H-S)*A;for(let K=Math.max(0,Math.floor((D-as[0])/ao));K<=Math.min(t-1,Math.ceil((G-as[0])/ao));K++){let Z=as[0]+(K+.5)*ao,V=S+Z/A-l,W=y-h,Y=(V*x+W*g)/w,q=Math.min(1,Math.max(0,Y)),ue=V-x*q,I=W-g*q,L=Math.sqrt(ue*ue+I*I),_=d+(f-d)*q;if(_<=.02)continue;let M=Math.max(0,-Y,Y-1)*E,z=Math.exp(-((M/(1.2*n.R+.1))**2)),P=b+K*e,k=n.R+ao,T=.3*Math.exp(-(L*L)/(k*k))*z;o[P]=1-(1-o[P])*(1-T);let F=ue*zh[0]+I*zh[1],B=(k+ao)*(1+.35*Math.tanh(F)),N=Math.min(kl,.05*_)*Math.exp(-(L*L)/(B*B));s[P]=Math.max(s[P],N*z)}}}let r=new Uint8Array(e*t*2);for(let n=0;n<e*t;n++)r[n*2]=Math.round(Math.min(1,o[n])*255),r[n*2+1]=Math.round(Math.min(1,s[n]/kl)*255);let i=new sa.DataTexture(r,e,t,sa.RGFormat,sa.UnsignedByteType);return i.minFilter=sa.LinearFilter,i.magFilter=sa.LinearFilter,i.generateMipmaps=!1,i.wrapS=i.wrapT=sa.ClampToEdgeWrapping,i.colorSpace=sa.NoColorSpace,i.needsUpdate=!0,Sr.uContactMap.value=i,i}import*as ot from"./vendor/three-0.187.0/three.module.js";var v1=new URL("./assets/textures/sand/",import.meta.url).href,Tr={dry:{file:"sand_03",size:2,hScale:.042,hMean:.56,meanLin:[.1512,.1183,.0785]},wet:{file:"damp_beach_sand_02",size:1.87,hScale:.014,hMean:.505,meanLin:[.1096,.0928,.0611]}};function Nh(a,e,t,o,s){let r=new ot.DataArrayTexture(new Uint8Array([a,e,t,o,a,e,t,o]),1,1,2);return r.wrapS=r.wrapT=ot.RepeatWrapping,r.colorSpace=s?ot.SRGBColorSpace:ot.NoColorSpace,r.needsUpdate=!0,r}var g1=Nh(128,128,128,128,!0),x1=Nh(128,128,220,255,!1),yo=5,Bo=8,Wh=new ot.DataArrayTexture(new Uint8Array(4*yo),1,1,yo);Wh.needsUpdate=!0;var rt={uSandA:{value:g1},uSandB:{value:x1},uSandTex:{value:new ot.Vector4(0,1,0,0)},uSandPatch:{value:new ot.Vector4(0,0,0,0)},uSandUnderwater:{value:-1e4},uSandWaterEnv:{value:null},uSandWaterTile:{value:new ot.Vector4(0,0,1,0)},uSandWaterLevel:{value:new ot.Vector2(-1e4,-1e4)},uSandWaterLensRegion:{value:new ot.Vector4},uSandWaterLensTile:{value:new ot.Vector4(0,0,1,0)},uWaveBeachGrid:{value:new ot.Vector3(0,0,0)},uPrintMap:{value:Wh},uPrintLevel:{value:Array.from({length:yo},()=>new ot.Vector4(0,0,1,0))},uPrintInfo:{value:new ot.Vector4(0,0,0,0)},uPrintRecent:{value:Array.from({length:Bo},()=>new ot.Vector4)},uPrintRecentB:{value:Array.from({length:Bo},()=>new ot.Vector4)}};function Bh(a){let e=a.gpu();rt.uWaveBeachGrid.value.copy(e.beachGrid)}async function w1(a){let e=await fetch(a);if(!e.ok)throw new Error(`sand texture ${a}: HTTP ${e.status}`);let t=await createImageBitmap(await e.blob(),{colorSpaceConversion:"none",premultiplyAlpha:"none"}),o=new OffscreenCanvas(t.width,t.height),s=o.getContext("2d",{willReadFrequently:!0});s.drawImage(t,0,0);let r=s.getImageData(0,0,t.width,t.height).data;return t.close?.(),{px:r,w:o.width,h:o.height}}function Hh(a,e,t,o){let s=new ot.DataArrayTexture(a,e,e,2);return s.wrapS=s.wrapT=ot.RepeatWrapping,s.magFilter=ot.LinearFilter,s.minFilter=ot.LinearMipmapLinearFilter,s.generateMipmaps=!0,s.anisotropy=o,s.colorSpace=t?ot.SRGBColorSpace:ot.NoColorSpace,s.needsUpdate=!0,s}async function Dh(a,e,t){let o=h=>new URL(`${a.file}_${h}_${e}.jpg`,t).href,[s,r,i,n]=await Promise.all(["diff","disp","nor_gl","rough"].map(h=>w1(o(h)))),l=s.w;for(let h of[r,i,n])if(h.w!==l||h.h!==l)throw new Error(`sand texture ${a.file}: map sizes differ`);return{diff:s,disp:r,nor:i,rough:n,n:l}}function Ph(a,e,t,o){let{diff:s,disp:r,nor:i,rough:n,n:l}=a,h=e*l*l*4;for(let c=0;c<l*l*4;c+=4)t[h+c]=s.px[c],t[h+c+1]=s.px[c+1],t[h+c+2]=s.px[c+2],t[h+c+3]=r.px[c],o[h+c]=i.px[c],o[h+c+1]=i.px[c+1],o[h+c+2]=n.px[c],o[h+c+3]=255}var Fi=null;function Gh({quality:a="high",renderer:e=null,base:t=v1}={}){if(Fi)return Fi;let o=a==="low"?"1k":"2k",s=e?Math.min(8,e.capabilities.getMaxAnisotropy()):4,r=performance.now();return Fi=Promise.all([Dh(Tr.dry,o,t),Dh(Tr.wet,o,t)]).then(([i,n])=>{let l=i.n;if(n.n!==l)throw new Error("sand textures: the dry and wet sets differ in size");let h=new Uint8Array(l*l*4*2),c=new Uint8Array(l*l*4*2);return Ph(i,0,h,c),Ph(n,1,h,c),rt.uSandA.value=Hh(h,l,!0,s),rt.uSandB.value=Hh(c,l,!1,s),rt.uSandTex.value.set(1,l,0,0),{bytes:Math.round(l*l*2*4*2*4/3),res:o,ms:performance.now()-r}}),Fi}import*as Ge from"./vendor/three-0.187.0/three.module.js";var ra=1024,zl=.008,Fl=.07,Hl=.02,Dl=["off","boots","bare","robot","gull"],b1="bare",y1={boots:1,bare:2,robot:3,gull:4},Ll=2048,_1=.06,E1=.2,S1=.25,Oh=.03,os={boots:{dry:.03,wet:.009,half:.1,toeOut:.1,ext:[.27,.11],halo:[.19,.08],spray:.8},bare:{dry:.033,wet:.01,half:.09,toeOut:.12,ext:[.26,.1],halo:[.17,.075],spray:1},robot:{dry:.045,wet:.018,half:.14,toeOut:.05,ext:[.28,.15],halo:[.21,.13],spray:1},gull:{dry:.006,wet:.002,half:.026,toeOut:-.22,ext:[.06,.06],halo:[0,0],spray:0}},Ih=.11,T1=`
precision highp float;
in vec3 position;
in vec4 aP0;     // centre x, z; heading cos, sin
in vec4 aP1;     // foot type, side (+1 right), crisp (0 dry .. 1 wet), depth (m)
in vec4 aP2;     // swash erosion 0..1, wind softening 0..1, spray 0..1, seed
in vec2 aExt;    // half extent along, across (m)
uniform vec4 uLevel;   // centre x, z, 1 / size (m), texel (m)
out vec2 vQ;
flat out vec4 vP1;
flat out vec4 vP2;
void main() {
  // Foot coordinates: x heel to toe, y outward (the little toe's side).
  vec2 q = position.xy * (aExt + 0.06 * aP2.x + 0.02 * aP2.y + 2.0 * uLevel.w);
  vec2 f = aP0.zw, r = vec2(-f.y, f.x) * aP1.y;
  vec2 w = aP0.xy + f * q.x + r * q.y;
  gl_Position = vec4(((w - uLevel.xy) * uLevel.z) * 2.0, 0.0, 1.0);
  vQ = q; vP1 = aP1; vP2 = aP2;
}`,R1=`
precision highp float;
in vec2 vQ;
flat in vec4 vP1;
flat in vec4 vP2;
uniform vec4 uLevel;
out vec4 outColor;

float hash(vec2 p, float s) { return fract(sin(dot(p, vec2(127.1, 311.7)) + s * 74.7) * 43758.5453); }
float sdEll(vec2 p, vec2 c, vec2 r) { return (length((p - c) / r) - 1.0) * min(r.x, r.y); }
float sdBox(vec2 p, vec2 c, vec2 h, float rr) { vec2 d = abs(p - c) - h + rr; return length(max(d, 0.0)) + min(max(d.x, d.y), 0.0) - rr; }
float sdSeg(vec2 p, vec2 a, vec2 b, float r0, float r1) {
  vec2 pa = p - a, ba = b - a;
  float t = clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0);
  return length(pa - ba * t) - mix(r0, r1, t);
}
float sdHex(vec2 p, float r) {
  const vec3 k = vec3(-0.8660254, 0.5, 0.57735027);
  p = abs(p);
  p -= 2.0 * min(dot(k.xy, p), 0.0) * k.xy;
  p -= vec2(clamp(p.x, -k.z * r, k.z * r), r);
  return length(p) * sign(p.y);
}
vec2 rot(vec2 p, float a) { float c = cos(a), s = sin(a); return vec2(c * p.x + s * p.y, -s * p.x + c * p.y); }
// A groove of the given width every period along v (1 in it).
float groove(float v, float period, float width, float e) {
  float d = abs(fract(v / period) - 0.5) * period;
  return smoothstep(0.5 * width + e, 0.5 * width - e, 0.5 * period - d);
}

// The press of one part: its depth (relative) inside, the wall falling over
// [-ei, eo] across the outline (slumped sand runs outward).
float ei, eo;
float part(float d, float dep) { return dep * (1.0 - smoothstep(-ei, eo, d)); }

// One sample of the print at foot coordinates q: x relative depth, y signed
// distance to the outline (m), z detail (lugs, treads: relative depth to take
// off), w clumps' ground (where thrown sand can lie, 0..1).
vec4 foot(vec2 q, float type, float crisp) {
  float dep = 0.0, d = 1.0, det = 0.0, fan = 0.0;
  if (type < 1.5) {
    // Boots: a lugged outsole, heel block, shank barely touching.
    float fore = sdEll(q, vec2(0.052, -0.003), vec2(0.098, 0.054));
    float heel = sdBox(q, vec2(-0.104, 0.002), vec2(0.046, 0.043), 0.026);
    float shank = sdBox(q, vec2(-0.045, 0.004), vec2(0.032, 0.036), 0.012);
    dep = max(max(part(fore, 0.9), part(heel, 1.0)), part(shank, 0.4));
    d = min(min(fore, heel), shank);
    // Lugs: chevron blocks under the forefoot, bars under the heel, a
    // channel down the middle; the sole's grooves leave ridges.
    float e = 0.0012 + 0.003 * (1.0 - crisp);
    float u = q.x + 0.5 * abs(q.y + 0.002);
    float gf = max(groove(u, 0.021, 0.006, e), max(groove(q.y + 0.06, 0.03, 0.005, e), groove(q.y + 0.002, 1.0, 0.006, e)));
    float gh = max(groove(q.x + 0.2, 0.016, 0.005, e), groove(q.y + 0.002, 1.0, 0.006, e));
    det = 0.35 * mix(gh, gf, smoothstep(-0.07, -0.05, q.x)) * (1.0 - smoothstep(-0.006, 0.0, max(fore, heel) + 0.006));
    fan = smoothstep(0.1, 0.19, q.x);
  } else if (type < 2.5) {
    // Bare foot: heel, the outer edge of the arch, ball, five toes.
    float heel = sdEll(q, vec2(-0.086, 0.002), vec2(0.041, 0.031));
    float band = sdSeg(q, vec2(-0.06, 0.017), vec2(0.022, 0.027), 0.016, 0.018);
    float ball = sdEll(rot(q - vec2(0.036, -0.004), -0.18), vec2(0.0), vec2(0.03, 0.047));
    dep = max(max(part(heel, 1.0), part(band, 0.5)), part(ball, 0.85 + 0.15 * smoothstep(0.02, -0.035, q.y)));
    d = min(min(heel, band), ball);
    // Toes: the big toe inward (y < 0), the rest along an arc.
    vec4 T[5] = vec4[5](vec4(0.101, -0.03, 0.02, 0.0155), vec4(0.107, -0.0045, 0.0125, 0.0095),
                        vec4(0.1005, 0.0125, 0.0115, 0.009), vec4(0.0915, 0.0265, 0.0105, 0.0085), vec4(0.0795, 0.0385, 0.0095, 0.008));
    for (int i = 0; i < 5; i++) {
      float dt = sdEll(q, T[i].xy, T[i].zw);
      dep = max(dep, part(dt, i == 0 ? 0.95 : 0.7 - 0.05 * float(i)));
      d = min(d, dt);
    }
    fan = smoothstep(0.1, 0.17, q.x);
  } else if (type < 3.5) {
    // Robot: a hexagonal heel plate (a sunken ring and three bolts), three
    // splayed toes with tread bars and claw tips, a spur behind.
    vec2 hc = q - vec2(-0.075, 0.0);
    float plate = sdHex(hc.yx, 0.056);
    dep = part(plate, 1.0);
    d = plate;
    float e = 0.0012 + 0.003 * (1.0 - crisp);
    float ring = smoothstep(0.004 + e, 0.004 - e, abs(sdHex(hc.yx, 0.036)));
    float bolts = 0.0;
    for (int i = 0; i < 3; i++) {
      float a = 1.5708 + 2.0944 * float(i);
      bolts = max(bolts, smoothstep(0.0065 + e, 0.0065 - e, length(hc - 0.022 * vec2(cos(a), sin(a)))));
    }
    det = -0.2 * ring - 0.3 * bolts;
    for (int i = 0; i < 3; i++) {
      float a = 0.52 * float(i - 1);
      vec2 t = rot(q - vec2(-0.03, 0.0), a);
      float len = i == 1 ? 0.18 : 0.15;
      float toe = sdSeg(t, vec2(0.02, 0.0), vec2(len, 0.0), 0.022, 0.016);
      float claw = sdSeg(t, vec2(len, 0.0), vec2(len + 0.022, 0.0), 0.012, 0.002);
      dep = max(dep, max(part(toe, 0.9), part(claw, 1.15)));
      d = min(d, min(toe, claw));
      det = max(det, 0.3 * groove(t.x, 0.024, 0.008, e) * (1.0 - smoothstep(-0.004, 0.0, toe + 0.004)) * step(0.035, t.x));
    }
    float spur = sdBox(q, vec2(-0.145, 0.0), vec2(0.026, 0.011), 0.008);
    dep = max(dep, part(spur, 0.8));
    d = min(d, spur);
    fan = smoothstep(0.12, 0.22, q.x) + 0.5 * smoothstep(0.06, 0.12, abs(q.y)) * (1.0 - smoothstep(0.0, 0.15, q.x));
  } else {
    // Gull: three webbed toes from a small pad, claw pits at their tips, a
    // faint hind toe.
    vec2 p = q + vec2(0.022, 0.0);
    float L[3] = float[3](0.043, 0.055, 0.046);
    float A[3] = float[3](-0.7, 0.0, 0.66);
    float pad = length(p - vec2(0.002, 0.0)) - 0.0075;
    dep = part(pad, 1.0);
    d = pad;
    for (int i = 0; i < 3; i++) {
      vec2 dir = vec2(cos(A[i]), sin(A[i]));
      float toe = sdSeg(p, dir * 0.004, dir * L[i], 0.0038, 0.0024);
      float claw = length(p - dir * (L[i] + 0.0035)) - 0.0022;
      dep = max(dep, max(part(toe, 1.0), part(claw, 1.35)));
      d = min(d, toe);
    }
    // The web: between neighbouring toes, out to a curve hollowed between
    // their tips.
    float th = atan(p.y, p.x), r = length(p);
    for (int i = 0; i < 2; i++) {
      float t = (th - A[i]) / (A[i + 1] - A[i]);
      if (t > 0.0 && t < 1.0) {
        float edge = mix(L[i], L[i + 1], t) * 0.82 * (1.0 - 0.3 * sin(3.14159 * t));
        float web = r - edge;
        dep = max(dep, part(web, 0.42));
        d = min(d, web);
      }
    }
    float hind = length(p - vec2(-0.017, -0.004)) - 0.0026;
    dep = max(dep, part(hind, 0.45));
    fan = 0.0;
  }
  return vec4(dep, d, det, fan);
}

void main() {
  float type = vP1.x, crisp = vP1.z, depth = vP1.w;
  float erode = vP2.x, soft = vP2.y, spray = vP2.z, seed = vP2.w;
  float scale = type > 3.5 ? 0.25 : type > 2.5 ? 1.2 : 1.0;
  // Walls: crisp in firm wet sand, slumped toward the angle of repose in
  // loose dry sand; the swash and the wind widen them.
  float relax = (0.04 * erode + 0.016 * soft) * scale;
  ei = mix(0.006, 0.0012, crisp) * scale + relax + 0.5 * uLevel.w;
  eo = mix(0.026, 0.002, crisp) * scale + 1.5 * relax + 0.5 * uLevel.w;
  float amp = pow(1.0 - erode, 1.5) * (1.0 - 0.5 * soft);
  // Four samples a texel (rotated grid).
  vec2 dx = dFdx(vQ), dy = dFdy(vQ);
  vec4 o = vec4(0.0);
  for (int s = 0; s < 4; s++) {
    vec2 j = vec2(s == 0 ? 0.125 : s == 1 ? 0.375 : s == 2 ? -0.125 : -0.375, s == 0 ? 0.375 : s == 1 ? -0.125 : s == 2 ? -0.375 : 0.125);
    vec2 q = vQ + j.x * dx + j.y * dy;
    vec4 F = foot(q, type, crisp);
    float det = F.z * mix(0.35, 1.0, crisp) * (1.0 - erode) * (1.0 - soft);
    float press = max(F.x - det * step(0.0, F.x - 0.05), 0.0) * amp;
    // The rim: sand pushed out of the press, heaped toward the toe in dry
    // sand (the push-off), a thin bulge in wet.
    float rw = mix(0.018, 0.005, crisp) * scale + relax;
    float rim = exp(-pow((F.y - eo * 0.5 - rw) / rw, 2.0)) * mix(0.35, 0.12, crisp)
              * (0.45 + 0.55 * smoothstep(-0.06 * scale, 0.1 * scale, q.x)) * pow(1.0 - erode, 3.0) * (1.0 - 0.8 * soft);
    // Clumps of damper sand thrown out of a dry print: ahead of the toe,
    // one at most per 14 mm cell, 2-4.5 mm across.
    vec2 cell = floor(q / 0.014);
    float c = 0.0, ch = 0.0;
    float thrown = spray * (1.0 - crisp) * F.w * (1.0 - smoothstep(0.0, 0.12, erode)) * (1.0 - soft);
    if (thrown > 0.0 && F.y > eo && hash(cell, seed) < 0.55 * thrown * exp(-max(q.x - 0.15, 0.0) / 0.05)) {
      vec2 ctr = (cell + 0.32 + 0.36 * vec2(hash(cell, seed + 1.0), hash(cell, seed + 2.0))) * 0.014;
      float rad = 0.002 + 0.0025 * hash(cell, seed + 3.0);
      float k = 1.0 - smoothstep(0.6, 1.0, length(q - ctr) / rad);
      c = k; ch = k * rad * 0.7;
    }
    o += vec4(press * depth / ${Fl.toFixed(3)}, c, (rim * depth + ch) / ${Hl.toFixed(3)},
              smoothstep(0.5, 1.0, crisp) * (1.0 - erode) * (1.0 - smoothstep(-ei, 0.0, F.y)));
  }
  outColor = clamp(0.25 * o, 0.0, 1.0);
}`;function A1(){return new Ge.RawShaderMaterial({name:"footprint-stamp",glslVersion:Ge.GLSL3,vertexShader:T1,fragmentShader:R1,uniforms:{uLevel:{value:new Ge.Vector4}},side:Ge.DoubleSide,depthTest:!1,depthWrite:!1,transparent:!1,blending:Ge.CustomBlending,blendEquation:Ge.MaxEquation,blendEquationAlpha:Ge.MaxEquation,blendSrc:Ge.OneFactor,blendDst:Ge.OneFactor,blendSrcAlpha:Ge.OneFactor,blendDstAlpha:Ge.OneFactor})}function Uh(a){let e=new Ge.InstancedBufferGeometry;e.setAttribute("position",new Ge.BufferAttribute(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),e.setIndex([0,1,2,0,2,3]);let t=(s,r)=>{let i=new Ge.InstancedBufferAttribute(new Float32Array(a*r),r);return i.setUsage(Ge.DynamicDrawUsage),e.setAttribute(s,i),i},o={p0:t("aP0",4),p1:t("aP1",4),p2:t("aP2",4),ext:t("aExt",2)};return e.instanceCount=0,{g:e,a:o}}function Vh(a,e,t){a.p0.setXYZW(e,t.x,t.z,t.hx,t.hz),a.p1.setXYZW(e,y1[t.type],t.side,t.crisp,t.depth),a.p2.setXYZW(e,t.erode,t.soft,t.spray,t.seed),a.ext.setXY(e,os[t.type].ext[0],os[t.type].ext[1])}var $h=(a,e,t)=>{let o=Math.min(1,Math.max(0,(t-a)/(e-a)));return o*o*(3-2*o)};function M1(a,e){let t=Et(a,e);return t.zone==="beach"&&t.n-t.toeN<-.35&&t.headland<.2&&t.rock<.01}function qh({renderer:a,waveField:e,sediment:t}){let o=new Ge.WebGLArrayRenderTarget(ra,ra,yo,{format:Ge.RGBAFormat,type:Ge.UnsignedByteType,minFilter:Ge.LinearFilter,magFilter:Ge.LinearFilter,depthBuffer:!1,generateMipmaps:!1});o.texture.name="footprints";let s=A1(),r=Uh(Ll),i=Uh(16),n=new Ge.Mesh(r.g,s),l=new Ge.Mesh(i.g,s);n.frustumCulled=l.frustumCulled=!1;let h=new Ge.Scene,c=new Ge.Camera,u=rt,d=Array.from({length:yo},(L,_)=>{let M=zl*2**_;return{k:_,texel:M,size:M*ra,cx:NaN,cz:NaN,dirty:null,drawn:!1,u:u.uPrintLevel.value[_]}}),f=[],p=b1,m=null,v=0,x=1,g=1,w=He(1013),E=!1,b=0,y=!1,S=-1/0,R=new Ge.Color;function A(L,_,M){s.uniforms.uLevel.value.set(L.cx,L.cz,1/L.size,L.texel);let z=a.getRenderTarget(),P=a.autoClear;if(a.autoClear=!1,M&&(o.scissor.set(M[0],M[1],M[2]-M[0],M[3]-M[1]),o.scissorTest=!0),a.setRenderTarget(o,L.k),M){a.getClearColor(R);let k=a.getClearAlpha();a.setClearColor(0,0),a.clear(!0,!1,!1),a.setClearColor(R,k)}h.add(_),a.render(h,c),h.remove(_),o.scissorTest=!1,a.setRenderTarget(z),a.autoClear=P}function C(L,_){let M=Math.hypot(...os[_.type].ext)+.1,z=Math.floor(((_.x-M-L.cx)/L.size+.5)*ra)-2,P=Math.ceil(((_.x+M-L.cx)/L.size+.5)*ra)+2,k=Math.floor(((_.z-M-L.cz)/L.size+.5)*ra)-2,T=Math.ceil(((_.z+M-L.cz)/L.size+.5)*ra)+2;return P<=0||T<=0||z>=ra||k>=ra?null:[Math.max(0,z),Math.max(0,k),Math.min(ra,P),Math.min(ra,T)]}let H=(L,_)=>L?[Math.min(L[0],_[0]),Math.min(L[1],_[1]),Math.max(L[2],_[2]),Math.max(L[3],_[3])]:_;function D(L){for(let _ of d){let M=C(_,L);M&&(_.dirty=H(_.dirty,M))}}function G(){let L=Math.min(f.length,Ll);for(let _=0;_<L;_++)Vh(r.a,_,f[_]);for(let _ of Object.values(r.a))_.clearUpdateRanges(),_.addUpdateRange(0,L*_.itemSize),_.needsUpdate=!0;r.g.instanceCount=L,E=!1}function K(){E&&G();for(let L of d)L.dirty&&((f.length||L.drawn)&&A(L,n,L.dirty),L.drawn=f.length>0,L.dirty=null)}function Z(L){i.g.instanceCount=L.length,L.forEach((_,M)=>Vh(i.a,M,_));for(let _ of Object.values(i.a))_.needsUpdate=!0;for(let _ of d)Number.isFinite(_.cx)&&L.some(M=>C(_,M))&&(A(_,l,null),_.drawn=!0)}function ee(L){let _=L.position.x,M=L.position.z;for(let z of d){if(Math.max(Math.abs(_-z.cx),Math.abs(M-z.cz))<=E1*z.size)continue;let P=16*z.texel;z.cx=Math.round(_/P)*P,z.cz=Math.round(M/P)*P,z.u.set(z.cx,z.cz,1/z.size,1),z.dirty=[0,0,ra,ra],y=!0}}function V(L){f.push(L),f.length>Ll&&D(f.shift()),E=!0}function W(L,_,M,z,P,k,T,F){let B=os[L],N=Math.min(1.4,.85+.15*(F/2.2));return{type:L,x:_,z:M,hx:z,hz:P,side:k,crisp:T,ground:xe(_,M),depth:(B.dry+(B.wet-B.dry)*T)*N,spray:B.spray*Math.min(1,F/2.2),erode:0,soft:0,drawnErode:0,drawnSoft:0,seed:g++*.61803%1*100,born:b,checked:b,nextWash:0}}function Y(L){if(p==="off"||!os[p]){m=null;return}let _=L.cx??L.x,M=L.cz??L.z,z=L.dx??0,P=L.dz??-1,k=L.kind==="splash"&&L.depth>_1,T=m;if(m={cx:_,cz:M,t:b},k)return;let F=xe(_,M),B=L.kind==="dry"?$h(1.15,.6,F):1,N=os[p],te=[],J=(ae,me,ie,ve,we,de,X)=>{let se=ae+ve*ie-we*de*X,be=me+we*ie+ve*de*X;if(!M1(se,be))return;let Ke=Math.cos(N.toeOut),Re=Math.sin(N.toeOut)*de,fe=W(p,se,be,ve*Ke-we*Re,we*Ke+ve*Re,de,B,L.speed??2.2);V(fe),te.push(fe)};if(p==="gull"){let ae=_-z*.9,me=M-P*.9;T&&Math.hypot(_-T.cx,M-T.cz)<3&&b-T.t<2?(ae=T.cx,me=T.cz):v=0;let ie=Math.hypot(_-ae,M-me);if(ie<.001)return;let ve=(_-ae)/ie,we=(M-me)/ie;for(let de=Ih-v;de<=ie;de+=Ih){if(w()<.06&&de+.3<ie){de+=.3;for(let X of[-1,1])J(ae,me,de,ve,we,X,N.half)}else x=-x,J(ae,me,de,ve,we,x,N.half+.006*(w()-.5));v=ie-de}}else J(_,M,0,z,P,L.foot??1,N.half);te.length&&(u.uPrintInfo.value.x=1,Z(te.slice(-16)))}let q=0;function ue(L,_){let M=e.tide(L),z=Math.min(.08,55e-5*(oa()/3)**3),P=Math.min(f.length,Math.ceil(f.length*Math.min(1,_/S1)));for(;P-- >0&&f.length;){q>=f.length&&(q=0);let k=f[q],T=L-k.checked;if(k.checked=L,k.ground<M+4&&L>=k.nextWash){let F=Math.max(e.swashEdgeAt(k.z,L),M)-k.ground-(t?.height(k.x,k.z)??0);F>0&&(k.erode=Math.min(1,k.erode+T*(.03+1.2*Math.min(F,.15)))),k.nextWash=L+Math.min(3,Math.max(0,-F-.2))}if(z>0&&k.crisp<.5&&(k.soft=Math.min(1,k.soft+T*z*(1-2*k.crisp))),k.erode>=.98){D(k),f.splice(q,1),E=!0;continue}(Math.abs(k.erode-k.drawnErode)>Oh||Math.abs(k.soft-k.drawnSoft)>Oh)&&(k.drawnErode=k.erode,k.drawnSoft=k.soft,D(k),E=!0),q++}f.length||(u.uPrintInfo.value.x=0)}function I(){let L=0;for(let _=f.length-1;_>=0&&L<Bo;_--){let M=f[_],z=b-M.born;if(z>3)break;if(M.crisp<.6||M.type==="gull")continue;let P=os[M.type];u.uPrintRecent.value[L].set(M.x,M.z,M.hx,M.hz),u.uPrintRecentB.value[L].set(z,P.halo[0],P.halo[1],$h(.6,1,M.crisp)*(1-M.erode)),L++}u.uPrintInfo.value.y=L}return{get feet(){return p},set feet(L){Dl.includes(L)&&(p=L,m=null)},get count(){return f.length},list(){return f.map(L=>({type:L.type,x:L.x,z:L.z,ground:L.ground,crisp:L.crisp,erode:L.erode,soft:L.soft,age:b-L.born}))},texture:o.texture,step:Y,update(L,_){let M=Math.max(0,L-b);b=L,u.uPrintMap.value=o.texture,ee(_),f.length&&M>0&&ue(L,M),I(),d.some(z=>z.dirty)&&(y||L-S>=.25||L<S)&&(K(),S=L,y=!1)},clear(){f.length=0,m=null,E=!0,u.uPrintInfo.value.set(0,0,0,0);for(let L of d)L.dirty=[0,0,ra,ra];y=!0},invalidate(){for(let L of d)L.cx=NaN,L.cz=NaN},programs(){return[[n,c,h]]},dispose(){o.dispose(),s.dispose(),r.g.dispose(),i.g.dispose()}}}var Hi=ko+`
#ifndef BEACH_NEAR_LENS_READ
#define BEACH_NEAR_LENS_READ
float wv_lensSurface(ivec4 region, vec4 tile, vec2 xz, float outside) {
  if (tile.w < 0.5) return outside;
  vec2 g = (xz - tile.xy) / tile.z - 0.5;
  vec2 n = vec2(region.zw - 1);
  float edge = min(min(g.x, g.y), min(n.x - g.x, n.y - g.y));   // texels to the tile's edge
  if (edge <= 0.0) return outside;
  ivec2 i = ivec2(g);
  vec2 f = g - vec2(i);
  float a = da_block(region, i).x, b = da_block(region, i + ivec2(1, 0)).x;
  float c = da_block(region, i + ivec2(0, 1)).x, d = da_block(region, i + ivec2(1, 1)).x;
  return mix(outside, mix(mix(a, b, f.x), mix(c, d, f.x), f.y), smoothstep(0.0, 8.0, edge));
}
#endif
`;var Ka=a=>Number.isInteger(a)?a.toFixed(1):String(a),jh=a=>`vec3(${a.map(Ka).join(", ")})`;function C1(){let a=He(4242),e=[],t=(s,r,i)=>{let n=r[0]-s[0],l=r[1]-s[1],h=Math.hypot(n,l);e.push([[s[0],s[1],n/h,l/h],[h,i.stride,i.amp,i.wl],[a()*6.28,i.age,i.depth,a()<.5?0:1]])},o=[{n:27,z0:-110,z1:120,stride:.71,amp:.35,wl:11,age:.15,depth:.014},{n:33.5,z0:-90,z1:100,stride:.66,amp:.55,wl:8,age:.7,depth:.026},{n:38,z0:-70,z1:80,stride:.76,amp:.6,wl:13,age:.9,depth:.03}];for(let s of o){let r=a()<.5;for(let i=s.z0;i<s.z1;i+=40){let n=i,l=Math.min(i+40,s.z1),h=[_t.at(n)+s.n,n],c=[_t.at(l)+s.n,l];r&&([h,c]=[c,h]),t(h,c,s)}}for(let[s,r,i]of[[-17,6,.6],[8,-5,.4],[23,9,.85]])t([_t.at(s)+41,s],[_t.at(s+r)+24,s+r],{stride:.74,amp:.25,wl:9,age:i,depth:.024});return e}var Bs=C1(),Pl=a=>`vec4[${Bs.length}](${Bs.map(e=>`vec4(${e[a].map(t=>Ka(+t.toFixed(4))).join(", ")})`).join(", ")})`,Di=Tr.dry,Pi=Tr.wet,ss=_a+to+Hi+`
#ifndef BEACH_SAND
#define BEACH_SAND
precision highp sampler2DArray;
uniform sampler2DArray uSandA;   // photoscans, layers SD_DRY, SD_WET: albedo (sRGB), displacement
uniform sampler2DArray uSandB;   // the same layers: normal xy, roughness, 1
uniform vec4 uSandTex;      // x: textures loaded, y: texels per tile edge, z: 1 = lite (reflection pass)
uniform vec4 uSandPatch;    // centre x, z, hand-over radius, on
uniform float uSandUnderwater;  // water level (m) while the camera is under the water, else -1e4
uniform sampler2D uSandWaterEnv;   // the water surface tile (src/underwater): .x surface height (m)
uniform vec4 uSandWaterTile;       // its corner x, z, size (m), 1 while valid
uniform vec2 uSandWaterLevel;      // beyond it: the mean level, the tide (m); -1e4 when unset
uniform ivec4 uSandWaterLensRegion;  // the near patch's surface about the camera (nearPatch.js): its block in the data atlas
uniform vec4 uSandWaterLensTile;   // its corner x, z, texel (m), 1 while the patch is drawn
uniform sampler2DArray uPrintMap;  // the walker's footprints (sd_printTap)
uniform vec4 uPrintLevel[${yo}];     // each level's centre x, z, 1 / size (m), 1 while drawn
uniform vec4 uPrintInfo;           // x: 1 once there are prints, y: how many uPrintRecent hold
uniform vec4 uPrintRecent[${Bo}];    // the freshest prints: centre x, z, heading cos, sin
uniform vec4 uPrintRecentB[${Bo}];   // their age (s), half length and width (m), halo strength
const int SD_PRINT_LEVELS = ${yo}, SD_PRINT_RECENT = ${Bo};
const float SD_PRINT_TEXEL = ${Ka(zl)}, SD_PRINT_DEPTH = ${Ka(Fl)}, SD_PRINT_RIM = ${Ka(Hl)};

// How surely the sand at P lies under the water (0..1), by the same surface
// the underwater view uses (uw_surfaceTrue): near the camera the near
// patch's, short waves and ripples included; then the surface tile about
// the camera, handed over to the mean level over a ring 0.3-0.45 of its
// edge; beyond it, only sand
// under the tide is surely under water (the swash band above it comes and
// goes, and the swash's wetness covers it). Under the swash's thin film
// (a few centimetres) the sand keeps its glaze: the film and the glaze
// read as one sheet, and a step in the sheen there drew the bore's front
// as a hard line.
float sd_submerged(vec3 P) {
  float tide = uSandWaterLevel.y;
  float sub = smoothstep(tide + 0.05, tide - 0.15, P.y) * step(P.y, uSandWaterLevel.x);
  vec2 uv = (P.xz - uSandWaterTile.xy) / uSandWaterTile.z;
  float inTile = uSandWaterTile.w * (1.0 - smoothstep(0.3, 0.45, length(uv - 0.5)));
  if (inTile > 0.0) {
    float surf = wv_lensSurface(uSandWaterLensRegion, uSandWaterLensTile, P.xz, texture(uSandWaterEnv, uv).x);
    sub = mix(sub, smoothstep(0.03, 0.15, surf - P.y), inTile);
  }
  return sub;
}
// uWaveBeachGrid (declared by WAVE_FIELD_GLSL) is bound through sandUniforms
// from the shared WaveField; the beach table is in the data atlas.

// The ground height the swash model works on at P: waves' accurate beach-face
// table where it covers, else P.y. Far from the observer the terrain mesh is
// faceted over metres, and run-up, wipe and foam lines evaluated on its
// interpolated height would follow the facets in straight lines.
float sandSwashGround(vec3 P) {
  if (uWaveBeachGrid.y <= 0.0) return P.y;
  float ok;
  float g = wv_beachGround(P.xz, ok);
  return mix(P.y, g, ok);
}

const float SD_DRY = 0.0, SD_WET = 1.0;   // layers of uSandA / uSandB
const float SD_DRY_SIZE = ${Ka(Di.size)};
const float SD_DRY_H = ${Ka(Di.hScale)};
const float SD_DRY_HMEAN = ${Ka(Di.hMean)};
const vec3 SD_DRY_MEAN = ${jh(Di.meanLin)};
const float SD_WET_SIZE = ${Ka(Pi.size)};
const float SD_WET_H = ${Ka(Pi.hScale)};
const float SD_WET_HMEAN = ${Ka(Pi.hMean)};
const vec3 SD_WET_MEAN = ${jh(Pi.meanLin)};
// The onshore wind blows toward azimuth 65 deg; ripple crests lie across it.
const vec2 SD_WIND = vec2(0.9063, -0.4226);
const int SD_NTRAIL = ${Bs.length};
// The shading's noise, from one fbm2 call site (every inlined call site
// adds to the program link, a stall on the GPU thread; fbm2(p, 1) is
// vnoise2(p) exactly): job k is fbm2(P.xz * SD_N[k].x + SD_N[k].yz,
// int(SD_N[k].w)), except the jobs from SD_N_WRACK_LINE on, whose points
// sandSurfaceD gives. The last two follow the heavy-mineral laminae, so they
// come after the two the laminae are made of.
const int SD_N_WN = 0, SD_N_WN2 = 1, SD_N_MID = 2, SD_N_LOBES = 3, SD_N_TANGLE = 4, SD_N_KELP = 5, SD_N_MICRO = 6,
  SD_N_LEVEL = 7, SD_N_BROAD = 8, SD_N_PALE = 9, SD_N_PEPPER = 10, SD_N_LOBE_A = 11, SD_N_LOBE_B = 12, SD_N_LOBE_C = 13,
  SD_N_DAMP = 14, SD_N_FEATHER = 15, SD_N_BITS = 16, SD_N_GRAIN = 17,
  SD_N_WRACK_LINE = 18, SD_N_WRACK_BAND = 19, SD_N_LAMINAE = 20, SD_N_PIECE = 21, SD_NN = 22;
const vec4 SD_N[SD_NN] = vec4[SD_NN](
  vec4(1.0 / 3.5, 2.0, 2.0, 1.0),      // SD_N_WN, SD_N_WN2: the laminae's wander
  vec4(1.0 / 11.0, 0.0, 0.0, 1.0),
  vec4(1.0 / 2.7, 0.0, 0.0, 3.0),      // SD_N_MID: macro colour
  vec4(1.0 / 1.3, 9.0, 9.0, 3.0),      // SD_N_LOBES: ragged swash reach
  vec4(1.0 / 0.35, 3.0, 3.0, 3.0),     // SD_N_TANGLE: kelp wrack
  vec4(1.0 / 0.22, 11.0, 11.0, 3.0),   // SD_N_KELP: kelp bits
  vec4(7.0, 3.0, 3.0, 2.0),            // SD_N_MICRO: drained micro-topography
  vec4(1.7, 5.0, 5.0, 3.0),            // SD_N_LEVEL: water level in it
  vec4(1.0 / 23.0, 3.7, 3.7, 1.0),     // SD_N_BROAD: macro colour
  vec4(1.0 / 9.0, 0.0, 0.0, 1.0),      // SD_N_PALE: pale upper back beach
  vec4(90.0, 0.0, 0.0, 1.0),           // SD_N_PEPPER: dark mineral flecks
  vec4(1.0 / 12.0, 0.0, 0.0, 1.0),     // SD_N_LOBE_A, _B, _C: swash lobes
  vec4(1.0 / 5.0, 0.0, 0.0, 1.0),
  vec4(4.0, 0.0, 0.0, 1.0),
  vec4(1.0 / 6.0, 0.0, 0.0, 1.0),      // SD_N_DAMP: damp sand's reach
  vec4(3.0, 0.0, 0.0, 1.0),            // SD_N_FEATHER: laminae edges
  vec4(7.0, 0.0, 0.0, 1.0),            // SD_N_BITS: twigs and crumbs
  vec4(40.0, 0.0, 0.0, 1.0),           // SD_N_GRAIN: drained micro-topography
  vec4(0.0, 0.0, 0.0, 1.0),            // SD_N_WRACK_LINE, _BAND: kelp wrack line
  vec4(0.0, 0.0, 0.0, 1.0),
  vec4(0.0, 0.0, 0.0, 2.0),            // SD_N_LAMINAE: heavy-mineral patches
  vec4(0.0, 0.0, 0.0, 1.0));           // SD_N_PIECE: laminae pieces
const vec4 SD_TA[${Bs.length}] = ${Pl(0)};
const vec4 SD_TB[${Bs.length}] = ${Pl(1)};
const vec4 SD_TC[${Bs.length}] = ${Pl(2)};

float sd_sat(float x) { return clamp(x, 0.0, 1.0); }
// 1 while a feature of size s (m) is resolved at sampling interval w (m).
float sd_lod(float w, float s) { return 1.0 - smoothstep(0.3, 1.2, w / s); }
vec2 sd_rot(vec2 cs, vec2 d) { return vec2(cs.x * d.x - cs.y * d.y, cs.y * d.x + cs.x * d.y); }
vec2 sd_rotT(vec2 cs, vec2 d) { return vec2(cs.x * d.x + cs.y * d.y, cs.x * d.y - cs.y * d.x); }

// ---- Hex tiling (Mikkelsen 2022, "Practical Real-Time Hex-Tiling") ----
// Three randomly offset and rotated copies of the tile blended over a
// triangle grid, so no repeat is visible.
struct SdHex { vec2 q1; vec2 q2; vec2 q3; vec2 r1; vec2 r2; vec2 r3; vec3 w; };

vec2 sd_hexUV(vec2 uv, vec2 v, int seed, out vec2 cs) {
  ivec2 iv = ivec2(v);
  float a = 6.2831853 * hash3i(ivec3(iv, seed));
  cs = vec2(cos(a), sin(a));
  vec2 cen = vec2(v.x + 0.5 * v.y, 0.8660254 * v.y) / 3.4641016;
  return sd_rot(cs, uv - cen) + cen + vec2(hash3i(ivec3(iv, seed + 1)), hash3i(ivec3(iv, seed + 2)));
}

SdHex sd_hex(vec2 uv, int seed) {
  SdHex H;
  vec2 st = uv * 3.4641016;
  vec2 sk = vec2(st.x, -0.57735027 * st.x + 1.15470054 * st.y);
  vec2 bf = floor(sk);
  vec3 t = vec3(sk - bf, 0.0);
  t.z = 1.0 - t.x - t.y;
  float s = step(0.0, -t.z);
  float s2 = 2.0 * s - 1.0;
  vec3 w = vec3(-t.z * s2, s - t.y * s2, s - t.x * s2);
  H.q1 = sd_hexUV(uv, bf + vec2(s, s), seed, H.r1);
  H.q2 = sd_hexUV(uv, bf + vec2(s, 1.0 - s), seed, H.r2);
  H.q3 = sd_hexUV(uv, bf + vec2(1.0 - s, s), seed, H.r3);
  H.w = w * w * w;
  return H;
}

// Blend weights: the hex weights, favouring the higher sample (a height blend).
vec3 sd_hexW(vec3 w, vec3 h) {
  vec3 W = w * pow(h + 0.2, vec3(3.0));
  return W / max(W.x + W.y + W.z, 1e-6);
}

// Photoscan sample, already turned into scene terms:
// alb = albedo / the set's mean (a ratio near 1), h = height (m, zero mean),
// g = surface slope (dh/dx, dh/dz), rough = the map's roughness.
struct SdTex { vec3 alb; float h; vec2 g; float rough; };

vec2 sd_slope(vec4 b) {
  vec2 n = b.rg * 2.0 - 1.0;
  float nz = sqrt(max(1.0 - dot(n, n), 0.04));
  return vec2(-n.x, n.y) / nz;
}

SdTex sd_texFS(sampler2DArray tA, sampler2DArray tB, float layer, vec2 xz, float size, float hScale, float hMean, vec3 meanLin, vec2 dx, vec2 dy, int seed) {
  vec2 uv = xz / size;
  vec2 gx = dx / size, gy = dy / size;
  SdHex H = sd_hex(uv, seed);
  vec4 a1 = textureGrad(tA, vec3(H.q1, layer), sd_rot(H.r1, gx), sd_rot(H.r1, gy));
  vec4 a2 = textureGrad(tA, vec3(H.q2, layer), sd_rot(H.r2, gx), sd_rot(H.r2, gy));
  vec4 a3 = textureGrad(tA, vec3(H.q3, layer), sd_rot(H.r3, gx), sd_rot(H.r3, gy));
  vec4 b1 = textureGrad(tB, vec3(H.q1, layer), sd_rot(H.r1, gx), sd_rot(H.r1, gy));
  vec4 b2 = textureGrad(tB, vec3(H.q2, layer), sd_rot(H.r2, gx), sd_rot(H.r2, gy));
  vec4 b3 = textureGrad(tB, vec3(H.q3, layer), sd_rot(H.r3, gx), sd_rot(H.r3, gy));
  vec3 hs = vec3(a1.a, a2.a, a3.a);
  vec3 W = sd_hexW(H.w, hs);
  SdTex o;
  o.alb = (W.x * a1.rgb + W.y * a2.rgb + W.z * a3.rgb) / meanLin;
  o.h = (dot(W, hs) - hMean) * hScale;
  o.g = W.x * sd_rotT(H.r1, sd_slope(b1)) + W.y * sd_rotT(H.r2, sd_slope(b2)) + W.z * sd_rotT(H.r3, sd_slope(b3));
  o.rough = dot(W, vec3(b1.b, b2.b, b3.b));
  return o;
}

// Height only, at an explicit mip level (vertex shader, shadow march).
float sd_texH(sampler2DArray tA, float layer, vec2 xz, float size, float hScale, float hMean, float lod, int seed) {
  SdHex H = sd_hex(xz / size, seed);
  vec3 hs = vec3(textureLod(tA, vec3(H.q1, layer), lod).a, textureLod(tA, vec3(H.q2, layer), lod).a, textureLod(tA, vec3(H.q3, layer), lod).a);
  return (dot(sd_hexW(H.w, hs), hs) - hMean) * hScale;
}

// ---- Where things are ----
struct SdCtx {
  float swashTex;   // 0 dry trampled set .. 1 swash-smoothed set
  float ripple;     // wind ripples
  float prints;     // footprints survive (above the reach of the swash)
  float marks;      // run-up marks
  float rill;       // backwash rills and rhomboid marks
  float lag;        // pebble and shell density per 9 cm cell
  float scatter;    // density of loose footprints of all ages (trampled upper beach)
  float band;       // the debris band just above the reach of the swash
  float runnel;     // cross-section of the creek runnel (1 on its bed)
  float runnelMargin; // damp sand either side of it
  vec2 down;        // unit downhill direction
  vec2 gy;          // base surface slope (dy/dx, dy/dz)
  float slope;      // |gy|
};

// The creek that cuts the bluff at z ~ -165 (geo.js) drains across the sand
// in a shallow runnel that meanders and widens toward the swash. Returns
// (bed 1 .. bank top 0, damp margin 0..1).
vec2 sd_runnel(vec2 xz, float nShore, float nToe) {
  float zc = -165.0 + 3.5 * sin(nShore / 7.0 + 1.0) + 1.6 * sin(nShore / 2.9 + 0.4);
  float hw = (0.55 + 1.1 * smoothstep(32.0, 3.0, nShore)) * (0.75 + 0.5 * vnoise2(vec2(nShore / 3.0, 7.0)));
  float d = abs(xz.y - zc) / hw + 0.3 * (vnoise2(xz * 1.3) - 0.5);
  float on = smoothstep(-0.2, -1.5, nToe) * smoothstep(-3.0, 1.0, nShore);
  return vec2(1.0 - smoothstep(0.25, 1.0, d), 1.0 - smoothstep(1.0, 1.9, d)) * on;
}

SdCtx sd_ctx(vec3 P, vec3 Nb, float nToe, float nShore) {
  SdCtx c;
  vec2 rn = abs(P.z + 165.0) < 14.0 ? sd_runnel(P.xz, nShore, nToe) : vec2(0.0);
  c.runnel = rn.x;
  c.runnelMargin = rn.y;
  float yn = P.y + 0.25 * (vnoise2(P.xz / 6.0) - 0.5);
  // The face is ~1:31 up to y ~0.45, then steepens to the berm. Swashes reach
  // 0.35-0.5 m; the damp band runs to ~1.1 m; above it the sand is dry.
  c.swashTex = smoothstep(1.05, 0.75, yn);
  c.scatter = smoothstep(0.95, 1.3, yn) * (1.0 - smoothstep(-1.2, -0.4, nToe));
  c.ripple = smoothstep(1.15, 1.45, yn) * smoothstep(0.4, 0.62, fbm2(P.xz / 9.0 + 4.0, 2)) * (1.0 - smoothstep(-3.0, -0.8, nToe));
  c.prints = smoothstep(0.58, 0.72, yn) * (1.0 - smoothstep(-1.2, -0.4, nToe));
  c.marks = smoothstep(0.5, 0.62, P.y) * smoothstep(1.15, 1.0, yn);
  c.rill = smoothstep(0.45, 0.25, P.y) * smoothstep(-0.18, 0.02, P.y);
  c.band = exp(-pow((yn - 0.78) / 0.14, 2.0)) * (0.5 + 0.5 * smoothstep(0.35, 0.6, vnoise2(vec2(P.z / 9.0, 2.0))));
  c.lag = 0.02 + 0.14 * c.band + 0.015 * c.scatter + 0.06 * smoothstep(0.2, 0.0, P.y);
  c.gy = -Nb.xz / max(Nb.y, 0.2);
  c.slope = max(length(c.gy), 0.02);
  float gl = length(Nb.xz);
  c.down = gl > 1e-4 ? Nb.xz / gl : vec2(-1.0, 0.0);
  return c;
}

// ---- Procedural relief (heights in metres; w = sampling interval) ----

// Wind ripples: ~10 cm wavelength, gentle upwind (stoss) faces and steep lee
// faces, crests that wander, fork and fade.
float sd_ripples(vec2 p, float w) {
  float lod = sd_lod(w, 0.035);
  if (lod <= 0.0) return 0.0;
  float ph = 6.2831853 * (dot(p, SD_WIND) / 0.105 + 1.7 * fbm2(p / 1.3 + 3.0, 2) + 0.35 * vnoise2(p / 0.33 + 1.0));
  float prof = sin(ph) - 0.33 * sin(2.0 * ph) + 0.1 * sin(3.0 * ph);
  float amp = 0.0024 * (0.45 + 0.55 * vnoise2(p / 0.9 + 5.0));
  return amp * prof * lod;
}

// One footprint in foot coordinates (x heel to toe, m), in units of its
// depth: a bowl, deeper under heel and ball, with a rim pushed up at the toe.
// age 0 = crisp (firm damp sand), 1 = slumped (loose dry sand).
float sd_print(vec2 q, float age) {
  float a = q.x / 0.13;
  float hw = mix(0.036, 0.052, smoothstep(-0.7, 0.3, a)) * (1.0 - 0.35 * smoothstep(0.8, 1.05, a)) * (1.0 + 0.25 * age);
  // Superellipse: blunt heel and toe rather than a pointed lens.
  vec2 e = abs(vec2(a, q.y / hw));
  float r = pow(pow(e.x, 2.6) + pow(e.y, 2.2), 0.42);
  float soft = mix(0.18, 0.55, age);
  float bowl = 1.0 - smoothstep(1.0 - soft, 1.0 + 0.2 * age, r);
  float prof = 0.8 + 0.2 * smoothstep(0.3, 0.0, abs(abs(a) - 0.6));
  float rim = exp(-pow((r - 1.1 - 0.15 * age) / (0.12 + 0.15 * age), 2.0)) * (0.25 + 0.5 * smoothstep(0.2, 0.9, a));
  return -bowl * prof + 0.35 * rim;
}

// 1 along the trails' walked band, where wind ripples are erased.
float sd_trample(vec2 p) {
  float tr = 0.0;
  for (int i = 0; i < SD_NTRAIL; i++) {
    vec4 A = SD_TA[i], B = SD_TB[i], C = SD_TC[i];
    vec2 rel = p - A.xy;
    float u = dot(rel, A.zw);
    float vv = dot(rel, vec2(-A.w, A.z)) - B.z * sin(u * 6.2831853 / B.w + C.x);
    tr = max(tr, (1.0 - smoothstep(0.25, 0.8, abs(vv))) * smoothstep(-0.3, 0.5, u) * (1.0 - smoothstep(B.x - 0.5, B.x + 0.3, u)));
  }
  return tr;
}

float sd_footprints(vec2 p, float w) {
  float lod = sd_lod(w, 0.05);
  if (lod <= 0.0) return 0.0;
  float h = 0.0;
  for (int i = 0; i < SD_NTRAIL; i++) {
    vec4 A = SD_TA[i], B = SD_TB[i], C = SD_TC[i];
    vec2 rel = p - A.xy;
    float u = dot(rel, A.zw);
    if (u < -0.3 || u > B.x + 0.3) continue;
    float k2 = 6.2831853 / B.w;
    float mc = B.z * sin(u * k2 + C.x);
    float vv = dot(rel, vec2(-A.w, A.z)) - mc;
    if (abs(vv) > 0.3) continue;
    float head = atan(B.z * k2 * cos(u * k2 + C.x));
    float kf = floor(u / B.y);
    for (int j = 0; j < 2; j++) {
      float k = kf + float(j);
      float jit = hash3i(ivec3(int(k), i, 91)) - 0.5;
      float side = mod(k + C.w, 2.0) < 1.0 ? -1.0 : 1.0;
      vec2 q = vec2(u - k * B.y - 0.05 * jit, vv - side * (0.085 + 0.02 * jit));
      float ang = head + side * 0.12 + 0.1 * jit;
      vec2 fq = sd_rotT(vec2(cos(ang), sin(ang)), q);
      h += C.z * (0.8 + 0.4 * hash3i(ivec3(int(k), i, 92))) * sd_print(fq, C.y);
    }
  }
  return h * lod;
}

// Loose footprints of every age over the trampled upper beach: at most one
// per 0.6 m cell, random heading (mostly along the beach), crisp to
// wind-softened. Returns height; 'cover' says how much of p is inside one.
float sd_scatterPrints(vec2 p, float w, float density, out float cover) {
  cover = 0.0;
  float lod = sd_lod(w, 0.05);
  if (lod <= 0.0) return 0.0;
  vec2 cc = p / 0.6;
  vec2 b = floor(cc - 0.5);
  float h = 0.0;
  for (int j = 0; j < 2; j++) for (int i = 0; i < 2; i++) {
    ivec2 ci = ivec2(b) + ivec2(i, j);
    if (hash3i(ivec3(ci, 51)) > density) continue;
    vec2 ctr = (vec2(ci) + 0.3 + 0.4 * vec2(hash3i(ivec3(ci, 52)), hash3i(ivec3(ci, 53)))) * 0.6;
    float ang = 1.5708 + 0.9 * (hash3i(ivec3(ci, 54)) - 0.5) + (hash3i(ivec3(ci, 56)) < 0.5 ? 0.0 : 3.14159);
    float age = hash3i(ivec3(ci, 55));
    vec2 q = sd_rotT(vec2(cos(ang), sin(ang)), p - ctr);
    float pr = sd_print(q, mix(0.25, 1.0, age));
    h += mix(0.018, 0.007, age) * (pr > 0.0 ? 0.5 * pr : pr);
    cover = max(cover, smoothstep(0.0, -0.4, pr));
  }
  return h * lod;
}

// Run-up marks: thin ridges of fine sand and foam residue along the highest
// reach of earlier swashes: overlapping seaward-convex scallops a few metres
// across, steep on the landward side, broken into pieces. 'dark' marks the
// heavy minerals left along them.
float sd_marks(vec3 P, SdCtx c, float w, out float dark) {
  dark = 0.0;
  float lod = sd_lod(w, 0.012);
  if (lod <= 0.0) return 0.0;
  float h = 0.0;
  for (int i = 0; i < 4; i++) {
    float fi = float(i);
    float lam = 3.0 + 2.5 * hash3i(ivec3(i, 7, 3));
    float ph = P.z / lam + fi * 1.37 + 0.4 * vnoise2(vec2(P.z / 9.0, fi));
    float scallop = 0.09 * sqrt(abs(sin(3.14159 * ph)));
    float lvl = 0.58 + 0.13 * fi + 0.1 * (vnoise2(vec2(P.z / 13.0, fi * 3.1)) - 0.5) + 0.6 * scallop;
    float dn = (P.y - lvl) / c.slope;
    float seg = smoothstep(0.45, 0.7, vnoise2(vec2(P.z / 2.5, fi * 7.7 + 1.0)));
    float ridge = dn < 0.0 ? exp(-pow(dn / 0.025, 2.0)) : exp(-pow(dn / 0.006, 2.0));
    h += 0.0018 * ridge * seg;
    dark = max(dark, ridge * seg);
  }
  dark *= lod;
  return h * lod;
}

// Lower beach face: rhomboid backwash marks (two families of low, short
// ridges about 28 deg off the fall line, irregularly spaced) and rills cut by
// the draining water, in separate patches.
float sd_backwash(vec2 p, SdCtx c, float w) {
  float lod = sd_lod(w, 0.03);
  if (lod <= 0.0) return 0.0;
  vec2 t = vec2(-c.down.y, c.down.x);
  float a = dot(p, t), d = dot(p, c.down);
  float which = smoothstep(0.4, 0.65, vnoise2(p / 3.0 + 11.0));
  float h = 0.0;
  if (which < 0.999) {
    float sc = 0.09 + 0.07 * vnoise2(p / 1.7 + 5.0);
    float rhomb = 0.0;
    for (int i = 0; i < 2; i++) {   // the two families, either side of the fall line
      float fi = float(i);
      vec2 f = c.down * 0.883 + t * (i == 0 ? 0.469 : -0.469);
      float q = dot(p, vec2(-f.y, f.x)) / sc + 1.1 * fbm2(p / 0.6 + 3.0 * fi, 2);
      float s = smoothstep(0.35, 0.7, vnoise2(vec2(dot(p, f) / 0.25, floor(q) * 1.7 + 9.0 * fi)));
      rhomb += pow(0.5 + 0.5 * cos(6.2831853 * q), 6.0) * s;
    }
    h += 0.0004 * rhomb * (1.0 - which);
  }
  if (which > 0.001) {
    float qr = a / 0.2 + 1.5 * fbm2(vec2(a / 0.8, d / 2.0) + 7.0, 2);
    float rill = pow(0.5 + 0.5 * cos(6.2831853 * qr), 4.0) * smoothstep(0.35, 0.7, vnoise2(vec2(a / 0.3, d / 0.5)));
    h -= 0.002 * rill * which;
  }
  return h * lod;
}

// Pebbles and shell bits: at most one per 9 cm cell, so one cell is enough.
// Returns height; cover (0..1) and col (linear albedo) for the shader.
float sd_pebble(vec2 p, float density, float w, out float cover, out vec3 col) {
  cover = 0.0; col = vec3(0.0);
  vec2 cc = p / 0.09;
  vec2 fc = floor(cc);
  ivec2 ci = ivec2(fc);
  if (hash3i(ivec3(ci, 31)) > density) return 0.0;
  float rr = mix(0.004, 0.017, pow(hash3i(ivec3(ci, 35)), 1.7));
  float lod = sd_lod(w, rr);
  if (lod <= 0.0) return 0.0;
  vec2 ctr = 0.28 + 0.44 * vec2(hash3i(ivec3(ci, 32)), hash3i(ivec3(ci, 33)));
  float an = 6.2831853 * hash3i(ivec3(ci, 36));
  vec2 d = sd_rotT(vec2(cos(an), sin(an)), (cc - fc - ctr) * 0.09);
  d.y /= mix(0.55, 1.0, hash3i(ivec3(ci, 37)));
  float q = length(d) / rr;
  if (q >= 1.0) return 0.0;
  float kind = hash3i(ivec3(ci, 34)), t = hash3i(ivec3(ci, 38));
  float h;
  if (kind < 0.3) {
    // Shell fragment: a thin curved plate; white, lilac or mussel blue-black.
    h = 0.0012 + 0.0022 * (1.0 - q * q);
    col = t < 0.5 ? vec3(0.62, 0.58, 0.5) : (t < 0.8 ? vec3(0.42, 0.36, 0.42) : vec3(0.05, 0.06, 0.09));
  } else {
    // Granitic pebble, partly buried: grey, pink feldspar, quartz, dark.
    h = rr * (0.75 * sqrt(1.0 - q * q) - 0.25);
    col = t < 0.35 ? vec3(0.22, 0.21, 0.2) : (t < 0.6 ? vec3(0.34, 0.2, 0.16) : (t < 0.8 ? vec3(0.55, 0.54, 0.5) : vec3(0.04, 0.04, 0.04)));
  }
  cover = (1.0 - smoothstep(0.85, 1.0, q)) * lod;
  return max(h, 0.0) * lod;
}

// ---- The walker's footprints (footprints.js) ----
// A clipmap about the camera: SD_PRINT_LEVELS layers of 1024 texels,
// SD_PRINT_TEXEL m a texel at the finest, twice that at each level up. r: the
// press's depth (x SD_PRINT_DEPTH m), g: clumps of sand thrown out of it, b:
// the rim and the clumps' height (x SD_PRINT_RIM m), a: the floor of a print
// made in wet sand. The texel at xz for sampling interval w: from the finest
// level that holds xz and resolves w, faded into the next over each level's
// outer rim and as w outgrows its texels.
vec4 sd_printTap(vec2 xz, float w) {
  if (uPrintInfo.x < 0.5) return vec4(0.0);
  float kw = log2(max(0.5 * w / SD_PRINT_TEXEL, 1.0));
  vec4 acc = vec4(0.0);
  float got = 0.0;
  for (int k = 0; k < SD_PRINT_LEVELS; k++) {
    float fk = float(k);
    vec4 L = uPrintLevel[k];
    vec2 uv = (xz - L.xy) * L.z + 0.5;
    vec2 a = abs(uv - 0.5);
    float edge = max(a.x, a.y);
    if (fk + 1.0 <= kw || L.w < 0.5 || edge > 0.495) continue;
    float f = (1.0 - smoothstep(0.42, 0.495, edge)) * min(fk + 1.0 - kw, 1.0);
    acc += (1.0 - got) * f * textureLod(uPrintMap, vec3(uv, fk), 0.0);
    got += (1.0 - got) * f;
    if (got > 0.999) break;
  }
  return acc;
}

// Height of all the procedural relief; also the run-up marks' heavy minerals
// (markDark), the pebble there (pebCover, pebCol) and the walker's prints
// (print, sd_printTap) for the shading. A foot flattens the relief it presses
// into. Every call site inlines the whole of it (a tenth of a second of
// program link each), so the fragment shader calls it from one loop.
float sd_procH(vec3 P, SdCtx c, float w, out float markDark, out float pebCover, out vec3 pebCol, out vec4 print) {
  print = sd_printTap(P.xz, w);
  float keep = 1.0 - sd_sat(print.r * 25.0);
  float h = 0.0;
  if (c.prints > 0.001) h += c.prints * sd_footprints(P.xz, w);
  float inPrint = 0.0;
  if (c.scatter > 0.001) h += c.scatter * sd_scatterPrints(P.xz, w, 0.45, inPrint);
  if (c.ripple > 0.001) h += c.ripple * (1.0 - c.prints * sd_trample(P.xz)) * (1.0 - inPrint) * sd_ripples(P.xz, w);
  markDark = 0.0;
  if (c.marks > 0.001) h += c.marks * sd_marks(P, c, w, markDark);
  if (c.rill > 0.001) h += c.rill * sd_backwash(P.xz, c, w);
  h -= 0.06 * c.runnel * c.runnel * (3.0 - 2.0 * c.runnel);
  h += sd_pebble(P.xz, c.lag, w, pebCover, pebCol);
  pebCover *= keep;
  return h * keep + print.b * SD_PRINT_RIM - print.r * SD_PRINT_DEPTH;
}

// Photoscan height at P for sampling interval w.
float sd_texHeight(vec2 xz, SdCtx c, float w) {
  if (uSandTex.x < 0.5) return 0.0;
  float lod = log2(max(w * uSandTex.y / SD_DRY_SIZE, 1.0));
  float hd = c.swashTex < 0.999 ? sd_texH(uSandA, SD_DRY, xz, SD_DRY_SIZE, SD_DRY_H, SD_DRY_HMEAN, lod, 11) : 0.0;
  float hw = c.swashTex > 0.001 ? sd_texH(uSandA, SD_WET, xz, SD_WET_SIZE, SD_WET_H, SD_WET_HMEAN, lod, 23) : 0.0;
  return mix(hd, hw, c.swashTex);
}

float sandDisplacement(vec3 P, vec3 Nb, float nToe, float nShore, float spacing) {
  SdCtx c = sd_ctx(P, Nb, nToe, nShore);
  float w = 2.0 * spacing;
  float dk, pc; vec3 pcol; vec4 pt;
  float h = sd_procH(P, c, w, dk, pc, pcol, pt) + sd_texHeight(P.xz, c, w);
  // Within the swash's reach the relief stays at or below the base surface,
  // so it never pokes through the thin swash film the ocean draws.
  return mix(h, min(h, 0.0), smoothstep(0.7, 0.55, P.y));
}

// Relief (m) the near-field patch adds above its base surface at P, for
// other modules that set things on the sand (waves' foam blobs and bubbles).
// Band-limited to 2 cm, zero outside the patch and wherever the patch is off;
// excludes the stranded-foam height (add strandedFoamHeight for that).
// nShore: landward distance from the mean waterline. Assumes open beach
// (away from the bluff toe) and the 1:31 face's slope, which is exact to a
// millimetre or so on the swash zone. Needs sandUniforms; in a vertex
// shader #define SAND_VERTEX before SAND_GLSL.
float sandReliefHeight(vec3 P, float nShore) {
  if (uSandPatch.w < 0.5) return 0.0;
  float r = length(P.xz - uSandPatch.xy);
  float fade = 1.0 - smoothstep(uSandPatch.z - 3.0, uSandPatch.z - 0.4, r);
  if (fade <= 0.0) return 0.0;
  return fade * sandDisplacement(P, normalize(vec3(-0.032, 1.0, 0.0)), -10.0, nShore, 0.01);
}

// ---- Shading (fragment shaders only) ----
#ifndef SAND_VERTEX
// Tilt normal nrm by a height field h (m) over pos, from screen derivatives
// (call in uniform control flow). Used for the sand banked against driftwood.
vec3 sandBump(vec3 pos, vec3 nrm, float h) {
  vec3 sx = dFdx(pos), sy = dFdy(pos);
  vec3 r1 = cross(sy, nrm), r2 = cross(nrm, sx);
  float det = dot(sx, r1);
  vec3 grad = sign(det) * (dFdx(h) * r1 + dFdy(h) * r2);
  vec3 nn = abs(det) * nrm - grad;
  float l = length(nn);
  return l > 1e-12 ? nn / l : nrm;
}

struct SandOut {
  vec3 albedo;
  float rough;
  vec3 N;          // shading normal (world)
  float wet;       // sandWetness-based wetness 0..1
  float water;     // standing water film on the surface (backwash), 0..1
  float mirror;    // weight of the planar mirror in the specular
  float f0;        // Fresnel reflectance at normal incidence
  float shadow;    // micro-relief sun shadow (1 = lit)
  float h;         // relief height (m), for debugging
};

// Foam stranded by the backwash on the sand (waves' wv_foamAt, which
// strandedFoam and strandedFoamHeight of SWASH_GLSL wrap): x coverage and
// y freshness at Pb, as strandedFoam gives them; close up, where
// sandSurfaceD shades foam shadows, also z its height (m) at Pb and w 5 cm
// toward the sun, as strandedFoamHeight gives them. Pb: the shaded point on
// the swash model's ground (x, sandSwashGround, z); Nb, foot as for
// sandSurfaceD. Call in uniform control flow (it takes screen derivatives).
// The three evaluations share one call site in a loop of run-time length:
// each inlined copy of wv_foamAt costs the program link about 0.1 s.
vec4 sandFoam(vec3 Pb, vec3 Nb, float shoreT, float foot) {
  float fw = sqrt(length(dFdx(Pb.xz)) * length(dFdy(Pb.xz)));
  vec2 Ld = uSunDir.xz / max(length(uSunDir.xz), 1e-6);
  vec2 gy = -Nb.xz / max(Nb.y, 0.2);
  vec3 toSun = vec3(Ld.x, dot(gy, Ld), Ld.y) * 0.05;
  int n = uSandTex.z < 0.5 && uSunDir.y > -0.02 && shoreT > -0.5 && foot < 0.005 ? 3 : 1;
  vec4 r = vec4(0.0);
  for (int j = 0; j < n; j++) {
    vec4 f = wv_foamAt(j == 2 ? Pb + toSun : Pb, shoreT, j == 0 ? fw : 0.0, false);
    // TODO: replace with wv_foamHeight(f) from swash.glsl.js
    float h = 0.03 * f.x * (0.35 + 0.65 * f.z) * (0.4 + 0.6 * f.y);   // as strandedFoamHeight
    if (j == 0) r.xy = f.xy; else if (j == 1) r.z = h; else r.w = h;
  }
  return r;
}

// Bubble relief of stranded foam (m), for the shading normal.
float sandFoamHeight(vec4 foam) { return 0.004 * foam.x * (0.5 + 0.5 * foam.y); }

// dx, dy: screen derivatives of P.xz; foot: pixel footprint (m). Taking them
// as arguments lets callers branch around this function. Nt is the normal
// the sand's relief is shaded on: Nb tilted by larger shapes the base mesh
// does not have (sand banked against driftwood); zones and the shadow march
// keep to the base surface Nb.
// foam: sandFoam(), taken outside because it needs screen derivatives;
// sandFoamHeight() gives the height to fold into Nt.
SandOut sandSurfaceD(vec3 P, vec2 dx, vec2 dy, float foot, vec3 Nb, vec3 Nt, float baseY, float nToe, float nShore, float shoreT, vec4 foam) {
  SandOut o;
  float lite = uSandTex.z;
  // The base surface as the swash model has it, and P lifted with it.
  float dyS = sandSwashGround(vec3(P.x, baseY, P.z)) - baseY;
  vec3 Pb = vec3(P.x, baseY + dyS, P.z);
  vec3 Ps = P + vec3(0.0, dyS, 0.0);
  SdCtx c = sd_ctx(Pb, Nb, nToe, nShore);

  float fb[SD_NN];
  float wn = 0.0;   // the heavy-mineral laminae's wavy across-shore coordinate (below)
  for (int k = 0; k < SD_NN; k++) {
    if (k == SD_N_LAMINAE) wn = nShore + 1.2 * (fb[SD_N_WN] - 0.5) + 0.6 * sin(P.z / 5.0 + fb[SD_N_WN2] * 4.0);
    vec2 q = k == SD_N_WRACK_LINE ? vec2(P.z / 25.0, 4.0)
           : k == SD_N_WRACK_BAND ? vec2(P.z / 9.0, 1.0)
           : k == SD_N_LAMINAE ? vec2(P.z / 7.0, wn / 3.0)
           : k == SD_N_PIECE ? vec2(P.z / 3.0 + 0.4 * wn, floor(wn * 0.9) * 3.7)
           : P.xz * SD_N[k].x + SD_N[k].yz;
    fb[k] = fbm2(q, int(SD_N[k].w));
  }

  // Macro colour: broad patches and the pale wind-sorted upper back beach.
  float broad = fb[SD_N_BROAD];
  float mid = fb[SD_N_MID];
  vec3 dry = C_SAND_DRY * (0.9 + 0.12 * broad + 0.08 * (mid - 0.5) * 2.0);
  dry = mix(dry, C_SAND_PALE, 0.35 * smoothstep(2.2, 3.0, Pb.y) * fb[SD_N_PALE]);
  vec3 wetC = C_SAND_WET * (0.88 + 0.2 * broad + 0.1 * (mid - 0.5));

  // Photoscan detail, faded to its mean once a pixel covers several cm.
  vec3 ratio = vec3(1.0);
  vec2 gT = vec2(0.0);
  float hT = 0.0, texRough = 0.83;
  float texW = uSandTex.x * (1.0 - lite) * (1.0 - smoothstep(0.05, 0.14, foot));
  if (texW > 0.0) {
    SdTex td = SdTex(vec3(1.0), 0.0, vec2(0.0), 0.83), tw = SdTex(vec3(1.0), 0.0, vec2(0.0), 0.9);
    if (c.swashTex < 0.999) td = sd_texFS(uSandA, uSandB, SD_DRY, P.xz, SD_DRY_SIZE, SD_DRY_H, SD_DRY_HMEAN, SD_DRY_MEAN, dx, dy, 11);
    if (c.swashTex > 0.001) tw = sd_texFS(uSandA, uSandB, SD_WET, P.xz, SD_WET_SIZE, SD_WET_H, SD_WET_HMEAN, SD_WET_MEAN, dx, dy, 23);
    float m = c.swashTex;
    ratio = mix(vec3(1.0), mix(td.alb, tw.alb, m), texW);
    gT = mix(td.g, tw.g, m) * texW;
    hT = mix(td.h, tw.h, m);
    texRough = mix(td.rough, tw.rough, m);
  }
  // Recolour: the photo's brightness with a little of its own tint.
  float lr = dot(ratio, vec3(0.2126, 0.7152, 0.0722));
  vec3 tint = mix(vec3(lr), ratio, 0.35);
  dry *= tint;
  wetC *= tint;

  // Salt and pepper: black biotite and hornblende flecks.
  float fineLod = sd_lod(foot, 0.03);
  float pepper = smoothstep(0.8, 0.93, fb[SD_N_PEPPER]) * fineLod;
  dry = mix(dry, C_SAND_HEAVY * 0.6, pepper * mix(0.5, 0.25, texW));
  dry *= 1.0 - 0.06 * (1.0 - fineLod) * (1.0 - texW);

  // Wetness: the swash, the saturated zone below the water line, and damp
  // sand below the last high water.
  // The swash does not stop on a contour: its tongues and the cusps make the
  // reach ragged and lobed. Away from the moving film (which the ocean draws,
  // so its edge must match), read the wetness a little higher or lower.
  // (Both reads from one sandWetness call site.)
  float lobes = 0.07 * abs(sin(P.z / 4.2 + 3.0 * fb[SD_N_LOBE_A])) + 0.035 * abs(sin(P.z / 1.6 + 2.5 * fb[SD_N_LOBE_B])) - 0.06
              + 0.035 * (fb[SD_N_LOBES] - 0.5) + 0.012 * (fb[SD_N_LOBE_C] - 0.5);
  float film = 0.0;
  for (int k = 0; k < 2; k++) {
    float wk = sandWetness(Ps - vec3(0.0, float(k) * lobes, 0.0), shoreT);
    film = k == 0 ? wk : min(wk, 0.995);
    if (film >= 0.999 || shoreT <= -0.5) break;
  }
  float under = smoothstep(0.15, -0.05, P.y);
  float damp = smoothstep(1.15, 0.6, Pb.y + 0.2 * (fb[SD_N_DAMP] - 0.5));
  float wet = max(max(film, under), max(0.75 * damp, max(0.6 * smoothstep(0.0, 0.5, c.runnel), 0.5 * c.runnelMargin)));
  vec3 sand = mix(dry, wetC, wet);

  // Heavy-mineral laminae: thin dark wavy bands on the lower foreshore, a
  // few metres long, left by the backwash.
  float face = smoothstep(0.08, 0.3, Pb.y) * smoothstep(1.0, 0.6, Pb.y);
  float lam = abs(fract(wn * 0.9) - 0.5);
  float hmPatch = smoothstep(0.55, 0.8, fb[SD_N_LAMINAE]);
  // Pieces a few metres long with feathered edges, not continuous lines.
  float piece = smoothstep(0.35, 0.65, fb[SD_N_PIECE]);
  float feather = 0.08 + 0.12 * fb[SD_N_FEATHER];
  float streak = (1.0 - smoothstep(0.02, feather, lam)) * face * hmPatch * piece * sd_lod(foot, 0.3);
  float streakAvg = 0.08 * face * hmPatch * (1.0 - sd_lod(foot, 0.3));
  // Fine laminae inside the bands, a few mm apart, where they are resolved.
  float fineLam = (1.0 - smoothstep(0.1, 0.3, abs(fract(wn * 9.0) - 0.5))) * sd_lod(foot, 0.02);
  sand = mix(sand, C_SAND_HEAVY, max(streak * (0.3 + 0.3 * fineLam), streakAvg));

  // Procedural relief: its height and slope (forward differences) at P, and
  // close up, for the micro shadows, its height at five points 2.4-38 cm
  // toward the sun: the low sun drops ripple, footprint and lump shadows
  // several centimetres long. One sd_procH call site, in a loop of run-time
  // length (so the compiler keeps a single copy).
  float h0 = 0.0, hx = 0.0, hz = 0.0;
  vec2 gP = vec2(0.0);
  float markDark = 0.0, pebCover = 0.0;
  vec3 pebCol = vec3(0.0);
  vec4 print = vec4(0.0);
  float shadow = 1.0;
  float shW = 1.0 - smoothstep(0.004, 0.012, foot);
  int nRelief = foot < 0.06 && lite < 0.5 ? (shW > 0.0 && uSunDir.y > -0.02 ? 8 : 3) : 0;
  vec2 Ld = uSunDir.xz / max(length(uSunDir.xz), 1e-6);
  float LdY = dot(c.gy, Ld);
  float rise = uSunDir.y / max(length(uSunDir.xz), 1e-3) - LdY;
  float e = clamp(foot, 0.002, 0.03);
  for (int j = 0; j < nRelief; j++) {
    float d = 0.012 * exp2(float(j - 2));   // j >= 3: 2.4, 4.8 ... 38 cm
    vec3 Q = j == 0 ? Pb : j == 1 ? Pb + vec3(e, c.gy.x * e, 0.0) : j == 2 ? Pb + vec3(0.0, c.gy.y * e, e) : Pb + vec3(Ld.x, LdY, Ld.y) * d;
    float w = j < 3 ? foot : 0.3 * d;
    float dk, pc; vec3 pcol; vec4 pt;
    float hq = sd_procH(Q, c, w, dk, pc, pcol, pt);
    if (j == 0) { h0 = hq; markDark = dk; pebCover = pc; pebCol = pcol; print = pt; }
    else if (j == 1) hx = hq;
    else if (j == 2) hz = hq;
    else {
      hq += sd_texHeight(Q.xz, c, w);
      float above = h0 + hT + d * rise - hq;
      shadow = min(shadow, sd_sat(0.5 + above / (0.002 + 0.0093 * d)));
    }
  }
  if (nRelief > 0) gP = vec2(hx - h0, hz - h0) / e;
  sand = mix(sand, C_SAND_HEAVY * 0.6, 0.25 * markDark * c.marks);

  // The walker's footprints: in dry sand the damper sand from under the
  // surface, in the press and in the clumps thrown out of it; the floor of a print in wet
  // sand, where the water the foot squeezed out wells back in (darker, with
  // a sheen); and about a fresh step in wet sand its dilatancy halo (the
  // sheared grains' packing opens and draws the surface water into the
  // pores, so the sand pales for a second or two until the water returns).
  float pale = 0.0, printWet = 0.0;
  if (uPrintInfo.x > 0.5) {
    float ramp = 1.0;
    for (int i = 0; i < SD_PRINT_RECENT; i++) {
      if (float(i) >= uPrintInfo.y) break;
      vec4 A = uPrintRecent[i], B = uPrintRecentB[i];
      vec2 d = P.xz - A.xy;
      float halo = 1.0 - smoothstep(0.9, 1.6, length(vec2(dot(d, A.zw), dot(d, vec2(-A.w, A.z))) / B.yz));
      pale = max(pale, B.w * halo * smoothstep(0.0, 0.12, B.x) * (1.0 - smoothstep(0.7, 2.5, B.x)));
      ramp = min(ramp, mix(1.0, smoothstep(0.5, 2.2, B.x), halo));
    }
    pale *= smoothstep(0.4, 0.8, wet);
    printWet = print.a * ramp;
    float turned = max(print.g, sd_sat(print.r * 4.0)) * (1.0 - wet);   // damper sand from under the dry skin
    sand *= (1.0 + 0.45 * pale) * (1.0 - 0.22 * printWet) * (1.0 - 0.12 * turned);
    wet = max(wet * (1.0 - 0.5 * pale), printWet);
  }

  // Kelp wrack along the last high-tide line: small dark tangles, not a band.
  float wrackLine = 1.25 + 0.2 * (fb[SD_N_WRACK_LINE] - 0.5);
  float wrackBand = exp(-pow((Pb.y - wrackLine) / 0.12, 2.0)) * smoothstep(0.45, 0.7, fb[SD_N_WRACK_BAND]);
  float tangle = smoothstep(0.7, 0.82, fb[SD_N_TANGLE]);
  float wrack = wrackBand * tangle * sd_lod(foot, 0.15);
  sand = mix(sand, C_WRACK, wrack * 0.8 + wrackBand * 0.06 * (1.0 - sd_lod(foot, 0.15)));
  // Twigs and wood crumbs on the back beach near the bluff toe.
  float debrisZone = smoothstep(-14.0, -3.0, nToe);
  float bits = smoothstep(0.9, 0.95, fb[SD_N_BITS]) * sd_lod(foot, 0.08);
  sand = mix(sand, C_ROCK_DARK * 0.7, bits * debrisZone * 0.6);
  // Pebbles and shells, darker when wet.
  sand = mix(sand, pebCol * mix(1.0, 0.55, wet), pebCover);
  // Kelp bits in the debris band above the swash.
  float kelpBits = smoothstep(0.76, 0.86, fb[SD_N_KELP]) * c.band * sd_lod(foot, 0.06);
  sand = mix(sand, C_WRACK * 0.8, kelpBits * 0.85);

  // Foam stranded by the backwash: white and fresh, then yellow-grey as it
  // dissolves, with a faint shadow along its lacy edges.
  float fc = foam.x, ff = foam.y;
  sand *= 1.0 - 0.15 * fc * (1.0 - fc);
  sand = mix(sand, mix(vec3(0.55, 0.52, 0.45), vec3(0.8, 0.79, 0.76), ff), fc);

  // Water held in the surface after the backwash: a near mirror that breaks
  // up as it drains (grain tops, pebbles and ridges dry first). Under the
  // moving swash film the ocean draws the water surface itself.
  float underFilm = step(0.999, film);
  // A thin sheet of creek water runs down the runnel's bed.
  float fresh = max(smoothstep(0.5, 0.95, film) * (1.0 - underFilm), smoothstep(0.7, 0.92, c.runnel));
  float sat = smoothstep(0.3, 0.5, film) * (1.0 - underFilm);
  // The drying front is ragged: drainage varies over decimetres to metres.
  // Water stays longest in hollows and troughs; crests and grains dry first.
  // The swash-smoothed face is nearly flat, so give it the few-mm
  // micro-topography real drained sand has.
  float micro = 0.0016 * (fb[SD_N_MICRO] - 0.5) + 0.0008 * (fb[SD_N_GRAIN] - 0.5);
  float level = mix(-0.0035, 0.0045, fresh) + 0.003 * (fb[SD_N_LEVEL] - 0.5);
  float cover = smoothstep(-0.0012, 0.0012, level - (hT + h0 + micro)) * smoothstep(0.0, 0.2, fresh);
  cover = mix(cover, fresh * fresh * (3.0 - 2.0 * fresh), smoothstep(0.004, 0.03, foot));
  cover *= (1.0 - pebCover * (1.0 - fresh)) * (1.0 - fc);

  // Roughness: dry grains, damp, saturated (a soft dull sheen), water film.
  float rough = clamp(0.93 + 0.4 * (texRough - 0.83), 0.85, 1.0);
  rough = mix(rough, 0.8, 0.6 * damp * (1.0 - film));
  rough = mix(rough, 0.55, sat);
  rough = mix(rough, 0.6, under * (1.0 - film));
  rough = mix(rough, 0.04 + 0.14 * (1.0 - fresh), cover);
  rough = mix(rough, 0.55, underFilm);
  rough = mix(rough, mix(0.7, 0.35, ff), fc);
  rough = mix(mix(rough, 0.97, pale), 0.5, printWet * (1.0 - cover));

  // Shading normals: the sand's own relief; the water film follows only the
  // broader bed forms.
  // Bubble-scale relief on stranded foam (a few mm), close up only.
  float fl = sd_lod(foot, 0.004);
  if (foam.x > 0.01 && fl > 0.0) {
    float eb = 0.0015;
    vec2 q = P.xz * 260.0;
    vec3 b = vec3(0.0);   // here, eb along x, eb along z
    for (int k = 0; k < 3; k++) b += vec3(equal(ivec3(k), ivec3(0, 1, 2))) * vnoise2(q + vec2(k == 1 ? eb * 260.0 : 0.0, k == 2 ? eb * 260.0 : 0.0));
    gP += vec2(b.y - b.x, b.z - b.x) / eb * 0.0007 * foam.x * fl;
  }
  // The water also carries the waves' close-range ripples (the sheen the
  // backwash leaves shimmers as they die out in it).
  vec2 bs = Nt.xz / max(Nt.y, 0.2);
  vec3 rs = rippleSample(P.xz, dx, dy);
  vec3 Ns = normalize(vec3(bs.x - gT.x - gP.x, 1.0, bs.y - gT.y - gP.y));
  vec3 Nw = normalize(vec3(bs.x - 0.6 * gP.x - 0.15 * gT.x - rs.y, 1.0, bs.y - 0.6 * gP.y - 0.15 * gT.y - rs.z));
  o.N = normalize(mix(Ns, Nw, cover));

  // Micro shadows (the relief's, marched above), and stranded foam's: it
  // stands up to 3 cm proud, and one test 5 cm toward the sun (sandFoam's
  // heights) gives the shadow it drops beside its edges and into its holes.
  if (nRelief > 3) {
    if (film > 0.45 && shoreT > -0.5 && foot < 0.005)
      shadow = min(shadow, sd_sat(0.5 + (h0 + hT + foam.z + 0.05 * rise - foam.w) / 0.004));
    shadow = mix(1.0, shadow, shW * (1.0 - cover));
  }

  o.albedo = sand;
  o.rough = rough;
  o.wet = wet;
  o.water = cover;
  o.mirror = max(cover, 0.5 * sat);
  // Fresh foam bubbles glint in the low sun.
  o.f0 = max(mix(mix(0.04, 0.02, max(cover, sat)), 0.005, underFilm), 0.04 * fc * ff);
  // Submerged sand has water, not air, above it: no gloss and no mirror
  // (sandF0Chunk turns the Fresnel rise off too); the ocean draws the
  // water's own surface. So too seen from above: in the shallows the sand's
  // sheen toward grazing caught the low sun beside the glitter path, and
  // the water-column tint turned it lime green; where the swash model's
  // table ends, the sheen's step showed through as a straight-edged patch.
  if (P.y < uSandUnderwater) { o.f0 = 0.0; o.mirror = 0.0; }
  else {
    float dry = 1.0 - sd_submerged(P);
    o.f0 *= dry;
    o.mirror *= dry;
  }
  o.shadow = shadow;
  o.h = hT + h0;
  return o;
}

#endif

// The patch draws the sand inside its hand-over radius; the terrain skips
// those fragments. The patch keeps a margin beyond these limits (see
// sandPatch.js), so the two always overlap rather than leave a gap.
bool sandPatchOwns(vec3 P, float nToe, float headland, float rock) {
  if (uSandPatch.w < 0.5) return false;
  vec2 d = P.xz - uSandPatch.xy;
  return dot(d, d) < uSandPatch.z * uSandPatch.z && nToe < -0.35 && headland < 0.2 && rock < 0.01;
}
#endif
`,Ni=a=>`
material.specularColor = vec3(${a});
material.specularColorBlended = vec3(${a});
material.specularF90 = clamp(${a} / 0.005, 0.0, 1.0);`,Wi=(a,e,t)=>`
if (${a} > 0.001) radiance = mix(radiance, mirrorRadiance(${e}, ${t}, material.roughness), ${a});`,Bi=`outgoingLight = min(outgoingLight, vec3(3.0e4));
#include <opaque_fragment>`;var rs=ko+`
#ifndef BEACH_MIRROR
#define BEACH_MIRROR
uniform sampler2D uMirrorTex;      // rgb premultiplied radiance, a coverage; mipmapped
uniform ivec4 uMirrorDepth;        // mirror camera depth, in the data atlas: block x, y, then the depth map's width, height
                                   // (wetReflection.js packs four depths along x into each texel)
uniform mat4 uMirrorViewProj;
uniform mat4 uMirrorInvViewProj;
uniform vec4 uMirrorParams;        // x on, y radians per texel, z top mip, w haze distance (m)
uniform samplerCube uMirrorSky;
uniform vec3 uMirrorSkyInfo;       // x 1 = cube bound, y x-flip, z top mip

vec3 mirrorSky(vec3 d, float rough) {
  d.y = max(d.y, 0.005);
  d = normalize(d);
  if (uMirrorSkyInfo.x > 0.5) return textureLod(uMirrorSky, vec3(uMirrorSkyInfo.y * d.x, d.y, d.z), rough * uMirrorSkyInfo.z).rgb;
  return mix(vec3(0.6, 0.5, 0.4), vec3(0.07, 0.14, 0.33), pow(d.y, 0.45));
}

// Depth-march steps (define before including to change; 0 treats every
// reflected object as distant).
#ifndef MR_STEPS
#define MR_STEPS 2
#endif
vec2 mr_uv(vec4 clip) { return clip.xy / clip.w * 0.5 + 0.5; }
bool mr_out(vec2 uv) { return any(lessThan(uv, vec2(0.0))) || any(greaterThan(uv, vec2(1.0))); }

// The mirror's depth at texel ij.
float mr_depth(ivec2 ij) { return texelFetch(uDataAtlas, uMirrorDepth.xy + ivec2(ij.x >> 2, ij.y), 0)[ij.x & 3]; }

// Inverse distance along R from P to what the mirror saw around uv (0 for
// sky). The depth texture can only be read nearest, which made the reflection
// jump in blocks a mirror texel wide; this blends the four nearest texels'
// hits bilinearly instead (inverse distance, so sky texels blend in smoothly).
float mr_hitInv(vec3 P, vec3 R, vec2 uv) {
  vec2 sz = vec2(uMirrorDepth.zw);
  vec2 f = uv * sz - 0.5, i = floor(f), w = f - i;
  float acc = 0.0;
  for (int k = 0; k < 4; k++) {
    ivec2 o = ivec2(k & 1, k >> 1);
    ivec2 ij = clamp(ivec2(i) + o, ivec2(0), ivec2(sz) - 1);
    float d = mr_depth(ij);
    if (d >= 0.999999) continue;
    vec4 hw = uMirrorInvViewProj * vec4(vec3((vec2(ij) + 0.5) / sz, d) * 2.0 - 1.0, 1.0);
    acc += (o.x == 1 ? w.x : 1.0 - w.x) * (o.y == 1 ? w.y : 1.0 - w.y) / max(dot(hw.xyz / hw.w - P, R), 0.05);
  }
  return acc;
}

vec3 mirrorRadiance(vec3 P, vec3 N, float roughness) {
  vec3 V = normalize(cameraPosition - P);
  vec3 R = reflect(-V, N);
  // A normal tilted far enough sends the ray into the sand; graze instead.
  R.y = max(R.y, 0.004);
  R = normalize(R);
  vec3 sky = mirrorSky(R, roughness);
  if (uMirrorParams.x < 0.5) return sky;

  vec4 c = uMirrorViewProj * vec4(R, 0.0);
  if (c.w <= 1e-6) return sky;
  vec2 uv = mr_uv(c);
  float t = 1e5;
  for (int i = 0; i < MR_STEPS; i++) {
    if (mr_out(uv)) break;
    float inv = mr_hitInv(P, R, uv);
    if (inv <= 1e-5) break;
    t = max(1.0 / inv, 0.05);
    vec4 c2 = uMirrorViewProj * vec4(P + R * t, 1.0);
    if (c2.w <= 1e-6) break;
    uv = mr_uv(c2);
  }
  if (mr_out(uv)) return sky;

  // Blur: the reflection lobe's width at the hit, as seen by the mirror camera.
  float a = roughness * roughness;
  float lobe = 0.9 * a + 0.0015;
  float eye = length(cameraPosition - P);
  float ang = lobe * t / (t + eye);
  float lod = clamp(log2(max(ang / uMirrorParams.y, 1.0)), 0.0, uMirrorParams.z);
  vec4 m = textureLod(uMirrorTex, uv, lod);
  // Marine haze along the reflected path, toward the horizon sky.
  float haze = (1.0 - exp(-t / uMirrorParams.w)) * m.a;
  vec3 hz = mirrorSky(vec3(R.x, 0.03, R.z), 0.6);
  return mix(m.rgb, hz * m.a, haze) + sky * (1.0 - m.a);
}
#endif
`;import*as Ce from"./vendor/three-0.187.0/three.module.js";import*as Rt from"./vendor/three-0.187.0/three.module.js";var Go=a=>Number.isInteger(a)?a.toFixed(1):String(a);var Gi=`
precision highp float;
precision highp int;
precision highp sampler2D;
precision highp samplerCube;
`,Nl=`
#ifndef BEACH_WATER_COLUMN
#define BEACH_WATER_COLUMN
uniform vec3 uUwC;  // beam extinction per metre
uniform vec3 uUwKd; // diffuse attenuation per metre
vec3 wv_bedLight(float z) {
  return mix(vec3(1.0), 0.85 * exp(-uUwKd * max(z, 0.0) * 1.2), smoothstep(0.02, 0.1, z));
}
vec3 wv_beam(float distanceInWater) { return exp(-uUwC * distanceInWater); }
vec3 wv_columnTau(float z, float cosT) { return wv_bedLight(z) * wv_beam(z / max(cosT, 0.25)); }
float wv_columnMean(vec3 tau) { return dot(tau, vec3(0.25, 0.45, 0.3)); }
#endif
`,Wl=`
uniform vec4 uWaveWind[${wl}];   // kx, kz, omega, amplitude (m)
uniform vec4 uWindChop;              // x: depth limit (the chop's height at most 0.4 x depth, as 1/m) (windRipples.js)
uniform vec4 uWindSea[${xo}];      // the wind sea (windRipples.js): kx, kz, omega, slope amplitude
uniform vec4 uWindSeaTail[${xo+2>>1}];   // components i.. and the capillary tail: slope variance, upwind minus crosswind (two entries per vec4)
uniform vec2 uWindDir;
uniform vec4 uWindParams;   // gust depth, slick floor, -, U10 (windRipples.js)
const float WV_FADE0 = 1.0, WV_FADE1 = 2.2;   // wv_resolved's fade (rad per sample)

// The footprint of one sample: dx, dy are the steps to the next sample
// across and down (screen derivatives of the world point, or a grid's
// spacing). Its narrowest width: no direction samples a wave more finely
// than half of it.
float wv_footprintNarrow(vec2 dx, vec2 dy) {
  return abs(dx.x * dy.y - dx.y * dy.x) / max(max(length(dx), length(dy)), 1e-6);
}
// Its extent along a unit horizontal axis u and across it (x, y): at a
// grazing view, long along the line of sight and narrow across it.
vec2 wv_footprintAxes(vec2 dx, vec2 dy, vec2 u) {
  vec2 v = vec2(-u.y, u.x);
  return vec2(abs(dot(dx, u)) + abs(dot(dy, u)), abs(dot(dx, v)) + abs(dot(dy, v)));
}

// Fraction of a wave component that the sampling resolves, from its phase
// change per sample step (radians) along the two footprint axes. It fades
// between 1 and 2.2 rad, wavelengths of about 6 and 3 samples. (Bruneton,
// Neyret & Holzschuch 2010 faded from 2.5 to 1 sample per wavelength; here,
// with plane waves and no supersampling, 1.5-3 rad drew the shortest
// ripples as crisp straight lines crossing in a fabric, and their
// highlights shimmered as pixel-sized speckle.)
float wv_resolved(vec2 k, vec2 dx, vec2 dy) {
  float pd = max(abs(dot(k, dx)), abs(dot(k, dy)));
  return 1.0 - smoothstep(WV_FADE0, WV_FADE1, pd);
}

float wv_shortPhase(vec4 c, vec2 p, float t, int i) {
  return dot(c.xy, p) - c.z * t + 6.2831853 * hash2i(ivec2(i, 173));
}
`,Bl=Wl+`
float wv_chopAtten(WvWave w) { return smoothstep(0.2, 2.5, w.h) * min(1.0, uWindChop.x * w.h) * (1.0 - 0.8 * w.surf); }

// Short wind waves riding on the swell: (eta, d/dx, d/dz, unresolved slope
// variance). dx, dy: footprint of one sample (pixel or grid cell).
vec4 wv_wind(vec2 p, float t, float atten, vec2 dx, vec2 dy) {
  vec4 r = vec4(0.0);
  for (int i = 0; i < ${wl}; i++) {
    vec4 c = uWaveWind[i];
    float vis = wv_resolved(c.xy, dx, dy);
    float ph = dot(c.xy, p) - c.z * t + 6.2831853 * hash2i(ivec2(i, 71));
    float a = c.w * atten;
    r.x += a * vis * sin(ph);
    r.yz += a * vis * cos(ph) * c.xy;
    r.w += (1.0 - vis * vis) * 0.5 * a * a * dot(c.xy, c.xy);
  }
  return r;
}

`,Gs=Bl+Ta+`
uniform vec4 uCoastStrip; // viewer xz, first profile z, active
uniform vec2 uCoastRows[${Jo}]; // shore x, shallow-water delay (s)
WvField wv_localField(vec2 p) {
  WvField f = wv_field(p);
  vec2 hi = uWaveGrid.xy + (uWaveGridN - 1.0) * uWaveGrid.z;
  vec2 outside = max(uWaveGrid.xy - p, p - hi);
  float edge = max(outside.x, outside.y);
  if (edge <= 0.0) return f;
  // Use the mesh's own rasterized bed instead of 50 m cells along other
  // beaches. Keep the fallback near the map limits and beyond them.
  vec2 margin = min(p - uHeightBounds.xy, uHeightBounds.zw - p);
  float weight = smoothstep(0.0, 40.0, edge) * smoothstep(0.0, 60.0, min(margin.x, margin.y));
  if (weight <= 0.0) return f;
  vec2 uv = (p - uHeightBounds.xy) / (uHeightBounds.zw - uHeightBounds.xy);
  f.g = mix(f.g, textureLod(uHeightMap, uv, 0.0).r, weight);
  float radius = length(p - uCoastStrip.xy);
  if (radius >= 480.0 || uCoastStrip.w < 0.5) return f;
  float j = clamp((p.y - uCoastStrip.z) / ${Go(mo)}, 0.0, ${Go(Jo-1)} - 0.001);
  vec2 a = uCoastRows[int(j)], b = uCoastRows[int(j) + 1];
  vec2 row = mix(a, b, fract(j));
  float q = clamp(1.0 + (p.x - row.x) / 160.0, 0.0, 1.0);
  float k = weight * (1.0 - smoothstep(240.0, 480.0, radius));
  float slope = 2.0 * q * row.y / 160.0;
  f.T += k * row.y * q * q;
  f.gT += k * vec2(slope, (q*q*(b.y-a.y) - slope*(b.x-a.x)) / ${Go(mo)});
  return f;
}

// Outside the transport solve the fallback has no breaker history.
// A long wave there can otherwise drop below the bed and expose a sheet
// of tinted sand. Limit it by depth and feed the existing roller and wake.
WvWave wv_localWave(WvField f, vec2 p, float t) {
  WvWave w = wv_wave(f, p, t);
  vec2 hi = uWaveGrid.xy + (uWaveGridN - 1.0) * uWaveGrid.z;
  vec2 outside = max(uWaveGrid.xy - p, p - hi);
  float edge = max(outside.x, outside.y);
  if (edge > 0.0 && w.h > 0.0) {
    float blend = smoothstep(0.0, 40.0, edge);
    float limit = WV_GAMMA_B * w.h;
    float broken = blend * smoothstep(0.75, 1.15, w.H / max(limit, 0.01));
    float scale = mix(1.0, min(1.0, limit / max(w.H, 0.001)), blend);
    w.H *= scale;
    w.eta *= scale;
    w.grad *= scale;
    w.Hw = mix(w.Hw, min(w.Hw, limit), blend);
    w.brk = max(w.brk, broken);
    w.passed = max(w.passed, broken);
    w.fresh = max(w.fresh, broken);
    w.surf = max(w.surf, broken);
  }
  return w;
}

// Split part of the offshore swell variance among oblique waves. Their
// different speeds move the patches of reinforcement along each crest.
// Keep the refracted record intact over the bars and in the surf zone.
// Returns height, slope and unresolved slope variance, like wv_wind.
vec4 wv_crossSwell(vec2 p, float t, float h, vec2 dx, vec2 dy, out float primary) {
  float spread = 0.78 * smoothstep(4.5, 13.0, h);
  primary = sqrt(1.0 - spread * spread);
  if (spread == 0.0) return vec4(0.0);
  // Period (s), offset from incident direction (degrees), initial phase.
  const vec3 trains[6] = vec3[6](
    vec3(16.8, -23.0, 2.31), vec3(14.2,  11.0, 5.64),
    vec3(13.1,  -9.0, 0.52), vec3(12.4,  19.0, 3.76),
    vec3(11.5, -16.0, 4.88), vec3(10.1,  31.0, 1.23));
  // Hs = 4 sigma, each sinusoid contributes amplitude squared / 2.
  float a = spread * uWaveTide.z * ${Go(Ja/(4*Math.sqrt(3)))};
  vec2 d = uWaveDir.xy;
  vec4 sum = vec4(0.0);
  for (int i = 0; i < 6; ++i) {
    float omega = 2.0 * WV_PI / trains[i].x;
    float angle = radians(trains[i].y);
    vec2 k = (omega * omega / WV_G) * (cos(angle) * d + sin(angle) * vec2(-d.y, d.x));
    float phase = dot(k, p) - omega * t + trains[i].z;
    float vis = wv_resolved(k, dx, dy);
    if (vis > 0.0) sum.xyz += a * vis * vec3(sin(phase), cos(phase) * k);
    sum.w += 0.5 * a * a * (1.0 - vis * vis) * dot(k, k);
  }
  return sum;
}

// Whitewater roller: where it sits on a crest (0..1).
float wv_roller(WvWave w) {
  // Starts at the lip when the crest breaks and spreads down the face and
  // back over the crest as the bore forms. Its size follows the crest's
  // own height, not the wavelength: a roller lies about 1.5 H down the
  // front face as it forms and ~2.5 H on a settled bore (Svendsen 1984;
  // Duncan 1981), never more than the face, and ~0.4-0.8 H back over the
  // crest. (Sized by the wavelength, a 1 m wave on a 13 s swell carried a
  // roller ~20 m long, a big wave's curtain.) In phase units of L.
  float front = min((1.5 + 1.0 * w.collapse) * w.H / w.L, w.delta * (0.12 + 1.15 * w.collapse)) + 0.003;
  float back = (0.4 + 0.4 * w.collapse) * w.H / w.L + 0.003;
  return w.brk * smoothstep(-front, -0.75 * front, w.v) * (1.0 - smoothstep(0.3 * back, back, w.v));
}

// --- Foam of the broken crests (crest.js FOAM) ---
// Each is the whiteness of the air a broken crest entrains with part of the
// energy it dissipates (wv_entrainedAir, wv_foamWhite); the sea state sets
// the crests' heights and so how much.

// The foam pattern's mean coverage at density 0.05, 0.1, .. 0.8 (measured
// over the resolved pattern below: its lace and billows thresholded at
// 1 - dens, with the thin foam's opacity), and its inverse: the density
// whose pattern covers c, so the foam drawn covers what the air's whiteness
// says, near and far.
const float WV_FOAM_PAT[16] = float[16](0.0, 0.0005, 0.005, 0.021, 0.051, 0.098, 0.159, 0.220, 0.278, 0.346, 0.459, 0.636, 0.826, 0.934, 0.978, 1.0);
float wv_foamDens(float c) {
  if (c <= 0.0) return 0.0;
  c = min(c, 1.0);
  for (int i = 1; i < 16; i++)
    if (c <= WV_FOAM_PAT[i]) return 0.05 * (float(i) + (c - WV_FOAM_PAT[i - 1]) / max(WV_FOAM_PAT[i] - WV_FOAM_PAT[i - 1], 1e-6));
  return 0.8;
}
float wv_foamCover(float dens) {
  float x = clamp(dens / 0.05 - 1.0, 0.0, 15.0);
  int i = int(min(floor(x), 14.0));
  return mix(WV_FOAM_PAT[i], WV_FOAM_PAT[i + 1], x - float(i));
}

// The beach's foam density for the approved look's density d (at the
// default sea) and the supply S (uWaveTide.w, 1 at the default sea): the
// pattern thresholded at it covers less where S < 1 (d S) and overlaps more
// where S > 1 (1 - (1 - d)^S). How opaque the foam that is drawn looks stays
// the approved look's (its opacity follows d, not this; see the pattern
// below): less supply leaves fewer, smaller pieces of the same foam, not
// fainter foam.
float wv_beachFoam(float d) {
  float S = uWaveTide.w;
  return S >= 1.0 ? 1.0 - pow(max(1.0 - d, 0.0), S) : d * S;
}

// Air (m^3 per m^2) the crest that last passed here left, age s ago, from
// its plume pl (wv_entrainedAir): (the plume still rising out, as seen
// through the surf's turbid water down to its mean depth and back; the
// residual foam the air that surfaced made, a share YIELD fed as the plume
// degasses and decaying over LIFE).
vec2 wv_trailAir(vec2 pl, float age) {
  float tb = max(pl.y, 0.05), tf = WV_FOAM_LIFE, d = tf - tb;
  float eb = exp(-age / tb), ef = exp(-age / tf);
  float res = abs(d) > 0.05 ? tf * (ef - eb) / d : age / tf * ef;
  return pl.x * vec2(eb * exp(-2.0 * WV_SURF_C * pl.y * WV_FOAM_RISE), WV_FOAM_YIELD * res);
}

// Foam density of the sea's broken crests at p, age s after the last crest
// passed: the roller, the crest's trail, the residual foam on the water, and
// the feather of a crest top starting to spill. roller: wv_roller (with the
// foam's ragged phase); plume, raft: mean-1 patchiness.
// The residual foam is what the bores carry in (wv_carriedFoam: the flux
// made where the sea's crests broke seaward of p, each part decayed over
// its travel time to p), spread over the water at the bores' speed here
// (1 / |grad T|); a bore that is breaking here (fresh) adds the residual
// of its own plume as it degasses (wv_trailAir). A depth-limited bore that
// broke further out makes no more of its own: on a small sea little is made
// out on the bars, so little arrives.
float wv_seaFoam(WvField f, WvWave w, vec2 p, float roller, float age, float plume, float raft) {
  // The roller, (1.5 + collapse) H long (wv_roller).
  float rollW = wv_foamWhite(wv_rollerAir(w.H, wv_plunge(f.S, w.H, w.ps), 1.5 + w.collapse));
  vec2 tr = w.passed * wv_trailAir(wv_entrainedAir(w.Hw, w.h, wv_plunge(f.S, w.Hw, w.ps)), age);
  float inside;
  vec4 sh = wv_shore(p.y, inside);
  float carried = wv_carriedFoam(inside > 0.5 ? max(sh.x - f.T, 0.0) : 1e4) * length(f.gT);
  float rafts = (tr.y * w.fresh + carried) * raft;
  float trail = 1.0 - (1.0 - wv_foamWhite(tr.x * plume)) * (1.0 - wv_foamWhite(rafts));
  float feather = smoothstep(0.86, 1.0, w.b) * (1.0 - w.brk) * (1.0 - smoothstep(0.0, 0.03, abs(w.v + 0.01)));
  return wv_foamDens(max(max(roller, feather) * rollW, trail));
}

// Lumpy height of the aerated roller (m) at p; octaves finer than the
// sample spacing sp fade out (the vertex grid must not alias them).
float wv_rollerLift(vec2 p, float t, float roller, float H, float sp) {
  if (roller < 0.01) return 0.0;
  float d = 1.0 - smoothstep(0.08, 0.2, sp);
  float n = 0.6 * vnoise3(vec3(p * 0.9, t * 0.6)) + 0.4 * mix(0.5, vnoise3(vec3(p * 2.3, t * 0.9 + 3.0)), d);
  return roller * min(H, 1.2) * (0.06 + 0.22 * n);
}

struct WvFilm {
  float on;     // 1 on the sandy beach's swash zone
  float zeta;   // swash edge elevation (m above MSL)
  float tau;    // s since the crest carrying the film reached the waterline
  float R;      // that crest's highest reach (m above MSL)
  float Rprev;  // the other of the two latest crests' reach
  float tUp;    // rise time (s)
  float dur;    // swash duration (s)
  float thick;  // film thickness over this ground (m), 0 if dry
  float strand; // foam this crest strands here as the film drains (density)
  float rise;   // vertical rise of its swash, backwash low to peak (m)
  float uncover;   // s after its arrival when the draining edge uncovers this ground
  float tauPrev;   // the previous crest's swash: s since its arrival ...
  float durPrev;   // ... and its duration (s)
  float m;         // index of the crest whose film this is
};

WvFilm wv_film(vec2 p, float g, float t) {
  WvFilm r;
  float tide = uWaveTide.x;
  r.on = 0.0; r.thick = 0.0; r.zeta = tide - 1.0; r.tau = 0.0; r.R = 0.0; r.Rprev = 0.0; r.tUp = 1.0; r.dur = 2.0; r.strand = 0.0;
  r.rise = 0.0; r.uncover = 0.0; r.tauPrev = 1e3; r.durPrev = 1.0; r.m = 0.0;
  if (g < tide - 1.5) return r;
  float inside;
  vec4 sh = wv_shore(p.y, inside);
  if (inside < 0.5 || abs(p.x - sh.w) > 150.0) return r;
  float since = wv_shoreSince(sh, p.y, t);
  float m = floor(wv_crestCount(since).x);
  // A straight beach's contours are straight, and every edge below follows
  // one. The face is not that smooth: ridges and runnels of a few
  // centimetres a few metres long (cusps, swash bars) lobe the edges the
  // same way for every crest. Edges are tested against that ground.
  float gm = g + 0.05 * (0.6 * vnoise3(vec3(p.y / 3.3, p.x / 1.6, 31.7)) + 0.4 * vnoise3(vec3(p.y / 1.1, p.x / 0.7, 35.1)) - 0.5);
  // The film here is the newest swash that covers this ground: a new bore
  // runs up over the last one's backwash only as far as its own edge, and
  // above that the older film still drains (wv_foamAt's rule). The next
  // crest, still on its way to the waterline (tau < 0), already covers the
  // ground below its front, which climbs at the uprush's starting rate to
  // the backwash low it reaches at tau = 0. Picking one crest per
  // along-shore position, or letting the arriving crest cover everything
  // below that low at once, switched the whole cross-shore band at the z
  // where the crest arrived: a ruled line across the swash. Where none
  // covers it, the highest edge (the dry sand's limits).
  // (One call site in a loop: each inlined wv_crestSwash costs link time.)
  // (c and cn are set on every path: an uninitialised struct here showed
  // as rectangles of garbage.)
  WvSwash c = WvSwash(m, 0.0, 0.0, 1.0, 0.0, 0.0, 0.0, 0.0, 0.0, 1.0, 2.0);   // replaced in the loop's first pass
  WvSwash cn = c;
  float tau = 0.0, e = -1e3, tauN = 1e3;
  bool found = false;
  // (A bound the compiler cannot see, so it keeps one copy of the body.)
  int nk = uWaveSeaGrid.w > 0.5 ? 4 : 0;
  for (int k = 0; k < nk; k++) {
    WvSwash ck = wv_crestSwash(sh, m + 1.0 - float(k));
    float tk = since - ck.t;
    float ek = wv_swashEdge(ck, tk);
    if (tk < 0.0) ek += 2.0 * (ck.R - ck.lo) / ck.tUp * tk;
    // A bore's front is ragged: tongues and bays a metre or so across (a
    // few centimetres of elevation on this gentle face), a pattern per crest.
    if (tk < ck.tUp) ek += 0.1 * (0.6 * vnoise3(vec3(p * vec2(0.55, 0.4), ck.m * 3.1)) + 0.4 * vnoise3(vec3(p * 1.6, ck.m * 3.1 + 9.0)) - 0.5) * (1.0 - smoothstep(0.0, ck.tUp, tk));
    if (found) { cn = ck; tauN = tk; break; }
    // The latest crest to arrive (k = 1) still stands at its backwash low
    // after its swash; older ones count while their swash runs. That low
    // is the level the next crest's front reaches at its arrival, so the
    // hand-over is continuous.
    bool live = k <= 1 || tk < ck.dur;
    if (live && gm < ek) { c = ck; tau = tk; e = ek; cn = ck; found = true; }
    else if (live && k >= 1 && ek > e) { c = ck; tau = tk; e = ek; cn = ck; }
  }
  tau = max(tau, 0.0);
  r.R = wv_swashPeak(c);
  r.Rprev = wv_swashPeak(cn);
  r.tauPrev = tauN; r.durPrev = cn.dur;
  r.tau = tau; r.tUp = c.tUp; r.dur = c.dur; r.m = c.m;
  r.rise = c.R - c.lo;
  r.uncover = g < r.R ? wv_swashUncover(c, g) : c.tUp;
  vec2 tm = vec2(c.tUp, c.dur);
  // Foam gathering on the draining film where this crest will strand it
  // (strandedFoam in swash.glsl.js takes over once the sand is uncovered).
  if (tau > c.tUp && g < r.R)
    r.strand = wv_strandDensity(wv_strandParams(p.y, c.m, c.H0), r.R, g, p, c.m) * smoothstep(c.tUp, c.tUp + 1.5, tau);
  r.zeta = e;
  r.on = 1.0;
  r.thick = wv_filmThick(e - gm, tau, tm);
  return r;
}

// The water surface the ocean's vertex grid draws at p, for grid spacing sp
// (m): swell, wind waves and the roller's lift, or the swash film. Shared by
// the ocean's vertex shaders and the ripple environment pass, whose copy
// places the waterline when the camera is at or under the surface.
struct WvSurface {
  float longRise;  // filtered swell above the mean (m)
  float y;       // surface height (m above MSL); below the ground where dry
  float g;       // ground
  vec2 grad;     // slope of the swell and wind waves
  float roller;  // whitewater roller (0..1)
  float film;    // 1 on the swash film
  float wet;     // 1 where there is water (sea or film) above the ground
};

// f, w, fm: the wave state at p (wv_field, wv_wave, wv_film).
WvSurface wv_surface(vec2 p, float t, float sp, WvField f, WvWave w, WvFilm fm) {
  // Fade geometric swell where the grid cannot resolve it (normals keep it).
  float fade = clamp(w.L / (5.0 * sp) - 1.0, 0.0, 1.0);
  float atten = wv_chopAtten(w);
  WvSurface s;
  s.longRise = 0.0; s.y = w.level; s.g = f.g; s.grad = vec2(0.0); s.roller = 0.0; s.film = 0.0;
  if (w.h > 0.0) {
    vec2 dx = vec2(1.5 * sp, 0.0), dy = vec2(0.0, 1.5 * sp);
    float primary;
    vec4 crossSea = wv_crossSwell(p, t, w.h, dx, dy, primary);
    vec4 wind = wv_wind(p, t, atten, dx, dy);
    s.longRise = w.eta * fade * primary + crossSea.x;
    float roller = wv_roller(w);
    s.y += s.longRise + wind.x;
    s.y += wv_rollerLift(p, t, roller, w.H, sp) * fade;
    s.grad = w.grad * fade * primary + crossSea.yz + wind.yz;
    s.roller = roller;
  }
  s.wet = w.h > 0.0 && s.y > f.g ? 1.0 : 0.0;
  if (fm.on > 0.5) {
    // Keep the swash band just above the sand so the fragment shader's
    // per-pixel test, not the triangle, decides where the film ends.
    if (fm.thick > 0.0) { s.y = max(s.y, f.g + fm.thick + 0.015); s.film = 1.0; s.wet = 1.0; }
    else if (f.g < max(fm.R, fm.Rprev) + 0.3) s.y = max(s.y, f.g + 0.012);
  }
  return s;
}

// The ground's slope at p, over 1.5 m (the swash film's tilt).
vec2 wv_groundGrad(vec2 p) {
  vec2 e = vec2(0.75, 0.0);
  return vec2(wv_ground(p + e.xy) - wv_ground(p - e.xy), wv_ground(p + e.yx) - wv_ground(p - e.yx)) / 1.5;
}

// Film or sea on top (0 sea, 1 film): the two are shaded differently, so the
// switch is blended over a few centimetres of height with a ragged edge (as a
// hard switch it drew a ruled line along each incoming bore's front).
float wv_filmShare(vec2 p, float t, float seaY, float filmY, float lobeN) {
  return smoothstep(-0.015, 0.015, filmY - seaY + 0.16 * (lobeN - 0.5) + 0.02 * (vnoise3(vec3(p * 1.7, t * 0.5)) - 0.5));
}

// The short wind sea (windRipples.js) at p: its height and resolved slope,
// and the slope covariance the pixel cannot resolve (xx, zz, xz, world).
struct WvShort { float h; vec2 slope; vec3 cov; float kCut; };

// Gusts (x) and slicks (y) as factors on the short waves' slopes: gusts
// roughen the sea in broad patches elongated along the wind and drifting
// with it; slicks smooth it in broad, soft-edged bands over about a quarter
// of it and leave the rest the clean surface Cox & Munk measured.
vec2 wv_windPatches(vec2 p, float t) {
  vec2 wd = uWindDir, wn = vec2(-wd.y, wd.x);
  vec2 q = vec2(dot(p, wd), dot(p, wn));   // along, across the wind (m)
  float gust = 1.0 + uWindParams.x * (vnoise3(vec3((q - vec2(2.5 * t, 0.0)) / vec2(60.0, 25.0), 4.0)) - 0.5);
  float slick = mix(uWindParams.y, 1.0, smoothstep(0.2, 0.4, vnoise3(vec3((q - vec2(0.4 * t, 0.0)) / vec2(90.0, 30.0), 9.0))));
  return vec2(gust, slick);
}

// Slope factor on a component of wavenumber k from the patches g. Ripples
// shorter than a few centimetres grow and die within seconds (viscous decay
// 1 / (2 nu k^2): 1.3 s at 1 cm, 32 s at 5 cm, 2 min at 10 cm), so a passing
// gust raises only them; a slick damps the 1-30 cm waves and leaves the
// longer ones.
float wv_patchFactor(float k, vec2 g) {
  return mix(1.0, g.x, smoothstep(63.0, 209.0, k)) * mix(1.0, g.y, smoothstep(10.0, 30.0, k));
}

// Filtered by the footprint dx, dy into normals and roughness (Bruneton,
// Neyret & Holzschuch 2010): each component fades out of the slope as the
// pixel stops resolving it, and its slope variance moves into the
// covariance along its direction. The components run long to short; once
// even the footprint's narrowest width cannot resolve one, it and the rest
// of the spectrum come from a table (upwind and crosswind) and the loop
// ends. atten: 0..1 from the water depth, breaking and the swell (the
// caller). kCut: the wavenumber where the resolved band stops.
WvShort wv_short(vec2 p, float t, float atten, vec2 dx, vec2 dy) {
  vec2 g = wv_windPatches(p, t);
  // Advect a small, smooth phase displacement with the surface drift.
  // Sharing it across bands keeps the height and shading in step.
  vec2 q = p - uWindDir * (0.03 * uWindParams.w * t);
  p += 0.22 * (vec2(vnoise2(q * 0.64), vnoise2(q * 0.87 + 19.2)) - 0.5);
  WvShort r;
  r.h = 0.0; r.slope = vec2(0.0); r.cov = vec3(0.0);
  float hmin = 0.5 * wv_footprintNarrow(dx, dy);
  float kMax = WV_FADE1 / max(hmin, 1e-6);
  int n = uWindSeaTail[0].x > 0.0 ? ${xo} : 0;   // (a bound the compiler cannot see: one copy of the body)
  int i = 0;
  for (; i < n; i++) {
    vec4 c = uWindSea[i];
    float kk = length(c.xy);
    if (kk > kMax) break;
    vec2 kd = c.xy / kk;
    float s = c.w * atten * wv_patchFactor(kk, g);
    float vis = wv_resolved(c.xy, dx, dy);
    if (vis > 0.0) {
      float ph = wv_shortPhase(c, p, t, i);
      r.slope += vis * s * cos(ph) * kd;
      r.h += vis * s / kk * sin(ph);
    }
    r.cov += (1.0 - vis * vis) * 0.5 * s * s * vec3(kd * kd, kd.x * kd.y);
  }
  vec4 tv = uWindSeaTail[i >> 1];
  vec2 tl = (i & 1) == 0 ? tv.xy : tv.zw;
  r.kCut = i < n ? length(uWindSea[i].xy) : 436.0;
  float m = atten * wv_patchFactor(r.kCut, g);
  vec2 wd = uWindDir;
  float an = wd.x * wd.x - wd.y * wd.y;
  r.cov += m * m * 0.5 * vec3(tl.x + tl.y * an, tl.x - tl.y * an, 2.0 * tl.y * wd.x * wd.y);
  return r;
}
`,Os=`
#ifndef BEACH_NEAR_PATCH
#define BEACH_NEAR_PATCH
uniform vec4 uNearPatch;   // camera x, z (m), the detail's weight (0..1), 1 while the patch is drawn
const float WV_NEAR_R0 = 4.5, WV_NEAR_R1 = 6.5, WV_NEAR_RD = 7.0, WV_NEAR_R = 7.3;   // m
const float WV_NEAR_PUSH = 0.006;   // m
float wv_nearR(vec2 p) { return length(p - uNearPatch.xy); }
// How far the grid is moved away from the patch (m).
float wv_nearPush(vec2 p) { return uNearPatch.w * WV_NEAR_PUSH * (1.0 - smoothstep(WV_NEAR_RD, WV_NEAR_R, wv_nearR(p))); }
// The weight of the patch's own detail: full inside R0, none from R1.
float wv_nearFade(vec2 p) { return uNearPatch.z * (1.0 - smoothstep(WV_NEAR_R0, WV_NEAR_R1, wv_nearR(p))); }
#endif
`,Gl=`
// wf: the film's share (wv_filmShare); gradF: the ground's slope where
// wf > 0; dx, dy: the footprint of one sample; eye: the camera's x, z.
WvShort wv_nearShort(vec2 p, float t, float longRise, WvWave w, WvFilm fm, float g, float wf, vec2 gradF, float roller, vec2 dx, vec2 dy, vec2 eye) {
  float ripF = 0.0, ripS = 0.0;
  if (wf > 0.0) {
    float upr = 1.0 - smoothstep(0.0, fm.tUp, fm.tau);
    ripF = 0.08 + 0.3 * upr;
  }
  // The swell modulates the short waves: steeper and rougher on its crests
  // and forward faces, smoother in the troughs. Centimetre to decimetre
  // ripples do not feel the bottom until it is a few centimetres down, so
  // they reach the water's edge. The forward face (w.v < 0) is 1.1, the back
  // 0.9, eased over a tenth of a wavelength at the crest and the trough: as
  // a step it put a seam in the near patch's height along both lines.
  float face = 1.0 - 0.1 * (2.0 * smoothstep(-0.309, 0.309, sin(6.2832 * w.v)) - 1.0);
  // Offshore the small waves ride the combined swell. Using the primary
  // phase alone paints continuous bright bands even on unresolved waves.
  float offshore = smoothstep(4.5, 13.0, w.h);
  float rough = 1.0 + 0.16 * clamp(longRise / max(uWaveTide.z, 0.01), -1.25, 1.25);
  if (offshore > 0.0) rough += 0.34 * (vnoise3(vec3((p - uWindDir * (t * 2.5)) / vec2(140.0, 95.0), 33.0)) - 0.5);
  float modulation = mix(mix(0.65, 1.35, w.top) * face, rough, offshore);
  if (wf < 1.0) ripS = (1.0 - 0.5 * w.surf) * smoothstep(0.02, 0.25, w.h) * modulation;
  float ripAtten = mix(ripS, ripF, wf);
  // Near the camera the ripples ride on the water's flow (swash edge
  // kinematics, orbital and bore velocity) and roughen where it is fast or
  // turbulent. The procedural ripples are a sum of plane waves: boosted
  // much, they read as a regular grid, so they roughen only a little with
  // the flow.
  float nearF = uRippleFlow * (1.0 - smoothstep(35.0, 80.0, length(p - eye)));
  vec3 flow = vec3(0.0);
  if (nearF > 0.0) {
    if (wf > 0.0) flow += wf * rp_filmFlow(p, fm, g, gradF);
    if (wf < 1.0) flow += (1.0 - wf) * rp_seaFlow(w, roller);
    flow *= nearF;
  }
  ripAtten *= (1.0 + min(0.25 * length(flow.xy) + 0.6 * flow.z, 0.8));
  return rp_flowRipples(p, t, ripAtten, dx, dy, flow.xy);
}
`,Kh=`
uniform float uNearGridSp;   // the ocean grid's spacing near the camera (m)
float wv_nearSurface(vec2 p, float t, float sp, WvField f, WvWave w, WvFilm fm, vec2 eye, out WvSurface s) {
  s = wv_surface(p, t, uNearGridSp, f, w, fm);
  float y = s.y;
  if (s.film > 0.5) y += rippleHeightLod(p, uNearGridSp);
  float k = wv_nearFade(p);
  if (k <= 0.0) return y;
  WvSurface sf = wv_surface(p, t, sp, f, w, fm);
  float d = sf.y + rippleHeightLod(p, sp) - y;
  if (sf.wet > 0.5) {
    // The film's share as OCEAN_FRAG finds it, at this spacing.
    float atten = wv_chopAtten(w);
    float roller = wv_roller(w);
    float lobeN = wv_edgeLobes(p, t);
    vec2 dx = vec2(sp, 0.0), dy = vec2(0.0, sp);
    float seaY = w.h > 0.0 ? w.level + w.eta + wv_wind(p, t, atten, dx, dy).x + wv_rollerLift(p, t, roller, w.H, sp) - wv_seaLobe(lobeN, w.h) : -1e3;
    float filmY = fm.thick > 0.0 ? f.g + fm.thick : -1e3;
    float wf = wv_filmShare(p, t, seaY, filmY, lobeN);
    d += wv_nearShort(p, t, sf.longRise, w, fm, f.g, wf, wf > 0.0 ? wv_groundGrad(p) : vec2(0.0), roller, dx, dy, eye).h;
  }
  return y + k * d;
}
`,Oi=Gi+_a+Gs+to+Os+`
uniform vec2 uOrigin;
attribute float aSpacing;
varying vec3 vWorld;
#ifdef OCEAN_UNDER
varying vec4 vUnder;   // slope x, z of the swell and wind waves, roller, water depth (m)
#endif

void main() {
  vec2 p = position.xz + uOrigin;
  float t = uWaveTime;
  WvField f = wv_localField(p);
  WvWave w = wv_localWave(f, p, t);
  WvSurface s = wv_surface(p, t, aSpacing, f, w, wv_film(p, f.g, t));
  float y = s.y;
  if (s.film > 0.5) y += rippleHeightLod(p, aSpacing);
  vWorld = vec3(p.x, y, p.y);
#ifdef OCEAN_UNDER
  vUnder = vec4(s.grad, s.roller, s.wet > 0.5 ? y - s.g : -1.0);
  if (uNearPatch.w > 0.5) vWorld.y += wv_nearPush(p);
#else
  if (uNearPatch.w > 0.5) vWorld.y -= wv_nearPush(p);
#endif
  gl_Position = projectionMatrix * viewMatrix * vec4(vWorld, 1.0);
}
`,Ii=Gi+_a+Gs+to+Hs+_i+Os+Gl+Kh+`
uniform vec2 uNearOrigin;
attribute float aSpacing;
varying vec3 vWorld;
#ifdef OCEAN_UNDER
varying vec4 vUnder;
#endif

void main() {
  vec2 p = position.xz + uNearOrigin;
  float t = uWaveTime;
  WvField f = wv_localField(p);
  WvWave w = wv_localWave(f, p, t);
  WvSurface s;
  float y = wv_nearSurface(p, t, aSpacing, f, w, wv_film(p, f.g, t), cameraPosition.xz, s);
  vWorld = vec3(p.x, y, p.y);
#ifdef OCEAN_UNDER
  vUnder = vec4(s.grad, s.roller, s.wet > 0.5 ? y - s.g : -1.0);
#endif
  gl_Position = projectionMatrix * viewMatrix * vec4(vWorld, 1.0);
}
`,Xh=Gi+_a+Gs+to+Hs+_i+Os+Gl+Kh+`
uniform vec4 uNearLensTile;   // corner x, z (m), texel (m), -
uniform vec2 uNearOrigin;
uniform vec2 uNearWarp;       // the patch's spacing at its centre (m) and its warp's scale A (m)
void main() {
  vec2 p = uNearLensTile.xy + gl_FragCoord.xy * uNearLensTile.z;
  float t = uWaveTime;
  vec2 o = (p - uNearOrigin) / uNearWarp.y;
  float sp = uNearWarp.x * sqrt(1.0 + max(o.x * o.x, o.y * o.y));
  WvField f = wv_localField(p);
  WvWave w = wv_localWave(f, p, t);
  WvSurface s;
  gl_FragColor = vec4(wv_nearSurface(p, t, sp, f, w, wv_film(p, f.g, t), uNearPatch.xy, s), 0.0, 0.0, 1.0);
}
`,Ui=Gi+Nl+_a+Sa+rs+Gs+to+Hs+Os+`
uniform float uHasHeightMap;   // 1 once the terrain has built shared.uHeightMap
uniform vec3 uSunDir;
uniform vec3 uSunColor;
uniform samplerCube uSkyCube;
uniform float uHasSky;
uniform float uSkyFlip;
uniform float uWaveDebug;               // 1: crest bands and breaking state; 2: swash film; 3: foam coverage; 4: whitecaps
uniform vec4 uWhitecap;     // the wind's whitecaps (windRipples.js): coverage W, cell (m), slot (s), drift (m/s)
varying vec3 vWorld;

vec3 wv_sky(vec3 d) {
  d.y = max(d.y, 0.002);
  d = normalize(d);
  if (uHasSky > 0.5) return textureLod(uSkyCube, vec3(uSkyFlip * d.x, d.y, d.z), 0.0).rgb;
  float up = d.y;
  vec3 c = mix(vec3(0.62, 0.5, 0.38), vec3(0.07, 0.14, 0.33), pow(up, 0.45));
  float sd = max(dot(d, normalize(uSunDir)), 0.0);
  return c + vec3(2.2, 1.15, 0.4) * pow(sd, 8.0) * exp(-3.0 * up);
}

// One point of the open sky for the sea's diffuse light (Esky), kept off the
// key light's disc. The disc's light is already the direct term, and a point
// sample that lands on it (the Moon crossing 45 degrees due east, say) would
// light the whole sea as if all the sky were as bright as the disc. Within 4
// degrees of the key light the sample steps 7 degrees to the side.
vec3 wv_skyOpen(vec3 d) {
  vec3 L = normalize(uSunDir);
  d = normalize(d);
  if (dot(d, L) > 0.9976) d = normalize(d + 0.12 * normalize(cross(L, vec3(0.31, 0.2, 0.93))));
  return wv_sky(d);
}

// The sky a rough surface reflects around R (R.y >= 0), blurred over the
// spread of reflected directions. cov: the pixel's unresolved slope
// covariance (xx, zz, xz, world). A facet tilted by s along the reflection's
// azimuth turns it by 2 s in elevation, but tilted across it, by only 2 s
// sin(e) in azimuth at elevation e (Bruneton, Neyret & Holzschuch 2010,
// section 5): over a low sea the blur is a vertical streak, twelve times
// taller than wide at 20 m from a standing eye. Five taps along the
// elevation, Gaussian-weighted over +-1.5 sigma, each blurred by the cube's
// mip level to the larger of the azimuth spread and half the tap spacing.
// (A level of l spreads a texel by 2^(l-1) under the bilinear tent.)
vec3 wv_skyRough(vec3 R, vec3 cov) {
  if (uHasSky < 0.5) return wv_sky(R);
  vec2 u = R.xz / max(length(R.xz), 1e-4);
  float sAlong = sqrt(max(u.x * u.x * cov.x + u.y * u.y * cov.y + 2.0 * u.x * u.y * cov.z, 0.0));
  float sAcross = sqrt(max(u.y * u.y * cov.x + u.x * u.x * cov.y - 2.0 * u.x * u.y * cov.z, 0.0));
  float sigE = 2.0 * sAlong, sigA = 2.0 * sAcross * max(R.y, 0.02);
  float texel = 1.5708 / float(textureSize(uSkyCube, 0).x);
  // Lifted off the horizon as the rough sea's masking does (the facets the
  // eye sees lean toward it).
  vec3 d = normalize(vec3(R.x, max(R.y, 0.002) + 0.5 * sAlong, R.z));
  if (sigE < 2.0 * texel) return textureLod(uSkyCube, vec3(uSkyFlip * d.x, d.y, d.z), max(log2(2.0 * max(sigE, sigA) / texel), 0.0)).rgb;
  float lod = max(log2(2.0 * max(sigA, 0.375 * sigE) / texel), 0.0);
  vec3 up = normalize(vec3(0.0, 1.0, 0.0) - d.y * d);
  vec3 c = vec3(0.0);
  for (int j = -2; j <= 2; j++) {
    float o = 0.75 * float(j);
    vec3 e = normalize(d + o * sigE * up);
    e.y = max(e.y, 0.002);
    c += exp(-0.5 * o * o) * textureLod(uSkyCube, vec3(uSkyFlip * e.x, e.y, e.z), lod).rgb;
  }
  return c / 3.1626;
}

${_i}
${Gl}

// The wind's whitecaps (windRipples.js WHITECAP): foam whiteness 0..1 at p,
// which the foam pattern draws as coverage. The sea is cut into cells along
// and across the wind (uWhitecap.y m), drifting with the surface. In each
// cell's slots of uWhitecap.z s (staggered per cell) a whitecap breaks with
// a probability set so that the mean coverage is uWhitecap.x = W(U10): an
// ellipse of semi-axes ${ct.AXES.join(" and ")} of the cell (along, across the wind) at
// a random place, whose foam grows over the first ${ct.GROW} of the slot and
// shrinks linearly to nothing by its end (a ragged edge that keeps its area
// on average), fading from a white stage A to the patchy foam of stage B
// (whiteness 1 - ${ct.FADE} age). Beyond the footprint fw (m) it is the mean.
float wv_whitecap(vec2 p, float t, float fw) {
  if (uWhitecap.x <= 0.0) return 0.0;
  vec2 wd = uWindDir, wn = vec2(-wd.y, wd.x);
  vec2 q = vec2(dot(p, wd) - uWhitecap.w * t, dot(p, wn)) / uWhitecap.y;
  ivec2 ic = ivec2(floor(q));
  vec2 fr = fract(q);
  float s = t / uWhitecap.z + hash3i(ivec3(ic, 601));
  float slot = floor(s), age = s - slot;
  float c = 0.0;
  if (hash3i(ivec3(ic.x * 7 + int(slot) * 131, ic.y, 607)) < uWhitecap.x / ${Go(ct.MEAN_AREA)}) {
    // Centre: anywhere the ragged ellipse stays inside its cell.
    vec2 ax = vec2(${ct.AXES.map(Go).join(", ")});
    vec2 o = 0.5 + (vec2(hash3i(ivec3(ic, int(slot) + 613)), hash3i(ivec3(ic, int(slot) + 617))) - 0.5) * (0.98 - 2.2 * ax);
    vec2 d = (fr - o) / ax;
    float r2 = dot(d, d) + 0.35 * (vnoise3(vec3(q * 4.0, slot)) - 0.5);
    float size = min(age / ${Go(ct.GROW)}, 1.0) * (1.0 - age);
    float e = 0.04 + fw / uWhitecap.y;
    c = (1.0 - smoothstep(size - e, size + e, r2)) * (1.0 - ${Go(ct.FADE)} * age);
  }
  return mix(c, uWhitecap.x, smoothstep(0.1, 0.3, fw / uWhitecap.y));
}

// Billowy foam height in [0,1] and its gradient (per metre).
float wv_foamH1(vec2 q, float t, float hi) {
  float a = vnoise3(vec3(q * 1.9, t * 0.45));
  float b = vnoise3(vec3(q * 4.7 + 7.0, t * 0.7));
  float c = vnoise3(vec3(q * 11.0 + 3.0, t));
  return 0.55 * a * a * (3.0 - 2.0 * a) + 0.3 * b + 0.15 * c * hi;
}
vec3 wv_foamHeight(vec2 q, float t, float aa) {
  float hi = 1.0 - aa;
  float e = 0.05;
  float h = wv_foamH1(q, t, hi);
  return vec3(h, (wv_foamH1(q + vec2(e, 0.0), t, hi) - h) / e, (wv_foamH1(q + vec2(0.0, e), t, hi) - h) / e) * vec3(1.0, 0.12, 0.12);
}
// The foam pattern, thresholded at 1 - density: lace on the billows (height
// h) at the warped point wq, the billows alone where the foam is solid.
float wv_foamPat(vec2 wq, float h, float breakup, float solid) {
  float lace = wv_lace(wq, 7) * (0.35 + 0.8 * h) * (0.4 + 0.8 * breakup);
  lace = max(lace, 0.8 * wv_lace(wq * 2.3 + 13.0, 11) * h * breakup);
  return mix(lace, h, solid);
}
// The narrowest a foam edge is drawn (m): bubbles a few millimetres across,
// the edge a few of them.
const float WV_FOAM_EDGE = 0.05;
// The width of the swash film's meniscus at its contact line (m).
const float WV_MENISCUS = 0.01;

// Glitter: a pixel sees a countable number of the unresolved ripples'
// facets aimed between the sun and the eye, so the sun's lobe arrives as
// points, densest at the glitter path's heart and sparse at its edges,
// converging to the smooth lobe where a pixel holds many (Zirr & Kaplanyan
// 2016; Deliot & Belcour 2023). Returns the pixel's count over its mean
// (mean 1). aimed: the expected count per square metre.
// The counts live in cells fixed to the sea and aligned with the sun's
// azimuth (the glitter path runs along it, so a grazing footprint there is
// long along one axis and narrow across the other). Along each axis the
// cell size follows the footprint in octaves; the pixel's facets are shared
// among the four nearest cells by their bilinear weights, and each cell draws
// its own share's count, so the sum is one binomial draw over the footprint
// (b(N1, p) + b(N2, p) = b(N1 + N2, p)) and the levels blend without
// ghosting or swimming. A cell draws as Deliot & Belcour's gated binomial:
// lit with probability 1 - (1 - p)^n, then one more than a Gaussian with the
// moments of b(n - 1, p). The counts are drawn again about twelve times a
// second (a 1.7 cm ripple's period is 0.07 s).
const float WV_SUN_SR = 6.8e-5;   // the sun's solid angle (sr)
// A facet: a patch of the capillaries flat enough to mirror the sun's disc,
// a few millimetres (their crests curve faster than that).
const float WV_FACET = 0.004;     // m
float wv_glitterCell(vec2 q, vec2 lv, float t, float n, float pr) {
  vec2 sz = exp2(lv);
  ivec2 c = ivec2(floor(q / sz));
  int l = (int(lv.x) + 64) * 131 + int(lv.y);
  int roll = int(floor(t * 12.0 + 7.0 * hash3i(ivec3(c, l))));
  float u1 = hash3i(ivec3(c, roll * 8192 + l));
  if (u1 >= 1.0 - pow(1.0 - pr, n)) return 0.0;
  float u2 = hash3i(ivec3(c, roll * 8192 + 4096 + l)), u3 = hash3i(ivec3(c, roll * 8192 + 6144 + l));
  float m = max(n - 1.0, 0.0) * pr;
  return 1.0 + max(m + (u2 + u3 - 1.0) * 2.449 * sqrt(m * (1.0 - pr)), 0.0);
}
float wv_glitter(vec2 p, float t, vec2 dx, vec2 dy, vec3 L, float aimed) {
  vec2 gu = L.xz / max(length(L.xz), 1e-4), gv = vec2(-gu.y, gu.x);
  vec2 q = vec2(dot(p, gu), dot(p, gv));
  vec2 e = wv_footprintAxes(dx, dy, gu);
  vec2 lv = log2(max(e, 1e-3));
  vec2 l0 = floor(lv), f = lv - l0;
  // The pixel's facets and the chance that one is aimed. Where fewer than a
  // tenth of a glint is expected, the facets are pooled so a glint is at
  // most ten times the mean: a brighter one, a pixel wide, would only clip
  // in the tone map and dim the glitter it belongs to (the mean is kept).
  float area = abs(dx.x * dy.y - dx.y * dy.x);
  float nF = area / (WV_FACET * WV_FACET);
  float pr = clamp(aimed * WV_FACET * WV_FACET, 1e-7, 1.0);
  float pool = max(1.0, 0.1 / max(nF * pr, 1e-9));
  pr = min(pr * pool, 1.0);
  nF = nF * (aimed * WV_FACET * WV_FACET) * pool / pr;   // (pr capped at 1: more facets instead)
  float c = wv_glitterCell(q, l0, t, nF * (1.0 - f.x) * (1.0 - f.y), pr)
          + wv_glitterCell(q, l0 + vec2(1.0, 0.0), t, nF * f.x * (1.0 - f.y), pr)
          + wv_glitterCell(q, l0 + vec2(0.0, 1.0), t, nF * (1.0 - f.x) * f.y, pr)
          + wv_glitterCell(q, l0 + 1.0, t, nF * f.x * f.y, pr);
  return c / max(nF * pr, 1e-9);
}

float wv_hg(float c, float g) {
  float d = 1.0 + g * g - 2.0 * g * c;
  return (1.0 - g * g) / (4.0 * WV_PI * d * sqrt(d));
}

// Cut diagonally through the noise volume so the flat parts of its cells
// don't form rows of squares in the bubble clouds seen from above.
float wv_plumeNoise(vec2 p, float time) {
  return vnoise3(vec3(0.707107, -0.707107, 0.0) * p.x
               + vec3(0.408248, 0.408248, -0.816497) * p.y
               + vec3(0.577350 * time));
}

void main() {
  vec2 p = vWorld.xz;
  float t = uWaveTime;
  vec2 dpx = dFdx(p), dpy = dFdy(p);
  float fp = max(max(length(dpx), length(dpy)), 1e-3);
#if defined(OCEAN_NEAR)
  if (wv_nearR(p) > WV_NEAR_RD) discard;
#elif !defined(OCEAN_MIRROR)
  if (uNearPatch.w > 0.5 && wv_nearR(p) < WV_NEAR_R1) discard;   // the near patch draws it
#endif
#ifdef OCEAN_MIRROR
  vec3 geoN = cross(dFdx(vWorld), dFdy(vWorld));   // the triangle's normal (either sign)
#endif
  WvField f = wv_localField(p);
  WvWave w = wv_localWave(f, p, t);

  // --- Surface: sea (swell + wind waves + roller) or the swash film ---
  float atten = wv_chopAtten(w);
  vec4 ww = wv_wind(p, t, atten, dpx, dpy);
  float primary;
  vec4 crossSea = wv_crossSwell(p, t, w.h, dpx, dpy, primary);
  ww += crossSea;
  float P = uWaveDir.w * w.ps;   // the crests' period here
  float swellVis = wv_resolved(f.gT * (6.2832 / P) / max(w.delta * 2.0, 0.05), dpx, dpy);
  float roller = wv_roller(w);
  float lift = wv_rollerLift(p, t, roller, w.H, fp);
  // Along the shore the sea's edge and the bore's front are not ruled lines:
  // the edge lobes (wv_seaLobe) pull the edge back and break up where the
  // bore overtakes the swash film. (The crests reach this beach parallel to
  // it, so without them both are straight lines tens of metres long.)
  float lobeN = wv_edgeLobes(p, t);
  float seaY = w.h > 0.0 ? w.level + primary * w.eta + ww.x + lift - wv_seaLobe(lobeN, w.h) : -1e3;
  WvFilm fm = wv_film(p, f.g, t);
  float filmY = fm.thick > 0.0 ? f.g + fm.thick : -1e3;
  float wf = wv_filmShare(p, t, seaY, filmY, lobeN);
  bool film = wf > 0.5;
  float top = max(seaY, filmY);
  float depth = top - f.g;
  if (depth <= 0.0) discard;

  vec2 gradF = vec2(0.0), gradS = vec2(0.0);
  float varS = 0.0;
  if (wf > 0.0) gradF = wv_groundGrad(p);
  if (wf < 1.0) {
    // The chop's slope where the pixel resolves it, its variance where not
    // (wv_wind); short-crested, so no distance hides it.
    gradS = w.grad * primary * swellVis + ww.yz;
    varS = ww.w + (1.0 - swellVis) * 0.5 * pow(primary * w.H * WV_PI / max(w.L * w.delta * 2.0, 1.0), 2.0);
    if (lift > 0.0) {
      float d = 0.12;
      gradS += vec2(wv_rollerLift(p + vec2(d, 0.0), t, roller, w.H, fp) - lift,
                    wv_rollerLift(p + vec2(0.0, d), t, roller, w.H, fp) - lift) / d * (1.0 - smoothstep(0.05, 0.3, fp));
    }
  }
  vec2 grad = mix(gradS, gradF, wf);
  float var = (1.0 - wf) * varS;
  // The short wind sea, and the ripple sim's waves on top of it: the
  // swash's, the bores' and the cat's-paws', not the wind sea's centimetre
  // band.
  float longRise = primary * w.eta * swellVis + crossSea.x;
  WvShort rip = wv_nearShort(p, t, longRise, w, fm, f.g, wf, gradF, roller, dpx, dpy, cameraPosition.xz);
  vec3 sim = rippleSample(p, dpx, dpy);
  // The slope covariance the pixel cannot resolve (xx, zz, xz): the short
  // wind sea's along its components, the rest (chop, swell) isotropic.
  vec3 slopeCov = rip.cov + vec3(0.5 * var, 0.5 * var, 0.0);
  float varUnres = rip.cov.x + rip.cov.y + ww.w;   // what the glitter's facets carry

  // --- Foam ---
  // The whitewater's front is not the crest's ruled line: it runs ahead in
  // tongues and lags in bays a metre or two along the beach, ragged at the
  // decimetre scale, as broken water does. Its phase on the crest shifts
  // with that (for the foam only; the surface keeps the wave's).
  WvWave wF = w;
  float fringe = wv_plumeNoise(p * 0.9, t * 0.3) - 0.5;
  wF.v = fract(w.v + 0.06 * (lobeN - 0.5) + 0.02 * fringe + 0.5) - 0.5;
  float rollerF = wv_roller(wF);
  float age = (wF.v >= 0.0 ? wF.v : wF.v + 1.0) * P;      // s since the last crest passed
  // Dense foam breaks into tongues and holes rather than one sheet.
  vec2 eddy = vec2(fringe, lobeN - 0.5);
  float holes = smoothstep(0.2, 0.7, wv_plumeNoise(p * 0.45 + 0.85 * eddy, t * 0.12 + 11.0));
  // Foam moves with the water: orbital excursion plus a slow longshore drift
  // to the north; the swash film's foam drifts less.
  float drift = clamp(w.eta * w.L / (6.2832 * max(w.h, 0.3)), -2.5, 2.5);
  // (Switched, not blended: a pattern blended between two drifts smears.)
  vec2 pf = film ? p + vec2(0.0, 0.1 * t) : p - w.k * drift + vec2(0.0, 0.2 * t);
  float densF = 0.0, densF0 = 0.0, densS = 0.0;
  float patchy = wv_plumeNoise(pf * 0.12, t * 0.02 + 7.0);
  if (wf > 0.0) {
    // The beach's foam: the swash's edge, its uprushing sheet and the lace
    // it leaves as it drains. Their pattern and brightness are the
    // approved look at the default sea; how much of it there is follows
    // the foam the bores bring to the waterline (wv_beachFoam).
    float e = fm.zeta - f.g;
    float rising = 1.0 - smoothstep(fm.tUp * 0.6, fm.tUp + 1.2, fm.tau);
    float edge = (1.0 - smoothstep(0.0, 0.035 + 0.04 * fm.rise, e)) * rising * mix(0.45, 1.0, holes);
    float sheet = 0.85 * mix(0.35, 1.0, holes) * (1.0 - smoothstep(0.4 * fm.tUp, fm.tUp + 1.5, fm.tau));
    float lace = (0.3 + 0.4 * patchy) * exp(-max(fm.tau - fm.tUp, 0.0) / 4.0);
    densF0 = max(max(edge, sheet), lace);
    densF = wv_beachFoam(densF0);
  }
  if (wf < 1.0) {
    // The water's foam: the air the broken crests entrain (wv_seaFoam).
    // Patchiness, mean 1: the plume of a bore sheds unevenly along the
    // shore (tongues and holes); residual foam gathers in drifting patches
    // and lines (surfactant, convergence), patchy^2 over its mean, 0.29.
    float plume = mix(0.3, 1.0, holes) * mix(0.5, 1.0, lobeN) / 0.53;
    densS = wv_seaFoam(f, wF, p, rollerF * mix(0.6, 1.0, holes), age, plume, patchy * patchy / 0.29) * smoothstep(0.0, 0.06, w.h);
  }
  // Impact bubbles live on the moving face, in the same lace and light
  // as the roller. Vary their reach and breakup with the advected foam.
  float ahead = -w.v * w.L / max(w.H, 0.04);
  float contact = 1.05 + 0.65 * (holes - 0.5) + 0.4 * (lobeN - 0.5);
  float splash = w.plunge * (1.0 - smoothstep(0.05, 0.62, abs(ahead - contact)));
  densS = max(densS, splash * holes * smoothstep(0.1, 0.35, w.H) * 0.7);
  float dens = mix(densS, densF, wf);
  // The wind's whitecaps offshore (in the surf the swell's breakers own the
  // foam: the wind sea there is depth-limited and its breaking is lost in theirs).
  float wcap = wf < 1.0 ? (1.0 - wf) * smoothstep(3.0, 8.0, w.h) * wv_whitecap(p, t, sqrt(length(dpx) * length(dpy))) : 0.0;
  dens = max(dens, wv_foamDens(wcap));
  // The foam is filtered over the pixel's footprint anisotropically. At a
  // grazing view the footprint is metres long along the line of sight and
  // centimetres across it (wv_footprintAxes, along the line of sight). The
  // pattern's threshold is softened by how much the pattern changes over the
  // footprint, along each axis by its own extent, so an edge is as wide as
  // the pixel across the line of sight (WV_FOAM_EDGE at least) however long
  // the pixel is along it. Where the
  // footprint is three or more times longer than wide, three taps spread
  // over the long axis are averaged, each taking a third of it; each tap is
  // blended to the pattern's mean by the geometric mean of its share. (Both
  // were the whole footprint's, with a fixed softness of 0.08: the lace was
  // blurred across the line of sight too, decimetres wide whatever the
  // pixel's width, and drew as soft streaks; farther out it was replaced by
  // its mean where only the long axis was unresolved.)
  vec2 fpU = p - cameraPosition.xz;   // the horizontal line of sight
  fpU /= max(length(fpU), 1e-6);
  vec2 fpAx = wv_footprintAxes(dpx, dpy, fpU);
  float nTap = fpAx.x > 3.0 * fpAx.y ? 3.0 : 1.0;
  float fpTap = sqrt(fpAx.x * fpAx.y / nTap);
  float foamAA = smoothstep(0.06, 0.35, fpTap);
  if (foamAA >= 1.0) nTap = 1.0;   // every tap at its mean
  bool sea = dens > 0.005, strand = wf > 0.0 && fm.strand > 0.002;
  vec3 foamH = vec3(0.5, 0.0, 0.0);
  float pat = 0.0;     // the pattern at the centre, then at the side taps
  vec2 patSide = vec2(0.0);
  if (sea) {
    // Billowy foam height (lumps lit by the low sun) and warped lace. The
    // warp and the breakup are metres across: the taps share the centre's.
    foamH = wv_foamHeight(pf, t, foamAA);
    vec2 wq = pf * 0.8 + 0.9 * vec2(vnoise3(vec3(pf * 0.5, 1.0)), vnoise3(vec3(pf * 0.5, 5.0)));
    float breakup = smoothstep(0.2, 0.7, vnoise3(vec3(pf * 0.6, 9.0)));
    float solid = smoothstep(0.35, 0.85, dens);
    pat = wv_foamPat(wq, foamH.x, breakup, solid) * 0.75 + dens * 0.3;
    if (nTap > 1.0) {
      float o = fpAx.x / 3.0;
      patSide = vec2(wv_foamPat(wq - 0.8 * o * fpU, wv_foamH1(pf - o * fpU, t, 1.0 - foamAA), breakup, solid),
                     wv_foamPat(wq + 0.8 * o * fpU, wv_foamH1(pf + o * fpU, t, 1.0 - foamAA), breakup, solid)) * 0.75 + dens * 0.3;
    }
  }
  // The pattern's gradient (per metre), from its screen derivatives (taken
  // out of the branch: where a neighbour has no foam the coverage is ~0).
  vec2 dv = vec2(dFdx(pat), dFdy(pat));
  float det = dpx.x * dpy.y - dpx.y * dpy.x;
  det = abs(det) > 1e-12 ? det : 1e-12;
  vec2 gp = vec2(dpy.y * dv.x - dpx.y * dv.y, dpx.x * dv.y - dpy.x * dv.x) / det;
  float cov = 0.0;
  if (sea || strand) {
    // Half the pattern's change over a tap's footprint (at least WV_FOAM_EDGE
    // on each axis: the edge of the foam itself).
    float soft = 0.5 * (abs(dot(gp, fpU)) * max(fpAx.x / nTap, WV_FOAM_EDGE) + abs(gp.x * fpU.y - gp.y * fpU.x) * max(fpAx.y, WV_FOAM_EDGE));
    soft = clamp(soft, 0.01, 0.3);
    float thr = 1.04 - dens;
    // Inside its edge the foam is as opaque as it is thick: where the pattern
    // barely clears the threshold it is a single layer of bubbles and lets
    // half the water through, opaque 0.2 above it. (Crisp edges alone drew a
    // faint patch as a flat solid blob: the two lace octaves together fill
    // each other's holes, and the soft threshold had shown their difference.)
    // (Faint foam fades in by its density; the beach's by its approved
    // look's, so a smaller supply draws fewer pieces, not translucent ones.)
    float fadeIn = smoothstep(0.0, 0.2, mix(dens, max(densF0, dens), wf));
    // Far away the pattern is unresolved: its mean coverage (the water's
    // measured, WV_FOAM_PAT; the beach's as it was approved).
    float covMean = mix(wv_foamCover(dens), 0.75 * dens * dens, wf);
    vec3 pats = vec3(pat, patSide);
    for (int i = 0; i < 3; i++) {
      if (float(i) >= nTap) break;
      float o = float(i == 2) - float(i == 1);   // centre, behind, ahead
      float c = 0.0;
      if (sea) c = mix(smoothstep(thr - soft, thr + soft, pats[i]) * mix(0.5, 1.0, smoothstep(0.0, 0.2, pats[i] - thr)) * fadeIn, covMean, foamAA);
      // Foam the backwash is stranding: same static lace as on the sand.
      if (strand) c = max(c, wf * wv_bubbleLace(p + o * fpAx.x / 3.0 * fpU, fm.strand, fpTap));
      cov += c;
    }
    cov /= nTap;
  }
  // Foam roughens the surface; bores leave turbulent chop between the lines.
  // Suspended sand persists between waves. Bubble clouds follow the
  // existing advected foam and roller masks, even in gaps in the lace.
  float agitation = uWaveFoamWater.w;
  float churn = clamp(0.65 * densS + 0.85 * rollerF + 0.25 * cov, 0.0, 1.0) * (1.0 - wf);
  float bubbles = churn * (0.4 + agitation) * (0.5 + holes);
  slopeCov.xy += 0.018 * bubbles;
  slopeCov.xy += 0.5 * (cov * 0.08 + (1.0 - wf) * (0.03 * w.surf + 0.03 * wv_roller(w)));

  // At a grazing view a pixel spans metres along the line of sight, and a
  // resolved slope that leans away from the eye more steeply than the view
  // angle hides its own back face behind the next crest: shaded as one
  // facet per pixel it turns the normal away from the viewer and reads as a
  // dark dash a pixel tall (ripples over a far crest's lip, swell behind
  // it). Slope leaning away along the view is kept to half the view angle;
  // the rest is masked, and its energy joins the unresolved roughness, where
  // the Smith term below accounts for masking statistically.
#ifdef OCEAN_NEAR
  vec3 pos = vWorld;   // (the patch carries the short waves the eye sees at grazing)
#else
  vec3 pos = vec3(p.x, top, p.y);
#endif
  vec3 V = normalize(cameraPosition - pos);
  vec2 slope = grad + rip.slope + sim.yz;
  float hv = max(length(V.xz), 1e-6);
  vec2 vh = V.xz / hv;
  float cut = max(dot(slope, vh) - 0.5 * max(V.y, 0.0) / hv, 0.0);
  slope -= cut * vh;
  float masked = 0.5 * cut * cut;
  slopeCov += masked * vec3(vh * vh, vh.x * vh.y);
  varUnres += masked;
  // Resolved slopes that still turn within the pixel near the fade limit
  // shimmer as a pixel-sized highlight: their spread across the pixel joins
  // the lobe (geometric specular antialiasing, as in the Afterlight demo),
  // capped so crest lines and the water's edge do not turn rough.
  vec2 sdx = dFdx(slope), sdy = dFdy(slope);
  slopeCov.xy += 0.5 * min(0.11 * (dot(sdx, sdx) + dot(sdy, sdy)), 0.004);
  var = slopeCov.x + slopeCov.y;   // the total mean-square slope
  vec3 N = normalize(vec3(-slope.x, 1.0, -slope.y));
  // Guard for the last fraction of a degree: a facet the eye sees is never
  // quite edge-on (the masking above has turned the steeper ones away).
  N = normalize(N + V * max(0.0, 0.015 - dot(N, V)));

  // --- Lighting ---
  vec3 L = normalize(uSunDir);
  // Headland and bluff shadows on the water (terrain heightfield march).
  float tsh = uHasHeightMap > 0.5 ? terrainShadow(pos, vec3(0.0, 1.0, 0.0), L) : 1.0;
  vec3 sun = uSunColor * cloudShadow(pos) * tsh * smoothstep(-0.01, 0.02, L.y);
  float NdV = max(dot(N, V), 1e-4);
  // GGX roughness from the mean-square slope: an isotropic Beckmann lobe
  // with total mean-square slope var has alpha^2 = var (alpha^2 is twice the
  // slope variance per axis). 0.0005 keeps the sun a disc.
  float a2 = 0.0005 + var;
  float NdVe = max(NdV, 0.7 * sqrt(var));
  float F = 0.02 + 0.98 * pow(1.0 - NdVe, 5.0);
  vec3 R = reflect(-V, N);
  // Off a steep or overhanging face (a plunging crest's front, its lip)
  // the reflected ray can point down: it meets the water in front of it,
  // which shows its own light, not the sky: skyUp fades the sky out as the
  // reflected ray sinks below the horizon by the spread of the reflected
  // directions (~sqrt(2 var)). (Turned up into the sky with abs(), those
  // rays read the sky cube just over the horizon, where the haze and the
  // land are, and drew dark brown, sand-coloured patches on breaking faces.)
  float skyUp = smoothstep(-max(sqrt(2.0 * var), 0.02), 0.0, R.y);
  R.y = max(R.y, 0.0);
  // Rough sea at grazing view: the reflected rays of the facets the eye
  // sees clear the waves around with probability G1v (Smith, GGX, for the
  // same slopes); the rest meet the next wave and see the water's own light
  // (below), not black.
  float G1v = 2.0 * NdV / (NdV + sqrt(a2 + (1.0 - a2) * NdV * NdV));
  // Near the camera, while the sand module's planar mirror pass runs, the
  // reflection includes the beach, bluff, headland and breaking waves; far
  // out, or without the pass, sky only.
  // A near-horizontal sightline crosses successive wave faces. The
  // background buffer contains the straight-through shoreline, whereas
  // a refracted ray would bend down into the water. Keep thin swash clear.
  float grazing = smoothstep(0.04, 0.30, depth) * (1.0 - smoothstep(0.06, 0.32 + 0.14 * agitation, V.y));
  vec3 skyR = wv_skyRough(R, slopeCov);
  float mirrorW = (1.0 - smoothstep(250.0, 450.0, length(pos.xz - cameraPosition.xz))) * step(0.5, uMirrorParams.x);
  if (mirrorW > 0.0) skyR = mix(skyR, mirrorRadiance(pos, N, clamp(sqrt(sqrt(a2)), 0.03 + 0.42 * grazing, 1.0)), mirrorW);

  vec3 Hv = normalize(L + V);
  float NdH = max(dot(N, Hv), 0.0);
  float NdL = max(dot(N, L), 0.0);
  // The sun's lobe is anisotropic, along the covariance's principal axes:
  // GGX with alpha^2 twice each axis's slope variance, and its height-
  // correlated Smith visibility (Heitz 2014).
  float cm = 0.5 * (slopeCov.x + slopeCov.y), cd = sqrt(0.25 * (slopeCov.x - slopeCov.y) * (slopeCov.x - slopeCov.y) + slopeCov.z * slopeCov.z);
  float th = 0.5 * atan(2.0 * slopeCov.z, slopeCov.x - slopeCov.y + 1e-9);
  vec3 Ta = vec3(cos(th), 0.0, sin(th));
  Ta = normalize(Ta - N * dot(N, Ta));
  vec3 Ba = cross(N, Ta);
  float at = sqrt(0.0005 + 2.0 * (cm + cd)), ab = sqrt(0.0005 + 2.0 * max(cm - cd, 0.0));
  float hx = dot(Hv, Ta) / at, hy = dot(Hv, Ba) / ab;
  float dd = hx * hx + hy * hy + NdH * NdH;
  float D = 1.0 / (WV_PI * at * ab * dd * dd);
  float vis = 0.5 / (NdL * length(vec3(at * dot(V, Ta), ab * dot(V, Ba), NdV)) + NdV * length(vec3(at * dot(L, Ta), ab * dot(L, Ba), NdL)) + 1e-5);
  float Fh = 0.02 + 0.98 * pow(1.0 - max(dot(V, Hv), 0.0), 5.0);
  vec3 spec = sun * (D * vis * Fh * NdL);
  // Glitter: the unresolved ripples' facets that send the sun to the eye,
  // counted per pixel (wv_glitter). The expected count per square metre is
  // the facets there times the share aimed within the sun's disc.
  float aimed = D * NdH * WV_SUN_SR / (4.0 * max(dot(V, Hv), 0.05)) / (WV_FACET * WV_FACET);
  spec *= mix(1.0, wv_glitter(p, t, dpx, dpy, L, aimed), clamp(varUnres / (varUnres + 0.002), 0.0, 1.0) * mix(1.0, 0.3, wf));
  // The film's landward edge: the meniscus where it thins to nothing curves
  // through every tilt, so like a glass rod it catches the low sun along
  // its length (a thin bright wavy line when backlit, not a step in tone),
  // wherever the half vector lies near the plane across the edge. The
  // meniscus is the film's last WV_MENISCUS (a few capillary lengths, 2.7 mm
  // for water) before the contact line: drawn at least a pixel and a half
  // wide, with its light spread over the drawn width. (It was the film's
  // thinnest 4 mm of thickness: over sand a few degrees steeper than the
  // film's surface that is 5-20 cm, a band ~20 px tall at the waterline view.
  // Its thickness filter width was a derivative taken inside the branch,
  // undefined where a pixel quad straddled it, and a second thin contour
  // drew as a dashed line.)
  // (Added after the film's edge fade below, as light: premultiplied.)
  vec3 rim = vec3(0.0);
  vec2 dth = vec2(dFdx(fm.thick), dFdy(fm.thick));
  vec2 gth = vec2(dpy.y * dth.x - dpx.y * dth.y, dpx.x * dth.y - dpy.x * dth.x) / det;
  if (wf > 0.0 && fm.thick > 0.0 && fm.thick < 0.008) {
    float sl = max(length(gth), 1e-4);                // the film's thickening per metre from the edge
    float dEdge = fm.thick / sl;                      // m from the contact line
    float pxE = max(abs(dth.x) + abs(dth.y), 1e-7) / sl;   // the pixel's extent across the edge (m)
    float wd = max(WV_MENISCUS, 1.5 * pxE);
    float band = (1.0 - smoothstep(wd - 0.5 * pxE, wd + 0.5 * pxE, dEdge)) * WV_MENISCUS / wd;
    vec2 ln = rp_shoreNormal(p.y);
    float wob = 0.6 * (vnoise3(vec3(p * 0.7, 3.0)) - 0.5) + 0.3 * (vnoise3(vec3(p * 3.0, t * 0.5)) - 0.5);
    vec2 tg = vec2(-ln.y, ln.x);
    tg = tg * cos(wob) + ln * sin(wob);
    float across = abs(dot(Hv, vec3(tg.x, 0.0, tg.y)));
    float lit = 1.0 - smoothstep(0.1, 0.75, across);
    float breakup = smoothstep(0.2, 0.65, vnoise3(vec3(p * 0.35, t * 0.3 + 5.0)));
    rim = min(sun * Fh * 120.0 * band * lit * mix(0.45, 1.0, breakup) * wf * (1.0 - cov), vec3(2000.0));
  }
  // Clamped so the glint stays inside half-float range (no Inf/NaN).
  spec = min(spec, vec3(20000.0));

  vec3 Esky = WV_PI * (0.5 * wv_skyOpen(vec3(0.0, 1.0, 0.0)) + 0.25 * wv_skyOpen(vec3(0.7, 0.7, 0.0)) + 0.25 * wv_skyOpen(vec3(-0.7, 0.7, 0.0)));

  // Water body: deep blue-green offshore, turbid teal-green in the surf.
  // The turbidity, like the damped chop and the rough water between the
  // lines, is what many bores leave (the surf zone's dissipation, w.surf),
  // not one crest's broken flag: keyed to the crest, a section that broke
  // late showed as a clear band behind it, ruled along the rays.
  float turb = clamp(smoothstep(7.0, 1.0, w.h) * 0.75 + 0.5 * w.surf + 0.6 * wf, 0.0, 1.0);
  vec3 Rrs = mix(vec3(0.0006, 0.0034, 0.0048), vec3(0.0070, 0.0165, 0.0135), turb);
  vec3 Ed = sun * max(L.y, 0.0) + Esky;
  float cosT = sqrt(max(1.0 - (1.0 - NdV * NdV) / 1.77, 0.0));
  // Replace lost transmission with the existing scattered water light.
  vec3 tau = wv_columnTau(depth, cosT) * (1.0 - grazing);
  // Background suspended sediment is already in the shared extinction.
  // Local bubbles add a thin layer of extra attenuation near the surface.
  float sandLoad = turb * (0.05 + 0.58 * agitation) * (0.65 + 0.7 * patchy);
  float airLoad = 2.4 * bubbles;
  tau *= exp(-airLoad * min(depth, 0.85) / cosT);
  Rrs += sandLoad * vec3(0.014, 0.015, 0.009) + bubbles * vec3(0.054, 0.071, 0.066);
  float tauM = wv_columnMean(tau);
  vec3 body = Ed * Rrs * (1.0 - tau) * 3.0;

  // Sun shining through thin backlit crests.
  float backlit = clamp(0.25 - dot(N, L) * 2.0, 0.0, 1.0);
  float thick = 0.2 + 2.2 * w.H * (1.0 - w.top);
  vec3 trans = exp(-vec3(0.55, 0.085, 0.12) * (1.0 + turb) * thick * 1.6);
  trans *= exp(-airLoad * min(thick, 0.85));
  float crestAmt = w.H * smoothstep(0.35, 0.95, w.top) * (w.v < 0.0 ? 1.0 : 0.35) * (1.0 - wf);
  vec3 glow = sun * trans * wv_hg(dot(-V, L), 0.55) * backlit * crestAmt * 0.35 * vec3(0.8, 1.0, 0.62);

  vec3 water = spec + F * mix(body, skyR, skyUp * G1v) + (1.0 - F) * (body + glow);
  float alphaW = 1.0 - (1.0 - F) * tauM;
  float edgeA = smoothstep(0.0, WV_EDGE_FADE, depth);
  water *= edgeA;
  alphaW *= edgeA;

  // Foam: a bright volume scatterer, lit by the sun (with some light through
  // the aerated water) and the sky.
  vec3 Nf = normalize(N + vec3(-foamH.y, 0.0, -foamH.z) * 0.5 * (1.0 - foamAA));
  float foamNL = max(dot(Nf, L), 0.0) * 0.8 + 0.3;
  float ao = 0.65 + 0.35 * foamH.x;
  // Matte, and translucent: with the sun behind it whitewater glows from
  // forward-scattered light, thin lace more than dense roller.
  float foamTrans = wv_hg(dot(-V, L), 0.6) * (1.0 - 0.45 * dens) * (0.6 + 0.4 * foamH.x);
  vec3 foam = vec3(0.92, 0.9, 0.86) * ((sun * foamNL + Esky * (0.75 + 0.25 * Nf.y)) * ao / WV_PI + sun * foamTrans) + glow * 0.5;
  cov *= edgeA;
  vec3 col = water * (1.0 - cov) + foam * cov + rim;
  float alpha = alphaW * (1.0 - cov) + cov;
#ifdef OCEAN_MIRROR
  // The mirror camera sits below the water plane, so of the sea it sees only
  // the faces of crests that lean toward it, and those far out as slivers at
  // a grazing angle, dark (shaded at the grazing limit) and a pixel tall. The
  // ocean looked them up for its reflection toward the horizon and showed
  // them as dark dashes. Slivers are left out: the mirror's sky fill, what
  // the far sea itself reflects, takes their place.
  float sliver = smoothstep(0.03, 0.12, abs(dot(geoN, V)) / max(length(geoN), 1e-12));
  if (sliver <= 0.0) discard;   // nor in the mirror's depth
  col *= sliver;
  alpha *= sliver;
#endif
  if (uWaveDebug > 2.5) {
    // Foam debug: coverage as grey (3), the wind's whitecaps alone (4).
    col = vec3(uWaveDebug > 3.5 ? wcap : cov);
    alpha = 1.0;
  } else if (uWaveDebug > 1.5) {
    // Swash debug: film red (brighter = thicker), its foam green, sea blue.
    col = film ? vec3(0.2 + 20.0 * fm.thick, cov * 3.0, 0.0) * 4.0 : vec3(0.0, cov * 3.0, 2.0);
    alpha = 1.0;
  } else if (uWaveDebug > 0.5) {
    // Crest m = red band (front face just ahead of it), broken crests yellow.
    float band = 1.0 - smoothstep(0.0, 0.04 + 0.5 * fp / max(w.L, 1.0), abs(w.v));
    vec3 dbg = mix(vec3(0.02, 0.05, 0.1) * (0.5 + 0.5 * cos(6.2832 * w.w)), mix(vec3(1.0, 0.1, 0.05), vec3(1.0, 0.9, 0.1), w.brk), band);
    col = mix(dbg * 2.0, col, 0.15);
    alpha = 1.0;
  }
  gl_FragColor = vec4(col, alpha);
}
`;var Is={low:[640,.5],medium:[1024,.4],high:[1536,.3]},Ol=25e3,Yh=a=>(Is[a]||Is.high)[1];function k1(a,e){let t=(a-1)/2,o=e*t,s=5;for(let n=0;n<50;n++)s=Math.asinh(Ol*s/o);let r=o/s,i=new Float32Array(a);for(let n=0;n<a;n++)i[n]=r*Math.sinh(s*(n/t-1));return i}function Qh(a,e){let[t,o]=Is[a]||Is.high;return Zh(t,o,e+2*o)}function Zh(a,e,t=Ol){let o=k1(a,e);if(t<Ol){let c=Math.max(0,o.findIndex(u=>u>=-t)-1);o=o.subarray(c,a-c),a=o.length}let s=new Float32Array(a*a*3),r=new Float32Array(a*a),i=c=>c<a-1?o[c+1]-o[c]:o[c]-o[c-1];for(let c=0;c<a;c++)for(let u=0;u<a;u++){let d=c*a+u;s[d*3]=o[u],s[d*3+2]=o[c],r[d]=Math.max(i(u),i(c))}let n=new Uint32Array((a-1)*(a-1)*6),l=0;for(let c=0;c<a-1;c++)for(let u=0;u<a-1;u++){let d=c*a+u,f=d+1,p=d+a,m=p+1;n[l++]=d,n[l++]=p,n[l++]=f,n[l++]=f,n[l++]=p,n[l++]=m}let h=new Rt.BufferGeometry;return h.setAttribute("position",new Rt.BufferAttribute(s,3)),h.setAttribute("aSpacing",new Rt.BufferAttribute(r,1)),h.setIndex(new Rt.BufferAttribute(n,1)),h}function Vi(a,{quality:e="high",mirror:t=!1}={}){let[o,s]=Is[e]||Is.high,r=a.gpu();bo(a);let i={...gt,...r.uniforms,uWaveGrid:{value:r.grid},uWaveGridN:{value:r.gridN},uWaveFarGrid:{value:r.farGrid},uWaveFarN:{value:r.farN},uWaveDir:{value:r.dir},uWaveBeachGrid:{value:r.beachGrid},...zs($e.WIND.toward),...bi($e.WIND.toward),uOrigin:{value:new Rt.Vector2},uNearPatch:{value:new Rt.Vector4},uNearGridSp:{value:s},uWaveDebug:{value:0},uSunDir:U.uSunDir,uSunColor:U.uSunColor,uSkyCube:{value:null},uHasSky:{value:0},uSkyFlip:{value:1},uCloudShadowMap:U.uCloudShadowMap,uCloudShadowMatrix:U.uCloudShadowMatrix,uHeightMap:U.uHeightMap,uHeightBounds:U.uHeightBounds,uHasHeightMap:{value:0},...is,...Ha},n=new Rt.ShaderMaterial({name:"ocean",uniforms:i,vertexShader:Oi,fragmentShader:Ui,defines:t?{OCEAN_MIRROR:""}:{},transparent:!0,premultipliedAlpha:!0,blending:Rt.CustomBlending,blendSrc:Rt.OneFactor,blendDst:Rt.OneMinusSrcAlphaFactor,blendSrcAlpha:Rt.OneFactor,blendDstAlpha:Rt.ZeroFactor,depthWrite:!0}),l=new Rt.Mesh(Zh(o,s),n);l.name="ocean",l.frustumCulled=!1;let h=s*2;return l.onBeforeRender=(c,u,d)=>{Si(a,U.uTime.value),i.uOrigin.value.set(Math.round(d.position.x/h)*h,Math.round(d.position.z/h)*h);let f=U.uSkyCube.value;i.uSkyCube.value=f,i.uHasSky.value=f?1:0,i.uSkyFlip.value=f&&f.isRenderTargetTexture?1:-1,i.uHasHeightMap.value=U.uHeightMap.value?1:0},l}var Il=5,Ul=new Ce.DataTexture(new Uint8Array([0,0,0,0]),1,1);Ul.needsUpdate=!0;var L1={get x(){return U.uSkyCube.value?1:0},get y(){let a=U.uSkyCube.value;return a&&a.isRenderTargetTexture?1:-1},get z(){let a=U.uSkyCube.value,e=a&&(a.image&&a.image.width||a.source&&a.source.data&&a.source.data[0]&&a.source.data[0].width);return e?Math.log2(e):6}},is={uMirrorTex:{value:Ul},uMirrorDepth:{value:new Ce.Vector4},uDataAtlas:Lt.uniform,uMirrorViewProj:{value:new Ce.Matrix4},uMirrorInvViewProj:{value:new Ce.Matrix4},uMirrorParams:{value:new Ce.Vector4(0,.003,6,2500)},uMirrorSky:U.uSkyCube,uMirrorSkyInfo:{value:L1}};function z1(a,e=2){let t=a.mesh.geometry,{nTheta:o,nR:s}=a.grid,r=s+1,i=[];for(let p=0;p<o;p+=e)i.push(p);let n=[];for(let p=0;p<=s;p+=e)n.push(p);n[n.length-1]!==s&&n.push(s);let l=new Ce.BufferGeometry;for(let p of Object.keys(t.attributes))l.setAttribute(p,t.attributes[p]);let h=i.length,c=n.length,u=new Uint32Array(h*(c-1)*6),d=0;for(let p=0;p<h;p++){let m=i[p]*r,v=i[(p+1)%h]*r;for(let x=0;x<c-1;x++){let g=m+n[x],w=m+n[x+1],E=v+n[x],b=v+n[x+1];u[d++]=g,u[d++]=E,u[d++]=w,u[d++]=w,u[d++]=E,u[d++]=b}}l.setIndex(new Ce.BufferAttribute(u,1)),l.boundingSphere=t.boundingSphere;let f=new Ce.Mesh(l,a.mesh.material);return f.name="terrain-reflection",f.frustumCulled=!1,f.receiveShadow=!0,f}function Jh(a,{scene:e,terrain:t=null,waveField:o=null,quality:s="high",planeY:r=.3,clipY:i=0,scale:n}={}){let l=n??(s==="low"?.33:.5),h=new Ce.WebGLRenderTarget(4,4,{type:Ce.HalfFloatType,generateMipmaps:!0,minFilter:Ce.LinearMipmapLinearFilter,magFilter:Ce.LinearFilter,depthTexture:new Ce.DepthTexture(4,4,Ce.UnsignedIntType)});h.texture.name="wet-reflection";let c=new Ce.PerspectiveCamera;c.layers.set(Il);let u=[];if(t&&u.push(z1(t,s==="low"?4:2)),o){let y=Vi(o,{quality:"low",mirror:!0});y.name="ocean-reflection",u.push(y)}for(let y of u)y.layers.set(Il),e.add(y);let d=new Ce.Vector2,f=[new Ce.Plane(new Ce.Vector3(0,1,0),-i)],p=new Ce.Vector3,m=new Ce.Vector3,v=new Ce.Color,x=!0,g=new Ce.Mesh(new Ce.BufferGeometry().setAttribute("position",new Ce.Float32BufferAttribute([-1,-1,0,3,-1,0,-1,3,0],3)),new Ce.ShaderMaterial({name:"mirror-depth-pack",glslVersion:Ce.GLSL3,uniforms:{uDepth:{value:h.depthTexture},uSize:{value:new Ce.Vector2},uBlock:{value:new Ce.Vector4}},vertexShader:"void main() { gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`
precision highp float; precision highp int; precision highp sampler2D;
uniform sampler2D uDepth;
uniform ivec2 uSize;
uniform ivec4 uBlock;
out vec4 oD;
void main() {
  ivec2 b = ivec2(gl_FragCoord.xy) - uBlock.xy;
  vec4 d;
  for (int k = 0; k < 4; k++) d[k] = texelFetch(uDepth, ivec2(min(4 * b.x + k, uSize.x - 1), b.y), 0).r;
  oD = d;
}`,depthTest:!1,depthWrite:!1,blending:Ce.NoBlending,toneMapped:!1}));g.frustumCulled=!1;let w=new Ce.OrthographicCamera(-1,1,1,-1,0,1),E=is,b={target:h,camera:c,proxies:u,planeY:r,clipY:i,lastMs:0,include(...y){for(let S of y)S.traverse(R=>R.layers.enable(Il))},set enabled(y){x=y,y||(E.uMirrorParams.value.x=0)},get enabled(){return x},update(y,S,R,A=!0){if(!x||!A||R.position.y<b.planeY+.05){E.uMirrorParams.value.x=0;return}let C=performance.now();y.getDrawingBufferSize(d);let H=Math.max(16,Math.round(d.x*l)),D=Math.max(16,Math.round(d.y*l));(h.width!==H||h.height!==D)&&h.setSize(H,D),R.updateMatrixWorld(),c.position.copy(R.position),c.position.y=2*b.planeY-R.position.y,p.set(0,0,-1).transformDirection(R.matrixWorld),p.y=-p.y,m.set(0,1,0).transformDirection(R.matrixWorld),m.y=-m.y,c.up.copy(m),c.lookAt(c.position.x+p.x,c.position.y+p.y,c.position.z+p.z),c.fov=Math.min(150,2*Math.atan(Math.tan(R.fov*Math.PI/360)*1.15)*180/Math.PI),c.aspect=R.aspect,c.near=R.near,c.far=R.far,c.updateProjectionMatrix(),c.updateMatrixWorld(),f[0].constant=-b.clipY,E.uMirrorParams.value.x=0,E.uMirrorTex.value=Ul;let G=rt.uSandPatch.value.w;rt.uSandPatch.value.w=0,rt.uSandTex.value.z=1;let K=y.getRenderTarget(),Z=y.shadowMap.autoUpdate,ee=y.getClearAlpha(),V=y.clippingPlanes;y.clippingPlanes=f,y.getClearColor(v),y.shadowMap.autoUpdate=!1,y.setRenderTarget(h),y.setClearColor(0,0),y.clear(),y.render(S,c),y.setRenderTarget(K),y.clippingPlanes=V,y.setClearColor(v,ee),y.shadowMap.autoUpdate=Z,rt.uSandPatch.value.w=G,rt.uSandTex.value.z=0,E.uMirrorTex.value=h.texture,g.material.uniforms.uSize.value.set(H,D);let W=Lt.block("mirror-depth",Math.ceil(H/4),D);g.material.uniforms.uBlock.value.copy(W),Lt.draw(y,g,w,W),E.uMirrorDepth.value.set(W.x,W.y,H,D),E.uMirrorViewProj.value.multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse),E.uMirrorInvViewProj.value.copy(E.uMirrorViewProj.value).invert();let Y=2*Math.tan(c.fov*Math.PI/360)/D;E.uMirrorParams.value.set(1,Y,Math.floor(Math.log2(Math.max(H,D)))-1,E.uMirrorParams.value.w),b.lastMs=performance.now()-C},dispose(){h.dispose(),g.geometry.dispose(),g.material.dispose();for(let y of u)y.removeFromParent()}};return b}import*as Id from"./vendor/three-0.187.0/three.module.js";import*as Le from"./vendor/three-0.187.0/three.module.js";var Rr=`
#ifndef TX_NOISE
#define TX_NOISE
const float TX_TAU = 6.28318530718;

uvec3 txPcg3(uvec3 v) {
  v = v * 1664525u + 1013904223u;
  v.x += v.y * v.z; v.y += v.z * v.x; v.z += v.x * v.y;
  v ^= v >> 16u;
  v.x += v.y * v.z; v.y += v.z * v.x; v.z += v.x * v.y;
  return v;
}
vec3 txHash3(ivec2 c, int seed) { return vec3(txPcg3(uvec3(ivec3(c, seed) + 32768))) * (1.0 / 4294967296.0); }
vec2 txHash2(ivec2 c, int seed) { return txHash3(c, seed).xy; }
float txHash1(ivec2 c, int seed) { return txHash3(c, seed).x; }
// GLSL ES leaves % undefined for negative operands: offset into the positives first.
ivec2 txWrap(ivec2 c, ivec2 period) { return (c + period * 4096) % period; }
vec2 txShift(int seed) { return txHash2(ivec2(seed, 7), 991) * 64.0; }

vec2 txWrapDist(vec2 a, vec2 b) { vec2 d = b - a; return d - floor(d + 0.5); }
float txSmin(float a, float b, float k) { float h = max(k - abs(a - b), 0.0) / k; return min(a, b) - h * h * k * 0.25; }
float txSat(float x) { return clamp(x, 0.0, 1.0); }
float txRemap(float x, float a, float b) { return clamp((x - a) / (b - a), 0.0, 1.0); }

// ---- Gradient (Perlin) noise -------------------------------------------
vec2 txGrad(ivec2 c, int seed) { float a = TX_TAU * txHash1(c, seed); return vec2(cos(a), sin(a)); }
float txPerlinP(vec2 p, ivec2 period, int seed) {
  vec2 i = floor(p), f = p - i;
  ivec2 c = ivec2(i);
  vec2 u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  float n00 = dot(txGrad(txWrap(c, period), seed), f);
  float n10 = dot(txGrad(txWrap(c + ivec2(1, 0), period), seed), f - vec2(1.0, 0.0));
  float n01 = dot(txGrad(txWrap(c + ivec2(0, 1), period), seed), f - vec2(0.0, 1.0));
  float n11 = dot(txGrad(txWrap(c + ivec2(1, 1), period), seed), f - vec2(1.0, 1.0));
  return 1.4142 * mix(mix(n00, n10, u.x), mix(n01, n11, u.x), u.y);
}
float txPerlin(vec2 uv, vec2 cells, int seed) {
  return txPerlinP(uv * cells + txShift(seed), ivec2(cells + 0.5), seed);
}

float txFbm(vec2 uv, vec2 cells, int oct, float gain, int seed) {
  float s = 0.0, a = 1.0, n = 0.0;
  for (int i = 0; i < 10; i++) {
    if (i >= oct) break;
    s += a * txPerlin(uv, cells, seed + i * 131);
    n += a; a *= gain; cells *= 2.0;
  }
  return s / n * 1.6;
}
float txRidged(vec2 uv, vec2 cells, int oct, float gain, int seed) {
  float s = 0.0, a = 1.0, n = 0.0, w = 1.0;
  for (int i = 0; i < 10; i++) {
    if (i >= oct) break;
    float r = 1.0 - abs(txPerlin(uv, cells, seed + i * 131));
    r *= r;
    s += a * r * w; n += a;
    w = clamp(r * 1.8, 0.0, 1.0);
    a *= gain; cells *= 2.0;
  }
  return s / n;
}
float txBillow(vec2 uv, vec2 cells, int oct, float gain, int seed) {
  float s = 0.0, a = 1.0, n = 0.0;
  for (int i = 0; i < 10; i++) {
    if (i >= oct) break;
    s += a * abs(txPerlin(uv, cells, seed + i * 131));
    n += a; a *= gain; cells *= 2.0;
  }
  return s / n * 1.6;
}

// ---- Domain warping (Quilez) ----------------------------------------------
vec2 txWarp(vec2 uv, vec2 cells, float amount, int oct, int seed) {
  return uv + amount * vec2(txFbm(uv, cells, oct, 0.5, seed), txFbm(uv, cells, oct, 0.5, seed + 17));
}
vec2 txWarp2(vec2 uv, vec2 cells, float amount, int oct, int seed) {
  vec2 q = txWarp(uv, cells, amount, oct, seed) - uv;
  return txWarp(uv + q, cells, amount, oct, seed + 53) - q;
}

// ---- Periodic rotating simplex noise with gradient (psrdnoise, 2-D) -----
// p in lattice units; period.x a whole number, period.y an even whole number.
float txSimplexP(vec2 x, vec2 period, float alpha, int seed, out vec2 gradient) {
  vec2 uv = vec2(x.x + x.y * 0.5, x.y);
  vec2 i0 = floor(uv), f0 = fract(uv);
  float cmp = step(f0.y, f0.x);
  vec2 o1 = vec2(cmp, 1.0 - cmp);
  vec2 v0 = vec2(i0.x - i0.y * 0.5, i0.y);
  vec2 v1 = vec2(v0.x + o1.x - o1.y * 0.5, v0.y + o1.y);
  vec2 v2 = vec2(v0.x + 0.5, v0.y + 1.0);
  vec2 x0 = x - v0, x1 = x - v1, x2 = x - v2;
  vec3 xw = mod(vec3(v0.x, v1.x, v2.x), period.x);
  vec3 yw = mod(vec3(v0.y, v1.y, v2.y), period.y);
  vec3 iu = floor(xw + 0.5 * yw + 0.5);
  vec3 iv = floor(yw + 0.5);
  vec3 psi = TX_TAU * vec3(txHash1(ivec2(iu.x, iv.x), seed), txHash1(ivec2(iu.y, iv.y), seed), txHash1(ivec2(iu.z, iv.z), seed)) + alpha;
  vec2 g0 = vec2(cos(psi.x), sin(psi.x)), g1 = vec2(cos(psi.y), sin(psi.y)), g2 = vec2(cos(psi.z), sin(psi.z));
  vec3 w = max(0.8 - vec3(dot(x0, x0), dot(x1, x1), dot(x2, x2)), 0.0);
  vec3 w2 = w * w, w4 = w2 * w2;
  vec3 gdotx = vec3(dot(g0, x0), dot(g1, x1), dot(g2, x2));
  float n = dot(w4, gdotx);
  vec3 dw = -8.0 * w2 * w * gdotx;
  gradient = 10.9 * (w4.x * g0 + dw.x * x0 + w4.y * g1 + dw.y * x1 + w4.z * g2 + dw.z * x2);
  return 10.9 * n;
}
float txSimplex(vec2 uv, vec2 cells, float alpha, int seed, out vec2 grad) {
  float n = txSimplexP(uv * cells + txShift(seed), floor(cells + 0.5), alpha, seed, grad);
  grad *= cells;
  return n;
}
// Curl of a simplex fBm stream function: a divergence-free flow field
// (d psi/dv, -d psi/du), in stream-function units per tile.
vec2 txCurl(vec2 uv, vec2 cells, int oct, int seed) {
  vec2 c = vec2(0.0); float a = 1.0;
  for (int i = 0; i < 6; i++) {
    if (i >= oct) break;
    vec2 g; txSimplex(uv, cells, 0.0, seed + i * 71, g);
    c += a * vec2(g.y, -g.x) / cells.x;
    a *= 0.5; cells *= 2.0;
  }
  return c;
}

// ---- Worley / Voronoi -----------------------------------------------------
struct TxCell {
  float f1;        // distance to the nearest feature point (cell units)
  float f2;        // distance to the second nearest
  float edge;      // distance to the cell border (cell units): to the F1-F2 bisector
                   // in txVoronoi (exact near most borders, cheap), to the nearest
                   // border in txVoronoiEdge (exact, ~2x the shader cost)
  vec2 toF1;       // vector from the sample to the nearest feature (cell units)
  float id;        // hash of the nearest cell in [0,1)
  vec2 centre;     // the nearest feature point in uv (may lie outside 0..1)
  ivec2 cell;      // wrapped lattice index of the nearest cell
};
TxCell txVoronoi(vec2 uv, vec2 cells, float jitter, int seed) {
  vec2 p = uv * cells;
  ivec2 period = ivec2(cells + 0.5);
  vec2 ip = floor(p), fp = p - ip;
  ivec2 c = ivec2(ip);
  float d1 = 1e9, d2 = 1e9;
  vec2 mr = vec2(0.0), mr2 = vec2(0.0); ivec2 mo = ivec2(0);
  for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
    ivec2 o = ivec2(x, y);
    vec2 r = vec2(o) + 0.5 + jitter * (txHash2(txWrap(c + o, period), seed) - 0.5) - fp;
    float d = dot(r, r);
    if (d < d1) { d2 = d1; mr2 = mr; d1 = d; mr = r; mo = o; } else if (d < d2) { d2 = d; mr2 = r; }
  }
  TxCell o;
  o.f1 = sqrt(d1); o.f2 = sqrt(d2); o.toF1 = mr;
  o.edge = dot(0.5 * (mr + mr2), normalize(mr2 - mr + 1e-7));
  o.cell = txWrap(c + mo, period);
  o.id = txHash1(o.cell, seed + 977);
  o.centre = (p + mr) / cells;
  return o;
}
// As txVoronoi, with the exact distance to the nearest cell border (Quilez's
// two-pass method). Use it for cracks and joints; it doubles the cost.
TxCell txVoronoiEdge(vec2 uv, vec2 cells, float jitter, int seed) {
  TxCell o = txVoronoi(uv, cells, jitter, seed);
  vec2 p = uv * cells;
  ivec2 period = ivec2(cells + 0.5);
  vec2 ip = floor(p), fp = p - ip;
  ivec2 c = ivec2(ip);
  ivec2 mo = ivec2(floor(p + o.toF1)) - c;
  float e = 1e9;
  for (int y = -2; y <= 2; y++) for (int x = -2; x <= 2; x++) {
    ivec2 q = mo + ivec2(x, y);
    vec2 r = vec2(q) + 0.5 + jitter * (txHash2(txWrap(c + q, period), seed) - 0.5) - fp;
    vec2 dr = r - o.toF1;
    if (dot(dr, dr) > 1e-5) e = min(e, dot(0.5 * (o.toF1 + r), normalize(dr)));
  }
  o.edge = e;
  return o;
}
#endif
`;var Ar=`
uniform vec2 uRes;          // texels per tile (w, h)
uniform vec2 uSize;         // metres per tile (u, v)
uniform float uHeightScale; // metres for h = 0..1
ivec2 txWrapTexel(ivec2 c, ivec2 r) { return (c + r * 64) % r; }
// Bilinear fetch with wrap from an unfiltered (float) texture, uv in tile units.
vec4 txBilinear(highp sampler2D t, vec2 uv) {
  ivec2 r = textureSize(t, 0);
  vec2 p = uv * vec2(r) - 0.5;
  vec2 i = floor(p), f = p - i;
  ivec2 c = ivec2(i);
  vec4 a = texelFetch(t, txWrapTexel(c, r), 0), b = texelFetch(t, txWrapTexel(c + ivec2(1, 0), r), 0);
  vec4 d = texelFetch(t, txWrapTexel(c + ivec2(0, 1), r), 0), e = texelFetch(t, txWrapTexel(c + ivec2(1, 1), r), 0);
  return mix(mix(a, b, f.x), mix(d, e, f.x), f.y);
}
`,ed=`
void main() { gl_Position = vec4(position.xy, 0.0, 1.0); }
`,td=(a,e)=>`
${Ar}
${e}
${a}
uniform float uRelief;
layout(location = 0) out highp vec4 txOut;
void main() {
  vec2 uv = gl_FragCoord.xy / uRes;
  txOut = vec4(txErosionInit(uv) * uRelief, 0.0, 0.0, 0.0);
}`,ad=(a,e,t)=>`
${Ar}
${t?`uniform highp sampler2D uErosion;
uniform float uRelief;
vec4 txEroded(vec2 uv) { vec4 s = txBilinear(uErosion, uv); s.x /= uRelief; return s; }`:""}
${e}
#define TX_STAGE_HEIGHT
${a}
layout(location = 0) out highp vec4 txOut;
void main() {
  vec2 uv = gl_FragCoord.xy / uRes;
  txOut = txHeight(uv);
}`,od=`
${Ar}
uniform highp sampler2D uHeightTex;
uniform float uAoRadius;    // metres
uniform float uCurvRadius;  // metres
float Hn(ivec2 c) { return texelFetch(uHeightTex, txWrapTexel(c, ivec2(uRes)), 0).r * uHeightScale; }
float Hb(vec2 texelPos) { return txBilinear(uHeightTex, texelPos / uRes).r * uHeightScale; }
layout(location = 0) out highp vec4 txOut;
void main() {
  ivec2 c = ivec2(gl_FragCoord.xy);
  vec2 P = gl_FragCoord.xy;
  vec2 texel = uSize / uRes;
  float h = Hn(c);
  float tl = Hn(c + ivec2(-1, 1)), t = Hn(c + ivec2(0, 1)), tr = Hn(c + ivec2(1, 1));
  float l = Hn(c + ivec2(-1, 0)), r = Hn(c + ivec2(1, 0));
  float bl = Hn(c + ivec2(-1, -1)), b = Hn(c + ivec2(0, -1)), br = Hn(c + ivec2(1, -1));
  float dx = ((tr + 2.0 * r + br) - (tl + 2.0 * l + bl)) / (8.0 * texel.x);
  float dy = ((tl + 2.0 * t + tr) - (bl + 2.0 * b + br)) / (8.0 * texel.y);
  vec3 n = normalize(vec3(-dx, -dy, 1.0));
  // Horizon-based AO: the mean over 8 directions of the sine of the highest
  // horizon within uAoRadius (cosine-weighted visibility, roughly).
  float occ = 0.0, ring = 0.0;
  for (int d = 0; d < 8; d++) {
    float a = (float(d) + 0.5) * 0.785398;
    vec2 dir = vec2(cos(a), sin(a));
    float ms = 0.0;
    for (int s = 1; s <= 6; s++) {
      float k = float(s) / 6.0;
      float rm = uAoRadius * k * k + 0.7 * min(texel.x, texel.y);
      float dh = Hb(P + dir * rm / texel) - h;
      ms = max(ms, dh / sqrt(dh * dh + rm * rm));
    }
    occ += ms;
    ring += Hb(P + dir * uCurvRadius / texel);
  }
  float ao = clamp(1.0 - occ / 8.0, 0.0, 1.0);
  float convex = (h - ring / 8.0) / uCurvRadius;
  txOut = vec4(n.xy, ao, convex);
}`,sd=(a,e)=>`
${Ar}
uniform highp sampler2D uHeightTex;
uniform highp sampler2D uAnalysisTex;
uniform float uAoStrength;
struct TxGeo {
  float h;       // height 0..1 (x uHeightScale = metres)
  vec3 aux;      // the height pass's extra channels
  vec3 n;        // tangent-space normal from the height (Sobel)
  float ao;      // horizon AO of the height field at the set's aoRadius
  float convex;  // (h - ring mean) / curvRadius: > 0 on ridges and edges, < 0 in hollows
};
struct TxOut {
  vec3 albedo; float rough; float ao; vec3 n; float height;
  float f0;        // specular reflectance at normal incidence (0.02 water .. 0.08)
  float sparkle;   // glint facet density 0..1 (mica, quartz facets, salt crystals)
  float coat;      // clearcoat amount: water film on wet variants, wax cuticle
  float coatRough; // clearcoat roughness
  vec2 aniso;      // anisotropy direction (tangent space, unit; along the fibres)
  float anisoStrength;
  float sheen;     // fibre sheen amount
};
vec4 txHeightAt(vec2 uv) { return txBilinear(uHeightTex, uv); }
// Ring-mean height minus the centre at radius rm metres (metres; > 0 in hollows).
float txCavity(vec2 uv, float rm) {
  float s = 0.0, h = txHeightAt(uv).x;
  for (int d = 0; d < 8; d++) {
    float a = float(d) * 0.785398;
    s += txHeightAt(uv + vec2(cos(a), sin(a)) * rm / uSize).x;
  }
  return (s / 8.0 - h) * uHeightScale;
}
${e}
#define TX_STAGE_SURFACE
${a}
layout(location = 0) out highp vec4 txA;
layout(location = 1) out highp vec4 txB;
layout(location = 2) out highp vec4 txC;
#ifdef TX_ANISO
layout(location = 3) out highp vec4 txD;
#endif
void main() {
  ivec2 c = ivec2(gl_FragCoord.xy);
  vec2 uv = gl_FragCoord.xy / uRes;
  vec4 hh = texelFetch(uHeightTex, c, 0);
  vec4 an = texelFetch(uAnalysisTex, c, 0);
  TxGeo g;
  g.h = hh.x; g.aux = hh.yzw;
  g.n = vec3(an.xy, sqrt(max(0.0, 1.0 - dot(an.xy, an.xy))));
  g.ao = an.z; g.convex = an.w;
  TxOut o;
  o.albedo = vec3(0.5); o.rough = 0.8; o.ao = 1.0; o.n = g.n; o.height = g.h;
  o.f0 = 0.04; o.sparkle = 0.0; o.coat = 0.0; o.coatRough = 0.08;
  o.aniso = vec2(1.0, 0.0); o.anisoStrength = 0.0; o.sheen = 0.0;
  txSurface(uv, g, o);
  txA = vec4(clamp(o.albedo, 0.0, 1.0), clamp(o.ao * mix(1.0, g.ao, uAoStrength), 0.0, 1.0));
  txB = vec4(clamp(o.n.xy * 0.5 + 0.5, 0.0, 1.0), clamp(o.rough, 0.0, 1.0), clamp(o.height, 0.0, 1.0));
  txC = clamp(vec4(o.coat, o.coatRough, o.sparkle, o.f0 / 0.08), 0.0, 1.0);
#ifdef TX_ANISO
  vec2 ad = normalize(o.aniso + vec2(1e-6, 0.0));
  txD = clamp(vec4(ad * 0.5 + 0.5, o.anisoStrength, o.sheen), 0.0, 1.0);
#endif
}`,$i=`
${Ar}
uniform highp sampler2D uState;
uniform highp sampler2D uFlux;
uniform vec2 uTilt;
uniform float uDt, uRain, uCapacity, uDissolve, uDeposit, uEvap, uTalus, uThermal;
ivec2 R() { return textureSize(uState, 0); }
vec4 S(ivec2 c) { return texelFetch(uState, txWrapTexel(c, R()), 0); }
vec4 F(ivec2 c) { return texelFetch(uFlux, txWrapTexel(c, R()), 0); }
// Velocity from the flux field (texels per unit time) given water depth d.
vec2 txVel(ivec2 c, float d) {
  vec4 f = F(c);
  float u = (F(c + ivec2(-1, 0)).y - f.x + f.y - F(c + ivec2(1, 0)).x) * 0.5;
  float v = (F(c + ivec2(0, -1)).w - f.z + f.w - F(c + ivec2(0, 1)).z) * 0.5;
  return vec2(u, v) / max(d, 0.02);
}
layout(location = 0) out highp vec4 txOut;
`,rd=`
${$i}
void main() {
  ivec2 c = ivec2(gl_FragCoord.xy);
  vec4 s = S(c);
  float d = s.y + uRain * uDt;
  float H0 = s.x + d;
  vec4 Hn = vec4(S(c + ivec2(-1, 0)).x + S(c + ivec2(-1, 0)).y, S(c + ivec2(1, 0)).x + S(c + ivec2(1, 0)).y,
                 S(c + ivec2(0, -1)).x + S(c + ivec2(0, -1)).y, S(c + ivec2(0, 1)).x + S(c + ivec2(0, 1)).y);
  vec4 tilt = vec4(-uTilt.x, uTilt.x, -uTilt.y, uTilt.y);
  vec4 f = max(vec4(0.0), F(c) + uDt * 9.81 * (H0 - Hn + tilt));
  float sum = dot(f, vec4(1.0));
  float k = sum > 0.0 ? min(1.0, d / (sum * uDt)) : 0.0;
  txOut = f * k;
}`,id=`
${$i}
void main() {
  ivec2 c = ivec2(gl_FragCoord.xy);
  vec4 s = S(c), f = F(c);
  float d1 = s.y + uRain * uDt;
  float inflow = F(c + ivec2(-1, 0)).y + F(c + ivec2(1, 0)).x + F(c + ivec2(0, -1)).w + F(c + ivec2(0, 1)).z;
  float d2 = max(0.0, d1 + uDt * (inflow - dot(f, vec4(1.0))));
  float dm = 0.5 * (d1 + d2);
  vec2 vel = txVel(c, dm);
  // Local slope of the terrain (plus the tilt).
  vec2 gb = 0.5 * vec2(S(c + ivec2(1, 0)).x - S(c + ivec2(-1, 0)).x, S(c + ivec2(0, 1)).x - S(c + ivec2(0, -1)).x) - uTilt;
  float sinA = length(gb) / sqrt(1.0 + dot(gb, gb));
  float cap = uCapacity * max(sinA, 0.03) * length(vel) * min(dm, 1.0);
  float b = s.x, sed = s.z;
  if (cap > sed) { float e = uDissolve * (cap - sed) * uDt * 10.0; b -= e; sed += e; }
  else { float e = uDeposit * (sed - cap) * uDt * 10.0; b += e; sed -= e; }
  d2 *= 1.0 - uEvap * uDt;
  float flow = mix(s.w, length(vel) * dm, 0.02);
  txOut = vec4(b, d2, sed, flow);
}`,nd=`
${$i}
void main() {
  ivec2 c = ivec2(gl_FragCoord.xy);
  vec4 s = S(c);
  vec2 vel = txVel(c, s.y);
  vec2 from = (vec2(c) + 0.5 - vel * uDt) / vec2(R());
  s.z = txBilinear(uState, from).z;
  txOut = s;
}`,ld=`
${$i}
void main() {
  ivec2 c = ivec2(gl_FragCoord.xy);
  vec4 s = S(c);
  float db = 0.0;
  for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
    if (x == 0 && y == 0) continue;
    ivec2 o = ivec2(x, y);
    float dist = length(vec2(o));
    // Height difference including the tilt plane (uTilt points downhill).
    float dh = S(c + o).x - s.x - dot(uTilt, vec2(o));
    float ex = abs(dh) - uTalus * dist;
    if (ex > 0.0) db += sign(dh) * ex / dist;
  }
  s.x += uThermal * db;
  txOut = s;
}`,cd=`
uniform highp sampler2D uTex;
layout(location = 0) out highp vec4 txOut;
void main() { txOut = textureLod(uTex, vec2(0.5), 16.0); }
`;var qi=null,$l=new Le.OrthographicCamera(-1,1,1,-1,0,1),Xa=class{constructor(e,t={},o={}){qi||(qi=new Le.BufferGeometry,qi.setAttribute("position",new Le.Float32BufferAttribute([-1,-1,0,3,-1,0,-1,3,0],3))),this.material=new Le.ShaderMaterial({glslVersion:Le.GLSL3,vertexShader:ed,fragmentShader:e,defines:o,uniforms:Object.assign({uRes:{value:new Le.Vector2},uSize:{value:new Le.Vector2},uHeightScale:{value:1}},t),depthTest:!1,depthWrite:!1,blending:Le.NoBlending,toneMapped:!1}),this.mesh=new Le.Mesh(qi,this.material),this.mesh.frustumCulled=!1}get u(){return this.material.uniforms}run(e,t){e.setRenderTarget(t),e.render(this.mesh,$l)}dispose(){this.material.dispose()}},F1=(a,e)=>new Le.WebGLRenderTarget(a,e,{type:Le.FloatType,format:Le.RGBAFormat,depthBuffer:!1,minFilter:Le.NearestFilter,magFilter:Le.NearestFilter,generateMipmaps:!1,wrapS:Le.RepeatWrapping,wrapT:Le.RepeatWrapping});function H1(a,e,t,o){let s=new Le.WebGLRenderTarget(a,e,{count:o,type:Le.UnsignedByteType,format:Le.RGBAFormat,depthBuffer:!1,minFilter:Le.LinearMipmapLinearFilter,magFilter:Le.LinearFilter,generateMipmaps:!0,wrapS:Le.RepeatWrapping,wrapT:Le.RepeatWrapping,anisotropy:t});return s.textures.forEach((r,i)=>{r.colorSpace=i===0?Le.SRGBColorSpace:Le.NoColorSpace}),s}var D1={facets:.6,spread:.35,tolerance:.03,coverage:.3,f0:.05},Vl=(a={})=>Object.entries(a).map(([e,t])=>`#define ${e} ${t}`).join(`
`),P1={iterations:80,relief:24,dt:.05,rain:.02,capacity:1,dissolve:.3,deposit:.3,evap:.05,talus:.6,thermal:.1,tilt:[0,0],scale:1};async function hd(a,e,{quality:t="high",progressive:o=!1,onSet:s=null,between:r=null}={}){let i=performance.now(),n=t==="low",l=a.capabilities.getMaxAnisotropy(),h=()=>new Promise(C=>typeof requestAnimationFrame=="function"?requestAnimationFrame(()=>C()):setTimeout(C,0)),c=new Xa(od,{uHeightTex:{value:null},uAoRadius:{value:.01},uCurvRadius:{value:.005}}),u=()=>({uState:{value:null},uFlux:{value:null},uTilt:{value:new Le.Vector2},uDt:{value:0},uRain:{value:0},uCapacity:{value:0},uDissolve:{value:0},uDeposit:{value:0},uEvap:{value:0},uTalus:{value:0},uThermal:{value:0}}),d={flux:new Xa(rd,u()),water:new Xa(id,u()),advect:new Xa(nd,u()),thermal:new Xa(ld,u())},f=new Xa(cd,{uTex:{value:null}}),p=[c,f,...Object.values(d)],m=0,v=async(C,H)=>{let D=performance.now(),G=new Le.Scene;for(let K of C)G.add(K.mesh);H?a.compile(G,$l):await a.compileAsync(G,$l),m+=performance.now()-D},x=e.map(C=>{let H=C.glsl,D=C.erosion?Object.assign({},P1,C.erosion):null,G=new Xa(ad(Vl(C.defines)+`
`+H,Rr,!!D),D?{uErosion:{value:null},uRelief:{value:1}}:{}),K=D?new Xa(td(Vl(C.defines)+`
`+H,Rr),{uRelief:{value:1}}):null,Z=[{name:C.name,description:C.description,defines:{}},...C.variants||[]],ee=Z.map(V=>new Xa(sd(Vl(Object.assign({},C.defines,V.defines,C.anisotropy?{TX_ANISO:1}:{}))+`
`+H,Rr),{uHeightTex:{value:null},uAnalysisTex:{value:null},uAoStrength:{value:C.aoStrength??1}}));return{def:C,erosion:D,height:G,erosionInit:K,variants:Z,surfaces:ee,own:[G,...ee,...K?[K]:[]]}}),g=[...p,...x.flatMap(C=>C.own)];if(o)await v(p,!0);else if(r)for(let C of g)await r(),await v([C],!1);else await v(g,!1);let w=new Map,E=(C,H,D)=>{let G=`${C}x${H}:${D}`;return w.has(G)||w.set(G,F1(C,H)),w.get(G)},b=new Le.WebGLRenderTarget(8,1,{type:Le.FloatType,depthBuffer:!1}),y=new Float32Array(32),S=new Map;for(let{def:C,erosion:H,height:D,erosionInit:G,variants:K,surfaces:Z,own:ee}of x){o&&await h();let V=n?C.res.map(N=>Math.max(64,N>>1)):C.res,[W,Y]=V,q=m;o&&await v(ee,!0);let ue=m-q,I=a.getRenderTarget(),L=a.autoClear;a.autoClear=!1;let _=(N,te=W,J=Y)=>{N.u.uRes.value.set(te,J),N.u.uSize.value.set(C.size[0],C.size[1]),N.u.uHeightScale.value=C.heightScale},M=performance.now(),z=0,P=E(W,Y,"h"),k=E(W,Y,"a");if(H){let N=performance.now(),te=H,J=Math.max(32,Math.round(W*te.scale)),ae=Math.max(32,Math.round(Y*te.scale)),me=[E(J,ae,"s0"),E(J,ae,"s1")],ie=[E(J,ae,"f0"),E(J,ae,"f1")];for(let X of ie)a.setRenderTarget(X),a.setClearColor(0,0),a.clear();_(G,J,ae),G.u.uRelief.value=te.relief,G.run(a,me[0]);for(let X of Object.values(d)){let se=X.u;se.uRes.value.set(J,ae),se.uDt.value=te.dt,se.uRain.value=te.rain,se.uCapacity.value=te.capacity,se.uDissolve.value=te.dissolve,se.uDeposit.value=te.deposit,se.uEvap.value=te.evap,se.uTalus.value=te.talus,se.uThermal.value=te.thermal,se.uTilt.value.set(te.tilt[0],te.tilt[1])}let ve=0,we=0,de=(X,se)=>{X.u.uState.value=me[ve].texture,X.u.uFlux.value=ie[we].texture,se?(X.run(a,me[1-ve]),ve=1-ve):(X.run(a,ie[1-we]),we=1-we)};for(let X=0;X<te.iterations;X++)de(d.flux,!1),de(d.water,!0),de(d.advect,!0),de(d.thermal,!0);D.u.uErosion.value=me[ve].texture,D.u.uRelief.value=te.relief,z=performance.now()-N}_(D),D.run(a,P),_(c),c.u.uHeightTex.value=P.texture,c.u.uAoRadius.value=C.aoRadius??.01,c.u.uCurvRadius.value=C.curvRadius??(C.aoRadius??.01)*.5,c.run(a,k);let T=C.anisotropy?4:3,F=K.map((N,te)=>{let J=H1(W,Y,l,T),ae=Z[te];return _(ae),ae.u.uHeightTex.value=P.texture,ae.u.uAnalysisTex.value=k.texture,ae.run(a,J),{name:N.name,description:N.description,parent:te?C.name:null,size:C.size.slice(),res:[W,Y],heightScale:C.heightScale,tileable:C.tileable!==!1,A:J.textures[0],B:J.textures[1],C:J.textures[2],D:J.textures[3]||null,renderTarget:J,glint:Object.assign({},D1,C.glint),specularColor:C.specularColor||[1,1,1],mean:new Le.Color,meanRough:0,meanAo:1,bakeMs:0,compileMs:0,erosionMs:z,bytes:W*Y*4*T*4/3}});F.forEach((N,te)=>{for(let J=0;J<2;J++)f.u.uTex.value=J?N.B:N.A,b.viewport.set(te*2+J,0,1,1),f.run(a,b)}),a.readRenderTargetPixels(b,0,0,F.length*2,1,y);let B=performance.now()-M;F.forEach((N,te)=>{N.mean.setRGB(y[te*8],y[te*8+1],y[te*8+2]),N.meanAo=y[te*8+3],N.meanRough=y[te*8+6],N.bakeMs=B/F.length,N.compileMs=ue/F.length,S.set(N.name,N)}),a.setRenderTarget(I),a.autoClear=L;for(let N of ee)N.dispose();if(s)for(let N of F)s(N)}b.dispose();for(let C of w.values())C.dispose();for(let C of p)C.dispose();let R=performance.now()-i,A=0;for(let C of S.values())A+=C.bytes;return{sets:S,stats:{quality:t,progressive:o,compileMs:m,bakeMs:R-m,totalMs:R,bytes:A}}}await Kl();var rg=`
#ifndef TX_SAMPLE_CORE
#define TX_SAMPLE_CORE
struct TxSample {
  vec3 albedo; float ao; vec3 n; float rough; float height;
  float f0; float sparkle; float coat; float coatRough; vec2 anisoDir; float aniso; float sheen;
};
TxSample txDecode(vec4 a, vec4 b) {
  TxSample s;
  s.albedo = a.rgb; s.ao = a.a;
  vec2 nxy = b.rg * 2.0 - 1.0;
  s.n = vec3(nxy, sqrt(max(0.0, 1.0 - dot(nxy, nxy))));
  s.rough = b.b; s.height = b.a;
  s.f0 = 0.04; s.sparkle = 0.0; s.coat = 0.0; s.coatRough = 0.1;
  s.anisoDir = vec2(1.0, 0.0); s.aniso = 0.0; s.sheen = 0.0;
  return s;
}
void txAddC(inout TxSample s, vec4 c) { s.coat = c.r; s.coatRough = c.g; s.sparkle = c.b; s.f0 = 0.08 * c.a; }
void txAddD(inout TxSample s, vec4 d) {
  vec2 v = d.rg * 2.0 - 1.0;
  float l = length(v);
  s.anisoDir = l > 1e-3 ? v / l : vec2(1.0, 0.0);
  s.aniso = d.b; s.sheen = d.a;
}

float txSeedHash(float s) { return fract(sin(s * 12.9898 + 4.1414) * 43758.5453); }
float txSeedFromMatrix(mat4 m) { return fract(dot(m[3].xyz, vec3(0.1031, 0.1030, 0.0973)) * 17.0 + dot(m[0].xyz, vec3(3.3, 1.7, 2.9))); }

struct TxXform { mat2 rot; vec2 off; };
TxXform txInstanceXform(float seed, int mode) {
  TxXform x;
  float h0 = txSeedHash(seed), h1 = txSeedHash(seed + 17.31), h2 = txSeedHash(seed + 41.7);
  x.off = vec2(h0, h1);
  float a = 0.0;
  if (mode == 1) a = h2 < 0.5 ? 0.0 : 3.14159265;
  else if (mode == 2) a = floor(h2 * 4.0) * 1.5707963;
  else if (mode == 3) a = h2 * 6.2831853;
  float c = cos(a), s = sin(a);
  x.rot = mat2(c, s, -s, c);
  return x;
}
// The dominant triplanar projection: its uv and its right-handed tangent
// frame (T, B, axis), for effects that need one coherent parameterisation
// (glints).
vec2 txTriplanarDominant(vec3 p, vec3 N, float tile, out mat3 frame) {
  vec3 a = abs(N), q = p / tile;
  if (a.x >= a.y && a.x >= a.z) { float sg = N.x < 0.0 ? -1.0 : 1.0; frame = mat3(vec3(0.0, 0.0, -sg), vec3(0.0, 1.0, 0.0), vec3(sg, 0.0, 0.0)); return vec2(-sg * q.z, q.y); }
  if (a.y >= a.z) { float sg = N.y < 0.0 ? -1.0 : 1.0; frame = mat3(vec3(1.0, 0.0, 0.0), vec3(0.0, 0.0, -sg), vec3(0.0, sg, 0.0)); return vec2(q.x, -sg * q.z); }
  float sg = N.z < 0.0 ? -1.0 : 1.0; frame = mat3(vec3(sg, 0.0, 0.0), vec3(0.0, 1.0, 0.0), vec3(0.0, 0.0, sg)); return vec2(sg * q.x, q.y);
}

// ---- Glints ------------------------------------------------------------
// A population of small mirror-like facets (mica flakes, quartz faces, salt
// crystals, wet grains) with Beckmann-distributed slopes of spread
// glint.y. A facet sends the sun to the eye when its slope lies within
// glint.z (sun disc + facet flatness) of the slope that maps L to V.
// The surface is divided into cells about one pixel footprint in size (2^l
// texels, l from the uv derivatives, blended between two levels); each cell
// holds sparkle x glint.x x cellArea facets, and the number aligned with the
// half vector is drawn from its binomial law (Poisson / normal approximation)
// with a hash of the cell and of the half vector's slope cell (bilinearly
// blended so glints fade rather than pop as the sun or eye moves). The count
// divided by its expectation is the glint NDF over the expected one: up close
// single facets flash; as the footprint covers more facets the estimate's
// variance falls as 1/N and it converges to the smooth Beckmann lobe, so there
// is no shimmer at distance. The sparkle density comes from C's mip at the
// cell level, i.e. averaged over the cell.
uvec4 txPcg4(uvec4 v) {
  v = v * 1664525u + 1013904223u;
  v.x += v.y * v.w; v.y += v.z * v.x; v.z += v.x * v.y; v.w += v.y * v.z;
  v ^= v >> 16u;
  v.x += v.y * v.w; v.y += v.z * v.x; v.z += v.x * v.y; v.w += v.y * v.z;
  return v;
}
float txGlintCount(float N, float p, vec2 u) {
  float m = N * p;
  if (m < 8.0) {
    float P = exp(-m), F = P, k = 0.0;
    for (int i = 0; i < 24; i++) { if (u.x <= F) break; k += 1.0; P *= m / k; F += P; }
    return k;
  }
  float g = sqrt(-2.0 * log(max(u.x, 1e-7))) * cos(6.2831853 * u.y);
  return max(0.0, m + sqrt(m * (1.0 - p)) * g);
}

vec2 txApply(TxXform x, vec2 uv) { return x.rot * uv + x.off; }
vec3 txUnrotate(TxXform x, vec3 n) { return vec3(transpose(x.rot) * n.xy, n.z); }

// Wet surfaces (after Lagarde 2013): porous materials darken as water fills
// the pores, and a water film lowers roughness.
void txWet(inout vec3 albedo, inout float rough, float wet, float porosity) {
  albedo *= mix(1.0, mix(0.85, 0.35, porosity), wet);
  rough = mix(rough, mix(0.08, 0.35, porosity), wet * 0.85);
}

// One map read, from a sampler2D or from a layer of a sampler2DArray.
vec4 txTex(sampler2D T, vec2 uv) { return texture(T, uv); }
vec4 txTexGrad(sampler2D T, vec2 uv, vec2 dx, vec2 dy) { return textureGrad(T, uv, dx, dy); }
vec4 txTexLod(sampler2D T, vec2 uv, float lod) { return textureLod(T, uv, lod); }
vec4 txTex(sampler2DArray T, float layer, vec2 uv) { return texture(T, vec3(uv, layer)); }
vec4 txTexGrad(sampler2DArray T, float layer, vec2 uv, vec2 dx, vec2 dy) { return textureGrad(T, vec3(uv, layer), dx, dy); }
vec4 txTexLod(sampler2DArray T, float layer, vec2 uv, float lod) { return textureLod(T, vec3(uv, layer), lod); }
`,Bd=`
TxSample txSample(sampler2D A, sampler2D B, vec2 uv) { return txDecode(texture(@A, uv), texture(@B, uv)); }

TxSample txSampleGrad(sampler2D A, sampler2D B, vec2 uv, vec2 dx, vec2 dy) {
  return txDecode(textureGrad(@A, uv, dx, dy), textureGrad(@B, uv, dx, dy));
}
vec4 txTriplanarTex(sampler2D T, vec3 p, vec3 N, float tile, float sharpness) {
  vec3 w = pow(abs(N), vec3(sharpness));
  w /= max(dot(w, vec3(1.0)), 1e-5);
  vec3 sg = vec3(N.x < 0.0 ? -1.0 : 1.0, N.y < 0.0 ? -1.0 : 1.0, N.z < 0.0 ? -1.0 : 1.0);
  vec3 q = p / tile;
  return texture(@T, vec2(-sg.x * q.z, q.y)) * w.x + texture(@T, vec2(q.x, -sg.y * q.z)) * w.y + texture(@T, vec2(sg.z * q.x, q.y)) * w.z;
}
// glint = (facets per texel at sparkle 1, slope spread, slope tolerance, unused).
float txGlintD(sampler2D C, vec2 uv, vec2 dx, vec2 dy, vec2 res, vec3 Hts, vec4 glint) {
  if (Hts.z <= 0.05) return 0.0;
  vec2 px = dx * res, py = dy * res;
  float area = max(abs(px.x * py.y - px.y * py.x), 1e-10);
  float l = clamp(0.5 * log2(area), -4.0, 10.0);
#ifdef TX_GLINT_NAIVE
  l = 0.0;   // test control: fixed texel-sized cells, no footprint filtering
#endif
  float l0 = floor(l), t = l - l0;
  vec2 slope = -Hts.xy / Hts.z;
  float a2 = glint.y * glint.y, rc = glint.z, disc = 3.14159265 * rc * rc;
  float p = min(exp(-dot(slope, slope) / a2) / (3.14159265 * a2) * disc, 1.0);
  vec2 q = slope / rc - 0.5;
  vec2 qi = floor(q), qf = q - qi;
  qf = qf * qf * (3.0 - 2.0 * qf);
  float D = 0.0;
  for (int i = 0; i < 2; i++) {
    float li = l0 + float(i);
    float sz = exp2(li);
    ivec2 cells = ivec2(max(floor(res / sz + 0.5), 1.0));
    ivec2 c = (ivec2(floor(uv * vec2(cells))) + cells * 8192) % cells;   // % is undefined for negatives
    float dens = textureLod(@C, uv, max(li, 0.0)).b;
    float N = dens * glint.x * sz * sz;
    if (N < 1e-5) continue;
    float cnt = 0.0;
    for (int k = 0; k < 4; k++) {
      vec2 o = vec2(float(k & 1), float(k >> 1));
      ivec2 sq = ivec2(qi + o) + 32768;
      uvec4 h = txPcg4(uvec4(uvec2(c), uint(sq.x) ^ (uint(int(li) + 16) << 20), uint(sq.y)));
      vec2 u = vec2(h.xy) * (1.0 / 4294967296.0);
      vec2 w = mix(1.0 - qf, qf, o);
      cnt += w.x * w.y * txGlintCount(N, p, u);
    }
    // count / (facets x disc) estimates the slope density; x sparkle density.
    D += (i == 0 ? 1.0 - t : t) * dens * cnt / (N * disc);
  }
  float z2 = Hts.z * Hts.z;
  return D / (z2 * z2);
}
// Radiance factor of the glints for one light: multiply by the light colour
// (three's directLight.color, shadow already applied). tbn: orthonormal
// frame (T, B, N) in the space of L and V; coverage: share of the surface the
// glint facets cover at sparkle 1; f0g: their F0. Clamped against fireflies.
vec3 txGlint(sampler2D C, vec2 uv, vec2 dx, vec2 dy, vec2 res, mat3 tbn, vec3 L, vec3 V, vec4 glint, float coverage, float f0g) {
  vec3 N = tbn[2];
  float NL = dot(N, L), NV = dot(N, V);
  if (NL <= 0.0 || NV <= 0.0) return vec3(0.0);
  vec3 H = normalize(L + V);
  vec3 Hts = vec3(dot(H, tbn[0]), dot(H, tbn[1]), dot(H, N));
  float D = txGlintD(@C, uv, dx, dy, res, Hts, glint);
  float F = f0g + (1.0 - f0g) * pow(1.0 - max(dot(V, H), 0.0), 5.0);
  return vec3(min(coverage * F * D / (4.0 * max(NV, 0.2)), 40.0));
}
TxSample txSampleInstanced(sampler2D A, sampler2D B, vec2 uv, float seed, int mode) {
  TxXform x = txInstanceXform(seed, mode);
  TxSample s = txSample(@A, @B, txApply(x, uv));
  s.n = txUnrotate(x, s.n);
  return s;
}
// Triplanar with per-axis tangent frames chosen right-handed about the face
// normal, so bumps light the same way on every side; normals blend by adding
// each projection's tangent offset to the geometric normal (UDN).
TxSample txTriplanar(sampler2D A, sampler2D B, vec3 p, vec3 N, float tile, float sharpness) {
  vec3 w = pow(abs(N), vec3(sharpness));
  w /= max(dot(w, vec3(1.0)), 1e-5);
  vec3 sg = vec3(N.x < 0.0 ? -1.0 : 1.0, N.y < 0.0 ? -1.0 : 1.0, N.z < 0.0 ? -1.0 : 1.0);
  vec3 q = p / tile;
  TxSample sx = txSample(@A, @B, vec2(-sg.x * q.z, q.y));
  TxSample sy = txSample(@A, @B, vec2(q.x, -sg.y * q.z));
  TxSample sz = txSample(@A, @B, vec2(sg.z * q.x, q.y));
  TxSample o;
  o.albedo = sx.albedo * w.x + sy.albedo * w.y + sz.albedo * w.z;
  o.ao = sx.ao * w.x + sy.ao * w.y + sz.ao * w.z;
  o.rough = sx.rough * w.x + sy.rough * w.y + sz.rough * w.z;
  o.height = sx.height * w.x + sy.height * w.y + sz.height * w.z;
  vec3 tx = vec3(0.0, 0.0, -sg.x) * sx.n.x + vec3(0.0, 1.0, 0.0) * sx.n.y;
  vec3 ty = vec3(1.0, 0.0, 0.0) * sy.n.x + vec3(0.0, 0.0, -sg.y) * sy.n.y;
  vec3 tz = vec3(sg.z, 0.0, 0.0) * sz.n.x + vec3(0.0, 1.0, 0.0) * sz.n.y;
  o.n = normalize(N + tx * w.x + ty * w.y + tz * w.z);
  return o;
}
float txDisplace(sampler2D B, vec2 uv, float heightScale) {
  return (textureLod(@B, uv, 0.0).a - 0.5) * heightScale;
}
`,ig=`
#ifndef TX_SAMPLE_FRAG
#define TX_SAMPLE_FRAG

vec3 txDetail(vec3 macroTint, vec3 detailAlbedo, vec3 detailMean, float amount) {
  return macroTint * mix(vec3(1.0), detailAlbedo / max(detailMean, vec3(1e-3)), amount);
}

mat3 txCotangentFrame(vec3 N, vec3 p, vec2 uv) {
  vec3 dp1 = dFdx(p), dp2 = dFdy(p);
  vec2 duv1 = dFdx(uv), duv2 = dFdy(uv);
  vec3 dp2perp = cross(dp2, N), dp1perp = cross(N, dp1);
  vec3 T = dp2perp * duv1.x + dp1perp * duv2.x;
  vec3 Bt = dp2perp * duv1.y + dp1perp * duv2.y;
  float m = max(dot(T, T), dot(Bt, Bt));
  float inv = m > 0.0 ? inversesqrt(m) : 0.0;
  return mat3(T * inv, Bt * inv, N);
}
vec3 txPerturb(mat3 tbn, vec3 nTS, float strength) {
  return normalize(tbn * vec3(nTS.xy * strength, nTS.z));
}
`,Gd=`
vec2 txParallax(sampler2D B, vec2 uv, vec3 viewTS, float depthUv, int steps) {
  vec2 dx = dFdx(uv), dy = dFdy(uv);
  float n = float(steps);
  vec2 delta = -viewTS.xy / max(viewTS.z, 0.15) * depthUv / n;
  float layer = 1.0 / n, cur = 0.0;
  vec2 p = uv;
  float depth = 1.0 - textureGrad(@B, p, dx, dy).a;
  float prevDepth = depth;
  for (int i = 0; i < 64; i++) {
    if (i >= steps || cur >= depth) break;
    p += delta; cur += layer;
    prevDepth = depth;
    depth = 1.0 - textureGrad(@B, p, dx, dy).a;
  }
  // Linear refinement between the last two layers.
  float after = depth - cur, before = prevDepth - (cur - layer);
  float t = after / min(after - before, -1e-5);
  return p - delta * clamp(t, 0.0, 1.0);
}
`;function Xi(a,e){return e?a.replace(/\bsampler2D (\w+)/g,"sampler2DArray $1, float $1Layer").replace(/\btexture(|Grad|Lod)\(@(\w+), /g,"txTex$1($2, $2Layer, ").replace(/@(\w+)/g,"$1, $1Layer"):a.replace(/@(\w+)/g,"$1")}var Od=rg+Xi(Bd,!1)+Xi(Bd,!0)+`#endif
`,ng=ig+Xi(Gd,!1)+Xi(Gd,!0)+`#endif
`,Yl=Od,ns=Od+ng;import*as Da from"./vendor/three-0.187.0/three.module.js";var lg=["A","B","C","size","res","heightScale","glint","specularColor"];function cg(a,e){if(!a)throw new Error(`${e}: no texture set (got ${a}); call it after bakeTextureSets() has resolved, with a name from TEXTURE_SET_NAMES`);for(let t of lg)if(a[t]==null)throw new Error(`${e}: texture set '${a.name??"?"}' has no '${t}'`);if(a.size.length!==2||a.res.length!==2)throw new Error(`${e}: texture set '${a.name}' needs size and res as [u, v]`)}function Ql(a,e,t={}){cg(e,"applyTextureSet");let o={mapping:"uv",uvMetres:null,vertexPars:"",repeat:[1,1],seed:null,rotation:0,tile:e.size[0],sharpness:4,displacement:0,pom:0,pomScale:1,normalScale:1,aoIntensity:1,aoDirect:.3,glints:1,grey:null,glintOnly:!1,glintNaive:!1},s={};for(let f of Object.keys(o))s[f]=t[f]??o[f];if(!Array.isArray(s.repeat)||s.repeat.length!==2)throw new Error(`applyTextureSet('${e.name}'): repeat must be [u, v], got ${JSON.stringify(t.repeat)}`);let r=s.mapping==="triplanar",i=!!a.isMeshPhysicalMaterial,n=i&&!!e.D&&!r;a.roughness=1,i&&(a.clearcoat=1,n&&(a.anisotropy=1)),a.defines=Object.assign(a.defines||{},{TX_ROT:s.rotation|0,...r?{TX_TRIPLANAR:""}:{},...s.displacement?{TX_DISPLACE:""}:{},...s.pom&&!r?{TX_POM:s.pom|0}:{},...e.D?{TX_HAS_D:""}:{},...s.glints>0?{TX_GLINTS:""}:{},...s.grey!=null?{TX_GREY:Number(s.grey).toFixed(4)}:{},...s.glintOnly?{TX_GLINT_ONLY:""}:{},...s.glintNaive?{TX_GLINT_NAIVE:""}:{},...s.seed==="attribute"?{TX_SEED_ATTR:""}:s.seed==="matrix"?{TX_SEED_MATRIX:""}:{}});let l=e.glint,h={txMapA:{value:e.A},txMapB:{value:e.B},txMapC:{value:e.C},txMapD:{value:e.D||e.C},txTile:{value:new Da.Vector2(e.size[0],e.size[1])},txRes:{value:new Da.Vector2(e.res[0],e.res[1])},txRepeat:{value:new Da.Vector2(s.repeat[0],s.repeat[1])},txTriTile:{value:s.tile},txSharp:{value:s.sharpness},txDisp:{value:s.displacement*e.heightScale},txPomDepth:{value:s.pomScale*e.heightScale/e.size[0]},txNormalScale:{value:s.normalScale},txAo:{value:s.aoIntensity},txAoDirect:{value:s.aoDirect},txSpecColor:{value:new Da.Color().fromArray(e.specularColor)},txGlintP:{value:new Da.Vector4(l.facets,l.spread,l.tolerance,0)},txGlintK:{value:new Da.Vector3(l.coverage,l.f0,s.glints)}},c=s.uvMetres?`(${s.uvMetres}) / txTile`:"uv * txRepeat";a.userData.txBase||(a.userData.txBase={onBeforeCompile:a.onBeforeCompile,key:a.customProgramCacheKey});let u=a.userData.txBase.onBeforeCompile,d=a.userData.txBase.key;return a.onBeforeCompile=(f,p)=>{u&&u.call(a,f,p),Object.assign(f.uniforms,h),f.vertexShader=f.vertexShader.replace("#include <common>",`#include <common>
${s.vertexPars}
uniform sampler2D txMapA, txMapB;
uniform vec2 txTile, txRepeat;
uniform float txDisp, txTriTile, txSharp;
varying vec2 vTxUv;
varying float vTxSeed;
varying vec3 vTxPos, vTxNrm;
#ifdef TX_SEED_ATTR
attribute float aTexSeed;
#endif
${Yl}`).replace("#include <begin_vertex>",`#include <begin_vertex>
{
  vTxUv = ${c};
#if defined(TX_SEED_ATTR)
  vTxSeed = aTexSeed;
#elif defined(TX_SEED_MATRIX) && defined(USE_INSTANCING)
  vTxSeed = txSeedFromMatrix(instanceMatrix);
#else
  vTxSeed = 0.0;
#endif
  mat4 txM = modelMatrix;
#ifdef USE_INSTANCING
  txM = txM * instanceMatrix;
#endif
  vTxPos = (txM * vec4(transformed, 1.0)).xyz;
  vTxNrm = normalize(mat3(txM) * objectNormal);
#ifdef TX_DISPLACE
#ifdef TX_TRIPLANAR
  float txH = txTriplanar(txMapA, txMapB, vTxPos, vTxNrm, txTriTile, txSharp).height;
#else
  float txH = textureLod(txMapB, txApply(txInstanceXform(vTxSeed, TX_ROT), vTxUv), 0.0).a;
#endif
  transformed += normalize(objectNormal) * (txH - 0.5) * txDisp;
#endif
}`);let m=f.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D txMapA, txMapB, txMapC, txMapD;
uniform vec2 txRes;
uniform float txTriTile, txSharp, txPomDepth, txNormalScale, txAo, txAoDirect;
uniform vec3 txSpecColor, txGlintK;
uniform vec4 txGlintP;
varying vec2 vTxUv;
varying float vTxSeed;
varying vec3 vTxPos, vTxNrm;
${ns}`).replace("#include <map_fragment>",`
TxSample txs;
vec2 txuv = vec2(0.0);
vec3 txGlintAcc = vec3(0.0);
mat3 txGF = mat3(1.0);     // glint / anisotropy frame (view space), set with the normal
vec2 txGuv = vec2(0.0), txGdx = vec2(0.0), txGdy = vec2(0.0);
{
#ifdef TX_TRIPLANAR
  vec3 txNw = normalize(vTxNrm);
  txs = txTriplanar(txMapA, txMapB, vTxPos, txNw, txTriTile, txSharp);
  txAddC(txs, txTriplanarTex(txMapC, vTxPos, txNw, txTriTile, txSharp));
#else
  txuv = txApply(txInstanceXform(vTxSeed, TX_ROT), vTxUv);
#ifdef TX_POM
  vec3 txN0 = normalize(vNormal) * (gl_FrontFacing ? 1.0 : -1.0);
  mat3 txF = txCotangentFrame(txN0, -vViewPosition, txuv);
  vec3 txV = normalize(vViewPosition);
  vec3 txVts = vec3(dot(txV, normalize(txF[0])), dot(txV, normalize(txF[1])), dot(txV, txN0));
  txuv = txParallax(txMapB, txuv, txVts, txPomDepth, TX_POM);
#endif
  txs = txSample(txMapA, txMapB, txuv);
  txAddC(txs, texture(txMapC, txuv));
#ifdef TX_HAS_D
  txAddD(txs, texture(txMapD, txuv));
#endif
#endif
  diffuseColor.rgb *= txs.albedo;
#ifdef TX_GREY
  diffuseColor.rgb = vec3(TX_GREY);
#endif
}
#include <map_fragment>`).replace("#include <roughnessmap_fragment>",`float roughnessFactor = roughness * txs.rough;
#ifndef USE_CLEARCOAT
roughnessFactor = mix(roughnessFactor, max(txs.coatRough, 0.06), txs.coat * 0.85);
#endif`).replace("#include <normal_fragment_maps>",`
#ifdef TX_TRIPLANAR
  {
    vec3 txNw = normalize(mix(normalize(vTxNrm), txs.n, txNormalScale));
    normal = normalize((viewMatrix * vec4(txNw, 0.0)).xyz) * (gl_FrontFacing ? 1.0 : -1.0);
    mat3 fw;
    txGuv = txTriplanarDominant(vTxPos, normalize(vTxNrm), txTriTile, fw);
    vec3 T = mat3(viewMatrix) * fw[0];
    T = normalize(T - normal * dot(normal, T));
    txGF = mat3(T, cross(normal, T), normal);
  }
#else
  {
    mat3 tbn0 = txCotangentFrame(normal, -vViewPosition, txuv);
    normal = txPerturb(tbn0, txs.n, txNormalScale);
    vec3 T = normalize(tbn0[0] - normal * dot(normal, tbn0[0]));
    vec3 B = cross(normal, T);
    if (dot(B, tbn0[1]) < 0.0) B = -B;   // keep +v along the texture's +y
    txGF = mat3(T, B, normal);
    txGuv = txuv;
  }
#endif
  txGdx = dFdx(txGuv); txGdy = dFdy(txGuv);`).replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
{
  vec3 txF0 = vec3(txs.f0) * txSpecColor;
  material.specularColor = txF0;
  material.specularColorBlended = mix(txF0, diffuseColor.rgb, metalnessFactor);
  material.specularF90 = 1.0;
#ifdef USE_CLEARCOAT
  material.clearcoat = clamp(txs.coat, 0.0, 1.0);
  material.clearcoatRoughness = clamp(txs.coatRough, 0.03, 1.0);
#endif
#ifdef USE_SHEEN
  material.sheenColor *= txs.sheen;
#endif
#ifdef USE_ANISOTROPY
  {
    vec2 av = txs.anisoDir;
    material.anisotropy = clamp(txs.aniso * length(anisotropyVector), 0.0, 1.0);
    material.alphaT = mix(pow2(material.roughness), 1.0, pow2(material.anisotropy));
    material.anisotropyT = txGF[0] * av.x + txGF[1] * av.y;
    material.anisotropyB = txGF[1] * av.x - txGF[0] * av.y;
  }
#endif
}`).replace("#include <aomap_fragment>",`
{
  float txA = mix(1.0, txs.ao, txAo);
  reflectedLight.indirectDiffuse *= txA;
  reflectedLight.indirectSpecular *= txA;
  reflectedLight.directDiffuse *= mix(1.0, txA, txAoDirect);
#ifdef TX_GLINT_ONLY
  reflectedLight.directDiffuse = reflectedLight.indirectDiffuse = reflectedLight.indirectSpecular = vec3(0.0);
  reflectedLight.directSpecular = txGlintAcc;
#endif
}
#include <aomap_fragment>`);m=m.replace("#include <lights_fragment_begin>",Da.ShaderChunk.lights_fragment_begin),m=m.replace(/(getDirectionalLightInfo\( directionalLight, directLight \);[\s\S]*?RE_Direct\([^;]*\);)/,`$1
		#ifdef TX_GLINTS
		txGlintAcc += directLight.color * txGlintK.z * txGlint(txMapC, txGuv, txGdx, txGdy, txRes, txGF, directLight.direction, geometryViewDir, txGlintP, txGlintK.x, txGlintK.y);
		#endif`),m=m.replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
reflectedLight.directSpecular += txGlintAcc;`),f.fragmentShader=m},a.customProgramCacheKey=()=>`${d?d.call(a):""}|tx-${s.mapping}-${s.uvMetres||"uv"}`,a.needsUpdate=!0,a.userData.txUniforms=h,a}ql();var Yi=new Map,Zl=new Set,hg=null,J_=Us.flatMap(a=>[a.name,...(a.variants||[]).map(e=>e.name)]);async function Qi(a,{quality:e="high",names:t=null,progressive:o=!1,between:s=null}={}){let r=n=>!t||t.includes(n.name)||(n.variants||[]).some(l=>t.includes(l.name)),i=Us.filter(n=>r(n)&&!Yi.has(n.name)&&!Zl.has(n.name));if(i.length){for(let n of i)Zl.add(n.name);try{let{stats:n}=await hd(a,i,{quality:e,progressive:o,between:s,onSet:l=>Yi.set(l.name,l)});hg=n}finally{for(let n of i)Zl.delete(n.name)}}return Yi}var Zi=a=>Yi.get(a)||null;import*as Ht from"./vendor/three-0.187.0/three.module.js";var Oo={driftwood:"txWood","driftwood-damp":"txWoodDamp","driftwood-end":"txWoodEnd","redwood-root":"txRoot",post:"txPost",granite:"txGranite","granite-wet":"txGraniteWet",bluff:"txBluff",iceplant:"txIce"},dg=Object.keys(Oo).filter(a=>a!=="post"),ug={A:[255,255,255,255],B:[128,128,255,128],C:[0,26,0,128],D:[255,128,0,0]},en=[],Ji={};for(let a of dg){let e=Us.find(i=>i.name===a||(i.variants||[]).some(n=>n.name===a));if(!e)throw new Error(`world texture set '${a}' has no definition`);let t=`${e.res[0]}x${e.res[1]}`,o=en.find(i=>i.key===t);o||en.push(o={key:t,srgb:`txArr${t}Srgb`,linear:`txArr${t}Lin`,srgbLayers:[],linearLayers:[]});let s=(i,n)=>i.push({name:a,map:n})-1,r={group:o,A:s(o.srgbLayers,"A"),B:s(o.linearLayers,"B"),C:s(o.linearLayers,"C")};r.D=e.anisotropy?s(o.linearLayers,"D"):r.C,Ji[Oo[a]]=r}function Ud(a,e){let t=new Ht.DataArrayTexture(new Uint8Array(a.flatMap(o=>ug[o.map])),1,1,a.length);return t.colorSpace=e?Ht.SRGBColorSpace:Ht.NoColorSpace,t.wrapS=t.wrapT=Ht.RepeatWrapping,t.needsUpdate=!0,t}var Ft={uTxOn:{value:0}};for(let a of en)Ft[a.srgb]={value:Ud(a.srgbLayers,!0)},Ft[a.linear]={value:Ud(a.linearLayers,!1)};for(let a of Object.values(Oo))Ft[`${a}Res`]={value:new Ht.Vector2(1,1)},Ft[`${a}GlintP`]={value:new Ht.Vector4(1,.1,.1,0)},Ft[`${a}GlintK`]={value:new Ht.Vector3(0,.04,1)},Ft[`${a}Size`]={value:new Ht.Vector2(1,1)},Ft[`${a}HScale`]={value:0},Ft[`${a}Mean`]={value:new Ht.Color(.5,.5,.5)};function tn(a){return`uniform float uTxOn;
`+[...new Set(a.map(t=>{if(!Ji[t])throw new Error(`worldTexGLSL: '${t}' is not a world texture array set`);return Ji[t].group}))].map(t=>`uniform sampler2DArray ${t.srgb}, ${t.linear};
`).join("")+a.map(t=>{let o=Ji[t],s=o.group;return`#define ${t}A ${s.srgb}, ${o.A}.0
`+["B","C","D"].map(r=>`#define ${t}${r} ${s.linear}, ${o[r]}.0
`).join("")+`uniform vec2 ${t}Size, ${t}Res;
uniform float ${t}HScale;
uniform vec3 ${t}Mean, ${t}GlintK;
uniform vec4 ${t}GlintP;`}).join(`
`)}var e0=[],t0=!1;function $d(a){t0?a():e0.push(a)}function fg(a,e,t){let o=t.get(e[0].name),[s,r]=o.res,i=o[e[0].map],n=new Ht.DataArrayTexture(null,s,r,e.length);n.colorSpace=i.colorSpace,n.wrapS=i.wrapS,n.wrapT=i.wrapT,n.magFilter=i.magFilter,n.minFilter=i.minFilter,n.anisotropy=i.anisotropy,n.generateMipmaps=!0,n.mipmapsAutoUpdate=!1,n.source.dataReady=!1,n.needsUpdate=!0,a.initTexture(n);let l=Math.floor(Math.log2(Math.max(s,r)))+1,h=new Ht.Box2,c=new Ht.Vector3;return e.forEach(({name:u,map:d},f)=>{let p=t.get(u),m=p[d];if(p.res[0]!==s||p.res[1]!==r||m.colorSpace!==n.colorSpace)throw new Error(`world texture arrays: ${u}.${d} (${p.res.join("x")}, ${m.colorSpace}) does not match its array (${s}x${r}, ${n.colorSpace})`);for(let v=0;v<l;v++)h.min.set(0,0),h.max.set(Math.max(1,s>>v),Math.max(1,r>>v)),a.copyTextureToTexture(m,n,h,c.set(0,0,f),v,v)}),n}function Vd(a){let e=Object.keys(Oo).map(Zi);if(e.some(i=>!i))return!1;let t=new Map(e.map(i=>[i.name,i])),o=a.getRenderTarget(),s=a.getActiveCubeFace(),r=a.getActiveMipmapLevel();for(let i of en){for(let[n,l]of[[i.srgb,i.srgbLayers],[i.linear,i.linearLayers]]){let h=Ft[n].value;Ft[n].value=fg(a,l,t),h.dispose()}for(let{name:n}of i.srgbLayers){let l=t.get(n);l.renderTarget.dispose(),l.A=l.B=l.C=l.D=null}}for(a.setRenderTarget(o,s,r),Object.entries(Oo).forEach(([i,n])=>{let l=t.get(i);Ft[`${n}Size`].value.set(l.size[0],l.size[1]),Ft[`${n}HScale`].value=l.heightScale,Ft[`${n}Mean`].value.copy(l.mean),l.res&&Ft[`${n}Res`].value.set(l.res[0],l.res[1]),l.glint&&(Ft[`${n}GlintP`].value.set(l.glint.facets,l.glint.spread,l.glint.tolerance,0),Ft[`${n}GlintK`].value.set(l.glint.coverage,l.glint.f0,1))}),Ft.uTxOn.value=1,t0=!0;e0.length;)e0.shift()();return!0}var pg=0,Jl=!1,mg=120;function an(a){t0||Jl||Vd(a)||++pg<mg||(Jl=!0,Qi(a,{names:Object.keys(Oo)}).then(()=>{Jl=!1,Vd(a)}).catch(e=>{console.error("world texture bake failed",e)}))}import*as re from"./vendor/three-0.187.0/three.module.js";var o0=[26,38],Lr=2e3,on=16,kr=256,a0=6,qd=[40,52],sn=`gPCSSWeight = smoothstep(${qd[0].toFixed(1)}, ${qd[1].toFixed(1)}, vViewPosition.z);`,vg=[44,56],Pa={uGrassShadow:{value:new re.Vector4(0,0,1,1)},uDataAtlas:Lt.uniform,uGrassShadowView:{value:new re.Vector4(1,1,0,4)},uGrassShadowFar:{value:new re.Vector4(1,o0[0]-4,o0[1],0)}},Io=ko+`
#ifndef BEACH_GRASS_SHADOW_READ
#define BEACH_GRASS_SHADOW_READ
uniform ivec4 uGrassShadow;
uniform vec4 uGrassShadowView;
uniform vec4 uGrassShadowFar;
// Sun transmittance through the grass shadows at this pixel, for a surface
// at view depth 'depth' (m) under a grass canopy of the given amount (0..1).
// Bilinear over the half-resolution target, each texel counted only where
// its nearest shadow lies on this surface; easing to the canopy's mean
// shading where the casters end.
// The blurred target's red and alpha at texel ij, clamped to its edge.
vec2 grassShadowTexel(ivec2 ij) {
  ij = clamp(ij, ivec2(0), uGrassShadow.zw - 1);
  vec4 t = texelFetch(uDataAtlas, uGrassShadow.xy + ivec2(ij.x >> 1, ij.y), 0);
  return (ij.x & 1) == 0 ? t.xy : t.zw;
}
float grassShadowAt(float depth, float canopy) {
  if (uGrassShadowView.z < 0.5) return 1.0;
  vec2 size = vec2(uGrassShadow.zw);
  vec2 p = gl_FragCoord.xy * uGrassShadowView.xy * size - 0.5;
  vec2 f = fract(p), b = floor(p) + 0.5;
  // (Loose enough for the blur, which spreads a shadow's depth a few pixels
  // over ground whose depth changes fast at a grazing view.)
  float tolF = 0.2 + 0.02 * depth, tolB = 0.4 + 0.04 * depth;
  float sum = 0.0;
  for (int k = 0; k < int(uGrassShadowView.w); k++) {
    vec2 o = vec2(float(k & 1), float(k >> 1));
    vec2 s = grassShadowTexel(ivec2(floor(b + o)));   // (red, alpha)
    float w = mix(1.0 - f.x, f.x, o.x) * mix(1.0 - f.y, f.y, o.y);
    float sd = s.y * ${Lr.toFixed(1)};
    float off = s.y < 0.999 ? max(smoothstep(tolF, 2.0 * tolF, sd - depth), smoothstep(tolB, 2.0 * tolB, depth - sd)) : 1.0;
    sum += w * mix(s.x, 1.0, off);
  }
  // Beyond the blades' casting range, a grass canopy takes their mean shade.
  float far = mix(1.0, uGrassShadowFar.x, canopy * smoothstep(uGrassShadowFar.y, uGrassShadowFar.z, depth));
  return max(sum, 0.15) * far;
}
#endif
`,Kd=Ta,Xd=`
{
  // Where the sun ray through the vertex meets the ground: first the plane
  // through the clump's root with its slope, then two Newton steps on the
  // terrain heightmap (held to the root's exact height), so shadows bend
  // over hollows and rises instead of running into them.
  vec3 L = normalize(uSunDir);
  vec3 g0 = origin + vec3(0.0, 0.02, 0.0);
  vec3 P = vGrassWPos;
  float above = (P.y - g0.y) - aInst.x * (P.x - g0.x) - aInst.y * (P.z - g0.z);
  float rate = L.y - aInst.x * L.x - aInst.y * L.z;
  float along = clamp(above / max(rate, 0.01), 0.0, ${on.toFixed(1)});
  float dh = g0.y - terrainHeightAt(g0.xz);
  for (int i = 0; i < 2; i++) {
    vec2 q = P.xz - L.xz * along;
    float f = P.y - L.y * along - terrainHeightAt(q) - dh;
    vec2 e = vec2(0.5, 0.0);
    vec2 grad = vec2(terrainHeightAt(q + e.xy) - terrainHeightAt(q - e.xy), terrainHeightAt(q + e.yx) - terrainHeightAt(q - e.yx));
    float df = -L.y + dot(grad, L.xz);
    along = clamp(along - f / min(df, -0.01), 0.0, ${on.toFixed(1)});
  }
  vec3 Pg = P - L * along;
  Pg.y = max(Pg.y, terrainHeightAt(Pg.xz) + dh);
  // At least ~1.8 target pixels wide at its base, the opacity cut to match,
  // and tapering with the blade (to nothing at its tip): a thin shadow fades
  // rather than breaking up and crawling.
  vec4 vp = viewMatrix * vec4(Pg, 1.0);
  float depth = -vp.z;
  float sx = widen * length(im[0]);
  float realHalf = aBlade.w * sx;
  float wantHalf = max(realHalf, 0.9 * depth * uGrassShadowPass.x);
  if (aSide.z >= 0.0) Pg += normalize(im * vec3(aSide.x, 0.0, aSide.y) + vec3(1e-6, 0.0, 0.0)) * (wantHalf - realHalf) * aSide.z / max(aBlade.w, 1e-6);
  // Solids (aBlade.w 0: scrub mounds) cast whole. Long grazing shadows (the
  // ground nearly along the ray) fade out.
  float coverage = aBlade.w > 0.0 ? realHalf / wantHalf : 1.0;
  vShadowOp = coverage * fade * lodW * (1.0 - smoothstep(uGrassCast.x, uGrassCast.y, dist)) * (1.0 - smoothstep(11.0, ${on.toFixed(1)}, along));
  vShadowDepth = depth;
  vShadowAlong = along;
  gl_Position = projectionMatrix * viewMatrix * vec4(Pg, 1.0);
}
`,gg=`
uniform vec3 uSunDir;
uniform vec3 uGrassEye;
uniform vec4 uContact;           // fade start, end (m from the camera; 0: never), longest shadow (m)
#ifdef PROJECT_GROUND
attribute vec3 aGroundPlane;  // slope in x and z, then plane intercept
#else
attribute float aContactAnchor;
#endif
varying float vShadowOp;
varying float vShadowDepth;
varying float vShadowAlong;
${Ta}
void main() {
  vec4 lp = vec4(position, 1.0);
#ifdef USE_INSTANCING
  lp = instanceMatrix * lp;
#endif
  vec3 P = (modelMatrix * lp).xyz;
  vec3 L = normalize(uSunDir);
#ifdef PROJECT_GROUND
  // Parallel projection of the actual silhouette. Buried vertices stay
  // on the contact line instead of casting back toward the light.
  vec2 slope = aGroundPlane.xy;
  float ground = dot(slope, P.xz) + aGroundPlane.z;
  float rate = L.y - dot(slope, L.xz);
  float t = clamp((P.y - ground) / max(rate, 0.005), 0.0, uContact.z);
  bool hit = rate > 0.0;
  vec3 Pg = P - L * t;
  Pg.y = ground - t * dot(slope, L.xz);
  // Drape long tips over changes in grade without moving the footprint.
  Pg.y = mix(Pg.y, terrainHeightAt(Pg.xz), smoothstep(0.6, 3.0, t));
#else
  float dh = aContactAnchor;
  // Height of the ray above the ground, stepped out (the gap closes at
  // about L.y per metre on level ground), then secant steps to the crossing.
  float t = 0.0, f = P.y - terrainHeightAt(P.xz) - dh;
  float tPrev = 0.0, fPrev = f;
  bool hit = f <= 0.0;
  for (int i = 0; i < 28; i++) {
    if (hit || t >= uContact.z) break;
    tPrev = t; fPrev = f;
    t = min(uContact.z, t + max(0.12, f / max(L.y, 0.02) * 0.6));
    vec3 Q = P - L * t;
    f = Q.y - terrainHeightAt(Q.xz) - dh;
    hit = f <= 0.0;
  }
  if (hit && t > 0.0) {
    float a = tPrev, b = t, fa = fPrev, fb = f;
    for (int k = 0; k < 4; k++) {
      float m = a + (b - a) * fa / max(fa - fb, 1e-5);
      vec3 Q = P - L * m;
      float fm = Q.y - terrainHeightAt(Q.xz) - dh;
      if (fm > 0.0) { a = m; fa = fm; } else { b = m; fb = fm; }
    }
    t = a + (b - a) * fa / max(fa - fb, 1e-5);
  }
  vec3 Pg = P - L * t;
#endif
  vec4 vp = viewMatrix * vec4(Pg, 1.0);
  float dist = length(P - uGrassEye);
  vShadowOp = (hit ? 1.0 : 0.0) * step(0.0, L.y)
    * (uContact.y > 0.0 ? 1.0 - smoothstep(uContact.x, uContact.y, dist) : 1.0)
    * (1.0 - smoothstep(0.85 * uContact.z, uContact.z, t));
  vShadowDepth = -vp.z;
  vShadowAlong = t;
  gl_Position = projectionMatrix * vp;
}
`,jd=`
varying float vShadowOp;
varying float vShadowDepth;
varying float vShadowAlong;
void main() {
  // A faded-out shadow leaves no depth either.
  if (vShadowOp < 0.004) discard;
  float op = min(vShadowOp, 1.0);
  gl_FragColor = vec4(op, op * vShadowAlong / ${kr.toFixed(1)}, 1.0, clamp(vShadowDepth / ${Lr.toFixed(1)}, 0.0, 0.998));
}
`,xg=`
precision highp float;
uniform sampler2D tSrc;
uniform vec2 uStep;          // one texel along the blur direction, in uv
uniform float uMpp;          // metres per texel per metre of depth
uniform float uPacked;       // 1: green holds prod(1 - op * d / ALONG_ENC)
varying vec2 vUv;
// Whether a texel holds a shadow, and its depth (m). Out of the multisampled
// pass, blue is the uncovered fraction and alpha the resolved mix of the
// nearest depth with the clear value, so a stroke's edge texels are undone.
bool shadowDepth(vec4 s, out float depth) {
  if (uPacked > 0.5) {
    float cov = 1.0 - s.b;
    depth = cov > 0.02 ? (s.a - (1.0 - cov)) / cov * ${Lr.toFixed(1)} : 0.0;
    return cov > 0.02;
  }
  depth = s.a * ${Lr.toFixed(1)};
  return s.a < 0.999;
}
float along(vec4 s) {
  // (A faint shadow's ratio is ill-conditioned: ease it to a typical 3 m.)
  float d = 1.0 - s.r;
  float a = uPacked > 0.5 ? (1.0 - s.g) / max(d, 1e-3) * ${kr.toFixed(1)} : s.g * ${kr.toFixed(1)};
  return mix(3.0, clamp(a, 0.0, ${kr.toFixed(1)}), smoothstep(0.02, 0.1, d));
}
void main() {
  vec4 c = texture(tSrc, vUv);
  float cDepth;
  bool cIn = shadowDepth(c, cDepth);
  float dark = 0.0, wSum = 0.0, sAlong = 0.0, sDepth = 0.0;
  for (int i = -${a0}; i <= ${a0}; i++) {
    vec4 s = texture(tSrc, vUv + uStep * float(i));
    float d = 1.0 - s.r, depth;
    if (!shadowDepth(s, depth) || d <= 0.0) continue;
    // Not across a depth step (blade against hill), but along the ground,
    // whose depth changes fast from pixel to pixel at a grazing view.
    if (cIn && abs(depth - cDepth) > 0.5 + 0.12 * cDepth) continue;
    // The penumbra of the sun's disc, 0.93 cm wide per metre of d (a
    // Gaussian of a quarter of that, plus a touch), in texels.
    float a = along(s);
    float sigma = clamp((0.0023 * a + 0.002) / (depth * uMpp), 0.35, ${(a0/2).toFixed(1)});
    float x = float(i);
    float g = exp(-x * x / (2.0 * sigma * sigma)) / max(1.0, 2.5066 * sigma);
    dark += d * g;
    sAlong += d * g * a; sDepth += d * g * depth; wSum += d * g;
  }
  // Distance down the ray and depth: the means of what spread here.
  gl_FragColor = wSum > 1e-4 ? vec4(1.0 - min(dark, 0.95), sAlong / wSum / ${kr.toFixed(1)}, 0.0, min(sDepth / wSum / ${Lr.toFixed(1)}, 0.998)) : vec4(1.0);
}
`;function Yd(){let a={type:re.HalfFloatType,format:re.RGBAFormat,colorSpace:re.NoColorSpace,minFilter:re.NearestFilter,magFilter:re.NearestFilter,generateMipmaps:!1,depthBuffer:!1},e=new re.WebGLRenderTarget(1,1,{...a,samples:4}),t=new re.WebGLRenderTarget(1,1,a),o=new re.WebGLRenderTarget(1,1,a),s={uGrassShadowPass:{value:new re.Vector4},uGrassEye:{value:new re.Vector3}},r=new re.ShaderMaterial({name:"grass-shadow-blur",uniforms:{tSrc:{value:null},uStep:{value:new re.Vector2},uMpp:{value:1},uPacked:{value:1}},vertexShader:`varying vec2 vUv;
void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,fragmentShader:xg,depthTest:!1,depthWrite:!1}),i=new Gt(r),n=new re.ShaderMaterial({name:"grass-shadow-pack",glslVersion:re.GLSL3,uniforms:{tSrc:{value:o.texture},uSize:{value:new re.Vector2},uBlock:{value:new re.Vector4}},vertexShader:"void main() { gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`
precision highp float; precision highp int; precision highp sampler2D;
uniform sampler2D tSrc;
uniform ivec2 uSize;
uniform ivec4 uBlock;
out vec4 oP;
void main() {
  ivec2 b = ivec2(gl_FragCoord.xy) - uBlock.xy;
  vec4 a = texelFetch(tSrc, ivec2(2 * b.x, b.y), 0), c = texelFetch(tSrc, ivec2(min(2 * b.x + 1, uSize.x - 1), b.y), 0);
  oP = vec4(a.r, a.a, c.r, c.a);
}`,depthTest:!1,depthWrite:!1,blending:re.NoBlending,toneMapped:!1}),l=new re.Mesh(new re.BufferGeometry().setAttribute("position",new re.Float32BufferAttribute([-1,-1,0,3,-1,0,-1,3,0],3)),n);l.frustumCulled=!1;let h=new re.OrthographicCamera(-1,1,1,-1,0,1),c=new re.Scene;c.matrixWorldAutoUpdate=!1;let u=new Map,d=new re.Vector2,f=new re.Color,p=new Set;function m(y,S,R="grass-shadow"){return new re.ShaderMaterial({name:R,uniforms:{...y,uGrassShadowPass:s.uGrassShadowPass,uTime:U.uTime,uSunDir:U.uSunDir,uHeightMap:U.uHeightMap,uHeightBounds:U.uHeightBounds},defines:{GRASS_SHADOW:""},vertexShader:S,fragmentShader:jd,side:re.DoubleSide,depthTest:!1,depthWrite:!1,blending:re.CustomBlending,blendEquation:re.AddEquation,blendSrc:re.ZeroFactor,blendDst:re.OneMinusSrcColorFactor,blendEquationAlpha:re.MinEquation,blendSrcAlpha:re.OneFactor,blendDstAlpha:re.OneFactor})}function v(y,S,R,A,C){r.uniforms.tSrc.value=S.texture,r.uniforms.uStep.value.copy(A),r.uniforms.uPacked.value=C,y.setRenderTarget(R),i.render(y)}let x=new Map,g=(()=>{let y=U.uHeightMap.value,S=U.uHeightBounds.value;if(!y)return()=>0;let{data:R,width:A,height:C}=y.image,H=(D,G)=>re.DataUtils.fromHalfFloat(R[Math.min(C-1,Math.max(0,G))*A+Math.min(A-1,Math.max(0,D))]);return(D,G)=>{let K=(D-S.x)/(S.z-S.x)*A-.5,Z=(G-S.y)/(S.w-S.y)*C-.5,ee=Math.floor(K),V=Math.floor(Z),W=K-ee,Y=Z-V;return(H(ee,V)*(1-W)+H(ee+1,V)*W)*(1-Y)+(H(ee,V+1)*(1-W)+H(ee+1,V+1)*W)*Y}}),w=new re.Sphere;function E(y,{range:S=vg,maxAlong:R=40}={}){let A=y.userData.planarShadow===!0,C=g();y.updateMatrixWorld(!0);let H=y.geometry,D=H.attributes.position,G=y.isInstancedMesh?y.count:D.count,K=A&&!y.isInstancedMesh&&H.attributes.aGround,Z=new Map;function ee(z,P){let k=z+P*65536,T=Z.get(k);return T||(T=new re.Vector2(xe(z+.5,P)-xe(z-.5,P),xe(z,P+.5)-xe(z,P-.5)),Z.set(k,T)),T}let V=new re.Vector2,W=new re.Vector2,Y=A?3:1,q=new Float32Array(G*Y),ue=new re.Matrix4,I=new re.Vector3;for(let z=0;z<G;z++){y.isInstancedMesh?(y.getMatrixAt(z,ue),I.setFromMatrixPosition(ue)):I.fromBufferAttribute(D,z),I.applyMatrix4(y.matrixWorld);let{x:P,z:k}=I,T=K?I.y-K.getX(z):xe(P,k);if(A){if(K){let N=Math.floor(P),te=Math.floor(k);V.lerpVectors(ee(N,te),ee(N+1,te),P-N),W.lerpVectors(ee(N,te+1),ee(N+1,te+1),P-N),V.lerp(W,k-te)}else V.copy(ee(P,k));let{x:F,y:B}=V;q[3*z]=F,q[3*z+1]=B,q[3*z+2]=T-F*P-B*k}else q[z]=T-C(P,k)}let L=y.isInstancedMesh?re.InstancedBufferAttribute:re.BufferAttribute;H.setAttribute(A?"aGroundPlane":"aContactAnchor",new L(q,Y));let _=new re.ShaderMaterial({name:"contact-shadow",defines:A?{PROJECT_GROUND:1}:{},uniforms:{uContact:{value:new re.Vector4(S?S[0]:0,S?S[1]:0,R,0)},uGrassEye:s.uGrassEye,uSunDir:U.uSunDir,uHeightMap:U.uHeightMap,uHeightBounds:U.uHeightBounds},vertexShader:gg,fragmentShader:jd,side:re.DoubleSide,depthTest:!1,depthWrite:!1,blending:re.CustomBlending,blendEquation:re.AddEquation,blendSrc:re.ZeroFactor,blendDst:re.OneMinusSrcColorFactor,blendEquationAlpha:re.MinEquation,blendSrcAlpha:re.OneFactor,blendDstAlpha:re.OneFactor}),M;y.isInstancedMesh?(M=new re.InstancedMesh(H,_,y.count),M.instanceMatrix=y.instanceMatrix):M=new re.Mesh(H,_),M.matrixAutoUpdate=!1,M.matrixWorld.copy(y.matrixWorld),M.frustumCulled=!1,M.name=`${y.name}-shadow`,c.add(M),S||(y.castShadow=!1),H.boundingSphere||H.computeBoundingSphere(),x.set(y,{proxy:M,range:S})}let b=new re.Vector2;return{target:o,makeMaterial:m,addContact:E,range:o0,render(y,S,R){y.getDrawingBufferSize(d);let A=Math.max(1,Math.ceil(d.x/2)),C=Math.max(1,Math.ceil(d.y/2));if(e.width!==A||e.height!==C)for(let V of[e,t,o])V.setSize(A,C);let H=2*Math.tan(S.fov*Math.PI/360)/C;s.uGrassShadowPass.value.x=H,s.uGrassEye.value.copy(S.position);for(let[V,W]of x){let Y=V.visible&&(!V.parent||V.parent.visible);Y&&W.range&&(w.copy(V.isInstancedMesh&&V.boundingSphere?V.boundingSphere:V.geometry.boundingSphere).applyMatrix4(V.matrixWorld),Y=w.distanceToPoint(S.position)<W.range[1]),W.proxy.visible=Y,V.isInstancedMesh&&(W.proxy.count=V.count)}r.uniforms.uMpp.value=H;let D=Math.max(.02,U.uSunDir.value.y)/Math.max(.05,Math.hypot(U.uSunDir.value.x,U.uSunDir.value.z));Pa.uGrassShadowFar.value.x=1-.14*Math.min(1.5,Math.max(.25,.09/D));let G=new Set;for(let V of R){let W=u.get(V);W||(W=new re.InstancedMesh(V.geometry,V.material.userData.shadow,V.count),W.instanceMatrix=V.instanceMatrix,W.matrixAutoUpdate=!1,W.boundingSphere=V.boundingSphere.clone(),W.boundingSphere.radius+=on,u.set(V,W),c.add(W)),W.count=V.count,G.add(V)}for(let V of p)G.has(V)||(c.remove(u.get(V)),u.delete(V));p=G;let K=y.getRenderTarget(),Z=y.getClearAlpha();y.getClearColor(f),y.setRenderTarget(e),y.setClearColor(16777215,1),y.clear(!0,!1,!1),y.render(c,S),v(y,e,t,b.set(1/A,0),1),v(y,t,o,b.set(0,1/C),0);let ee=Lt.block("grass-shadow",Math.ceil(A/2),C);n.uniforms.uSize.value.set(A,C),n.uniforms.uBlock.value.copy(ee),Lt.draw(y,l,h,ee),y.setRenderTarget(K),y.setClearColor(f,Z),Pa.uGrassShadow.value.set(ee.x,ee.y,A,C),Pa.uGrassShadowView.value.set(1/d.x,1/d.y,1,4)},enable(y){Pa.uGrassShadowView.value.z=y?1:0}}}It();var oo={};for(let a of["GRASS_G1","GRASS_G2","GRASS_GOLD","GRASS_TAN","SCRUB"])oo[a]=Ns(a);var s0=.3,zr=a=>a<0?0:a>1?1:a,ia=(a,e,t)=>{let o=zr((t-a)/(e-a));return o*o*(3-2*o)};function wg(a,e){let t=Pe(a*.9+5.3,e*.9+5.3),o=Pe(a*.9+1.7,e*.9+1.7);return Ot(a+.8*(t-.5),e+.8*(o-.5),3)}var bg=(a,e)=>ia(.38,.52,wg(a/5+2,e/5+2)),yg=(a,e)=>1-ia(1,6+4*Pe(a/12,2),e);function _g(a,e,t){if(t.headland>.2||t.rock>.05||t.canyon>.55)return[0,0];let o=t.n-t.crestN,s=yg(e,o);if(s<=0)return[1,0];let r=s*bg(a,e);return[1-r,r]}function Eg(a,e,t,o,s){let r=1/Math.sqrt(1+o*o+s*s);if(r<.74)return null;let i=Math.abs(t.roadDist),n=1-ia(5,6.5,i)*(1-ia(16,24,i))*ia(.95,.8,r);if(n<.05)return null;let l=zr(s*1.5),h=zr((-s*.7+o*.5)*1.5),c=zr(.08+.6*(Ot(a/380,e/380,3)-.5)*2+.18*h-.3*l-.5*t.canyon),u=Ot(a/41,e/41,3),d=ia(.45,.8,c),f=Pe(a/60,e/60),p=.98+.12*(Pe(a/9,e/9)-.5),m=C=>{let H=oo.GRASS_G1[C]+(oo.GRASS_G2[C]-oo.GRASS_G1[C])*u,D=oo.GRASS_GOLD[C]+(oo.GRASS_TAN[C]-oo.GRASS_GOLD[C])*f;return(H+(D-H)*d)*p},v=1-ia(60,260,t.y),x=.55*Ot(a/45+5,e/45+5,4)+.5*t.canyon+.22*l-.18*h+.12*v+.25*(Ot(a/11+3,e/11+3,2)-.5)*v+s0*ia(8,30,t.roadDist),g=ia(.5,.6,x);n*=1-.75*g;let w=m("r"),E=m("g"),b=m("b");w+=(oo.SCRUB.r*.9-w)*g*.6,E+=(oo.SCRUB.g*.9-E)*g*.6,b+=(oo.SCRUB.b*.9-b)*g*.6;let y=t.n-t.crestN,S=t.roadDist<-6?ia(2,6,y):0,R=zr(1.6*t.canyon+.7*S+.2*l-.25*h+.35*(Ot(a/25+9,e/25,2)-.5)),A=1-ia(1,18,y);return{weight:n,dryness:c,moisture:R,exposure:A,scrub:g,r:w,g:E,b}}var Qd=["y","nCrest","road","cover","ice","weight","dryness","moisture","exposure","scrub","r","g","b","straw","hx","hz"],rn=class{constructor(e,t,o,s){this.x0=e,this.z0=t,this.n=s,this.res=o/s;let r=s+1,i=r*r;for(let l of Qd)this[l]=new Float32Array(i);let n={};for(let l=0;l<r;l++)for(let h=0;h<r;h++){let c=e+h*this.res,u=t+l*this.res,d=l*r+h;Et(c,u,n),this.y[d]=n.y,this.nCrest[d]=n.n-n.crestN,this.road[d]=n.roadDist,[this.cover[d],this.ice[d]]=_g(c,u,n),this.straw[d]=Ot(c/14+4,u/14,2)}for(let l=0;l<r;l++)for(let h=0;h<r;h++){let c=l*r+h,u=Math.max(0,h-1),d=Math.min(s,h+1),f=Math.max(0,l-1),p=Math.min(s,l+1),m=(this.y[l*r+d]-this.y[l*r+u])/((d-u)*this.res),v=(this.y[p*r+h]-this.y[f*r+h])/((p-f)*this.res);this.hx[c]=m,this.hz[c]=v;let x=e+h*this.res,g=t+l*this.res;Et(x,g,n);let w=Eg(x,g,n,m,v);w&&(this.weight[c]=w.weight,this.dryness[c]=w.dryness,this.moisture[c]=w.moisture,this.exposure[c]=w.exposure,this.scrub[c]=w.scrub,this.r[c]=w.r,this.g[c]=w.g,this.b[c]=w.b)}}sample(e,t,o){let s=this.n+1,r=Math.min(this.n-1e-6,Math.max(0,(e-this.x0)/this.res)),i=Math.min(this.n-1e-6,Math.max(0,(t-this.z0)/this.res)),n=r|0,l=i|0,h=r-n,c=i-l,u=l*s+n,d=(1-h)*(1-c),f=h*(1-c),p=(1-h)*c,m=h*c;for(let v of Qd){let x=this[v];o[v]=x[u]*d+x[u+1]*f+x[u+s]*p+x[u+s+1]*m}return o}};var Zd={tone:.82,shade:.8},Sg=`
attribute vec4 aGeo0;
attribute vec4 aGeo1;
attribute float aShoreT;
varying vec3 vWPos;
varying vec3 vWNrm;
varying vec4 vGeo0;
varying vec4 vGeo1;
varying float vShoreT;
`,Tg=`
vWPos = (modelMatrix * vec4(transformed, 1.0)).xyz;
vWNrm = normalize(mat3(modelMatrix) * objectNormal);
vGeo0 = aGeo0;
vGeo1 = aGeo1;
vShoreT = aShoreT;
`,Rg=`
${nt}
uniform int uTerrainDebug;
${Ws}
${zi}
varying vec3 vWPos;
varying vec3 vWNrm;
varying vec4 vGeo0;
varying vec4 vGeo1;
varying float vShoreT;
${St}
${Aa}
${Io}
${ns}
${ji}
${tn(["txGranite","txGraniteWet","txBluff","txIce"])}
${_r}
${ss}
${rs}

float tSat(float x) { return clamp(x, 0.0, 1.0); }
// 1 while a feature of size 'scale' (m) spans several pixels, 0 once it is
// smaller than a pixel: fades detail out instead of letting it alias.
float tLod(float foot, float scale) { return 1.0 - smoothstep(0.3, 1.2, foot / scale); }
// Antialiased band lo..hi of a coordinate x with screen derivative w.
float tBand(float x, float lo, float hi, float w) {
  return tSat((x - lo) / w + 0.5) * tSat((hi - x) / w + 0.5);
}

// Bump the normal by a scalar height field h (m) using screen derivatives.
vec3 tBump(vec3 pos, vec3 nrm, float h) {
  vec3 sx = dFdx(pos), sy = dFdy(pos);
  vec3 r1 = cross(sy, nrm), r2 = cross(nrm, sx);
  float det = dot(sx, r1);
  vec3 grad = sign(det) * (dFdx(h) * r1 + dFdy(h) * r2);
  vec3 nn = abs(det) * nrm - grad;
  float l = length(nn);
  return l > 1e-12 ? nn / l : nrm;
}


// Domain-warped fractal noise: rounded, organic patches with no trace of the
// value-noise lattice (which shows as soft squares when magnified).
float tWarped(vec2 p) {
  p += 0.8 * (vec2(vnoise2(p * 0.9 + 5.3), vnoise2(p * 0.9 + 1.7)) - 0.5);
  return fbm2(p, 3);
}

// Value noise on rotated axes: hides the lattice cheaply for low-contrast tones.
float tRotNoise(vec2 p) { return vnoise2(mat2(0.8, -0.6, 0.6, 0.8) * p); }

// Ice-plant mat mask (bluff edge band) from tWarped(xz / 5 + 2); grass.js
// mirrors this exactly.
float tIcePatch(float warped) { return smoothstep(0.38, 0.52, warped); }

// The zones' fractal noise. The driver inlines every call site in full
// before it optimises, and the program link (a stall on the GPU thread)
// grows faster than the code, so these come from one fbm call site each, in
// a loop over a table:
//   fb[k]  = fbm2(P.xz / T_FB[k].x + T_FB[k].yz, int(T_FB[k].w))
//   fb3[k] = fbm3(P * T_FB3[k].xyz + T_FB3[k].w, T_FB3_OCT[k])
const int FB_ROCK = 0, FB_FACE = 1, FB_DRY = 2, FB_GRASS = 3, FB_SCRUB = 4, FB_SCRUB_FINE = 5,
  FB_SAGE = 6, FB_CUT = 7, FB_CUT_ICE = 8, FB_DIRT = 9, FB_ASPHALT = 10,
  FB_MND_TONE = 11, FB_MND_BROWN = 12, FB_MND_DRY = 13, FB_MND_CROWN = 14, FB_MND_GROUP = 15, FB_MND_GROUP2 = 16, T_NFB = 17;
const vec4 T_FB[T_NFB] = vec4[T_NFB](
  vec4(28.0, 0.0, 0.0, 3.0),     // FB_ROCK: rock patches on steep ground
  vec4(3.0, 7.0, 7.0, 3.0),      // FB_FACE: ice plant on the bluff face
  vec4(380.0, 0.0, 0.0, 3.0),    // FB_DRY: dry and green hillsides
  vec4(41.0, 0.0, 0.0, 3.0),     // FB_GRASS: grass tone
  vec4(45.0, 5.0, 5.0, 4.0),     // FB_SCRUB: coyote brush
  vec4(11.0, 3.0, 3.0, 2.0),     // FB_SCRUB_FINE
  vec4(18.0, 13.0, 13.0, 3.0),   // FB_SAGE
  vec4(6.0, 0.0, 0.0, 3.0),      // FB_CUT: road cut regolith and rock
  vec4(4.0, 0.0, 0.0, 3.0),      // FB_CUT_ICE: ice plant on the cut and fill
  vec4(0.8, 0.0, 0.0, 3.0),      // FB_DIRT: shoulder gravel
  vec4(0.6, 0.0, 0.0, 3.0),      // FB_ASPHALT
  // The scrub mounds' aggregate (single octaves):
  vec4(3.1, 7.0, 7.0, 1.0),      // FB_MND_TONE: per-mound tone
  vec4(8.0, 3.0, 3.0, 1.0),      // FB_MND_BROWN: brown patches
  vec4(23.0, 9.0, 9.0, 1.0),     // FB_MND_DRY: dry gold patches
  vec4(1.4, 5.0, 5.0, 1.0),      // FB_MND_CROWN: crowns, with tRotNoise(xz / 2.2)
  vec4(9.0, 13.0, 13.0, 1.0),    // FB_MND_GROUP: groups of mounds
  vec4(4.3, 2.0, 2.0, 1.0));     // FB_MND_GROUP2
// Bluff (always) and granodiorite (only where there is rock).
const int FB3_TONE = 0, FB3_COBBLE = 1, FB3_BIG = 2, FB3_MED = 3, FB3_LICHEN_O = 4, FB3_LICHEN_B = 5, T_NFB3 = 6;
const vec4 T_FB3[T_NFB3] = vec4[T_NFB3](
  vec4(0.2, 0.5, 0.2, 0.0), vec4(6.0, 6.0, 6.0, 0.0),
  vec4(0.045, 0.045, 0.045, 0.0), vec4(0.33, 0.33, 0.33, 0.0), vec4(0.8, 0.8, 0.8, 2.0), vec4(0.7, 0.7, 0.7, 7.0));
const int T_FB3_OCT[T_NFB3] = int[T_NFB3](3, 2, 3, 4, 3, 3);

// Worley cell in an anisotropic, rotated frame: x = distance to the nearest
// feature, yz = offset to it, w = its random id.
vec4 tCell(vec2 p) {
  vec2 i = floor(p), f = p - i;
  vec4 best = vec4(8.0, 0.0, 0.0, 0.0);
  for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
    ivec2 c = ivec2(i) + ivec2(x, y);
    vec2 o = vec2(hash2i(c), hash3i(ivec3(c, 7)));
    vec2 r = vec2(x, y) + o - f;
    float d = dot(r, r);
    if (d < best.x) best = vec4(d, r, hash3i(ivec3(c, 13)));
  }
  best.x = sqrt(best.x);
  return best;
}

// Ice plant (Carpobrotus) up close: a jumble of fleshy finger leaves 5-9 cm
// long, green with reddened tips, in two overlapping layers at different
// angles, warped so they wander. Returns (leaf body 0..1, tip redness, leaf height m, gap shade).
vec4 tIceLeaves(vec2 xz) {
  vec4 outv = vec4(0.0, 0.0, 0.0, 1.0);
  float gap = 1.0;
  for (int l = 0; l < 2; l++) {
    float fl = float(l);
    // Fixed direction per layer (a rotation that varied with position would
    // spin the far-from-origin coordinates into noise); a few-centimetre
    // warp makes the leaves wander.
    float ang = 0.7 + 2.0 * fl;
    float ca = cos(ang), sa = sin(ang);
    vec2 q = mat2(ca, -sa, sa, ca) * xz + 0.05 * (vec2(vnoise2(xz * 9.0 + fl * 7.0), vnoise2(xz * 9.0 + 3.3)) - 0.5);
    vec4 c = tCell(q * vec2(1.0 / 0.075, 1.0 / 0.024) + fl * 31.0);
    float body = 1.0 - smoothstep(0.22, 0.52, c.x);
    gap = min(gap, smoothstep(0.35, 0.75, c.x));
    if (body > outv.x) outv = vec4(body, smoothstep(-0.1, 0.45, -c.y) * step(0.45, c.w), 0.0006 * body, 0.0);
  }
  outv.w = gap;
  return outv;
}

// Wind-shorn fescue and seedling sod up close: fine tufts streaked downwind,
// with dark gaps between them, each octave faded by its own scale. Returns
// (tone multiplier averaging 1, height m).
vec2 tSod(vec2 xz, float foot) {
  vec2 q = mat2(0.94, 0.34, -0.34, 0.94) * xz;
  float la = tLod(foot, 0.06), lb = tLod(foot, 0.025);
  float a = mix(0.5, vnoise2(q * vec2(55.0, 14.0)), la);
  float b = lb > 0.0 ? mix(0.5, vnoise2(q * vec2(120.0, 30.0) + 3.0), lb) : 0.5;
  float tuft = 0.6 * a + 0.4 * b;
  // Tone averages 1, so the sod fades into the plain grass colour.
  // Very little relief: at a 5 degree sun even a millimetre of bump on
  // centimetre tufts tilts the normal enough to glitter.
  return vec2(1.0 + 0.5 * (tuft - 0.5), 0.0003 * a);
}

// The ground's normal from the heightmap, smooth (C1) across texels: the
// gradient of its cubic B-spline over the 4x4 texels around xz. Where the
// polar mesh is coarse (long thin triangles far from its centre) its vertex
// normals show facet lines under a raking sun; this does not.
vec3 terrainSmoothNormal(vec2 xz) {
  ivec2 ts = textureSize(uHeightMap, 0);
  vec2 cell = (uHeightBounds.zw - uHeightBounds.xy) / vec2(ts);
  vec2 p = (xz - uHeightBounds.xy) / cell - 0.5;
  vec2 fl = floor(p), f = p - fl;
  vec2 g = 1.0 - f;
  vec4 wx = vec4(g.x * g.x * g.x, 3.0 * f.x * f.x * f.x - 6.0 * f.x * f.x + 4.0, -3.0 * f.x * f.x * f.x + 3.0 * f.x * f.x + 3.0 * f.x + 1.0, f.x * f.x * f.x) / 6.0;
  vec4 wz = vec4(g.y * g.y * g.y, 3.0 * f.y * f.y * f.y - 6.0 * f.y * f.y + 4.0, -3.0 * f.y * f.y * f.y + 3.0 * f.y * f.y + 3.0 * f.y + 1.0, f.y * f.y * f.y) / 6.0;
  vec4 dx = vec4(-g.x * g.x, 3.0 * f.x * f.x - 4.0 * f.x, -3.0 * f.x * f.x + 2.0 * f.x + 1.0, f.x * f.x) * 0.5;
  vec4 dz = vec4(-g.y * g.y, 3.0 * f.y * f.y - 4.0 * f.y, -3.0 * f.y * f.y + 2.0 * f.y + 1.0, f.y * f.y) * 0.5;
  vec2 grad = vec2(0.0);
  ivec2 i0 = ivec2(fl) - 1;
  for (int k = 0; k < 16; k++) {
    int a = k & 3, b = k >> 2;
    float h = texelFetch(uHeightMap, clamp(i0 + ivec2(a, b), ivec2(0), ts - 1), 0).r;
    grad += vec2(dx[a] * wz[b], wx[a] * dz[b]) * h;
  }
  grad /= cell;
  return normalize(vec3(-grad.x, 1.0, -grad.y));
}

vec3 gAlbedo; float gRough; vec3 gNrmW; float gSunVis; float gSkyVis; vec3 gDirN;
float gMirrorW; float gF0;   // weight of the planar mirror in the specular; Fresnel F0

void terrainSurface() {
  vec3 P = vWPos;
  vec3 Ng = normalize(vWNrm);
  // Past ~120 m from the mesh's centre its rings are further apart than the
  // heightmap's texels (radial spacing ~2% of the radius): take the smooth
  // heightmap normal there.
  float wSmooth = smoothstep(2.5, 6.0, 0.02 * length(P.xz - vec2(${Ve.x.toFixed(2)}, ${Ve.z.toFixed(2)})));
  if (wSmooth > 0.0) Ng = normalize(mix(Ng, terrainSmoothNormal(P.xz), wSmooth));
  float foot = max(length(fwidth(P)), 1e-4);
  float nToe = vGeo0.x, nCrest = vGeo0.y, roadD = vGeo0.z, nShore = vGeo0.w;
  float headland = vGeo1.x, rockW = vGeo1.y, canyon = vGeo1.z, bluffH = vGeo1.w;
  float up = Ng.y;
  // World-space normal offset from the baked texture sets (added after the
  // procedural bump), and their ambient occlusion.
  vec3 txOff = vec3(0.0); float txAO = 1.0;
  // The displaced near-field sand patch (sandPatch.js) draws the sand here.
  if (sandPatchOwns(P, nToe, headland, rockW)) discard;
  vec2 sdDx = dFdx(P.xz), sdDy = dFdy(P.xz);
  gMirrorW = 0.0; gF0 = 0.04;
  float fb[T_NFB];
  for (int k = 0; k < T_NFB; k++) fb[k] = fbm2(P.xz / T_FB[k].x + T_FB[k].yz, int(T_FB[k].w));

  // ---- zone weights ----
  // Headland ground above the splash zone is land, whatever the shore
  // coordinates say.
  float wHead = smoothstep(0.3, 0.6, headland) * smoothstep(0.5, 2.0, P.y);
  float wBeach = (1.0 - smoothstep(-0.25, 0.35, nToe)) * (1.0 - wHead);
  float wFace = (1.0 - wBeach) * (1.0 - smoothstep(-0.4, 0.5, nCrest)) * (1.0 - wHead);
  float wLand = 1.0 - wBeach - wFace;
  float ad = abs(roadD);
  float wRoad = wLand * (1.0 - smoothstep(3.95, 4.15, ad));
  float wShoulder = wLand * smoothstep(3.9, 4.2, ad) * (1.0 - smoothstep(5.0, 6.2 + 1.5 * vnoise2(P.xz / 3.0), ad));

  // Rock: headlands and stacks on steep ground, steep hill outcrops, and the
  // tall southern bluff, which is granitic rather than terrace deposits.
  float steep = smoothstep(0.82, 0.62, up);
  float rockPatch = smoothstep(0.45, 0.65, fb[FB_ROCK]);
  float wRock = max(rockW, headland * max(steep, max(smoothstep(0.93, 0.78, up) * rockPatch, 1.0 - smoothstep(5.0, 14.0, P.y + 6.0 * rockPatch))));
  wRock = max(wRock, wLand * smoothstep(0.72, 0.5, up) * (0.4 + 0.6 * rockPatch) * (1.0 - wRoad));
  wRock = max(wRock, wFace * smoothstep(11.0, 22.0, bluffH));
  wRock = tSat(wRock) * (1.0 - wRoad);
  float fb3[T_NFB3];   // the rock's only where there is rock
  for (int k = 0; k < (wRock > 0.003 ? T_NFB3 : FB3_BIG); k++) fb3[k] = fbm3(P * T_FB3[k].xyz + T_FB3[k].w, T_FB3_OCT[k]);

  vec3 alb; float rough; float h = 0.0;

  // ---- sand ----
  // Shared with the near-field patch (src/world/sand/sand.glsl.js). Sand
  // banked against driftwood (contact.js) tilts the normal it is shaded on.
  vec2 contact = wBeach > 0.0 ? contactAt(P.z, nShore) : vec2(0.0);
  vec4 foam = sandFoam(vec3(P.x, sandSwashGround(P), P.z), Ng, vShoreT, foot);   // foam left by the backwash (waves)
  vec3 sandNt = tBump(P, Ng, contact.y + sandFoamHeight(foam));
  vec3 sand = C_SAND_DRY; float sandRough = 0.93; vec3 sandN = sandNt; float sandShadow = 1.0;
  if (wBeach > 0.001) {
    SandOut so = sandSurfaceD(P, sdDx, sdDy, foot, Ng, sandNt, P.y, nToe, nShore, vShoreT, foam);
    sand = so.albedo; sandRough = so.rough; sandN = so.N; sandShadow = so.shadow;
    gMirrorW = so.mirror * wBeach; gF0 = mix(0.04, so.f0, wBeach);
  }

  // ---- bluff face ----
  // Weathered granitic regolith under terrace deposits: pale grey-buff
  // grus low down, orange-tan deposits with a cobble layer above, and a dark
  // topsoil band under the crest. Rills run down the face.
  vec3 bluff; float bluffRough = 0.95; float bluffH0;
  {
    float tFace = tSat(nToe / max(nToe - nCrest, 0.5));
    float f = tFace * tFace * (3.0 - 2.0 * tFace);
    vec3 q = vec3(P.x * 1.1, P.y * 0.09, P.z * 1.1);
    float rill = vnoise3(q) * 0.6 + vnoise3(q * 2.7 + 3.1) * 0.4;
    float wav = 0.08 * (vnoise2(P.xz / 6.0) - 0.5);
    float tone = fb3[FB3_TONE];
    vec3 grus = mix(C_ROCK_WARM, C_BLUFF_PALE, 0.5 + 0.5 * tone);
    vec3 deposit = mix(C_BLUFF_DARK, C_BLUFF, 0.35 + 0.65 * smoothstep(0.3, 0.7, tone));
    bluff = mix(grus, deposit, smoothstep(0.3, 0.5, f + wav));
    // Cobble lag layer near the base of the deposits.
    float cob = smoothstep(0.84, 0.9, fb3[FB3_COBBLE]) * exp(-pow((f + wav - 0.45) / 0.07, 2.0));
    bluff = mix(bluff, mix(C_ROCK_GREY, C_ROCK_DARK, vnoise3(P * 3.0)) * 0.85, 0.6 * cob * tLod(foot, 0.1));
    // Thin bedding in the deposits.
    float strata = sin(P.y * 7.0 + 2.0 * vnoise3(P * 0.3)) * 0.5 + 0.5;
    bluff *= 1.0 - 0.08 * strata * smoothstep(0.4, 0.6, f) * tLod(foot, 0.2);
    // Dark topsoil and roots under the crest.
    float soil = smoothstep(0.8, 0.9, f + wav);
    bluff = mix(bluff, C_DIRT * 0.5, soil * 0.8);
    bluff *= 0.72 + 0.42 * rill;
    // Damp, darker foot where sand banks against it.
    bluff *= mix(0.85, 1.0, smoothstep(0.0, 0.12, f));
    // Ice plant draping over the crest and patches on gentler parts of the face.
    float drape = smoothstep(0.75, 0.97, f + 0.15 * vnoise2(P.xz / 2.0)) * smoothstep(0.35, 0.55, vnoise2(P.xz / 4.0 + 1.3));
    float facePatch = smoothstep(0.66, 0.8, fb[FB_FACE]) * smoothstep(0.55, 0.85, up);
    float ice = max(drape, facePatch);
    vec3 iceC = mix(C_ICE_G, C_ICE_R, 0.7 * smoothstep(0.55, 0.85, vnoise2(P.xz / 6.0 + 9.0)));
    bluff = mix(bluff, iceC * (0.8 + 0.3 * tRotNoise(P.xz * 3.0)), ice);
    bluffRough = mix(0.95, 0.7, ice);
    bluffH0 = 0.06 * rill * tLod(foot, 0.3) + 0.03 * cob + 0.04 * ice * vnoise2(P.xz * 4.0) * tLod(foot, 0.2);
    // Baked bluff set: sediment beds, cobbles, rills and the topsoil band
    // at the crest, mapped by distance along the face and depth below the
    // crest. The procedural colour stays the macro tone.
    float txL = tLod(foot, 0.25) * uTxOn;
    if (txL > 0.0 && wFace > 0.0) {
      float depth = bluffH * (1.0 - f);
      vec2 g = vec2(P.z, -depth) / 4.0;
      vec2 uv = bluffUV(P.z, depth);
      TxSample t = txSampleGrad(txBluffA, txBluffB, uv, dFdx(g), dFdy(g));
      float k = txL * (1.0 - ice);
      bluff = mix(bluff, txDetail(bluff, t.albedo, txBluffMean, 0.9), k);
      bluffRough = mix(bluffRough, t.rough, k);
      // Tangent frame: u along the shore (+z), v up the face.
      vec3 T = normalize(vec3(0.0, 0.0, 1.0) - Ng * Ng.z);
      vec3 Bv = normalize(cross(T, Ng)); Bv *= sign(Bv.y + 1e-4);
      txOff += (T * t.n.x + Bv * t.n.y) * k * wFace;
      txAO = mix(txAO, t.ao, k * wFace);
    }
  }

  // ---- land: terrace, bluff top, hills ----
  vec3 land; float landRough = 0.95; float landH = 0.0;
  // How much of the land is a grass or scrub canopy (rather than soil,
  // gravel, asphalt or a low ice-plant mat), for the canopy lighting below.
  float landCanopy = 1.0;
  float scrubShade = 1.0;   // the scrub mounds' gaps: sky and sun
  {
    vec2 xz = P.xz;
    // Aspect: north-facing slopes hold moisture (greener, more scrub);
    // south and west faces dry out first.
    vec2 g2 = Ng.xz / max(up, 0.2);
    float northness = tSat(-g2.y * 1.5);
    float sunny = tSat((g2.y * 0.7 - g2.x * 0.5) * 1.5);
    float dryness = tSat(0.08 + 0.6 * (fb[FB_DRY] - 0.5) * 2.0 + 0.18 * sunny - 0.3 * northness - 0.5 * canyon);
    float gv = fb[FB_GRASS];
    vec3 grass = mix(C_GRASS_G1, C_GRASS_G2, gv);
    grass = mix(grass, mix(C_GRASS_GOLD, C_GRASS_TAN, vnoise2(xz / 60.0)), smoothstep(0.45, 0.8, dryness));
    // Fine mottling of tufts and bare soil, faded with distance.
    grass *= 0.86 + 0.12 * (tRotNoise(xz / 9.0) - 0.5) + 0.24 * tRotNoise(xz / 1.7) * tLod(foot, 2.0);
    // Within a few tens of metres: the sod's own tufts and gaps.
    if (foot < 0.072) {
      vec2 sod = tSod(xz, foot);
      grass *= sod.x;
      landH += sod.y;
    }

    // Coastal scrub: coyote brush and sagebrush in drainages, on north faces,
    // the lower slopes and most of the hillsides inland of the road; open
    // grass on the ridges and sunny faces. (grassSite.js is the twin; the
    // instanced mounds stand where this paints scrub.)
    float lowSlope = 1.0 - smoothstep(60.0, 260.0, P.y);
    float sp = 0.55 * fb[FB_SCRUB] + 0.5 * canyon + 0.22 * northness - 0.18 * sunny + 0.12 * lowSlope + 0.25 * (fb[FB_SCRUB_FINE] - 0.5) * lowSlope
      + ${s0.toFixed(2)} * smoothstep(8.0, 30.0, roadD);
    float bush = tRotNoise(xz / 2.2 + 1.0);
    float scrub = smoothstep(0.5, 0.6, sp + 0.1 * (bush - 0.5) * tLod(foot, 2.0));
    vec3 scrubC = C_SCRUB * (0.75 + 0.45 * bush * tLod(foot, 1.5) + 0.12 * (1.0 - tLod(foot, 1.5)));
    // Inland of the road the scrub is the instanced mounds (grass.js), out to
    // ~470 m; here is what they average to, under them and beyond, so the
    // hills carry them all the way out: a tone per ~3 m (olive, grey-green,
    // brown) and dry gold over ~20 m patches, lit mound crowns and dark gaps
    // (bush, ~2 m), the gaps shut to the sky and the low sun, each scale
    // giving way to its mean where it is finer than a pixel.
    float mounds = scrub * smoothstep(6.0, 10.0, roadD);
    float lodM = tLod(foot, 1.5), lodH = tLod(foot, 4.0);
    vec3 aggC = mix(C_SCRUB_OLIVE, C_SCRUB_GREY, smoothstep(0.3, 0.7, mix(0.5, fb[FB_MND_TONE], lodH)));
    aggC = mix(aggC, C_SCRUB_BROWN, smoothstep(0.55, 0.85, fb[FB_MND_BROWN]) * 0.6);
    aggC = mix(aggC, C_SCRUB_GOLD, smoothstep(0.5, 0.85, fb[FB_MND_DRY]) * (0.25 + 0.5 * dryness));
    float crown = mix(0.5, smoothstep(0.25, 0.75, 0.6 * bush + 0.4 * fb[FB_MND_CROWN]), lodM);
    // The mounds stand in groups ~10 m across with darker lanes between:
    // what still shows of their texture from the far hills.
    float lodG = tLod(foot, 10.0);
    float grp = mix(0.5, smoothstep(0.3, 0.72, fb[FB_MND_GROUP] * 0.7 + fb[FB_MND_GROUP2] * 0.3), lodG);
    crown = mix(crown, crown * mix(0.6, 1.2, grp), 1.0 - 0.5 * lodM);
    aggC = mix(aggC, vec3(dot(aggC, vec3(0.3, 0.55, 0.15))), 0.15) * ${Zd.tone.toFixed(3)} * mix(0.55, 1.25, crown);
    scrubC = mix(scrubC, aggC, mounds);
    landCanopy *= 1.0 - 0.8 * mounds;
    scrubShade = mix(1.0, mix(0.55, 1.0, crown) * ${Zd.shade.toFixed(3)}, mounds);
    // Grey-green sage patches on the lower slopes and terrace.
    float sage = smoothstep(0.62, 0.7, fb[FB_SAGE]) * (1.0 - scrub);
    vec3 veg = mix(grass, C_SAGE * (0.85 + 0.3 * bush), sage * 0.8);
    veg = mix(veg, scrubC, scrub);
    landH += (0.6 * scrub + 0.12 * sage + 0.5 * mounds) * (bush - 0.3) * tLod(foot, 1.5) + 1.2 * mounds * (grp - 0.5) * tLod(foot, 6.0);

    // Canyon floors: oak, bay and redwood, dark and green.
    float cany = smoothstep(0.35, 0.85, canyon);
    float trees = smoothstep(0.4, 0.6, vnoise2(xz / 7.0) + 0.3 * cany);
    veg = mix(veg, C_CANYON * (0.7 + 0.45 * vnoise2(xz / 3.0)), cany * (0.55 + 0.45 * trees));
    landH += cany * 0.6 * (vnoise2(xz / 4.0) - 0.4) * tLod(foot, 1.5);

    // Bluff-top band: ice plant mats at the edge, then low scrub and bare
    // trampled soil to the road shoulder.
    float edge = 1.0 - smoothstep(1.0, 6.0 + 4.0 * vnoise2(vec2(P.z / 12.0, 2.0)), nCrest);
    float bareLod = tLod(foot, 0.15);
    bool bareOn = bareLod > 0.0 && nCrest < 16.0;
    // The band's domain-warped masks, from one tWarped call site: the
    // ice-plant mats (k = 0) and the path and scuffs (1, 2), where they show.
    vec3 warped = vec3(0.0);
    for (int k = 0; k < 3; k++) {
      if (k == 0 ? edge <= 0.0 : !bareOn) continue;
      float v = tWarped(k == 0 ? xz / 5.0 + 2.0 : k == 1 ? xz / 9.0 + 4.0 : xz / 1.2 + 6.0);
      warped += vec3(equal(ivec3(k), ivec3(0, 1, 2))) * v;
    }
    float iceAmt = 0.0;
    vec3 iceTxN = vec3(0.0); float iceTxAO = 1.0, iceTxK = 0.0;
    vec3 iceC = mix(C_ICE_G, C_ICE_R, 0.45 * smoothstep(0.6, 0.9, tRotNoise(xz / 7.0 + 9.0)));
    if (edge > 0.0) {
      iceAmt = edge * tIcePatch(warped.x);
      float nearIce = tLod(foot, 0.04);
      float iceH = 0.0;
      if (iceAmt > 0.01 && nearIce > 0.0) {
        vec4 lv = tIceLeaves(xz);
        vec3 leafC = mix(iceC, C_ICE_R * 1.1, lv.y * 0.6);
        leafC *= 0.75 + 0.45 * lv.x;
        vec3 closeC = mix(leafC * 0.6, leafC * 1.1, max(lv.x, 1.0 - lv.w));
        iceC = mix(iceC, closeC, nearIce);
        iceH = lv.z * tLod(foot, 0.12);
      }
      // Baked ice-plant set near the camera: leaf clusters with their own
      // relief and occlusion, rotated per patch to hide the tiling.
      float txI = tLod(foot, 0.02) * uTxOn * iceAmt;
      if (txI > 0.0) {
        float patchId = floor(tRotNoise(xz / 7.0) * 8.0);
        TxXform xf = txInstanceXform(patchId + 3.0, 3);
        TxSample t = txSample(txIceA, txIceB, txApply(xf, xz / 1.0));
        vec3 nT = txUnrotate(xf, t.n);
        iceC = mix(iceC, txDetail(iceC, t.albedo, txIceMean, 0.85), txI / max(iceAmt, 1e-3));
        iceTxN = vec3(nT.x, 0.0, nT.y); iceTxAO = t.ao; iceTxK = txI * wLand;
      }
      veg = mix(veg, iceC, iceAmt);
      landCanopy *= 1.0 - 0.5 * iceAmt;
      landRough = mix(0.95, 0.6, iceAmt);
      landH = mix(landH, iceH, iceAmt);
    }
    // Bare soil only in a narrow path along the bluff top and small scuffs.
    if (bareOn) {
      float path = (1.0 - smoothstep(0.012, 0.03, abs(warped.y - 0.5))) * (1.0 - smoothstep(4.0, 16.0, nCrest));
      float scuff = smoothstep(0.82, 0.88, warped.z) * (1.0 - iceAmt);
      float bare = max(path, scuff * 0.6) * bareLod;
      veg = mix(veg, C_DIRT * (0.75 + 0.3 * tRotNoise(xz * 4.0)), bare);
      iceTxK *= 1.0 - bare;
      landCanopy *= 1.0 - bare;
      landH -= 0.01 * bare;
    }
    txOff += iceTxN * iceTxK;
    txAO = mix(txAO, iceTxAO, iceTxK);
    // Road cut (uphill, landward side): bare weathered regolith and rock with
    // a little ice plant. Fill (seaward side): mostly ice plant.
    float roadSlope = smoothstep(5.0, 6.5, ad) * (1.0 - smoothstep(16.0, 24.0, ad)) * smoothstep(0.95, 0.8, up);
    float cut = roadSlope * step(0.0, roadD);
    float fill = roadSlope * (1.0 - step(0.0, roadD));
    vec3 cutC = mix(C_BLUFF, C_ROCK_WARM, smoothstep(0.4, 0.6, fb[FB_CUT])) * (0.8 + 0.3 * vnoise2(xz * 1.5));
    float cutIce = smoothstep(0.55, 0.7, fb[FB_CUT_ICE]);
    veg = mix(veg, mix(cutC, iceC, cutIce), cut);
    landCanopy *= 1.0 - cut * (1.0 - 0.5 * cutIce);
    veg = mix(veg, iceC, fill * smoothstep(0.3, 0.45, fb[FB_CUT_ICE]));

    // Gravel and dirt shoulder.
    vec3 dirt = C_DIRT * (0.8 + 0.35 * fb[FB_DIRT] * tLod(foot, 0.3) + 0.1 * vnoise2(xz / 5.0));
    land = mix(veg, dirt, wShoulder / max(wLand, 1e-3));
    landCanopy *= 1.0 - wShoulder / max(wLand, 1e-3);

    // Asphalt with patches and the paint: double yellow centre, white edges.
    float ww = max(fwidth(roadD), 1e-4);
    vec3 asphalt = C_ASPHALT * (0.75 + 0.35 * fb[FB_ASPHALT] * tLod(foot, 0.2) + 0.2 * (vnoise2(xz / 11.0) - 0.5));
    // Tyre-polished lanes are a little darker and smoother.
    float wheel = tBand(ad, 0.9, 1.6, ww) + tBand(ad, 2.4, 3.1, ww);
    asphalt *= 1.0 - 0.1 * wheel;
    float paintW = 0.8 + 0.2 * vnoise2(xz * 2.0);
    float yellow = (tBand(roadD, 0.06, 0.17, ww) + tBand(roadD, -0.17, -0.06, ww)) * paintW;
    float white = tBand(ad, 3.55, 3.67, ww) * paintW;
    // Lines narrower than a pixel average into the asphalt instead of shimmering.
    float lw = smoothstep(0.08, 0.02, ww);
    yellow *= mix(0.5, 1.0, lw); white *= mix(0.5, 1.0, lw);
    asphalt = mix(asphalt, C_LINE_Y * 0.85, yellow);
    asphalt = mix(asphalt, C_LINE_W * 0.85, white);
    float roadMix = wRoad / max(wLand, 1e-3);
    land = mix(land, asphalt, roadMix);
    landRough = mix(landRough, mix(0.82, 0.65, max(yellow, white)), roadMix);
    landH *= 1.0 - roadMix;
    landCanopy *= 1.0 - roadMix;
    landH += roadMix * 0.003 * vnoise2(xz * 20.0) * tLod(foot, 0.02);
  }

  // ---- granodiorite ----
  vec3 rock; float rockRough; float rockH = 0.0;
  if (wRock > 0.003) {
    float big = fb3[FB3_BIG];
    float med = fb3[FB3_MED];
    float fine = vnoise3(P * 2.3);
    rock = mix(C_ROCK_GREY, C_ROCK_WARM, smoothstep(0.35, 0.68, big));
    rock *= 0.6 + 0.4 * med + 0.12 * (fine - 0.5) * tLod(foot, 0.4);
    // Joints: dark cracks in two families.
    float j1 = abs(vnoise3(P * vec3(0.11, 0.05, 0.11) + 4.0) - 0.5);
    float j2 = abs(vnoise3(P * vec3(0.05, 0.13, 0.07) + 9.0) - 0.5);
    float crack = (1.0 - smoothstep(0.0, 0.035, j1)) + (1.0 - smoothstep(0.0, 0.03, j2));
    crack = tSat(crack) * tLod(foot, 0.6);
    rock = mix(rock, C_ROCK_DARK * 0.45, crack * 0.65 + 0.15 * (1.0 - tLod(foot, 0.6)));
    // Lichens: orange on the upper, sunnier surfaces; black in the splash zone.
    float lichO = smoothstep(0.66, 0.78, fb3[FB3_LICHEN_O]) * smoothstep(3.0, 8.0, P.y) * smoothstep(0.2, 0.7, up + 0.3);
    rock = mix(rock, C_LICHEN_O, lichO * 0.75 * tLod(foot, 0.5) + lichO * 0.4 * (1.0 - tLod(foot, 0.5)));
    float splash = smoothstep(7.0, 2.5, P.y + 2.0 * vnoise2(P.xz / 9.0));
    float lichB = smoothstep(0.42, 0.6, fb3[FB3_LICHEN_B]) * splash;
    rock = mix(rock, C_LICHEN_B, lichB * 0.7);
    // Wet dark rock and algae at the bottom.
    float wetR = smoothstep(2.2, 0.6, P.y + 0.8 * vnoise2(P.xz / 4.0));
    rock = mix(rock, C_ROCK_DARK * 0.55, wetR * 0.8);
    rock = mix(rock, C_ALGAE * 0.6, smoothstep(0.7, -0.2, P.y) * 0.7);
    rockRough = mix(0.88, 0.4, wetR);
    // Scrub and grass ledges on headland tops and on flatter rock.
    float ledge = smoothstep(0.82, 0.93, up) * smoothstep(0.4, 0.6, vnoise2(P.xz / 9.0)) * smoothstep(6.0, 15.0, P.y);
    rock = mix(rock, mix(C_SCRUB, C_GRASS_GOLD, vnoise2(P.xz / 21.0)) * 0.9, ledge);
    rockH = 0.5 * med * tLod(foot, 1.0) + 0.06 * fine * tLod(foot, 0.3) - 0.15 * crack;
    // Baked granodiorite, triplanar at two scales (2.5 m and 0.92 m) to break
    // the repeat, wet and algae-covered in the intertidal band. Fades out
    // where its detail is sub-pixel.
    float txR = tLod(foot, 0.3) * uTxOn;
    if (txR > 0.0) {
      TxSample a = txTriplanar(txGraniteA, txGraniteB, P, Ng, 2.5, 4.0);
      TxSample b = txTriplanar(txGraniteA, txGraniteB, P + 7.3, Ng, 0.92, 4.0);
      float wetB = smoothstep(2.6, 0.8, P.y + 0.8 * vnoise2(P.xz / 4.0));
      float film = 0.0, filmRough = 1.0;
      if (wetB > 0.01) {
        TxSample w = txTriplanar(txGraniteWetA, txGraniteWetB, P, Ng, 2.5, 4.0);
        a.albedo = mix(a.albedo, w.albedo, wetB); a.rough = mix(a.rough, w.rough, wetB);
        // A glassy water film pooled in the hollows of the intertidal rock:
        // the set's clearcoat amount and roughness, kept to the low points.
        // (Standard material: the film pulls roughness toward its own.)
        vec4 wc = txTriplanarTex(txGraniteWetC, P, Ng, 2.5, 4.0);
        float hollow = 1.0 - smoothstep(0.38, 0.6, w.height);
        film = wc.r * wetB * mix(0.35, 1.0, hollow);
        filmRough = max(wc.g, 0.04);
      }
      vec3 det = a.albedo * (b.albedo / max(txGraniteMean, vec3(1e-3)));
      rock = mix(rock, txDetail(rock, det, txGraniteMean, 0.8), txR);
      rockRough = mix(rockRough, a.rough, txR);
      rockRough = mix(rockRough, filmRough, film * 0.9 * txR);
      txOff += ((a.n - Ng) + 0.5 * (b.n - Ng)) * txR * wRock;
      txAO = mix(txAO, a.ao * mix(1.0, b.ao, 0.5), txR * wRock);
    }
  } else {
    rock = vec3(0.0); rockRough = 0.9;
  }

  alb = sand * wBeach + bluff * wFace + land * wLand;
  rough = sandRough * wBeach + bluffRough * wFace + landRough * wLand;
  h = bluffH0 * wFace + landH * wLand;
  alb = mix(alb, rock, wRock);
  rough = mix(rough, rockRough, wRock);
  h = mix(h, rockH, wRock);

  // Driftwood contact (sampled in the sand block): sand banked against the
  // logs, shaded as relief, and the sky they hide (applied below).
  h += contact.y * wBeach;

  gAlbedo = alb;
  gRough = rough;
  gNrmW = normalize(mix(tBump(P, Ng, h), sandN, wBeach * (1.0 - wRock)) + txOff);
  gMirrorW *= 1.0 - wRock;

  // ---- light visibility ----
  // Sky visibility from the heightfield, plus the bluff hiding the sky from
  // the back beach at its toe.
  float sky = terrainSkyVisibility(P);
  float toeOcc = wBeach * bluffH / (bluffH + 2.0 * max(-nToe, 0.0) + 1.0);
  sky *= 1.0 - 0.45 * toeOcc;
  sky *= 1.0 - contact.x * wBeach;
  // Crevices in rock and under scrub.
  sky *= 1.0 - 0.35 * wRock * tSat(0.5 - rockH * 2.0);
  sky *= txAO;
  gSkyVis = tSat(sky) * mix(1.0, scrubShade, wLand * (1.0 - wRock));

  float sun = cloudShadow(P);
  // The heightmap march shadows slopes facing away from the sun softly; a
  // hard cutoff on the normal broke into spikes on the long far triangles.
  if (sun > 0.0) sun *= terrainShadow(P, Ng, uSunDir);
  sun *= mix(1.0, scrubShade, wLand * (1.0 - wRock));
  // The projected shadows (grassShadow.js): the plants, and near the camera
  // the small things on the ground in place of the shadow map.
  sun *= grassShadowAt(vViewPosition.z, wLand * landCanopy * (1.0 - wRock));

  // Canopy lighting. Seen from near the ground, a meadow is a layer of
  // near-vertical blades: at a low sun their sunward sides take almost the
  // full beam (a flat surface takes only sin(elevation) of it), and they see
  // less of the sky than open ground. So sunlit grass glows and shadows on it
  // read strongly. From above, the canopy looks like ordinary ground again.
  // grass.js lights its blades the same way, so the two match where blades fade.
  vec3 V = normalize(cameraPosition - P);
  float canopy = wLand * landCanopy * (1.0 - wRock) * (1.0 - smoothstep(0.25, 0.75, dot(V, Ng)));
  vec3 bladeN = normalize(vec3(uSunDir.x, 0.0, uSunDir.z) + vec3(0.0, 1e-4, 0.0));
  gDirN = normalize((viewMatrix * vec4(normalize(mix(gNrmW, bladeN, canopy)), 0.0)).xyz);
  gSunVis = sun * mix(1.0, CANOPY_SUN, canopy) * mix(1.0, sandShadow, wBeach);
  gSkyVis *= mix(1.0, CANOPY_SKY, canopy);
}
`,Ag=`
if (uTerrainDebug == 1) gl_FragColor = vec4(vec3(gSunVis), 1.0);
if (uTerrainDebug == 2) gl_FragColor = vec4(vec3(gSkyVis), 1.0);
if (uTerrainDebug == 3) gl_FragColor = vec4(gAlbedo, 1.0);
if (uTerrainDebug == 4) gl_FragColor = vec4(gNrmW * 0.5 + 0.5, 1.0);
if (uTerrainDebug == 5) gl_FragColor = vec4(reflectedLight.directDiffuse / max(diffuseColor.rgb, vec3(0.02)), 1.0);
if (uTerrainDebug == 6) gl_FragColor = vec4(reflectedLight.indirectDiffuse / max(diffuseColor.rgb, vec3(0.02)), 1.0);
#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
if (uTerrainDebug == 7) gl_FragColor = vec4(vec3(getShadow(directionalShadowMap[0], directionalLightShadows[0].shadowMapSize, directionalLightShadows[0].shadowIntensity, directionalLightShadows[0].shadowBias, directionalLightShadows[0].shadowRadius, vDirectionalShadowCoord[0])), 1.0);
#endif
`;function eu(){let a=new Jd.MeshStandardMaterial({color:16777215,roughness:1,metalness:0});return a.name="terrain",a.userData.debug={value:0},a.onBeforeCompile=e=>{Object.assign(e.uniforms,gt,Ra(),Sr,rt,is,Ft,Pa,{uTime:U.uTime,uTerrainDebug:a.userData.debug}),e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
${Sg}`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
${Tg}`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
${Rg}`).replace("#include <color_fragment>",`#include <color_fragment>
terrainSurface();
diffuseColor.rgb = gAlbedo;`).replace("#include <roughnessmap_fragment>","float roughnessFactor = gRough;").replace("#include <normal_fragment_maps>","normal = normalize((viewMatrix * vec4(gNrmW, 0.0)).xyz);").replace("#include <lights_fragment_begin>",`${sn}
${Ma("gSunVis","gDirN")}`).replace("#include <dithering_fragment>",`#include <dithering_fragment>
${a.userData.debug.value?Ag:""}`).replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
${Ni("gF0")}`).replace("#include <lights_fragment_maps>",`#include <lights_fragment_maps>
${Wi("gMirrorW","vWPos","gNrmW")}`).replace("#include <aomap_fragment>",`reflectedLight.indirectDiffuse *= gSkyVis;
reflectedLight.indirectSpecular *= mix(gSkyVis, 1.0, gMirrorW);`).replace("#include <opaque_fragment>",Bi),fa(e)},a.customProgramCacheKey=()=>`beach-terrain-v7${a.userData.debug.value?"-debug":""}`,a}import*as xt from"./vendor/three-0.187.0/three.module.js";import*as ls from"./vendor/three-0.187.0/three.module.js";function Vs(a,e){let t=a.attributes.position.count,o=new Float32Array(t*3);for(let s=0;s<t;s++)o[s*3]=e.r,o[s*3+1]=e.g,o[s*3+2]=e.b;return a.setAttribute("color",new ls.BufferAttribute(o,3)),a}function r0(a){let e=0,t=0;for(let h of a)e+=h.attributes.position.count,t+=h.index?h.index.count:h.attributes.position.count;let o=new Float32Array(e*3),s=new Float32Array(e*3),r=new Uint32Array(t),i=0,n=0;for(let h of a){let c=h.attributes.position,u=h.attributes.color;for(let d=0;d<c.count;d++)o[(i+d)*3]=c.getX(d),o[(i+d)*3+1]=c.getY(d),o[(i+d)*3+2]=c.getZ(d),s[(i+d)*3]=u.getX(d),s[(i+d)*3+1]=u.getY(d),s[(i+d)*3+2]=u.getZ(d);if(h.index)for(let d=0;d<h.index.count;d++)r[n++]=i+h.index.getX(d);else for(let d=0;d<c.count;d++)r[n++]=i+d;i+=c.count}let l=new ls.BufferGeometry;return l.setAttribute("position",new ls.BufferAttribute(o,3)),l.setAttribute("color",new ls.BufferAttribute(s,3)),l.setIndex(new ls.BufferAttribute(r,1)),l}var au=Math.PI*2;function i0(a,e,t,o,s,r,i,n,l){let h=new xt.IcosahedronGeometry(1,2),c=h.attributes.position;for(let u=0;u<c.count;u++){let d=c.getX(u),f=c.getY(u),p=c.getZ(u),m=.8+.4*Pe(d*2.3+n,p*2.3+f*1.7);c.setXYZ(u,e+d*s*m,t+f*r*m,o+p*i*m)}return Vs(h,l)}function nn(a,e,t,o,s,r,i,n,l){let h=Math.hypot(o-a,s-e,r-t),c=new xt.CylinderGeometry(n,i,h,7,1,!0);c.translate(0,h/2,0);let u=new xt.Vector3(o-a,s-e,r-t).normalize();return c.applyQuaternion(new xt.Quaternion().setFromUnitVectors(new xt.Vector3(0,1,0),u)),c.translate(a,e,t),Vs(c,l)}function Mg(a){let e=He(a*17+3),t=new xt.Color("#4A3C30"),o=[],s=.25+.2*e(),r=2+Math.floor(e()*2),i=[];for(let h=0;h<r;h++){let c=e()*au,u=4+2.5*e(),d=Math.cos(c)*1.5+s*u+1.5,f=Math.sin(c)*2.5;o.push(nn(0,-.5,0,d*.5,u*.6,f*.5,.45,.3,t)),o.push(nn(d*.5,u*.6,f*.5,d,u,f,.3,.15,t)),i.push([d,u,f])}let n=9+Math.floor(e()*5);for(let h=0;h<n;h++){let[c,u,d]=i[h%i.length],f=e(),p=c+(f-.35)*7,m=d+(e()-.5)*7,v=u+.5+2.2*e()-.08*Math.abs(m-d)*2+.25*(p-c),x=.75+.35*e(),g=new xt.Color("#2F3E2A").multiplyScalar(x);o.push(i0(e,p,v,m,2.2+1.6*e(),.9+.7*e(),2+1.5*e(),a+h,g))}let l=r0(o);return l.computeVertexNormals(),l}function Cg(a){let e=He(a*29+11),t=[],o=new xt.Color("#3E3228");if(a%2===0){let r=22+12*e();t.push(nn(0,-1,0,0,r,0,.9,.2,o));for(let i=0;i<7;i++){let n=r*(.3+.1*i),l=(1-n/r)*4.5+.8;t.push(i0(e,e()-.5,n,e()-.5,l,r*.09,l,a+i,new xt.Color("#26331F").multiplyScalar(.8+.3*e())))}}else{t.push(nn(0,-1,0,.5,4,0,.6,.35,o));for(let r=0;r<6;r++)t.push(i0(e,(e()-.5)*7,6+3*e(),(e()-.5)*7,3+2*e(),2.2+e(),3+2*e(),a+r,new xt.Color("#34422A").multiplyScalar(.75+.35*e())))}let s=r0(t);return s.computeVertexNormals(),s}function tu(a,e,t,o,s){let r=[],i=new xt.Matrix4,n=new xt.Quaternion,l=new xt.Vector3,h=new xt.Vector3,c=a.map(()=>[]);return t.forEach((u,d)=>c[d%a.length].push(u)),a.forEach((u,d)=>{let f=c[d];if(!f.length)return;let p=new xt.InstancedMesh(u,e,f.length);f.forEach((m,v)=>{n.setFromAxisAngle(new xt.Vector3(0,1,0),m.yaw??s()*au),l.setScalar(m.scale),h.set(m.x,m.y,m.z),i.compose(h,n,l),p.setMatrixAt(v,i)}),p.name=o,p.castShadow=!0,p.receiveShadow=!0,p.computeBoundingSphere(),r.push(p)}),r}function ou({seed:a=3}={}){let e=He(a),t=new xt.Group;t.name="trees";let o={},s=[],r=[[-1180,60,9],[-1020,90,7],[-870,40,5],[-1300,120,6],[-200,50,4],[-120,70,3]];for(let[l,h,c]of r)for(let u=0;u<c;u++){let d=l+(e()-.5)*70,f=h+(e()-.5)*40,p=100;for(let m=0;m<4;m++)Et(p,d,o),p+=f-o.roadDist;Et(p,d,o),!(o.headland>.3||Math.abs(o.roadDist)<9)&&s.push({x:p,y:o.y,z:d,scale:.8+.5*e(),yaw:(e()-.5)*.5})}let i=Er({name:"cypress",roughness:.9});t.add(...tu([0,1,2].map(Mg),i,s,"cypress",e));let n=[];for(let l=0;l<6e4&&n.length<900;l++){let h=60+e()*2600,c=-2200+e()*3600;if(Et(h,c,o),o.canyon<.6||o.roadDist<25||o.y<15||o.y>520||o.headland>.2||e()>(o.canyon-.55)*2.5)continue;let u=o.y,d=0;for(let[f,p]of[[70,0],[-70,0],[0,70],[0,-70]])d+=Et(h+f,c+p,{}).y;d/4-u<6||n.push({x:h,y:u,z:c,scale:.7+.6*e()})}return t.add(...tu([0,1,2,3].map(Cg),i,n,"canyon-trees",e)),t.userData.counts={cypress:s.length,canyon:n.length},t}import*as mt from"./vendor/three-0.187.0/three.module.js";function kg(){let a=Er({name:"post",roughness:.9});return a.color.set("#8E877C"),$d(()=>{Ql(a,Zi("post"),{uvMetres:"vec2(uv.y * 1.1, uv.x * 0.16)",seed:"matrix",rotation:1}),a.color.set(16777215)}),a}function Lg(a){let e=He(a*13+1),t=new mt.BoxGeometry(.15,1.1,.15,1,10,1).translate(0,.45,0),o=t.attributes.position,s=1,r=[(e()-.5)*.12,(e()-.5)*.12];for(let i=0;i<o.count;i++){let n=o.getX(i),l=o.getY(i),h=o.getZ(i),c=(l+.1)*.04;n+=.006*Math.sin(l*5+1.3),h+=.006*Math.cos(l*4),[n,h]=[n*Math.cos(c)-h*Math.sin(c),n*Math.sin(c)+h*Math.cos(c)],l>s-1e-4&&(l+=r[0]*n/.075*.25+r[1]*h/.075*.25+.008*Math.sin(n*70+h*40)),o.setXYZ(i,n,l,h)}return Vs(t,new mt.Color(1,1,1)),t.computeVertexNormals(),t}function zg(a,e,t){let o=100;for(let s=0;s<5;s++)Et(o,a,t),o+=e-t.roadDist;return o}function su({seed:a=5}={}){let e=He(a),t={},o=new mt.Group;o.name="roadside";let s=[];for(let u=380;u<1010;u+=2.6)s.push([u,-5.4]);for(let u=-48;u<44;u+=2.2)s.push([u,-10.5]);let r=new mt.InstancedMesh(Lg(a),kg(),s.length),i=new mt.Matrix4,n=new mt.Quaternion,l=new mt.Vector3(1,1,1),h=new mt.Vector3,c=[];if(s.forEach(([u,d],f)=>{let p=zg(u,d,t),m=xe(p,u);n.setFromAxisAngle(new mt.Vector3(0,1,0),(e()-.5)*.3),l.set(1,.85+.3*e(),1),h.set(p,m,u),i.compose(h,n,l),r.setMatrixAt(f,i),u>590&&d===-5.4&&c.push(new mt.Vector3(p+.12,m+.72,u))}),r.name="road-posts",r.userData.planarShadow=!0,r.castShadow=r.receiveShadow=!0,r.computeBoundingSphere(),o.add(r),c.length>1){let u=[],d=[],f=[[0,.17],[.05,.11],[0,.05],[.05,-.01],[0,-.07]];for(let g of c)for(let[w,E]of f)u.push(g.x-w,g.y+E,g.z);let p=f.length;for(let g=0;g<c.length-1;g++)for(let w=0;w<p-1;w++){let E=g*p+w,b=E+1,y=E+p,S=y+1;d.push(E,b,y,b,S,y)}let m=new mt.BufferGeometry;m.setAttribute("position",new mt.Float32BufferAttribute(u,3)),m.setIndex(d),Vs(m,new mt.Color("#A4A6A2")),m.computeVertexNormals();let v=Er({name:"guardrail",roughness:.45,side:mt.DoubleSide}),x=new mt.Mesh(m,v);x.name="guardrail",x.castShadow=x.receiveShadow=!0,o.add(x)}return o}import*as ht from"./vendor/three-0.187.0/three.module.js";It();import*as Ct from"./vendor/three-0.187.0/three.module.js";var Na=Math.PI*2,Qt={CARPET:0,STRAW:1,HEAD:2,REED:3,REED_DEAD:4,PANICLE:5,NEEDLE:6,AWN:7,FESCUE:8,ICE:9,SCRUB:10,PLUME:11},n0=[["#86A84E","#9AB45C"],["#A8946C","#948263"],["#B0A07A","#9C8C6A"],["#506048","#5E6A55"],["#8E8068","#7A6E5A"],["#9C8870","#8C7870"],["#52573F","#5E5E45"],["#A68474","#8E7268"],["#425235","#4E5A3A"],["#45572C","#506232"],["#000000","#000000"],["#CFC3AA","#C2B196"]],Fg=[.4,1,1.1,.55,.35,1.2,.9,1.4,.5,.05,.05,.8],Hg=[1,.45,.6,.8,.35,.5,.7,.6,.9,.5,.15,.55],Uo=n0.length,ru=a=>{let e=new Ct.Color(a);return`vec3(${e.r.toFixed(5)}, ${e.g.toFixed(5)}, ${e.b.toFixed(5)})`},l0=`
const vec3 PART_A[${Uo}] = vec3[${Uo}](${n0.map(a=>ru(a[0])).join(", ")});
const vec3 PART_B[${Uo}] = vec3[${Uo}](${n0.map(a=>ru(a[1])).join(", ")});
const float PART_STIFF[${Uo}] = float[${Uo}](${Fg.map(a=>a.toFixed(2)).join(", ")});
const float PART_TRANS[${Uo}] = float[${Uo}](${Hg.map(a=>a.toFixed(2)).join(", ")});
`,_o=class{constructor(){this.pos=[],this.blade=[],this.root=[],this.side=[],this.idx=[]}strip(e){let{rx:t,rz:o,len:s,a0:r,bend:i,az:n,w:l,segs:h,part:c,rand:u}=e,d=e.profile||"leaf",f=e.t0??0,p=e.t1??1,m=Math.cos(n),v=Math.sin(n),x=-v,g=m,w=t,E=e.y0??0,b=o,y=this.pos.length/3,S=[];for(let C=0;C<=h;C++){let H=C/h,D=r+i*(H+.5/h);S.push([w,E,b,H,D]);let G=s/h;w+=Math.sin(D)*m*G,b+=Math.sin(D)*v*G,E=Math.max(.01,E+Math.cos(D)*G)}let R=e.fold||0,A=R?3:2;for(let[C,H,D,G,K]of S){let Z;G>=1?Z=0:d==="stem"?Z=l:d==="spindle"?Z=l*Math.sin(Math.PI*G):d==="panicle"?Z=G<.62?l:l*(1+3.2*Math.sin(Math.PI*Math.min(1,(G-.62)/.38))*(1.15-G)):Z=l*Math.pow(1-G,.65)+4e-4;let ee=f+(p-f)*G;if(this.pos.push(C-x*Z,H,D-g*Z),this.side.push(-x,-g,Z),R){let V=Math.sin(K)*m,W=Math.cos(K),Y=Math.sin(K)*v,q=-g*W,ue=g*V-x*Y,I=x*W,L=Z*R;this.pos.push(C+q*L,H+ue*L,D+I*L),this.side.push(x,g,-1)}this.pos.push(C+x*Z,H,D+g*Z),this.side.push(x,g,Z);for(let V=0;V<A;V++)this.blade.push(ee,c,u,l),this.root.push(t,o)}for(let C=0;C<h;C++){let H=y+C*A;for(let D=0;D<A-1;D++){let G=H+D,K=G+1,Z=G+A,ee=Z+1;this.idx.push(G,K,Z,K,ee,Z)}}return S[S.length-1]}geometry(){let e=new Ct.BufferGeometry;return e.setAttribute("position",new Ct.Float32BufferAttribute(this.pos,3)),e.setAttribute("aBlade",new Ct.Float32BufferAttribute(this.blade,4)),e.setAttribute("aRoot",new Ct.Float32BufferAttribute(this.root,2)),e.setAttribute("aSide",new Ct.Float32BufferAttribute(this.side,3)),e.setIndex(this.idx),e.computeVertexNormals(),e}},Wa=(a,e)=>{let t=a()*Na,o=e*Math.sqrt(a());return[Math.cos(t)*o,Math.sin(t)*o,t]};function Dg(a){let e=He(a),t=new _o;for(let o=0;o<6;o++){let[s,r,i]=Wa(e,.12);t.strip({rx:s,rz:r,len:.14+.14*e(),a0:.2+.5*e(),bend:.4*e(),az:i+(e()-.5),w:.012,segs:2,part:Qt.CARPET,rand:e()})}return t.geometry()}function iu(a,{stalks:e,segs:t,heads:o,widthMul:s}){let r=He(a),i=new _o;for(let n=0;n<e;n++){let[l,h]=Wa(r,.14),c=r()<.28,u=.4+.4*r(),d=r()*Na,f=r(),p=c?.8+.6*r():.05+.3*r(),m=i.strip({rx:l,rz:h,len:u,a0:p,bend:.15+.45*r(),az:d,w:.0013*s,segs:t,part:Qt.STRAW,rand:f,profile:"stem"});if(o&&r()<.6){let v=r()<.55,x=v?3+Math.floor(r()*3):2+Math.floor(r()*3);for(let g=0;g<x;g++){let w=v?r()*Na:d+(r()-.5)*1.2;i.strip({rx:l,rz:h,y0:Math.max(.02,m[1]-.02*g),len:v?.02+.012*r():.03+.02*r(),a0:v?2.3+.5*r():1.6+.6*r(),bend:.2,az:w,w:v?.0028:.002,segs:2,profile:"spindle",part:Qt.HEAD,rand:r(),t0:.95,t1:1});let E=6,b=i.pos,y=b.length;for(let S=y-E*3;S<y;S+=3)b[S]+=m[0]-l,b[S+2]+=m[2]-h}}}for(let n=0;n<Math.ceil(e/2);n++){let[l,h,c]=Wa(r,.12);i.strip({rx:l,rz:h,len:.1+.12*r(),a0:.6+.5*r(),bend:.6,az:c,w:.002*s,segs:Math.max(1,t-2),part:Qt.STRAW,rand:r(),fold:s>1?0:.8})}return i.geometry()}function nu(a,{leaves:e,skirt:t,panicles:o,segs:s,widthMul:r}){let i=He(a),n=new _o;for(let l=0;l<e;l++){let[h,c,u]=Wa(i,.2);n.strip({rx:h,rz:c,len:.55+.45*i(),a0:.15+.45*i(),bend:.8+.9*i(),az:u+(i()-.5)*.8,w:(.005+.002*i())*r,segs:s,part:Qt.REED,rand:i(),fold:r>1?0:.9})}for(let l=0;l<t;l++){let[h,c,u]=Wa(i,.24);n.strip({rx:h,rz:c,len:.4+.3*i(),a0:1+.45*i(),bend:.4,az:u,w:.005*r,segs:Math.max(1,s-1),part:Qt.REED_DEAD,rand:i(),fold:r>1?0:.6})}for(let l=0;l<o;l++){let[h,c]=Wa(i,.12);n.strip({rx:h,rz:c,len:.95+.4*i(),a0:.05+.2*i(),bend:.15+.3*i(),az:i()*Na,w:.0018*r,segs:s,part:Qt.PANICLE,rand:i(),profile:"panicle"})}return n.geometry()}function Pg(a){let e=He(a),t=new _o;for(let o=0;o<14;o++){let[s,r,i]=Wa(e,.07);t.strip({rx:s,rz:r,len:.18+.15*e(),a0:.2+.5*e(),bend:.6+.5*e(),az:i,w:.0016,segs:3,part:Qt.NEEDLE,rand:e(),fold:1.2})}for(let o=0;o<4;o++){let[s,r]=Wa(e,.05),i=e()*Na,n=t.strip({rx:s,rz:r,len:.32+.16*e(),a0:.1+.25*e(),bend:.3+.3*e(),az:i,w:.0011,segs:3,part:Qt.NEEDLE,rand:e(),profile:"stem"});for(let l=0;l<4;l++){t.strip({rx:s,rz:r,y0:n[1],len:.08+.05*e(),a0:.9+.8*e(),bend:.8,az:i+(e()-.5)*2,w:8e-4,segs:2,part:Qt.AWN,rand:e(),profile:"stem",t0:.9,t1:1});let h=t.pos,c=h.length;for(let u=c-18;u<c;u+=3)h[u]+=n[0]-s,h[u+2]+=n[2]-r}}return t.geometry()}function Ng(a){let e=He(a),t=new _o;for(let o=0;o<22;o++){let[s,r,i]=Wa(e,.08);t.strip({rx:s,rz:r,len:.08+.12*e(),a0:.1+.6*e(),bend:.3+.5*e(),az:i,w:.0013,segs:2,part:Qt.FESCUE,rand:e()})}return t.geometry()}function Wg(a){let e=He(a),t=new _o;for(let o=0;o<16;o++){let[s,r,i]=Wa(e,.13);t.strip({rx:s,rz:r,len:.05+.04*e(),a0:.9+.5*e(),bend:-.5-.4*e(),az:i+(e()-.5)*1.5,w:.0045,segs:2,part:Qt.ICE,rand:e(),profile:"stem",fold:1.6})}return t.geometry()}function lu(a,{seg:e,rings:t,cards:o=0}){let s=He(a),r=Array.from({length:7},()=>{let S=s()*Na,R=.15+s()*1.1;return[Math.cos(S)*Math.cos(R),Math.sin(R),Math.sin(S)*Math.cos(R),.1+.14*s()]}),i=(S,R,A)=>{let C=1+.2*(wa(S*3.5+5,R*3.5,A*3.5)-.5)+.1*(wa(S*8+9,R*8,A*8)-.5);for(let[H,D,G,K]of r)C+=K*Math.exp(-((S-H)**2+(R-D)**2+(A-G)**2)*5);return C},n=[],l=[],h=[],c=[],u=[],d=[],f=(S,R,A,C,H=0,D=0,G=0)=>{n.push(S,R,A),l.push(C,Qt.SCRUB,s(),0),h.push(0,0),c.push(0,0,-1),u.push(H,D,G)},p=.78;for(let S=0;S<e;S++){let R=S/e*Na;f(Math.cos(R)*1.04,-.12,Math.sin(R)*1.04,0)}for(let S=0;S<t;S++){let R=S/t*Math.PI*.5;for(let A=0;A<e;A++){let C=(A+.5*S)/e*Na,H=Math.cos(R)*Math.cos(C),D=Math.sin(R),G=Math.cos(R)*Math.sin(C),K=i(H,D,G);f(H*K,D*K*p,G*K,Math.max(0,D*K*p))}}{let S=i(0,1,0);f(0,S*p,0,S*p)}let m=t+1;for(let S=0;S<m-1;S++)for(let R=0;R<e;R++){let A=S*e+R,C=S*e+(R+1)%e,H=A+e,D=C+e;d.push(A,H,C,C,H,D)}let v=m*e,x=(m-1)*e;for(let S=0;S<e;S++)d.push(x+S,v,x+(S+1)%e);let g=n.length/3,w=[];for(let S=0;S<o;S++){let R=s()*Na,A=Math.sqrt(s())*.97+.03,C=Math.sqrt(1-A*A),H=C*Math.cos(R),D=C*Math.sin(R),G=i(H,A,D)*(.93+.05*s()),K=H*G,Z=A*G*p,ee=D*G,V=new Ct.Vector3(H,A/p,D).normalize(),W=new Ct.Vector3(-D,0,H).normalize();W.lengthSq()<.5&&W.set(1,0,0);let Y=new Ct.Vector3().crossVectors(V,W),q=s()*Na,I=W.clone().multiplyScalar(Math.cos(q)).addScaledVector(Y,Math.sin(q)).clone().multiplyScalar(.4+.6*s()).addScaledVector(V,.25+.6*s()).add(new Ct.Vector3(s()-.5,s()-.5,s()-.5).multiplyScalar(.5)).normalize(),L=new Ct.Vector3().crossVectors(I,V);L.lengthSq()<1e-4&&L.copy(W),L.normalize().applyAxisAngle(I,(s()-.5)*1.2);let _=.28+.16*s(),M=_,z=n.length/3,P=Math.max(0,Z);for(let[k,T]of[[0,0],[1,0],[0,1],[1,1]]){let F=new Ct.Vector3(K,Z,ee).addScaledVector(I,(T-.15)*_).addScaledVector(L,(k-.5)*M);f(F.x,F.y,F.z,P+T*_*I.y,k,T,1),w.push(V)}d.push(z,z+1,z+2,z+1,z+3,z+2)}let E=0;for(let S=0;S<l.length;S+=4)E=Math.max(E,l[S]);for(let S=0;S<l.length;S+=4)l[S]=Math.min(1,l[S]/E);let b=new Ct.BufferGeometry;b.setAttribute("position",new Ct.Float32BufferAttribute(n,3)),b.setAttribute("aBlade",new Ct.Float32BufferAttribute(l,4)),b.setAttribute("aRoot",new Ct.Float32BufferAttribute(h,2)),b.setAttribute("aSide",new Ct.Float32BufferAttribute(c,3)),b.setAttribute("aCard",new Ct.Float32BufferAttribute(u,3)),b.setIndex(d),b.computeVertexNormals();let y=b.attributes.normal.array;return w.forEach((S,R)=>{let A=(g+R)*3;y[A]=S.x,y[A+1]=S.y,y[A+2]=S.z}),b}function Bg(a){let e=He(a),t=new _o;for(let s=0;s<46;s++){let[r,i,n]=Wa(e,.3);t.strip({rx:r,rz:i,len:.9+.6*e(),a0:.25+.5*e(),bend:1.2+.9*e(),az:n+(e()-.5)*.6,w:.006,segs:4,part:Qt.REED,rand:e(),fold:.7})}let o=6+Math.floor(e()*4);for(let s=0;s<o;s++){let[r,i]=Wa(e,.15),n=e()*Na,l=t.strip({rx:r,rz:i,len:1.9+.8*e(),a0:.03+.12*e(),bend:.08+.1*e(),az:n,w:.004,segs:4,part:Qt.HEAD,rand:e(),profile:"stem"}),h=e();for(let c=0;c<5;c++){let u=t.pos.length;t.strip({rx:r,rz:i,y0:l[1]-.1,len:.38+.15*h,a0:.04+.1*e(),bend:.06,az:n+c*Na/5,w:.022,segs:3,part:Qt.PLUME,rand:h,profile:"spindle"});for(let d=u;d<t.pos.length;d+=3)t.pos[d]+=l[0]-r,t.pos[d+2]+=l[2]-i}}return t.geometry()}function cu(a,e="high"){let t=e!=="low";return{tuft:Dg(a+9),strawNear:iu(a+2,{stalks:5,segs:t?4:3,heads:!0,widthMul:1}),strawFar:iu(a+3,{stalks:4,segs:2,heads:!1,widthMul:2.2}),reedNear:nu(a+4,{leaves:t?26:20,skirt:10,panicles:5,segs:t?4:3,widthMul:1}),reedFar:nu(a+5,{leaves:12,skirt:4,panicles:2,segs:2,widthMul:1.8}),needle:Pg(a+6),fescue:Ng(a+7),ice:Wg(a+8),scrubNear:lu(a+10,{seg:t?14:10,rings:t?6:4,cards:t?340:200}),scrubFar:lu(a+10,{seg:9,rings:3}),pampas:Bg(a+11)}}import*as Ye from"./vendor/three-0.187.0/three.module.js";It();var d0={value:new Ye.Vector3(Ve.x,0,Ve.z)},c0=d0,fu={value:new Ye.Vector3},Gg=new Ye.Vector3,hu=0,pu=new Ye.DataTexture(new Uint8Array([255,255,255,255]),1,1);pu.needsUpdate=!0;var u0={uGrassSunMap:{value:pu},uGrassSunBounds:{value:new Ye.Vector4(-1,-1,1,1)}},h0=u0,Og={value:Ns("SCRUB").clone().multiplyScalar(.95)},f0=`
#ifndef BEACH_GRASS_GUST
#define BEACH_GRASS_GUST
const vec3 GRASS_WIND = vec3(0.9397, 0.0, -0.3420);
float grassGust(vec2 xz, float time) {
  vec2 gp = (xz - GRASS_WIND.xz * time * 4.5) / 14.0;
  return vnoise2(gp) * 0.65 + vnoise2(gp * 2.3 + 7.1) * 0.35;
}
#endif
`,mu=`
attribute vec4 aBlade;    // t, part, random, base half width
attribute vec2 aRoot;
attribute vec4 aInst;     // dh/dx, dh/dz, wind exposure, random
attribute vec4 aInstCol;  // terrain grass colour (linear), rank (distance thinning)
attribute vec3 aSide;     // side direction (x, z), half width here (-1: midrib)
uniform float uTime;
uniform vec3 uGrassEye;         // the viewing camera
uniform vec3 uGrassEyeVel;      // its velocity (m/s, smoothed)
uniform vec4 uGrassDensity;     // fall-off distance d0, floor, reach start, reach end
uniform vec4 uGrassLod;         // band start, band end, mode (0 none, 1 near, 2 far), widest widening
#ifdef GRASS_SHADOW
uniform vec3 uSunDir;
uniform vec4 uGrassShadowPass;  // metres per target pixel per metre of depth
uniform vec2 uGrassCast;        // casting fade start, end (m from the camera)
varying float vShadowOp;
varying float vShadowDepth;
varying float vShadowAlong;
#else
uniform sampler2D uGrassSunMap;
uniform vec4 uGrassSunBounds;
#endif
varying vec3 vGrassWPos;
varying vec3 vGrassTan;
varying vec4 vGrassBlade;
varying vec4 vGrassCol;
varying vec2 vGrassFade;        // fade, dry/green patch
varying vec2 vGrassLod;         // near level's share of the hand-over, 1 on the far level
#ifdef GRASS_BUSH
attribute vec3 aCard;
varying vec3 vGrassNrm;
varying vec3 vCard;
#endif
${St}
${f0}
${l0}
`,vu=`
{
  mat3 im = mat3(instanceMatrix);
  vec3 origin = instanceMatrix[3].xyz;
  float dist = length(origin - uGrassEye);
  // Density fraction here: rho / rho0 = 1 / (1 + (d/d0)^2), never below the
  // floor, to nothing over the reach band. The clump stands while it exceeds
  // the clump's rank, shrinking away just before.
  float q = dist / uGrassDensity.x;
  float frac = max(uGrassDensity.y, 1.0 / (1.0 + q * q)) * (1.0 - smoothstep(uGrassDensity.z, uGrassDensity.w, dist));
  float rank = aInstCol.a;
  float fade = smoothstep(rank, rank + 0.06, frac);
  // The detail-level hand-over is not a shrink but a dither (see
  // GRASS_LOD_DITHER): over the band both levels draw, complementary.
  float lodW = 1.0;
  if (uGrassLod.z > 1.5) lodW = smoothstep(uGrassLod.x, uGrassLod.y, dist);
  else if (uGrassLod.z > 0.5) lodW = 1.0 - smoothstep(uGrassLod.x, uGrassLod.y, dist);
  // Thinned-out clumps spread wider, so the cover holds.
  float widen = clamp(inversesqrt(max(frac, 0.01)), 1.0, uGrassLod.w);
#ifdef GRASS_BUSH
  // A shrub the camera stands on sinks away, keeping the view clear, and
  // springs back up as the camera leaves it, with a damped bounce (as if
  // rolled over). Keep this: it is liked, even if not realistic.
  {
    vec2 toBush = origin.xz - uGrassEye.xz;
    float x = length(toBush) / max(length(im[0]), 0.3);
    float recede = clamp(dot(uGrassEyeVel.xz, -toBush) / max(length(toBush), 1e-3) / 1.2, 0.0, 1.0);
    float u = clamp((x - 1.25) / 2.2, 0.0, 1.0);
    float bounce = sin(u * 9.42) * (1.0 - u) * (1.0 - u) * 0.3 * recede;
    fade *= smoothstep(1.0, 1.7, x) * (1.0 + bounce);
  }
#endif
  int part = int(aBlade.y + 0.5);
  vec3 local = transformed;
  local.xz *= widen;
  local.xz = aRoot * widen + (local.xz - aRoot * widen) * mix(0.6, 1.0, fade);
  local.y *= fade;
  // Shrubs: each a shape of its own, its surface heaved in sub-clumps. The
  // far dome stands out to where the near one's leaf sprays reach.
  if (part == 10) {
    if (uGrassLod.z > 1.5) local *= vec3(1.1, 1.08, 1.1);
    vec3 wp = origin + im * local;
    float heave = (vnoise3(wp * 1.1 + 3.0) - 0.5) * 0.7 + (vnoise3(wp * 2.6 + 11.0) - 0.5) * 0.3;
    local += normal * heave * 0.55 * min(length(im[0]), 1.6) / max(length(im[0]), 0.3) * smoothstep(0.05, 0.3, aBlade.x);
  }
  // Blade roots follow the ground plane under the clump.
  vec3 wRoot = im * vec3(aRoot.x * widen, 0.0, aRoot.y * widen);
  float dyRoot = dot(aInst.xy, wRoot.xz);
  vec3 wDir = GRASS_WIND;
  float gust = grassGust(origin.xz, uTime);
  float hW = local.y * length(im[1]);
  float t = aBlade.x;
  float stiff = PART_STIFF[part];
  float flutter = sin(uTime * (5.0 + 3.0 * aBlade.z) + aBlade.z * 40.0 + origin.x * 0.7) * 0.06;
  float bend = ((0.1 + 0.45 * gust * gust) + flutter) * stiff;
  // Wind-pruned plants at the bluff edge lean permanently downwind.
  float lean = 0.5 * aInst.z;
  vec3 side = vec3(-wDir.z, 0.0, wDir.x);
  vec3 off = (wDir * (bend * t * t + lean * t) + side * flutter * 0.5 * t * t) * hW;
  off.y = -0.5 * dot(off.xz, off.xz) / max(hW, 0.02) + dyRoot;
  // Shrubs sit in the slope: the base follows the ground plane under the
  // shrub (the crown half as much), the skirt tucked well under it, so no
  // side hovers over the downhill ground.
  if (part == 10) {
    vec3 wl = im * local;
    off.y += dot(aInst.xy, wl.xz) * (1.0 - 0.5 * clamp(t, 0.0, 1.0)) - (t < 0.001 ? 0.3 + 0.5 * length(aInst.xy) * length(im[0]) : 0.0);
  }
  transformed = local + inverse(im) * off;
  vGrassWPos = origin + im * local + off;
  // Blade direction from its root, for the cylinder lighting.
  vec3 rootW = origin + wRoot + vec3(0.0, dyRoot, 0.0);
  vec3 tb = vGrassWPos - rootW;
  vGrassTan = dot(tb, tb) > 1e-6 ? normalize(tb) : vec3(0.0, 1.0, 0.0);
  vGrassBlade = aBlade;
  vGrassBlade.w = aInst.w;
#ifdef GRASS_BUSH
  vGrassNrm = normalize(im * (normal / vec3(dot(im[0], im[0]), dot(im[1], im[1]), dot(im[2], im[2]))));
  vCard = aCard;
#endif
  vGrassCol = aInstCol;
#ifndef GRASS_SHADOW
  vec2 suv = (origin.xz - uGrassSunBounds.xy) / (uGrassSunBounds.zw - uGrassSunBounds.xy);
  vGrassCol.a = all(greaterThan(suv, vec2(0.0))) && all(lessThan(suv, vec2(1.0))) ? textureLod(uGrassSunMap, suv, 0.0).r : 1.0;
#endif
  vGrassFade = vec2(fade, vnoise2(origin.xz / 23.0 + 3.1));
  vGrassLod = vec2(uGrassLod.z > 1.5 ? 1.0 - lodW : lodW, uGrassLod.z > 1.5 ? 1.0 : 0.0);
#ifdef GRASS_SHADOW
${Xd}
#endif
}
`,Ig=`
${mu}
${Kd}
void main() {
  vec3 transformed = vec3(position);
${vu}
}
`,Ug=`
uniform vec3 uSunColor;
varying vec3 vGrassWPos;
varying vec3 vGrassTan;
varying vec4 vGrassBlade;
varying vec4 vGrassCol;
varying vec2 vGrassFade;
varying vec2 vGrassLod;
#ifdef GRASS_BUSH
varying vec3 vGrassNrm;
varying vec3 vCard;
#endif
${Aa}
${Io}
${l0}
${Ws}
#ifdef GRASS_BUSH
${St}
uniform vec3 uScrubPaint;
vec3 gBushLeaf;
float gBushAO;
float gBushH;     // leaf-cluster height (m, for the bump)
vec3 gBushTilt;   // a leaf's own tilt (world)
float gBushRim;   // 1 at the silhouette
#endif
float gGrassSun;
float gGrassFar;
float gGrassBlend;
vec3 gGrassAlb;
vec3 gGrassDirN;
float gGrassCanopy;
`,gu=`
if (vGrassLod.x < 0.999 || vGrassLod.y > 0.5) {
  const float BAYER[16] = float[16](0.0, 8.0, 2.0, 10.0, 12.0, 4.0, 14.0, 6.0, 3.0, 11.0, 1.0, 9.0, 15.0, 7.0, 13.0, 5.0);
  ivec2 bp = ivec2(gl_FragCoord.xy) & 3;
  float thr = fract((BAYER[bp.y * 4 + bp.x] + 0.5) / 16.0 + vGrassBlade.w * 7.31);
  if ((vGrassLod.y > 0.5) == (thr < vGrassLod.x)) discard;
}
`,Vg=`
{
${gu}
  float t = vGrassBlade.x;
  vec3 P = vGrassWPos;
  vec3 c = vGrassCol.rgb;
  float lit = 1.0;
  float dist = length(cameraPosition - P);
  gBushH = 0.5;
  gBushRim = 0.0;
  gBushTilt = vec3(0.0);
  if (vCard.z > 0.5) {
    // A leafy spray (coyote brush, sagebrush): a twig with a few side
    // shoots and many small narrow leaves at loose angles, each its own
    // shade with a darker midrib, lighter toward its tip and with its own
    // tilt. Where the leaves shrink below a pixel they widen and then give
    // way to the spray's mass, so it fills in instead of sparkling.
    vec2 uv = vCard.xy;
    float fw = length(fwidth(uv));
    const float NC = 10.0;
    float sub = fw * NC;
    int seed = int(vGrassBlade.w * 9973.0);
    float halfW = 0.46 * (1.0 - 0.55 * uv.y);
    float env = step(abs(uv.x - 0.5), halfW) * step(0.02, uv.y) * step(uv.y, 0.98);
    float a = 0.0, leafH = 0.5, across = 1.0, alongT = 0.0;
    if (sub < 0.75) {
      vec2 g = uv * NC, gi = floor(g);
      float grow = 1.0 + 1.6 * smoothstep(0.2, 0.75, sub);
      float best = 9.0;
      for (int k = 0; k < 9; k++) {
        ivec2 cell = ivec2(gi) + ivec2(k % 3 - 1, k / 3 - 1);
        float h1 = hash3i(ivec3(cell, seed)), h2 = hash3i(ivec3(cell, seed + 17)), h3 = hash3i(ivec3(cell, seed + 31));
        vec2 ctr = vec2(cell) + 0.2 + 0.6 * vec2(h1, h2);
        vec2 cu = ctr / NC;
        if (abs(cu.x - 0.5) > halfW * (1.0 - 0.55 * cu.y + 0.55 * uv.y) || cu.y < 0.03) continue;
        float ang = (h3 - 0.5) * 1.5 + sign(cu.x - 0.5) * 0.55;
        vec2 dir = vec2(sin(ang), cos(ang));
        vec2 d = g - ctr;
        float al = dot(d, dir), ac = dot(d, vec2(dir.y, -dir.x));
        float L = 0.6 + 0.35 * h2, W = 0.15 * grow;
        float e = length(vec2(al / L, ac / W));
        if (e < best) { best = e; leafH = h1; across = ac / W; alongT = al / L; }
      }
      float aa = max(sub * 1.5, 0.08);
      a = 1.0 - smoothstep(1.0 - aa, 1.0 + aa, best);
    } else {
      // Below a pixel: the spray's mass, half covering, in soft clusters.
      a = step(0.42, vnoise2(uv * 5.0 + float(seed & 255)));
    }
    // Twigs: the stem up the middle and two side shoots, while they are
    // wider than about half a pixel.
    float stem = abs(uv.x - 0.5 - 0.03 * sin(uv.y * 7.0 + float(seed & 63)));
    vec2 b1 = uv - vec2(0.5, 0.25), b2 = uv - vec2(0.5, 0.42);
    float s1 = length(b1 - vec2(-0.22, 0.4) * clamp(dot(b1, vec2(-0.22, 0.4)) / 0.2084, 0.0, 1.0));
    float s2 = length(b2 - vec2(0.22, 0.38) * clamp(dot(b2, vec2(0.22, 0.38)) / 0.1928, 0.0, 1.0));
    float tw = min(stem * step(uv.y, 0.9), min(s1, s2));
    float twW = 0.0035 * (1.0 - 0.5 * uv.y);
    float twig = twW > 0.35 * fw && twW < 4.0 * fw ? 1.0 - step(twW, tw) : 0.0;
    if (max(a * env, twig * step(0.02, uv.y)) < 0.5) discard;
    if (a * env >= 0.5) {
      c *= (0.7 + 0.55 * leafH) * mix(0.85, 1.12, vnoise3(P * 3.2 + 5.0));
      c *= 1.0 - 0.28 * (1.0 - smoothstep(0.0, 0.3, abs(across)));
      c *= 0.88 + 0.22 * clamp(alongT * 0.5 + 0.5, 0.0, 1.0);
      // Each leaf tilts its own way.
      gBushTilt = (vec3(leafH, fract(leafH * 7.3), fract(leafH * 13.1)) - 0.5) * 0.9;
    } else {
      c = vec3(0.07, 0.05, 0.035);
    }
    // Deeper in the shrub (toward the card's root) is darker.
    c *= mix(0.5, 1.0, smoothstep(0.0, 0.55, uv.y));
  } else {
    // Leaf clusters at ~6 px (8 cm and up, by octaves), sub-clumps of 20 cm.
    float foot = max(length(fwidth(P)), 1e-4);
    float lev = log2(max(foot * 6.0 / 0.08, 1.0));
    float l0 = floor(lev);
    float s0 = 0.08 * exp2(l0);
    float cl = mix(vnoise3(P / s0), vnoise3(P / (2.0 * s0) + 17.0), fract(lev));
    float subLod = 1.0 - smoothstep(0.06, 0.2, foot);
    float sub = mix(0.5, vnoise3(P * 5.0 + 3.0), subLod);
    float h = 0.6 * sub + 0.4 * cl;
    vec3 Nw = normalize(vGrassNrm);
    vec3 V = normalize(cameraPosition - P);
    float rim = 1.0 - abs(dot(Nw, V));
    // Broken outline: the gaps toward the silhouette and the skirt cut out.
    float cut = 0.42 * rim * rim * rim + 0.3 * (1.0 - smoothstep(0.0, 0.18, t));
    float aaH = fwidth(h);
    if (gl_FrontFacing && smoothstep(cut - aaH, cut + aaH, h) < 0.5) discard;
    // Within each mound: olive, grey-green, dry gold, brown dead patches.
    float gg = smoothstep(0.45, 0.75, vnoise3(P * 0.9 + 21.0));
    float dry = smoothstep(0.55, 0.85, vnoise3(P * 1.3 + 7.0));
    float dead = smoothstep(0.62, 0.88, vnoise3(P * 0.8 + 33.0));
    c = mix(c, c * vec3(0.92, 1.04, 1.08) * 1.08, gg * 0.55);
    c = mix(c, c * vec3(1.38, 1.16, 0.74), dry * 0.55);
    c = mix(c, vec3(0.105, 0.075, 0.05), dead * 0.5);
    // A few twigs through the gaps.
    float tw = abs(vnoise3(P * vec3(5.0, 1.6, 5.0) + 41.0) - 0.5);
    float twig = (1.0 - smoothstep(0.012, 0.03, tw)) * smoothstep(0.45, 0.3, sub) * subLod;
    c = mix(c, vec3(0.09, 0.07, 0.055), twig * 0.7);
    // Lit leafy tops, dark gaps between the sub-clumps.
    float ao = smoothstep(0.22, 0.62, h);
    c *= mix(0.42, 1.12, ao);
    lit = mix(0.35, 1.0, ao);
    // On the near level, under the leaf sprays, this is the shade inside the
    // shrub: dark and even, no spots.
    if (vGrassLod.y < 0.5) {
      c = vGrassCol.rgb * 0.42 * mix(0.85, 1.15, cl);
      lit = 0.4;
    }
    // Far off, toward the terrain's painted scrub.
    float far = smoothstep(220.0, 440.0, dist);
    c = mix(c, mix(vGrassCol.rgb, uScrubPaint, 0.5) * 0.85, far * 0.6);
    lit = mix(lit, 0.8, far * 0.6);
    gBushH = (0.6 * sub * 0.3 + 0.4 * cl * s0 * 3.0) * (1.0 - far);
    gBushRim = rim;
  }
  if (!gl_FrontFacing && vCard.z < 0.5) { c *= 0.45; lit = 0.25; }
  c *= mix(0.6, 1.0, smoothstep(0.0, 0.5, t));
  diffuseColor.rgb = c;
  gGrassAlb = c;
  gGrassFar = 0.0;
  gGrassBlend = 0.0;
  gBushAO = lit * mix(0.45, 1.0, smoothstep(0.0, 0.6, t));
  // Foliage scatters: the mound's own normal half bent to the sky, so it
  // does not take a stone's hard terminator.
  gBushLeaf = normalize(mix(normalize(vGrassNrm), vec3(0.0, 1.0, 0.0), vCard.z > 0.5 ? 0.0 : 0.45) + gBushTilt);
  gGrassSun = cloudShadow(P) * vGrassCol.a * lit * grassShadowAt(vViewPosition.z, 0.0);
}
`,$g=`
{
${gu}
  float t = vGrassBlade.x, br = vGrassBlade.z, ir = vGrassBlade.w;
  int part = int(vGrassBlade.y + 0.5);
  vec3 terrainC = vGrassCol.rgb;
  vec3 c;
  if (part == 0) {
    // New-season seedlings: the terrain's green, a little more sap green,
    // the tips catching yellow-green.
    c = terrainC * vec3(0.95, 1.03, 0.95) * (0.85 + 0.25 * br);
    c = mix(c, c * vec3(1.55, 1.45, 0.6), smoothstep(0.35, 1.0, t) * 0.75);
  } else {
    c = mix(PART_A[part], PART_B[part], fract(br * 3.7 + ir));
    c *= 0.82 + 0.3 * fract(br * 13.1 + ir * 7.0);
    // Leaf tips of the living species bleach and dry.
    if (part == 3 || part == 6 || part == 8) c = mix(c, PART_A[1] * 0.9, smoothstep(0.75, 1.0, t) * 0.5);
    // Ice plant: fleshy leaves reddening toward the tips, more on some plants.
    if (part == 9) c = mix(c, vec3(0.32, 0.075, 0.045), smoothstep(0.6, 1.0, t) * smoothstep(0.55, 0.95, fract(ir * 5.1)) * 0.8);
  }
  // Living leaves in dry and green patches some 20 m across.
  if (part == 0 || part == 3 || part == 6 || part == 8) {
    float patchV = vGrassFade.y;
    c = mix(c, PART_A[1] * 0.85, smoothstep(0.55, 0.85, patchV) * 0.3);
    c *= mix(vec3(1.0), vec3(0.88, 1.06, 0.82), smoothstep(0.45, 0.15, patchV) * 0.6);
  }
  // Far off, the blades and the ground between them average out: over a
  // wide band every contrast (dark roots, canopy shade, light through the
  // leaves, tint) eases into the terrain's painted grass, which they meet
  // where they thin out.
  gGrassBlend = smoothstep(30.0, 220.0, length(cameraPosition - vGrassWPos));
  // Dense bases: thatch and shade inside the clump.
  // (Low layers sit in their own thatch; keep their bases closer to the ground tone.)
  c *= mix(mix(part == 0 ? 0.35 : part == 8 ? 0.5 : 0.3, 1.0, gGrassBlend), 1.0, smoothstep(0.0, 0.7, t));
  // Toward the fade distance the plants take on the terrain's own colour.
  c = mix(terrainC, c, smoothstep(0.0, 0.6, vGrassFade.x));
  // Stems, seed heads and awns are a few millimetres wide: once a pixel
  // covers several centimetres they alias into bright specks, so they fold
  // into the terrain's colour (which already carries the dry patches) and
  // lose their sheen, leaving the hillside a soft texture.
  float foot = length(fwidth(vGrassWPos));
  bool thinPart = part == 1 || part == 2 || part == 5 || part == 7;
  gGrassFar = thinPart ? smoothstep(0.012, 0.05, foot) : smoothstep(0.03, 0.12, foot);
  // Leafy clumps keep a hint of their darker mass, until they blend in.
  c = mix(c, thinPart ? terrainC : terrainC * mix(0.85, 1.0, gGrassBlend), gGrassFar * (thinPart ? 1.0 : 0.85));
  c = mix(c, terrainC, gGrassBlend);
  diffuseColor.rgb = c;
  gGrassAlb = c;
  // The sun reaches the lower blades through the canopy above them (near
  // by; far off the terrain's canopy lighting carries it), and the shadows
  // of the tussocks and stalks around.
  float canopyShade = mix(part == 0 ? 0.5 : 0.65, 1.0, smoothstep(0.0, 0.75, t));
  gGrassSun = cloudShadow(vGrassWPos) * vGrassCol.a * mix(canopyShade, 1.0, max(gGrassFar, gGrassBlend)) * grassShadowAt(vViewPosition.z, 1.0);
}
`;function du(a){return{...a,...h0,uTime:U.uTime,uGrassEye:c0,uGrassEyeVel:fu}}function p0(a,{density:e,lod:t,widen:o=1.5,shadows:s=null,cast:r=[26,38],bush:i=!1}){let n=new Ye.MeshStandardMaterial({color:16777215,roughness:i?.9:.75,metalness:0,side:i?Ye.FrontSide:Ye.DoubleSide});n.name=a,i&&(n.defines={GRASS_BUSH:""},n.side=Ye.DoubleSide);let l={uGrassDensity:{value:new Ye.Vector4(e.d0,e.floor,e.reach[0],e.reach[1])},uGrassLod:{value:new Ye.Vector4(t?t.band[0]:0,t?t.band[1]:1,t?t.mode==="far"?2:1:0,o)},uGrassCast:{value:new Ye.Vector2(r[0],r[1])}};return n.userData.lod=l.uGrassLod,s&&(n.userData.shadow=s.makeMaterial(du(l),Ig)),n.onBeforeCompile=h=>{Object.assign(h.uniforms,Ra(),du(l),Pa,{uSunColor:U.uSunColor,uScrubPaint:Og}),h.vertexShader=h.vertexShader.replace("#include <common>",`#include <common>
${mu}`).replace("#include <begin_vertex>",`#include <begin_vertex>
${vu}`),h.fragmentShader=h.fragmentShader.replace("#include <common>",`#include <common>
${Ug}`).replace("#include <color_fragment>",`#include <color_fragment>
${i?Vg:$g}`).replace("#include <roughnessmap_fragment>","float roughnessFactor = mix(roughness, 1.0, gGrassFar);").replace("#include <normal_fragment_maps>",i?`#include <normal_fragment_maps>
// Lit with the dome's normal, so the shrub shades as a volume (the leaf
// cards too, whichever way they face), the dome bumped by its leaf clusters.
normal = normalize((viewMatrix * vec4(gBushLeaf, 0.0)).xyz);
if (vCard.z < 0.5 && gl_FrontFacing) {
  vec3 dpx = dFdx(-vViewPosition), dpy = dFdy(-vViewPosition);
  vec3 r1 = cross(dpy, normal), r2 = cross(normal, dpx);
  float det = dot(dpx, r1);
  vec3 grad = sign(det) * (dFdx(gBushH) * r1 + dFdy(gBushH) * r2);
  vec3 nb = abs(det) * normal - grad;
  normal = dot(nb, nb) > 1e-20 ? normalize(nb) : normal;
}
gGrassDirN = normal;
gGrassCanopy = 0.0;`:`#include <normal_fragment_maps>
// Sky light: a normal bent about 60% of the way to the zenith, so thin faces
// do not flip between bright and black and the sward reads soft. Sun: each
// blade is lit as a thin cylinder along its own direction, which is how a
// canopy takes a low sun (see canopy.js and the terrain's matching canopy
// term). Looking steeply down the canopy reads as ground again, as the
// terrain does.
{
  vec3 upV = (viewMatrix * vec4(0.0, 1.0, 0.0, 0.0)).xyz;
  vec3 skyN = normalize(normal + 1.6 * upV);
  vec3 Lv = normalize((viewMatrix * vec4(uSunDir, 0.0)).xyz);
  vec3 Tv = normalize((viewMatrix * vec4(vGrassTan, 0.0)).xyz);
  vec3 cyl = Lv - Tv * dot(Tv, Lv);
  cyl = dot(cyl, cyl) > 1e-6 ? normalize(cyl) : skyN;
  vec3 V = normalize(cameraPosition - vGrassWPos);
  gGrassCanopy = 1.0 - smoothstep(0.25, 0.75, V.y);
  gGrassDirN = normalize(mix(skyN, cyl, gGrassCanopy));
  gGrassSun *= mix(1.0, CANOPY_SUN, gGrassCanopy);
  normal = skyN;
}`).replace("#include <lights_fragment_begin>",Ma("gGrassSun","gGrassDirN")).replace("#include <aomap_fragment>",`#include <aomap_fragment>
reflectedLight.indirectDiffuse *= mix(1.0, CANOPY_SKY, gGrassCanopy)${i?" * gBushAO":""};`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
{
  // Light through the leaves: forward scattering toward the low sun and
  // diffuse transmission from behind.
  vec3 V = normalize(cameraPosition - vGrassWPos);
  float fwd = pow(clamp(dot(-V, uSunDir), 0.0, 1.0), 6.0);
  float trans = (0.3 + 1.5 * fwd) * smoothstep(0.1, 0.8, vGrassBlade.x) * PART_TRANS[int(vGrassBlade.y + 0.5)] * (1.0 - gGrassFar) * (1.0 - gGrassBlend);
  // Low sward: little light gets through a dense mat.
  if (int(vGrassBlade.y + 0.5) == 0 || int(vGrassBlade.y + 0.5) == 8) trans *= 0.4;
#ifdef GRASS_BUSH
  // Shrubs: the low sun through the thin leafy edges, seen against it.
  trans = (0.15 + 2.2 * pow(clamp(dot(-V, uSunDir), 0.0, 1.0), 4.0)) * gBushRim * gBushRim;
#endif
  totalEmissiveRadiance += uSunColor * gGrassAlb * vec3(0.7, 1.0, 0.55) * trans * 0.5 * gGrassSun / PI;
}`),fa(h)},n.customProgramCacheKey=()=>i?"beach-grass-bush-v5":"beach-grass-v12",n}function xu(a){let e=performance.now()/1e3,t=Math.min(.25,e-hu);if(t>1e-4){let o=Gg.subVectors(a,c0.value);o.length()>5?o.set(0,0,0):o.divideScalar(t),fu.value.lerp(o,1-Math.exp(-t/.25)).clampLength(0,8)}hu=e,c0.value.copy(a)}var uu=512,Fr=1024,qg=`
precision highp float;
precision highp int;
precision highp sampler2D;
${Ta}
uniform vec4 uBounds;
uniform vec3 uSun;
varying vec2 vUv;
void main() {
  vec2 xz = mix(uBounds.xy, uBounds.zw, vUv);
  float v = terrainShadow(vec3(xz.x, terrainHeightAt(xz), xz.y), vec3(0.0, 1.0, 0.0), uSun);
  gl_FragColor = vec4(v, v, v, 1.0);
}
`;function wu(){let a=new Ye.WebGLRenderTarget(uu,uu,{type:Ye.UnsignedByteType,format:Ye.RGBAFormat,colorSpace:Ye.NoColorSpace,minFilter:Ye.LinearFilter,magFilter:Ye.LinearFilter,generateMipmaps:!1,depthBuffer:!1}),e=new Ye.ShaderMaterial({name:"grass-sun-bake",uniforms:{uBounds:{value:new Ye.Vector4},uSun:{value:new Ye.Vector3},uHeightMap:U.uHeightMap,uHeightBounds:U.uHeightBounds},vertexShader:`varying vec2 vUv;
void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,fragmentShader:qg,depthTest:!1,depthWrite:!1}),t=new Gt(e),o=new Ye.Vector3(0,-2,0),s=new Ye.Vector2(1e9,1e9);return{update(r,i){let n=U.uSunDir.value,l=Math.max(Math.abs(i.x-s.x),Math.abs(i.z-s.y))>Fr/4;if(!l&&o.y>-1.5&&n.angleTo(o)<.005)return;l&&s.set(Math.round(i.x/64)*64,Math.round(i.z/64)*64),o.copy(n);let h=e.uniforms.uBounds.value.set(s.x-Fr/2,s.y-Fr/2,s.x+Fr/2,s.y+Fr/2);e.uniforms.uSun.value.copy(n);let c=r.getRenderTarget();r.setRenderTarget(a),t.render(r),r.setRenderTarget(c),h0.uGrassSunMap.value=a.texture,h0.uGrassSunBounds.value.copy(h)},invalidate(){o.set(0,-2,0)}}}import*as na from"./vendor/three-0.187.0/three.module.js";var m0=12,jg=.15,v0=[26,38],g0=54,cs=.5,Dt=Math.round(2*g0/cs),bu=12,Kg=3,yu=.017,Eu=a=>a<0?0:a>1?1:a,_u=(a,e,t)=>{let o=Eu((t-a)/(e-a));return o*o*(3-2*o)},Xg=`
attribute vec4 aShell;      // cover, height scale, patch noise, 0
attribute vec3 aShellCol;   // terrain grass colour (linear)
attribute float aLayer;     // 0 (root) .. 1 (tip)
uniform float uTime;
uniform vec3 uGrassEye;
uniform sampler2D uGrassSunMap;
uniform vec4 uGrassSunBounds;
varying vec3 vShellW;
varying vec2 vShellP;       // blade-field lookup, drifted downwind
varying vec4 vShell;        // cover * fade, height (m), layer, sun over the heightfield
varying vec3 vShellCol;
${St}
${f0}
`,Yg=`
{
  float h = aLayer;
  float H = ${jg.toFixed(3)} * aShell.y * aShell.x;
  float dist = length(position - uGrassEye);
  float fade = 1.0 - smoothstep(${v0[0].toFixed(1)}, ${v0[1].toFixed(1)}, dist);
  float gust = grassGust(position.xz, uTime);
  float sway = ((0.1 + 0.45 * gust * gust) * 0.5 + 0.03 * sin(uTime * 6.0 + position.x * 0.9 + position.z * 0.4)) * H * h * h;
  vShellP = position.xz - GRASS_WIND.xz * sway;
  transformed = position + vec3(0.0, 0.012 + H * h * fade, 0.0);
  vShellW = transformed;
  vec2 suv = (position.xz - uGrassSunBounds.xy) / (uGrassSunBounds.zw - uGrassSunBounds.xy);
  float sunV = all(greaterThan(suv, vec2(0.0))) && all(lessThan(suv, vec2(1.0))) ? textureLod(uGrassSunMap, suv, 0.0).r : 1.0;
  vShell = vec4(aShell.x * fade, H, h, sunV);
  vShellCol = aShellCol;
}
`,Qg=`
uniform vec3 uSunColor;
varying vec3 vShellW;
varying vec2 vShellP;
varying vec4 vShell;
varying vec3 vShellCol;
${St}
${Aa}
${Io}
${Ws}
float gShellSun;
vec3 gShellDirN;
float gShellCanopy;
vec3 gShellAlb;
`,Zg=`
{
  float cover = vShell.x, h = vShell.z;
  if (cover <= 0.003) discard;
  // The blade field: one blade per cell, of random length (clumped by a
  // low noise), tapering to its tip.
  vec2 cp = mat2(0.866, 0.5, -0.5, 0.866) * vShellP / ${yu.toFixed(4)};
  vec2 ci = floor(cp), f = cp - ci;
  ivec2 ii = ivec2(ci);
  float rb = hash2i(ii);
  vec2 ctr = vec2(0.22 + 0.56 * hash3i(ivec3(ii, 7)), 0.22 + 0.56 * hash3i(ivec3(ii, 11)));
  float clump = vnoise2(vShellP * 3.1) * 0.6 + vnoise2(vShellP * 0.8 + 3.0) * 0.4;
  float len = (0.35 + 0.65 * rb) * mix(0.55, 1.15, clump);
  float rad = 0.55 * max(0.0, 1.0 - h / len);
  float foot = length(fwidth(vShellP)) / ${yu.toFixed(4)};
  float r = length(f - ctr);
  float aa = 0.5 * foot + 0.03;
  float mask = 1.0 - smoothstep(rad - aa, rad + aa, r);
  // Where blades are finer than a pixel, their mean coverage at this height.
  float mean = 0.85 * pow(max(0.0, 1.0 - h / mix(0.55, 1.15, clump)), 2.0);
  float a = mix(mask, mean, smoothstep(0.35, 1.2, foot));
  // The thatch at the root closes the ground.
  if (h < 0.01) a = 0.9;
  a *= cover;
  if (a < 0.01) discard;
  // Dark root to a yellow-green tip, a little per blade, dry and green patches.
  vec3 c = vShellCol * vec3(0.95, 1.03, 0.95) * (0.85 + 0.25 * fract(rb * 7.31));
  c = mix(c, c * vec3(1.5, 1.42, 0.62), smoothstep(0.3, 1.0, h) * 0.7);
  c *= mix(0.6, 1.0, smoothstep(0.0, 0.75, h));
  diffuseColor = vec4(c, a);
  gShellAlb = c;
  // The sun through the canopy above, clouds, the hills, and the projected
  // shadows of the tussocks and shrubs around.
  gShellSun = cloudShadow(vShellW) * vShell.w * mix(0.6, 1.0, h) * grassShadowAt(vViewPosition.z, 1.0);
}
`;function Su({groundAt:a}){let e=(Dt+1)*(Dt+1),t=new Uint32Array(Dt*Dt*6);for(let d=0,f=0;d<Dt;d++)for(let p=0;p<Dt;p++){let m=d*(Dt+1)+p,v=m+1,x=m+Dt+1,g=x+1;t[f++]=m,t[f++]=x,t[f++]=v,t[f++]=v,t[f++]=x,t[f++]=g}let o=new na.BufferAttribute(t,1),s=new na.InstancedBufferAttribute(Float32Array.from({length:m0},(d,f)=>f/(m0-1)),1),r=new na.MeshStandardMaterial({color:16777215,roughness:.85,metalness:0,transparent:!0,depthWrite:!0});r.name="grass-shell",r.onBeforeCompile=d=>{Object.assign(d.uniforms,Ra(),u0,Pa,{uTime:U.uTime,uGrassEye:d0,uSunColor:U.uSunColor}),d.vertexShader=d.vertexShader.replace("#include <common>",`#include <common>
${Xg}`).replace("#include <begin_vertex>",`#include <begin_vertex>
${Yg}`),d.fragmentShader=d.fragmentShader.replace("#include <common>",`#include <common>
${Qg}`).replace("#include <color_fragment>",`#include <color_fragment>
${Zg}`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
// As the terrain's canopy: a sky normal bent up, and toward a low sun each
// blade takes the beam side-on.
{
  vec3 upV = (viewMatrix * vec4(0.0, 1.0, 0.0, 0.0)).xyz;
  vec3 skyN = normalize(normal + 1.6 * upV);
  vec3 bladeN = normalize((viewMatrix * vec4(normalize(vec3(uSunDir.x, 0.0, uSunDir.z) + vec3(0.0, 1e-4, 0.0)), 0.0)).xyz);
  vec3 V = normalize(cameraPosition - vShellW);
  gShellCanopy = 1.0 - smoothstep(0.25, 0.75, V.y);
  gShellDirN = normalize(mix(skyN, bladeN, gShellCanopy));
  gShellSun *= mix(1.0, CANOPY_SUN, gShellCanopy);
  normal = skyN;
}`).replace("#include <lights_fragment_begin>",Ma("gShellSun","gShellDirN")).replace("#include <aomap_fragment>",`#include <aomap_fragment>
reflectedLight.indirectDiffuse *= mix(1.0, CANOPY_SKY, gShellCanopy) * mix(0.6, 1.0, vShell.z);`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
{
  // A little light through the blades toward the low sun.
  vec3 V = normalize(cameraPosition - vShellW);
  float fwd = pow(clamp(dot(-V, uSunDir), 0.0, 1.0), 6.0);
  totalEmissiveRadiance += uSunColor * gShellAlb * vec3(0.7, 1.0, 0.55) * (0.15 + 0.6 * fwd) * vShell.z * 0.2 * gShellSun / PI;
}`),fa(d)},r.customProgramCacheKey=()=>"beach-grass-shell-v1";let i=new na.Mesh(new na.InstancedBufferGeometry,r);i.name="grass-shell",i.frustumCulled=!1,i.receiveShadow=!0,i.visible=!1,i.renderOrder=1;let n=null,l=null,h={};function c(d,f){n={cx:d,cz:f,row:0,pos:new Float32Array(e*3),nrm:new Float32Array(e*3),shell:new Float32Array(e*4),col:new Float32Array(e*3)}}function u(d){let f=n,p=f.cx-g0,m=f.cz-g0;for(;f.row<=Dt;f.row++){if(performance.now()>d)return!1;let w=m+f.row*cs;for(let E=0;E<=Dt;E++){let b=p+E*cs,y=f.row*(Dt+1)+E;f.pos[y*3]=b,f.pos[y*3+1]=xe(b,w),f.pos[y*3+2]=w,a(b,w,h);let S=_u(5.6,6.6,Math.abs(h.road))*_u(.4,1.2,h.nCrest),R=Eu(S*h.cover*Math.min(1,h.weight/.6)*(1-.5*h.scrub));f.shell[y*4]=R,f.shell[y*4+1]=(1-.45*h.exposure)*(.85+.35*h.moisture),f.col[y*3]=h.r,f.col[y*3+1]=h.g,f.col[y*3+2]=h.b}}let v=f.pos;for(let w=0;w<=Dt;w++)for(let E=0;E<=Dt;E++){let b=w*(Dt+1)+E,y=w*(Dt+1)+Math.max(0,E-1),S=w*(Dt+1)+Math.min(Dt,E+1),R=Math.max(0,w-1)*(Dt+1)+E,A=Math.min(Dt,w+1)*(Dt+1)+E,C=(v[S*3+1]-v[y*3+1])/(v[S*3]-v[y*3]),H=(v[A*3+1]-v[R*3+1])/(v[A*3+2]-v[R*3+2]),D=1/Math.hypot(C,1,H);f.nrm[b*3]=-C*D,f.nrm[b*3+1]=D,f.nrm[b*3+2]=-H*D}let x=new na.InstancedBufferGeometry;x.setIndex(o),x.setAttribute("position",new na.BufferAttribute(f.pos,3)),x.setAttribute("normal",new na.BufferAttribute(f.nrm,3)),x.setAttribute("aShell",new na.BufferAttribute(f.shell,4)),x.setAttribute("aShellCol",new na.BufferAttribute(f.col,3)),x.setAttribute("aLayer",s),x.instanceCount=m0;let g=i.geometry;return i.geometry=x,g.deleteAttribute("aLayer"),g.setIndex(null),g.dispose(),i.visible=!0,l=[f.cx,f.cz],n=null,!0}return{mesh:i,update(d,f=Kg){let p=d.position;if(p.y-xe(p.x,p.z)>v0[1]){i.visible=!1;return}i.visible=!!l,(!l||Math.max(Math.abs(p.x-l[0]),Math.abs(p.z-l[1]))>bu)&&(!n||Math.max(Math.abs(p.x-n.cx),Math.abs(p.z-n.cz))>bu)&&c(Math.round(p.x/cs)*cs,Math.round(p.z/cs)*cs),n&&u(l?performance.now()+f:1/0)},pending:()=>n?1:0}}var Jg=Math.PI*2,Tu=a=>a<0?0:a>1?1:a,Hr=["SCRUB_OLIVE","SCRUB_BROWN","SCRUB_GOLD","SCRUB_GREY","SCRUB_DARK"].map(Ns),ex={sod:{tile:32,rho0:2.5,d0:18,floor:.3,reach:[35,50],widen:1.5,geos:["fescue"],pick:(a,e)=>e()>.35+.65*a.exposure?null:{geo:"fescue",sx:1.1+.5*e(),sy:(1-.45*a.exposure)*(.7+.4*e())}},ice:{tile:32,rho0:18,d0:15,floor:.3,reach:[22,32],widen:1.4,geos:["ice"],cover:"ice",pick:(a,e)=>({geo:"ice",sx:.9+.5*e(),sy:(1-.3*a.exposure)*(.8+.4*e())})},tuft:{tile:128,rho0:.6,d0:60,floor:.25,reach:[420,520],fadeIn:[26,44],widen:2,geos:["tuft"],inView:!0,pick:(a,e)=>({geo:"tuft",sx:1+.4*e(),sy:1.1*(1-.4*a.exposure)*(.8+.5*a.moisture)})},straw:{tile:64,rho0:3,d0:40,floor:.2,reach:[200,260],widen:3,casts:!0,lod:{geos:["strawNear","strawFar"],band:[35,60]},pick:(a,e)=>{let t=ia(.2,.5,a.dryness+.45*(a.straw-.5));return e()>t*(1-.6*a.moisture)?null:{geo:"straw",sx:1,sy:(1-.5*a.exposure)*(1+.25*a.moisture)*(.8+.4*e())}}},reed:{tile:64,rho0:1.2,d0:120,floor:.35,reach:[270,340],widen:1.5,casts:!0,lod:{geos:["reedNear","reedFar"],band:[25,45]},pick:(a,e)=>{if(e()>Tu(-.08+1.15*a.moisture)*(1-.35*a.exposure))return null;let t=1.3*(.75+.5*e())*(1-.35*a.exposure)*(1+.25*a.moisture);return{geo:"reed",sx:t*(.9+.3*e()),sy:t}}},native:{tile:64,rho0:1.8,d0:45,floor:.3,reach:[140,180],widen:1.5,casts:!0,geos:["needle","fescue"],pick:(a,e)=>{let t=.15+.85*a.exposure,o=.35*Tu(1-1.5*a.moisture)*(1-a.exposure),s=e()*1.2;return s<t?{geo:"fescue",sx:1.2*(.9+.4*e()),sy:1.2*(1-.4*a.exposure)*(.8+.4*e())}:s<t+o?{geo:"needle",sx:1.6*(.9+.3*e()),sy:1.5*(.8+.4*e())}:null}},scrub:{tile:64,rho0:.55,d0:160,floor:.38,reach:[380,470],widen:1.35,inView:!0,casts:!0,cast:[32,46],bush:!0,lod:{geos:["scrubNear","scrubFar"],band:[16,32]},gate:a=>a.cover*a.scrub*ia(6,10,a.road),pick:(a,e)=>{let t=e()<.04+.3*a.moisture,o=e(),s=t?Hr[4].clone():Hr[0].clone().lerp(Hr[1],o).lerp(Hr[2],Math.max(0,a.dryness-.3)*e()).lerp(Hr[3],.35*e());s.multiplyScalar(.85+.3*e());let r=t?1+.6*e():.55+1*e()**1.5;return{geo:"scrub",sx:r,sy:(t?1.1:.62+.15/r)*r*(.8+.4*e())*(1-.3*a.exposure),col:[s.r,s.g,s.b]}}},pampas:{tile:64,rho0:.06,d0:200,floor:.5,reach:[260,320],widen:1,casts:!0,geos:["pampas"],gate:a=>a.cover,pick:(a,e,t,o)=>{let s=Math.abs(a.road);return s<6.3||s>10||Pe(t/45,o/45+7)<.55?null:{geo:"pampas",sx:.9+.3*e(),sy:.9+.25*e()}}}},tx=[.2,.35,.55,.8,1],ax=16,ox=4,sx=(a,e)=>{let t=e/a.d0;return Math.max(a.floor,1/(1+t*t))*(1-ia(a.reach[0],a.reach[1],e))};function Ru({quality:a="high",seed:e=9}={}){let t=performance.now(),o=a==="low",s=Object.entries(ex).map(([k,T],F)=>({id:k,k:F,...T,rho0:T.rho0*(o?.45:1),reach:o?T.reach.map(B=>B*.75):T.reach})),r=cu(e,a),i=["position","normal","aBlade","aRoot","aSide","aCard"],n=Yd(),l={};for(let k of s){let T={density:{d0:k.d0,floor:k.floor,reach:k.reach},widen:k.widen,shadows:k.casts?n:null,cast:k.cast,bush:!!k.bush};k.lod&&k.lod.geos.forEach((F,B)=>{l[`${k.id}:${F}`]=p0(`grass-${F}`,{...T,lod:{band:k.lod.band,mode:B?"far":"near"}})});for(let F of k.geos||[])l[`${k.id}:${F}`]=p0(`grass-${F}`,{...T,lod:k.fadeIn?{band:k.fadeIn,mode:"far"}:null})}let h=(k,T)=>l[`${k.id}:${T}`],c=new ht.Group;c.name="grass";let u=wu(),d=new Map,f=(k,T,F)=>{let B=`${k}:${T},${F}`,N=d.get(B);return N||d.set(B,N={grid:new rn(T*k,F*k,k,ax),users:0,size:k,tx:T,tz:F}),N},p=Su({groundAt:(k,T,F)=>f(32,Math.floor(k/32),Math.floor(T/32)).grid.sample(k,T,F)});c.add(p.mesh);let m=s.map(()=>new Map),v={tiles:0,meshes:0,buildMs:0,built:0},x=[],g=null,w=new ht.Vector3(1e9,0,0),E=new ht.Vector3,b=new ht.Vector3,y=new ht.Frustum,S=new ht.Matrix4,R=new ht.Sphere,A=!0;function C(k){for(let T of k.meshes){c.remove(T);for(let F of i)T.geometry.getAttribute(F)&&T.geometry.deleteAttribute(F);T.geometry.setIndex(null),T.geometry.dispose()}v.meshes-=k.meshes.length,k.meshes=[]}function H(k,T,F){C(F);let B=F.hasGrid&&d.get(`${k.tile}:${T}`);B&&--B.users<=0&&d.delete(`${k.tile}:${T}`),m[k.k].delete(T),v.tiles--}function D(k,T,F){let B=k.tile,N=k.rho0*B*B;return{sp:k,tile:T,level:F,size:B,nMax:N,n:Math.ceil(N*F),i:0,r:He(Yt(T.tx,T.tz,k.k*7919+e)*4294967296),grid:null,out:{},s:{}}}function G(k,T){let{sp:F,tile:B,size:N,r:te,out:J,s:ae}=k;if(!k.grid){let we=f(N,B.tx,B.tz);if(B.hasGrid||(we.users++,B.hasGrid=!0),k.grid=we.grid,performance.now()>T)return!1}let me=B.tx*N,ie=B.tz*N,ve=F.cover==="ice";for(;k.i<k.n;k.i++){if((k.i&127)===0&&performance.now()>T)return!1;let we=me+te()*N,de=ie+te()*N,X=(k.i+.5)/k.nMax,se=te()*Jg,be=te(),Ke=te();if(k.grid.sample(we,de,ae),Math.abs(ae.road)<6||ae.nCrest<(ve?.3:.4)||Ke>(ve?ae.ice:F.gate?F.gate(ae):ae.cover*ae.weight))continue;let Re=F.pick(ae,te,we,de);if(!Re)continue;let fe=J[Re.geo]||=[],[Ee,vt,yt]=Re.col||[ae.r,ae.g,ae.b];fe.push(we,xe(we,de)-.02,de,se,Re.sx,Re.sy,ae.hx,ae.hz,ae.exposure,be,Ee,vt,yt,X)}return q(k),!0}let K=new ht.Matrix4,Z=new ht.Quaternion,ee=new ht.Vector3,V=new ht.Vector3,W=new ht.Vector3(0,1,0),Y=14;function q(k){let{sp:T,tile:F,out:B}=k;C(F),F.level=k.level;let N=0;for(let[te,J]of Object.entries(B)){let ae=J.length/Y;N+=ae;let me=new Float32Array(ae*16),ie=new Float32Array(ae*4),ve=new Float32Array(ae*4),we=1/0,de=-1/0;for(let Re=0;Re<ae;Re++){let fe=Re*Y;Z.setFromAxisAngle(W,J[fe+3]),ee.set(J[fe+4],J[fe+5],J[fe+4]),V.set(J[fe],J[fe+1],J[fe+2]),K.compose(V,Z,ee).toArray(me,Re*16),ie.set([J[fe+6],J[fe+7],J[fe+8],J[fe+9]],Re*4),ve.set([J[fe+10],J[fe+11],J[fe+12],J[fe+13]],Re*4),we=Math.min(we,J[fe+1]),de=Math.max(de,J[fe+1])}let X=new ht.InstancedBufferAttribute(me,16),se=new ht.InstancedBufferAttribute(ie,4),be=new ht.InstancedBufferAttribute(ve,4),Ke=T.lod&&te===T.id?T.lod.geos:[te];for(let Re of Ke){let fe=r[Re],Ee=new ht.BufferGeometry;for(let la of i)fe.getAttribute(la)&&Ee.setAttribute(la,fe.getAttribute(la));Ee.setIndex(fe.index),Ee.setAttribute("aInst",se),Ee.setAttribute("aInstCol",be);let vt=new ht.InstancedMesh(Ee,h(T,Re),ae);vt.instanceMatrix=X;let yt=T.tile/2;vt.boundingSphere=new ht.Sphere(new ht.Vector3(F.tx*T.tile+yt,(we+de)/2,F.tz*T.tile+yt),yt*Math.SQRT2+(de-we)/2+2.5),vt.receiveShadow=!0,vt.name=`grass-${Re}`,vt.userData.lod=T.lod?T.lod.geos.indexOf(Re):-1,vt.userData.casts=!!T.casts,vt.userData.tile=F,vt.userData.sp=T,c.add(vt),F.meshes.push(vt)}}v.meshes+=F.meshes.length,v.built++,F.count=N,ue(T,F)}function ue(k,T){if(!k.lod)return;let[F,B]=L(k,T);for(let N of T.meshes)N.visible=N.userData.lod===0?F<k.lod.band[1]+2:B>k.lod.band[0]-2}let I=0;function L(k,T){let F=T.tx*k.tile,B=T.tz*k.tile,N=F+k.tile,te=B+k.tile,J=Math.max(F-w.x,0,w.x-N),ae=Math.max(B-w.z,0,w.z-te),me=Math.max(Math.abs(w.x-F),Math.abs(w.x-N)),ie=Math.max(Math.abs(w.z-B),Math.abs(w.z-te));return[Math.hypot(J,ae,I),Math.hypot(me,ie,I)]}function _(k){w.copy(k.position),I=Math.max(0,w.y-xe(w.x,w.z)-3),k.getWorldDirection(E),S.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),y.setFromProjectionMatrix(S),x=[];for(let T of s){let F=T.tile,B=T.reach[1],N=Math.floor((w.x-B)/F),te=Math.floor((w.x+B)/F),J=Math.floor((w.z-B)/F),ae=Math.floor((w.z+B)/F),me=m[T.k],ie=new Set;for(let ve=J;ve<=ae;ve++)for(let we=N;we<=te;we++){let de=`${we},${ve}`,X=me.get(de)||{tx:we,tz:ve,level:0,meshes:[]},[se]=L(T,X);if(se>B)continue;R.center.set(we*F+F/2,xe(we*F+F/2,ve*F+F/2),ve*F+F/2),R.radius=F*.75+40;let be=y.intersectsSphere(R);if(T.inView&&!be&&se>F&&!me.has(de))continue;ie.add(de);let Ke=sx(T,Math.max(0,se-8)),Re=tx.find(fe=>fe>=Ke-1e-6)??1;me.has(de)||(me.set(de,X),v.tiles++),ue(T,X),X.level<Re&&x.push({sp:T,tile:X,level:Re,prio:se+(be?0:1e3)})}for(let[ve,we]of me)ie.has(ve)||L(T,we)[0]>B+F*.5&&H(T,ve,we)}for(let[T,F]of d){if(F.users>0)continue;let B=(F.tx+.5)*F.size,N=(F.tz+.5)*F.size;Math.hypot(B-w.x,N-w.z)>150&&d.delete(T)}x.sort((T,F)=>T.prio-F.prio),g&&!m[g.sp.k].has(`${g.tile.tx},${g.tile.tz}`)&&(g=null),g&&(x=x.filter(T=>T.tile!==g.tile))}function M(k,T){xu(T.position),u.update(k,T.position),(A||T.position.distanceTo(w)>2||T.getWorldDirection(b).dot(E)<.995)&&_(T);let F=performance.now();for(;g||x.length;){if(!g){let N=x.shift();if(N.tile.level>=N.level)continue;g=D(N.sp,N.tile,N.level),g.inView=N.prio<1e3}let B=A&&g.inView?1/0:F+ox;if(!G(g,B))break;g=null}p.update(T),v.buildMs+=performance.now()-F,A=!1}let z=[];function P(k,T){if(z.length=0,c.userData.castShadows!==!1)for(let F of c.children)!F.visible||!F.userData.casts||!F.count||L(F.userData.sp,F.userData.tile)[0]<(F.userData.sp.cast||n.range)[1]&&z.push(F);n.render(k,T,z)}return c.userData.update=M,c.userData.renderShadows=P,c.userData.addContact=(k,T)=>n.addContact(k,T),c.userData.shadowsOff=()=>n.enable(!1),c.userData.shadowTarget=n.target,c.userData.pending=()=>x.length+(g?1:0)+p.pending(),c.userData.invalidate=()=>u.invalidate(),c.userData.stats=v,c.userData.counts=()=>{let k={};for(let T of c.children)T.visible&&T.isInstancedMesh&&(k[T.name]=(k[T.name]||0)+T.count);return k},v.setupMs=performance.now()-t,c}var x0=[-3500,-7e3,6e3,13e3],Au={high:{nTheta:2048,nR:511,s0:.4,mapW:2048,mapH:4096},low:{nTheta:1024,nR:255,s0:.6,mapW:1024,mapH:2048}};function rx(a){let e=Math.min(1,Math.max(0,(a-218)/16)),t=Math.min(1,Math.max(0,(a-322)/16)),o=r=>r*r*(3-2*r);return 1-.72*(o(e)*(1-o(t)))}function Mu({quality:a="high"}={}){let e=Au[a]||Au.high,t=performance.now(),o=Sh({cx:Ve.x,cz:Ve.z,bounds:x0,nTheta:e.nTheta,nR:e.nR,s0:e.s0,density:rx}),{nTheta:s,nR:r}=o,i=r+1,n=s*i,l=new Float32Array(n*3),h=new Float32Array(n),c=new Float32Array(n*4),u=new Float32Array(n*4),d={};for(let I=0;I<s;I++){let L=o.cos[I],_=o.sin[I];for(let M=0;M<=r;M++){let z=o.radius(I,M),P=o.cx+L*z,k=o.cz+_*z;Et(P,k,d);let T=I*i+M;l[T*3]=P,l[T*3+1]=d.y,l[T*3+2]=k,h[T]=d.y,c[T*4]=d.n-d.toeN,c[T*4+1]=d.n-d.crestN,c[T*4+2]=d.roadDist,c[T*4+3]=d.n,u[T*4]=d.headland,u[T*4+1]=d.rock,u[T*4+2]=d.canyon,u[T*4+3]=d.bluffH}}let f=performance.now(),p=new Float32Array(n*3);for(let I=0;I<s;I++){let L=(I+1)%s*i,_=(I-1+s)%s*i,M=I*i;for(let z=1;z<=r;z++){let P=M+z,k=M+Math.min(r,z+1),T=M+z-1,F=l[k*3]-l[T*3],B=l[k*3+1]-l[T*3+1],N=l[k*3+2]-l[T*3+2],te=L+z,J=_+z,ae=l[te*3]-l[J*3],me=l[te*3+1]-l[J*3+1],ie=l[te*3+2]-l[J*3+2],ve=me*N-ie*B,we=ie*F-ae*N,de=ae*B-me*F;we<0&&(ve=-ve,we=-we,de=-de);let X=Math.hypot(ve,we,de)||1;p[P*3]=ve/X,p[P*3+1]=we/X,p[P*3+2]=de/X}}{let L=o.cx,_=o.cz,M=(xe(L+.25,_)-xe(L-.25,_))/(2*.25),z=(xe(L,_+.25)-xe(L,_-.25))/(2*.25),P=Math.hypot(M,1,z);for(let k=0;k<s;k++){let T=k*i;p[T*3]=-M/P,p[T*3+1]=1/P,p[T*3+2]=-z/P}}let m=new Uint32Array(s*r*6),v=0;for(let I=0;I<s;I++){let L=I*i,_=(I+1)%s*i;for(let M=0;M<r;M++){let z=L+M,P=L+M+1,k=_+M,T=_+M+1;m[v++]=z,m[v++]=k,m[v++]=P,m[v++]=P,m[v++]=k,m[v++]=T}}let x=new wt.BufferGeometry;x.setAttribute("position",new wt.BufferAttribute(l,3)),x.setAttribute("normal",new wt.BufferAttribute(p,3)),x.setAttribute("aGeo0",new wt.BufferAttribute(c,4)),x.setAttribute("aGeo1",new wt.BufferAttribute(u,4)),x.setIndex(new wt.BufferAttribute(m,1)),x.computeBoundingSphere();let g=performance.now();Eh(x);let w=performance.now(),[E,b,y,S]=x0,R=e.mapW,A=e.mapH,C=new Uint16Array(R*A);Th(o,h,x0,R,A,(I,L)=>{C[I]=nx(L)});let H=new wt.DataTexture(C,R,A,wt.RedFormat,wt.HalfFloatType);H.minFilter=wt.LinearFilter,H.magFilter=wt.LinearFilter,H.wrapS=H.wrapT=wt.ClampToEdgeWrapping,H.generateMipmaps=!1,H.colorSpace=wt.NoColorSpace,H.needsUpdate=!0;let D=new wt.Vector4(E,b,y,S);U.uHeightMap.value=H,U.uHeightBounds.value.copy(D);let G=performance.now(),K=new wt.Mesh(x,eu());K.name="terrain",K.receiveShadow=!0,K.castShadow=!1,K.frustumCulled=!1,K.onBeforeRender=(I,L)=>{Li(I,L),an(I)};let Z=performance.now(),ee=ou(),V=su(),W=performance.now(),Y=Ru({quality:a}),q=performance.now();K.add(ee,V,Y),ee.traverse(I=>{I.isMesh&&Y.userData.addContact(I,{range:null,maxAlong:320})}),V.traverse(I=>{I.isMesh&&I.castShadow&&Y.userData.addContact(I)});let ue={vertices:n,triangles:m.length/3,sampleMs:f-t,meshMs:g-f,shoreMs:w-g,heightMapMs:G-w,propsMs:W-Z,grassMs:q-W,totalMs:G-t+(q-Z),trees:ee.userData.counts,grass:Y.userData.stats};return{mesh:K,heightMap:H,bounds:D,grid:o,stats:ue,grass:Y}}var Cu=new Float32Array(1),ix=new Uint32Array(Cu.buffer);function nx(a){Cu[0]=a;let e=ix[0],t=e>>>16&32768,o=(e>>>23&255)-112;return o<=0?t:o>30?t|31744:t|(o<<10)+((e&8388607)+4096>>>13)}import*as Ne from"./vendor/three-0.187.0/three.module.js";import*as dt from"./vendor/three-0.187.0/three.module.js";var hs=Math.PI*2,jt=a=>new dt.Color(a),lx={fresh:{stipe:jt("#3E3018"),stipeTop:jt("#56421E"),bulb:jt("#634C24"),blade:[jt("#5A4620"),jt("#6A5224"),jt("#4E3E1C")],boa:jt("#33281A"),eel:jt("#4E5228")},dry:{stipe:jt("#33281A"),stipeTop:jt("#3E3020"),bulb:jt("#4A3A22"),blade:[jt("#2E2416"),jt("#3A2C18"),jt("#2A2014")],boa:jt("#241C12"),eel:jt("#4A4630")}},ku=jt("#B8A27A"),b0=class{constructor(){this.pos=[],this.col=[],this.thin=[],this.idx=[]}v(e,t,o,s,r){return this.pos.push(e,t,o),this.col.push(s.r,s.g,s.b),this.thin.push(r),this.pos.length/3-1}geometry(){let e=new dt.BufferGeometry;return e.setAttribute("position",new dt.Float32BufferAttribute(this.pos,3)),e.setAttribute("color",new dt.Float32BufferAttribute(this.col,3)),e.setAttribute("aThin",new dt.Float32BufferAttribute(this.thin,1)),e.setIndex(this.idx),e.computeVertexNormals(),e.computeBoundingSphere(),e}};function ln(a,e,t,o,s,r,i){let n=[],l=s/r;for(let h=0;h<=r;h++)n.push([e,t,o]),o+=(a()-.5)*.6+i,e+=Math.cos(o)*l,t+=Math.sin(o)*l;return n}function cx(a,e,t,o,s,r){let i=t.length-1,n=8,l=a.pos.length/3;for(let c=0;c<=i;c++){let u=c/i,d=.008+.012*Math.pow(u,1.3),[f,p,m]=t[c],v=-Math.sin(m),x=Math.cos(m),g=o.stipe.clone().lerp(o.stipeTop,u),w=d*.85+.001+r(f,p)*.6;for(let E=0;E<=n;E++){let b=E/n*hs,y=Math.cos(b)*d,S=Math.sin(b)*d*.85,R=S<-d*.3&&e()<s?g.clone().lerp(ku,.6):g;a.v(f+v*y,w+S,p+x*y,R,0)}}let h=n+1;for(let c=0;c<i;c++)for(let u=0;u<n;u++){let d=l+c*h+u,f=d+1,p=d+h,m=p+1;a.idx.push(d,f,p,f,m,p)}}function hx(a,e,t,o,s,r,i){let n=new dt.SphereGeometry(r,12,8);n.scale(1.5,.85,1),n.rotateY(-s),n.translate(e,t+r*.6,o);let l=n.attributes.position,h=a.pos.length/3;for(let c=0;c<l.count;c++)a.v(l.getX(c),l.getY(c),l.getZ(c),i.bulb,.3);for(let c=0;c<n.index.count;c++)a.idx.push(h+n.index.getX(c))}function w0(a,e,t,o,s,r,i,n,l,h,c){let u=t.length-1,d=a.pos.length/3,f=e()*hs,p=30+25*e(),m=e()*hs,v=3+4*e();for(let x=0;x<=u;x++){let g=x/u,[w,E,b]=t[x],y=-Math.sin(b),S=Math.cos(b),R=o(g)/2,A=n*Math.max(0,Math.sin(g*v+m))**2,C=n*.6*Math.sin(g*v*.7+m),H=.003+r+i(w,E)+A,D=g*p,G=l*Math.sin(D+f),K=l*Math.sin(D*1.13+f+1.7),Z=e()<c?s.clone().lerp(ku,.5):s;a.v(w-y*R,H+Math.max(0,G)-C*R*4,E-S*R,Z,h),a.v(w,H+l*.15,E,Z,h),a.v(w+y*R,H+Math.max(0,K)+C*R*4,E+S*R,Z,h)}for(let x=0;x<u;x++){let g=d+x*3;a.idx.push(g,g+3,g+1,g+1,g+3,g+4,g+1,g+4,g+2,g+2,g+4,g+5)}}function dx(a,e){let t=He(a*37+11),o=new b0,s=0,r=[],i=(c,u)=>{let d=0;for(let[f,p,m,v]of r)d=Math.max(d,v*Math.exp(-(((c-f)**2+(u-p)**2)/(m*m))));return d},n=1+Math.floor(t()*2.6),l=[];for(let c=0;c<n;c++){let u=(t()-.5)*.8,d=(t()-.5)*.8;r.push([u+(t()-.5)*.3,d+(t()-.5)*.3,.35+.35*t(),.1+.18*t()]),l.push([u,d])}for(let[c,u]of l){let d=2.5+3.5*t(),f=ln(t,c,u,t()*hs,d,40,(t()-.5)*.3).reverse().map(([v,x,g])=>[v,x,g+Math.PI]);cx(o,t,f,e,.35,i);let p=f[f.length-1][2],m=14+Math.floor(t()*12);for(let v=0;v<m;v++){let x=1+2*t(),g=.1+.1*t(),w=p+(t()-.5)*3,E=ln(t,c+Math.cos(w)*.05,u+Math.sin(w)*.05,w,x,22,(t()-.5)*.35);s+=.004,w0(o,t,E,b=>g*(.3+.7*Math.sin(Math.PI*Math.min(1,.15+b*.95))),e.blade[v%3],s,i,.02+.06*t(),.008+.016*t(),1,.25)}hx(o,c,i(c,u)+s,u,p,.04+.025*t(),e)}for(let c=0;c<3;c++){let u=ln(t,t()-.5,t()-.5,t()*hs,1+1.5*t(),18,(t()-.5)*.3);s+=.003,w0(o,t,u,()=>.016,e.boa,s,i,.03,.003,.4,.3)}let h=4+Math.floor(t()*5);for(let c=0;c<h;c++){let u=ln(t,(t()-.5)*1.5,(t()-.5)*1.5,t()*hs,.5+.8*t(),10,(t()-.5)*.4);s+=.002,w0(o,t,u,()=>.006,e.eel,s,i,.01,.002,1,.2)}return o.geometry()}function ux(a){let e=new dt.MeshPhysicalMaterial({color:16777215,vertexColors:!0,side:dt.DoubleSide,metalness:0,roughness:a?.5:.75,clearcoat:a?.6:.15,clearcoatRoughness:a?.16:.4});e.name=a?"kelp-fresh":"kelp-dry";let t=a?1:.25;return e.onBeforeCompile=o=>{Object.assign(o.uniforms,Ra(),{uSunColor:U.uSunColor}),o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
attribute float aThin;
varying float vThin;
varying vec3 vKelpWPos;`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
{
  vec4 wp = vec4(transformed, 1.0);
#ifdef USE_INSTANCING
  wp = instanceMatrix * wp;
#endif
  vKelpWPos = (modelMatrix * wp).xyz;
  vThin = aThin;
}`),o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 uSunColor;
varying float vThin;
varying vec3 vKelpWPos;
${Aa}
float gKelpSun;`).replace("#include <color_fragment>",`#include <color_fragment>
gKelpSun = cloudShadow(vKelpWPos) * terrainShadow(vKelpWPos, vec3(0.0, 1.0, 0.0), uSunDir);`).replace("#include <lights_fragment_begin>",Ma("gKelpSun")).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
{
  // Thin blades glow amber when the low sun shines through them.
  vec3 V = normalize(cameraPosition - vKelpWPos);
  float fwd = pow(clamp(dot(-V, uSunDir), 0.0, 1.0), 4.0);
  totalEmissiveRadiance += uSunColor * diffuseColor.rgb * vec3(1.0, 0.85, 0.45) * vThin * (0.12 + 0.5 * fwd) * ${t.toFixed(2)} * 0.5 * gKelpSun / PI;
}`),fa(o)},e.customProgramCacheKey=()=>`beach-kelp-${a?"f":"d"}-v4`,e}function fx(a){let e=ya(a);return{x:e.x,nx:e.nx,nz:e.nz}}function Lu({seed:a=1}={}){let e=new dt.Group;e.name="kelp-wrack";let t=He(a*211+3),o=[];for(let c=0;c<26;c++){let u=c===0?Ve.z-7:t()<.5?Ve.z+(t()-.5)*420:zt[0]+40+t()*(zt[1]-zt[0]-80);o.push({z:u,count:2+Math.floor(t()*4)})}let s={fresh:[],dry:[]};for(let c of o)for(let u=0;u<c.count;u++){let d=t()<.55,f=c.z+(t()-.5)*5,p=fx(f),m=d?1.45+.3*t():1.75+.35*t(),v=4;for(let x=0;x<80&&!(xe(p.x+p.nx*v,f+p.nz*v)>m);x++)v+=.5;v+=(t()-.5)*1.5,s[d?"fresh":"dry"].push({x:p.x+p.nx*v,z:f+p.nz*v,yaw:t()*hs,sc:.8+.4*t()})}let r=new dt.Matrix4,i=new dt.Quaternion,n=new dt.Vector3,l=new dt.Vector3,h=new dt.Vector3(0,1,0);for(let[c,u]of Object.entries(s)){let d=c==="fresh",f=ux(d),p=[0,1,2,3].map(m=>dx(a*10+m+(d?0:50),lx[c]));p.forEach((m,v)=>{let x=u.filter((w,E)=>E%p.length===v);if(!x.length)return;let g=new dt.InstancedMesh(m,f,x.length);x.forEach((w,E)=>{let b=xe(w.x,w.z),y=xe(w.x+.5,w.z)-xe(w.x-.5,w.z),S=xe(w.x,w.z+.5)-xe(w.x,w.z-.5);i.setFromUnitVectors(h,new dt.Vector3(-y,1,-S).normalize()),i.multiply(new dt.Quaternion().setFromAxisAngle(h,w.yaw)),n.set(w.sc,1,w.sc),l.set(w.x,b,w.z),g.setMatrixAt(E,r.compose(l,i,n))}),g.name=`kelp-${c}`,g.castShadow=!0,g.receiveShadow=!0,g.computeBoundingSphere(),e.add(g)})}return e}var fs=Math.PI*2,Dr=a=>{let e=new Ne.Color(a);return`vec3(${e.r.toFixed(5)}, ${e.g.toFixed(5)}, ${e.b.toFixed(5)})`},us={WOOD:0,END:1,ROOT:2},px={[us.WOOD]:.8,[us.ROOT]:.5},cn=class{constructor(){this.pos=[],this.log=[],this.tex=[],this.idx=[]}get count(){return this.pos.length/3}vert(e,t,o,s,r,i=[0,0,0,0]){return this.pos.push(e.x,e.y,e.z),this.log.push(t,o,s,r),this.tex.push(i[0],i[1],i[2],i[3]),this.count-1}geometry(){let e=new Ne.BufferGeometry;return e.setAttribute("position",new Ne.Float32BufferAttribute(this.pos,3)),e.setAttribute("aLog",new Ne.Float32BufferAttribute(this.log,4)),e.setAttribute("aTex",new Ne.Float32BufferAttribute(this.tex,4)),e.setIndex(this.idx),e.computeVertexNormals(),e.computeBoundingSphere(),e}},ds=new Ne.Vector3,zu=new Ne.Vector3;function Pu(a){let e=Math.abs(a.y)<.9?new Ne.Vector3(0,1,0):new Ne.Vector3(1,0,0),t=new Ne.Vector3().crossVectors(a,e).normalize(),o=new Ne.Vector3().crossVectors(t,a).normalize();return[t,o]}function y0(a,e){let{nu:t,nt:o,length:s,seed:r}=e,i=e.kind??us.WOOD,n=a.count,l=new Ne.Vector3,h=new Ne.Vector3,c=null,u=null,d=[],f=e.unitWrap?1:Math.max(1,Math.round(fs*e.radius(.5,0)/px[i]));for(let v=0;v<=t;v++){let x=v/t;e.centre(x,l),e.tangent(x,h),c?(c.addScaledVector(h,-c.dot(h)).normalize(),u.crossVectors(c,h).normalize()):[c,u]=Pu(h),d.push([c.clone(),u.clone()]);let g=x*s,w=e.plate?-1:e.tipOnly?(s-g)*4:Math.min(g,s-g);for(let E=0;E<=o;E++){let b=E/o*fs,y=e.radius(x,b);ds.copy(l).addScaledVector(c,Math.cos(b)*y).addScaledVector(u,Math.sin(b)*y),a.vert(ds,g,b*e.radius(x,0),r,w,[E/o*f,0,0,i])}}let p=o+1;for(let v=0;v<t;v++)for(let x=0;x<o;x++){let g=n+v*p+x,w=g+1,E=g+p,b=E+1;a.idx.push(g,E,w,w,E,b)}let m=(v,x)=>{e.centre(v,l),e.tangent(v,h);let g=Math.round(v*t),w=n+g*p,[E,b]=d[g],y=e.radius(v,0),S=i===us.ROOT?i:us.END;zu.copy(l).addScaledVector(h,(x?1:-1)*-.25*y);let R=a.vert(zu,v*s,0,r,0,[0,0,0,S]),A=a.count;for(let C=0;C<=o;C++){let H=(w+C)*3;ds.set(a.pos[H],a.pos[H+1],a.pos[H+2]);let D=ds.x-l.x,G=ds.y-l.y,K=ds.z-l.z,Z=(D*E.x+G*E.y+K*E.z)/(2*y),ee=(D*b.x+G*b.y+K*b.z)/(2*y);a.vert(ds,v*s,0,r,0,[0,Z,ee,S])}for(let C=0;C<o;C++)x?a.idx.push(R,A+C+1,A+C):a.idx.push(R,A+C,A+C+1)};e.capStart&&m(0,!1),e.capEnd&&m(1,!0)}function Nu(a,{p0:e,dir:t,L:o,R:s,seed:r,taper:i,bow:n,rootWad:l,unitWrap:h=!1}){let c=He(r*7919+13),[u,d]=Pu(t),f=n*o,p=c()*fs,m=[],v=Math.floor(o/1.8*c());for(let R=0;R<v;R++)m.push([.1+.8*c(),c()*fs,.18+.25*c()]);let x=c()*100,g=l?1.2:.25*c(),w=(R,A)=>{let C=1-(1-i)*Math.pow(R,1.3);C*=1+g*Math.exp(-(R*o)/(1.6*s+.3)),C*=1+.1*Math.cos(2*A+3*Pe(R*o*.3+x,1))+.08*(Pe(R*o*.8+x,A*1.6)-.5)+.06*(Pe(R*o*3+x,A*3)-.5);for(let[H,D,G]of m){let K=(R-H)*o/s,Z=Math.atan2(Math.sin(A-D),Math.cos(A-D));C+=G*Math.exp(-(K*K)*2.5-Z*Z*6)}return R>.97&&(C*=1-.25*Pe(A*3+x,5)),s*C},E=(R,A)=>A.copy(e).addScaledVector(t,R*o).addScaledVector(u,f*Math.sin(Math.PI*R)*Math.cos(p)).addScaledVector(d,f*Math.sin(Math.PI*R)*Math.sin(p)),b=(R,A)=>{let C=new Ne.Vector3,H=new Ne.Vector3;return E(Math.max(0,R-.01),C),E(Math.min(1,R+.01),H),A.subVectors(H,C).normalize()},y=Math.min(48,Math.max(10,Math.round(o/.3))),S=s>.35?18:14;y0(a,{nu:y,nt:S,length:o,seed:r,centre:E,tangent:b,radius:w,capStart:!l,capEnd:!0,unitWrap:h}),l&&mx(a,{p0:e,dir:t,R:s,seed:r,r:c,e1:u,e2:d})}function mx(a,{p0:e,dir:t,R:o,seed:s,r,e1:i,e2:n}){let l=o*(2.6+.8*r())+.3,h=o*2,c=r()*50;y0(a,{nu:6,nt:30,length:h,seed:s+.11,plate:!0,kind:us.ROOT,centre:(p,m)=>m.copy(e).addScaledVector(t,(p-.7)*h),tangent:(p,m)=>m.copy(t),radius:(p,m)=>l*(.6+.5*Pe(m*2.2+c,p*2)+.25*Pe(m*6+c,p*4+2)+.1*Pe(m*15+c,p*6))*(.45+.55*Math.sin(Math.PI*Math.min(1,.25+p*1.1)*.62+.3)),capStart:!0,capEnd:!1});let u=26+Math.floor(r()*12),d=1.3*o+.5,f=(p,m,v,x,g,w,E)=>{let b=r()*fs,y=[];for(let R=0;R<=8;R++){let A=R/8;y.push(p.clone().addScaledVector(m,v*A).addScaledVector(t,-v*g*A*A*.5).addScaledVector(i,.12*v*Math.sin(A*5+b)*A).addScaledVector(n,.12*v*Math.cos(A*4+b)*A))}let S=new Ne.CatmullRomCurve3(y);if(y0(a,{nu:9,nt:E?5:7,length:v,seed:w,centre:(R,A)=>A.copy(S.getPoint(R)),tangent:(R,A)=>A.copy(S.getTangent(R)),radius:R=>x*Math.pow(1-.9*R,1.4)+.01,capStart:!1,capEnd:!0,tipOnly:!0,kind:us.ROOT}),!E){let R=1+Math.floor(r()*3);for(let A=0;A<R;A++){let C=.35+.5*r(),H=S.getPoint(C),D=S.getTangent(C),K=new Ne.Vector3().crossVectors(D,t).normalize().multiplyScalar(r()<.5?1:-1).addScaledVector(D,.8).normalize();f(H,K,v*(.3+.3*r()),x*(.35+.2*r())*(1-.8*C),g*.5,w+.5+A,1)}}};for(let p=0;p<u;p++){let m=p/u*fs+r()*.4,v=new Ne.Vector3().addScaledVector(i,Math.cos(m)).addScaledVector(n,Math.sin(m)).addScaledVector(t,(r()-.6)*.5).normalize(),x=e.clone().addScaledVector(v,l*(.3+.5*r())).addScaledVector(t,-.45*h);f(x,v,d*(.4+.6*r()),o*(.18+.22*r()),.2+.6*r(),s+p*.37,0)}}function Wu(a){let e=ya(a);return{x:e.x,z:a,nx:e.nx,nz:e.nz,tx:-e.nz,tz:e.nx}}function vx(a){let e=Math.exp(-((a/140)**2)),t=Math.exp(-(((a+165)/35)**2)),o=Math.exp(-(((a-520)/70)**2)),s=Math.exp(-(((a+820)/90)**2));return .06+.22*e+.45*t+.12*o+.1*s}function Bu(a,e,t,o){let s=(c,u,d)=>{let f=d[0]-u[0],p=d[1]-u[1],m=Math.max(0,Math.min(1,((c[0]-u[0])*f+(c[1]-u[1])*p)/(f*f+p*p||1)));return Math.hypot(c[0]-u[0]-f*m,c[1]-u[1]-p*m)},r=(c,u,d)=>(u[0]-c[0])*(d[1]-c[1])-(u[1]-c[1])*(d[0]-c[0]),i=r(a,e,t),n=r(a,e,o),l=r(t,o,a),h=r(t,o,e);return i*n<0&&l*h<0?0:Math.min(s(a,t,o),s(e,t,o),s(t,a,e),s(o,a,e))}function gx(a=1){let e=He(a),t=[],o={},s=zt[0]+25;for(;s<zt[1]-15;){s+=-Math.log(1-e())/vx(s);let r=Wu(s);Et(r.x+r.nx*10,s,o);let i=o.toeN;if(i<6)continue;let n=3+12*Math.pow(e(),2),l=Math.min(1.2,Math.max(.3,.22+n*.05+(e()-.3)*.3)),h=l/2,c=n>6&&l>.6&&e()<.3,u=i-1-h-Math.min(i*.45,12)*Math.pow(e(),1.7),d=(e()-.5)*.7;e()<.18&&(d=(e()<.5?1:-1)*(.9+.6*e()));let f=Math.cos(d),p=Math.sin(d),m=r.tx*f+r.nx*p,v=r.tz*f+r.nz*p,x=r.x+r.nx*u,g=s+r.nz*u,w=[x-m*n/2,g-v*n/2],E=[x+m*n/2,g+v*n/2],b=Et(w[0],w[1],{}),y=Et(E[0],E[1],{});if(b.n>b.toeN-.3-h||y.n>y.toeN-.3-h||b.n<8||y.n<8)continue;let S=null,R=!1;for(let A of t){let C=Bu(w,E,A.a,A.b);if(C<h+A.R+.1)if(!S&&C===0&&e()<.65&&!A.support)S=A;else{R=!0;break}}R||t.push({a:w,b:E,L:n,R:h,rootWad:c,support:S,seed:t.length+1,taper:.55+.3*e(),bow:.01+.03*e()})}return t}function Fu(a,e){let{a:t,b:o,L:s,R:r}=e,i=[t,o].map(([f,p])=>xe(f,p)),n=i[0]+r*.55,l=i[1]+r*.55*(1-.3),h=0;for(let f=1;f<8;f++){let p=f/8,m=xe(t[0]+(o[0]-t[0])*p,t[1]+(o[1]-t[1])*p)+r*.5*(1-.3*p);h=Math.max(h,m-(n+(l-n)*p))}if(n+=h,l+=h,e.support){let f=e.support,p=Hu(t,o,f.a,f.b),m=f.y0+(f.y1-f.y0)*Hu(f.a,f.b,t,o)+f.R*.85+r;if(p<.5){let v=(m-l)/Math.max(.15,1-p);n=l+v}else{let v=(m-n)/Math.max(.15,p);l=n+v}}e.y0=n,e.y1=l,e.ground0=i[0],e.ground1=i[1];let c=new Ne.Vector3(t[0],n,t[1]),u=new Ne.Vector3(o[0]-t[0],l-n,o[1]-t[1]),d=u.length();u.divideScalar(d),Nu(a,{p0:c,dir:u,L:d,R:r,seed:e.seed,taper:e.taper,bow:e.bow,rootWad:e.rootWad})}function Hu(a,e,t,o){let s=e[0]-a[0],r=e[1]-a[1],i=o[0]-t[0],n=o[1]-t[1],l=s*n-r*i;return Math.abs(l)<1e-9?.5:Math.max(0,Math.min(1,((t[0]-a[0])*n-(t[1]-a[1])*i)/l))}var xx=`
#define C_SILVER ${Dr("#A8A29A")}
#define C_SILVER_WARM ${Dr("#B4A994")}
#define C_WOOD_DARK ${Dr("#6E665C")}
#define C_WOOD_BROWN ${Dr("#7A6650")}
#define C_SAND_STAIN ${Dr("#A89676")}
varying vec3 vWPos;
varying vec3 vWNrm;
varying vec4 vLog;
varying vec4 vTex;
varying float vGround;
${St}
${Aa}
${ns}
${tn(["txWood","txWoodDamp","txWoodEnd","txRoot"])}
float gWoodSun;
float gWoodAO;
float gWoodRough;
vec2 gWoodUV;
vec3 gWoodN;
// Specular layer from the sets' C and D textures: F0, sparkle (glints),
// clearcoat film, anisotropy along the grain, sheen.
TxSample gWoodTx;
mat3 gWoodTBN = mat3(1.0);
vec2 gWoodDx, gWoodDy;
vec3 gWoodGlint = vec3(0.0);
float gWoodKind;
`;function wx(){return Ma("gWoodSun").replace(/(getDirectionalLightInfo\( directionalLight, directLight \);[\s\S]*?RE_Direct\([^;]*\);)/,`$1
		if (gWoodRough >= 0.0 && gWoodKind < 0.5) gWoodGlint += directLight.color * txGlint(txWoodC, gWoodUV, gWoodDx, gWoodDy, txWoodRes, gWoodTBN, directLight.direction, geometryViewDir, txWoodGlintP, txWoodGlintK.x, txWoodGlintK.y);`)}function Du({instanced:a,grounded:e=!1}){let t=new Ne.MeshPhysicalMaterial({color:16777215,roughness:.85,metalness:0,clearcoat:1,clearcoatRoughness:.2,anisotropy:1,sheen:1,sheenRoughness:.45,sheenColor:new Ne.Color(.8,.8,.76)});return t.name=a?"driftwood-instanced":"driftwood",t.onBeforeCompile=o=>{Object.assign(o.uniforms,Ra(),Ft),o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 aLog;
attribute vec4 aTex;
varying vec3 vWPos;
varying vec3 vWNrm;
varying vec4 vLog;
varying vec4 vTex;
varying float vGround;
#ifdef WOOD_GROUNDED
attribute float aGround;
#endif`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
{
  vec4 wp = vec4(transformed, 1.0);
  vec3 wn = objectNormal;
#ifdef USE_INSTANCING
  wp = instanceMatrix * wp;
  // Inverse transpose of a rotation with per-axis scale.
  mat3 im = mat3(instanceMatrix);
  wn = im * (wn / vec3(dot(im[0], im[0]), dot(im[1], im[1]), dot(im[2], im[2])));
#endif
  vWPos = (modelMatrix * wp).xyz;
  vWNrm = normalize(mat3(modelMatrix) * wn);
  vLog = aLog;
  vTex = aTex;
#ifdef WOOD_GROUNDED
  vGround = aGround;
#else
  vGround = 10.0;
#endif
#ifdef USE_INSTANCING
  // Instances share one unit geometry: scale the grain coordinates to metres
  // and offset them by the instance origin.
  vLog.x *= length(instanceMatrix[0].xyz);
  vLog.y *= length(instanceMatrix[1].xyz);
  vLog.w *= length(instanceMatrix[0].xyz);
  vLog.z += dot(instanceMatrix[3].xyz, vec3(0.37, 0.11, 0.53));
  // Unit geometry wraps one tile around: make it whole tiles at this size.
  vTex.x *= max(1.0, floor(6.2832 * length(instanceMatrix[1].xyz) / 0.8 + 0.5));
#endif
}`),o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
${xx}`).replace("#include <normal_fragment_begin>",`#define vUv gWoodUV
#include <normal_fragment_begin>
#undef vUv`).replace("#include <color_fragment>",`#include <color_fragment>
float woodH;
{
  float along = vLog.x, around = vLog.y, seed = vLog.z, endD = vLog.w;
  vec2 q = vec2(along, around) + seed * 17.0;
  // Weathered grain: streaks along the axis at several scales, and
  // patches where the surface has eroded to a rougher, darker texture.
  float g = vnoise2(q * vec2(0.5, 7.0)) * 0.5 + vnoise2(q * vec2(1.7, 22.0)) * 0.3 + vnoise2(q * vec2(5.0, 60.0)) * 0.2;
  float weather = smoothstep(0.35, 0.75, vnoise2(q * vec2(0.25, 1.2) + 9.0));
  // Checks: deep dark splits along the grain, and finer cracks.
  float ck = abs(vnoise2(q * vec2(0.2, 2.6) + 5.0) - 0.5);
  float check = 1.0 - smoothstep(0.0, 0.03 + 0.02 * weather, ck);
  float fck = abs(vnoise2(q * vec2(0.9, 11.0) + 2.0) - 0.5);
  float fineCheck = (1.0 - smoothstep(0.0, 0.05, fck)) * 0.6;
  float hs = fract(sin(seed * 12.9898) * 43758.5453);
  vec3 c = mix(C_SILVER, C_SILVER_WARM, hs);
  // A few logs are fresher, browner.
  c = mix(c, C_WOOD_BROWN, smoothstep(0.8, 0.95, hs) * 0.85);
  c *= 0.55 + 0.45 * g - 0.12 * weather;
  c = mix(c, C_WOOD_DARK * 0.35, max(check * 0.85, fineCheck * 0.5));
  // Darker end grain and broken ends, and undersides stained by damp sand.
  if (endD < 0.0) {
    // Root plate: tangled roots packed with sand and soil.
    float soil = smoothstep(0.35, 0.65, vnoise2(q * vec2(3.0, 3.0)));
    c = mix(c * 0.8, C_SAND_STAIN * 0.45, 0.35 + 0.4 * soil);
  } else {
    c = mix(c, C_WOOD_DARK * 0.7, (1.0 - smoothstep(0.05, 0.6, endD)) * 0.7);
  }
  float under = smoothstep(0.15, -0.75, vWNrm.y);
  c = mix(c, C_SAND_STAIN * 0.5, under * 0.55);
  // Damp sand caked on where the log sits in the beach.
  c = mix(c, C_SAND_STAIN * 0.6, (1.0 - smoothstep(0.0, 0.12, vGround)) * 0.6);
  float fw = clamp(0.004 / max(fwidth(along) + fwidth(around), 1e-4), 0.0, 1.0);
  woodH = 0.006 * g + 0.004 * weather * g - (0.007 * check + 0.002 * fineCheck) * fw;
  gWoodAO = 1.0; gWoodRough = -1.0;
  if (uTxOn > 0.5) {
    // Baked sets: weathered driftwood (damp on the underside, same relief),
    // end grain on the caps, redwood root fibre on root wads.
    int kind = int(vTex.w + 0.5);
    TxSample t;
    gWoodKind = float(kind);
    if (kind == 1) {
      float zoom = 0.7 + 0.3 * fract(seed * 7.13);
      gWoodUV = vTex.yz * zoom + 0.5;
      t = txSample(txWoodEndA, txWoodEndB, gWoodUV);
      txAddC(t, txTex(txWoodEndC, gWoodUV));
    } else if (kind == 2) {
      gWoodUV = txApply(txInstanceXform(seed, 1), vec2(along / txRootSize.x, vTex.x));
      t = txSample(txRootA, txRootB, gWoodUV);
      txAddC(t, txTex(txRootC, gWoodUV));
      txAddD(t, txTex(txRootD, gWoodUV));
    } else {
      gWoodUV = txApply(txInstanceXform(seed, 1), vec2(along / txWoodSize.x, vTex.x));
      t = txSample(txWoodA, txWoodB, gWoodUV);
      txAddC(t, txTex(txWoodC, gWoodUV));
      txAddD(t, txTex(txWoodD, gWoodUV));
      TxSample dmp = txSample(txWoodDampA, txWoodDampB, gWoodUV);
      txAddC(dmp, txTex(txWoodDampC, gWoodUV));
      t.albedo = mix(t.albedo, dmp.albedo, under);
      t.rough = mix(t.rough, dmp.rough, under);
      // Damp undersides carry a thin water film.
      t.coat = mix(t.coat, max(dmp.coat, 0.6), under);
      t.coatRough = mix(t.coatRough, min(dmp.coatRough, 0.15), under);
      t.f0 = mix(t.f0, dmp.f0, under);
    }
    gWoodTx = t;
    // Per-log hue and the stains, as multipliers on the baked albedo.
    vec3 tint = mix(vec3(1.0), C_SILVER_WARM / C_SILVER, hs);
    tint = mix(tint, C_WOOD_BROWN / C_SILVER, smoothstep(0.8, 0.95, hs) * 0.6);
    vec3 tc = t.albedo * tint;
    if (kind == 0) tc *= mix(1.0, 0.75, (1.0 - smoothstep(0.05, 0.6, endD)) * 0.6);
    if (endD < 0.0) tc = mix(tc * 0.85, C_SAND_STAIN * 0.45, 0.3);
    tc = mix(tc, C_SAND_STAIN * 0.6, (1.0 - smoothstep(0.0, 0.12, vGround)) * 0.6);
    c = tc;
    gWoodAO = t.ao;
    gWoodRough = t.rough;
    gWoodN = t.n;
  }
  diffuseColor.rgb = c;
  gWoodSun = cloudShadow(vWPos);
  if (gWoodSun > 0.0) gWoodSun *= terrainShadow(vWPos, normalize(vWNrm), uSunDir);
}`).replace("#include <roughnessmap_fragment>","float roughnessFactor = gWoodRough >= 0.0 ? gWoodRough : 0.82 + 0.12 * smoothstep(-0.01, 0.008, woodH);").replace("#include <normal_fragment_maps>",`
// Derivatives in uniform control flow, for the glints.
gWoodDx = dFdx(gWoodUV); gWoodDy = dFdy(gWoodUV);
if (gWoodRough >= 0.0) {
  mat3 tbn0 = txCotangentFrame(normal, -vViewPosition, gWoodUV);
  normal = txPerturb(tbn0, gWoodN, 1.0);
  // Degenerate uv derivatives (cap centres, silhouettes) give no tangent:
  // fall back to any perpendicular, so nothing downstream turns NaN.
  vec3 T = tbn0[0] - normal * dot(normal, tbn0[0]);
  if (dot(T, T) < 1e-12) T = cross(normal, abs(normal.y) < 0.9 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0));
  T = normalize(T);
  vec3 Bt = cross(normal, T);
  if (dot(Bt, tbn0[1]) < 0.0) Bt = -Bt;
  gWoodTBN = mat3(T, Bt, normal);
} else {
  // Bump from the grain height through screen derivatives (view space).
  vec3 sx = dFdx(-vViewPosition), sy = dFdy(-vViewPosition);
  vec3 r1 = cross(sy, normal), r2 = cross(normal, sx);
  float det = dot(sx, r1);
  vec3 grad = sign(det) * (dFdx(woodH) * r1 + dFdy(woodH) * r2);
  vec3 nn = abs(det) * normal - grad;
  if (dot(nn, nn) > 1e-20) normal = normalize(nn);
}`).replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
if (gWoodRough >= 0.0) {
  material.specularColor = vec3(gWoodTx.f0);
  material.specularColorBlended = vec3(gWoodTx.f0);
}
#ifdef USE_CLEARCOAT
  material.clearcoat = gWoodRough >= 0.0 ? clamp(gWoodTx.coat, 0.0, 1.0) : 0.0;
  material.clearcoatRoughness = clamp(gWoodTx.coatRough, 0.03, 1.0);
#endif
#ifdef USE_SHEEN
  // Weathered fibres give bleached wood a silvery grazing sheen: the set's
  // sheen channel (raised latewood crests, none in checks).
  float woodSheen = gWoodKind == 1.0 ? 0.2 : gWoodTx.sheen;
  material.sheenColor *= gWoodRough >= 0.0 ? woodSheen : 0.0;
#endif
#ifdef USE_ANISOTROPY
{
  vec2 av = gWoodTx.anisoDir;
  material.anisotropy = gWoodRough >= 0.0 && gWoodKind != 1.0 ? clamp(gWoodTx.aniso, 0.0, 1.0) : 0.0;
  material.alphaT = mix(pow2(material.roughness), 1.0, pow2(material.anisotropy));
  material.anisotropyT = gWoodTBN[0] * av.x + gWoodTBN[1] * av.y;
  material.anisotropyB = gWoodTBN[1] * av.x - gWoodTBN[0] * av.y;
}
#endif`).replace("#include <lights_fragment_begin>",wx()).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
reflectedLight.directSpecular += gWoodGlint;`).replace("#include <aomap_fragment>",`
{
  // Undersides and the gaps between piled logs see little sky (vertical
  // faces see the full sky and ground through the IBL).
  float occ = mix(1.0, 0.45, smoothstep(-0.2, -0.9, vWNrm.y));
  // Close to the sand the log sees mostly sand: a dark contact band.
  occ *= mix(0.3, 1.0, smoothstep(0.0, 0.35, vGround));
  occ *= gWoodAO;
  reflectedLight.indirectDiffuse *= occ;
  reflectedLight.indirectSpecular *= occ;
}`),fa(o)},t.defines={},e&&(t.defines.WOOD_GROUNDED=""),t.customProgramCacheKey=()=>`beach-driftwood-${a?"i":"s"}${e?"c":""}-v4`,t}function bx(a){let e=new cn;return Nu(e,{p0:new Ne.Vector3(0,0,0),dir:new Ne.Vector3(1,0,0),L:1,R:1,seed:1e3+a,taper:.5,bow:.04,rootWad:!1,unitWrap:!0}),e.geometry()}function Gu({seed:a=1}={}){let e=new Ne.Group;e.name="driftwood";let t=gx(a),o=new cn;for(let m of t)m.support||Fu(o,m);for(let m of t)m.support&&Fu(o,m);let s=o.geometry();{let m=s.attributes.position,v=new Float32Array(m.count);for(let x=0;x<m.count;x++)v[x]=m.getY(x)-xe(m.getX(x),m.getZ(x));s.setAttribute("aGround",new Ne.BufferAttribute(v,1))}Fh(t);let r=new Ne.Mesh(s,Du({instanced:!1,grounded:!0}));r.name="driftwood-logs",r.userData.planarShadow=!0,r.castShadow=r.receiveShadow=!0,r.onBeforeRender=(m,v)=>{Li(m,v),an(m)},e.add(r);let i=He(a*101+5),n=[0,1,2,3].map(bx),l=Du({instanced:!0}),h=160,c=new Ne.Matrix4,u=new Ne.Quaternion,d=new Ne.Vector3,f=new Ne.Vector3,p=new Ne.Euler;for(let m of n){let v=new Ne.InstancedMesh(m,l,h);for(let x=0;x<h;x++){let g,w;if(i()<.6&&t.length){let K=t[Math.floor(i()*t.length)],Z=i();g=K.a[0]+(K.b[0]-K.a[0])*Z+(i()-.5)*5,w=K.a[1]+(K.b[1]-K.a[1])*Z+(i()-.5)*5}else{w=zt[0]+30+i()*(zt[1]-zt[0]-60),i()<.5&&(w=Ve.z+(i()-.5)*300);let K=Wu(w),Z=Et(K.x+K.nx*10,w,{}),ee=Z.toeN-.5-Math.min(Z.toeN*.6,16)*i();g=K.x+K.nx*ee,w=w+K.nz*ee}let E=Et(g,w,{});if(E.n>E.toeN-.3||E.n<6){c.makeScale(0,0,0),v.setMatrixAt(x,c);continue}let b=.4+2.6*Math.pow(i(),1.5),y=.02+.07*Math.pow(i(),1.5)+b*.01,S=i()*fs,R=g-Math.cos(S)*b/2,A=w+Math.sin(S)*b/2,C=g+Math.cos(S)*b/2,H=w-Math.sin(S)*b/2;if(t.some(K=>Bu([R,A],[C,H],K.a,K.b)<K.R*1.6+y)){c.makeScale(0,0,0),v.setMatrixAt(x,c);continue}let D=xe(R,A),G=xe(C,H);p.set(0,S,Math.atan2(G-D,b),"YZX"),u.setFromEuler(p),d.set(b,y,y),f.set(R,D+y*.4,A),c.compose(f,u,d),v.setMatrixAt(x,c)}v.name="driftwood-sticks",v.userData.planarShadow=!0,v.castShadow=v.receiveShadow=!0,v.computeBoundingSphere(),e.add(v)}return e.add(Lu({seed:a})),e.userData.logs=t.map(({a:m,b:v,L:x,R:g,rootWad:w,y0:E,y1:b})=>({a:m,b:v,L:x,R:g,rootWad:w,y0:E,y1:b})),e}import*as bt from"./vendor/three-0.187.0/three.module.js";It();var Ou={low:{blob:[0,0,.07,9],shed:[0,0]},medium:{blob:[.025,4,.06,10],shed:[.03,3]},high:{blob:[.02,4,.05,11],shed:[.025,3.5]}},Iu=`
precision highp float;
precision highp int;
precision highp sampler2D;
precision highp samplerCube;
`,Uu=Iu+_a+Ei+Sa+Ta+`
uniform vec3 uSunDir;
uniform vec3 uSunColor;
uniform float uHasHeightMap;

float fb_shoreT(vec2 p) {
  float inside;
  vec4 sh = wv_shore(p.y, inside);
  return inside > 0.5 && abs(p.x - sh.w) < 150.0 ? sh.x : -1.0;
}

vec3 fb_sun(vec3 p) {
  float tsh = uHasHeightMap > 0.5 ? terrainShadow(p, vec3(0.0, 1.0, 0.0), normalize(uSunDir)) : 1.0;
  return uSunColor * cloudShadow(p) * tsh;
}
`,Vu=Iu+`
uniform vec3 uSunDir;
uniform samplerCube uSkyCube;
uniform float uHasSky;
uniform float uSkyFlip;

vec3 fb_sky(vec3 d) {
  d.y = max(d.y, 0.01);
  d = normalize(d);
  if (uHasSky > 0.5) return texture(uSkyCube, vec3(uSkyFlip * d.x, d.y, d.z)).rgb;
  return mix(vec3(0.62, 0.5, 0.38), vec3(0.07, 0.14, 0.33), pow(d.y, 0.45));
}

float fb_hg(float c, float g) {
  float d = 1.0 + g * g - 2.0 * g * c;
  return (1.0 - g * g) / (12.566 * d * sqrt(d));
}

// Foam / bubble film shading: white multiple scattering (greying and
// yellowing with age), sharp sun glints, thin-film tint on fresh foam,
// light through thin edges. thin: 0 thick foam .. 1 a single film.
vec3 fb_shade(vec3 P, vec3 N, vec3 sun, float fresh, float thin, float tintPhase) {
  vec3 V = normalize(cameraPosition - P);
  vec3 L = normalize(uSunDir);
  float NdV = max(dot(N, V), 1e-3);
  float NdL = dot(N, L);
  vec3 irid = 0.5 + 0.5 * cos(6.2832 * tintPhase * (1.2 + 0.8 * NdV) + vec3(0.0, 2.1, 4.2));
  vec3 tint = mix(vec3(1.0), irid, 0.3 * fresh);
  float F = 0.04 + 0.96 * pow(1.0 - NdV, 5.0);
  vec3 refl = fb_sky(reflect(-V, N)) * F * tint;
  vec3 Hv = normalize(L + V);
  float a2 = 0.003;
  float NdH = max(dot(N, Hv), 0.0);
  float dd = NdH * NdH * (a2 - 1.0) + 1.0;
  float Fh = 0.04 + 0.96 * pow(1.0 - max(dot(V, Hv), 0.0), 5.0);
  vec3 spec = min(sun * (a2 / (3.14159 * dd * dd)) * Fh * max(NdL, 0.0) / (4.0 * NdV + 0.2), vec3(20000.0)) * tint;
  vec3 Esky = 3.14159 * fb_sky(vec3(0.0, 1.0, 0.0));
  vec3 alb = mix(vec3(0.52, 0.49, 0.42), vec3(0.84, 0.84, 0.82), fresh) * (1.0 - 0.35 * thin);
  vec3 diff = alb / 3.14159 * (sun * (max(NdL, 0.0) * 0.7 + 0.25) + Esky * (0.6 + 0.4 * N.y));
  vec3 rim = sun * fb_hg(dot(-V, L), 0.6) * (0.25 + 0.75 * thin) * (1.0 - 0.5 * NdV) * 0.5 * tint;
  return diff + refl + rim + spec;
}
`,yx=Uu+`
uniform vec4 uGrid;         // origin x, z, spacing, half-size
uniform vec3 uRing;         // this level covers horizontal distances [x, y]; foam fades out by 3D distance z
varying vec3 vWorld;
varying vec4 vFoam;         // coverage, freshness, density, height
varying vec3 vSun;

void main() {
  vec2 p = uGrid.xy + position.xz;
  float g = wv_ground(p);
  vec3 P = vec3(p.x, g - 0.004, p.y);
  vFoam = vec4(0.0);
  vSun = vec3(0.0);
  // Round footprints (the grids are squares): levels meet on a circle with
  // a small overlap, and the foam fades out by distance from the eye, so
  // there is none at all from high viewpoints.
  float dh = length(p - cameraPosition.xz);
  float fade = 1.0 - smoothstep(uRing.z - 2.5, uRing.z, distance(vec3(p.x, g, p.y), cameraPosition));
  vec4 clip = projectionMatrix * viewMatrix * vec4(p.x, g, p.y, 1.0);
  bool visible = clip.w > 0.0 && all(lessThan(abs(clip.xy), vec2(clip.w * 1.2)));
  if (dh >= uRing.x && dh <= uRing.y && fade > 0.0 && visible) {
    // A slightly soft lace edge (2 cm) keeps mound sides gentler than the grid.
    vec4 f = wv_foamAt(vec3(p.x, g, p.y), fb_shoreT(p), 0.02, true);
    if (f.x > 0.0) {
      // Rounded mound: steep soft rim, domed top (0-3 cm), on the film while
      // it drains; just over the sand (and over the sand's own foam
      // displacement) so the base never z-fights.
      float h = 0.03 * (1.0 - (1.0 - f.x) * (1.0 - f.x)) * (0.35 + 0.65 * f.z) * (0.4 + 0.6 * f.y)
              * smoothstep(0.08, 0.45, f.x) * fade;   // rim feathers to zero thickness
      // Lumpy mounds: thicker and thinner clumps across the lace.
      h *= 0.45 + 1.1 * vnoise3(vec3(p * 14.0, 3.0));
      P.y = g + f.w + h + 0.001 - 0.005 * (1.0 - smoothstep(0.0, 0.15, f.x));
      vFoam = vec4(f.x * smoothstep(0.0, 0.3, fade), f.yz, h);
      vSun = fb_sun(P);
    }
  }
  vWorld = P;
  gl_Position = projectionMatrix * viewMatrix * vec4(P, 1.0);
}
`,_x=Vu+`
varying vec3 vWorld;
varying vec4 vFoam;
varying vec3 vSun;

float fb_hash(vec2 c, float s) { return fract(sin(dot(c, vec2(127.1, 311.7)) + s * 74.7) * 43758.5453); }

// Bubble caps of cell size sz: (dx, dz, height) of the nearest cap.
vec3 fb_caps(vec2 p, float sz, float seed) {
  vec2 q = p / sz, i = floor(q), f = q - i;
  float best = 9.0;
  vec2 bd = vec2(0.0);
  float br = 0.5;
  for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
    vec2 c = i + vec2(x, y);
    vec2 o = vec2(fb_hash(c, seed), fb_hash(c, seed + 1.0));
    float r = 0.45 + 0.4 * fb_hash(c, seed + 2.0);
    vec2 d = c + o - q;
    float e = dot(d, d) / (r * r);
    if (e < best) { best = e; bd = d / r; br = r; }
  }
  return vec3(-bd, sqrt(max(1.0 - best, 0.0)));
}

void main() {
  if (vFoam.x < 0.02) discard;
  vec3 dpx = dFdx(vWorld), dpy = dFdy(vWorld);
  vec3 N = normalize(cross(dpy, dpx));
  if (N.y < 0.0) N = -N;
  float fw = max(length(dpx), length(dpy));
  // Bubble-scale caps, three sizes, faded where the pixel cannot hold them.
  vec3 b0 = fb_caps(vWorld.xz + 0.71, 0.012, 1.0);
  vec3 b1 = fb_caps(vWorld.xz, 0.005, 3.0), b2 = fb_caps(vWorld.xz + 0.37, 0.0018, 9.0);
  float d0 = 1.0 - smoothstep(0.004, 0.01, fw);
  float d1 = 1.0 - smoothstep(0.0015, 0.004, fw), d2 = 1.0 - smoothstep(0.0006, 0.0015, fw);
  N = normalize(N + vec3(b0.x, 0.0, b0.y) * 0.9 * d0 + vec3(b1.x, 0.0, b1.y) * 1.2 * d1 + vec3(b2.x, 0.0, b2.y) * 0.8 * d2);
  float thin = 1.0 - smoothstep(0.002, 0.012, vFoam.w);
  vec3 col = fb_shade(vWorld, N, vSun, vFoam.y, thin, 1.3 + 2.0 * fb_hash(floor(vWorld.xz / 0.005), 5.0));
  // Recesses between caps and the low rim against the sand are darker.
  col *= (0.8 + 0.2 * mix(1.0, b0.z, d0)) * (0.8 + 0.2 * mix(1.0, b1.z, d1)) * (0.6 + 0.4 * smoothstep(0.0, 0.008, vFoam.w));
  gl_FragColor = vec4(col, 1.0);
}
`,Ex=Uu+`
#define SAND_VERTEX
#ifndef C_SAND_DRY
${nt}
#endif
`+ss+`
uniform vec4 uShed;         // origin x, z, spacing, radius
uniform float uProjScale;
varying vec3 vCenter;
varying float vRadius;
varying float vSeed;
varying vec3 vSun;

void main() {
  gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
  gl_PointSize = 0.0;
  vec2 cell = uShed.xy + position.xz;
  ivec2 ci = ivec2(floor(cell / uShed.z + 0.5));
  float h1 = hash3i(ivec3(ci, 31)), h2 = hash3i(ivec3(ci, 37)), h3 = hash3i(ivec3(ci, 41));
  float h4 = hash3i(ivec3(ci, 43)), h5 = hash3i(ivec3(ci, 47));
  if (h5 > 0.55) return;                          // not every cell sheds
  vec2 p = cell + (vec2(h1, h2) - 0.5) * uShed.z * 0.9;
  if (length(p - cameraPosition.xz) > uShed.w) return;
  float g = wv_ground(p);
  vec4 clip = projectionMatrix * viewMatrix * vec4(p.x, g, p.y, 1.0);
  if (clip.w <= 0.0 || any(greaterThan(abs(clip.xy), vec2(clip.w * 1.1)))) return;
  // Born as the receding foam leaves this point (coverage falling through a
  // low threshold, where the mound has thinned to nothing).
  float age = wv_shedAge(vec3(p.x, g, p.y), fb_shoreT(p), 0.06 + 0.24 * h3);
  float life = 1.0 + 5.0 * h4;
  if (age < 0.0 || age > life) return;
  // Most bubbles hold their size (draining slightly) and pop at the end of
  // life; one in five settles into the wet sand instead.
  float x = age / life;
  bool sinker = h1 > 0.8;
  float R = h2 > 0.88 ? 0.005 + 0.005 * h3 : 0.002 + 0.0035 * h3;   // 4-11 mm, some to 2 cm across
  float s = sinker ? 1.0 - 0.5 * x : 1.0 - 0.12 * x;
  float sink = sinker ? 1.4 * x : 0.15 * x;
  R *= s;
  // Sit on the near sand patch's relief (dips in the swash zone).
  float inside;
  float nShore = p.x - wv_shore(p.y, inside).w;
  float relief = sandReliefHeight(vec3(p.x, g, p.y), nShore);
  vec3 c = vec3(p.x, g + relief + 0.0015 + R * (0.75 - sink), p.y);
  vec4 cc = projectionMatrix * viewMatrix * vec4(c, 1.0);
  float px = 2.0 * R * uProjScale / cc.w;
  if (px < 1.0) return;
  gl_Position = cc;
  gl_PointSize = min(px, 96.0);
  vCenter = c;
  vRadius = R;
  vSeed = h3 * 31.0 + h4;
  vSun = fb_sun(c);
}
`,Sx=Vu+`
varying vec3 vCenter;
varying float vRadius;
varying float vSeed;
varying vec3 vSun;

void main() {
  vec2 q = gl_PointCoord * 2.0 - 1.0;
  q.y = -q.y;
  float r2 = dot(q, q);
  if (r2 >= 1.0) discard;
  vec3 nv = vec3(q, sqrt(1.0 - r2));
  vec3 N = normalize(transpose(mat3(viewMatrix)) * nv);
  vec3 right = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]);
  vec3 up = vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]);
  vec3 P = vCenter + (right * q.x + up * q.y) * vRadius;
  vec3 col = fb_shade(P, N, vSun, 1.0, 0.8, 1.3 + fract(vSeed));
  col *= 0.6 + 0.4 * smoothstep(-0.7, 0.3, N.y);   // contact shade at the base
  gl_FragColor = vec4(col, 1.0);
}
`;function Tx(a,e){let t=Math.round(2*e/a)+1,o=new Float32Array(t*t*3);for(let n=0;n<t;n++)for(let l=0;l<t;l++){let h=(n*t+l)*3;o[h]=(l-(t-1)/2)*a,o[h+2]=(n-(t-1)/2)*a}let s=new Uint32Array((t-1)*(t-1)*6),r=0;for(let n=0;n<t-1;n++)for(let l=0;l<t-1;l++){let h=n*t+l,c=h+1,u=h+t,d=u+1;s[r++]=h,s[r++]=u,s[r++]=c,s[r++]=c,s[r++]=u,s[r++]=d}let i=new bt.BufferGeometry;return i.setAttribute("position",new bt.BufferAttribute(o,3)),i.setIndex(new bt.BufferAttribute(s,1)),i}function Rx(a,e){let t=Math.round(2*e/a),o=[];for(let r=0;r<t;r++)for(let i=0;i<t;i++){let n=(i-t/2+.5)*a,l=(r-t/2+.5)*a;Math.hypot(n,l)<=e+a&&o.push(n,0,l)}let s=new bt.BufferGeometry;return s.setAttribute("position",new bt.Float32BufferAttribute(o,3)),s}function $u(a,{quality:e="high",shed:t=!0}={}){let o=Ou[e]||Ou.high;bo(a);let s=a.gpu(),r={...gt,...s.uniforms,uWaveGrid:{value:s.grid},uWaveGridN:{value:s.gridN},uWaveFarGrid:{value:s.farGrid},uWaveFarN:{value:s.farN},uWaveDir:{value:s.dir},uWaveBeachGrid:{value:s.beachGrid},uSunDir:U.uSunDir,uSunColor:U.uSunColor,uSkyCube:{value:null},uHasSky:{value:0},uSkyFlip:{value:1},uCloudShadowMap:U.uCloudShadowMap,uCloudShadowMatrix:U.uCloudShadowMatrix,uHeightMap:U.uHeightMap,uHeightBounds:U.uHeightBounds,uHasHeightMap:{value:0}},i=new bt.Group;i.name="foam-3d";let n=[],[l,h,c,u]=o.blob,d=(v,x,g)=>{let w={...r,uGrid:{value:new bt.Vector4(0,0,v,x)},uRing:{value:g}},E=new bt.Mesh(Tx(v,x),new bt.ShaderMaterial({name:"foam-blobs",uniforms:w,vertexShader:yx,fragmentShader:_x}));E.frustumCulled=!1,i.add(E),n.push({u:w,spacing:v,key:"uGrid"})};l&&d(l,h,new bt.Vector3(0,h-.15,u)),d(c,u,new bt.Vector3(l?h-.45:0,u-.1,u));let f=null;if(t&&o.shed[0]){f={...r,...rt,uShed:{value:new bt.Vector4(0,0,o.shed[0],o.shed[1])},uProjScale:{value:500}};let v=new bt.Points(Rx(o.shed[0],o.shed[1]),new bt.ShaderMaterial({name:"foam-shed-bubbles",uniforms:f,vertexShader:Ex,fragmentShader:Sx}));v.frustumCulled=!1,i.add(v),n.push({u:f,spacing:o.shed[0],key:"uShed"})}let p=new bt.Vector2,m=(v,x,g)=>{for(let E of n){let b=E.u[E.key].value;b.x=Math.round(g.position.x/E.spacing)*E.spacing,b.y=Math.round(g.position.z/E.spacing)*E.spacing}if(f){let E=v.getRenderTarget();f.uProjScale.value=.5*(E?E.height:v.getDrawingBufferSize(p).y)*g.projectionMatrix.elements[5]}let w=U.uSkyCube.value;r.uSkyCube.value=w,r.uHasSky.value=w?1:0,r.uSkyFlip.value=w&&w.isRenderTargetTexture?1:-1,r.uHasHeightMap.value=U.uHeightMap.value?1:0};return i.children[0].onBeforeRender=m,i.update=()=>{},i}import*as Oe from"./vendor/three-0.187.0/three.module.js";function qu(a,e,t,o,s,r=0){function i(c){let u=a.sample(e.x+e.kx*c,e.z+e.kz*c,s).g,d=o+r*ci(o-u),f=Math.min(t,.78*Math.max(0,d-u));return f*f}let n=i(0),l=i(t);return{energy:(n+4*i(.5*t)+l)/6,exchange:0,loss:(n-l)/Math.max(t*t,1e-6)}}function ju(a){for(let{a:e,b:t}of a){if(!e||!t)continue;let o=Math.max(.1,Math.hypot(e.pc.x-t.pc.x,e.pc.z-t.pc.z)),r=Math.min(.25,Math.min(e.e.H,t.e.H)/o)/Math.max(e.rightCount,t.leftCount)*(e.section.energy-t.section.energy);e.section.exchange-=r,t.section.exchange+=r}}var Ba={JET:[.35,.76],RISE:[.45,.86],THICK:[.12,.22],ABSORB:"vec3(0.55, 0.085, 0.12)",SCATTER:8,OPAQUE:20,EXTINCT:2.5,BODY:2.5,GLOW:3},pa=a=>Number.isInteger(a)?a.toFixed(1):String(a),_0=`
precision highp float;
precision highp int;
precision highp sampler2D;
precision highp samplerCube;
`,Ku=_a+Bl+Sa+Ta+`
attribute vec4 iA0, iA1, iA2, iB0, iB1, iB2;
uniform vec3 uSunDir;
uniform vec3 uSunColor;
uniform float uHasHeightMap;
uniform float uProjScale;    // pixels per metre at clip w = 1

const float BR_G = ${pa(9.81)};

struct BrLip {
  vec2 pc;      // the crest now (x, z)
  float yc;     // its top (m)
  vec2 k;       // propagation direction
  float c;      // phase speed (m/s)
  float H;      // crest height at the break (m); 0 where this crest does not break
  float P;      // plunging 1 .. spilling 0
  float phi;    // s since the break started here
  float Te;     // s the crest throws its lip for
  vec2 v;       // release velocity beyond the crest's: forward, up (m/s)
  float reach;  // forward distance at impact, m
  float ti;     // flight time of a released particle to the water ahead (s)
  float a, m;   // position along the crest (m), crest index: noise keys
  float level, Hw, delta, sharp, mean, L;   // the wave here now (wv_wave)
};

// Water surface xi m ahead of the crest (the front face, wv_wave's shape).
float br_face(BrLip l, float xi) {
  return l.level + l.Hw * (wv_shape(fract(1.0 - xi / l.L), l.delta, l.sharp).x - l.mean);
}

// Horizontal travel in the crest frame. A plunging lip first outruns
// the crest and then falls back inside the rim. The derivative reverses
// before impact, which gives the falling curtain a visible undercut.
vec2 br_throw(BrLip l, float u) {
  // Ease out of the face, accelerate across the crown, then turn in.
  float plunge = smoothstep(0.25, 0.95, l.P);
  float hook = plunge * (0.35 + 3.55 * u);
  return l.reach * vec2(u * (1.0 + hook * (1.0 - u)), 1.0 + hook * (1.0 - 2.0 * u) + 3.55 * plunge * u * (1.0 - u));
}
vec2 br_fly(BrLip l, float tau) {
  return vec2(br_throw(l, tau / l.ti).x, (l.v.y - 0.5 * BR_G * tau) * tau);
}

// Seconds since the break at a point of the segment (no lip before 0).
float br_since(float a) { return uWaveTime - mix(iA0.z, iB0.z, a); }

BrLip br_lip(float a) {
  vec4 e0 = mix(iA0, iB0, a), e1 = mix(iA1, iB1, a), e2 = mix(iA2, iB2, a);
  BrLip l;
  float t = uWaveTime;
  WvField f = wv_field(e0.xy);
  WvWave w = wv_wave(f, e0.xy, t);
  l.k = w.k; l.L = max(w.L, 1.0); l.level = w.level; l.Hw = w.H; l.delta = w.delta; l.sharp = w.sharp;
  l.mean = inversesqrt(WV_PI * (w.sharp + 0.25));
  // Onto the crest along the ray (the rows' crest points are interpolated).
  l.pc = e0.xy + w.k * (w.v * w.L);
  // Match the wind displacement of the parent crest. Its local slope
  // and remaining height control how much water rolls forward.
  vec3 chop = wv_wind(l.pc, t, wv_chopAtten(w), vec2(0.45, 0.0), vec2(0.0, 0.45)).xyz;
  l.level += chop.x;
  l.yc = l.level + w.H * (1.0 - l.mean);
  l.c = e1.z; l.P = e1.w; l.m = e2.x;
  l.a = dot(l.pc, vec2(-w.k.y, w.k.x));
  l.H = w.h > 0.02 ? e2.z * smoothstep(0.0, 1.0, e2.y) : 0.0;
  l.phi = t - e0.z;
  float n = vnoise2(vec2(l.a * 0.68, l.m + 5.3));
  float slope = clamp(-dot(chop.yz, w.k) * 4.0, -0.25, 0.25);
  float steep = clamp(w.H / max(w.delta * l.L, 0.01), 0.0, 1.0);
  // A section losing support over a rising bed pitches harder,
  // then collapses as its available height runs out.
  float drive = clamp(0.38 + 0.48 * steep + slope + 0.42 * e2.w + 0.38 * (n - 0.5), 0.12, 1.0);
  l.P *= 0.35 + 0.65 * drive;
  l.H = min(l.H, 1.25 * w.H) * (0.62 + 0.38 * drive);
  // Thrown for the crest's first CURL crest heights of travel.
  l.Te = mix(${pa(ce.CURL[0])}, ${pa(ce.CURL[1])}, l.P) * l.H / max(l.c, 0.5) * (0.8 + 0.4 * n);
  l.v = vec2(mix(${pa(Ba.JET[0])}, ${pa(Ba.JET[1])}, l.P) * l.c * (0.8 + 0.4 * n),
             mix(${pa(Ba.RISE[0])}, ${pa(Ba.RISE[1])}, l.P) * sqrt(BR_G * l.H));
  // Pick a landing point on the local face, then solve the vertical
  // free fall exactly. Hold the root until the first water lands. Short
  // emission used to leave only a detached strip by the time it curled.
  float plunge = smoothstep(0.25, 0.95, l.P);
  float scale = sqrt(max(l.H, 0.001) / BR_G);
  float range = mix(l.v.x * 1.55 * scale, (0.80 + 0.40 * drive) * l.H, plunge);
  l.reach = min(range, 0.18 * l.L);
  float drop = max(0.0, l.yc - br_face(l, l.reach));
  l.ti = max(0.001, (l.v.y + sqrt(l.v.y * l.v.y + 2.0 * BR_G * drop)) / BR_G);
  l.Te = max(l.Te, plunge * 1.35 * l.ti);
  return l;
}

// Direct sun at p: cloud and terrain shadow.
vec3 br_sun(vec3 p) {
  float tsh = uHasHeightMap > 0.5 ? terrainShadow(p, vec3(0.0, 1.0, 0.0), normalize(uSunDir)) : 1.0;
  return uSunColor * cloudShadow(p) * tsh * smoothstep(-0.01, 0.02, normalize(uSunDir).y);
}
`,Xu=_0+`
uniform vec3 uSunDir;
uniform samplerCube uSkyCube;
uniform float uHasSky;
uniform float uSkyFlip;

vec3 br_sky(vec3 d) {
  d.y = max(d.y, 0.01);
  d = normalize(d);
  if (uHasSky > 0.5) return texture(uSkyCube, vec3(uSkyFlip * d.x, d.y, d.z)).rgb;
  return mix(vec3(0.62, 0.5, 0.38), vec3(0.07, 0.14, 0.33), pow(d.y, 0.45));
}

float br_hg(float c, float g) {
  float d = 1.0 + g * g - 2.0 * g * c;
  return (1.0 - g * g) / (12.566 * d * sqrt(d));
}
`,Yu=_0+Ku+`
attribute vec2 aSheet;   // along the segment (0..1), flight (0..1)
varying vec3 vWorld;
varying vec3 vNormal;
varying vec4 vLip;       // along-crest coordinate (m), release time since the break (s), flight fraction, thickness (m)
varying vec4 vLight;     // direct sun (rgb), plunging
varying vec3 vMisc;      // opacity, lip height H (m), time until emission ends
varying float vFoam;     // foam whiteness (its patterns cover about that): in flight, a spilling lip's whitewater

void main() {
  // Neither end has begun, or the whole section has landed.
  float lifeA = 7.5 * sqrt(max(iA0.w, 1e-3) / BR_G) + 0.1;
  float lifeB = 7.5 * sqrt(max(iB0.w, 1e-3) / BR_G) + 0.1;
  float sA = br_since(0.0), sB = br_since(1.0);
  if ((sA < 0.0 && sB < 0.0) || (sA > lifeA && sB > lifeB)) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    vMisc = vec3(0.0); vFoam = 0.0; vWorld = vec3(0.0); vNormal = vec3(0.0, 1.0, 0.0); vLip = vec4(0.0); vLight = vec4(0.0);
    return;
  }
  BrLip l = br_lip(aSheet.x);
  // Keep the same arc parameter along the entire crest. Clip by
  // release time per fragment so a late section cannot pull its
  // neighbour's falling edge into a fan of triangles across the tube.
  float fl = aSheet.y;
  float tau = fl * l.ti;
  vec3 k3 = vec3(l.k.x, 0.0, l.k.y);
  vec3 along = vec3(-l.k.y, 0.0, l.k.x);
  vFoam = wv_foamWhite(wv_rollerAir(l.H, l.P, 1.5));
  vec2 q = br_fly(l, tau);
  vec3 P = vec3(l.pc.x, l.yc + q.y, l.pc.y) + k3 * q.x;
  vec3 tangent = k3 * (br_throw(l, fl).y / l.ti) + vec3(0.0, l.v.y - BR_G * tau, 0.0);
  vNormal = l.H > 0.001 ? normalize(cross(along, tangent)) : vec3(0.0, 1.0, 0.0);
  float th = l.H * mix(${pa(Ba.THICK[0])}, ${pa(Ba.THICK[1])}, l.P) * (1.0 - 0.65 * fl);
  vLip = vec4(l.a, l.phi - tau, fl, th);
  vWorld = P;
  vLight = vec4(br_sun(P), l.P);
  gl_Position = projectionMatrix * viewMatrix * vec4(P, 1.0);
  // Fade out where the lip is under a couple of pixels tall, and at the
  // crest, where the sheet leaves the wave's own surface.
  float px = l.H * uProjScale / max(gl_Position.w, 1e-3);
  vMisc = vec3(smoothstep(0.8, 2.5, px) * smoothstep(0.0, 0.19, fl) * (1.0 - smoothstep(0.85, 1.0, fl)), l.H, l.Te - vLip.y);
}
`,Qu=Xu+St+Wl+`
uniform float uWaveTime;
varying vec3 vWorld;
varying vec3 vNormal;
varying vec4 vLip;
varying vec4 vLight;
varying vec3 vMisc;
varying float vFoam;

void main() {
  if (vMisc.x < 0.003 || vLip.y <= 0.0 || vMisc.z <= 0.0) discard;
  float opacity = vMisc.x * smoothstep(0.0, 0.035, vMisc.z);
  vec3 V = normalize(cameraPosition - vWorld);
  vec3 N = normalize(vNormal);
  // Carry a sparse sample of the ocean's short waves around the fold.
  vec2 dp = dFdx(vWorld.xz), dq = dFdy(vWorld.xz);
  vec2 ripple = vec2(0.0);
  for (int i = 1; i < 24; i += 4) {
    vec4 c = uWindSea[i];
    float phase = wv_shortPhase(c, vWorld.xz, uWaveTime, i);
    ripple += normalize(c.xy) * (c.w * wv_resolved(c.xy, dp, dq) * cos(phase));
  }
  vec3 bump = vec3(ripple.x, 0.0, ripple.y);
  N = normalize(N + (bump - N * dot(N, bump)) * 1.6);
  float outer = dot(N, V) >= 0.0 ? 1.0 : -1.0;   // the lip's top / front, or the tube side
  N *= outer;
  vec3 L = normalize(uSunDir);
  vec3 sun = vLight.rgb;
  float P = vLight.w, fl = vLip.z;
  vec3 Esky = 3.14159 * (0.5 * br_sky(vec3(0.0, 1.0, 0.0)) + 0.5 * br_sky(vec3(-V.x, 0.3, -V.z)));
  // The jet is uneven: thicker and thinner streaks along its flight.
  float th = vLip.w * (0.45 + 1.1 * vnoise3(vec3(vLip.x * 1.3, vLip.y * 5.0, 2.0)));
  float NdV = max(dot(N, V), 1e-3);

  // Foam: the paper's lifetime / along-line texture. Streaks along the
  // flight (keyed on release time and the along-crest coordinate), the tip
  // tearing into fingers; a spilling lip is whitewater nearly throughout.
  vec2 q = vec2(vLip.x * 3.0, vLip.y * 3.5);
  float n = 0.6 * vnoise3(vec3(q, 1.0)) + 0.4 * vnoise3(vec3(q * vec2(2.7, 1.3), 4.0));
  float dens = (1.0 - smoothstep(0.1, 0.7, P)) * vFoam + smoothstep(0.6, 1.0, fl) * (0.5 + 0.5 * P);
  dens = clamp(dens + 0.3 * smoothstep(0.0, 0.6, vLip.y) * (1.0 - P), 0.0, 1.0);
  float soft = 0.08 + 0.4 * smoothstep(0.0, 0.05, fwidth(vLip.x));
  float foam = smoothstep(1.0 - dens - soft, 1.0 - dens + soft, n) * smoothstep(0.0, 0.15, dens);
  // Tip fingers: the leading edge tears into strands.
  float rag = smoothstep(0.82, 1.0, fl) * smoothstep(0.45, 0.75, vnoise3(vec3(vLip.x * 3.5, vLip.y * 3.0, 9.0)));
  // Feather the first water out of the lip before impact. Otherwise
  // a whole segment can end in a razor-straight opaque edge.
  float keep = (1.0 - rag) * smoothstep(0.0, 0.04 + 0.08 * n, vLip.y);

  // Thin water: Fresnel reflection of the sky, the sun's glint, and the sun
  // through the sheet and the crest behind it. Its colour follows the path
  // in the water and the sun's colour: a thin lip passes a low sun's amber
  // and gold, the long path through the crest toward the tip turns green.
  // The tube side, under the lip and facing the wave, sees little sky.
  float F = 0.02 + 0.98 * pow(1.0 - NdV, 5.0);
  vec3 R = reflect(-V, N);
  R.y = abs(R.y);
  vec3 skyR = br_sky(R) * (outer > 0.0 ? 1.0 : 0.15);
  vec3 Hv = normalize(L + V);
  float NdL = dot(N, L);
  float a2 = 0.006;
  float NdH = max(dot(N, Hv), 0.0);
  float dd = NdH * NdH * (a2 - 1.0) + 1.0;
  vec3 spec = min(sun * (a2 / (3.14159 * dd * dd)) * F * max(NdL, 0.0) / (4.0 * NdV + 0.2), vec3(20000.0));
  float turb = 0.8;
  vec3 sigA = ${Ba.ABSORB} * (1.0 + turb);
  float behind = smoothstep(-0.05, 0.25, -NdL);          // sun on the other side of the sheet
  // Path of the sun's ray in the water: through the sheet, and for a low sun
  // behind the wave through the crest it comes over.
  // The low sun reaches the middle of the falling curtain through the crest
  // behind it, so the curtain is dark and green-tinted; it reaches the lip's
  // top edge and its thinning tip almost directly, so those glow amber.
  float path = th / max(abs(NdL), 0.2) + behind * ${pa(Ba.BODY)} * vMisc.y * smoothstep(0.05, 0.45, fl) * (1.0 - smoothstep(0.7, 1.0, fl));
  vec3 trans = exp(-(sigA + ${pa(Ba.EXTINCT)}) * path);
  float scat = 1.0 - exp(-${pa(Ba.SCATTER)} * th / NdV);
  // Sand and bubbles scatter all colours alike: part of the light keeps the sun's colour.
  // Ripples on the jet focus the light it passes into streaks along the flight.
  float streak = 0.5 + vnoise3(vec3(vLip.x * 2.2, vLip.y * 6.0, 7.0));
  vec3 glow = sun * mix(trans, vec3(dot(trans, vec3(0.3, 0.5, 0.2))), 0.3) * br_hg(dot(-V, L), 0.75) * scat * mix(0.35, 1.0, behind) * streak * ${pa(Ba.GLOW)};
  vec3 Rrs = vec3(0.0070, 0.0165, 0.0135);
  vec3 tauV = exp(-(sigA + ${pa(Ba.OPAQUE)}) * th / NdV);
  float tauM = dot(tauV, vec3(0.25, 0.45, 0.3));
  vec3 body = (sun * max(L.y, 0.0) + Esky) * Rrs * (1.0 - tauM) * 3.0;
  // Rim: the thin edge of a backlit lip lights up along its silhouette.
  vec3 rim = sun * trans * br_hg(dot(-V, L), 0.85) * pow(1.0 - NdV, 3.0) * behind * 1.5;
  if (outer < 0.0) {
    spec *= 0.22;
    skyR *= 0.23;
    glow *= 0.38;
    body *= vec3(0.18, 0.51, 0.54);
  }
  vec3 water = spec + F * skyR + (1.0 - F) * (body + glow) + rim;
  float alphaW = 1.0 - (1.0 - F) * tauM;

  // Foam: white volume scattering, glowing with the sun behind it.
  float foamNL = max(NdL, 0.0) * 0.8 + 0.3;
  vec3 foamC = vec3(0.92, 0.9, 0.86) * ((sun * foamNL + Esky * (0.75 + 0.25 * N.y)) / 3.14159 + sun * br_hg(dot(-V, L), 0.6) * 0.8) + glow * 0.5;
  vec3 col = mix(water, foamC, foam);
  float alpha = mix(alphaW, 1.0, foam);
  float a = opacity * keep;
  gl_FragColor = vec4(col * a, alpha * a);
}
`,Zu=_0+Ku+`
attribute vec4 aDrop;    // along the segment (0..1), which particle of the lip (0..1), two seeds
varying vec4 vDrop;      // direct sun (rgb), opacity
varying vec3 vDir;       // view direction (eye to drop)

void main() {
  gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
  gl_PointSize = 0.0;
  vDrop = vec4(0.0);
  vDir = vec3(0.0, 0.0, 1.0);
  // Each six seeds reserve two flecks for the curling rim, three for
  // impact and one for the collapsing foam. Keep the existing point budget.
  int slot = gl_VertexID % 6;
  bool rim = slot < 2;
  bool tail = slot == 5;
  float H = max(mix(iA0.w, iB0.w, aDrop.x), 1e-3), since = br_since(aDrop.x);
  if (since < 0.0 || since > 7.5 * sqrt(H / BR_G) + 1.6 * sqrt(H / 0.3)) return;
  BrLip l = br_lip(aDrop.x);
  if (l.H < 0.02) return;
  float s1 = aDrop.z, s2 = aDrop.w, s3 = fract(s1 * 7.31 + s2 * 3.7);
  float scale = sqrt(l.H / BR_G);
  // Follow a parcel from release. Flecks leave near the crown, while
  // the last splash comes from water still churning after the sheet ends.
  float arc = rim ? mix(0.31, 0.58, s3) : 1.0;
  float release = tail ? l.Te + (0.1 + 0.45 * aDrop.y) * scale : aDrop.y * l.Te;
  float age = l.phi - (release + arc * l.ti);
  float curl = smoothstep(0.12, 0.62, l.P);
  if (age < 0.0 || (rim && curl <= 0.0)) return;
  float U = BR_G * scale;
  vec2 launch = br_fly(l, arc * l.ti);
  // Inherit the sheet tangent at separation. Impact redirects the
  // falling jet upward, with a much lower bounce in the trailing foam.
  float forward = l.c * (0.5 + 0.7 * s1);
  float up = U * (0.4 + 1.3 * s2) * mix(0.45, 1.0, l.P);
  if (rim) {
    forward = l.c + br_throw(l, arc).y / l.ti + (s1 - 0.5) * U * 0.4;
    up = l.v.y - BR_G * arc * l.ti + U * (0.24 + 0.38 * s2);
  } else if (tail) {
    forward *= 0.78;
    up = U * (0.32 + 0.39 * s2);
  }
  float life = rim ? (1.0 - arc) * l.ti + 0.55 * scale : 2.0 * up / BR_G;
  if (age >= life) return;
  vec2 along = vec2(-l.k.y, l.k.x);
  float dr = 0.6 * (1.0 - exp(-age / 0.6));
  vec2 offset = l.k * (launch.x - l.c * age + forward * dr) + along * (s3 - 0.5) * U * 0.8 * dr;
  vec3 p = vec3(l.pc.x + offset.x, l.yc + launch.y + up * dr - 0.5 * BR_G * age * age, l.pc.y + offset.y);
  if (p.y < l.level - 0.05 * l.H) return;
  float x = age / life;
  float R = l.H * mix(0.015, 0.06, s3 * s3) * (1.0 + x);
  if (rim || tail) R = min(0.012, R * 0.55);
  vec4 cp = projectionMatrix * viewMatrix * vec4(p, 1.0);
  float px = 2.0 * R * uProjScale / cp.w;
  if (cp.w <= 0.0 || px < 0.15) return;
  gl_Position = cp;
  gl_PointSize = clamp(px, 1.5, 6.0);
  // Sub-pixel drops keep their energy spread over the minimum size.
  float cover = min(1.0, px * px / 2.25);
  float strength = rim ? 0.62 * curl : (tail ? 0.42 : 1.0);
  float fade = smoothstep(0.0, 0.12, x) * (1.0 - smoothstep(0.4, 1.0, x));
  vDrop = vec4(br_sun(p), strength * fade * cover * mix(0.5, 0.85, l.P));
  vDir = normalize(p - cameraPosition);
}
`,Ju=Xu+`
varying vec4 vDrop;
varying vec3 vDir;

void main() {
  vec2 q = gl_PointCoord * 2.0 - 1.0;
  float r2 = dot(q, q);
  if (r2 >= 1.0 || vDrop.a < 0.002) discard;
  vec3 L = normalize(uSunDir);
  // A drop forward-scatters strongly (backlit spray shines) and is lit by
  // the sky and the sun from the side.
  vec3 Esky = 3.14159 * br_sky(vec3(0.0, 1.0, 0.0));
  float fwd = br_hg(dot(vDir, L), 0.7);
  vec3 col = vec3(0.95, 0.95, 0.93) * ((vDrop.rgb * 0.6 + Esky * 0.8) / 3.14159 + vDrop.rgb * fwd * 1.5);
  float a = vDrop.a * (1.0 - r2 * r2);
  gl_FragColor = vec4(col * a, a);
}
`;var ef={low:{seg:48,along:7,rows:10,drops:12},medium:{seg:72,along:8,rows:12,drops:24},high:{seg:96,along:10,rows:14,drops:96}},tf=1.5,Ax=20,E0=650;function Mx(a){let e=Math.sqrt(a/ce.G);return Math.max(1.2*ce.CURL[1]*a/1.5,1.35*2.5*e)+2.5*e+1.35*Math.sqrt(a/.3)}function af(a,{quality:e="high"}={}){let t=ef[e]||ef.high;bo(a);let o=a.gpu(),s={...gt,...zs($e.WIND.toward),...bi($e.WIND.toward),...o.uniforms,uWaveGrid:{value:o.grid},uWaveGridN:{value:o.gridN},uWaveFarGrid:{value:o.farGrid},uWaveFarN:{value:o.farN},uWaveDir:{value:o.dir},uWaveBeachGrid:{value:o.beachGrid},uSunDir:U.uSunDir,uSunColor:U.uSunColor,uSkyCube:{value:null},uHasSky:{value:0},uSkyFlip:{value:1},uCloudShadowMap:U.uCloudShadowMap,uCloudShadowMatrix:U.uCloudShadowMatrix,uHeightMap:U.uHeightMap,uHeightBounds:U.uHeightBounds,uHasHeightMap:{value:0},uProjScale:{value:500}},r=["iA0","iA1","iA2","iB0","iB1","iB2"],i=r.map(()=>new Oe.InstancedBufferAttribute(new Float32Array(t.seg*4),4).setUsage(Oe.DynamicDrawUsage)),n=new Oe.InstancedBufferGeometry;{let _=t.along+1,M=t.rows+1,z=new Float32Array(_*M*2),P=[];for(let k=0;k<M;k++)for(let T=0;T<_;T++){let F=k*_+T;if(z[2*F]=T/t.along,z[2*F+1]=k/t.rows,k<t.rows&&T<t.along){let B=F+1,N=F+_,te=N+1;P.push(F,N,B,B,N,te)}}n.setAttribute("position",new Oe.BufferAttribute(new Float32Array(_*M*3),3)),n.setAttribute("aSheet",new Oe.BufferAttribute(z,2)),n.setIndex(P)}let l=new Oe.InstancedBufferGeometry;{let _=new Float32Array(t.drops*4),M=2654435769,z=()=>(M^=M<<13,M^=M>>>17,M^=M<<5,(M>>>0)/4294967296);for(let P=0;P<t.drops;P++)_[P*4]=z(),_[P*4+1]=z(),_[P*4+2]=z(),_[P*4+3]=z();l.setAttribute("position",new Oe.BufferAttribute(new Float32Array(t.drops*3),3)),l.setAttribute("aDrop",new Oe.BufferAttribute(_,4))}r.forEach((_,M)=>{n.setAttribute(_,i[M]),l.setAttribute(_,i[M])}),n.instanceCount=l.instanceCount=0;let h={uniforms:s,transparent:!0,premultipliedAlpha:!0,depthWrite:!1},c=new Oe.ShaderMaterial({name:"breaker-lips",vertexShader:Yu,fragmentShader:Qu,side:Oe.DoubleSide,...h}),u=new Oe.ShaderMaterial({name:"breaker-spray",vertexShader:Zu,fragmentShader:Ju,...h});c.blending=u.blending=Oe.CustomBlending;for(let _ of[c,u])_.blendSrc=Oe.OneFactor,_.blendDst=Oe.OneMinusSrcAlphaFactor,_.blendSrcAlpha=Oe.OneFactor,_.blendDstAlpha=Oe.OneMinusSrcAlphaFactor;let d=new Oe.Mesh(n,c),f=new Oe.Points(l,u);d.name="breaker-lips",f.name="breaker-spray",d.renderOrder=2,f.renderOrder=3;for(let _ of[d,f])_.frustumCulled=!1;let p=new Oe.Group;p.name="breakers",p.add(d,f),p.visible=!1;let m=new Oe.Vector2;d.onBeforeRender=(_,M,z)=>{let P=_.getRenderTarget();s.uProjScale.value=.5*(P?P.height:_.getDrawingBufferSize(m).y)*z.projectionMatrix.elements[5];let k=U.uSkyCube.value;s.uSkyCube.value=k,s.uHasSky.value=k?1:0,s.uSkyFlip.value=k&&k.isRenderTargetTexture?1:-1,s.uHasHeightMap.value=U.uHeightMap.value?1:0};let v=a,x=v.sea,g=v.profiles,w=g.rows,E=w.map(()=>new Map),b="",y=0,S=0,R=1.5;function A(_,M){return v.crestInfo(w[_].s,M,!0).breaks.map(z=>{let P=z.shoreLip?.28*(1+Math.cos(w[_].s*.52+2*M)):0,k=z.tBreak+P;return{m:M,shoreLip:z.shoreLip,tB:k,x:z.brk.x,z:z.brk.z,H:z.Hb,P:z.P,end:k+Mx(z.Hb)}})}function C(){let _=performance.now()+R;for(let M=0;M<w.length;M++){let z=(S+M)%w.length;for(let[P,k]of E[z])if(k.gen!==y){if(performance.now()>_){S=z;return}k.ev=A(z,P),k.gen=y}}}let H={},D=w.map(_=>g.pk[_.o*ft+3]),G=w.map(_=>g.pk[(_.o+_.n-1)*ft+3]);function K(_,M){let z=E[_].get(M);if(z)return z.ev;let P=A(_,M);return E[_].set(M,{ev:P,gen:y}),P}let Z=i.map(_=>_.array),ee=new Oe.Frustum,V=new Oe.Matrix4,W=new Oe.Sphere(new Oe.Vector3,g.ds+7),Y=0,q=[],ue=[];function I(_,M,{e:z,section:P},k,T){let F=_*4,B=M*3;Z[B][F]=k.x,Z[B][F+1]=k.z,Z[B][F+2]=z.tB,Z[B][F+3]=z.H,Z[B+1][F]=k.kx,Z[B+1][F+1]=k.kz,Z[B+1][F+2]=k.c,Z[B+1][F+3]=z.P,Z[B+2][F]=z.m,Z[B+2][F+1]=T,Z[B+2][F+2]=Math.sqrt(Math.max(0,P.energy+P.exchange)),Z[B+2][F+3]=P.loss}function L(_,M){let z=-_.kz,P=_.kx;return P*M<0&&(z=-z,P=-P),{x:_.x+z*g.ds,z:_.z+P*g.ds,kx:_.kx,kz:_.kz,c:_.c}}return p.enabled=!0,p.update=(_,M)=>{if(!p.enabled){Y=0,p.visible=!1;return}let z=`${v.epoch}|${v.tideMode}|${v.tideOffset}|${v.sea.energy}|${v.sea.clock.v}`;z!==b&&(b=z,y++),C();let P=M.position.x,k=M.position.z;M.updateMatrixWorld(),ee.setFromProjectionMatrix(V.multiplyMatrices(M.projectionMatrix,M.matrixWorldInverse)),W.center.y=v.tide(_),q.length=0;for(let T=0;T<w.length;T++){let F=w[T];if(Math.abs(F.s-k)>E0||Math.abs(F.xs-P)>E0+250){E[T].size&&E[T].clear();continue}let B=Math.floor(Po(x,_-8-D[T])),N=Math.floor(Po(x,_+tf-G[T]))+1;for(let J of E[T].keys())J<B&&E[T].delete(J);let te=[];for(let J=B;J<=N;J++)for(let ae of K(T,J)){if(_<ae.tB-tf||_>ae.end)continue;let me=Math.hypot(ae.x-P,ae.z-k);if(me>Math.min(E0,150*Math.sqrt(ae.H/.1)))continue;let ie=v.crestOnRay(F.s,J,_,{});if(!ie||(W.center.x=ie.x,W.center.z=ie.z,!ee.intersectsSphere(W)))continue;let ve=qu(v,ie,ae.H,W.center.y,H,v.crestSetup(ie.z,ae.m));te.push({e:ae,pc:ie,d:me,section:ve,leftCount:0,rightCount:0})}q.push({ri:T,here:te})}ue.length=0;for(let T=0;T<q.length;T++){let F=q[T],B=q[T+1]&&q[T+1].ri===F.ri+1?q[T+1]:null;for(let N of F.here){let te=null,J=Ax;if(B)for(let ae of B.here){if(ae.e.m!==N.e.m||ae.e.shoreLip!==N.e.shoreLip)continue;let me=Math.hypot(ae.e.x-N.e.x,ae.e.z-N.e.z);me<J&&(J=me,te=ae)}te&&(te.leftCount++,N.rightCount++),(_>=N.e.tB||te&&_>=te.e.tB)&&ue.push({a:N,b:te,d:Math.min(N.d,te?te.d:N.d)})}}for(let T of q)for(let F of T.here)!F.leftCount&&_>=F.e.tB&&ue.push({a:null,b:F,d:F.d});ju(ue),ue.sort((T,F)=>T.d-F.d),Y=Math.min(ue.length,t.seg);for(let T=0;T<Y;T++){let{a:F,b:B}=ue[T];F&&B?(I(T,0,F,F.pc,1),I(T,1,B,B.pc,1)):F?(I(T,0,F,F.pc,1),I(T,1,F,L(F.pc,1),0)):(I(T,0,B,L(B.pc,-1),0),I(T,1,B,B.pc,1))}for(let T of i)T.clearUpdateRanges(),T.addUpdateRange(0,Y*4),T.needsUpdate=!0;n.instanceCount=l.instanceCount=Y,p.visible=Y>0},p.programs=_=>[[new Oe.Mesh(n,c),_,null],[new Oe.Points(l,u),_,null]],Object.defineProperty(p,"count",{get:()=>Y}),p}import*as De from"./vendor/three-0.187.0/three.module.js";var of={high:{n:1024,dx:.035,env:192},medium:{n:768,dx:.045,env:160},low:{n:512,dx:.06,env:128}},$s=1/60,S0=3,sf=60,Cx=10,rf=new De.Vector4(6,12,6,1.4),kx=new De.Vector4(12e-7,.0012,0,40);function nf(a,e,{quality:t="high"}={}){let{n:o,dx:s,env:r}=of[t]||of.high,i=o*s,l={type:a.extensions.has("OES_texture_float_linear")?De.FloatType:De.HalfFloatType,format:De.RGFormat,minFilter:De.LinearFilter,magFilter:De.LinearFilter,wrapS:De.ClampToEdgeWrapping,wrapT:De.ClampToEdgeWrapping,depthBuffer:!1,generateMipmaps:!1},h=[new De.WebGLRenderTarget(o,o,l),new De.WebGLRenderTarget(o,o,l)],c=new De.WebGLRenderTarget(r,r,{count:2,type:De.HalfFloatType,minFilter:De.LinearFilter,magFilter:De.LinearFilter,depthBuffer:!1}),u=new De.WebGLRenderTarget(o,o,{type:De.HalfFloatType,minFilter:De.LinearMipmapLinearFilter,magFilter:De.LinearFilter,generateMipmaps:!0,depthBuffer:!1});u.texture.name="ripples";let d=e.gpu(),f=new De.Vector4(0,0,i,s),p={value:0},m=(I,L)=>new De.ShaderMaterial({glslVersion:De.GLSL3,vertexShader:gh,fragmentShader:I,uniforms:L,depthTest:!1,depthWrite:!1,toneMapped:!1});bo(e);let v=m(xh(_a+Gs+Hs),{...gt,uWaveTime:p,uRpTile:{value:f},uRpSpacing:{value:Yh(t)},...zs($e.WIND.toward),...d.uniforms,uWaveGrid:{value:d.grid},uWaveGridN:{value:d.gridN},uWaveFarGrid:{value:d.farGrid},uWaveFarN:{value:d.farN},uWaveDir:{value:d.dir},uWaveBeachGrid:{value:d.beachGrid}});v.name="ripples-env";let x={uState:{value:null},uEnvA:{value:c.textures[0]},uEnvB:{value:c.textures[1]},uRpTile:{value:f},uRpStep:{value:new De.Vector4},uRpGain:{value:rf.clone()},uRpParams:{value:kx.clone()},uRpBody:{value:new De.Vector4},uRpSteps:{value:[0,1,2,3].map(()=>new De.Vector4)}},g=m(wh,x);g.name="ripples-step";let w={uState:{value:null},uEnvA:{value:c.textures[0]},uRpTile:{value:f}},E=m(bh,w);E.name="ripples-out";let b=new De.Mesh(new De.PlaneGeometry(2,2),v);b.frustumCulled=!1;let y=new De.Scene;y.add(b);let S=new De.OrthographicCamera(-1,1,1,-1,0,1),R=(I,L)=>{b.material=I,a.setRenderTarget(L),a.render(y,S)},A=new De.Color,[C,H]=fo,D=0,G=0,K=0,Z=!0,ee=0,V=0,W=!0,Y=[],q=(I,L)=>{if(L<C-20||L>H+20)return!1;let _=e.shoreAt(L)[3],M=22+38*De.MathUtils.smoothstep(e.sea.energy??1,.85,1.6);return I<_+M&&I+i>_-150},ue={target:u,env:c.textures[1],envMargin:c.textures[0],tile:f,body:x.uRpBody.value,gain:x.uRpGain.value,params:x.uRpParams.value,lastMs:0,active:!1,steps:0,step(I,L,_=.012){Y.length>=4&&Y.shift(),Y.push([I,L,_])},get enabled(){return W},set enabled(I){W=I,I||(Ha.uRippleTile.value.w=0,Z=!0)},update(I,L,_){let M=performance.now(),z=Ha.uRippleTile.value,P=L.position,k=P.x,T=P.z,F=Math.round(k/s)-o/2,B=Math.round(T/s)-o/2,N=P.y,te=oa();if(x.uRpGain.value.w=rf.w*(te/wo)*Math.min(Math.max((te-1)/1.2,0),1),ue.active=W&&N<30&&(q(F*s,T)||N<e.tide(_)+3),!ue.active){z.w=0,Z=!0,ee=_,ue.steps=0,Y.length=0,ue.lastMs=performance.now()-M;return}let J=F-G,ae=B-K;G=F,K=B,f.set(G*s,K*s,i,s);let me=_-ee;ee=_;let ie,ve,we=I.getRenderTarget();if(Z||me<0||me>.5||Math.abs(J)>=o/2||Math.abs(ae)>=o/2){I.getClearColor(A);let se=I.getClearAlpha();I.setClearColor(0,0);for(let be of h)I.setRenderTarget(be),I.clear(!0,!1,!1);I.setClearColor(A,se),Z=!1,V=0,J=ae=0,ie=sf,ve=_-(sf-1)*$s}else V+=me,ie=Math.min(Math.floor(V/$s),S0),V=ie===S0?0:V-ie*$s,ve=_-(ie-1)*$s;let de=ie>S0;p.value=de?ve:_,R(v,c);let X=x.uRpSteps.value;for(let se=0;se<ie;se++){let be=ve+se*$s;de&&se>0&&se%Cx===0&&(p.value=be,R(v,c));for(let Ke=0;Ke<4;Ke++){let Re=Y[Ke];Re?X[Ke].set(Re[0],Re[1],0,Re[2]):X[Ke].set(0,0,0,0)}Y.length=0,x.uState.value=h[D].texture,x.uRpStep.value.set($s,be,se===0?J:0,se===0?ae:0),D^=1,R(g,h[D])}ie===0&&(J||ae)&&(x.uState.value=h[D].texture,x.uRpStep.value.set(0,_,J,ae),D^=1,R(g,h[D])),w.uState.value=h[D].texture,R(E,u),I.setRenderTarget(we),Ha.uRippleTex.value=u.texture,z.set(G*s,K*s,i,1-De.MathUtils.smoothstep(N,12,30)),ue.steps=ie,ue.lastMs=performance.now()-M},dispose(){for(let I of[...h,c,u])I.dispose();for(let I of[v,g,E])I.dispose();b.geometry.dispose(),Ha.uRippleTile.value.w=0}};return ue}import*as st from"./vendor/three-0.187.0/three.module.js";var lf={high:[257,.025],medium:[193,.035],low:[129,.05]},Lx=7.5,zx=7.2,qs=128,js=.0125,Fx=1.2,Hx=.6,Dx=-6,Px=-4,cf=(a,e,t)=>{let o=Math.min(Math.max((t-a)/(e-a),0),1);return o*o*(3-2*o)};function Nx(a,e){let t=(a-1)/2,o=e*t,s=5;for(let n=0;n<50;n++)s=Math.asinh(Lx*s/o);let r=o/s,i=new Float32Array(a);for(let n=0;n<a;n++)i[n]=r*Math.sinh(s*(n/t-1));return{v:i,A:r}}function Wx(a,e){let{v:t,A:o}=Nx(a,e),s=new Float32Array(a*a*3),r=new Float32Array(a*a);for(let l=0;l<a;l++)for(let h=0;h<a;h++){let c=l*a+h;s[c*3]=t[h],s[c*3+2]=t[l];let u=Math.max(Math.abs(t[h]),Math.abs(t[l]))/o;r[c]=e*Math.sqrt(1+u*u)}let i=[];for(let l=0;l<a-1;l++)for(let h=0;h<a-1;h++){let c=Math.max(t[h],Math.min(0,t[h+1])),u=Math.max(t[l],Math.min(0,t[l+1]));if(Math.hypot(c,u)>zx)continue;let d=l*a+h,f=d+1,p=d+a,m=p+1;i.push(d,p,f,f,p,m)}let n=new st.BufferGeometry;return n.setAttribute("position",new st.BufferAttribute(s,3)),n.setAttribute("aSpacing",new st.BufferAttribute(r,1)),n.setIndex(new st.BufferAttribute(new Uint32Array(i),1)),{geometry:n,A:o}}function hf(a,e,{quality:t="high"}={}){let[o,s]=lf[t]||lf.high,{geometry:r,A:i}=Wx(o,s),n=e.material.uniforms,l={uNearOrigin:{value:new st.Vector2},uNearWarp:{value:new st.Vector2(s,i)},uNearLensTile:{value:new st.Vector4(0,0,js,0)}},h=new st.ShaderMaterial({name:"ocean-near",uniforms:{...n,...l},vertexShader:Ii,fragmentShader:Ui,defines:{OCEAN_NEAR:""},transparent:e.material.transparent,premultipliedAlpha:!0,blending:e.material.blending,blendSrc:e.material.blendSrc,blendDst:e.material.blendDst,blendSrcAlpha:e.material.blendSrcAlpha,blendDstAlpha:e.material.blendDstAlpha,depthWrite:!0}),c=new st.Mesh(r,h);c.name="ocean-near",c.frustumCulled=!1,c.visible=!1,c.renderOrder=e.renderOrder-1,c.onBeforeRender=(...E)=>e.onBeforeRender(...E);let u=new st.WebGLRenderTarget(qs,qs,{type:st.FloatType,format:st.RGBAFormat,minFilter:st.NearestFilter,magFilter:st.NearestFilter,depthBuffer:!1,generateMipmaps:!1});u.texture.name="ocean-near-lens";let d=Lt.block("near-lens",qs,qs),f=new st.ShaderMaterial({name:"ocean-near-lens",uniforms:{...n,...l},vertexShader:"void main() { gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:Xh,depthTest:!1,depthWrite:!1,toneMapped:!1}),p=new st.BufferGeometry;p.setAttribute("position",new st.Float32BufferAttribute([-1,-1,0,3,-1,0,-1,3,0],3));let m=new st.Mesh(p,f);m.frustumCulled=!1;let v=new st.OrthographicCamera(-1,1,1,-1,0,1),x=n.uNearPatch.value,g=2*s,w={mesh:c,geometry:r,uniforms:l,lensRegion:d,lensTile:l.uNearLensTile.value,enabled:!0,get active(){return x.w>.5},get weight(){return x.z},update(E,b){let y=E.position,S=y.y-b,R=w.enabled?cf(Dx,Px,S)*(1-cf(Hx,Fx,S)):0;if(x.set(y.x,y.z,R,R>0?1:0),c.visible=R>0,l.uNearLensTile.value.w=0,R<=0)return;l.uNearOrigin.value.set(Math.round(y.x/g)*g,Math.round(y.z/g)*g),l.uNearLensTile.value.set((Math.round(y.x/js)-qs/2)*js,(Math.round(y.z/js)-qs/2)*js,js,1);let A=a.getRenderTarget();a.setRenderTarget(u),a.render(m,v),a.setRenderTarget(A),Lt.copy(a,u.texture,d)},programs:()=>[[m,v,null]],dispose(){u.dispose(),r.dispose(),p.dispose(),h.dispose(),f.dispose()}};return w}import*as $ from"./vendor/three-0.187.0/three.module.js";var Ga=`
precision highp float;
precision highp int;
precision highp sampler2D;
precision highp samplerCube;
`,Ks=Hi+Nl+`
uniform vec3 uUwB;        // scattering b (1/m)
uniform vec3 uUwSun;      // the sun's beam just under the surface (irradiance across the beam)
uniform vec3 uUwSunDir;   // the refracted beam's direction (downward)
uniform float uUwLevel;   // mean water level (m) where the surface tile has no data: the tide with the shore's setup and surf beat
uniform float uUwTide;    // the tide alone (m): ground above it, outside the tile, may be dry
uniform sampler2D uUwEnv; // ripple environment: water surface y in .x
uniform vec4 uUwEnvTile;  // its corner x, z (m), edge (m), 1 = valid
uniform samplerCube uSkyCube;
uniform float uUwSkyLod;  // the sky cube's mip with a few texels per face
uniform float uUwDiscMax; // the most the sky seen up through the surface may be (the Moon's display cap; very large by day)
uniform float uUwNear;    // the camera's near plane (m)
uniform ivec4 uUwLensRegion; // the near patch's surface y (m) in .x over a square about the camera (nearPatch.js): its block in the data atlas
uniform vec4 uUwLensTile;    // its corner x, z (m), texel (m), 1 = valid

// Water surface height at xz: the ripple tile's copy of the ocean mesh
// near the camera, the level elsewhere.
float uw_surfaceAt(vec2 xz) {
  vec2 uv = (xz - uUwEnvTile.xy) / uUwEnvTile.z;
  if (uUwEnvTile.w < 0.5 || any(lessThan(uv, vec2(0.002))) || any(greaterThan(uv, vec2(0.998)))) return uUwLevel;
  // Handed over to the level over a ring about the tile's centre (the
  // camera), 0.3-0.45 of its edge: no straight edges to sweep across the
  // water as the tile follows the camera.
  return mix(uUwLevel, texture(uUwEnv, uv).x, 1.0 - smoothstep(0.3, 0.45, length(uv - 0.5)));
}

// The water surface as drawn: within 0.7 m of the camera the near patch's
// own height, short waves and ripples included (its lens tile, the function
// its vertices take), handed over to the grid's copy by the tile's edge at
// 0.8 m; the grid's copy elsewhere, and while no patch is drawn. Every
// underwater reader of the surface takes it from here.
float uw_surfaceTrue(vec2 xz) {
  return wv_lensSurface(uUwLensRegion, uUwLensTile, xz, uw_surfaceAt(xz));
}

// Gain on the water at the waterline (a photographer's split filter): the
// water there is a few stops darker than the sky over it, so it is lifted
// by up to uUwGradMax, fading out over the first 0.6 m of the camera's depth.
// From the surface this frame's tile holds, so it never lags the camera.
uniform float uUwGradMax;
float uw_grad(vec3 cam) {
  float depth = uw_surfaceTrue(cam.xz) - cam.y;
  return 1.0 + (uUwGradMax - 1.0) * (1.0 - smoothstep(0.0, 0.6, depth));
}

// Diffuse irradiance on a level surface just under the water: the sky
// (its cube's upper face, averaged) through the surface.
vec3 uw_skyE() {
  return 0.93 * 3.14159 * textureLod(uSkyCube, vec3(0.0, 1.0, 0.0), uUwSkyLod).rgb;
}

float uw_hg(float c, float g) {
  float d = 1.0 + g * g - 2.0 * g * c;
  return (1.0 - g * g) / (12.566 * d * sqrt(d));
}

// Light scattered toward the eye along a ray that starts z metres under the
// surface and runs d metres along rd: single scattering of the sun's beam
// and of the diffuse light, both dimming with depth along the way (closed
// form for a depth that changes linearly along the ray). Esky: uw_skyE().
vec3 uw_inscatter(vec3 rd, float z, float d, vec3 Esky) {
  vec3 Ks = uUwKd / max(-uUwSunDir.y, 0.2);
  vec3 k1 = max(uUwC - Ks * rd.y, vec3(0.03));
  vec3 k2 = max(uUwC - uUwKd * rd.y, vec3(0.03));
  float mu = dot(rd, -uUwSunDir);
  float ps = 0.5 * uw_hg(mu, 0.9) + 0.4 * uw_hg(mu, 0.5) + 0.1 / 12.566;
  // Diffuse light comes from above: forward-scattered toward an eye that
  // looks up, back-scattered toward one that looks down.
  float up = 0.5 + 0.5 * rd.y;
  float pd = (0.03 + 0.6 * up * up * up) / 3.14159;
  // Light scattered many times: mostly still travelling down, and greened
  // by the absorption along the few metres it wandered.
  vec3 ms = (uUwSun * -uUwSunDir.y + Esky) * exp(-2.5 * (uUwC - uUwB)) * ((0.12 + 0.3 * up) / 3.14159);
  vec3 sun = uUwSun * exp(-Ks * z) * ps * (1.0 - exp(-k1 * d)) / k1;
  vec3 dif = (Esky * pd + ms) * exp(-uUwKd * z) * (1.0 - exp(-k2 * d)) / k2;
  return uUwB * (sun + dif);
}
`,T0=`
uniform float uUwFocusContrast;
uniform sampler2D uUwCurv;   // surface curvature over the caustic tile: d2h/dx2, d2h/dxdz, d2h/dz2
uniform vec4 uUwCurvTile;    // its corner x, z (m), edge (m), texel (m)
uniform vec4 uUwFocusA;      // d(beam offset per metre of depth)/d(surface slope), 2x2 column-major
uniform vec2 uUwFocusO;      // from a point under water back up the beam: xz per metre of depth
uniform sampler2D uUwFocusMean;  // mean of uw_focusRaw per depth bin: at the seabed's blur (r), the shafts' (g)

const float UW_SHAFT_LOD = 4.5;

// The map from the surface to depth z, at tile uv: the beam through the
// curved surface focuses under convex water and spreads under concave, and
// the irradiance there is 1 / det of the map (relative to flat water). lod:
// the curvature map's mip. Past the first focus the map folds and 1 / det
// counts one of its preimages only, so its mean drifts above 1; the users
// below divide the mean out.
float uw_focusDet(vec2 uv, float z, float lod) {
  vec3 h = textureLod(uUwCurv, uv, lod).xyz;
  mat2 J = mat2(1.0) + z * mat2(uUwFocusA.xy, uUwFocusA.zw) * mat2(h.x, h.y, h.y, h.z);
  return determinant(J);
}
// How far (m) a caustic line spreads at depth z: the sun's disc (0.4 degrees
// across in water), small-angle forward scattering by the suspended sand,
// and a floor: even a few centimetres of surf water carry enough sand, and
// the swash enough bubbles, that its caustics are never hairlines.
float uw_causticWidth(float z) { return 0.012 + 0.007 * z + 0.012 * z; }
// 1 / |det| averaged over w metres where det changes by g per metre: the
// fold's 1 / x profile through a box of half-height u in det (L is its
// integral, floored at 0.06 so the fold itself stays finite). Two boxes,
// w and w / 3 wide, make a peaked kernel: a soft band, not a flat tube.
float uw_L(float x) { return x < 0.06 ? x / 0.06 : 1.0 + log(x / 0.06); }
float uw_box(float a, float u) {
  return a < u ? (uw_L(u + a) + uw_L(u - a)) / (2.0 * u) : (uw_L(a + u) - uw_L(a - u)) / (2.0 * u);
}
float uw_focusSoft(float det, float g, float w) {
  float a = abs(det), u = max(0.5 * g * w, 1e-4);
  return min(0.5 * (uw_box(a, u) + uw_box(a, u / 3.0)), 9.0);
}
float uw_focusBin(float z) { return clamp(log2(max(z, 0.03) / 0.03) / 0.321928, 0.0, 31.0); }   // 1.25x per bin
float uw_focusLod(float blur) { return log2(max(blur / uUwCurvTile.w, 1.0)); }
vec2 uw_focusUv(vec2 xz, float z) { return (xz + uUwFocusO * z - uUwCurvTile.xy) / uUwCurvTile.z; }
// Fades the focus out toward the tile's edges, over a round footprint (a
// disc inscribed in the tile, faded across its outer 45 %): a square fade
// leaves the tile's straight edges and corners visible through the water.
float uw_focusEdge(vec2 uv) { return 1.0 - smoothstep(0.27, 0.49, length(uv - 0.5)); }
vec2 uw_focusMean(float z) { return texture(uUwFocusMean, vec2((uw_focusBin(z) + 0.5) / 32.0, 0.5)).rg; }

// The shafts' soft focus at xz, z metres under the surface, mean 1.
float uw_focusShaft(vec2 xz, float z) {
  vec2 uv = uw_focusUv(xz, z);
  float w = uw_focusEdge(uv);
  if (w <= 0.0) return 1.0;
  float I = uw_focusSoft(uw_focusDet(uv, z, UW_SHAFT_LOD), 0.0, 0.0);
  return mix(1.0, I / max(uw_focusMean(z).g, 0.2), w);
}
`,df=`
uniform sampler2D uUwPatch;   // d2h/dx2, d2h/dxdz, d2h/dz2, h over uUwPatchSize, tiled
uniform float uUwPatchSize;
uniform float uUwWindDir;
uniform float uUwCausticGain;  // the layers' curvature for the caustics
uniform float uUwSlopeGain;    // and their slope for the surface seen from below

const vec3 UW_LAYER_ANG = vec3(0.0, 2.2, 4.1);
const vec3 UW_LAYER_SCALE = vec3(1.0, 0.61, 1.7);
const vec3 UW_LAYER_SPEED = vec3(0.31, 0.24, 0.42);
const vec3 UW_LAYER_GAIN = vec3(1.0, 1.0, 0.7);

float uw_gust(vec2 p, float t) { return 0.55 + 0.9 * vnoise3(vec3(p * 0.045 + vec2(0.0, 0.5 * t), 4.0)); }

// Layer i at p: h(p) = s * patch(R (p - v t) / s). Its patch uv, rotation R.
vec2 uw_layerUv(int i, vec2 p, float t, out mat2 R) {
  float ang = UW_LAYER_ANG[i];
  float c = cos(ang), sn = sin(ang);
  R = mat2(c, sn, -sn, c);
  float va = uUwWindDir + ang * 0.3;
  vec2 v = UW_LAYER_SPEED[i] * vec2(sin(va), -cos(va));
  return R * (p - v * t) / (UW_LAYER_SCALE[i] * uUwPatchSize);
}

// Curvature (d2h/dx2, d2h/dxdz, d2h/dz2) of the layers: R^T H R / s each.
vec3 uw_wavesHessian(vec2 p, float t) {
  vec3 acc = vec3(0.0);
  for (int i = 0; i < 3; i++) {
    mat2 R;
    vec3 h = texture(uUwPatch, uw_layerUv(i, p, t, R)).xyz;
    mat2 H = transpose(R) * mat2(h.x, h.y, h.y, h.z) * R;
    acc += UW_LAYER_GAIN[i] / UW_LAYER_SCALE[i] * vec3(H[0][0], H[0][1], H[1][1]);
  }
  return acc * uUwCausticGain * uw_gust(p, t);
}

// Slope of the layers, filtered to footprint fp (m).
vec2 uw_wavesSlope(vec2 p, float t, float fp) {
  vec2 acc = vec2(0.0);
  float texel = uUwPatchSize / float(textureSize(uUwPatch, 0).x);
  for (int i = 0; i < 3; i++) {
    mat2 R;
    vec2 uv = uw_layerUv(i, p, t, R);
    float tw = texel * UW_LAYER_SCALE[i];
    float lod = log2(max(fp / tw, 1.0));
    float d = exp2(lod) / float(textureSize(uUwPatch, 0).x);
    vec2 g = vec2(textureLod(uUwPatch, uv + vec2(d, 0.0), lod).w - textureLod(uUwPatch, uv - vec2(d, 0.0), lod).w,
                  textureLod(uUwPatch, uv + vec2(0.0, d), lod).w - textureLod(uUwPatch, uv - vec2(0.0, d), lod).w)
           / (2.0 * d * uUwPatchSize);
    acc += UW_LAYER_GAIN[i] * (transpose(R) * g);
  }
  return acc * uUwSlopeGain * uw_gust(p, t);
}
`,Bx=`
varying vec2 vUv;
void main() {
  vUv = position.xy * 0.5 + 0.5;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}`,uf=Ga+St+`
uniform float uUwPatchSize;   // m
uniform float uUwWindDir;     // radians, direction the ripples run (x = sin, z = -cos)
varying vec2 vUv;

void main() {
  vec2 p = vUv * uUwPatchSize;
  float kq = 6.28319 / uUwPatchSize;
  vec4 acc = vec4(0.0);
  for (int i = 0; i < 96; i++) {
    float k = 1.5 * kq * pow(90.0 / (1.5 * kq), (float(i) + hash3i(ivec3(i, 11, 0))) / 96.0);
    float th = uUwWindDir + (hash3i(ivec3(i, 12, 0)) - 0.5) * 4.4;
    vec2 kv = round(k * vec2(sin(th), -cos(th)) / kq) * kq;
    float kk = length(kv);
    if (kk < 0.5 * kq) continue;
    float a = 0.05 * pow(kk / 10.0, -0.75) / kk;
    float s = a * sin(dot(kv, p) + 6.28319 * hash3i(ivec3(i, 13, 0)));
    acc += vec4(-s * vec3(kv.x * kv.x, kv.x * kv.y, kv.y * kv.y), s);
  }
  gl_FragColor = acc;
}
`,ff=Ga+St+to+df+`
uniform float uWaveTime;
uniform vec4 uUwCurvTile;
varying vec2 vUv;

void main() {
  vec2 p = uUwCurvTile.xy + vUv * uUwCurvTile.z;
  vec3 h = uw_wavesHessian(p, uWaveTime);
  // The ripple sim, by central differences of its slopes.
  float w = rippleWeight(p, vec2(0.0), vec2(0.0));
  if (w > 0.0) {
    vec2 uv = (p - uRippleTile.xy) / uRippleTile.z;
    float e = 1.0 / float(textureSize(uRippleTex, 0).x);
    vec2 sx = textureLod(uRippleTex, uv + vec2(e, 0.0), 0.0).yz - textureLod(uRippleTex, uv - vec2(e, 0.0), 0.0).yz;
    vec2 sz = textureLod(uRippleTex, uv + vec2(0.0, e), 0.0).yz - textureLod(uRippleTex, uv - vec2(0.0, e), 0.0).yz;
    h += w * vec3(sx.x, 0.5 * (sx.y + sz.x), sz.y) / (2.0 * e * uRippleTile.z);
  }
  gl_FragColor = vec4(h, 1.0);
}
`,so=Bx,pf=Ga+T0+`
void main() {
  float z = 0.03 * exp2(floor(gl_FragCoord.x) * 0.321928);
  float w = uw_causticWidth(z);
  float lod = uw_focusLod(w);
  // The seabed's (r) as the caustic pass shades it, its blur from the slope
  // of det between neighbouring texels; the shafts' (g).
  float du = exp2(floor(lod)) / float(textureSize(uUwCurv, 0).x);
  float dm = du * uUwCurvTile.z;
  vec2 acc = vec2(0.0);
  // 1 / |det| is heavy-tailed (sparse bright lines): 144 samples
  // averaged to well under its mean (the caustics came out ~1.5x too bright
  // on average); 1024 settle it.
  for (int j = 0; j < 32; j++) for (int i = 0; i < 32; i++) {
    vec2 uv = 0.1 + 0.8 * (vec2(float(i), float(j)) + vec2(0.31, 0.67)) / 32.0;
    float d0 = uw_focusDet(uv, z, lod);
    vec2 g = vec2(uw_focusDet(uv + vec2(du, 0.0), z, lod), uw_focusDet(uv + vec2(0.0, du), z, lod)) - d0;
    acc += vec2(uw_focusSoft(d0, length(g) / dm, w), uw_focusSoft(uw_focusDet(uv, z, UW_SHAFT_LOD), 0.0, 0.0));
  }
  gl_FragColor = vec4(acc / 1024.0, 0.0, 1.0);
}
`,mf=Ga+Sa+Ks+T0+`
uniform sampler2D tDepth;   // a copy of the scene's depth so far
uniform mat4 uProjInv;
uniform mat4 uCamWorld;
uniform vec3 uSunDir;
uniform vec3 uSunColor;
uniform vec2 uRes;
uniform float uFarOk;       // 1: also beyond the surface tile (camera under water)
uniform sampler2D uUwEnvMargin;   // ripple environment: water margin d (m, > 0 wet) in .x
uniform vec3 uCamPos;

void main() {
  vec2 uv = gl_FragCoord.xy / uRes;
  float dz = texture(tDepth, uv).r;
  if (dz >= 1.0) discard;
  vec4 v = uProjInv * vec4(uv * 2.0 - 1.0, dz * 2.0 - 1.0, 1.0);
  vec3 vp = v.xyz / v.w;
  vec3 X = (uCamWorld * vec4(vp, 1.0)).xyz;
  vec2 tu = (X.xz - uUwEnvTile.xy) / uUwEnvTile.z;
  bool inTile = uUwEnvTile.w > 0.5 && all(greaterThan(tu, vec2(0.0))) && all(lessThan(tu, vec2(1.0)));
  if (!inTile && uFarOk < 0.5) discard;
  // Only under water: below the surface the tile holds, where the wave
  // model has water (its margin; dry ground stores the surface 2 cm under
  // the model's ground, which behind the beach is a placeholder far above
  // the bluff), fading in over the first centimetre, and out 15-30 m from
  // the camera, where caustics are sub-pixel shimmer.
  float z = uw_surfaceTrue(X.xz) - X.y;
  vec4 envA = inTile ? texture(uUwEnvMargin, tu) : vec4(1.0, 0.0, 0.0, 0.0);   // margin, velocity, turbulence
  float foam = inTile ? texture(uUwEnv, tu).y : 0.0;
  float wet = smoothstep(0.0, 0.01, envA.x);
  float near = 1.0 - smoothstep(15.0, 30.0, length(X - uCamPos));
  // Above the water the caustics end with the tile: fade them out over a
  // round footprint inside it, or the tile's square edge shows through the
  // water as a line that steps whenever the tile recentres.
  float edge = uFarOk > 0.5 ? 1.0 : 1.0 - smoothstep(0.3, 0.49, length(tu - 0.5));
  // Focusing needs depth: a surface curved over centimetres focuses the sun
  // some tens of centimetres down, so a film of swash, the run-up's last
  // centimetres or a puddle shows the plain lit sand, and the pattern grows
  // in over the first 25 cm. Foam and turbulent water (the swash sheet, the
  // bore) are smooth or broken, not rippled: they focus little either.
  float depthC = smoothstep(0.03, 0.25, z);
  float calm = (1.0 - smoothstep(0.1, 0.6, foam)) * (1.0 - 0.7 * smoothstep(0.1, 0.6, envA.w));
  float mask = depthC * calm * wet * near * edge;
  if (mask <= 0.0) discard;
  // Footprint of the pixel on the ground. The sun's disc and the turbid
  // water spread each caustic line over uw_causticWidth(z): the curvature
  // map is read blurred over that width (waves shorter than it make no
  // lines there), and the fold's 1 / det is floored where det changes by
  // less than its own value across it.
  // det, its slope and the blur are found exactly as UW_FOCUS_MEAN_FRAG
  // finds them (from neighbouring texels at the same mip, not from the
  // pixel's derivatives), so dividing by that mean leaves the caustics'
  // average at 1: they redistribute the sun, not add to it. (With the
  // pixel's own blur and slope the mean came out near 2, a brighter patch.)
  float fp = length(fwidth(X));
  float cw = uw_causticWidth(z);
  float lod = uw_focusLod(cw);
  vec2 fuv = uw_focusUv(X.xz, z);
  float det = uw_focusDet(fuv, z, lod);
  float du = exp2(floor(lod)) / float(textureSize(uUwCurv, 0).x);
  vec2 gd = vec2(uw_focusDet(fuv + vec2(du, 0.0), z, lod), uw_focusDet(fuv + vec2(0.0, du), z, lod)) - det;
  float g = length(gd) / (du * uUwCurvTile.z);
  float I = mix(1.0, uw_focusSoft(det, g, cw) / max(uw_focusMean(z).r, 0.2), uw_focusEdge(fuv));
  // Caustics fade to their mean where a pixel spans more than a line's
  // width or two (the pattern's lines are 1-3 cm): smaller, they shimmer.
  float fade = 1.0 - smoothstep(0.6 * cw + 0.01, 2.5 * cw + 0.03, fp);
  // Only the sun's share of the light focuses.
  vec3 Esky = uw_skyE();
  float es = dot(uSunColor, vec3(0.2126, 0.7152, 0.0722)) * max(uSunDir.y, 0.0);
  float share = es / (es + dot(Esky, vec3(0.2126, 0.7152, 0.0722)) + 1e-4) * cloudShadow(X);
  gl_FragColor = vec4(vec3(1.0 + uUwFocusContrast * mask * share * fade * (I - 1.0)), 1.0);
}
`,vf=Ga+Ks+`
uniform sampler2D tDepth;   // a copy of the scene's depth so far
uniform mat4 uProjInv;
uniform mat4 uCamWorld;
uniform vec3 uCamPos;
uniform vec2 uRes;

void main() {
  vec2 uv = gl_FragCoord.xy / uRes;
  float dz = texture(tDepth, uv).r;
  if (dz >= 1.0) discard;
  vec4 v = uProjInv * vec4(uv * 2.0 - 1.0, dz * 2.0 - 1.0, 1.0);
  vec3 X = (uCamWorld * vec4(v.xyz / v.w, 1.0)).xyz;
  float z = uw_surfaceTrue(X.xz) - X.y;
  // Outside the surface tile only ground under the tide is surely under
  // water (the swash band above it comes and goes).
  vec2 tu = (X.xz - uUwEnvTile.xy) / uUwEnvTile.z;
  float inTile = uUwEnvTile.w * (1.0 - smoothstep(0.3, 0.45, length(tu - 0.5)));
  z *= mix(smoothstep(uUwTide + 0.05, uUwTide - 0.15, X.y), 1.0, inTile);
  if (z <= 0.0) discard;
  vec3 V = normalize(uCamPos - X);
  float cosT = sqrt(max(1.0 - (1.0 - V.y * V.y) / 1.77, 0.0));
  vec3 tau = wv_columnTau(z, cosT);
  vec3 f = tau / max(wv_columnMean(tau), 1e-4);
  gl_FragColor = vec4(mix(vec3(1.0), min(f, vec3(3.0)), smoothstep(0.0, 0.02, z)), 1.0);
}
`,R0=Ga+St+Sa+to+Ks+df+Os+`
uniform vec3 uSunDir;
uniform vec3 uSunColor;
uniform float uSkyFlip;
uniform float uWaveTime;
uniform sampler2D uUwHorizon;   // per azimuth from the camera: tan of the land's elevation, its distance (m)
varying vec3 vWorld;
varying vec4 vUnder;   // slope x, z of the swell and wind waves, roller, water depth (m)

// The land above the water in direction d (from the air side), if it rises
// above d there: its radiance in .rgb and coverage in .a.
vec4 uw_land(vec3 d, vec3 Esky, float fp) {
  float u = fract(atan(d.x, -d.z) / 6.28319);
  vec2 hz = texture(uUwHorizon, vec2(u, 0.5)).xy;
  float tanE = d.y / max(length(d.xz), 1e-4);
  float a = 1.0 - smoothstep(-0.004, 0.004, tanE - hz.x);
  if (a <= 0.0) return vec4(0.0);
  // Slopes facing the camera, lit by the low sun and the sky, hazed with
  // distance toward the sky at the horizon.
  vec3 n = normalize(vec3(-d.x, 0.7, -d.z));
  vec3 lit = vec3(0.1, 0.1, 0.08) / 3.14159 * (uSunColor * max(dot(n, normalize(uSunDir)), 0.0) + Esky / 0.93 * 0.6);
  return vec4(lit, a * exp(-hz.y / 9000.0));
}

void main() {
  if (vUnder.w <= 0.0) discard;
  vec2 p = vWorld.xz;
  float t = uWaveTime;
#ifdef OCEAN_NEAR
  if (wv_nearR(p) > WV_NEAR_RD) discard;
#else
  if (uNearPatch.w > 0.5 && wv_nearR(p) < WV_NEAR_R1) discard;   // the near patch draws it
#endif
  // Only a ray that starts under the water sees the surface from below.
  // This pixel's ray starts at the near plane; where that point is above
  // the surface (the one the composite tests, uw_surfaceTrue), a back face
  // here is the far side of a wave, or, with the eye in a trough just above
  // the water, the far field, whose swell the grid flattens to the mean
  // level above the eye: left out, so the composite need not paint over it.
  // (A whole-camera test, the eye more than 25 cm above the water, kept them
  // within that margin, and the composite covered them with the sky
  // mirrored flat.)
  vec3 I = normalize(vWorld - cameraPosition);
  vec3 fwd = -vec3(viewMatrix[0][2], viewMatrix[1][2], viewMatrix[2][2]);
  vec3 Pn = cameraPosition + I * (uUwNear / max(dot(I, fwd), 1e-3));
  vec2 dpx = dFdx(p), dpy = dFdy(p);
  float fp = max(length(dpx), length(dpy));
  if (Pn.y > uw_surfaceTrue(Pn.xz)) discard;
  // Slope: swell and wind waves from the vertices, the short waves (those
  // the footprint resolves; the rest roughen the sun's image) and the
  // ripple sim per pixel.
  vec2 slope = vUnder.xy + uw_wavesSlope(p, t, fp);
  float var = 0.0015 + 0.006 * smoothstep(0.005, 0.08, fp);
  slope += rippleSample(p, dpx, dpy).yz;
  vec3 N = normalize(vec3(-slope.x, 1.0, -slope.y));
  vec3 Esky = uw_skyE();

  // The water below, as the surface reflects it: the seabed through the
  // water, and the water's own light.
  vec3 R = reflect(I, N);
  R.y = min(R.y, -0.02);
  R = normalize(R);
  float tb = vUnder.w / -R.y;
  vec3 Ed = uUwSun * -uUwSunDir.y + Esky;
  vec3 bed = vec3(0.2, 0.18, 0.14) / 3.14159 * Ed * exp(-uUwKd * vUnder.w * 1.2);
  vec3 below = bed * exp(-uUwC * tb) + uw_inscatter(R, 0.05, tb, Esky);

  // Out through the surface: Fresnel on the air side (reciprocity), zero
  // past the critical angle.
  vec3 T = refract(I, -N, 1.333);
  vec3 col = below;
  if (dot(T, T) > 0.0) {
    float ct = max(dot(T, N), 0.0);
    float F = 0.02 + 0.98 * pow(1.0 - ct, 5.0);
    vec3 d = T;
    d.y = max(d.y, 0.002);
    d = normalize(d);
    vec3 sky = textureLod(uSkyCube, vec3(uSkyFlip * d.x, d.y, d.z), 0.0).rgb;
    vec4 land = uw_land(d, Esky, fp);
    sky = mix(sky, land.rgb, land.a);
    // The sun: its half-degree disc, spread by the slopes the pixel cannot
    // resolve, behind the clouds' shadow.
    vec3 L = normalize(uSunDir);
    float w2 = 2.2e-5 + 4.0 * var;
    float c2 = max(2.0 * (1.0 - dot(d, L)), 0.0);
    vec3 sun = uSunColor * cloudShadow(vWorld) * exp(-c2 / w2) / (3.14159 * w2);
    // Under the Moon the sky pass caps the disc as displayed
    // (MOON_DISPLAY_MAX, passes.glsl.js); without a cap the bloom makes a
    // blown disc many degrees wide. Here the disc is spread over the patch
    // of surface the waves refract it through, so the whole patch is scaled
    // until its brightest point meets that cap (uUwDiscMax): it stays a glow
    // that falls off from its centre. The sky cube's own blurred Moon is held
    // to the same cap. By day uUwDiscMax is very large and nothing changes.
    float peak = max(sun.r, max(sun.g, sun.b)) * exp(c2 / w2);
    sun *= min(1.0, uUwDiscMax / max(peak, 1e-9));
    col = mix((min(sky, vec3(uUwDiscMax)) + min(sun, vec3(30000.0))) * 1.777, below, F);
  }

  // Whitewater seen from below: aerated water glowing with the light it
  // lets through.
  float roller = vUnder.z;
  if (roller > 0.01) {
    float n = vnoise3(vec3(p * 1.3, t * 0.5)) * 0.6 + vnoise3(vec3(p * 3.7, t * 0.8)) * 0.4;
    float cov = smoothstep(0.3, 0.7, roller * (0.6 + 0.8 * n));
    vec3 Eair = uSunColor * max(uSunDir.y, 0.0) + Esky / 0.93;
    col = mix(col, Eair * 0.3 / 3.14159, cov);
  }
  // Alpha 2 marks the surface seen from below for the water composite.
  gl_FragColor = vec4(col, 2.0);
}
`,gf=Ga+Ks+T0+`
uniform sampler2D uUwEnvMargin;
uniform sampler2D tColor;
uniform sampler2D tDepth;
uniform mat4 uProjInv;
uniform mat4 uCamWorld;
uniform vec3 uCamPos;
uniform float uNear;
uniform float uFar;
uniform float uSubmerged;   // 1: every pixel is under water
uniform float uShafts;      // shaft gain (0 = none)
uniform float uSkyFlip;
varying vec2 vUv;

float ign(vec2 p) { return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }

void main() {
  vec2 ndc = vUv * 2.0 - 1.0;
  vec4 vp = uProjInv * vec4(ndc, -1.0, 1.0);
  vec3 vdir = normalize(vp.xyz / vp.w);
  vec3 rd = normalize(mat3(uCamWorld) * vdir);
  float tNear = uNear / -vdir.z;
  vec3 Pn = uCamPos + rd * tNear;
  // How far under the surface the ray starts, in pixels: the surface as
  // drawn, short waves and ripples included (the near patch's), so the
  // meniscus follows it across the lens.
  float under = uw_surfaceTrue(Pn.xz) - Pn.y;
  float px = under / max(fwidth(under), 1e-7);

  float dz = texture(tDepth, vUv).r;
  float tHit = dz < 1.0 ? ((uNear * uFar) / ((uFar - uNear) * dz - uFar)) / vdir.z : 1e4;
  float d = max(tHit - tNear, 0.0);
  vec4 C4 = texture(tColor, vUv);
  vec3 C = C4.rgb;
  float zb = 0.0;
  if (dz < 1.0) {
    // The seabed was lit as if in air: dim it by the water above it.
    vec3 X = uCamPos + rd * tHit;
    zb = uw_surfaceTrue(X.xz) - X.y;
    C *= wv_bedLight(zb);
  }
  vec3 Esky = uw_skyE();
  // In the air: the water drawn from above, whose surface is the one
  // tested here, already shows.
  if (uSubmerged < 0.5 && px < -2.5) discard;
  float z0 = max(uw_surfaceTrue(uCamPos.xz) - uCamPos.y, 0.0);
  vec3 col = C * wv_beam(d) + uw_inscatter(rd, z0, d, Esky);

  // One representative sample of the churn in the first metres of
  // the sightline. Fade the plume with depth and at the tile border.
  vec3 sampleP = uCamPos + rd * (tNear + min(0.5 * d, 1.2));
  vec2 uvBed = (sampleP.xz - uUwEnvTile.xy) / uUwEnvTile.z;
  float edgeDist = max(abs(uvBed.x - 0.5), abs(uvBed.y - 0.5));
  if (uUwEnvTile.w > 0.5 && edgeDist < 0.48) {
    vec2 env = textureLod(uUwEnv, uvBed, 0.0).xy;
    float churn = textureLod(uUwEnvMargin, uvBed, 0.0).w;
    float z = max(env.x - sampleP.y, 0.0);
    float air = clamp(0.8 * env.y + churn, 0.0, 1.0) * (1.0 - smoothstep(0.35, 0.48, edgeDist));
    float opacity = 1.0 - exp(-air * uUwC.g * min(d, 2.5) * 2.0 * exp(-1.6 * z));
    vec3 cloud = (Esky + uUwSun * max(-uUwSunDir.y, 0.0)) * exp(-uUwKd * z) * vec3(0.09, 0.12, 0.11);
    col = mix(col, cloud, opacity);
  }

  // Shafts: the beam's in-scattering again, focused by the surface along
  // the first metres of the ray (the mean is already in uw_inscatter).
  float ps = uw_hg(dot(rd, -uUwSunDir), 0.9);
  if (uUwFocusContrast > 0.0 && uShafts > 0.0 && ps > 0.02) {
    vec3 Ks = uUwKd / max(-uUwSunDir.y, 0.2);
    float len = min(d, 10.0);
    // At the split view the sky, surface and water are all being drawn.
    // Retain the jittered integration, with fewer taps near the waterline.
    int N = uSubmerged < 0.5 ? 6 : 12;
    float ds = len / float(N);
    float j = ign(gl_FragCoord.xy);
    vec3 acc = vec3(0.0);
    for (int i = 0; i < N; i++) {
      float s = (float(i) + j) * ds;
      vec3 P = uCamPos + rd * (tNear + s);
      float z = max(uUwLevel - P.y, 0.0);
      float f = max(uw_focusShaft(P.xz, z) - 1.0, -0.6);
      acc += f * exp(-Ks * z - uUwC * s);
    }
    vec3 col0 = col;
    col += uUwFocusContrast * uShafts * uUwB * uUwSun * 0.8 * ps * smoothstep(0.02, 0.06, ps) * acc * ds;
    // Looking straight up the beam every sample of the ray maps to nearly
    // the same point of the surface, so a spot the waves spread left a black
    // hole beside the sun: the shafts darken the water by at most a third.
    col = max(col, 0.67 * col0);
  }

  col *= uw_grad(uCamPos);

  // The meniscus: the water climbing the lens leaves a dark band along the
  // line, lit by a thin bright rim of sky caught in its curve on the air
  // side.
  float a = 1.0;
  if (uSubmerged < 0.5) {
    float band = 1.0 - smoothstep(0.0, 3.0, abs(px - 0.5));
    float rim = exp(-(px + 1.8) * (px + 1.8) / 0.8);
    vec3 skyH = textureLod(uSkyCube, normalize(vec3(uSkyFlip * rd.x, 0.05, rd.z)), 2.0).rgb;
    col = col * (1.0 - 0.75 * band) + 0.6 * rim * skyH;
    if (px < 0.0) { a = max(band * 0.75, rim); col = 0.6 * rim * skyH; }
  }
  gl_FragColor = vec4(col, a);
}
`,xf=Ga+Ks+`
attribute vec4 aSeed;        // position in the box (0..1), size and brightness
uniform float uTime;
uniform float uBox;          // edge of the box that wraps around the camera (m)
uniform vec2 uSway;          // orbital sway direction (x, z) times its amplitude (m)
uniform float uSwayW;        // its angular frequency (1/s)
varying vec3 vCol;
varying float vDist;

void main() {
  vec3 p = aSeed.xyz * uBox;
  p.y -= 0.015 * uTime * (0.5 + aSeed.w);
  p.xz += uSway * sin(uSwayW * uTime + p.x * 0.05);
  p += 0.04 * sin(vec3(1.3, 0.9, 1.1) * uTime + aSeed.zxy * 37.0);
  p -= uBox * floor((p - cameraPosition) / uBox + 0.5);
  float surf = uw_surfaceTrue(p.xz);
  vec4 mv = viewMatrix * vec4(p, 1.0);
  vDist = -mv.z;
  vec3 rd = normalize(p - cameraPosition);
  float z = max(surf - p.y, 0.0);
  vec3 Esky = uw_skyE();
  vec3 Ks = uUwKd / max(-uUwSunDir.y, 0.2);
  float ps = 0.8 * uw_hg(dot(rd, -uUwSunDir), 0.8) + 0.2 / 12.566;
  vCol = (uUwSun * exp(-Ks * z) * ps + Esky * exp(-uUwKd * z) * 0.12) * exp(-uUwC * vDist) * (0.3 + aSeed.w);
  vCol *= uw_grad(cameraPosition);
  gl_Position = projectionMatrix * mv;
  gl_PointSize = clamp(1.0 + 9.0 * aSeed.w / max(vDist, 0.3), 1.0, 6.0);
  if (p.y > surf || vDist < 0.35) gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
}
`,wf=Ga+`
uniform sampler2D tDepth;
uniform vec2 uRes;
uniform float uNear;
uniform float uFar;
varying vec3 vCol;
varying float vDist;

void main() {
  float dz = texture(tDepth, gl_FragCoord.xy / uRes).r;
  float zScene = dz < 1.0 ? -(uNear * uFar) / ((uFar - uNear) * dz - uFar) : 1e4;
  if (vDist > zScene) discard;
  vec2 q = gl_PointCoord * 2.0 - 1.0;
  float r = dot(q, q);
  if (r > 1.0) discard;
  gl_FragColor = vec4(vCol * (1.0 - r) * 2.0, 0.0);
}
`,bf=Ga+St+`
#define UW_DROPS 18
uniform sampler2D tDiffuse;
uniform float uAge;      // s since the lens left the water
uniform float uSeed;
uniform vec2 uAspect;    // (width / height, 1)
uniform vec4 uDrops[UW_DROPS];   // centre (x in 0..aspect, y in 0..1), radius, opacity
uniform vec4 uTrails[UW_DROPS];  // where its trail starts (x, y), width, opacity
varying vec2 vUv;

void main() {
  vec2 uv = vUv;
  vec2 q = uv * uAspect;
  // The draining sheet: a wavy refraction whose lower edge falls off the lens.
  float edge = 1.15 - 1.6 * uAge;
  float sheet = smoothstep(edge - 0.05, edge + 0.08, uv.y) * (1.0 - smoothstep(0.6, 1.2, uAge));
  vec2 off = sheet * 0.012 * vec2(vnoise3(vec3(q * 7.0, uAge * 3.0 + uSeed)) - 0.5, vnoise3(vec3(q * 7.0 + 9.0, uAge * 3.0)) - 0.5);
  float shade = 1.0 - 0.15 * sheet;
  for (int i = 0; i < UW_DROPS; i++) {
    vec4 d = uDrops[i];
    if (d.w <= 0.0) continue;
    // Its trail: a thin wet smear from where it started running.
    vec4 tr = uTrails[i];
    if (tr.w > 0.0) {
      vec2 a = tr.xy, b = d.xy, ab = b - a;
      float h = clamp(dot(q - a, ab) / max(dot(ab, ab), 1e-8), 0.0, 1.0);
      vec2 dv = (q - a - ab * h) / tr.z;
      float w = exp(-dot(dv, dv)) * tr.w * h;
      off += dv * tr.z * 0.15 * w / uAspect;
      shade *= 1.0 - 0.06 * w;
    }
    vec2 dq = (q - d.xy) / d.z;
    float d2 = dot(dq, dq);
    if (d2 < 1.0) {
      // A small ball lens: the view behind it flipped and squeezed, a dark
      // rim where it bends light away, a glint of sky near its top.
      float hh = sqrt(1.0 - d2);
      off += (-dq * d.z * 1.6 * hh - (q - d.xy) * 0.6) * d.w / uAspect;
      float rim = smoothstep(0.55, 1.0, d2);
      shade *= mix(1.0, (0.92 + 0.2 * hh) * (1.0 - 0.45 * rim), d.w);
      vec2 gq = dq - vec2(-0.3, 0.45);
      shade += d.w * 0.5 * exp(-dot(gq, gq) / 0.02);
    }
  }
  vec3 col = texture(tDiffuse, uv + off).rgb;
  gl_FragColor = vec4(col * shade, 1.0);
}
`,yf=Ga+`
uniform sampler2D uHeightMap;
uniform vec4 uHeightBounds;   // x0, z0, x1, z1
uniform vec3 uCamPos;
uniform float uUwLevel;   // the water level: the land is seen from the surface, and only what stands above it
void main() {
  float az = (floor(gl_FragCoord.x) + 0.5) / 128.0 * 6.28319;
  vec2 dir = vec2(sin(az), -cos(az));
  float best = -1.0, dist = 1e4;
  float t = 10.0;
  for (int i = 0; i < 64; i++) {
    vec2 p = uCamPos.xz + dir * t;
    vec2 uv = (p - uHeightBounds.xy) / (uHeightBounds.zw - uHeightBounds.xy);
    if (any(lessThan(uv, vec2(0.0))) || any(greaterThan(uv, vec2(1.0)))) break;
    float h = textureLod(uHeightMap, uv, 0.0).r - t * t / 1.27e7;
    // (Seabed shallower than a submerged camera is not land: as land it put a
    // dark fringe at the window's rim beside the sun.)
    float e = (h - uUwLevel) / t;
    if (h > uUwLevel + 0.05 && e > best) { best = e; dist = t; }
    t *= 1.12;
  }
  gl_FragColor = vec4(best, dist, 0.0, 1.0);
}
`,_f=Ga+Ks+`
uniform vec3 uCamPos;
uniform float uReach;   // m around the camera to sample
void main() {
  // The second pixel fits a plane over a swimmer-sized ring. Use the
  // ocean surface without the lens tile's short ripples. For eight evenly
  // spaced samples the sum of squared offsets per axis is 4 * radius\xB2.
  if (gl_FragCoord.x > 1.0) {
    const float radius = 1.0;
    float sum = 0.0;
    vec2 slope = vec2(0.0);
    for (int i = 0; i < 8; i++) {
      float a = float(i) * 0.7853981634;
      vec2 dir = vec2(cos(a), sin(a));
      float y = uw_surfaceAt(uCamPos.xz + radius * dir);
      sum += y;
      slope += y * dir;
    }
    gl_FragColor = vec4(sum / 8.0, slope / (4.0 * radius), 1.0);
    return;
  }
  float c = uw_surfaceTrue(uCamPos.xz);
  float lo = c, hi = c;
  for (int i = 0; i < 8; i++) {
    float a = float(i) * 0.785398;
    float s = uw_surfaceTrue(uCamPos.xz + uReach * vec2(cos(a), sin(a)));
    lo = min(lo, s); hi = max(hi, s);
  }
  gl_FragColor = vec4(c, lo, hi, uUwEnvTile.w);
}
`;var Gx=2.5,Xs=1.333,Ef=new $.Vector3(.42,.42,.4);function Ox(a,e){let t=$.MathUtils.smoothstep;return t(e,1,2)*(1-t(e,3,6))*(1-t(a,1.2,2.2))}var Sf={high:{curv:1024,particles:5e3},medium:{curv:768,particles:3500},low:{curv:512,particles:2e3}},hn=28,Tf=60,Ix=.3,A0=7,M0=18,Ux=6,Vx=.1,Rf=new $.BufferGeometry;Rf.setAttribute("position",new $.Float32BufferAttribute([-1,-1,0,3,-1,0,-1,3,0],3));var ka=new $.OrthographicCamera(-1,1,1,-1,0,1);function Vo(a){let e=new $.Mesh(Rf,a);return e.frustumCulled=!1,e}function C0(a,e,t,o){let s=Math.hypot(e,1,t),r=-e/s,i=1/s,n=-t/s,l=-a.x,h=-a.y,c=-a.z,u=1/Xs,d=r*l+i*h+n*c,f=1-u*u*(1-d*d),p=u*d+Math.sqrt(Math.max(f,0)),m=u*l-p*r,v=u*h-p*i,x=u*c-p*n;return o[0]=m/-v,o[1]=x/-v,o}function Af({renderer:a,scene:e,camera:t,ocean:o,near:s,ripples:r,waveField:i,sceneTarget:n,land:l,quality:h="high"}){let c=Sf[h]||Sf.high,u=o.material.uniforms,d={uUwC:u.uUwC,uUwB:{value:Ef.clone()},uUwKd:u.uUwKd,uUwSun:{value:new $.Vector3},uUwSunDir:{value:new $.Vector3(0,-1,0)},uUwLevel:{value:0},uUwGradMax:{value:Ux},uUwTide:{value:0},uUwEnv:{value:r.env},uUwEnvTile:{value:new $.Vector4(0,0,1,0)},uUwLensRegion:{value:s.lensRegion},uUwLensTile:{value:s.lensTile},uDataAtlas:Lt.uniform,uSkyCube:U.uSkyCube,uSkyFlip:{value:1},uUwSkyLod:{value:6},uUwDiscMax:{value:1e9},uUwCurvTile:{value:new $.Vector4(0,0,hn,hn/c.curv)},uUwFocusA:{value:new $.Vector4(1,0,0,1)},uUwFocusO:{value:new $.Vector2}},f=new $.WebGLRenderTarget(512,512,{type:$.HalfFloatType,minFilter:$.LinearMipmapLinearFilter,magFilter:$.LinearFilter,wrapS:$.RepeatWrapping,wrapT:$.RepeatWrapping,generateMipmaps:!0,depthBuffer:!1});f.texture.name="underwater-wave-patch",d.uUwPatch={value:f.texture},d.uUwPatchSize={value:4},d.uUwWindDir={value:$e.WIND.toward*Math.PI/180};let p=1,m=.25;d.uUwFocusContrast={value:0},d.uUwCausticGain={value:p},d.uUwSlopeGain={value:m},d.uUwNear={value:.3};let v=new $.ShaderMaterial({name:"underwater-wave-patch",vertexShader:so,fragmentShader:uf,uniforms:d,depthTest:!1,depthWrite:!1,toneMapped:!1}),x=Vo(v),g=!1,w=new $.WebGLRenderTarget(c.curv,c.curv,{type:$.HalfFloatType,minFilter:$.LinearMipmapLinearFilter,magFilter:$.LinearFilter,generateMipmaps:!0,depthBuffer:!1});w.texture.name="underwater-curvature",d.uUwCurv={value:w.texture};let E=new $.ShaderMaterial({name:"underwater-curvature",vertexShader:so,fragmentShader:ff,uniforms:{...d,...Ha,uWaveTime:u.uWaveTime},depthTest:!1,depthWrite:!1,toneMapped:!1}),b=Vo(E),y=new $.WebGLRenderTarget(32,1,{type:$.FloatType,depthBuffer:!1});d.uUwFocusMean={value:y.texture};let S=new $.ShaderMaterial({name:"underwater-focus-mean",vertexShader:so,fragmentShader:pf,uniforms:d,depthTest:!1,depthWrite:!1,toneMapped:!1}),R=Vo(S),A=new $.WebGLRenderTarget(128,1,{type:$.FloatType,depthBuffer:!1});d.uUwHorizon={value:A.texture};let C=new $.ShaderMaterial({name:"underwater-horizon",vertexShader:so,fragmentShader:yf,uniforms:{uHeightMap:U.uHeightMap,uHeightBounds:U.uHeightBounds,uCamPos:{value:new $.Vector3},uUwLevel:d.uUwLevel},depthTest:!1,depthWrite:!1,toneMapped:!1}),H=Vo(C),D=new $.Vector3(1e9,0,0),G=new $.WebGLRenderTarget(2,1,{type:$.FloatType,depthBuffer:!1}),K=new $.ShaderMaterial({name:"underwater-probe",vertexShader:so,fragmentShader:_f,uniforms:{...d,uCamPos:{value:new $.Vector3},uReach:{value:.45}},depthTest:!1,depthWrite:!1,toneMapped:!1}),Z=Vo(K),ee=new Float32Array(8),V={height:0,dx:0,dz:0},W={pending:!1,valid:!1,c:0,lo:0,hi:0,at:new $.Vector3(1e9,0,0)},Y=new $.ShaderMaterial({name:"ocean-under",vertexShader:Oi,fragmentShader:R0,uniforms:{...u,...d},defines:{OCEAN_UNDER:""},side:$.BackSide}),q=new $.Mesh(Qh(h,Tf),Y);q.name="ocean-under",q.frustumCulled=!1,q.visible=!1,q.onBeforeRender=(...j)=>o.onBeforeRender(...j),e.add(q);let ue=new $.ShaderMaterial({name:"ocean-near-under",vertexShader:Ii,fragmentShader:R0,uniforms:{...u,...s.uniforms,...d},defines:{OCEAN_UNDER:"",OCEAN_NEAR:""},side:$.BackSide}),I=new $.Mesh(s.geometry,ue);I.name="ocean-near-under",I.frustumCulled=!1,I.visible=!1,I.onBeforeRender=(...j)=>o.onBeforeRender(...j),e.add(I);let L=new $.WebGLRenderTarget(1,1,{depthTexture:new $.DepthTexture(1,1,$.FloatType)});L.depthTexture.format=$.DepthFormat;let _=new $.Vector2(1,1),M={...d,tDepth:{value:L.depthTexture},uProjInv:{value:new $.Matrix4},uCamWorld:{value:new $.Matrix4},uSunDir:U.uSunDir,uSunColor:U.uSunColor,uCloudShadowMap:U.uCloudShadowMap,uCloudShadowMatrix:U.uCloudShadowMatrix,uRes:{value:_},uFarOk:{value:0},uUwEnvMargin:{value:r.envMargin},uCamPos:{value:new $.Vector3}},z=new $.ShaderMaterial({name:"underwater-caustics",vertexShader:so,fragmentShader:mf,uniforms:M,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,blending:$.CustomBlending,blendEquation:$.AddEquation,blendSrc:$.DstColorFactor,blendDst:$.ZeroFactor,blendSrcAlpha:$.ZeroFactor,blendDstAlpha:$.OneFactor}),P=Vo(z);P.name="underwater-caustics",P.renderOrder=-1e6,P.visible=!1;let k=!1,T=j=>{let ne=j.getRenderTarget();ne!==n||k||(j.copyTextureToTexture(n.depthTexture,L.depthTexture),j.setRenderTarget(ne),k=!0)};P.onBeforeRender=T,e.add(P);let F=new $.ShaderMaterial({name:"underwater-column-tint",vertexShader:so,fragmentShader:vf,uniforms:{...d,tDepth:M.tDepth,uProjInv:M.uProjInv,uCamWorld:M.uCamWorld,uCamPos:M.uCamPos,uRes:M.uRes},transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,blending:$.CustomBlending,blendEquation:$.AddEquation,blendSrc:$.DstColorFactor,blendDst:$.ZeroFactor,blendSrcAlpha:$.ZeroFactor,blendDstAlpha:$.OneFactor}),B=Vo(F);B.name="underwater-column-tint",B.renderOrder=-2e6,B.onBeforeRender=T,e.add(B);let N=new $.ShaderMaterial({name:"underwater-composite",vertexShader:so,fragmentShader:gf,uniforms:{...d,uUwEnvMargin:M.uUwEnvMargin,tColor:{value:null},tDepth:{value:null},uProjInv:M.uProjInv,uCamWorld:M.uCamWorld,uCamPos:{value:new $.Vector3},uNear:{value:.3},uFar:{value:1e3},uSubmerged:{value:0},uShafts:{value:1.4}},depthTest:!1,depthWrite:!1,toneMapped:!1,blending:$.CustomBlending,blendEquation:$.AddEquation,blendSrc:$.OneFactor,blendDst:$.OneMinusSrcAlphaFactor,blendSrcAlpha:$.OneFactor,blendDstAlpha:$.OneMinusSrcAlphaFactor}),te=Vo(N),J=new $.BufferGeometry;{let j=c.particles,ne=new Float32Array(j*4),_e=625341585,Ae=()=>(_e^=_e<<13,_e^=_e>>>17,_e^=_e<<5,(_e>>>0)/4294967296);for(let Ue=0;Ue<j*4;Ue++)ne[Ue]=Ae();for(let Ue=0;Ue<j;Ue++)ne[Ue*4+3]=Math.pow(ne[Ue*4+3],3);J.setAttribute("aSeed",new $.BufferAttribute(ne,4)),J.setAttribute("position",new $.BufferAttribute(new Float32Array(j*3),3))}let ae=new $.ShaderMaterial({name:"underwater-particles",vertexShader:xf,fragmentShader:wf,uniforms:{...d,tDepth:N.uniforms.tDepth,uRes:{value:new $.Vector2(1,1)},uNear:N.uniforms.uNear,uFar:N.uniforms.uFar,uTime:{value:0},uBox:{value:7},uSway:{value:new $.Vector2},uSwayW:{value:.6}},transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,blending:$.CustomBlending,blendEquation:$.AddEquation,blendSrc:$.OneFactor,blendDst:$.OneFactor}),me=new $.Points(J,ae);me.frustumCulled=!1;let ie=new $.Scene;ie.add(me);let ve=new $.ShaderMaterial({name:"underwater-lens",vertexShader:so,fragmentShader:bf,uniforms:{tDiffuse:{value:null},uAge:{value:0},uSeed:{value:1},uAspect:{value:new $.Vector2(1,1)},uDrops:{value:Array.from({length:M0},()=>new $.Vector4)},uTrails:{value:Array.from({length:M0},()=>new $.Vector4)}},depthTest:!1,depthWrite:!1,toneMapped:!1});class we extends Pt{constructor(){super(),this.enabled=!1,this.quad=new Gt(ve)}render(ne,_e,Ae){ve.uniforms.tDiffuse.value=Ae.texture,ve.uniforms.uAspect.value.set(Ae.width/Ae.height,1),ne.setRenderTarget(this.renderToScreen?null:_e),this.quad.render(ne)}dispose(){this.quad.dispose()}}let de=new we,X=Array.from({length:M0},()=>({x:0,y:0,r:0,a:0,vx:0,vy:0,hold:0,grow:0,tx:0,ty:0,ta:0})),se=1,be=()=>(se=se*16807%2147483647,se/2147483647),Ke=new $.Quaternion,Re=new $.Quaternion,fe=new $.Vector3,Ee=new $.Vector3,vt=new $.Vector3,yt={x:0,y:0},la=j=>{se=1+Math.floor(Math.random()*1e6);for(let ne of X)ne.x=be()*j,ne.y=be(),ne.r=.012+.035*be()*be(),ne.a=1,ne.vx=ne.vy=0,ne.hold=.2+1*be(),ne.grow=.006*be(),ne.tx=ne.x,ne.ty=ne.y,ne.ta=0},va=(j,ne,_e)=>{fe.set(0,-1,0).applyQuaternion(Re.copy(t.quaternion).invert());let Ae=Math.hypot(fe.x,fe.y)||1,Ue=fe.x/Ae,Fe=fe.y/Ae;Re.copy(Ke).invert().multiply(t.quaternion);let ye=2*Math.acos(Math.min(1,Math.abs(Re.w))),Qe=ye>1e-6?1/Math.sin(ye/2):0,lt=t.fov*Math.PI/180,To=j>0?Re.y*Qe*ye/j/lt:0,ca=j>0?Re.x*Qe*ye/j/lt:0;Ee.copy(t.position).sub(vt).applyQuaternion(Re.copy(t.quaternion).invert());let rr=j>0?Ee.x/j:0,Vt=1-Math.exp(-j/.4);yt.x+=(.15*To-.02*rr-yt.x)*Vt,yt.y+=(-.15*ca-yt.y)*Vt;for(let Me of X){if(Me.a<=0)continue;Me.r+=Me.grow*j,Me.hold-=j;let Kt=Me.hold<=0&&Me.r>.017,ro=Kt?.08+3*(Me.r-.017):0;Kt&&Me.ta<=0&&(Me.tx=Me.x,Me.ty=Me.y),Me.vx+=(Ue*ro-Me.vx)*Math.min(1,j*6),Me.vy+=(Fe*ro-Me.vy)*Math.min(1,j*6),Me.x+=(Me.vx+yt.x)*j,Me.y+=(Me.vy+yt.y)*j,Kt&&(Me.ta=Math.min(1,Me.ta+j*2),Me.r-=.004*ro*j*10,be()<j*.8&&(Me.hold=.3+be(),Me.grow=.002*be())),Me.ta=Math.max(0,Me.ta-j*(Kt?0:.35));let $t=.0022*(1+2*Math.min(_e,1));Me.r-=$t*j,Me.r<.006&&(Me.a=Math.max(0,Me.a-j*2)),(Me.y<-.1||Me.x<-.1||Me.x>ne+.1||Me.y>1.1)&&(Me.a=0)}let Va=ve.uniforms;X.forEach((Me,Kt)=>{Va.uDrops.value[Kt].set(Me.x,Me.y,Math.max(Me.r,.004),Me.a),Va.uTrails.value[Kt].set(Me.tx,Me.ty,Math.max(Me.r*.35,.003),Me.ta*Me.a)})},ea=new $.Vector3,O=new $.Vector3,Q=[0,0],oe=[0,0],le=[],ge=0,ze=!1,ke=A0,Se=null,Te={state:"air",enabled:!0,caustics:!0,get shafts(){return N.uniforms.uShafts.value},set shafts(j){N.uniforms.uShafts.value=j},particles:!0,lensPass:de,surfaceAtCamera:null,waterPlane:null,get cameraUnder(){return ze},get lensAge(){return ke},uniforms:d,materials:{surface:Y,caustics:z,composite:N,particles:ae,curvature:E},setSize(j,ne){L.setSize(j,ne),a.initRenderTarget(L),_.set(j,ne),ae.uniforms.uRes.value.set(j,ne)},beforeRipples(j){let ne=t.position;if(j>0){let Ue=Math.hypot(ne.x-ea.x,ne.z-ea.z)/j;ge+=(Math.min(Ue,5)-ge)*Math.min(1,j*4)}ea.copy(ne);let _e=Te.surfaceAtCamera,Ae=Te.enabled&&_e!=null&&ne.y-1.6<_e&&ne.y+.15>_e;r.body.set(ne.x,ne.z,.22,Ae?1.5+6*ge:0)},update(j,ne){let _e=oa(),Ae=Math.sqrt(_e/wo)*Math.min(Math.max((_e-1)/1.2,0),1),Ue=u.uWaveFoamWater.value.w;d.uUwB.value.copy(Ef).addScalar(.71*Ue);let Fe=Ox(i.swell,_e);d.uUwFocusContrast.value=Fe,d.uUwCausticGain.value=p*Ae/(1+Ue),d.uUwSlopeGain.value=m*Ae;let ye=t.position,Qe=r.active,lt=r.tile;d.uUwEnvTile.value.set(lt.x,lt.y,lt.z,Qe?1:0);let To=ur+(Vx-ur)*s.weight;t.near!==To&&(t.near=To,t.updateProjectionMatrix()),d.uUwNear.value=t.near;let ca=i.tide(j),rr=W.valid&&W.at.distanceTo(ye)<.3,Vt;if(!Te.enabled)Vt="air";else if(!Qe)Vt=ye.y>ca+3?"air":"mixed";else if(!W.valid||W.at.distanceTo(ye)>3)Vt=ye.y>ca+3?"air":"mixed";else{let no=Ix+.5*W.at.distanceTo(ye);Vt=ye.y>W.hi+no?"air":ye.y<W.lo-no?"under":"mixed"}Te.state=Vt,Te.surfaceAtCamera=Qe?W.valid?W.c:null:ca,V.height=W.height,V.dx=W.dx,V.dz=W.dz,Te.waterPlane=Qe&&W.valid&&Math.hypot(ye.x-W.at.x,ye.z-W.at.z)<1?V:null,d.uUwLevel.value=i.levelAt(ye.z,j),d.uUwTide.value=ca;let Va=rr||!Qe,Me=Va&&ye.y<Te.surfaceAtCamera,Kt=ye.distanceTo(O)>1;O.copy(ye);let ro=t.aspect||1;Kt?ke=A0:ze&&!Me&&Va&&(ke=0,ve.uniforms.uSeed.value=1+Math.floor(Math.random()*1e3),la(ro)),(Va||Kt)&&(ze=Me),ke+=ne,de.enabled=Te.enabled&&ke<A0&&!ze,ve.uniforms.uAge.value=ke,de.enabled&&va(ne,ro,ge),Ke.copy(t.quaternion),vt.copy(ye);let $t=U.uSunDir.value,$a=Math.max($t.y,0),xs=Math.sqrt(1-$a*$a)/Xs,Ro=Math.sqrt(1-xs*xs),Kr=0;if($a>1e-4){let no=($a-Xs*Ro)/($a+Xs*Ro),Qa=(Xs*$a-Ro)/(Xs*$a+Ro);Kr=1-.5*(no*no+Qa*Qa)}let ws=U.uSunColor.value,it=Kr*$a/Ro;d.uUwSun.value.set(ws.r*it,ws.g*it,ws.b*it);let At=Math.hypot($t.x,$t.z)||1;d.uUwSunDir.value.set(-$t.x/At*xs,-Ro,-$t.z/At*xs);let pt=.001;C0($t,0,0,Q),d.uUwFocusO.value.set(-Q[0],-Q[1]);let qt=d.uUwFocusA.value;C0($t,pt,0,oe),qt.x=(oe[0]-Q[0])/pt,qt.y=(oe[1]-Q[1])/pt,C0($t,0,pt,oe),qt.z=(oe[0]-Q[0])/pt,qt.w=(oe[1]-Q[1])/pt;let Mt=U.uSkyCube.value,io=Mt&&(Mt.image&&Mt.image.width||Mt.width);d.uUwSkyLod.value=io?Math.max(Math.log2(io)-2,0):0;let Ao=U.uMoonDir&&$t.distanceToSquared(U.uMoonDir.value)<1e-10;d.uUwDiscMax.value=Ao?Gx/(1.777*Math.max(a.toneMappingExposure,1e-6)):1e9,d.uSkyFlip.value=Mt&&Mt.isRenderTargetTexture?1:-1,rt.uSandUnderwater.value=Te.enabled&&ze&&Vt!=="air"?Te.surfaceAtCamera??ca:-1e4,rt.uSandWaterEnv.value=r.env,rt.uSandWaterTile.value.copy(d.uUwEnvTile.value),rt.uSandWaterLensRegion.value.copy(s.lensRegion),rt.uSandWaterLensTile.value.copy(s.lensTile),Te.enabled?rt.uSandWaterLevel.value.set(d.uUwLevel.value,ca):rt.uSandWaterLevel.value.set(-1e4,-1e4),Te.enabled||(rt.uSandWaterTile.value.w=rt.uSandWaterLensTile.value.w=0);let Pn=Te.enabled&&Te.caustics&&Fe>0&&(Qe&&Ha.uRippleTile.value.w>0&&ye.y-ca<30||Vt!=="air");if(P.visible=Pn,B.visible=Te.enabled&&Vt==="air",k=!1,M.uFarOk.value=Vt==="air"?0:1,q.visible=Vt!=="air",I.visible=q.visible&&s.active,Pn||Vt!=="air"){let no=a.getRenderTarget();if(g||(a.setRenderTarget(f),a.render(x,ka),g=!0),Pn||Fe>0&&Te.shafts>0){let Qa=hn/c.curv;d.uUwCurvTile.value.set((Math.round(ye.x/Qa)-c.curv/2)*Qa,(Math.round(ye.z/Qa)-c.curv/2)*Qa,hn,Qa),a.setRenderTarget(w),a.render(b,ka),a.setRenderTarget(y),a.render(R,ka)}Vt!=="air"&&U.uHeightMap.value&&D.distanceTo(ye)>2&&(C.uniforms.uCamPos.value.copy(ye),D.copy(ye),a.setRenderTarget(A),a.render(H,ka)),a.setRenderTarget(no)}let jp=W.valid&&ye.y<W.hi+1;if(Qe&&Te.enabled&&(ye.y<ca+3||jp)&&!W.pending){K.uniforms.uCamPos.value.copy(ye);let no=a.getRenderTarget();a.setRenderTarget(G),a.render(Z,ka),a.setRenderTarget(no),W.pending=!0;let Qa=ye.clone();a.readRenderTargetPixelsAsync(G,0,0,2,1,ee).then(()=>{W.valid=ee[3]>.5,W.c=ee[0],W.lo=ee[1],W.hi=ee[2],W.height=ee[4],W.dx=ee[5],W.dz=ee[6],W.at.copy(Qa)}).catch(()=>{}).finally(()=>{W.pending=!1})}else Qe||(W.valid=!1);let tc=ae.uniforms;tc.uTime.value=j;let ac=i.dirDeg*Math.PI/180;tc.uSway.value.set(Math.sin(ac)*.25,-Math.cos(ac)*.25)},beginFrame(){if(Te.state==="under"){le.length=0;for(let j of l)j.visible&&(j.visible=!1,le.push(j));Se=t.far,t.far=Tf,t.updateProjectionMatrix()}},endFrame(){for(let j of le)j.visible=!0;le.length=0,Se!=null&&(t.far=Se,t.updateProjectionMatrix(),Se=null)},composite(j,ne,_e){if(Te.state==="air")return;let Ae=N.uniforms;t.updateMatrixWorld(),Ae.tColor.value=ne.texture,Ae.tDepth.value=ne.depthTexture,Ae.uCamPos.value.setFromMatrixPosition(t.matrixWorld),Ae.uNear.value=t.near,Ae.uFar.value=t.far,Ae.uSubmerged.value=Te.state==="under"?1:0;let Ue=j.getRenderTarget(),Fe=j.autoClear;j.autoClear=!1,j.setRenderTarget(_e),j.render(te,ka),Te.particles&&j.render(ie,t),j.setRenderTarget(Ue),j.autoClear=Fe},invalidate(){g=!1,D.set(1e9,0,0)},setCamera(){t.updateMatrixWorld(),M.uProjInv.value.copy(t.projectionMatrixInverse),M.uCamWorld.value.copy(t.matrixWorld),M.uCamPos.value.setFromMatrixPosition(t.matrixWorld)},programs(){return[[q,t,e],[I,t,e],[P,t,e],[B,t,e],[x,ka,null],[b,ka,null],[R,ka,null],[H,ka,null],[Z,ka,null],[te,ka,null],[me,t,ie],[de.quad._mesh,ka,null]]},dispose(){q.geometry.dispose();for(let j of[f,w,y,A,G,L])j.dispose();for(let j of[F,v,E,S,C,K,Y,ue,z,N,ae,ve])j.dispose();J.dispose(),e.remove(q,I,P,B)}};return Te}import*as pe from"./vendor/three-0.187.0/three.module.js";var Mf=[[-.46,-.1,.82],[-.06,.04,.99],[.41,.13,.89]];function Cf(a=Math.random){let e=6+a()*4,t=0,o,s,r,i;return function(l,h,c){if(c.w=0,h<=0||l<.8){t&&(e=30.5+a()*7),t=0;return}if(e-=Math.min(h,.1),!(e>0)){if(!t){let[u,d,f]=Mf[Math.floor(a()*Mf.length)];o=u+(a()-.5)*.09,s=d+.15,r=f*(.56+a()*.19),i=a()<.5?-1:1,t=a()<.5?2:3}c.set(o,s,r,.65+a()*.35),o+=i*(.025+.025*a()),r+=(a()-.5)*.095,--t===0&&(e=30.5+a()*7)}}}import*as Ua from"./vendor/three-0.187.0/three.module.js";var ps=`
${Rh()}

float sat(float x) { return clamp(x, 0.0, 1.0); }
float remap(float v, float a, float b, float c, float d) { return c + (v - a) / (b - a) * (d - c); }
float safeSqrt(float x) { return sqrt(max(x, 0.0)); }

// Lights (atmosphere.js setSun). The key light (the sun by day, the Moon at
// night) shines from uSunDir with illuminance uKeyE above the air (RGB, times
// the pre-exposure). While the Moon is the key, the sun still lights the
// upper air: uTwi.xyz is the true sun and uTwi.w its illuminance (0 when the
// sun is the key or too deep for twilight). uPre: the pre-exposure.
uniform vec3 uSunDir;
uniform vec3 uKeyE;
uniform vec4 uTwi;
uniform float uPre;
uniform float uHazeScale;   // the marine haze through the day (MORNING_HAZE) and with the wind (HAZE_WIND)
uniform float uSprayScale;  // the surf spray with the wind (params.js SPRAY_WIND)

// Altitude above the sphere of a scene point (metres).
float altitudeOf(vec3 p) {
  float q = dot(p.xz, p.xz) + p.y * p.y + 2.0 * R_GROUND * p.y;   // |p-c|^2 - R^2
  return q / (sqrt(dot(p.xz, p.xz) + (p.y + R_GROUND) * (p.y + R_GROUND)) + R_GROUND);
}
vec3 upAt(vec3 p) { return normalize(vec3(p.x, p.y + R_GROUND, p.z)); }

// Distance along a ray from altitude h with zenith cosine mu to the sphere
// of altitude hs. far = true: the far (outgoing) root. Returns -1 if none.
float distToShell(float h, float mu, float hs, bool far) {
  float r = R_GROUND + h, rs = R_GROUND + hs;
  float disc = (rs - r) * (rs + r) + (r * mu) * (r * mu);
  if (disc < 0.0) return -1.0;
  float s = sqrt(disc);
  return far ? -r * mu + s : -r * mu - s;
}
float distToTop(float h, float mu) {
  float r = R_GROUND + h;
  float disc = (R_TOP - r) * (R_TOP + r) + (r * mu) * (r * mu);
  return max(0.0, -r * mu + safeSqrt(disc));
}
bool hitsGround(float h, float mu) {
  float r = R_GROUND + h;
  return mu < 0.0 && (r * mu) * (r * mu) - h * (2.0 * R_GROUND + h) >= 0.0;
}
float distToGround(float h, float mu) {
  float r = R_GROUND + h;
  return -r * mu - safeSqrt((r * mu) * (r * mu) - h * (2.0 * R_GROUND + h));
}

// --- Media -----------------------------------------------------------------

// sF: marine haze scattering (its phase is phaseFog).
struct Medium { vec3 sR; float sM; vec3 sF; vec3 ext; };

float ozoneDensity(float h) { return max(0.0, 1.0 - abs(h - OZONE_C) / OZONE_W); }

// Marine boundary-layer haze relative to FOG_EXT, horizontally uniform
// reference (the near-shore sea): sea-spray surface layer plus the
// well-mixed layer under the inversion (params.js ATMO.FOG_*).
float hazeSurface(float h) { return FOG_W1 * exp(-h / FOG_H); }
float hazeMixed(float h) { return (1.0 - FOG_W1) / (1.0 + exp(min((h - FOG_ZI) / FOG_DZ, 60.0))); }
float hazeRef(float h) { return hazeSurface(h) + hazeMixed(h); }
// Vertical column of the mixed layer above h (metres of sea-level-equivalent
// haze); the surface layer's is hazeSurface(h) * FOG_H.
float hazeMixedColumn(float h) {
  float x = (FOG_ZI - h) / FOG_DZ;
  return (1.0 - FOG_W1) * FOG_DZ * (x > 30.0 ? x : log(1.0 + exp(max(x, -60.0))));
}

// Spherically symmetric part (used by the LUTs), with the reference haze.
Medium airMedium(float h) {
  Medium m;
  float dr = exp(-h / RAY_H), dm = exp(-h / MIE_H), df = hazeRef(h);
  m.sR = RAY_SCA * dr;
  m.sM = MIE_SCA * dm;
  m.sF = FOG_SCA * df;
  m.ext = m.sR + vec3(MIE_EXT * dm) + OZONE_ABS * ozoneDensity(h) + FOG_EXT * df;
  return m;
}

// --- Transmittance LUT (Bruneton 2017 parametrisation) ----------------------

uniform sampler2D uTransLUT;   // 256 x 128
uniform sampler2D uMsLUT;      // 32 x 32
// 128 rows put a dozen within the marine layer's first kilometre.
const vec2 TRANS_SIZE = vec2(256.0, 128.0);
const vec2 MS_SIZE = vec2(32.0, 32.0);

vec2 transmittanceUV(float h, float mu) {
  float r = R_GROUND + h;
  float rho = safeSqrt(h * (2.0 * R_GROUND + h));
  float d = distToTop(h, mu);
  float dmin = R_TOP - r, dmax = rho + H_TOP_RHO;
  float xmu = (d - dmin) / (dmax - dmin);
  float xr = rho / H_TOP_RHO;
  vec2 uv = vec2(xmu, xr);
  return uv * (1.0 - 1.0 / TRANS_SIZE) + 0.5 / TRANS_SIZE;
}

// Transmittance to the top of the atmosphere (ignores the ground).
vec3 transmittanceToTop(float h, float mu) {
  return texture(uTransLUT, transmittanceUV(clamp(h, 0.0, R_TOP - R_GROUND - 1.0), mu)).rgb;
}

// Sunlight transmittance at altitude h for a sun at zenith cosine mus,
// with a soft terminator across the solar disc.
vec3 sunTransmittance(float h, float mus) {
  float r = R_GROUND + h;
  float sinHorizon = R_GROUND / r;
  float cosHorizon = -safeSqrt(1.0 - sinHorizon * sinHorizon);
  float vis = smoothstep(-SUN_RADIUS, SUN_RADIUS, mus - cosHorizon);
  return transmittanceToTop(h, max(mus, cosHorizon + 1e-4)) * vis;
}

// Altitude axis on sqrt(h), so the marine layer gets rows of its own.
vec3 msLookup(float h, float mus) {
  vec2 uv = vec2(mus * 0.5 + 0.5, sqrt(sat(h / (R_TOP - R_GROUND))));
  uv = uv * (1.0 - 1.0 / MS_SIZE) + 0.5 / MS_SIZE;
  return texture(uMsLUT, uv).rgb;
}

// --- Phase functions ---------------------------------------------------------

float phaseRayleigh(float c) { return 3.0 / (16.0 * PI) * (1.0 + c * c); }
float phaseHG(float c, float g) {
  float g2 = g * g;
  return (1.0 - g2) / (4.0 * PI * pow(max(1.0 + g2 - 2.0 * g * c, 1e-5), 1.5));
}
float phaseCS(float c, float g) {   // Cornette-Shanks
  float g2 = g * g;
  return 3.0 / (8.0 * PI) * (1.0 - g2) * (1.0 + c * c) / ((2.0 + g2) * pow(max(1.0 + g2 - 2.0 * g * c, 1e-5), 1.5));
}
// Marine haze: broad forward lobe, the coarse mode's aureole peak and a weak
// backscatter lobe.
float phaseFog(float c) {
  return (1.0 - FOG_AUR_W - FOG_BACK_W) * phaseHG(c, FOG_G) + FOG_AUR_W * phaseHG(c, FOG_AUR_G) + FOG_BACK_W * phaseHG(c, FOG_BACK_G);
}

// Clear-sky radiance (air and the reference marine haze: no local haze
// variation, clouds or shadows) seen from altitude h along rd, for a light
// from sunDir with illuminance E above the air: single scattering plus the
// multiple-scattering LUT, with n quadratic steps (at most 32).
vec3 clearSkyRadiance(float h, vec3 rd, vec3 sunDir, vec3 E, int n) {
  float r0 = R_GROUND + h;
  float mu = rd.y;
  bool gnd = hitsGround(h, mu);
  float tMax = gnd ? distToGround(h, mu) : distToTop(h, mu);
  float c = dot(rd, sunDir);
  float pR = phaseRayleigh(c), pM = phaseCS(c, MIE_G), pF = phaseFog(c);
  vec3 T = vec3(1.0), L = vec3(0.0);
  for (int i = 0; i < 32; i++) {
    if (i >= n) break;
    float u0 = float(i) / float(n), u1 = float(i + 1) / float(n);
    float t0 = tMax * u0 * u0, t1 = tMax * u1 * u1, t = 0.5 * (t0 + t1), dt = t1 - t0;
    vec3 p = vec3(0.0, h, 0.0) + rd * t;
    float ph = max(altitudeOf(p), 0.0);
    float mus = dot(upAt(p), sunDir);
    Medium m = airMedium(ph);
    vec3 sca = m.sR + vec3(m.sM) + m.sF;
    vec3 S = E * (sunTransmittance(ph, mus) * (m.sR * pR + m.sM * pM + m.sF * pF) + msLookup(ph, mus) * sca);
    vec3 st = exp(-m.ext * dt);
    L += T * (S - S * st) / m.ext;
    T *= st;
  }
  if (gnd) {
    vec3 p = vec3(0.0, h, 0.0) + rd * tMax;
    float mus = dot(upAt(p), sunDir);
    L += T * E * sunTransmittance(0.0, mus) * max(mus, 0.0) * GROUND_ALBEDO / PI;
  }
  return L;
}

// Clear sky lit by the key light and, at twilight (NIGHT variants only), by
// the sun below it.
vec3 clearSkyAll(float h, vec3 rd, int n) {
  vec3 L = clearSkyRadiance(h, rd, uSunDir, uKeyE, n);
#ifdef NIGHT
  if (uTwi.w > 0.0) L += clearSkyRadiance(h, rd, uTwi.xyz, vec3(uTwi.w), n);
#endif
  return L;
}

// Interleaved gradient noise (Jimenez 2014): cheap, well distributed jitter.
float ign(vec2 px) { return fract(52.9829189 * fract(dot(px, vec2(0.06711056, 0.00583715)))); }
`;import*as Ia from"./vendor/three-0.187.0/three.module.js";var $x=`
varying vec2 vUv;
void main() {
  vUv = position.xy * 0.5 + 0.5;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}`,dn=null;function qx(){return dn||(dn=new Ia.BufferGeometry,dn.setAttribute("position",new Ia.Float32BufferAttribute([-1,-1,0,3,-1,0,-1,3,0],3))),dn}var Oa=class{constructor(e,t,{defines:o={},blending:s=Ia.NoBlending}={}){this.material=new Ia.ShaderMaterial({vertexShader:$x,fragmentShader:e,uniforms:t,defines:o,depthTest:!1,depthWrite:!1,blending:s,toneMapped:!1}),this.mesh=new Ia.Mesh(qx(),this.material),this.mesh.frustumCulled=!1,this.camera=new Ia.OrthographicCamera(-1,1,1,-1,0,1)}get uniforms(){return this.material.uniforms}render(e,t,o=0){let s=e.getRenderTarget(),r=e.getActiveCubeFace(),i=e.getActiveMipmapLevel(),n=e.autoClear;e.autoClear=!1,e.setRenderTarget(t,o),e.render(this.mesh,this.camera),e.setRenderTarget(s,r,i),e.autoClear=n}dispose(){this.material.dispose()}};var jx=`
${ps}
varying vec2 vUv;
void main() {
  vec2 uv = (gl_FragCoord.xy - 0.5) / (TRANS_SIZE - 1.0);
  float xmu = uv.x, xr = uv.y;
  float rho = H_TOP_RHO * xr;
  float h = rho * rho / (sqrt(rho * rho + R_GROUND * R_GROUND) + R_GROUND);
  float r = R_GROUND + h;
  float dmin = R_TOP - r, dmax = rho + H_TOP_RHO;
  float d = dmin + xmu * (dmax - dmin);
  float mu = d == 0.0 ? 1.0 : (H_TOP_RHO * H_TOP_RHO - rho * rho - d * d) / (2.0 * r * d);
  mu = clamp(mu, -1.0, 1.0);
  float tMax = distToTop(h, mu);
  vec3 od = vec3(0.0);
  const int N = 96;
  for (int i = 0; i < N; i++) {
    // Quadratic spacing keeps the dense low layers well sampled.
    float u0 = float(i) / float(N), u1 = float(i + 1) / float(N);
    float t0 = tMax * u0 * u0, t1 = tMax * u1 * u1, t = 0.5 * (t0 + t1);
    float hh = safeSqrt(t * t + 2.0 * r * mu * t + r * r) - R_GROUND;
    od += airMedium(max(hh, 0.0)).ext * (t1 - t0);
  }
  gl_FragColor = vec4(exp(-od), 1.0);
}`,Kx=`
${ps}
void main() {
  vec2 uv = (gl_FragCoord.xy - 0.5) / (MS_SIZE - 1.0);
  float mus = uv.x * 2.0 - 1.0;
  float h = max(uv.y * uv.y * (R_TOP - R_GROUND), 1.0);
  vec3 sunDir = vec3(0.0, mus, safeSqrt(1.0 - mus * mus));
  float r = R_GROUND + h;
  vec3 L2 = vec3(0.0), fms = vec3(0.0);
  const int SQ = 8;
  const int N = 32;
  for (int i = 0; i < SQ; i++) for (int j = 0; j < SQ; j++) {
    float phi = 2.0 * PI * (float(i) + 0.5) / float(SQ);
    float cosT = 1.0 - 2.0 * (float(j) + 0.5) / float(SQ);
    float sinT = safeSqrt(1.0 - cosT * cosT);
    vec3 rd = vec3(cos(phi) * sinT, cosT, sin(phi) * sinT);
    float mu = rd.y;
    bool gnd = hitsGround(h, mu);
    float tMax = gnd ? distToGround(h, mu) : distToTop(h, mu);
    vec3 T = vec3(1.0), L = vec3(0.0), F = vec3(0.0);
    for (int k = 0; k < N; k++) {
      float u0 = float(k) / float(N), u1 = float(k + 1) / float(N);
      float t0 = tMax * u0 * u0, t1 = tMax * u1 * u1, t = 0.5 * (t0 + t1), dt = t1 - t0;
      vec3 p = vec3(0.0, r, 0.0) + rd * t;
      float pr = length(p);
      float ph = pr - R_GROUND;
      vec3 up = p / pr;
      float mus2 = dot(up, sunDir);
      Medium m = airMedium(max(ph, 0.0));
      vec3 sca = m.sR + vec3(m.sM) + m.sF;
      vec3 ext = max(m.ext, vec3(1e-12));
      vec3 Ts = sunTransmittance(max(ph, 0.0), mus2);
      vec3 stepT = exp(-ext * dt);
      vec3 S = sca * Ts / (4.0 * PI);
      L += T * (S - S * stepT) / ext;
      F += T * (sca - sca * stepT) / ext;
      T *= stepT;
    }
    if (gnd) {
      vec3 p = vec3(0.0, r, 0.0) + rd * tMax;
      vec3 up = normalize(p);
      float mus2 = dot(up, sunDir);
      L += T * sunTransmittance(0.0, mus2) * max(mus2, 0.0) * GROUND_ALBEDO / PI;
    }
    L2 += L; fms += F / (4.0 * PI);
  }
  float inv = 1.0 / float(SQ * SQ);
  // Average over the sphere: the 4 pi solid angle times the 1/(4 pi) phase.
  L2 *= inv * 4.0 * PI / (4.0 * PI);
  fms *= inv * 4.0 * PI;
  gl_FragColor = vec4(L2 / (1.0 - fms), 1.0);
}`;function kf(a,e){return new Ua.WebGLRenderTarget(a,e,{type:Ua.FloatType,format:Ua.RGBAFormat,depthBuffer:!1,minFilter:Ua.LinearFilter,magFilter:Ua.LinearFilter,wrapS:Ua.ClampToEdgeWrapping,wrapT:Ua.ClampToEdgeWrapping,generateMipmaps:!1})}function Lf(a){let e=kf(256,128),t=kf(32,32),o=new Oa(jx,{});o.render(a,e);let s=new Oa(Kx,{uTransLUT:{value:e.texture}});return s.render(a,t),o.dispose(),s.dispose(),{trans:e,ms:t}}import*as Wt from"./vendor/three-0.187.0/three.module.js";var k0=`
uvec3 pcg3d(uvec3 v) {
  v = v * 1664525u + 1013904223u;
  v.x += v.y * v.z; v.y += v.z * v.x; v.z += v.x * v.y;
  v ^= v >> 16u;
  v.x += v.y * v.z; v.y += v.z * v.x; v.z += v.x * v.y;
  return v;
}
vec3 hash33(ivec3 c, int seed) { return vec3(pcg3d(uvec3(c + 4096) + uvec3(seed * 7919))) * (1.0 / 4294967296.0); }
ivec3 wrap3(ivec3 c, int period) { return ((c % period) + period) % period; }

// Worley noise in [0,1] (1 at feature points), period cells per unit cube.
float worley(vec3 p, int period, int seed) {
  vec3 q = p * float(period);
  ivec3 ci = ivec3(floor(q));
  vec3 f = fract(q);
  float d = 1e9;
  for (int z = -1; z <= 1; z++) for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
    ivec3 o = ivec3(x, y, z);
    vec3 fp = vec3(o) + hash33(wrap3(ci + o, period), seed) - f;
    d = min(d, dot(fp, fp));
  }
  return 1.0 - clamp(sqrt(d), 0.0, 1.0);
}
float worleyFbm(vec3 p, int period, int seed) {
  return worley(p, period, seed) * 0.625 + worley(p, period * 2, seed + 1) * 0.25 + worley(p, period * 4, seed + 2) * 0.125;
}

// Tileable gradient noise in [-1,1].
float gnoise3(vec3 p, int period, int seed) {
  vec3 q = p * float(period);
  ivec3 i = ivec3(floor(q));
  vec3 f = fract(q);
  vec3 u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  float n[8];
  for (int k = 0; k < 8; k++) {
    ivec3 o = ivec3(k & 1, (k >> 1) & 1, (k >> 2) & 1);
    vec3 g = normalize(hash33(wrap3(i + o, period), seed) * 2.0 - 1.0 + 1e-4);
    n[k] = dot(g, f - vec3(o));
  }
  return mix(mix(mix(n[0], n[1], u.x), mix(n[2], n[3], u.x), u.y),
             mix(mix(n[4], n[5], u.x), mix(n[6], n[7], u.x), u.y), u.z) * 1.6;
}
float perlinFbm(vec3 p, int period, int seed, int oct) {
  float s = 0.0, a = 0.5, norm = 0.0;
  for (int i = 0; i < 6; i++) {
    if (i >= oct) break;
    s += a * gnoise3(p, period, seed + i);
    norm += a; a *= 0.5; period *= 2;
  }
  return s / norm;
}
`,Xx=`
${k0}
uniform float uLayer, uSize;
void main() {
  vec3 p = vec3(gl_FragCoord.xy, uLayer + 0.5) / uSize;
  float perlin = perlinFbm(p, 4, 11, 4) * 0.5 + 0.5;
  float w0 = worleyFbm(p, 4, 21);
  // Perlin-Worley (Schneider 2015): perlin remapped from [w-1, 1] to [0, 1],
  // billowy cells with smooth interiors.
  float pw = clamp((perlin - (w0 - 1.0)) / (2.0 - w0), 0.0, 1.0);
  gl_FragColor = vec4(pw, w0, worleyFbm(p, 8, 31), worleyFbm(p, 16, 41));
}`,Yx=`
${k0}
uniform float uLayer, uSize;
void main() {
  vec3 p = vec3(gl_FragCoord.xy, uLayer + 0.5) / uSize;
  gl_FragColor = vec4(worleyFbm(p, 3, 51), worleyFbm(p, 6, 61), worleyFbm(p, 12, 71), 1.0);
}`,Qx=`
${k0}
uniform float uSize;
float fbm2(vec2 p, int period, int seed) {
  // A thin slab of 3D gradient noise: tileable in x and y.
  return perlinFbm(vec3(p, 0.37), period, seed, 5) * 0.5 + 0.5;
}
void main() {
  vec2 p = gl_FragCoord.xy / uSize;
  gl_FragColor = vec4(fbm2(p, 4, 81), fbm2(p, 8, 91), fbm2(p, 16, 101), fbm2(p, 32, 111));
}`;function zf(a,e,t){let o=new Wt.WebGL3DRenderTarget(e,e,e,{format:Wt.RGBAFormat,type:Wt.UnsignedByteType,depthBuffer:!1}),s=o.texture;s.wrapS=s.wrapT=s.wrapR=Wt.RepeatWrapping,s.minFilter=s.magFilter=Wt.LinearFilter,s.generateMipmaps=!1;let r=new Oa(t,{uLayer:{value:0},uSize:{value:e}});for(let i=0;i<e;i++)r.uniforms.uLayer.value=i,r.render(a,o,i);return r.dispose(),o}function Ff(a){let e=zf(a,128,Xx),t=zf(a,32,Yx),o=new Wt.WebGLRenderTarget(512,512,{format:Wt.RGBAFormat,type:Wt.UnsignedByteType,depthBuffer:!1,wrapS:Wt.RepeatWrapping,wrapT:Wt.RepeatWrapping,minFilter:Wt.LinearMipmapLinearFilter,magFilter:Wt.LinearFilter,generateMipmaps:!0}),s=new Oa(Qx,{uSize:{value:512}});return s.render(a,o),s.dispose(),{shape:e,detail:t,flat:o}}import*as kt from"./vendor/three-0.187.0/three.module.js";var Ys=Math.PI/180,Hf=1/398107/(Math.PI*(.259*Ys)**2),un=.3969,Zx=.367,Jx=6371,ew=a=>(Math.sin(a)+(Math.PI-a)*Math.cos(a))/Math.PI,tw=a=>a<1e-4?1:1-Math.sin(a/2)*Math.tan(a/2)*Math.log(1/Math.tan(a/4)),L0=a=>10**(-.4*(.026*a+4e-9*a**4)),Df=[1.124,.986,.769],fn=null,Pf=null,Nf=()=>fn,Wf=()=>Pf;function z0(){return fn?Tt.SUN_ILLUMINANCE/398107*L0(Math.min(fn.phaseAngle,150)):0}var F0={value:new kt.Matrix3};function aw(a,e){let o=(280.46061837+360.98564736629*(a.getTime()/864e5+24405875e-1-2451545)+e.lon)%360*Ys,s=Math.sin(o),r=Math.cos(o),i=Math.sin(e.lat*Ys),n=Math.cos(e.lat*Ys);F0.value.set(-s,r,0,n*r,n*s,i,i*r,i*s,-n)}function pn(a,e=da){let t=Ec(a,e.lat,e.lon);fn=t,Pf=a,aw(a,e),U.uMoonDir.value.fromArray(t.dir).normalize(),U.uMoonSunDir.value.fromArray(t.sunDir).normalize();let[o,s,r]=t.frame;U.uMoonFrame.value.set(o[0],s[0],r[0],o[1],s[1],r[1],o[2],s[2],r[2]);let i=t.phaseAngle*Ys,n=L0(Math.min(t.phaseAngle,150))/tw(Math.min(i,150*Ys)),l=Zx*(Jx/t.distanceKm)**2*ew(Math.PI-i);return U.uMoonPhase.value.set(t.illumination,i,t.angularRadius,l/n),U.uMoonRadiance.value=Tt.SUN_ILLUMINANCE*Hf*n/un,U.uMoonMean.value=Tt.SUN_ILLUMINANCE*Hf*L0(Math.min(t.phaseAngle,150)),t}async function Bf(a,e=new URL("./assets/textures/moon/moon_albedo_1k.jpg",import.meta.url).href){let t=await fetch(e);if(!t.ok)throw new Error(`moon texture ${e}: HTTP ${t.status}`);let o=await createImageBitmap(await t.blob(),{colorSpaceConversion:"none",premultiplyAlpha:"none"}),s=new OffscreenCanvas(o.width,o.height),r=s.getContext("2d",{willReadFrequently:!0});r.drawImage(o,0,0);let i=r.getImageData(0,0,o.width,o.height).data;o.close?.();let n=new kt.DataTexture(i,s.width,s.height,kt.RGBAFormat,kt.UnsignedByteType);return n.colorSpace=kt.SRGBColorSpace,n.wrapS=kt.RepeatWrapping,n.wrapT=kt.ClampToEdgeWrapping,n.magFilter=kt.LinearFilter,n.minFilter=kt.LinearMipmapLinearFilter,n.generateMipmaps=!0,n.needsUpdate=!0,a.value=n,n}function Gf(){let a=Math.round(255*(un<=.0031308?un*12.92:1.055*un**.4166666666666667-.055)),e=new kt.DataTexture(new Uint8Array([a,a,a,255]),1,1,kt.RGBAFormat,kt.UnsignedByteType);return e.colorSpace=kt.SRGBColorSpace,e.needsUpdate=!0,e}var Of=`
uniform vec3 uMoonDir;       // toward the Moon (refracted)
uniform vec3 uMoonSunDir;    // from the Moon toward the sun
uniform vec4 uMoonPhase;     // illuminated fraction, phase angle (rad), angular radius (rad), earthshine / sunlight
uniform mat3 uMoonFrame;     // columns: selenographic X (0 N 0 E), Y (0 N 90 E), Z (north pole) in scene axes
uniform float uMoonRadiance; // radiance of albedo-map value 1 lit head-on at this phase
uniform float uMoonMean;     // mean radiance over the whole disc
uniform sampler2D uMoonTex;
// Reflectance of lunar soil relative to its green, in the scene's RGB
// (reddish: B-V 0.92 against the sun's 0.65), luminance 1.
const vec3 MOON_TINT = vec3(1.124, 0.986, 0.769);

vec3 moonRadiance(vec3 rd, float pixelAngle) {
  float rho = uMoonPhase.z;
  float c = dot(rd, uMoonDir);
  vec3 v = rd - uMoonDir * c;        // offset on the sky, |v| = sin(angle)
  float r = length(v);
  float px = pixelAngle / rho;       // one pixel in Moon radii
  if (c <= 0.0 || r > rho * (1.0 + px)) return vec3(0.0);
  float x = r / rho;
#ifdef SKY_CUBE
  // Texels about as large as the disc: its mean radiance, spread so the
  // flux is kept.
  float R = max(1.0, px);
  return MOON_TINT * uMoonMean / (R * R) * sat((R - x) / px + 0.5);
#else
  float cover = sat((1.0 - x) / px + 0.5);
  float xs = min(x, 0.9995);
  float mu = sqrt(1.0 - xs * xs);
  // Surface normal of the visible hemisphere (orthographic: the parallax
  // across the disc is under 0.3 deg).
  vec3 n = (r > 0.0 ? v * (xs / r) : vec3(0.0)) - uMoonDir * mu;
  float mu0 = dot(n, uMoonSunDir);
  vec3 sel = n * uMoonFrame;          // = transpose(uMoonFrame) * n
  float lat = asin(clamp(sel.z, -1.0, 1.0));
  vec2 uv = vec2(atan(sel.y, sel.x) / (2.0 * PI) + 0.5, 0.5 - lat / PI);
  // Mip level from the footprint: 1024 texels per 2 pi of arc, foreshortened
  // toward the limb and squeezed in longitude toward the poles.
  float lod = log2(px * 1024.0 / (2.0 * PI)) + 0.5 * log2(1.0 / max(mu, 0.02)) + 0.5 * log2(1.0 / max(cos(lat), 0.02));
  float a = textureLod(uMoonTex, uv, max(lod, 0.0)).r;
  float lit = mu0 > 0.0 ? 2.0 * mu0 / (mu0 + mu) : 0.0;
  return MOON_TINT * uMoonRadiance * a * (lit + uMoonPhase.w) * cover;
#endif
}
`;var If=`
uniform mat3 uEqFrame;
#define STAR_CELLS 90.0
#define STAR_E0 (SUN_E * 1.95e-11)
// Radiance of 1 cd/m^2 in scene units (SUN_E 20 = 128 klux).
#define CDM2 (1.0 / 6400.0)

vec3 starHash(vec3 c) {
  uvec3 v = uvec3(ivec3(c) + 4096);
  v = v * 1664525u + 1013904223u;
  v.x += v.y * v.z; v.y += v.z * v.x; v.z += v.x * v.y;
  v ^= v >> 16u;
  v.x += v.y * v.z; v.y += v.z * v.x; v.z += v.x * v.y;
  return vec3(v) * (1.0 / 4294967296.0);
}

// Cube face of a direction and its coordinates on the face in [-1, 1].
void cubeFace(vec3 v, out float face, out vec2 uv, out vec3 n, out vec3 tu, out vec3 tv) {
  vec3 a = abs(v);
  if (a.x >= a.y && a.x >= a.z) { face = v.x > 0.0 ? 0.0 : 1.0; n = vec3(sign(v.x), 0.0, 0.0); tu = vec3(0.0, 1.0, 0.0); tv = vec3(0.0, 0.0, 1.0); }
  else if (a.y >= a.z) { face = v.y > 0.0 ? 2.0 : 3.0; n = vec3(0.0, sign(v.y), 0.0); tu = vec3(0.0, 0.0, 1.0); tv = vec3(1.0, 0.0, 0.0); }
  else { face = v.z > 0.0 ? 4.0 : 5.0; n = vec3(0.0, 0.0, sign(v.z)); tu = vec3(1.0, 0.0, 0.0); tv = vec3(0.0, 1.0, 0.0); }
  float m = dot(v, n);
  uv = vec2(dot(v, tu), dot(v, tv)) / m;
}

vec3 starColor(float u) {
  // B-V from -0.2 (blue-white) to 1.6 (orange), most near 0.4-0.9.
  float bv = mix(-0.2, 1.6, u * u * (3.0 - 2.0 * u) * 0.85 + 0.05 * u);
  vec3 c = vec3(1.0 + 0.25 * bv, 1.0 + 0.02 * bv, 1.25 - 0.45 * bv);
  return c / dot(c, vec3(0.2126, 0.7152, 0.0722));
}

vec3 starField(vec3 eq, float pixelAngle, float skyCd) {
  float face; vec2 uv; vec3 n, tu, tv;
  cubeFace(eq, face, uv, n, tu, tv);
  vec2 g = (uv * 0.5 + 0.5) * STAR_CELLS;
  vec2 cell = floor(g);
  vec3 h = starHash(vec3(cell, face));
  // Cube projection shrinks cells near the edges and corners. Use the
  // candidate direction for the Jacobian, independent of pixel position.
  vec2 sp = (cell + 0.08 + 0.84 * h.yz) / STAR_CELLS * 2.0 - 1.0;
  float invR = inversesqrt(1.0 + dot(sp, sp));
  const float count = 6000.0;
  float probability = count * invR * invR * invR / (PI * STAR_CELLS * STAR_CELLS);
  if (h.x > probability) return vec3(0.0);
  vec3 h2 = starHash(vec3(cell + 97.0, face + 13.0));
  float m = (log(max(h2.x * count, 0.5)) / log(10.0) - 0.75) / 0.48;
  // The sky brightens long before sunrise. Use its radiance before
  // exposure so changing the tone curve cannot reveal a field of dots.
  float limit = 6.4 - 1.25 * log(1.0 + skyCd / 0.0002) / log(10.0);
  float visible = 1.0 - smoothstep(limit - 0.8, limit + 0.35, m);
  vec3 sd = (n + tu * sp.x + tv * sp.y) * invR;
  float d = length(eq - sd);
  float flux = pow(10.0, -0.4 * m);
  float s = max(0.6 * pixelAngle, 2.0e-5);
  // Preserve pinpoints at low resolution without lifting the sky or surf.
  float peak = max(STAR_E0 * flux / (2.0 * PI * s * s), 0.00036 * sqrt(flux));
  return starColor(h2.y) * peak * visible * exp(-0.5 * d * d / (s * s));
}

vec3 milkyWay(vec3 eq) {
  const vec3 NGP = vec3(-0.8676661, -0.1980764, 0.4559838);   // galactic north pole
  const vec3 GC = vec3(-0.0548755, -0.8734371, -0.4838350);   // galactic centre
  float sb = dot(eq, NGP);
  float band = exp(-sb * sb / (0.17 * 0.17));
  vec3 e1 = GC, e2 = cross(NGP, GC);
  float l = atan(dot(eq, e2), dot(eq, e1));               // galactic longitude
  float toward = 0.35 + 0.65 * (0.5 + 0.5 * cos(l));      // brighter toward the centre
  float mott = textureLod(uFlatTex, vec2(l / (2.0 * PI), sb * 1.5) * vec2(3.0, 1.0) + 0.37, 0.0).g;
  float dust = smoothstep(0.03, 0.0, abs(sb + 0.02 * sin(l * 3.0))) * 0.45;   // the dark rift
  return vec3(0.95, 0.97, 1.05) * 4.0e-4 * CDM2 * band * toward * (0.4 + 1.2 * mott) * (1.0 - dust);
}

vec3 airglow(vec3 rd) {
  // van Rhijn: 1 / sqrt(1 - (R / (R + 90 km))^2 sin^2 z), about 5.6 at the horizon.
  float k = R_GROUND / (R_GROUND + 90000.0);
  float s2 = 1.0 - rd.y * rd.y;
  float vr = 1.0 / sqrt(max(1.0 - k * k * s2, 0.03));
  return vec3(0.85, 1.12, 0.78) * 1.7e-4 * CDM2 * vr;
}

// Night-sky radiance along rd (scene units, above the air). A negative
// sky luminance skips unresolved stars in the reflection cube.
vec3 nightSky(vec3 rd, float pixelAngle, float skyCd) {
  vec3 eq = rd * uEqFrame;
  vec3 L = milkyWay(eq) + airglow(rd);
  if (skyCd >= 0.0) L += starField(eq, pixelAngle, skyCd + L.g / CDM2);
  return L;
}
`;var Uf=`
#define NIGHT
${ps}
vec3 irradianceUp(float h) {
  vec3 E = vec3(0.0);
  const int N = 12;
  for (int i = 0; i < N; i++) for (int j = 0; j < N; j++) {
    // Cosine-weighted hemisphere (Malley): E = pi * mean(L).
    float r = sqrt((float(i) + 0.5) / float(N));
    float phi = 2.0 * PI * (float(j) + 0.5) / float(N);
    vec3 d = vec3(r * cos(phi), safeSqrt(1.0 - r * r), r * sin(phi));
    E += clearSkyAll(h, d, 32);
  }
  return E * PI / float(N * N);
}
void main() {
  int ix = int(gl_FragCoord.x);
  vec3 E;
  if (ix == 0) E = irradianceUp(2.0);
  else if (ix == 1) E = irradianceUp(700.0);
  else if (ix == 2) E = irradianceUp(9000.0);
  else if (ix == 3) E = irradianceUp(14600.0);
  else E = irradianceUp(2.0) + uKeyE * sunTransmittance(0.0, uSunDir.y) * max(uSunDir.y, 0.0);
  gl_FragColor = vec4(E, 1.0);
}`,Vf=`
${ps}
#define CLOUD_NO_WARP
${Ml}
uniform vec3 uMapOrigin, uMapU, uMapV;
uniform vec4 uMapRange;   // umin, umax, vmin, vmax (m)
uniform vec2 uMapSize;
void main() {
  vec2 uv = gl_FragCoord.xy / uMapSize;
  vec3 O = uMapOrigin + uMapU * mix(uMapRange.x, uMapRange.y, uv.x) + uMapV * mix(uMapRange.z, uMapRange.w, uv.y);
  float hO = altitudeOf(O);
  float r = R_GROUND + hO;
  float mu = dot(uSunDir, upAt(O));
  // s of the ray's lowest point; the ascending branch starts here.
  float sLow = -r * mu;
  float s0 = distToShell(hO, mu, LOW_MIN, true);
  float s1 = distToShell(hO, mu, LOW_MAX, true);
  if (s0 == -1.0) s0 = sLow;
  // Penumbra: the sun's disc is 0.53 deg across, so a cloud edge at
  // distance s from the shadowed point throws a soft edge 0.0093 s wide
  // (~90 m at the sun bank's 10 km, wider for clouds further up the ray).
  // Five rays from O toward points across the disc (sideways, the direction
  // the bank's sun edge runs), 0, +-0.4 and +-0.8 of its radius, are
  // averaged as transmittance: a cone, not parallel rays.
  vec3 T3 = vec3(0.0);   // mean transmittance of the low layer from the levels 0, 1/3, 2/3
  if (s1 != -1.0) {
    const int N = SHADOW_STEPS;
    float ds = (s1 - s0) / float(N);
    for (int q = -2; q <= 2; q++) {
      float spread = float(q) * 0.4 * SUN_RADIUS;
      float total = 0.0, at1 = 0.0, at2 = 0.0;
      for (int k = 0; k < N; k++) {
        float s = s0 + (float(k) + 0.5) * ds;
        vec3 p = O + uSunDir * s + uMapU * (spread * s);
        float h = altitudeOf(p);
        float d = 0.0;
        for (int i = 0; i < NUM_BANKS; i++) if (uBankCumulus[i] < 0.5) d += bankDensity(i, p, h, 1.0);
        total += d * ds * CLOUD_EXT;
        if (k == N / 3 - 1) at1 = total;
        if (k == (2 * N) / 3 - 1) at2 = total;
      }
      T3 += exp(-vec3(total, total - at1, total - at2)) / 5.0;
    }
  } else {
    T3 = vec3(1.0);
  }
  vec3 low = -log(max(T3, vec3(1e-6)));
  float ci = 0.0;
  float c0 = distToShell(hO, mu, CI_BASE, true), c1 = distToShell(hO, mu, CI_TOP, true);
  if (c0 != -1.0 && c1 != -1.0) {
    float texel = (uMapRange.y - uMapRange.x) / uMapSize.x;
    for (int k = 0; k < 4; k++) {
      float s = mix(c0, c1, (float(k) + 0.5) / 4.0);
      ci += cirrusDensity((O + uSunDir * s).xz, texel * 4.0, false);
    }
    ci *= CI_EXT * (c1 - c0) / 4.0;
  }
  gl_FragColor = vec4(ci + low, ci);
}`,$f=`
${ps}
${Ml}
${Sa}
${Of}
${If}
uniform sampler2D tColor;
uniform sampler2D tDepth;
uniform sampler2D uAmbientTex;
uniform sampler2D uHeightMap;
uniform vec4 uHeightBounds;
uniform float uHasHeightMap;
uniform mat4 uProjInv, uCamWorld;
uniform vec3 uCamPos;
uniform float uNear, uFar, uPixelAngle;
uniform float uShaftGain;   // artistic gain on shaft contrast away from the sun (0 = physical)
uniform float uHighSun;
uniform float uKeyIsSun;    // 1 while the sun is the key light (draws its disc)
#ifndef SKY_CUBE
uniform vec4 uFlash; // storm-local position and one-frame intensity
#endif
uniform float uExposure;    // the display's tone-mapping exposure (for the Moon's disc cap)
varying vec2 vUv;

#define NEAR_DIST 40000.0
#define SHAFT_TOP 4000.0
#define SUN_DISC_MAX 40000.0
// ARTISTIC: the Moon's disc is scaled so its mean, as displayed (after the
// air in front and the exposure, before tone mapping), stays under this. At
// night it outshines the sky around it ~10^5 times (the low sun at dusk
// ~10^3), and the bloom turned it into a blown disc several degrees wide;
// the eye sees a crisp bright disc with its maria. Linear, so the maria keep
// their contrast; the haze's aureole round it is untouched.
#define MOON_DISPLAY_MAX 2.5

// --- Marine haze ---------------------------------------------------------------

// Rough coastline x(z) for when no heightmap is bound (matches geo.js coastX).
float coastApprox(float z) {
  if (z < -3200.0) return mix(1900.0, 380.0, smoothstep(-7000.0, -3200.0, z));
  if (z < -1150.0) return mix(380.0, -185.0, smoothstep(-3200.0, -1150.0, z));
  if (z < 0.0) return mix(-185.0, 0.0, smoothstep(-1150.0, 0.0, z));
  if (z < 900.0) return mix(0.0, -240.0, smoothstep(0.0, 900.0, z));
  return mix(-240.0, -1500.0, smoothstep(900.0, 14000.0, z));
}
float landFactor(vec2 xz) {
  if (uHasHeightMap > 0.5) {
    vec2 uv = (xz - uHeightBounds.xy) / (uHeightBounds.zw - uHeightBounds.xy);
    if (uv.x > 0.0 && uv.y > 0.0 && uv.x < 1.0 && uv.y < 1.0)
      return smoothstep(-1.0, 30.0, textureLod(uHeightMap, uv, 0.0).r);
  }
  return smoothstep(-150.0, 500.0, xz.x - coastApprox(xz.y));
}
// Surf-zone weight in [0,1]: the shallow water just seaward of the waterline
// (seabed 0 to -9 m in the heightmap, else the first ~200 m offshore of the
// approximate coastline), fading out over the beach.
float surfZone(vec2 xz) {
  if (uHasHeightMap > 0.5) {
    vec2 uv = (xz - uHeightBounds.xy) / (uHeightBounds.zw - uHeightBounds.xy);
    if (uv.x > 0.0 && uv.y > 0.0 && uv.x < 1.0 && uv.y < 1.0) {
      float hg = textureLod(uHeightMap, uv, 0.0).r;
      return smoothstep(-10.0, -5.0, hg) * (1.0 - smoothstep(0.5, 3.0, hg));
    }
  }
  float off = coastApprox(xz.y) - xz.x;
  return smoothstep(260.0, 120.0, off) * smoothstep(-40.0, 0.0, off);
}
// Marine haze and sea spray at p (altitude h): relative density (1 =
// FOG_EXT). wisps: 0 skips the noise (far field). The reference haze
// (hazeRef, f = 1) is already in airMedium and the LUTs, so the departures
// from it come out too: dDens of the density and dColumn of the relative
// vertical column above p (metres), for the sun path.
float fogDensity(vec3 p, float h, float wisps, out float dDens, out float dColumn) {
  // Marine air carried onshore thins over a few kilometres inland, not at
  // the waterline: a smooth ramp from the approximate coastline. (The
  // heightmap's sharp land mask here made every view ray's haze switch at
  // the coast's bearing from the beach: a vertical line down the sky.)
  float land = smoothstep(-300.0, 2500.0, p.x - coastApprox(p.z));
  float offshore = smoothstep(0.0, 9000.0, -p.x);
  float f = mix(1.0, FOG_LAND, land) * (1.0 + 0.6 * offshore) * uHazeScale;
  float e1 = hazeSurface(h), e2 = hazeMixed(h);
  float w = 1.0;
  if (wisps > 0.0) {
    vec3 q = vec3(p.x + uWindOffset.x * 0.8, h * 6.0, p.z + uWindOffset.z * 0.8) / 2400.0;
    // Faint wisps with mean ~1, so the average haze matches uSunColor's.
    float n = sat((textureLod(uShapeTex, q, 0.0).r - 0.5) / 0.3);
    float n2 = textureLod(uFlatTex, (p.xz + uWindOffset.xz) / 7000.0, 0.0).g;
    w = mix(1.0, (0.55 + 0.9 * n) * (0.6 + 0.8 * n2), wisps);
  }
  // Spray: patchy along the shore, drifting with the onshore wind.
  float spray = 0.0;
  if (h < 8.0 * SPRAY_H) {
    float sz = surfZone(p.xz);
    if (sz > 0.0) {
      float patchy = 0.55 + 0.9 * textureLod(uFlatTex, (p.xz + uWindOffset.xz * 2.0) / 900.0 + 0.4, 0.0).b;
      spray = sz * patchy * exp(-h / SPRAY_H) * (SPRAY_EXT / FOG_EXT.g) * uSprayScale;   // FOG_EXT.g: 550 nm
    }
  }
  float fd = f * (e1 * w + e2) + spray;
  dDens = fd - (e1 + e2);
  // The spray band is narrow, so its column along the sun path is about
  // half that of an infinite layer.
  dColumn = (f - 1.0) * (e1 * FOG_H + hazeMixedColumn(h)) + 0.5 * spray * SPRAY_H;
  return fd;
}

// --- Ground below the horizon (the sky cube's lower half, and any pixel
// beyond the scene geometry) -------------------------------------------------

vec3 ambientAt(int texel) { return texelFetch(uAmbientTex, ivec2(texel, 0), 0).rgb; }

// The land's shadow on the air. uEyeKeyVis is how much of the key light
// reaches the eye over the terrain (1 lit, 0 behind a hill; atmosphere.js).
// landShadowAir(p) is the same for a point p in the air: a march up the
// heightmap toward the key light, widening with distance. With the sun (or
// the Moon) just behind a ridge, the haze between the eye and the hillside
// is in the hill's shadow; lit, its forward-scattering glow round the sun
// showed through the hill.
uniform float uEyeKeyVis;
float landShadowAir(vec3 p) {
  if (uHasHeightMap < 0.5) return 1.0;
  vec2 size = uHeightBounds.zw - uHeightBounds.xy;
  float vis = 1.0, t = 8.0;
  for (int i = 0; i < 14; i++) {
    vec3 q = p + uSunDir * t;
    vec2 uv = (q.xz - uHeightBounds.xy) / size;
    if (uv.x < 0.0 || uv.y < 0.0 || uv.x > 1.0 || uv.y > 1.0 || q.y > 1100.0) break;
    float d = q.y - textureLod(uHeightMap, uv, 0.0).r;
    vis = min(vis, clamp(0.5 + d / (0.02 * t + 4.0), 0.0, 1.0));
    if (vis <= 0.0) break;
    t *= 1.6;
  }
  return vis;
}

#define LAND_ALBEDO 0.16
#define SEA_SLOPE 0.14        // rms wave slope spreading the sun glitter

// The sea mirrors the sky with grazing-angle Fresnel (20-60% near the
// horizon) and spreads the sun into a glitter path; land is a dull Lambertian
// surface. This is the light that bounces off the western sea onto the
// beach and the bluff faces.
vec3 groundRadiance(vec3 p, vec3 rd) {
  vec3 up = upAt(p);
  float mu = max(-dot(rd, up), 0.01);
  vec3 E = ambientAt(4);                      // sky + sun on the sea surface
  float mus = dot(up, uSunDir);
  vec3 sunE = uKeyE * sunTransmittance(0.0, mus) * cloudShadow(p);
  // Sea
  vec3 r = reflect(rd, up);
  float F = 0.02 + 0.98 * pow(1.0 - mu, 5.0);
  vec3 Lsky = clearSkyAll(0.0, r, 12);
  vec3 hv = normalize(uSunDir - rd);
  float ch = max(dot(hv, up), 1e-3), ch2 = ch * ch;
  float D = exp(-(1.0 - ch2) / (ch2 * SEA_SLOPE * SEA_SLOPE)) / (PI * SEA_SLOPE * SEA_SLOPE * ch2 * ch2);
  float Fh = 0.02 + 0.98 * pow(1.0 - max(dot(hv, uSunDir), 0.0), 5.0);
  vec3 Lglint = sunE * Fh * D / (4.0 * mu) * step(0.0, mus);
  vec3 Lsea = F * Lsky + Lglint + (1.0 - F) * 0.012 * E / PI;
  vec3 Lland = LAND_ALBEDO * (E - uKeyE * sunTransmittance(0.0, mus) * max(mus, 0.0) + sunE * max(mus, 0.0)) / PI;
  return mix(Lsea, Lland, landFactor(p.xz));
}

// --- Clouds ----------------------------------------------------------------------


// One neutral scattering response for water droplets and ice. Direct
// light follows the local optical path to the key light. Interpolate
// diffuse sky irradiance at absolute altitude, including within a tower.
// The ground bounce fades with height. Both are already in linear HDR.
vec3 cloudRadiance(vec3 p, float h, float phase, float skyVisibility) {
  vec3 sky = mix(ambientAt(0), ambientAt(1), sat(h / 700.0));
  sky = mix(sky, ambientAt(2), sat((h - 700.0) / 8300.0));
  sky = mix(sky, ambientAt(3), sat((h - 9000.0) / 5600.0));
  vec3 bounce = ambientAt(4) * GROUND_ALBEDO * (1.0 - sat(h / 9000.0));
  vec3 diffuse = (sky + bounce) * (0.5 / PI) * skyVisibility;
  vec3 direct = uKeyE * sunTransmittance(h, dot(upAt(p), uSunDir));
  return CLOUD_ALBEDO * (direct * phase + diffuse);
}

// March bank i along the ray. Returns radiance (cloud only, no air), the
// transmittance and the transmittance-weighted depth.
// Adaptive steps: coarse (3x) through empty air; on the first density, back
// up one coarse step and continue fine until several empty fine steps. The
// fine step grows with distance (about 24 m at 8 km), so a
// dense edge is never resolved by a single jittered step.
void marchBank(int i, vec3 ro, vec3 rd, float hc, float mu, float tEnd, float jit,
               out vec3 Lc, out float Tc, out float Dc) {
  Lc = vec3(0.0); Tc = 1.0; Dc = 1e30;
  if (i == STORM_BANK && uStorm <= 0.0) return;
  vec4 B = uBankB[i];
  float cu = uBankCumulus[i];
  // Include the rolled, noisy underside and displaced crowns. At
  // grazing angles even a small underestimate slices off a long strip.
  float ceiling = B.w + mix(180.0, 220.0 + 0.05 * (B.w - B.z), cu);
  if (i == STORM_BANK) ceiling = B.z + (B.w - B.z) * mix(0.21, 1.14, uStorm * (2.0 - uStorm));
  vec2 sh = shellInterval(hc, mu, B.z - mix(205.0, 190.0, cu), ceiling);
  vec2 cy = bankInterval(i, ro, rd);
  float t0 = max(max(sh.x, cy.x), 0.0), t1 = min(min(sh.y, cy.y), tEnd);
  if (!(t1 > t0)) return;
  float dtFine = clamp(t0 * 0.003, 12.0, 90.0);
  dtFine = max(dtFine, (t1 - t0) / float(CLOUD_STEPS * 2));
  float dtCoarse = dtFine * 3.0;
  float cosT = dot(rd, uSunDir);
  float sideLight = uHighSun * (1.0 - smoothstep(0.15, 0.85, cosT));
  float detail = smoothstep(45000.0, 20000.0, t0);
  float wsum = 0.0, dsum = 0.0;
  float t = t0 + jit * dtCoarse;
  float tSafe = t0;   // the fine march has verified the ray empty up to here
  bool fine = false;
  int empty = 0;
  for (int k = 0; k < CLOUD_STEPS; k++) {
    if (t > t1) break;
    vec3 p = ro + rd * t;
    float h = altitudeOf(p);
    // Coarse steps test a dilated probe of the density, so thin features
    // (wisps, grazed tops) are never stepped over; they would come and go
    // with the jitter, pixel by pixel.
    float dens = bankDensity(i, p, h, fine ? detail : -1.0);
    if (!fine) {
      if (dens >= 0.003) { fine = true; empty = 0; t = max(tSafe, t - dtCoarse + jit * dtFine); }
      else t += dtCoarse;
      continue;
    }
    if (dens < (i == STORM_BANK ? 0.00025 : 0.003)) {
      t += dtFine;
      if (++empty > 4) { fine = false; tSafe = t; }
      continue;
    }
    empty = 0;
    float dt = dtFine;
    float sigT = dens * CLOUD_EXT;
    // Light march toward the sun with doubling steps (about 2 km).
    // Cumulus: five steps from 30 m (~0.9 km), dense near the surface so
    // lobes shade as rounded volumes; their hollows darken mostly through
    // the occluded ambient below.
    float od = 0.0, seg = cu > 0.5 ? 30.0 : 35.0, lt = 0.0;
    int nl = cu > 0.5 ? min(5, LIGHT_STEPS) : LIGHT_STEPS;
    for (int m = 0; m < LIGHT_STEPS; m++) {
      if (m >= nl) break;
      vec3 lp = p + uSunDir * (lt + 0.5 * seg);
      od += bankDensity(i, lp, altitudeOf(lp), 0.0) * seg;
      lt += seg; seg *= 2.0;
    }
    float tau = od * CLOUD_EXT;
    // Multiple scattering octaves (Wrenninge 2013).
    float ph = 0.0, a = 1.0, b = 1.0, c = 1.0;
    // a falls fast so the high orders diffuse through thick cloud: the glow
    // of thin, backlit stratus.
    // Cumulus keep more contrast: their higher orders penetrate less.
    float aStep = mix(0.3, 0.5, cu);
    for (int o = 0; o < 4; o++) { ph += b * phaseCloud(cosT, c) * exp(-a * tau); a *= aStep; b *= 0.6; c *= 0.6; }
    // Powder (cumulus): just inside a lobe's edge the in-scattered light has
    // not built up yet, darkening the lobes' rims seen away from the sun.
    ph *= mix(1.0, 1.0 - exp(-sigT * 160.0), cu * 0.45 * (0.5 - 0.5 * cosT));
    // Broad daylight return from sunlit droplets. Use the existing light
    // depth to leave shaded folds dark and fade out toward the solar halo.
    ph += sideLight * 0.20 * exp(-0.18 * tau);
    // Thin ice streaming off the anvils approaches the same phase
    // response as the cirrus veil. Dense interiors occlude diffuse light.
    float ice = smoothstep(7000.0, 9000.0, h) * (1.0 - smoothstep(CI_EXT, 4.0 * CI_EXT, sigT));
    ph = mix(ph, phaseCirrus(cosT) * exp(-tau), ice);
    float skyVisibility = 0.25 + 0.75 * exp(-sigT * 300.0);
    float st = exp(-sigT * dt);
    float dT = Tc * (1.0 - st);
    Lc += dT * cloudRadiance(p, h, ph, skyVisibility);
#ifndef SKY_CUBE
    // Light only occupied storm samples. Keep the pulse out of the
    // incrementally refreshed reflection cube, where it would linger.
    if (i == STORM_BANK && uFlash.w > 0.0) {
      float z = (h - B.z) / (B.w - B.z);
      vec2 q = stormCoordinates(p.xz, z);
      vec3 offset = (vec3(q, z) - uFlash.xyz) * vec3(10.0, 1.6, 5.5);
      // Break up the glow with the same moving billows as the cloud.
      vec4 drift = uBankE[STORM_BANK];
      vec3 w = vec3(p.x + drift.x, h + drift.z * 2500.0, p.z + drift.y);
      vec3 billow = textureLod(uShapeTex, w / 5400.0, 0.0).rgb - 0.5;
      offset += 0.75 * billow;
      float glow = exp2(-dot(offset, offset)) * (1.0 + billow.g);
      Lc += vec3(dT * glow * uFlash.w * 0.84 / max(uExposure, 0.01));
    }
#endif
    dsum += dT * t; wsum += dT;
    Tc *= st;
    if (Tc < 0.004) { Tc = 0.0; break; }
    t += dt;
  }
  if (wsum > 0.0) Dc = dsum / wsum;
  // Fade in the first shallow puffs. After that the visible change
  // is the evolving vertical profile, with full sunset lighting.
  if (i == STORM_BANK) {
    float onset = smoothstep(0.0, 0.24, uStorm);
    Lc *= onset;
    Tc = mix(1.0, Tc, onset);
  }
}

void marchCirrus(vec3 ro, vec3 rd, float hc, float mu, float tEnd, float jit,
                 out vec3 Lc, out float Tc, out float Dc) {
  Lc = vec3(0.0); Tc = 1.0; Dc = 1e30;
  if (hitsGround(hc, mu)) return;
  vec2 sh = shellInterval(hc, mu, CI_BASE, CI_TOP);
  float t0 = max(sh.x, 0.0), t1 = min(sh.y, tEnd);
  if (!(t1 > t0)) return;
  // A thin ice sheet: one density sample where the ray crosses mid-shell,
  // times the path length through the shell.
  float hmid = 0.5 * (CI_BASE + CI_TOP);
  float tm = hc < hmid ? distToShell(hc, mu, hmid, true) : 0.5 * (t0 + t1);
  tm = clamp(tm, t0, t1);
  vec3 pm = ro + rd * tm;
  float foot = tm * uPixelAngle / max(abs(dot(rd, upAt(pm))), 0.04);
  float od = cirrusDensity(pm.xz, foot, true) * CI_EXT * (t1 - t0);
  Tc = exp(-od);
  float hm = altitudeOf(pm);
  Lc = (1.0 - Tc) * cloudRadiance(pm, hm, phaseCirrus(dot(rd, uSunDir)), 1.0);
  Dc = tm;
}

void main() {
  vec2 ndc = vUv * 2.0 - 1.0;
  vec4 vp = uProjInv * vec4(ndc, 1.0, 1.0);
  vec3 vdir = normalize(vp.xyz / vp.w);
  vec3 rd = normalize(mat3(uCamWorld) * vdir);
  vec3 ro = uCamPos;
  float tSurf = -1.0;
  vec3 scene = vec3(0.0);
#ifndef SKY_CUBE
  float dz = texture(tDepth, vUv).r;
  if (dz < 1.0) {
    float viewZ = (uNear * uFar) / ((uFar - uNear) * dz - uFar);
    tSurf = viewZ / vdir.z;
    scene = texture(tColor, vUv).rgb;
  }
#endif
  float jit = ign(gl_FragCoord.xy);
  // A swimmer in a trough can be below the reference sphere but still
  // in air. Keep sky and reflection rays just outside it so their ground
  // intersection never lies behind the eye.
  float hc = max(altitudeOf(ro), 0.01);
  vec3 upc = upAt(ro);
  float mu = dot(rd, upc);
  bool gnd = hitsGround(hc, mu);
  // Scene depth already identifies the first visible surface, including
  // wave faces below mean sea level. The sphere only fills missing depth.
  float tEnd = tSurf > 0.0 ? tSurf : (gnd ? distToGround(hc, mu) : distToTop(hc, mu));

  // Clouds: low banks, towers and the cirrus, composited by depth in the air march.
  vec3 cL[NUM_BANKS + 1];
  float cT[NUM_BANKS + 1], cD[NUM_BANKS + 1];
  // The cloud march takes white-noise jitter: IGN's diagonal structure
  // shows as a regular stipple inside dense clouds at telephoto zoom.
  uvec2 pq = uvec2(gl_FragCoord.xy);
  uint hj = pq.x * 0x8da6b343u ^ pq.y * 0xd8163841u;
  hj = (hj ^ (hj >> 13u)) * 0x85ebca6bu; hj ^= hj >> 16u;
  float jitC = float(hj) * (1.0 / 4294967296.0);
  for (int i = 0; i < NUM_BANKS; i++) marchBank(i, ro, rd, hc, mu, tEnd, jitC, cL[i], cT[i], cD[i]);
  marchCirrus(ro, rd, hc, mu, tEnd, jit, cL[NUM_BANKS], cT[NUM_BANKS], cD[NUM_BANKS]);

  float cosT = dot(rd, uSunDir);
  float pR = phaseRayleigh(cosT), pM = phaseCS(cosT, MIE_G), pF = phaseFog(cosT);
#ifdef NIGHT
  // Twilight: the sun below the horizon still lights the upper air while the
  // Moon is the key light (no cloud shadows on it).
  float cosTw = dot(rd, uTwi.xyz);
  float pRt = phaseRayleigh(cosTw), pMt = phaseCS(cosTw, MIE_G), pFt = phaseFog(cosTw);
#endif
  // Artistic shaft gain, zero toward the sun where the rays are strong. It
  // acts on contrast only: the near segment's aerosol and haze single
  // scattering is accumulated with (Ls) and without (Lu) cloud shadows, and
  // the shadowed fraction r = Ls/Lu is deepened to r^(1+gain). Fully lit air
  // keeps its physical brightness.
  // It stands for faint shafts seen against the sky (the anticrepuscular
  // rays overhead and over the hills), so it also fades for views that look
  // down through the haze onto the land or sea (from 1 to ~14 deg below the
  // horizon): from altitude, r^(1+gain) stripped the in-scatter behind every
  // cloud-shadow sheet and turned the sun bank's shadow into a black wall.
  float shaftGain = uShaftGain * smoothstep(0.7, 0.0, cosT) * smoothstep(-0.25, -0.02, mu);
  vec3 L = vec3(0.0), T = vec3(1.0);
  vec3 Ls = vec3(0.0), Lu = vec3(0.0);
  float vis = 1.0;
  // The land's shadow along a ray that ends on the scene, when the eye
  // itself stands in it and the ray looks toward the key light: sampled at
  // the ray's middle and end, joined to the eye's own value.
  bool landSh = false;
  float lvMid = 1.0, lvEnd = 1.0, lvMix = 0.0;
#ifndef SKY_CUBE
  if (uEyeKeyVis < 0.999 && tSurf > 0.0 && cosT > 0.5 && uSunDir.y > 0.0) {
    landSh = true;
    lvMix = smoothstep(0.5, 0.7, cosT);
    lvMid = landShadowAir(ro + rd * (0.5 * tSurf));
    lvEnd = landShadowAir(ro + rd * max(tSurf - 2.0, 0.0) + vec3(0.0, 1.0, 0.0));
  }
#endif
  // Near segment: the air where cloud shadows show (below SHAFT_TOP, at
  // most NEAR_DIST away), finely stepped with cloud shadows. Far segment:
  // the rest of the path, coarsely and unshadowed; jittered binary shadow
  // samples there would only add noise.
  float tLow = mu > 0.0 ? distToShell(hc, mu, max(SHAFT_TOP, hc + 500.0), true) : NEAR_DIST;
  float tNear = min(tEnd, min(max(tLow, 500.0), NEAR_DIST));
  bool hasFar = tEnd > tNear * 1.001;
  for (int i = 0; i < NEAR_STEPS + FAR_STEPS; i++) {
    float ta, tb;
    bool near = i < NEAR_STEPS;
    if (near) {
      // Power 1.6: dense near the eye without starving the far end.
      float u0 = float(i) / float(NEAR_STEPS), u1 = float(i + 1) / float(NEAR_STEPS);
      ta = tNear * pow(u0, 1.6); tb = tNear * pow(u1, 1.6);
    } else {
      if (!hasFar) break;
      float u0 = float(i - NEAR_STEPS) / float(FAR_STEPS), u1 = float(i - NEAR_STEPS + 1) / float(FAR_STEPS);
      float k = tEnd / tNear;
      ta = tNear * pow(k, u0); tb = tNear * pow(k, u1);
    }
    // Jitter the near samples (shafts, haze wisps); the smooth far field
    // takes midpoints, whose positions vary smoothly with the ray length.
    float dt = tb - ta, t = mix(ta, tb, near ? jit : 0.5);
    // Clouds whose depth falls in this step: add their light, and weight the
    // step's in-scatter by the visibility averaged over the step (the part
    // in front of the cloud is unoccluded).
    float visStep = vis;
    for (int k = 0; k <= NUM_BANKS; k++) {
      if (cD[k] <= tb) {
        float f = sat((cD[k] - ta) / dt);
        L += T * vis * cL[k];
        visStep -= vis * (1.0 - f) * (1.0 - cT[k]);
        vis *= cT[k];
        cD[k] = 1e30;
      }
    }
    vec3 p = ro + rd * t;
    float h = max(altitudeOf(p), 0.0);
    float mus = dot(upAt(p), uSunDir);
    Medium m = airMedium(h);
    // The local haze replaces airMedium's reference haze, in the medium and
    // (plane-parallel, the layer being thin) along the sun path.
    float dDens, dColumn;
    float fd = fogDensity(p, h, near ? 1.0 : 0.0, dDens, dColumn);
    vec3 sF = FOG_SCA * fd;
    vec3 ext = m.ext + FOG_EXT * dDens;
    vec3 Tsun = sunTransmittance(h, mus) * exp(-FOG_EXT * dColumn / max(mus, 0.035));
    // Cloud shadow averaged over four stratified taps in the step: view rays
    // toward the sun run along the shaft sheets, and a single jittered tap
    // lands in a lit or a dark lane pixel by pixel.
    float shadow = 1.0;
    if (near) {
      shadow = 0.0;
      for (int q = 0; q < 4; q++) shadow += cloudShadow(ro + rd * mix(ta, tb, (float(q) + jit) * 0.25));
      shadow *= 0.25;
    }
    vec3 sca = m.sR + vec3(m.sM) + sF;
    // The key light's single scattering, less the land's shadow on this step.
    float lv = 1.0;
    if (landSh) {
      float f = sat(t / tSurf);
      lv = mix(1.0, f < 0.5 ? mix(uEyeKeyVis, lvMid, 2.0 * f) : mix(lvMid, lvEnd, 2.0 * f - 1.0), lvMix);
    }
    vec3 Saer = uKeyE * Tsun * lv * (m.sM * pM + sF * pF);   // aerosol + haze single scattering, before cloud shadows
    vec3 S = uKeyE * (Tsun * shadow * lv * m.sR * pR + msLookup(h, mus) * sca * mix(0.6, 1.0, shadow));
#ifdef NIGHT
    if (uTwi.w > 0.0) {
      float mut = dot(upAt(p), uTwi.xyz);
      vec3 Tt = sunTransmittance(h, mut) * exp(-FOG_EXT * dColumn / max(mut, 0.035));
      S += uTwi.w * (Tt * (m.sR * pRt + m.sM * pMt + sF * pFt) + msLookup(h, mut) * sca);
    }
#endif
    vec3 st = exp(-ext * dt);
    vec3 w = T * visStep * (1.0 - st) / ext;
    L += w * S;
    if (near) { Ls += w * Saer * shadow; Lu += w * Saer; }
    else L += w * Saer;
    T *= st;
  }
  for (int k = 0; k <= NUM_BANKS; k++) {
    if (cD[k] < 1e29) { L += T * vis * cL[k]; vis *= cT[k]; }
  }

  vec3 bg = scene;
  if (tSurf <= 0.0) {
    if (gnd) bg = groundRadiance(ro + rd * tEnd, rd);
    else {
      // Only open sky gets the Moon and the stars, so terrain occludes them
      // per pixel; the air and clouds in front dim and redden them through T
      // and vis below.
      bg = moonRadiance(rd, uPixelAngle);
#ifndef SKY_CUBE
      float shown = uMoonMean * uPre * dot(T, vec3(0.2126, 0.7152, 0.0722)) * vis * uExposure;
      bg *= min(1.0, MOON_DISPLAY_MAX / max(shown, 1e-9));
#endif
#ifdef NIGHT
#ifdef SKY_CUBE
      bg += nightSky(rd, uPixelAngle, -1.0);
#else
      float skyCd = dot(L + Ls, vec3(0.2126, 0.7152, 0.0722)) / (uPre * CDM2);
      bg += nightSky(rd, uPixelAngle, skyCd);
#endif
#endif
      bg *= uPre;
    }
#ifndef SKY_CUBE
    if (!gnd && uKeyIsSun > 0.5) {
      // Sun disc with limb darkening (u = 0.6), normalised so it delivers SUN_E.
      float ang = length(cross(rd, uSunDir));
      if (cosT > 0.0 && ang < SUN_RADIUS * 1.5) {
        float x = ang / SUN_RADIUS;
        float cover = sat((1.0 - x) * SUN_RADIUS / uPixelAngle + 0.5);
        float limb = 1.0 - 0.6 * (1.0 - safeSqrt(1.0 - min(x * x, 1.0)));
        // The true disc radiance (~3.7e5 before the air) is capped so the
        // bloom downstream gets a glare of sensible size; still >1000x sky.
        bg = vec3(min(SUN_E / (PI * SUN_RADIUS * SUN_RADIUS * 0.8), SUN_DISC_MAX) * uPre * limb * cover);
      }
    }
#endif
  }
  vec3 r = Ls / max(Lu, vec3(1e-9));
  L += Lu * pow(clamp(r, 0.0, 1.0), vec3(1.0 + shaftGain));
  vec3 col = L + T * vis * bg;
  gl_FragColor = vec4(min(col, vec3(60000.0)), 1.0);
}`;var qf={high:{near:64,far:12,cloud:128,light:6,shadowW:1024,shadowH:512,shadowSteps:48,shadowStrips:4,cube:256,cubeNear:16,cubeFar:8,cubeCloud:64},reference:{near:512,far:256,cloud:256,light:6,shadowW:1024,shadowH:512,shadowSteps:48,shadowStrips:1,cube:64,cubeNear:64,cubeFar:32,cubeCloud:64},low:{near:32,far:8,cloud:64,light:4,shadowW:512,shadowH:256,shadowSteps:24,shadowStrips:2,cube:128,cubeNear:10,cubeFar:6,cubeCloud:40}},Pr=24e3,jf=-2600,Kf=4200,ow=24e3,sw=8,mn=Math.PI/180,Xf=-4,rw=2,iw=-20,Nr=[[5,9e3],[2,2400],[0,730],[-1,400],[-2,220],[-3,100],[-4,40],[-5,15],[-6,3.4],[-7,1.2],[-8,.42],[-9,.14],[-10,.05],[-11,.018],[-12,.008],[-14,.002],[-16,8e-4],[-18,5e-4]],Yf=5e-4,nw=400,lw=1e6,cw=128e3/Tt.SUN_ILLUMINANCE;function hw(a){if(a>=Nr[0][0])return Nr[0][1];for(let e=1;e<Nr.length;e++){let[t,o]=Nr[e],[s,r]=Nr[e-1];if(a>=t)return 10**pe.MathUtils.lerp(Math.log10(o),Math.log10(r),(a-t)/(s-t))}return Yf}var dw=12e3,uw=8,fw=(()=>{let a=xa.getTime(),e=a+3*36e5;for(let t=0;t<40;t++){let o=.5*(a+e);Ko(new Date(o),da.lat,da.lon).elevation>0?a=o:e=o}return Ko(new Date(a),da.lat,da.lon).azimuth})();function pw(a,e,t){let o=pe.MathUtils.smoothstep(e,2.6,4.6);return a==null||t<=0?o:a+pe.MathUtils.clamp(o-a,-t/6,t/12)}var vn=class{constructor(e,{quality:t="high"}={}){this._lightning=Cf(),this._reducedMotion=globalThis.matchMedia?.("(prefers-reduced-motion: reduce)"),this.q=qf[t]||qf.high;let o=this.q;this.luts=Lf(e),this.noise=Ff(e);let s=Ea.length;this.common={uSunDir:U.uSunDir,uTransLUT:{value:this.luts.trans.texture},uMsLUT:{value:this.luts.ms.texture},uShapeTex:{value:this.noise.shape.texture},uDetailTex:{value:this.noise.detail.texture},uFlatTex:{value:this.noise.flat.texture},uStorm:{value:0},uFlash:{value:new pe.Vector4(0,0,0,0)},uBankA:{value:Array.from({length:s},()=>new pe.Vector4)},uBankB:{value:Array.from({length:s},()=>new pe.Vector4)},uBankC:{value:Array.from({length:s},()=>new pe.Vector4)},uBankD:{value:Array.from({length:s},()=>new pe.Vector4)},uBankFlat:{value:Ea.map(n=>n.flat)},uBankRagged:{value:Ea.map(n=>n.ragged)},uBankCumulus:{value:Ea.map(n=>n.type==="cumulus"?1:0)},uBankPuff:{value:Ea.map(()=>0)},uHighSun:{value:0},uBankE:{value:Array.from({length:s},()=>new pe.Vector4)},uSunEdgeA:{value:new pe.Vector4},uSunEdgeB:{value:new pe.Vector4},uWindOffset:{value:new pe.Vector3},uCirrusOffset:{value:new pe.Vector2},uCiA:{value:ts.map(()=>new pe.Vector4)},uCiB:{value:ts.map(()=>new pe.Vector4)},uCiC:{value:ts.map(()=>new pe.Vector4)},uCiLook:{value:ts.map(n=>n.look)},uCloudBreath:{value:0},uKeyE:{value:new pe.Vector3},uTwi:{value:new pe.Vector4},uPre:U.uPreExposure,uHazeScale:{value:1},uEyeKeyVis:{value:1},uSprayScale:{value:1}},this._u10=$e.U10_DEFAULT,this._motion={t0:0,low:[0,0],ci:[0,0],evo:0},this._updateClouds(0),this.ambientRT=new pe.WebGLRenderTarget(5,1,{type:pe.FloatType,depthBuffer:!1,minFilter:pe.NearestFilter,magFilter:pe.NearestFilter,generateMipmaps:!1}),this.ambientPass=new Oa(Uf,{...this.common}),this.shadowRT=new pe.WebGLRenderTarget(o.shadowW,o.shadowH,{type:pe.HalfFloatType,depthBuffer:!1,minFilter:pe.LinearFilter,magFilter:pe.LinearFilter,wrapS:pe.ClampToEdgeWrapping,wrapT:pe.ClampToEdgeWrapping,generateMipmaps:!1}),this.shadowPass=new Oa(Vf,{...this.common,uMapOrigin:{value:new pe.Vector3},uMapU:{value:new pe.Vector3},uMapV:{value:new pe.Vector3},uMapRange:{value:new pe.Vector4(-Pr,Pr,jf,Kf)},uMapSize:{value:new pe.Vector2(o.shadowW,o.shadowH)}},{defines:{SHADOW_STEPS:o.shadowSteps}}),U.uCloudShadowMap.value=this.shadowRT.texture,this._shadowStrip=0,this._shadowDirty=!0,this._shaftGainBase=Tt.SHAFT_GAIN,this._shaftGain={value:Tt.SHAFT_GAIN},this._sun=U.uSunDir.value.clone(),this._keyIsSun={value:1},this._night={value:0},this._hiKey=0,Nf()||pn(xa),this._moonTex={value:Gf()},this.moonLoaded=Bf(this._moonTex).catch(n=>console.warn("moon texture",n));let r=()=>({...this.common,uCloudShadowMap:U.uCloudShadowMap,uCloudShadowMatrix:U.uCloudShadowMatrix,uHeightMap:U.uHeightMap,uHeightBounds:U.uHeightBounds,uHasHeightMap:{value:0},uAmbientTex:{value:this.ambientRT.texture},tColor:{value:null},tDepth:{value:null},uProjInv:{value:new pe.Matrix4},uCamWorld:{value:new pe.Matrix4},uCamPos:{value:new pe.Vector3},uNear:{value:.3},uFar:{value:6e4},uPixelAngle:{value:.001},uShaftGain:this._shaftGain,uMoonDir:U.uMoonDir,uMoonSunDir:U.uMoonSunDir,uMoonPhase:U.uMoonPhase,uMoonFrame:U.uMoonFrame,uMoonRadiance:U.uMoonRadiance,uMoonMean:U.uMoonMean,uMoonTex:this._moonTex,uKeyIsSun:this._keyIsSun,uExposure:{value:1},uEqFrame:F0}),i=(n,l)=>[0,1].map(h=>new Oa($f,n,{defines:h?{...l,NIGHT:1}:l}));this._composites=i(r(),{NEAR_STEPS:o.near,FAR_STEPS:o.far,CLOUD_STEPS:o.cloud,LIGHT_STEPS:o.light}),this._skyPasses=i(r(),{SKY_CUBE:1,NEAR_STEPS:o.cubeNear,FAR_STEPS:o.cubeFar,CLOUD_STEPS:o.cubeCloud,LIGHT_STEPS:4}),this.cubeRT=new pe.WebGLCubeRenderTarget(o.cube,{type:pe.HalfFloatType,generateMipmaps:!0,minFilter:pe.LinearMipmapLinearFilter,magFilter:pe.LinearFilter}),this.cubeCam=new pe.CubeCamera(1,10,this.cubeRT),this.cubeCam.coordinateSystem=e.coordinateSystem,this.cubeCam.updateCoordinateSystem(),this.cubePos=new pe.Vector3,this.pmrem=new pe.PMREMGenerator(e),this.pmremRT=null,this._cubeFrame=0,this._cubeInit=!1,U.uSkyCube.value=this.cubeRT.texture,this.setSun(U.uSunDir.value)}get envMap(){return this.pmremRT?this.pmremRT.texture:null}get daylight(){return this.common.uHighSun.value}get composite(){return this._composites[this._night.value]}get skyPass(){return this._skyPasses[this._night.value]}programs(){return[...this._composites,...this._skyPasses].map(e=>[e.mesh,e.camera,null])}get shaftGain(){return this._shaftGainBase}set shaftGain(e){this._shaftGainBase=e,this._applyShaftGain()}_applyShaftGain(){this._shaftGain.value=this._shaftGainBase*(1+(Wo.shaftGain-1)*this._hiKey)}setSun(e,{progressive:t=!1}={}){e&&this._sun.copy(e).normalize();let o=this._sun,s=U.uMoonDir.value,r=Math.asin(pe.MathUtils.clamp(o.y,-1,1))/mn,i=Math.asin(pe.MathUtils.clamp(s.y,-1,1))/mn,n=r>Xf,l=U.uSunDir.value.copy(n?o:s).normalize(),h=n?1:pe.MathUtils.smoothstep(Xf-r,0,rw),c=z0()*h,u=n?[Tt.SUN_ILLUMINANCE,Tt.SUN_ILLUMINANCE,Tt.SUN_ILLUMINANCE]:Df.map(ee=>ee*c),d=Wf(),f=1;if(d){let ee=((d.getTime()/36e5+da.lon/15)%24+24)%24,V=pe.MathUtils.smoothstep,W=ee>=22?V(ee,22,30):ee<6?V(ee+24,22,30):ee<8.5?1:1-V(ee,8.5,11.5);f=1+Tt.MORNING_HAZE*W}let p=this._loading(),m=pe.MathUtils.smoothstep(r,Wo.el0,Wo.el1);f*=p.haze*pe.MathUtils.lerp(1,Wo.haze,m),this.common.uHazeScale.value=f,this.common.uSprayScale.value=p.spray;let v=Rl(0,l.y,1.3*f),x=i>0?Rl(0,s.y,1.3*f)[1]:0,g=hw(r)+z0()*cw*x*Math.max(s.y,0)+Yf,w=pe.MathUtils.clamp(nw/g,1,lw);U.uPreExposure.value=w,U.uSunColor.value.setRGB(u[0]*v[0]*w,u[1]*v[1]*w,u[2]*v[2]*w),this.common.uKeyE.value.set(u[0]*w,u[1]*w,u[2]*w);let E=!n&&r>iw?Tt.SUN_ILLUMINANCE*w:0;this.common.uTwi.value.set(o.x,o.y,o.z,E),this._keyIsSun.value=n?1:0,this._night.value=r<1?1:0,this._mapU=new pe.Vector3().crossVectors(l,new pe.Vector3(0,1,0)),this._mapU.lengthSq()<1e-8&&this._mapU.set(1,0,0),this._mapU.normalize(),this._mapV=new pe.Vector3().crossVectors(this._mapU,l).normalize();let b=Ai,y=(Math.atan2(o.x,-o.z)/mn+360)%360,S=r>0&&y>=180,R=(S?y:fw)*mn,A=!S&&r>0?dw*pe.MathUtils.smoothstep(r,0,uw):0,C=Math.cos(R),H=Math.sin(R);this.common.uSunEdgeA.value.set(Ve.x,Ve.z,C*b.side,H*b.side);let D=1-pe.MathUtils.smoothstep(r,1.5,4.5);this.common.uSunEdgeB.value.set(b.offset-A,b.ragged+620*D,0,b.width+310*D),this._barWeight=pe.MathUtils.smoothstep(r,1.5,5),this.common.uHighSun.value=m;let G=n?r:i;this._hiKey=pe.MathUtils.smoothstep(G,Wo.el0,Wo.el1);let K=ow*Math.max(l.y,0)*this._hiKey;this.shadowPass.uniforms.uMapRange.value.z=jf-K,this.shadowPass.uniforms.uMapRange.value.w=Kf+K,Ea.forEach((ee,V)=>{this.common.uBankPuff.value[V]=ee.type==="cumulus"?0:m*(ee.puff??1)}),this._applyShaftGain();let Z=this._sunChanged&&!this._cubeKeep;this._cubeKeep=t&&this._cubeInit&&!Z&&this._keyWasSun===n,this._keyWasSun=n,this._sunChanged=!0,this._shadowDirty=!0}get windSpeed(){return this._u10}setWindSpeed(e){let t=Math.max(0,Number(e)||0);if(t===this._u10)return;let o=U.uTime.value,s=this._motion,r=this._rates();s.low=[s.low[0]+r.low[0]*(o-s.t0),s.low[1]+r.low[1]*(o-s.t0)],s.ci=[s.ci[0]+r.ci[0]*(o-s.t0),s.ci[1]+r.ci[1]*(o-s.t0)],s.evo+=r.evo*(o-s.t0),s.t0=o,this._u10=t,this._updateClouds(o),this.setSun(null,{progressive:!0})}_rates(){let e=this._u10/$e.U10_DEFAULT,[t,o]=Mi($e.WIND),[s,r]=Mi($e.CI_WIND),i=1+$e.CI_COUPLING*(e-1),[n,l]=$e.EVOLVE_WIND_RANGE;return{low:[t*e,o*e],ci:[s*i,r*i],evo:pe.MathUtils.clamp(1+$e.EVOLVE_WIND*(e-1),n,l)}}_loading(){let e=this._u10-$e.U10_DEFAULT,[t,o]=Tt.WIND_LOADING_RANGE;return{haze:pe.MathUtils.clamp(1+Tt.HAZE_WIND*e,t,o),spray:pe.MathUtils.clamp(1+Tt.SPRAY_WIND*e,t,o)}}_updateClouds(e){let t=this.common,o=this._motion,s=this._rates(),r=e-o.t0,i=o.low[0]+s.low[0]*r,n=o.low[1]+s.low[1]*r,l=o.evo+s.evo*r;t.uWindOffset.value.set(i,0,n);let[h,c]=Mi($e.CI_WIND);t.uCirrusOffset.value.set(o.ci[0]+s.ci[0]*r,o.ci[1]+s.ci[1]*r),t.uCloudBreath.value=2*Math.PI*e/$e.BREATH_PERIOD%(2*Math.PI*10);let u=Math.PI/180,d=Math.hypot(h,c),f=$e.CI_SWAY*Math.sin(2*Math.PI*e/$e.CI_SWAY_PERIOD)/d;ts.forEach((p,m)=>{t.uCiA.value[m].set(Math.sin(p.az*u)*p.dist+h*f,-Math.cos(p.az*u)*p.dist+c*f,p.len,p.wid),t.uCiB.value[m].set(Math.sin(p.angle*u),-Math.cos(p.angle*u),p.density,p.hook),t.uCiLook.value[m]=p.look*(1-.8*p.bars*(1-(this._barWeight??1))),t.uCiC.value[m].set(p.bend,p.seg,p.veil,p.bars*(this._barWeight??1)*(1-t.uHighSun.value))}),Ea.forEach((p,m)=>{let v=p.angle*u,x=p.roll*u,g=Math.sin(x),w=-Math.cos(x),E=p.sway*Math.sin(2*Math.PI*e/p.swayPeriod+m),b=i,y=n;if(p.type!=="cumulus"&&p.rolls>0){let R=i*g+n*w;b=g*R,y=w*R}let S=p.approach?p.approach*t.uStorm.value/Math.hypot(p.cx,p.cz):0;t.uBankA.value[m].set(p.cx*(1-S)-w*E,p.cz*(1-S)+g*E,p.len,p.wid),t.uBankB.value[m].set(Math.sin(v),-Math.cos(v),p.base,p.top),t.uBankC.value[m].set(p.coverage*(1+(Wo.cover-1)*t.uBankPuff.value[m]),p.density,p.scale,p.seed),t.uBankD.value[m].set(g,w,p.stretch,p.rolls),t.uBankE.value[m].set(-b,-y,$e.EVOLVE*p.boil*l,p.phase??0)}),t.uSunEdgeB.value.z=Ai.boil*$e.BOIL*e}_placeShadowMap(e){let t=this.q,o=this.shadowPass.uniforms.uMapRange.value,s=2*Pr/t.shadowW,r=(o.w-o.z)/t.shadowH,i=e.position,n=new pe.Vector3(i.x,0,i.z),l=Math.round(n.dot(this._mapU)/s)*s,h=Math.round(n.dot(this._mapV)/r)*r,c=U.uSunDir.value,u=n.dot(c),d=new pe.Vector3().addScaledVector(this._mapU,l).addScaledVector(this._mapV,h).addScaledVector(c,u);this._mapCentre=n;let f=this.shadowPass.uniforms;f.uMapOrigin.value.copy(d),f.uMapU.value.copy(this._mapU),f.uMapV.value.copy(this._mapV);let p=1/(2*Pr),m=1/(o.w-o.z),v=this._mapU,x=this._mapV,g=-d.dot(v)*p+.5,w=(-d.dot(x)-o.z)*m;U.uCloudShadowMatrix.value.set(v.x*p,v.y*p,v.z*p,g,x.x*m,x.y*m,x.z*m,w,0,0,0,0,0,0,0,1)}_keyVisAt(e){let t=U.uSunDir.value;if(t.y<=0)return 1;let o=1;for(let s=0,r=8;s<18&&o>0;s++,r*=1.45){let i=e.y+t.y*r;if(i>1100)break;o=Math.min(o,pe.MathUtils.clamp(.5+(i-xe(e.x+t.x*r,e.z+t.z*r))/(.02*r+4),0,1))}return o}update(e,t,o,s=0){(o>0||this._lastSwell!==s)&&(this._storm=pw(this._storm,s,o),this._lastSwell=s),this.common.uStorm.value=this._storm,this._lightning(this._storm,this._reducedMotion?.matches?0:o,this.common.uFlash.value);let r=U.uTime.value;this.common.uEyeKeyVis.value=this._keyVisAt(t.position),this._updateClouds(r),this._sunChanged&&(this.ambientPass.render(e,this.ambientRT),this._sunChanged=!1,this._cubeKeep||(this._cubeInit=!1),this._cubeKeep=!1);let i=this.q;if((!this._mapCentre||Math.hypot(t.position.x-this._mapCentre.x,t.position.z-this._mapCentre.z)>Pr*.25)&&(this._shadowDirty=!0),this._shadowDirty)this._placeShadowMap(t),this._renderShadow(e,0,i.shadowH),this._shadowDirty=!1,this._shadowStrip=0;else{let n=Math.ceil(i.shadowH/i.shadowStrips),l=this._shadowStrip*n;this._renderShadow(e,l,Math.min(n,i.shadowH-l)),this._shadowStrip=(this._shadowStrip+1)%i.shadowStrips}if(this._cubeInit){let n=this._cubeFrame++%sw;n===0&&this.cubePos.copy(t.position),n<6&&this._renderCubeFace(e,n),n===6&&this._updatePMREM()}else{this.cubePos.copy(t.position);for(let n=0;n<6;n++)this._renderCubeFace(e,n);this._updatePMREM(),this._cubeInit=!0,this._cubeFrame=0}}_renderShadow(e,t,o){let s=this.shadowRT;s.scissor.set(0,t,s.width,o),s.scissorTest=!0,this.shadowPass.render(e,s),s.scissorTest=!1}_renderCubeFace(e,t){let o=this.cubeCam.children[t];this.cubeCam.position.set(0,0,0),this.cubeCam.updateMatrixWorld(!0);let s=this.skyPass.uniforms;s.uProjInv.value.copy(o.projectionMatrixInverse),s.uCamWorld.value.copy(o.matrixWorld),s.uCamPos.value.copy(this.cubePos),s.uPixelAngle.value=Math.PI/2/this.q.cube,s.uHasHeightMap.value=U.uHeightMap.value?1:0;let r=this.cubeRT.texture;r.mipmapsAutoUpdate=t===5,this.skyPass.render(e,this.cubeRT,t),r.mipmapsAutoUpdate=!0}_updatePMREM(){this.pmremRT=this.pmrem.fromCubemap(this.cubeRT.texture,this.pmremRT)}render(e,t,o,s,r){let i=this.composite.uniforms;s.updateMatrixWorld(),i.tColor.value=t,i.tDepth.value=o,i.uProjInv.value.copy(s.projectionMatrixInverse),i.uCamWorld.value.copy(s.matrixWorld),i.uCamPos.value.setFromMatrixPosition(s.matrixWorld),i.uNear.value=s.near,i.uFar.value=s.far;let n=e.getDrawingBufferSize(new pe.Vector2),l=r?r.height:n.y;i.uPixelAngle.value=s.fov*Math.PI/180/l,i.uHasHeightMap.value=U.uHeightMap.value?1:0,i.uExposure.value=e.toneMappingExposure,this.composite.render(e,r)}dispose(){for(let e of[this.luts.trans,this.luts.ms,this.noise.shape,this.noise.detail,this.noise.flat,this.ambientRT,this.shadowRT,this.cubeRT,this.pmremRT])e?.dispose();this._moonTex.value?.dispose();for(let e of[this.ambientPass,this.shadowPass,...this._composites,...this._skyPasses])e.dispose();this.pmrem.dispose()}};import*as je from"./vendor/three-0.187.0/three.module.js";It();import*as Qs from"./vendor/three-0.187.0/three.module.js";var Ut=160,gn=.04;function Qf(a){let e=new Map,t=new Uint8Array(Ut*Ut*4),o=new Qs.DataTexture(t,Ut,Ut);o.magFilter=o.minFilter=Qs.LinearFilter;let s=new Qs.Vector2,r=-1/0;function i(l,h){let c=e.get(Math.round(h*2));return c?.h[Math.round(l*2)-c.start]??0}function n(l,h){let c=Math.round(h.x*2)-Ut/2,u=Math.round(h.z*2)-Ut/2;if(!(l>=r&&l-r<.2&&Math.abs(c-s.x)<6&&Math.abs(u-s.y)<6)){r=l,s.set(c,u),t.fill(128);for(let d=u;d<u+Ut;d++){let f=d/2;if(f<zt[0]||f>zt[1])continue;let p=ya(f).x;if(Math.abs(h.x-p)>80)continue;if(!e.has(d)){let b=Math.round(2*p)-Ut/2,y=Float32Array.from({length:Ut},(S,R)=>xe((b+R)/2,f));e.set(d,{start:b,base:y,h:new Float32Array(Ut),edge:0,time:-1/0})}let m=e.get(d),{start:v,base:x,h:g}=m,w=a.swashEdgeAt(f,l),E=l>m.time&&l-m.time<1?Math.max(-.12,Math.min(.12,w-m.edge)):0;m.edge=w,m.time=l;for(let b=1;b<Ut-2;b++){let y=w-(x[b]+x[b+1]+g[b]+g[b+1])/2;if(y<=0||y>=.22||!E)continue;let S=Math.sin(Math.PI*y/.22),R=1+.35*Math.sin(2.2*f+.25*b),A=S*(E*(E>0?.045:.054*R)+Math.abs(E)*2*(g[b]-g[b+1])),C=Math.max(g[b]-gn,-gn-g[b+1],Math.min(A,g[b]+gn,gn-g[b+1]));g[b]-=C,g[b+1]+=C}for(let b=Math.max(1,c-v);b<Math.min(Ut-1,c+Ut-v);b++){let y=4*((d-u)*Ut+v+b-c);t[y]=128+Math.round(3e3*g[b]),t[y+1]=128+Math.round(1500*(g[b+1]-g[b-1]))}}for(let d=Ut*4;d<t.length-Ut*4;d+=4)t[d+2]=128+Math.round((t[d+Ut*4]-t[d-Ut*4])/2);o.needsUpdate=!0}}return{texture:o,origin:s,update:n,height:i}}var Zf={high:{nTheta:512,sectors:16,s0:.02,sR:.3,R:36},low:{nTheta:512,sectors:16,s0:.025,sR:.35,R:26}},Wr=384,ms=.25,mw=4,xn=.05;function vw({s0:a,sR:e,R:t}){let o=(e-a)/t,s=[0];for(let r=1;;r++){let i=a/o*(Math.exp(o*r)-1);if(i>=t){s.push(t);break}s.push(i)}return s}function gw(a,{nTheta:e,sectors:t},o){let s=e/t,r=s+1,i=o.length,n=new Float32Array(r*i*3),l=new Float32Array(r*i),h=2*Math.PI/e;for(let x=0;x<r;x++){let g=(a*s+x)*h,w=Math.cos(g),E=Math.sin(g);for(let b=0;b<i;b++){let y=o[b],S=x*i+b;n[S*3]=w*y,n[S*3+2]=E*y;let R=b<i-1?o[b+1]-y:y-o[b-1];l[S]=Math.max(R,y*h)}}let c=new Uint32Array((r-1)*(i-1)*6),u=0;for(let x=0;x<r-1;x++)for(let g=0;g<i-1;g++){let w=x*i+g,E=w+1,b=w+i,y=b+1;c[u++]=w,c[u++]=b,c[u++]=E,c[u++]=E,c[u++]=b,c[u++]=y}let d=new je.BufferGeometry;d.setAttribute("position",new je.BufferAttribute(n,3)),d.setAttribute("aSpacing",new je.BufferAttribute(l,1)),d.setIndex(new je.BufferAttribute(c,1));let f=o[i-1],p=(a+.5)*s*h,m=new je.Vector3(Math.cos(p)*f*.5,0,Math.sin(p)*f*.5),v=0;for(let x=0;x<r*i;x++)v=Math.max(v,Math.hypot(n[x*3]-m.x,n[x*3+2]-m.z));return d.boundingSphere=new je.Sphere(m,Math.hypot(v,5)),d}var xw=`
precision highp float;
in vec3 position;
in vec3 normal;
in vec4 aGeo0;
in vec4 aGeo1;
in float aShoreT;
uniform mat4 modelViewMatrix;
uniform mat4 projectionMatrix;
out vec3 vN;
out float vY;
out float vT;
out vec4 vG0;
out vec4 vG1;
void main() {
  vN = normal; vY = position.y; vT = aShoreT; vG0 = aGeo0; vG1 = aGeo1;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`,ww=`
precision highp float;
precision highp int;
uniform int uLayer;
in vec3 vN;
in float vY;
in float vT;
in vec4 vG0;
in vec4 vG1;
layout(location = 0) out vec4 o;
void main() {
  vec3 n = normalize(vN);
  o = uLayer == 0 ? vec4(vY, n.x, n.z, vT) : uLayer == 1 ? vG0 : vG1;
}`,bw=`
#define SAND_VERTEX
attribute float aSpacing;
uniform sampler2D uBed;
uniform vec2 uBedOrigin;
uniform sampler2DArray uClip;  // layers: height, normal x, z, shore T; aGeo0; aGeo1
uniform vec4 uClipRect;    // west x, south z, texel (m), texels per side
uniform vec4 uPatchV;      // centre x, mesh origin y, centre z, outer radius
varying vec3 vWPos;
varying vec3 vWNrm;
varying vec4 vGeo0;
varying vec4 vGeo1;
varying float vShoreT;
varying float vBaseY;
${St}
#ifndef C_SAND_DRY
${nt}
#endif
${ss}
${Ei}
vec4 sp_bilin(int layer, ivec2 i, vec2 f) {
  return mix(mix(texelFetch(uClip, ivec3(i, layer), 0), texelFetch(uClip, ivec3(i + ivec2(1, 0), layer), 0), f.x),
             mix(texelFetch(uClip, ivec3(i + ivec2(0, 1), layer), 0), texelFetch(uClip, ivec3(i + ivec2(1, 1), layer), 0), f.x), f.y);
}
`,yw=`
vec2 spXZ = uPatchV.xz + position.xz;
vec2 spF = clamp(vec2(spXZ.x - uClipRect.x, uClipRect.y - spXZ.y) / uClipRect.z - 0.5, vec2(0.0), vec2(uClipRect.w - 1.001));
ivec2 spI = ivec2(floor(spF));
vec2 spT = spF - floor(spF);
vec4 spC0 = sp_bilin(0, spI, spT);
vec4 spG0 = sp_bilin(1, spI, spT);
vec4 spG1 = sp_bilin(2, spI, spT);
vec3 spNb = normalize(vec3(spC0.y, sqrt(max(1.0 - spC0.y * spC0.y - spC0.z * spC0.z, 0.0)), spC0.z));
vec3 objectNormal = spNb;
`,_w=`
float spR = length(position.xz);
float spRin = uSandPatch.z;
// Relief only on open sand, faded out before the hand-over radius, the
// bluff toe, headland ground and rocks.
float spOwn = smoothstep(-0.45, -0.85, spG0.x) * (1.0 - smoothstep(0.1, 0.2, spG1.x)) * (1.0 - step(0.005, spG1.y));
float spFade = (1.0 - smoothstep(spRin - 3.0, spRin - 0.4, spR)) * spOwn;
vec3 bed = textureLod(uBed, (spXZ * 2.0 - uBedOrigin + 0.5) / 160.0, 0.0).rgb;
bed = (bed * 255.0 - 128.0) * spFade;
spC0.x += bed.x / 3000.0;
spNb = normalize(spNb - vec3(bed.y, 0.0, bed.z) / 1500.0);
float spH = spFade > 0.001 ? spFade * sandDisplacement(vec3(spXZ.x, spC0.x, spXZ.y), spNb, spG0.x, spG0.w, aSpacing) : 0.0;
// Under the terrain wherever both draw.
float spSink = max(smoothstep(spRin - 0.4, spRin, spR), smoothstep(-0.45, -0.35, spG0.x)) * (0.004 + 0.00015 * spR);
// Stranded foam has real volume here (waves' strandedFoamHeight, 0-3 cm, the
// same lace their bubble clumps sit on); it fades out with the relief.
// The crest history determines the reach, including storm run-up.
float spFoamH = spC0.w > -0.5 && spR < spRin - 0.4
  ? (1.0 - smoothstep(spRin - 3.0, spRin - 0.4, spR)) * strandedFoamHeight(vec3(spXZ.x, sandSwashGround(vec3(spXZ.x, spC0.x, spXZ.y)), spXZ.y), spC0.w) : 0.0;
float spY = spC0.x + spH + spFoamH - spSink;
vec3 transformed = vec3(position.x, spY - uPatchV.y, position.z);
vWPos = vec3(spXZ.x, spY, spXZ.y);
vWNrm = spNb;
vGeo0 = spG0;
vGeo1 = spG1;
vShoreT = spC0.w;
vBaseY = spC0.x;
`,Ew=`
varying vec3 vWPos;
varying vec3 vWNrm;
varying vec4 vGeo0;
varying vec4 vGeo1;
varying float vShoreT;
varying float vBaseY;
uniform int uSandDebug;
${St}
#ifndef C_SAND_DRY
${nt}
#endif
${Aa}
${Io}
${_r}
${ss}
${rs}
${zi}
float gSunVis; float gSkyVis; float gMirrorW; float gF0;
`,Sw=`
if (vGeo0.x > -0.25 || vGeo1.x > 0.25 || vGeo1.y > 0.02) discard;
vec3 spNg = normalize(vWNrm);
// Same driftwood contact as the terrain: banked sand tilts the base normal
// and the log hides part of the sky. The drift stays shading only: as
// geometry, its 0.25 m map shows as saw-teeth along the logs.
vec2 spContact = contactAt(vWPos.z, vGeo0.w);
vec3 spPb = vec3(vWPos.x, vBaseY, vWPos.z);
// Detail LOD from the undisplaced surface, exactly as the terrain sees it.
float spFoot = max(length(fwidth(spPb)), 1e-4);
vec4 spFoam = sandFoam(vec3(spPb.x, sandSwashGround(spPb), spPb.z), spNg, vShoreT, spFoot);
// The foam's shading follows its displaced surface close up, and the
// footprint-filtered bump further out (as on the terrain).
vec3 spNb = sandBump(spPb, spNg, spContact.y + sandFoamHeight(spFoam));
SandOut so = sandSurfaceD(vWPos, dFdx(spPb.xz), dFdy(spPb.xz), spFoot, spNg, spNb, vBaseY, vGeo0.x, vGeo0.w, vShoreT, spFoam);
diffuseColor.rgb = so.albedo;
{
  // Same light visibility as the terrain's sand.
  float bluffH = vGeo1.w;
  float toeOcc = bluffH / (bluffH + 2.0 * max(-vGeo0.x, 0.0) + 1.0);
  gSkyVis = clamp(terrainSkyVisibility(vWPos) * (1.0 - 0.45 * toeOcc) * (1.0 - spContact.x), 0.0, 1.0);
  float sun = cloudShadow(vWPos);
  if (dot(spNg, uSunDir) > -0.05 && sun > 0.0) sun *= terrainShadow(vWPos, spNg, uSunDir);
  else sun = 0.0;
  // The projected shadows of the logs, kelp and plants (grassShadow.js).
  gSunVis = sun * so.shadow * grassShadowAt(vViewPosition.z, 0.0);
  gMirrorW = so.mirror;
  gF0 = so.f0;
}
`,Tw=`
if (uSandDebug == 1) gl_FragColor = vec4(vec3(gSunVis), 1.0);
if (uSandDebug == 2) gl_FragColor = vec4(so.albedo, 1.0);
if (uSandDebug == 3) gl_FragColor = vec4(so.N * 0.5 + 0.5, 1.0);
if (uSandDebug == 4) gl_FragColor = vec4(so.water, so.mirror, so.wet, 1.0);
if (uSandDebug == 5) gl_FragColor = vec4(vec3(0.5 + so.h * 40.0), 1.0);
if (uSandDebug == 6) gl_FragColor = vec4(mirrorRadiance(vWPos, so.N, so.rough), 1.0);
if (uSandDebug == 7) gl_FragColor = vec4(mirrorRadiance(vWPos, vec3(0.0, 1.0, 0.0), 0.05), 1.0);
`;function Jf({terrain:a,quality:e="high"}={}){let t=Zf[e]||Zf.high;Bh(es());let o=vw(t),s=t.R,r=t.R-1,i=new je.WebGLArrayRenderTarget(Wr,Wr,3,{type:je.FloatType,format:je.RGBAFormat,minFilter:je.NearestFilter,magFilter:je.NearestFilter,generateMipmaps:!1,depthBuffer:!0}),n={value:0},l=new je.Scene,h=new je.Mesh(a.mesh.geometry,new je.RawShaderMaterial({vertexShader:xw,fragmentShader:ww,glslVersion:je.GLSL3,uniforms:{uLayer:n}}));h.frustumCulled=!1,l.add(h);let c=Wr*ms/2,u=new je.OrthographicCamera(-c,c,c,-c,1,5e3);u.up.set(0,0,-1);let d=new je.Vector2(NaN,NaN),f=Qf(es()),p={uBed:{value:f.texture},uBedOrigin:{value:f.origin},uClip:{value:i.texture},uClipRect:{value:new je.Vector4(0,0,ms,Wr)},uPatchV:{value:new je.Vector4(0,0,0,s)},uSandDebug:{value:0}},m=new je.MeshStandardMaterial({color:16777215,roughness:1,metalness:0});m.name="sand-patch",m.onBeforeCompile=b=>{Object.assign(b.uniforms,gt,Ra(),Sr,rt,is,Pa,p),b.vertexShader=b.vertexShader.replace("#include <common>",`#include <common>
${bw}`).replace("#include <beginnormal_vertex>",yw).replace("#include <begin_vertex>",_w),b.fragmentShader=b.fragmentShader.replace("#include <common>",`#include <common>
${Ew}`).replace("#include <color_fragment>",`#include <color_fragment>
${Sw}`).replace("#include <roughnessmap_fragment>","float roughnessFactor = so.rough;").replace("#include <normal_fragment_maps>","normal = normalize((viewMatrix * vec4(so.N, 0.0)).xyz);").replace("#include <lights_fragment_begin>",`${sn}
${Ma("gSunVis")}`).replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
${Ni("gF0")}`).replace("#include <lights_fragment_maps>",`#include <lights_fragment_maps>
${Wi("gMirrorW","vWPos","so.N")}`).replace("#include <aomap_fragment>",`reflectedLight.indirectDiffuse *= gSkyVis;
reflectedLight.indirectSpecular *= mix(gSkyVis, 1.0, gMirrorW);`).replace("#include <opaque_fragment>",Bi).replace("#include <dithering_fragment>",`#include <dithering_fragment>
${p.uSandDebug.value?Tw:""}`),fa(b)},m.customProgramCacheKey=()=>`beach-sand-patch-v2${p.uSandDebug.value?"-debug":""}`;let v=new je.Group;v.name="sand-patch";let x=[];for(let b=0;b<t.sectors;b++){let y=new je.Mesh(gw(b,t,o),m);y.receiveShadow=!0,y.castShadow=!1,y.matrixAutoUpdate=!1,x.push(y),v.add(y)}let g=x.reduce((b,y)=>b+y.geometry.attributes.position.count,0);function w(b,y,S){u.position.set(y,2500,S),u.lookAt(y,0,S),u.updateMatrixWorld();let R=b.getRenderTarget(),A=b.shadowMap.autoUpdate;b.shadowMap.autoUpdate=!1;for(let C=0;C<3;C++)n.value=C,b.setRenderTarget(i,C),b.clear(),b.render(l,u);b.setRenderTarget(R),b.shadowMap.autoUpdate=A,d.set(y,S),p.uClipRect.value.set(y-c,S+c,ms,Wr)}let E={object:v,material:m,rings:o.length,vertices:g,sediment:f,radius:r,debug:p.uSandDebug,enabled:!0,invalidate(){d.set(NaN,NaN)},update(b,y,S=0){let R=y.position,A=xe(R.x,R.z),C=E.enabled&&R.y-A<40;if(v.visible=C,rt.uSandPatch.value.w=C?1:0,!C)return;f.update(S,R);let H=Math.round(R.x/xn)*xn,D=Math.round(R.z/xn)*xn;Math.hypot(H-d.x,D-d.y)<mw||w(b,Math.round(H/ms)*ms,Math.round(D/ms)*ms);for(let G of x)G.position.set(H,A,D),G.updateMatrix();p.uPatchV.value.set(H,A,D,s),rt.uSandPatch.value.set(H,D,r,1)},dispose(){f.texture.dispose(),i.dispose(),h.material.dispose();for(let b of x)b.geometry.dispose();m.dispose()}};return E}var wn={AgX:Ie.AgXToneMapping,ACES:Ie.ACESFilmicToneMapping,Neutral:Ie.NeutralToneMapping},H0=[new Ie.Plane(new Ie.Vector3(0,1,0),1e9)],D0=class extends Pt{constructor(e,t,o){super(),this.scene=e,this.camera=t,this.atmosphere=o,this.underwater=null,this.target=new Ie.WebGLRenderTarget(1,1,{type:Ie.HalfFloatType,depthTexture:new Ie.DepthTexture(1,1,Ie.FloatType)}),this.target.depthTexture.format=Ie.DepthFormat}setSize(e,t){this.target.setSize(e,t)}render(e,t){e.setRenderTarget(this.target),e.setClearColor(0,0),e.clear();let o=e.clippingPlanes;e.clippingPlanes=H0,e.render(this.scene,this.camera),e.clippingPlanes=o;let s=this.renderToScreen?null:t,r=this.underwater;(!r||r.state!=="under")&&this.atmosphere.render(e,this.target.texture,this.target.depthTexture,this.camera,s),r?.composite(e,this.target,s)}dispose(){this.target.dispose()}},Rw=()=>new Promise(a=>setTimeout(a,0)),Zs=a=>new Promise(e=>setTimeout(e,a));async function ep(a){let{canvas:e,quality:t="high",onProgress:o=()=>{},tick:s=Rw,heavy:r=async()=>{},sliceGap:i=0}=a,n=a.width,l=a.height;Fc(!!a.canyon);let h=[],c=performance.now(),u="boot",d=X=>{let se=performance.now();h.push([u,Math.round(se-c)]),a.log?.(`${u} done (${Math.round(se-c)} ms); ${X}`),u=X,c=se},f=new Ie.WebGLRenderer({canvas:e,antialias:!1,powerPreference:"high-performance"});f.setPixelRatio(a.pixelRatio??1),f.setSize(n,l,!1),f.shadowMap.enabled=!0,f.shadowMap.type=Ie.PCFShadowMap;let p={toneCurve:wn[a.toneCurve]?a.toneCurve:"Neutral",minutesBeforeSunset:a.minutesBeforeSunset??35};f.toneMapping=wn[p.toneCurve],f.toneMappingExposure=a.exposure??.5;let m=new Ie.Scene,v=new Ie.PerspectiveCamera(55,n/l,ur,dc),x=xa.getTime()+35*6e4,g=new Ie.Vector3,w=X=>{let se=new Date(x-X*6e4),be=Ko(se,da.lat,da.lon);return _c(be.elevation,be.azimuth,g),U.uSunDir.value.copy(g),pn(se),be};w(p.minutesBeforeSunset);let E=50,b=null,y=-1/0;o("Building the sky\u2026",.02),await s(),await r(),d("sky");let S=new vn(f,{quality:t});S.setSun(g);let R=Zs(i).then(r).then(()=>Qi(f,{quality:t,names:Object.keys(Oo),progressive:a.progressiveBake??!0,between:()=>Zs(i).then(r)})).then(()=>a.log?.("texture sets baked"),X=>console.warn("texture bake",X));o("Shaping the coast\u2026",.08),await s(),d("terrain");let A=Mu({quality:t});m.add(A.mesh);let C=Gu();m.add(C),C.traverse(X=>{X.isMesh&&X.castShadow&&A.grass.userData.addContact(X)});let H=Gh({quality:t,renderer:f,...a.sandBase?{base:a.sandBase}:{}}).catch(X=>console.warn("sand textures",X));d("driftwood+sand");let D=Jf({terrain:A,quality:t});m.add(D.object),o("Solving wave refraction\u2026",.5),await s(),d("waves+ocean");let G=es(),K=Vi(G,{quality:t});m.add(K),Lt.update(f);let Z=$u(G,{quality:t});m.add(Z);let ee=af(G,{quality:t});m.add(ee);let V=nf(f,G,{quality:t}),W=qh({renderer:f,waveField:G,sediment:D.sediment}),Y=hf(f,K,{quality:t});m.add(Y.mesh);let q=new Ie.DirectionalLight(16777215,1);q.castShadow=!0,q.shadow.mapSize.set(4096,4096);let ue=q.shadow.camera;ue.left=-100,ue.right=100,ue.top=100,ue.bottom=-100,ue.near=1,ue.far=3e3,q.shadow.bias=0,q.shadow.normalBias=.04,m.add(q,q.target);let I=Jh(f,{scene:m,terrain:A,waveField:G,quality:t});I.include(C,q);let L=new Ie.Vector3,_=new Ie.Vector3,M=new Ie.Vector3,z=()=>{let X=U.uSunColor.value,se=Math.max(X.r,X.g,X.b,1e-6);q.color.setRGB(X.r/se,X.g/se,X.b/se),q.intensity=se;let be=(ue.right-ue.left)/q.shadow.mapSize.x;M.copy(U.uSunDir.value).negate(),L.crossVectors(M,Ie.Object3D.DEFAULT_UP).normalize(),_.crossVectors(L,M);let Ke=v.position,Re=Math.round(Ke.dot(L)/be)*be,fe=Math.round(Ke.dot(_)/be)*be;q.target.position.copy(L).multiplyScalar(Re).addScaledVector(_,fe).addScaledVector(M,Ke.dot(M)),q.position.copy(q.target.position).addScaledVector(U.uSunDir.value,1500)};o("Setting up the lens\u2026",.62),d("reflection+post");let P=new Qr(f);P.setPixelRatio(f.getPixelRatio());let k=new D0(m,v,S);P.addPass(k);let T=Af({renderer:f,scene:m,camera:v,ocean:K,near:Y,ripples:V,waveField:G,quality:t,sceneTarget:k.target,land:[...A.mesh.children,C,K,Y.mesh,Z,ee]});T.caustics=a.caustics??!0,k.underwater=T,P.addPass(T.lensPass);let F=new ei(f,{compensation:a.ev??0});F.enabled=a.eyeAdaptation??!0,P.addPass(F);let B=new ti(F);P.addPass(B);let N=new _s(new Ie.Vector2(n,l),.35,.6,18),te=1500;N.materialHighPassFilter.fragmentShader=N.materialHighPassFilter.fragmentShader.replace("varying vec2 vUv;",`varying vec2 vUv;
      uniform vec2 uTexel;   // one full-resolution pixel (uv)
      uniform vec4 uSunUv;   // the sun on screen (uv), its exempt radius (px), 1 if in front
      vec3 karisTap( vec2 o, float k, inout float wsum ) {
        vec3 c = texture2D( tDiffuse, vUv + o * uTexel ).rgb;
        float w = 1.0 / ( 1.0 + luminance( c ) / k );
        wsum += w;
        return c * w;
      }`).replace("vec4 texel = texture2D( tDiffuse, vUv );",`
      float nearSun = uSunUv.w * ( 1.0 - smoothstep( uSunUv.z, 2.0 * uSunUv.z, length( ( vUv - uSunUv.xy ) / uTexel ) ) );
      float wsum = 0.0;
      vec3 k = karisTap( vec2( -1.0, -1.0 ), luminosityThreshold, wsum ) + karisTap( vec2( 1.0, -1.0 ), luminosityThreshold, wsum )
             + karisTap( vec2( -1.0, 1.0 ), luminosityThreshold, wsum ) + karisTap( vec2( 1.0, 1.0 ), luminosityThreshold, wsum );
      vec4 texel = vec4( mix( k / wsum, texture2D( tDiffuse, vUv ).rgb, nearSun ), 1.0 );`).replace("gl_FragColor = mix( outputColor, texel, alpha );",`
      float cap = mix( ${te.toFixed(1)}, 1e9, nearSun );
      gl_FragColor = mix( outputColor, texel * min( 1.0, cap / max( v, 1e-6 ) ), alpha );`),N.highPassUniforms.uTexel={value:new Ie.Vector2(1/n,1/l)},N.highPassUniforms.uSunUv={value:new Ie.Vector4};let J=new Ie.Vector3,ae=()=>{J.copy(U.uSunDir.value).multiplyScalar(1e4).add(v.position).project(v);let X=J.z<1&&Math.abs(J.x)<1.5&&Math.abs(J.y)<1.5,se=f.getPixelRatio()*l/(v.fov*Math.PI/180);N.highPassUniforms.uSunUv.value.set(J.x*.5+.5,J.y*.5+.5,Math.max(12,.035*se),X?1:0)};P.addPass(N),P.addPass(new Jr);let me=new oi;me.enabled=a.antialias??!0,P.addPass(me);let ie=a.time??0;U.uTime.value=ie,G.setClock(x-p.minutesBeforeSunset*6e4,ie);let ve=new Map,we=[],de={renderer:f,scene:m,camera:v,atmosphere:S,waveField:G,terrain:A,driftwood:C,ocean:K,nearPatch:Y,foamBubbles:Z,breakers:ee,ripples:V,sand:D,footprints:W,wetReflection:I,underwater:T,composer:P,autoExposure:F,bloom:N,fxaa:me,sun:q,shared:U,startup:h,stage:d,paused:!!a.paused,get time(){return ie},set time(X){ie=X,U.uTime.value=X},get toneCurve(){return p.toneCurve},set toneCurve(X){wn[X]&&(p.toneCurve=X,f.toneMapping=wn[X])},get antialias(){return me.enabled},set antialias(X){me.enabled=!!X},get swellHeight(){return G.swell},set swellHeight(X){G.setSwell(X)},get windSpeed(){return oa()},set windSpeed(X){yl(X),S.setWindSpeed?.(oa())},get seaTemp(){return sh()},set seaTemp(X){ih(X)},get surfactant(){return rh()},set surfactant(X){nh(X)},get minutesBeforeSunset(){return p.minutesBeforeSunset},set minutesBeforeSunset(X){p.minutesBeforeSunset=X,b=X},texturesReady:Promise.all([R,H,S.moonLoaded]),setSize(X,se,be=f.getPixelRatio()){n=X,l=se,be!==f.getPixelRatio()&&(f.setPixelRatio(be),P.setPixelRatio(be)),f.setSize(X,se,!1),P.setSize(X,se),N.highPassUniforms.uTexel.value.set(1/(X*f.getPixelRatio()),1/(se*f.getPixelRatio())),T.setSize(k.target.width,k.target.height),v.aspect=X/se,v.updateProjectionMatrix()},frame(X){if(Lt.update(f),de.paused||(ie+=X),U.uTime.value=ie,b!==null&&performance.now()-y>=E){w(b),S.setSun(g,{progressive:!0});let be=x-b*6e4;Math.abs(be-1e3*ie-G.epoch)>5e3&&G.setClock(be,ie),b=null,y=performance.now()}Si(G,ie);let se=G.tide(ie);I.planeY=.3+se,I.clipY=se,S.update(f,v,de.paused?0:X,G.swell),m.environment=S.envMap,z(),A.grass.userData.update(f,v),D.update(f,v,ie),W.update(ie,v),T.beforeRipples(X),G.gpu().followCoast(v.position,ie,oa()),V.update(f,v,ie),Y.update(v,T.surfaceAtCamera??G.levelAt(v.position.z,ie)),T.update(ie,X),ee.update(ie,v),I.update(f,m,v,T.state!=="under"),T.beginFrame(),T.setCamera(),F.daylight=S.daylight,F.submerged=T.state!=="air"&&v.position.y<(T.surfaceAtCamera??G.levelAt(v.position.z,ie)),ae(),B.update(),A.grass.visible&&A.grass.userData.renderShadows(f,v);try{P.render(X)}finally{A.grass.userData.shadowsOff(),T.endFrame()}},samplerAudit(){let X=[...we];return m.traverse(se=>{for(let be of[].concat(se.material||[]))X.push([se,be])}),gc(f,ve,X)},async gpuIdle(){let X=f.getContext(),se=X.fenceSync(X.SYNC_GPU_COMMANDS_COMPLETE,0);if(se){for(X.flush();X.clientWaitSync(se,0,0)===X.TIMEOUT_EXPIRED;)await new Promise(be=>setTimeout(be,4));X.deleteSync(se)}},async compileAll({log:X=null}={}){let se=[],be=f.render,Ke=f.readRenderTargetPixelsAsync,Re=f.toneMappingExposure,fe=de.paused;f.render=(Q,oe)=>{let le=[];Q.traverse(ge=>{(ge.isMesh||ge.isPoints||ge.isLine||ge.isSprite)&&le.push([ge,ge.material])}),se.push({s:Q,c:oe,items:le,screen:f.getRenderTarget()===null,clipping:f.clippingPlanes.slice(),local:f.localClippingEnabled})},f.readRenderTargetPixelsAsync=()=>Promise.reject(new Error("dry run")),de.paused=!0;try{de.frame(0)}finally{f.render=be,f.readRenderTargetPixelsAsync=Ke,de.paused=fe}for(let[Q,oe,le]of T.programs())se.push({s:le||Q,c:oe,items:[[Q,Q.material]],screen:!1,clipping:le===m?H0:[],local:!1});for(let[Q,oe,le]of Y.programs())se.push({s:le||Q,c:oe,items:[[Q,Q.material]],screen:!1,clipping:[],local:!1});for(let[Q,oe,le]of S.programs())se.push({s:le||Q,c:oe,items:[[Q,Q.material]],screen:!1,clipping:[],local:!1});for(let[Q,oe,le]of ee.programs(v))se.push({s:le||Q,c:oe,items:[[Q,Q.material]],screen:!1,clipping:[],local:!1});for(let[Q,oe,le]of W.programs())se.push({s:le||Q,c:oe,items:[[Q,Q.material]],screen:!1,clipping:[],local:!1});let Ee=new Ie.WebGLRenderTarget(1,1),vt=f.getRenderTarget(),yt=f.clippingPlanes,la=f.localClippingEnabled,va=new Set,ea=Q=>{Array.isArray(Q)?Q.forEach(ea):Q&&Q.isTexture&&!Q.isRenderTargetTexture&&(Q.image||Q.source?.data)&&va.add(Q)},O=new Set;for(let{s:Q,c:oe,items:le,screen:ge,clipping:ze,local:ke}of se)for(let[Se,Te]of le){we.push([Se,Te]);for(let Ue of[].concat(Te||[]))if(!O.has(Ue)){O.add(Ue);for(let Fe of Object.values(Ue))ea(Fe);for(let Fe of Object.values(Ue.uniforms||{}))ea(Fe&&Fe.value)}await r();let j=f.info.programs.length,ne=performance.now();f.setRenderTarget(ge?null:Ee),f.clippingPlanes=ze,f.localClippingEnabled=ke;let _e=Se.material;Se.material=Te;let Ae=f.compileAsync(Se,oe,Q.isScene?Q:null);Se.material=_e,await Ae,f.info.programs.length>j&&(X?.(`program ${Se.name||Se.material?.name||Se.material?.type||Se.type}: ${(performance.now()-ne).toFixed(0)} ms`),await Zs(i)),await s()}f.setRenderTarget(vt),f.clippingPlanes=yt,f.localClippingEnabled=la,Ee.dispose();for(let Q of va){await r();let oe=performance.now();f.initTexture(Q),await de.gpuIdle();let le=performance.now()-oe;le>8&&await Zs(i),X&&le>8&&X(`texture ${Q.name||(Q.image?`${Q.image.width}x${Q.image.height}${Q.image.depth?`x${Q.image.depth}`:""}`:"?")}: ${le.toFixed(0)} ms`)}return S.setSun(g),D.invalidate(),W.invalidate(),A.grass.userData.invalidate(),T.invalidate(),f.toneMappingExposure=Re,F.reset(),f.info.programs.length},async compileUnderwater(){for(let[X,se,be]of T.programs()){if(await r(),f.getContext().isContextLost())return;let Ke=f.getRenderTarget(),Re=f.clippingPlanes,fe;try{f.setRenderTarget(k.target),f.clippingPlanes=be===m?H0:[],fe=f.compileAsync(X,se,be)}finally{f.setRenderTarget(Ke),f.clippingPlanes=Re}await fe,await Zs(i)}},async prepare({warmFrames:X=4,onProgress:se=o,log:be=null}={}){se("Baking textures\u2026",.7),d("textures"),await de.texturesReady,await de.gpuIdle(),se("Compiling shaders\u2026",.8),d("compile");let Ke=await de.compileAll({log:be});se("Warming up\u2026",.92),d(`warm (${Ke} programs precompiled)`);let Re=de.paused;de.paused=!0;for(let fe=0;fe<X;fe++){await r();let Ee=performance.now();de.frame(0),await de.gpuIdle(),be?.(`warm frame ${fe}: ${(performance.now()-Ee).toFixed(0)} ms, ${f.info.programs.length} programs`),await Zs(i)}return de.paused=Re,d("ready"),se("",1),{programs:f.info.programs.length,startup:h}},dispose(){f.setAnimationLoop(null),P.dispose?.(),f.dispose(),f.forceContextLoss?.()}};return de.setSize(n,l),de}var Aw=a=>a<0?0:a>1?1:a;var tp=a=>.5-.5*Math.cos(Math.PI*Aw(a));var ap=xa,$o=6e4,op=1440*$o,P0=-480*$o,sp=30,Mw=60,Br=a=>((a+P0)/$o%1440+1440)%1440;function rp(){if(ap)return ap.getTime();let a=new Date(Date.now()+P0);return Date.UTC(a.getUTCFullYear(),a.getUTCMonth(),a.getUTCDate(),16,21)-P0}function ip({now:a=null}={}){let e=Date.now(),t=null;if(a&&/^\d{1,2}:\d{2}$/.test(a)){let[d,f]=a.split(":").map(Number);t=d*60+f}let o=()=>{if(t!=null)return(t+(Date.now()-e)/$o)%1440;let d=new Date;return d.getHours()*60+d.getMinutes()+d.getSeconds()/60+d.getMilliseconds()/$o},s="fixed",r=rp(),i=0,n=null,l=(d,f)=>d+((f-Br(d))%1440+1440)%1440*$o,h=(d,f)=>{let p=((f-Br(d))%1440+1440)%1440;return p>720&&(p-=1440),d+p*$o},c=d=>{s="running",r=d,i=d-Date.now(),n=null};function u(d,f,p){return Math.abs(f-d)<$o?(c(f),0):(s="lapse",r=d,n={from:d,to:f,seconds:p,t0:performance.now(),wall0:Date.now()},p)}return{tick(){if(s==="lapse"){let d=Math.min(1,(performance.now()-n.t0)/(n.seconds*1e3)),f=n.to+(Date.now()-n.wall0);r=n.from+(f-n.from)*tp(d),d>=1&&c(f)}else s==="running"&&(r=Date.now()+i);return r},get ms(){return r},get mode(){return s},get live(){if(s!=="running")return!1;let d=Math.abs(Br(r)-o());return Math.min(d,1440-d)<.5},visitorMinute:o,reset(){s="fixed",r=rp(),n=null},startLapse(){let d=r,f=l(d,o());return u(d,f,sp+(Mw-sp)*(f-d)/op)},trackLocal(d){let f=h(d,o());return u(d,f,2+16*Math.sqrt(Math.abs(f-d)/(op/2)))},jumpTo(d,f=r){c(h(f,d))},now(){c(h(r,o()))}}}var Cw=a=>(Math.round(a)%1440+1440)%1440,N0=a=>[Math.floor(a/60),a%60].map(e=>String(e).padStart(2,"0")).join(":");function kw(a){function e(t){let o=t?0:720,s=o+720;for(;s-o>.5;){let r=(o+s)/2,{elevation:i}=Ko(new Date(a+r*6e4),da.lat,da.lon);i>-.833===t?s=r:o=r}return Math.round((o+s)/2)}return[e(!0),e(!1)]}var Lw={moon:'<path d="M3 -8A8 8 0 1 0 8 4A9 9 0 0 1 3 -8Z" fill="currentColor"/>',sun:'<circle r="4" fill="currentColor"/><path d="M0 -9v2 M0 7v2 M-9 0h2 M7 0h2 M-6 -6l1.5 1.5 M6 6l-1.5 -1.5 M-6 6l1.5 -1.5 M6 -6l-1.5 1.5"/>',sunrise:'<path d="M-9 5h18 M-6 5a6 6 0 0 1 12 0 M0 -3v-6 M-3 -6l3 -3 3 3 M-5 8h10"/>',sunset:'<path d="M-9 5h18 M-6 5a6 6 0 0 1 12 0 M0 -9v6 M-3 -6l3 3 3 -3 M-5 8h10"/>'};function np(a,e){let t=document.createElement("div");t.className="beach-clock",t.innerHTML=`
    <button type="button" title="Return to local time">Now</button>
    <svg viewBox="-104 -104 208 208" role="slider" tabindex="0" aria-label="Beach time"
      aria-valuemin="0" aria-valuemax="1439" aria-describedby="clock-hint">
      <circle r="96" fill="#172337" stroke="#415165"/>
      <circle r="80" fill="none" stroke="#485e88" stroke-width="5"/>
      <g class="rotor">
        <circle class="daylight" r="80" pathLength="1440" fill="none" stroke="#efbc73" stroke-width="5"/>
        ${Array.from({length:96},(p,m)=>`<path transform="rotate(${m*3.75})" d="M0 -92v${m%4?3:7}" stroke="${m%4?"#708195":"#f4eddb"}"/>`).join("")}
        ${Array.from({length:8},(p,m)=>`<text data-hour="${m*3}" fill="#fff4e5" font-size="11" y="4">${String(m*3).padStart(2,"0")}</text>`).join("")}
        ${Object.entries(Lw).map(([p,m],v)=>`<g data-icon="${p}" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" fill="none" color="${["#afcaff","#ffda78","#ffc183","#ff9677"][v]}"><title>${p}</title>${m}</g>`).join("")}
      </g>
      <path d="M-5 -102H5L0 -93Z M0 -94V-76" stroke="#ffdd91" fill="#ffdd91" stroke-width="2"/>
      <circle r="35" fill="#101820" stroke="#314257"/>
      <text class="readout" fill="#fff6df" y="6" font-size="18"></text>
    </svg>
    <div id="clock-hint">Drag the dial or tap a time</div>`,a.appendChild(t);let o=t.querySelector("svg"),s=o.querySelector(".rotor"),r=[...o.querySelectorAll("[data-hour]")],i=[...o.querySelectorAll("[data-icon]")],n=o.querySelector(".readout"),l,h,c;function u(){let p=e.sceneTime,m=Br(p),v=Math.round(p-m*6e4),x=Math.floor(m+1e-7)%1440;if(h===x&&l===v)return;if(l!==v){l=v;let[w,E]=kw(l),b=o.querySelector(".daylight");b.setAttribute("stroke-dasharray",`${E-w} ${1440-E+w}`),b.setAttribute("transform",`rotate(${w/4-90})`),[0,720,w,E].forEach((y,S)=>{i[S].dataset.minute=y,i[S].querySelector("title").textContent=i[S].dataset.icon+" \xB7 "+N0(y)})}h=x,s.setAttribute("transform",`rotate(${-h/4})`);function g(w,E,b){w.setAttribute("transform",`rotate(${E/4}) translate(0 ${-b}) rotate(${(h-E)/4})`)}r.forEach(w=>g(w,60*w.dataset.hour,70)),i.forEach(w=>g(w,Number(w.dataset.minute),48)),n.textContent=N0(h),o.setAttribute("aria-valuenow",h),o.setAttribute("aria-valuetext",N0(h))}function d(p){e.selectMinute(Cw(p)),u()}function f(p){let m=o.getBoundingClientRect();return Math.atan2(p.clientX-m.left-m.width/2,m.top+m.height/2-p.clientY)*180/Math.PI}return o.addEventListener("pointerdown",p=>{if(p.button!==0||c)return;o.focus({preventScroll:!0});let m=o.getBoundingClientRect();if(Math.hypot(p.clientX-m.left-m.width/2,p.clientY-m.top-m.height/2)<m.width*.17)return;o.setPointerCapture(p.pointerId);let v=p.target.closest("[data-icon]"),x=p.target.closest("[data-hour]");c={id:p.pointerId,start:h,angle:f(p),moved:!1,target:v?Number(v.dataset.minute):x?60*x.dataset.hour:null}}),o.addEventListener("pointermove",p=>{if(c?.id!==p.pointerId)return;let m=f(p)-c.angle;Math.abs((m+540)%360-180)>1.5&&(c.moved=!0),c.moved&&d(c.start-m*4)}),o.addEventListener("pointerup",p=>{c?.id===p.pointerId&&(c.moved||d(c.target??c.start+c.angle*4),c=null)}),o.addEventListener("lostpointercapture",()=>{c=null}),o.addEventListener("keydown",p=>{let m=p.shiftKey?15:1,v={ArrowLeft:-m,ArrowRight:m,ArrowUp:m,ArrowDown:-m,PageUp:60,PageDown:-60};if(p.key==="Home")d(0);else if(p.key==="End")d(1439);else if(Object.hasOwn(v,p.key))d(h+v[p.key]);else return;p.preventDefault()}),t.querySelector("button").addEventListener("click",()=>{e.localTime(),u()}),u(),u}import*as Zt from"./vendor/three-0.187.0/three.module.js";var zw=8*Math.PI/180,Fw=12,Hw=7,Js=6,lp=9.81,bn=class{constructor(){this.reset()}reset(e=0){this.lift=e,this.speed=0,this.x=this.z=this.vx=this.vz=0}advance(e,t,o,s){let r=o?.dx??0,i=o?.dz??0,n=s*.55/Math.hypot(1,.55*Math.hypot(r,i)/zw),l=Math.min(.25,e),h=Math.ceil(l*120);if(!h)return;let c=l/h;for(let u=0;u<h;u++){let d=t>this.lift?Fw:Hw,f=d*d*(t-this.lift)-2*d*this.speed,p=Math.min(this.speed,0)-lp*c;this.speed=Math.max(p,this.speed+Math.min(2*lp,f)*c),this.lift+=this.speed*c,this.vx+=(Js*Js*(n*r-this.x)-2*Js*this.vx)*c,this.vz+=(Js*Js*(n*i-this.z)-2*Js*this.vz)*c,this.x+=this.vx*c,this.z+=this.vz*c}}};import*as dp from"./vendor/three-0.187.0/three.module.js";var yn=1/120,Dw=9.81,up=.7,_n=2.2,cp=.015,Pw=.025,Nw=.01,Ww=.004,Bw=.0025,Eo={rate0:.25,rate1:.7,lift0:.002,lift1:.005,nod0:9e-4,nod1:.004},hp=.035,Gw=.003,W0=a=>{let e=Math.min(1,Math.max(0,a));return e*e*(3-2*e)},er=(a,e,t,o)=>a+(e-a)*(1-Math.exp(-o/t)),En=class{constructor({onStep:e=null}={}){this.enabled=!0,this.onStep=e,this.speed=0,this.stride=.5,this.heelAge=1,this.heelSize=0,this.exertion=0,this.breath=0,this.lean=0,this.crouch=0,this.amount=0,this.gait=1,this._acc=0,this.offset={up:0,right:0,pitch:0,roll:0}}advance(e,t){this._acc=Math.min(this._acc+e,.25);let o=Math.floor(this._acc/yn);this._acc-=o*yn;let s=t.x-t.vx*e,r=t.z-t.vz*e;for(let i=0;i<o;i++){let n=e>0?Math.min(1,((i+1)*yn+this._acc)/e):1;this._step(yn,t,s+(t.x-s)*n,r+(t.z-r)*n)}return this._pose(),this.offset}_step(e,t,o,s){let r=Math.hypot(t.vx,t.vz);this.speed=er(this.speed,t.fly?0:r,.12,e),this.amount=er(this.amount,t.fly||!this.enabled?0:1,.25,e),this.gait=er(this.gait,t.swim?0:1,.25,e),this.crouch=this.enabled?er(this.crouch,t.crouch&&!t.fly?1:0,.07,e):t.crouch&&!t.fly?1:0;let i=W0((this.speed-.8)/7);this.exertion=er(this.exertion,i,i>this.exertion?6:20,e),this.breath+=e*(Eo.rate0+(Eo.rate1-Eo.rate0)*this.exertion);let n=dp.MathUtils.clamp(.5*Math.atan(this.speed*(t.turn||0)/Dw),-hp,hp);if(this.lean=er(this.lean,t.fly?0:n,.15,e),this.heelAge+=e,t.fly||this.speed<.05)return;let l=(1.6+.3*Math.min(this.speed,6))*(1-.3*this.crouch),h=Math.floor(this.stride);if(this.stride+=l*e,Math.floor(this.stride)!==h){t.swim||(this.heelAge=0,this.heelSize=Math.min(2,this.speed/_n));let c=Math.floor(this.stride)%2?1:-1,u=t.rightZ??0,d=-(t.rightX??1);r>.05&&(u=t.vx/r,d=t.vz/r),this.onStep?.({x:o-c*.1*d,z:s+c*.1*u,cx:o,cz:s,dx:u,dz:d,foot:c,speed:this.speed,crouch:this.crouch,...t.swim?{swim:!0}:{}})}}_pose(){let e=this.offset,t=this.amount,o=this.gait;if(t<1e-4){e.up=e.right=e.pitch=e.roll=0;return}let s=this.speed,r=W0(s/_n),i=W0((s-_n)/(9-_n)),n=1-.4*this.crouch,l=2*Math.PI*(this.stride-.15*i),h=(cp+(Pw-cp)*i)*r*n,c=-Math.sin(Math.PI*this.stride),u=Nw*r*n*c,d=this.heelAge,f=this.heelSize*Math.exp(-d*22)*Math.sin(2*Math.PI*7*d),p=this.exertion,m=Math.sin(2*Math.PI*this.breath),v=(Eo.lift0+(Eo.lift1-Eo.lift0)*p)*m,x=(Eo.nod0+(Eo.nod1-Eo.nod0)*p)*m;e.up=t*(o*(-h*Math.cos(l)-Ww*f)+v),e.right=t*o*u,e.pitch=t*(-o*Bw*f+x),e.roll=t*(this.lean+o*Gw*r*c)}};var Sn=Math.PI/180,Ow={bare:{above:.12},robot:{above:.12},gull:{eye:.3,above:.08,floatAt:.1,crouch:0}},Iw=1,Uw=1.6,Vw=.8,fp=.3,$w=.15,qw=.03;function pp(a,e,t=new Zt.Vector3){let o=a*Sn,s=e*Sn;return t.set(Math.cos(s)*Math.sin(o),Math.sin(s),-Math.cos(s)*Math.cos(o))}var So={"West, into the sun":{x:Ve.x,z:Ve.z,yaw:248,pitch:1.5,fov:55,fly:!1},"North along the crescent":{x:Ve.x,z:Ve.z,yaw:325,pitch:1,fov:55,fly:!1},"South to the headland":{x:Ve.x,z:Ve.z,yaw:200,pitch:3,fov:55,fly:!1},"Behind: hills and rays":{x:26,z:0,yaw:62,pitch:12,fov:65,fly:!1},"Overhead rays":{x:Ve.x,z:Ve.z,yaw:236,pitch:55,fov:80,fly:!1},"At the waterline":{...Wc,yaw:255,pitch:-4,fov:55,fly:!1},"Aerial: the wave field":{x:450,y:650,z:-150,yaw:250,pitch:-38,fov:55,fly:!0}},OR=Object.fromEntries(Object.entries(So).filter(([,a])=>!a.fly)),jw=.35;var Kw=-45,vp=40,Xw=4;function mp(a,e){let t=Kw,o=vp;if(xe(t,a)>=e)return t;if(xe(o,a)<=e)return o;for(let s=0;s<40;s++){let r=.5*(t+o);xe(r,a)<e?t=r:o=r}return Math.round(50*(t+o))/100}function B0(a,e){let t=So[a];if(!t||t.fly)return t;if(a==="At the waterline")return{...t,x:mp(t.z,e+jw)};let o=mp(Ve.z,e+tl);return t.x===Ve.x&&t.z===Ve.z?{...t,x:o}:{...t,x:Math.min(vp,Math.max(t.x,o+Xw))}}var G0=10,O0=100,Tn=class{constructor(e,t,{allowFly:o=!0,allowRun:s=!0,onStep:r=null,feet:i=null,waterAt:n=null,waterPlane:l=null}={}){this.feet=i,this.waterAt=n,this.waterPlane=l,this.swim=new bn,this.floating=!1,this.dive=0,this.under=-1/0,this._surface=null,this.allowFly=o,this.allowRun=s,this.camera=e,this.dom=t,this.yaw=248,this.pitch=1.5,this.fly=!1,this.eye=Ve.eye,this.keys=new Set,this.speed=2.2,this.enabled=!0,this.sensitivity=.12,this.locked=!1,this.crouched=!1,this.moving=!1,this.feel=new En({onStep:u=>this.onStep?.(u.swim?{...u,under:this.under}:u)}),this.onStep=r;let h=typeof matchMedia=="function"?matchMedia("(prefers-reduced-motion: reduce)"):null;this._headMotion=null,this.feel.enabled=!h?.matches,this._applied=new Zt.Vector3,this._shown=null,this._lastYaw=null,this._abort=new AbortController;let c=this._abort.signal;t.addEventListener("click",()=>{this.enabled&&!this.locked&&this.lock()},{signal:c}),document.addEventListener("pointerlockchange",()=>{this.locked=document.pointerLockElement===t,this.locked||this.keys.clear()},{signal:c}),document.addEventListener("mousemove",u=>{if(!this.locked)return;let d=this.sensitivity*e.fov/55;this.yaw+=u.movementX*d,this.pitch=Zt.MathUtils.clamp(this.pitch-u.movementY*d,-85,85)},{signal:c}),t.addEventListener("wheel",u=>{this.enabled&&(this.fov=e.fov*Math.exp(u.deltaY*.001),u.preventDefault())},{passive:!1,signal:c}),h?.addEventListener?.("change",()=>{this._headMotion==null&&(this.feel.enabled=!h.matches)},{signal:c}),addEventListener("keydown",u=>{!this.enabled||u.target.closest&&u.target.closest(".lil-gui")||(this.keys.add(u.code),u.code==="KeyF"&&this.allowFly&&this.setFly(!this.fly),u.code==="KeyC"&&!u.repeat&&!u.ctrlKey&&!u.metaKey&&(this.crouched=!this.crouched))},{signal:c}),addEventListener("keyup",u=>this.keys.delete(u.code),{signal:c}),addEventListener("blur",()=>this.keys.clear(),{signal:c})}get headMotion(){return this.feel.enabled}set headMotion(e){this._headMotion=e;let t=typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches;this.feel.enabled=e==null?!t:!!e}dispose(){this._abort.abort(),this.locked&&document.exitPointerLock()}lock(){let e=this.dom.requestPointerLock({unadjustedMovement:!0});e&&e.catch&&e.catch(()=>this.dom.requestPointerLock())}get fov(){return this.camera.fov}set fov(e){Number.isFinite(e)&&(this.camera.fov=Zt.MathUtils.clamp(e,G0,O0),this.camera.updateProjectionMatrix())}setFly(e){this.fly=e&&this.allowFly,e||(this.camera.position.y=xe(this.camera.position.x,this.camera.position.z)+this.eye)}apply(e){let t=this.camera.position;this._shown=null,this._lastYaw=null,this.fly=!!e.fly&&this.allowFly,t.set(e.x,this.fly&&e.y!=null?e.y:xe(e.x,e.z)+this.eye,e.z),this.yaw=e.yaw,this.pitch=e.pitch,e.fov&&(this.fov=e.fov),this.update(0)}update(e){let t=this.camera,o=t.position,s=!(this._shown&&o.equals(this._shown));s||o.sub(this._applied);let r=this.feel,i=pp(this.yaw,this.fly?this.pitch:0),n=new Zt.Vector3(-i.z,0,i.x).normalize(),l=new Zt.Vector3;(this.keys.has("KeyW")||this.keys.has("ArrowUp"))&&l.add(i),(this.keys.has("KeyS")||this.keys.has("ArrowDown"))&&l.sub(i),(this.keys.has("KeyD")||this.keys.has("ArrowRight"))&&l.add(n),(this.keys.has("KeyA")||this.keys.has("ArrowLeft"))&&l.sub(n),this.fly&&this.keys.has("KeyE")&&(l.y+=1),this.fly&&this.keys.has("KeyQ")&&(l.y-=1);let h=o.x,c=o.z;if(this.moving=l.lengthSq()>0,this.moving){let w=this.allowRun&&(this.keys.has("ShiftLeft")||this.keys.has("ShiftRight")),E=this.fly?w?400:60:this.floating?w?Uw:Iw:(w?9:this.speed)*(1-.55*r.crouch);o.addScaledVector(l.normalize(),E*e)}let u=this.yaw*Sn,d=this._lastYaw==null||!(e>0)?0:Zt.MathUtils.clamp((u-this._lastYaw)/e,-6,6);this._lastYaw=u;let f=r.advance(e,{vx:e>0?(o.x-h)/e:0,vz:e>0?(o.z-c)/e:0,turn:d,fly:this.fly,swim:this.floating,crouch:this.crouched,x:o.x,z:o.z,rightX:n.x,rightZ:n.z});this.fly?(o.y=Math.max(o.y,xe(o.x,o.z)+1),this.floating=!1,this.dive=0,this.swim.reset(),this.under=-1/0):o.y=this._eyeHeight(e,s);let{x:p,z:m}=this.swim,v=p*i.x+m*i.z,x=p*n.x+m*n.z;this._applied.set(n.x*f.right-.75*p,f.up,n.z*f.right-.75*m),o.add(this._applied),(this._shown??=new Zt.Vector3).copy(o),t.up.set(0,1,0);let g=Zt.MathUtils.clamp(this.pitch+(f.pitch+v)/Sn,-89.9,89.9);t.lookAt(o.clone().add(pp(this.yaw,g))),(f.roll||x)&&t.rotateZ(x-f.roll)}_eyeHeight(e,t){let o=this.camera.position,s=xe(o.x,o.z),r=Ow[this.feet?.()]??null,i=s+(r?.eye??this.eye)-up*(r?.crouch??1)*this.feel.crouch,n=r?this.waterAt?.()??null:null;(n!=null||t||!r)&&(this._surface=n);let l=this._surface,h=this.feel.enabled&&r&&l!=null?this.waterPlane?.():null,c=0,u=0;if(this.floating=!1,l!=null){let m=l+r.above;if(r.floatAt&&(i-=Math.max(0,i-s-r.above-r.floatAt)*Zt.MathUtils.clamp((l-s)/r.floatAt,0,1)),this.floating=m>i,this.floating){let v=Math.max(0,m-s-fp),x=(this.keys.has("KeyQ")?1:0)-(this.keys.has("KeyE")?1:0);x&&(this.dive=Zt.MathUtils.clamp(Math.min(this.dive,v)+x*Vw*e,0,v)),u=Zt.MathUtils.smoothstep(m-i,0,r.floatAt??.42),u*=1-Zt.MathUtils.smoothstep(this.dive,0,1.5);let g=h?Zt.MathUtils.clamp(h.height-l,-.2,.2):0;c=m+.6*u*g-Math.min(this.dive,v)-i}}this.floating||(this.dive=0);let d=this.swim;t||!r?d.reset(c):this.feel.enabled?d.advance(e,c,h,u):d.reset(c+(d.lift-c)*Math.exp(-e/$w));let f=this.dive>0?s+fp:Math.max(i,(l??-1/0)+qw),p=Math.max(f,i+d.lift);return p>i+d.lift&&(d.lift=p-i,d.speed=Math.max(0,d.speed)),this.under=l==null?-1/0:l-p,p}};var Yw=["AgX","ACES","Neutral"];function gp(a,e,{title:t="Beach",preset:o="West, into the sun",container:s}={}){let r=new a({title:t,...s?{container:s}:{}}),i={preset:o};return r.add(i,"preset",Object.keys(So)).name("View").onChange(n=>e.applyPreset(n)),r.add(e,"fov",G0,O0,1).name("Vertical FOV (\xB0)").decimals(1).listen(),"sceneTime"in e?(r.updateTime=np(r.$children,e),r.add(e,"trackLocal").name("Track local time").listen(),r.add(e,"muted").name("Mute (M)").listen()):r.add(e,"minutesBeforeSunset",-5,120,1).name("Minutes to sunset"),r.add(e,"toneCurve",Yw).name("Tone curve"),r.add(e,"eyeAdaptation").name("Eye adaptation"),r.add(e,"compensation",-3,3,.1).name("Exposure comp. (EV)"),r.add(e,"exposure",.02,4,.01).name("Exposure").listen(),r.add(e,"bloom",0,1.5,.01).name("Bloom"),r.add(e,"volume",0,1,.01).name("Volume"),r.add(e,"paused").name("Pause"),"swellHeight"in e&&r.add(e,"swellHeight",1,4.6,.01).name("Swell Hs (m)"),"windSpeed"in e&&r.add(e,"windSpeed",0,15,.1).name("Wind (m/s)"),"seaTemp"in e&&r.add(e,"seaTemp",9,18,.1).name("Water temp. (\xB0C)"),"surfactant"in e&&r.add(e,"surfactant",.1,1.5,.05).name("Surfactant (mg/L)"),r.add(e,"fly").name("Fly (F)").listen(),"headMotion"in e&&r.add(e,"headMotion").name("Head motion"),"footprints"in e&&r.add(e,"footprints",Dl).name("Footprints"),r}var Qw=.12,Zw=.5;function Gr(a,e){let t=new Float32Array(a);for(let o=0;o<a;o++)t[o]=e()+e()+e()-1.5;return t}function I0(a,e){let t=Gr(a,e),o=new Float32Array(a),s=0,r=0,i=0,n=0,l=0,h=0,c=0;for(let u=0;u<a;u++){let d=t[u];s=.99886*s+d*.0555179,r=.99332*r+d*.0750759,i=.969*i+d*.153852,n=.8665*n+d*.3104856,l=.55*l+d*.5329522,h=-.7616*h-d*.016898,o[u]=s+r+i+n+l+h+c+d*.5362,c=d*.115926}return o}function Jw(a,e,t){let o=Gr(a,e),s=new Float32Array(a),r=Math.exp(-2*Math.PI*20/t),i=0;for(let n=0;n<a;n++)i=r*i+o[n],s[n]=i;return s}function e2(a,e,t){let o=new Float32Array(a),s=Gr(a,e),r=Math.exp(-2*Math.PI*300/t),i=0,n=0,l=new Float32Array(a);for(let u=0;u<a;u++)i=r*i+(1-r)*(e()-.5),l[u]=Math.abs(i),n+=l[u];n/=a;for(let u=0;u<a;u++)o[u]=s[u]*(.35+.65*l[u]/n);Rn(o);let h=new Float32Array(a),c=2e4;for(let u=0;u+=Math.max(1,Math.round(-Math.log(1-e())/c*t)),!(u>=a);){let d=Math.max(-2.5,Math.min(2.5,(e()+e()+e()-1.5)*2)),f=.5+1.5*e();for(let p=0;p<6&&u+p<a;p++)h[u+p]+=d*Math.exp(-p/f)}Rn(h);for(let u=0;u<a;u++)o[u]=Math.sqrt(.75)*o[u]+.5*h[u];return o}function t2(a,e,t,o){let s=new Float32Array(a);for(let[r,i,n]of o){let l=Rn(r(a,e,t));for(let[c,u,d,f]of i)xp(l,t,c,u,d,f);let h=Math.sqrt(n);for(let c=0;c<a;c++)s[c]+=h*l[c]}return s}function xp(a,e,t,o,s,r=0){o=Math.min(o,.45*e);let i=2*Math.PI*o/e,n=Math.cos(i),l=Math.sin(i)/(2*s),h,c,u,d,f,p;if(t==="lowpass")c=1-n,h=u=c/2,d=1+l,f=-2*n,p=1-l;else if(t==="highpass")c=-(1+n),h=u=(1+n)/2,d=1+l,f=-2*n,p=1-l;else if(t==="bandpass")h=l,c=0,u=-l,d=1+l,f=-2*n,p=1-l;else{let w=Math.pow(10,r/40);h=1+l*w,c=-2*n,u=1-l*w,d=1+l/w,f=-2*n,p=1-l/w}h/=d,c/=d,u/=d,f/=d,p/=d;let m=0,v=0,x=0,g=0;for(let w=0;w<a.length;w++){let E=a[w],b=h*E+c*m+u*v-f*x-p*g;v=m,m=E,g=x,x=b,a[w]=b}return a}function Rn(a){let e=0;for(let o=0;o<a.length;o++)e+=a[o]*a[o];let t=1/Math.sqrt(e/a.length||1);for(let o=0;o<a.length;o++)a[o]*=t;return a}function a2(a,e,t,o){let s=new Float32Array(t);for(let r=o;r<t;r++)s[r]=a[e+r];for(let r=0;r<o;r++){let i=Math.PI/2*(r/o);s[r]=a[e+r]*Math.sin(i)+a[e+t+r]*Math.cos(i)}return s}var o2={outer:{secs:18.7,filters:[],gen:(a,e,t)=>t2(a,e,t,[[I0,[["highpass",35,.6],["peaking",160,.8,3],["lowpass",1300,.5]],.85],[Gr,[["highpass",1200,.6],["lowpass",5e3,.6]],.15]])},crash:{gen:I0,secs:17.3,filters:[["highpass",45,.6],["peaking",250,.8,3],["lowpass",3400,.5]]},hiss:{gen:Gr,secs:13.1,filters:[["highpass",750,.6],["lowpass",8e3,.6]]},swash:{gen:I0,secs:16.1,filters:[["bandpass",2300,.5]]},fizz:{gen:e2,secs:14.9,filters:[["highpass",2600,.6],["highpass",2600,.6],["lowpass",12e3,.6]]},roar:{gen:Jw,secs:12.7,filters:[["lowpass",380,.5]]}};function s2(a,e=1){let t={},o=0;for(let[s,r]of Object.entries(o2)){let i=He(e*7919+ ++o*104729),n=Math.round(r.secs*a),l=Math.round(Qw*a),h=Math.round(Zw*a),c=Rn(r.gen(h+n+l,i,a));for(let[u,d,f,p]of r.filters)xp(c,a,u,d,f,p);t[s]=a2(c,h,n,l)}return{sampleRate:a,data:t}}function wp(a,e=1,t=null){let{sampleRate:o,data:s}=t||s2(a.sampleRate,e),r={};for(let[i,n]of Object.entries(s)){let l=a.createBuffer(1,n.length,o);l.copyToChannel(n,0),r[i]=l}return r}var bp=620,yp=300,r2=1.6,i2=[.5176,.7071,1.9319],n2=[.5412,1.3066],l2=180,c2=4,_p=.6,h2=1.25,d2=.15,Ep=[-.1,.12],u2=.03,f2=.07,p2=1600,m2=.05,Sp=700,Tp=12e3,v2=.9,Rp=.12,Ap=.3,Mp=.012,g2=15e-5,x2=.12,w2=.012,b2=.05,y2=.03,_2=.8,E2=.5,S2=28,Cp=.03,Or=(a,e,t)=>a<e?e:a>t?t:a,T2=(a,e,t)=>{let o=Or((t-a)/(e-a),0,1);return o*o*(3-2*o)},An=class{constructor(e,{input:t,output:o,seed:s=1,oneShots:r=!0,bed:i=!0}){this.ctx=e,this.oneShotsOn=r,this.bedOn=i,this.input=t,this.output=o,this.seed=s,this.rand=He(s*7919+17>>>0);let n=l=>{let h=e.createGain();return h.gain.value=l,h};this.gClean=n(1),this.gAir=n(1),t.connect(this.gClean).connect(this.gAir).connect(o),this.built=!1,this.u=0,this.depth=-1,this.sub=!1,this.lastNow=null,this.pos=null,this.speed=0,this.vy=0,this.fc=-1,this.voiceEnds=[],this.lastSurface=-1e9,this.lastDive=-1e9,this.loops=null,this.idleSince=0,this.rumbleW=-1,this._buffers()}get status(){return{u:this.u,depth:this.depth,under:this.sub}}_build(){let e=this.ctx;this.built=!0;let t=(i=0)=>{let n=e.createGain();return n.gain.value=i,n},o=(i,n,l)=>{let h=e.createBiquadFilter();return h.type=i,h.frequency.value=n,h.Q.value=l,h};this.earLp=n2.map(i=>o("lowpass",Tp,i)),this.gEar=t(0),this.input.connect(this.earLp[0]).connect(this.earLp[1]).connect(this.gEar).connect(this.gAir),this.shelf=o("lowshelf",l2,.7),this.shelf.gain.value=c2,this.wetLp=i2.map(i=>o("lowpass",bp,i));let s=t(h2*_p);s.channelCount=1,s.channelCountMode="explicit",s.channelInterpretation="speakers";let r=t(d2*_p);this.gWet=t(0),this.input.connect(this.shelf).connect(this.wetLp[0]).connect(this.wetLp[1]).connect(this.wetLp[2]),this.wetLp[2].connect(s).connect(this.gWet),this.wetLp[2].connect(r).connect(this.gWet),this.gWet.connect(this.output),this.gBed=t(0),this.bedOn&&this.gBed.connect(this.output),this.rumbleLp=o("lowpass",140,.7),this.gRumble=t(Mp),this.rumbleLp.connect(this.gRumble).connect(this.gBed),this.gCrackle=t(g2),this.gCrackle.connect(this.gBed),this.oneShots=t(1),this.oneShots.connect(this.output)}_buffers(){let e=this.ctx,t=e.sampleRate,o=He(this.seed*104729+5>>>0);this.rumbleBuf=kp(e,1,7.3,s=>R2(s,o),8e3),this.crackleBuf=kp(e,1,3.7,s=>A2(s,t,o)),this.bubbles=[];for(let s=0;s<16;s++){let r=.0045*Math.pow(4,(s+o())/16),i=3.26/r,n=8+10*o();this.bubbles.push({buf:Lp(e,i,n/(Math.PI*i),.25+.45*o(),.7+o()),amp:Math.sqrt(r/.008)})}this.drips=[];for(let s=0;s<5;s++){let r=1300+1300*o();this.drips.push({buf:Lp(e,r,(6+4*o())/(Math.PI*r),.6+.9*o(),.5),amp:1})}this.splashBuf=M2(e,o)}_startLoops(e){if(this.loops)return;let t=this.ctx,o=(s,r)=>{let i=t.createBufferSource();return i.buffer=s,i.loop=!0,i.connect(r),i.start(e,this.rand()*s.duration),i};this.loops=[o(this.rumbleBuf,this.rumbleLp),o(this.crackleBuf,this.gCrackle)]}_stopLoops(e){if(this.loops){for(let t of this.loops)try{t.stop(e)}catch{}this.loops=null}}stop(){this._stopLoops(this.ctx.currentTime)}_glide(e,t,o,s){e.cancelScheduledValues(o),e.setTargetAtTime(t,o,s),(t===0||t===1)&&e.setValueAtTime(t,o+10*s)}_fade(e,t,o,s){e.cancelScheduledValues(o),e.setValueAtTime(e.value,o),e.linearRampToValueAtTime(t,o+s)}_voiceFree(e){let t=this.voiceEnds;for(let o=t.length-1;o>=0;o--)t[o]<=e&&t.splice(o,1);return t.length<S2}_play(e,t,o,s,r,i=this.oneShots){if(!this.oneShotsOn||!this._voiceFree(t))return;let n=this.ctx,l=n.createBufferSource();l.buffer=e.buf,l.playbackRate.value=s;let h=n.createGain();h.gain.value=o*e.amp;let c=h;if(r&&n.createStereoPanner){let u=n.createStereoPanner();u.pan.value=r,h.connect(u),c=u}l.connect(h),c.connect(i),l.start(t),this.voiceEnds.push(t+e.buf.duration/s)}_bubble(e,t,o=.5){let s=this.rand(),r=Math.min(this.bubbles.length-1,Math.floor(this.bubbles.length*Math.pow(s,1.6-1.2*o))),i=this.bubbles[this.bubbles.length-1-r];this._play(i,e,x2*t*Math.exp(.5*(this.rand()-.5)),.85+.35*this.rand(),.5*(this.rand()*2-1))}_splash(e,t,o){if(!this.oneShotsOn)return;let s=this.ctx.createBufferSource();s.buffer=this.splashBuf,s.playbackRate.value=.9+.2*this.rand();let r=this.ctx.createGain();r.gain.value=t,s.connect(r).connect(o),s.start(e)}update(e,t,o){let s=this.lastNow===null?0:Or(e-this.lastNow,0,.1);if(this.lastNow=e,this.pos&&s>0){let c=Math.hypot(t.px-this.pos[0],t.py-this.pos[1],t.pz-this.pos[2])/s,u=Math.min(1,s/.25);this.speed+=(Math.min(c,8)-this.speed)*u,this.vy+=((t.py-this.pos[1])/s-this.vy)*u}this.pos=this.pos||[0,0,0],this.pos[0]=t.px,this.pos[1]=t.py,this.pos[2]=t.pz;let r=this.u,i=o?.state,n=o?.surfaceAtCamera;if(n!=null&&Number.isFinite(n)&&(this.depth=n-t.py),!o||i==="air"||i==null?r=0:i==="under"?r=1:n!=null&&(r=T2(Ep[0],Ep[1],this.depth)),r>.001&&!this.built&&this._build(),!this.built)return;if(r<.001?r=0:r>.999&&(r=1),r!==this.u){let c=r>this.u?u2:f2;this._glide(this.gWet.gain,r,e,c),this._glide(this.gAir.gain,1-r,e,c),this.gBed.gain.cancelScheduledValues(e),this.gBed.gain.setTargetAtTime(r,e,2*c),this.u=r}r>0?(this.idleSince=e,this._startLoops(e)):this.loops&&e-this.idleSince>3&&this._stopLoops(e);let l=Math.max(0,this.depth),h=yp+(bp-yp)*Math.exp(-l/r2);if(r>0&&Math.abs(h-this.fc)>.03*this.fc){for(let c of this.wetLp)c.frequency.setTargetAtTime(h,e,.2);this.fc=h}if(!this.sub&&r>=_2){this.sub=!0;for(let p of this.wetLp)p.frequency.cancelScheduledValues(e),p.frequency.setValueAtTime(p2,e),p.frequency.setTargetAtTime(h,e,m2);this.fc=h;for(let p of this.earLp)p.frequency.cancelScheduledValues(e),p.frequency.setValueAtTime(Sp,e);this._fade(this.gClean.gain,0,e,.03),this._fade(this.gEar.gain,1,e,.03);let c=Or((e-this.lastSurface)/2,.25,1),u=Or(-this.vy/1.5,0,1),d=c*(.5+.5*u);this._splash(e+.005,b2*d,this.shelf);let f=Math.round(10+22*d);for(let p=0;p<f;p++)this._bubble(e+Cp+.35*-Math.log(1-.95*this.rand()),.6+.6*d,.7);this.lastDive=e}else if(this.sub&&r<=E2){this.sub=!1,this.lastSurface=e;for(let d of this.earLp)d.frequency.cancelScheduledValues(e),d.frequency.setValueAtTime(Sp,e),d.frequency.exponentialRampToValueAtTime(Tp,e+v2);for(let[d,f]of[[this.gClean.gain,1],[this.gEar.gain,0]])d.cancelScheduledValues(e),d.setValueAtTime(d.value,e),d.setTargetAtTime(f,e+Rp,Ap),d.setValueAtTime(f,e+Rp+10*Ap);let c=Or((e-this.lastDive)/2,.3,1);this._splash(e+.01,y2*c,this.input);let u=Math.round(4+6*c);for(let d=0;d<u;d++){let f=e+.05+2.2*Math.pow(this.rand(),1.7);this._play(this.drips[Math.floor(this.rand()*this.drips.length)],f,w2*(.5+this.rand()),.9+.2*this.rand(),.6*(this.rand()*2-1),this.input)}}if(r>0&&s>0){let c=Math.exp(-(e-this.lastDive)/1.5),u=r*(1.5+3*this.speed+6*c)+20*r*(1-r),d=0;for(let f=u*s;f>0;f-=1)this.rand()<f&&d++;for(let f=0;f<d;f++)this._bubble(e+Cp+s*this.rand(),r*(.5+.5*this.rand()),r<.9?.3:.5)}if(r>0){let c=Mp*Math.exp(.45*(Pe(e*.07,3.1)+.6*Pe(e*.31,7.7)-.8)*2);Math.abs(c-this.rumbleW)>.03*this.rumbleW&&(this.gRumble.gain.setTargetAtTime(c,e,.5),this.rumbleW=c)}}};function kp(a,e,t,o,s=a.sampleRate){let r=Math.round(t*s),i=Math.round(.1*s),n=a.createBuffer(e,r,s);for(let l=0;l<e;l++){let h=new Float32Array(r+i);o(h);let c=0;for(let f=0;f<r+i;f++)c+=h[f]*h[f];let u=1/Math.sqrt(c/(r+i)||1),d=n.getChannelData(l);for(let f=0;f<r;f++)d[f]=h[f]*u;for(let f=0;f<i;f++){let p=(f+.5)/i;d[f]=d[f]*Math.sin(.5*Math.PI*p)+h[r+f]*u*Math.cos(.5*Math.PI*p)}}return n}function R2(a,e){let t=0;for(let s=0;s<a.length;s++)t=.998*t+(e()-.5),a[s]=t;let o=0;for(let s=0;s<a.length;s++)o+=a[s];o/=a.length;for(let s=0;s<a.length;s++)a[s]-=o}function A2(a,e,t){let o=0;for(;;){o+=-Math.log(1-t())/250;let s=Math.floor(o*e);if(s>=a.length)break;let r=3e3+6e3*t(),i=(1e-4+3e-4*t())*e,n=.05+Math.pow(t(),4),l=t()<.5?-1:1,h=Math.min(a.length-s,Math.ceil(6*i));for(let c=0;c<h;c++)a[s+c]+=l*n*Math.sin(2*Math.PI*r*c/e)*Math.exp(-c/i)}}function Lp(a,e,t,o,s){let r=a.sampleRate,i=Math.ceil(r*(.002+7*t)),n=a.createBuffer(1,i,r),l=n.getChannelData(0),h=.0015,c=s*t,u=0;for(let d=0;d<i;d++){let f=d/r,p=e*(1+o*(1-Math.exp(-f/c)));u+=2*Math.PI*p/r;let m=f<h?Math.sin(.5*Math.PI*f/h)**2:1,v=d>.85*i?.5+.5*Math.cos(Math.PI*(d-.85*i)/(.15*i)):1;l[d]=Math.sin(u)*m*Math.exp(-f/t)*v}return n}function M2(a,e){let t=a.sampleRate,o=Math.round(.6*t),s=a.createBuffer(2,o,t);for(let r=0;r<2;r++){let i=s.getChannelData(r),n=0,l=0;for(let h=0;h<o;h++){let c=h/t,u=e()+e()+e()-1.5;l+=.15*(u-l);let d=u-.6*n;n=u;let f=(c<.006?Math.sin(.5*Math.PI*c/.006)**2:1)*(.7*Math.exp(-c/.08)+.3*Math.exp(-c/.2))*(h>.9*o?(o-h)/(.1*o):1);i[h]=(.6*d+.6*l)*f}}return s}var Mn=6,q0=.45,U0={dry:.18,wet:.14,splash:.18,wade:.07},C2=.6,k2=1.7,L2=.7,z2=.75,V0=[.01,.03,.06,.1,.15,.25];function kn(a,e,t,o,s,r=0){let i=xe(a,e),n=t==null?-1:t-i;if(n>.005)return{kind:"splash",depth:n,wade:n>k2-L2*r-C2};let l=-1/0;if(o?.swashEdgeAt)for(let h=0;h<4;h++)l=Math.max(l,o.swashEdgeAt(e,s-3*h));return{kind:i<l+.15||n>-.01?"wet":"dry",depth:n}}var zp=.5,F2=.012;function j0({speed:a=2.2,crouch:e=0},t){return F2*Math.min(2,Math.max(.4,a/2.2))*(1-.5*e)*Math.min(1,.5+.05/Math.max(t,.02))}var Cn=class{constructor(e,t,{seed:o=1}={}){this.ctx=e,this.out=t,this.rand=He(o*7919+13);let s=e.sampleRate;this.bank={dry:[...Array(Mn)].map((r,i)=>this._buffer(H2(s,He(o*101+i)))),wet:[...Array(Mn)].map((r,i)=>this._buffer(D2(s,He(o*211+i)))),splash:V0.map((r,i)=>this._buffer(P2(s,He(o*307+i),r))),clank:[...Array(3)].map((r,i)=>this._buffer(W2(s,He(o*409+i)))),wade:[...Array(Mn)].map((r,i)=>this._buffer(N2(s,He(o*503+i))))}}_buffer(e){let t=this.ctx.createBuffer(1,e.length,this.ctx.sampleRate);return t.copyToChannel(e,0),t}play({kind:e="dry",depth:t=0,speed:o=2.2,foot:s=1,crouch:r=0,feet:i="bare",wade:n=!1}={}){if(n){let m=this.rand,v=Math.min(2.2,Math.max(.35,o/2.2));this._voice(this.bank.wade[Math.floor(m()*Mn)],.85+.3*m(),U0.wade*Math.pow(v,.7)*(.8+.4*m()),.25*s,.005);return}let l=this.bank[e]||this.bank.dry,h=this.rand,c;if(e==="splash"){let m=0;for(;m<V0.length-1&&V0[m+1]<=t;)m++;c=l[m]}else c=l[Math.floor(h()*l.length)];let u=Math.min(2.2,Math.max(.35,o/2.2)),d=(U0[e]??U0.dry)*Math.pow(u,.7)*(1-.4*r),f=.12*s;if(i==="gull"){for(let m=0;m<3;m++)this._voice(e==="splash"?c:l[Math.floor(h()*l.length)],1.6+.3*h(),.3*d*(.7+.5*h()),-f*(m%2?1:-1),.005+m*(.06+.03*h()));return}let p=(i==="boots"?.85:i==="robot"?.78:1)*(.92+.16*h());this._voice(c,p,d*(i==="boots"?1.15:1)*(.8+.4*h()),f,.005,i==="boots"||i==="robot"?2400:0),i==="robot"&&this._voice(this.bank.clank[Math.floor(h()*3)],.95+.1*h(),.35*d,f,.012)}_voice(e,t,o,s,r,i=0){let n=this.ctx,l=n.createBufferSource();l.buffer=e,l.playbackRate.value=t;let h=n.createGain();h.gain.value=o;let c=[l,h];if(i){let u=n.createBiquadFilter();u.type="lowpass",u.frequency.value=i,c.splice(1,0,u)}if(n.createStereoPanner){let u=n.createStereoPanner();u.pan.value=s,c.push(u)}for(let u=0;u<c.length-1;u++)c[u].connect(c[u+1]);c[c.length-1].connect(this.out),l.start(n.currentTime+r),l.onended=()=>{for(let u of c)u.disconnect()}}},ar=2*Math.PI,Ir=a=>a()+a()+a()-1.5;function K0(a,e,t,o,s,r){let i=Math.floor(t*e),n=Math.min(a.length-i,Math.ceil(s*6*e));for(let l=0;l<n;l++){let h=l/e;a[i+l]+=r*Math.sin(ar*o*h*(1-.3*h/(s*6)))*Math.exp(-h/s)*Math.min(1,h*600)}}function La(a,e,t){let o=1-Math.exp(-ar*t/e),s=0;for(let r=0;r<a.length;r++)s+=o*(a[r]-s),a[r]=s;return a}function tr(a,e,t){let o=Math.exp(-ar*t/e),s=0,r=0;for(let i=0;i<a.length;i++)s=o*(s+a[i]-r),r=a[i],a[i]=s;return a}function $0(a,e,t,o,s,r,i){for(let n=0;n<r;n++){let l=o+s*Math.pow(t(),1.6),h=Math.floor(l*e),c=i*(.3+t())*(1-.6*(l-o)/s),u=Math.floor((4e-4+.0012*t())*e);for(let d=0;d<u&&h+d<a.length;d++)a[h+d]+=c*Ir(t)*Math.exp(-d/(.3*u))}}function Ur(a,e,t=.9){let o=0;for(let r=0;r<a.length;r++)o=Math.max(o,Math.abs(a[r]));if(o>0)for(let r=0;r<a.length;r++)a[r]*=t/o;let s=Math.floor(.003*e);for(let r=0;r<s;r++)a[a.length-1-r]*=r/s;return a}function H2(a,e){let t=new Float32Array(Math.floor(q0*a)),o=new Float32Array(t.length),s=.005,r=.09+.04*e();$0(o,a,e,s,.07,260,1),$0(o,a,e,r,.09,220,.75),tr(o,a,1800),La(o,a,6e3),La(o,a,6e3);for(let i=0;i<t.length;i++)t[i]=o[i];return K0(t,a,s,70+20*e(),.014,.25),Ur(t,a)}function D2(a,e){let t=new Float32Array(Math.floor(q0*a)),o=.005;K0(t,a,o,85+25*e(),.018,.8);let s=new Float32Array(t.length),r=.12+.05*e(),i=r+.1+.05*e();for(let n=0;n<t.length;n++){let l=n/a,h=Math.exp(-((l-.05)**2)/(2*.03**2))+.6*Math.exp(-((l-i)**2)/(2*.012**2));s[n]=Ir(e)*h}$0(s,a,e,o,.05,40,.15),tr(s,a,180),La(s,a,900),La(s,a,1100);for(let n=0;n<t.length;n++)t[n]+=1.6*s[n];return Ur(t,a)}function P2(a,e,t){let o=new Float32Array(Math.floor(q0*a)),s=Math.min(1,t/.25),r=new Float32Array(o.length);for(let l=0;l<Math.floor(.03*a);l++)r[l]=Ir(e)*Math.exp(-l/(.006*a));tr(r,a,900),La(r,a,3200),La(r,a,3200);for(let l=0;l<o.length;l++)o[l]+=(.7-.3*s)*r[l];K0(o,a,.01,380-180*s,.02+.04*s,.35+.4*s);let i=Math.round(8+30*s);for(let l=0;l<i;l++){let h=.04+(.08+.25*s)*Math.pow(e(),.8),u=3260/(1.5+2.5*e()),d=.006+.012*e(),f=(.1+.16*e())*(1-.5*(h-.04)/.33),p=Math.floor(h*a),m=Math.floor(d*6*a),v=0;for(let x=0;x<m&&p+x<o.length;x++){let g=x/a;v+=ar*u*(1+.3*g/(d*6))/a,o[p+x]+=f*Math.sin(v)*Math.exp(-g/d)*Math.min(1,g*1e3)}}let n=new Float32Array(o.length);for(let l=0;l<o.length;l++){let h=l/a;n[l]=Ir(e)*Math.exp(-h/(.05+.1*s))*Math.min(1,h*200)}tr(n,a,2e3),La(n,a,5e3),La(n,a,5e3);for(let l=0;l<o.length;l++)o[l]+=.14*n[l];return La(o,a,6e3),Ur(o,a)}function N2(a,e){let t=Math.floor(z2*a),o=new Float32Array(t),s=new Float32Array(t),r=new Float32Array(t);for(let h=0;h<t;h++)s[h]=r[h]=Ir(e);tr(s,a,300),La(s,a,700),La(s,a,800),tr(r,a,700),La(r,a,1400),La(r,a,1600);let i=.14+.06*e(),n=.16+.08*e();for(let h=0;h<t;h++){let c=h/a,u=c<i?Math.pow(Math.sin(.5*Math.PI*c/i),2):Math.exp(-(c-i)/n),d=Math.min(1,c/(i+n));o[h]=u*((1-.6*d)*s[h]+(.3+.7*d)*r[h])}let l=2+Math.floor(2*e());for(let h=0;h<l;h++){let c=i+.25*e(),u=3260/(2.5+2.5*e()),d=.008+.01*e(),f=.05+.06*e(),p=Math.floor(c*a),m=Math.floor(d*6*a),v=0;for(let x=0;x<m&&p+x<t;x++){let g=x/a;v+=ar*u*(1+.4*g/(d*6))/a,o[p+x]+=f*Math.sin(v)*Math.exp(-g/d)*Math.min(1,g*3e3)}}return Ur(o,a)}function W2(a,e){let t=new Float32Array(Math.floor(.25*a)),o=480+120*e();for(let[s,r,i]of[[1,1,.05],[2.76,.6,.035],[5.4,.35,.02],[8.93,.2,.012]]){let n=o*s*(.98+.04*e());for(let l=0;l<t.length;l++){let h=l/a;t[l]+=r*Math.sin(ar*n*h)*Math.exp(-h/i)*Math.min(1,h*2e3)}}return Ur(t,a,.7)}var B2=9.81,X0=.75,G2=ce.H0_MEAN,O2=.28,I2=.005,U2=30,V2=15,Hn=15,ec=.45,Y0=6,Fp=10,$2=1/31,q2=.07,or=343,j2=200,K2=.6,X2=.7,Hp=45,Dp=45,sr=3,Pp=60,Y2=.7,Q2=90,Z2=30,J2=[{name:"outer",ta:.9,td:1.8,tau:4,floor:.2},{name:"inner",ta:.5,td:1.1,tau:3,floor:.3},{name:"shore",ta:.3,td:.5,tau:1.4,floor:0}],ma={outerCrash:.02,outerHiss:.011,innerCrash:.055,innerHiss:.024,shoreCrash:.08,shoreHiss:.08,swash:.04,fizz:.009,foam:.0015,roar:.004,slap:.015,whitecap:.043},eb=[.3,.3,.3,.3],tb=.6,ab=40,Ya={outer:0,innerCrash:1,innerHiss:2,shoreCrash:3,shoreHiss:4,swash:5,fizz:6},Q0=[0,1,1,2,2,3,3],ob=["outer","crash","hiss","crash","hiss","swash","fizz"],Np=["outer","inner","inner","shore","shore","swash",null],vs=4,Vr=7,sb=[120,50,15,0],rb=[150,220,280,90],ib=120,nb=[[63,.1],[125,.4],[250,1.1],[500,2],[1e3,3.7],[2e3,8.8],[4e3,28],[8e3,100],[16e3,340]],$r=nb.map(([a,e])=>[Math.log(a),Math.log(e)]);function lb(a){let e=Math.log(3e3/Math.max(a,1));if(e<=$r[0][1])return 60;for(let t=1;t<$r.length;t++)if(e<=$r[t][1]){let[o,s]=$r[t-1],[r,i]=$r[t];return Math.exp(o+(r-o)*(e-s)/(i-s))}return 2e4}var cb=.05,hb=.2,db=(a,e=0)=>{if(a<=Pp)return 1;let t=1-qo(cb,hb,Math.abs(e)/a);return t>0?Math.pow(Pp/a,Y2*t):1},Wp=[-7e3,13e3],ub=50,Bp=100,Z0=3,jr=150,fb=Math.PI*Math.log(1+jr*jr/4),Vp=a=>384e-8*Math.pow(Math.max(a,0),3.41),pb=Vp(12),Bt=(a,e,t)=>a<e?e:a>t?t:a,qo=(a,e,t)=>{let o=Bt((t-a)/(e-a),0,1);return o*o*(3-2*o)},Gp=2.31;function qr(a,e,t,o,s){let r=0,i=o,n=600;for(let l=0;l<s;l++){let h=a*i,c=e/n+t*7.13+l*3.71;r+=Pe(.8*h-.6*c,.6*h+.8*c+t*1.37)-.5,i*=Gp,n/=Gp}return r*2.5/Math.sqrt(s)}var zn=Hn/ec,J0=zn/Hn,mb=a=>a<=zn?a/Hn:J0+Math.log(a/zn)/ec,vb=a=>a<=J0?a*Hn:zn*Math.exp((a-J0)*ec),gb=["outer","inner","shore","swash","backwash","foam","roar","sea"],gs=24,Ln=3,Op=.32,xb=.2,wb={outer:0,inner:-5.1,shore:-10.6,swash:-12.1,backwash:-15.2,foam:5.3,roar:0},bb=10,Ip=6,yb=24,Up=4,Fn=class{constructor(e,t={}){this.wf=e,this.opts=t,this.N=t.emitters||22,this.mix=Object.fromEntries(gb.map(o=>[o,(t.mix?.[o]??1)*Math.pow(10,(wb[o]??0)/20)])),this.volume=1,this.ctx=null,this.started=!1,this._prepareSamples(),this._layoutS=NaN,this.lastUpdateMs=0,this.state={pos:new Float32Array(this.N*vs*3),amp:new Float32Array(this.N*Vr)},this._acc=new Float64Array(Vr),this._cen=new Float64Array(vs*6),this.u10=Z0,this._coast=[];for(let o=Wp[0];o<=Wp[1];o+=ub){let s=ya(o);this._coast.push(s.x,s.z)}this._coastRef=this._coastSum(Ve.x,xe(Ve.x,Ve.z)+Ve.eye,Ve.z)}setWindSpeed(e){this.u10=Math.max(0,Number(e)||0)}_coastSum(e,t,o){let s=this._coast,r=Bp*Bp,i=0;for(let n=0;n<s.length;n+=2){let l=s[n]-e,h=s[n+1]-o;i+=1/Math.max(l*l+t*t+h*h,r)}return i}_prepareSamples(){let e=[...this.wf.shoreSamples].sort((s,r)=>s.s-r.s),t=e.length,o=s=>Float64Array.from(e,s);this.smp={n:t,s:o(s=>s.s),sx:o(s=>s.shore.x),sz:o(s=>s.shore.z),bx:o(s=>s.brk.x),bz:o(s=>s.brk.z),Ts:o(s=>s.Tshore),Tb:o(s=>s.Tbreak)},this.sMin=Math.max(this.smp.s[0],fo[0]),this.sMax=Math.min(this.smp.s[t-1],fo[1]),this.grid=[];for(let s=this.sMin;s<=this.sMax+1e-6;s+=Y0)this.grid.push(this._sampleAt(s,{}));this._pf=0,this.remote=new Map,this.wf.dir&&this.wf.sea&&this.wf.tide&&(this.coast=new ks(this.wf),this.coast.update(0,Z0))}_point(e){if(e>=0&&e<this.grid.length)return this.grid[e];let t=this.remote.get(e);if(!t){let o=this.sMin+e*Y0,{x:s}=this.coast.sample(o);t={s:o,shx:s,shz:o,nx:1,nz:0,remote:!0,cache:new Array(gs)},this.remote.size>=600&&this.remote.delete(this.remote.keys().next().value),this.remote.set(e,t)}if(t.version!==this.coast.version){let o=this.coast.sample(t.s);t.Ts=o.time,t.delay=o.delay,t.version=this.coast.version,t.mS=void 0,t.cache.fill(null)}return t}_sampleAt(e,t){let o=this.smp,s=0,r=o.n-1;if(e<=o.s[0])r=1;else if(e>=o.s[r])s=r-1;else for(;r-s>1;){let u=s+r>>1;o.s[u]<=e?s=u:r=u}let i=Bt((e-o.s[s])/(o.s[r]-o.s[s]||1),0,1),n=u=>u[s]+(u[r]-u[s])*i;t.s=e,t.shx=n(o.sx),t.shz=n(o.sz),t.bkx=n(o.bx),t.bkz=n(o.bz),t.Ts=n(o.Ts),t.Tb=n(o.Tb);let l=ya(e);t.nx=l.nx,t.nz=l.nz;let h=Math.ceil(Dp/sr),c=h+Math.ceil(Hp/sr);t.face=new Float32Array(c+1),t.face0=h;for(let u=0;u<=c;u++){let d=(u-h)*sr;t.face[u]=xe(t.shx+t.nx*d,t.shz+t.nz*d)}return t.cache=new Array(gs).fill(null),t}_crest(e,t,o=!1){let s=(t%gs+gs)%gs,r=e.cache?.[s],i=this.wf.sea?.energy??1,n=this.wf.sea?.clock?.v??0;if(r&&r.m===t&&(r.E===i&&r.cv===n||o&&this._budget<=0))return r;if(!e.remote&&o&&this._budget--<=0)return null;let l=this.wf,h=l.seaPeriod??l.period,c,u,d,f,p,m,v=0,x=0;if(e.remote){m=Cs(l.sea,e.s*l.dir.x-e.shx*l.dir.z,t),v=this.coast.tide,x=v;let A=Bt((m/.78-v)*18,4,85);u=e.Ts+l.crestTime(t);let C=A*l.dir.x/l.c0+e.delay*(1-(1-A/160)**2);c=[{tBreak:u-C,brk:{x:e.shx-A,z:e.s},Hb:.72*m}],d=v+.22*m,f=.22*h,p=.72*h}else if(l.crestInfo){let A=l.crestInfo(e.s,t);c=A.breaks?.length?A.breaks:[{tBreak:A.tBreak,brk:A.brk,Hb:A.Hb}],u=A.tShore,d=A.runup,f=A.swashUp,p=A.swashDur,m=A.H0,v=A.level??0,x=A.backwash??v}else{let A=l.crestTime?l.crestTime(t):t*h;c=[{tBreak:e.Tb+A,brk:{x:e.bkx,z:e.bkz},Hb:l.crestAmplitude(e.s,t)}],u=e.Ts+A,d=l.runup(e.s,t),f=.8*Math.sqrt(2*Math.max(d,.01)/B2)/$2,p=Math.min(3*f,.9*h),f=Math.min(f,.36*p)}let g=Bt(m?m/G2:(c[0].Hb||X0)/X0,.2,3),w=c.map(A=>{let C=Math.hypot(A.brk.x-e.shx,A.brk.z-e.shz),H=Math.max(0,A.Hb),D=Bt(A.P??.5,0,1);return{t:Math.min(A.tBreak,u-.3),x:A.brk.x,z:A.brk.z,Hb:H,line:C>=Q2?0:C>=Z2?1:2,loud:Math.pow(H/X0,1.3)*Math.pow(g,1.1),ck:Op+(1-Op)*D,hk:1+xb*(1-D),dur:Bt(Math.sqrt(g),.7,1.5),bright:Bt(11e3/Math.pow(g,1.2)*(.8+.45*(1-D)),2500,16e3)}}).sort((A,C)=>A.t-C.t),E=Bt(f,.5,.45*h),b=w[w.length-1],y;e.remote?y=this._faceRun(e,v):l.shoreAtLevel?y=(l.shoreAtLevel(e.s,v)[1]-e.shx)*e.nx:y=this._faceRun(e,v);let S=!e.remote&&l.levelAt?(l.levelAt(e.s,u+3)-l.levelAt(e.s,u-3))/6:0,R={m:t,brk:w,tShore:u,level:v,low:x,rise:Math.max(.02,d-x),run0:y,wx:e.shx+e.nx*y,wz:e.shz+e.nz*y,surge:Bt(1+.5*S/I2,.7,1.8),Tu:E,Td:Bt(p-E,.5,1.5*h-E),sz:g,collapse:b.line===2?0:.45*b.loud*b.ck,cdur:b.dur};return R.E=i,R.cv=n,e.cache&&(e.cache[s]=R),R}_faceRun(e,t){if(e.remote)return Bt(t*12,-Dp,Hp);let o=e.face,s=o.length-1;if(t>=o[s])return(s-e.face0)*sr;for(let r=s-1;r>=0;r--)if(o[r]<t)return(r-e.face0+(t-o[r])/Math.max(o[r+1]-o[r],1e-4))*sr;return-e.face0*sr}_bore(e,t,o,s,r,i,n){let l=e.brk,h=l[t],c=t+1<l.length?l[t+1]:null,u=Math.max(.5,(c?c.t:e.tShore)-h.t),d=o-h.t;if(n&&d-Math.max(0,Math.hypot(n.shx-s,n.shz-i)-j2)/or>u+3)return null;let f=c?c.x:e.wx,p=c?c.z:e.wz,m=.4,v=A=>1-Math.pow(1-Bt(A/u,0,1),1.3),x=v(d),g=h.x+(f-h.x)*x,w=h.z+(p-h.z)*x;for(let A=0;A<2;A++){let C=o-h.t-Math.hypot(g-s,m-r,w-i)/or;x=v(C),g=h.x+(f-h.x)*x,w=h.z+(p-h.z)*x,d=C}if(d<=0||d>u+3)return null;let E=J2[h.line],b=E.ta*h.dur,y=E.td*h.dur,S=E.tau*h.dur,R=this._boreOut||(this._boreOut={});return R.crash=(d<b?qo(0,b,d):Math.exp(-(d-b)/y))*h.loud*(h.ck??1),R.hiss=qo(.1,.4+b,d)*(E.floor+(1-E.floor)*Math.exp(-d/S))*h.loud*(h.hk??1)*(d<u?1:Math.exp(-(d-u)/.8)),R.x=g,R.y=m,R.z=w,R.d=Math.hypot(g-s,m-r,w-i),R.tb=d,R}_swash(e,t,o){if(!(o>=0&&o<t.Tu+t.Td))return null;let s=Math.pow(t.rise/O2,.8)*Math.pow(t.sz,.8)*t.surge,r=this._swashOut||(this._swashOut={}),i;if(o<t.Tu){let h=o/t.Tu;r.swash=s*qo(0,.4,o)*Math.pow(.25+.75*(1-h),1.3),r.fizz=s*.5*qo(.2,1.2,o),i=1-(1-h)*(1-h)}else{let h=(o-t.Tu)/t.Td;r.swash=s*.15*Math.exp(-(o-t.Tu)/1.5),r.fizz=s*(.5+1.2*Math.pow(h,.6))*Math.pow(1-h,.8),i=1-Math.pow(h,1.6)}let n=t.low+i*t.rise,l=this._faceRun(e,n);return r.x=e.shx+e.nx*l,r.z=e.shz+e.nz*l,r.y=n+.1,r}_layout(e){this._layoutS=e,this._pmQueue=[];let t=h=>Math.sign(h-e)*mb(Math.abs(h-e)),o=h=>e+Math.sign(h)*vb(Math.abs(h)),s=this.coast?e-Bt(e,this.sMin+480,this.sMax-480):0,r=t(this.sMin+s),i=t(this.sMax+s),n=(i-r)/this.N,l=h=>Math.round((h-this.sMin)/Y0);for(let h=0;h<this.N;h++){let c=this.em[h],u=o(r+h*n),d=o(r+(h+1)*n),f=d-u;c.sc=o(r+(h+.5)*n);let p=Bt(Math.round(Fp*120/Math.max(1,Math.abs(c.sc-e))),4,Fp),m=l(u),v=Math.max(m+1,l(d)),x=v-m,g=Math.max(1,Math.ceil(x/p));c.subs=[];for(let w=m+((x-1)%g>>1);w<v;w+=g)c.subs.push(this._point(w));if(c.lsub=f/c.subs.length,this.opts.quality!=="low"){let w=Math.abs(c.sc-e);c.voices.forEach((E,b)=>{let y=w<rb[b]?"HRTF":"equalpower";E.p.panningModel!==y&&this._pmQueue.push([E.p,y])})}c.near=Math.abs(c.sc-e)<ib}}async start(){if(this.started){this.ctx.state==="suspended"&&!this._offline&&await this.ctx.resume();return}let e=this.ctx=this.opts.context||new AudioContext({latencyHint:"balanced"});this._offline=typeof OfflineAudioContext<"u"&&e instanceof OfflineAudioContext,this.started=!0;let t=He((this.opts.seed??1)*31337),o=wp(e,this.opts.seed??1,this.opts.voiceData),s=e.currentTime;this._sources=[];let r=m=>{let v=e.createBufferSource();return v.buffer=m,v.loop=!0,v.start(s,t()*m.duration),this._sources.push(v),v},i=(m,v,x)=>{let g=e.createBiquadFilter();return g.type=m,g.frequency.value=v,g.Q.value=x,g},n=(m=0)=>{let v=e.createGain();return v.gain.value=m,v},l=(...m)=>{for(let v=1;v<m.length;v++)m[v-1].connect(m[v]);return m[m.length-1]},h=()=>{let m=e.createPanner();return m.panningModel=this.opts.quality==="low"?"equalpower":"HRTF",m.distanceModel="linear",m.rolloffFactor=0,m.refDistance=1,m.maxDistance=1e5,m};this.bus=n(1),this.master=n(0);let c=e.createDynamicsCompressor();c.threshold.value=-14,c.knee.value=10,c.ratio.value=3,c.attack.value=.03,c.release.value=.4;let u=e.createWaveShaper();u.curve=Sb(.6,.28),u.oversample="none";let d=l(this.bus,i("highpass",22,.7));l(this.master,c,u,this.opts.destination||e.destination),this.underwater=new An(e,{input:d,output:this.master,seed:this.opts.seed??1,...this.opts.underwater}),this.em=[];for(let m=0;m<this.N;m++){let v={subs:[],sc:0};v.voices=[...Array(vs)].map(()=>{let x={lp:i("lowpass",Math.min(12e3,.45*e.sampleRate),.6),p:h(),pos:null,fc:-1};return l(x.lp,x.p,this.bus),x}),v.g=ob.map((x,g)=>{let w=n();return l(r(o[x]),w,v.voices[Q0[g]].lp),w}),v.last=new Float32Array(Vr).fill(-1),this.em.push(v)}let f=e.createChannelMerger(2);this.roarGs=[n(),n()],this.roarGs.forEach((m,v)=>{l(r(o.roar),m),m.connect(f,0,v)}),f.connect(this.bus),this._roar=[0,0];let p=e.createChannelMerger(2);this.seaGs=[0,1].map(m=>{let v=n(),x=n();return l(r(o.swash),i("lowpass",1400,.7),v),l(r(o.hiss),x),v.connect(p,0,m),x.connect(p,0,m),{slap:v,hiss:x,lastSlap:-1,lastHiss:-1}}),p.connect(this.bus),this._layout(Bt(Ve.z,this.sMin,this.sMax));for(let[m,v]of this._pmQueue)m.panningModel=v;this._pmQueue=[],this.master.gain.setTargetAtTime(this._masterGain(),s,.4),!this._offline&&e.state==="suspended"&&await e.resume()}footstep(e,t){let o=kn(e.x,e.z,this._water?.surfaceAtCamera??null,this.wf,t,e.crouch??0);return e.swim&&(o.wade=!0),!this.started||!this.ctx||(this._steps??=new Cn(this.ctx,this.bus,{seed:this.opts.seed??1}),this._steps.play({...e,...o})),o}setVolume(e){this.volume=Math.max(0,e),this.ctx&&this.master&&this.master.gain.setTargetAtTime(this._masterGain(),this.ctx.currentTime,.05)}async stop(){if(!this.started)return;let e=this.ctx;if(this.started=!1,!this._offline){this.master.gain.setTargetAtTime(0,e.currentTime,.08),await new Promise(t=>setTimeout(t,400));for(let t of this._sources)try{t.stop()}catch{}this.underwater?.stop(),this.opts.context||await e.close(),this.ctx=null}}_masterGain(){return this._E=this.wf.sea?.energy??1,this.volume*K2*Math.pow(this._E,-X2)}update(e,t,o){if(this.master&&this.ctx&&(this.wf.sea?.energy??1)!==this._E&&this.master.gain.setTargetAtTime(this._masterGain(),this.ctx.currentTime,2),!this.started||!this.ctx)return;let s=performance.now(),r=this.ctx,i=r.currentTime,n=this.wf;this._water=o;let l=Eb(t,this._pose||(this._pose={}));this._setListener(l),this.underwater.update(i,l,o);let h=this.coast?Bt(l.pz,-7e3,13e3):Bt(l.pz,this.sMin,this.sMax);if(this.coast&&(h<this.sMin+480||h>this.sMax-480)){let Y=this.coast.version;this.coast.update(e,this.u10),Y!==this.coast.version&&(this._layoutS=NaN)}Math.abs(h-this._layoutS)<5||this._layout(h);for(let Y=0;Y<2&&this._pmQueue.length;Y++){let[q,ue]=this._pmQueue.shift();q.panningModel=ue}let c=n.seaPeriod??n.period,u=l.px,d=l.py,f=l.pz,p=this._acc,m=this._cen,v=0,x=0,g=(Y,q,ue,I,L,_,M)=>{p[Y]+=q;let z=Q0[Y]*6;m[z]+=q,m[z+1]+=ue*q,m[z+2]+=I*q,m[z+3]+=L*q,m[z+4]+=_*q,m[z+5]+=M*q},w=0,E=(Y,q)=>w/V2*(U2/Math.max(Y,3))**2*db(Y,q),b=Math.log(16e3),y=h<this.sMin||h>this.sMax;this._budget=y?0:bb-Ip,y||this._prefetch(e),this._budget=Math.max(this._budget,0)+Ip,this._frame=(this._frame||0)+1;for(let Y=0;Y<this.N;Y++){let q=this.em[Y];if((this._frame+Y)%(q.near?2:4))continue;let ue=q.lastNow===void 0?1:1-Math.exp(-Bt(i-q.lastNow,0,.5)/.06);q.lastNow=i,p.fill(0),m.fill(0),w=q.lsub;for(let M of q.subs){let z=1e-9*w;for(let k=0;k<vs;k++){let T=sb[k],F=M.shx-M.nx*T,B=M.shz-M.nz*T;m[k*6]+=z,m[k*6+1]+=F*z,m[k*6+2]+=.4*z,m[k*6+3]+=B*z,m[k*6+4]+=Math.hypot(F-u,B-f)*z,m[k*6+5]+=b*z}let P=this._shoreCrest(M,e);if(P!==void 0)for(let k=P-Ln;k<P+gs-Ln-1;k++){let T=this._crest(M,k,!0);if(!T)continue;if(k>P&&T.brk[0].t>e)break;let F=T.brk;for(let N=0;N<F.length;N++){let te=F[N];if(e<=te.t)break;let J=this._bore(T,N,e,u,d,f,M);if(!J)continue;let{x:ae,y:me,z:ie,d:ve}=J,we=E(ve,d-me),de=Math.log(te.bright);te.line===0?g(Ya.outer,we*((ma.outerCrash*J.crash)**2+(ma.outerHiss*J.hiss)**2),ae,me,ie,ve,de):te.line===1?(g(Ya.innerCrash,we*(ma.innerCrash*J.crash)**2,ae,me,ie,ve,de),g(Ya.innerHiss,we*(ma.innerHiss*J.hiss)**2,ae,me,ie,ve,de)):(g(Ya.shoreCrash,we*(ma.shoreCrash*J.crash)**2,ae,me,ie,ve,de),g(Ya.shoreHiss,we*(ma.shoreHiss*J.hiss)**2,ae,me,ie,ve,de)),N===0&&Math.abs(M.s-f)>250&&J.tb<c&&(v+=te.loud*te.loud*w,x+=w)}let B=e-T.tShore;if(T.collapse>0&&B>=0){let N=T.wx,te=T.wz,J=T.level+.3,ae=Math.hypot(N-u,J-d,te-f),me=B-ae/or;if(me>=0&&me<3){let ie=.25*T.cdur,ve=(me<ie?qo(0,ie,me):Math.exp(-(me-ie)/(.5*T.cdur)))*T.collapse,we=qo(.05,.4,me)*Math.exp(-me/(1.2*T.cdur))*T.collapse,de=E(ae,d-J),X=Math.log(12e3);g(Ya.shoreCrash,de*(ma.shoreCrash*ve)**2,N,J,te,ae,X),g(Ya.shoreHiss,de*(ma.shoreHiss*we)**2,N,J,te,ae,X)}}if(B>=0){let N=null,te=Math.hypot(T.wx-u,T.level-d,T.wz-f);if(B-te/or>=0&&(N=this._swash(M,T,B-te/or)),N&&(N=this._swash(M,T,B-Math.hypot(N.x-u,N.y-d,N.z-f)/or)),N){let{x:J,y:ae,z:me}=N,ie=Math.hypot(J-u,ae-d,me-f),ve=E(ie,d-ae);g(Ya.swash,ve*(ma.swash*N.swash)**2,J,ae,me,ie,b),g(Ya.fizz,ve*(ma.fizz*N.fizz*this.mix.backwash)**2,J,ae,me,ie,b)}}}}if(q.near&&n.foamPopRate&&this.mix.foam>0){let M=q.subs[q.subs.length>>1],z=M.remote?0:n.foamPopRate(M.s,e),P=z>0&&M.mS!==void 0?this._crest(M,M.mS,!0):null;if(P){let k=P.low+.85*P.rise,T=Math.max(P.run0,this._faceRun(M,k)),F=M.shx+M.nx*T,B=M.shz+M.nz*T,N=k+.05,te=Math.hypot(F-u,N-d,B-f);w=q.lsub*q.subs.length,g(Ya.fizz,E(te,d-N)*(z/ab)*(ma.foam*this.mix.foam)**2,F,N,B,te,b)}}let I=[];for(let M=0;M<vs;M++)I.push(Math.exp(eb[M]*qr(e,q.sc,M+1,.03,7)));let L=Math.exp(tb*qr(e,q.sc,7,.2,5)),_=this.state;for(let M=0;M<Vr;M++){let z=Math.sqrt(p[M])*(Np[M]?this.mix[Np[M]]:1)*(M===Ya.fizz?L:I[Q0[M]]),P=q.last[M];_.amp[Y*Vr+M]=z,Math.abs(z-P)>1e-5+.015*P&&(q.g[M].gain.setTargetAtTime(z,i,q2),q.last[M]=z)}for(let M=0;M<vs;M++){let z=m[M*6],P=q.voices[M],k=m[M*6+1]/z,T=m[M*6+2]/z,F=m[M*6+3]/z,B=P.pos||(P.pos=[k,T,F]);B[0]+=(k-B[0])*ue,B[1]+=(T-B[1])*ue,B[2]+=(F-B[2])*ue,_b(P.p,B[0],B[1],B[2],.005*(m[M*6+4]/z));let N=Math.min(lb(m[M*6+4]/z),Math.exp(m[M*6+5]/z),.45*r.sampleRate);Math.abs(N-P.fc)>.05*P.fc&&(P.lp.frequency.value=N,P.fc=N),_.pos.set(B,(Y*vs+M)*3)}}let S=x>0?Math.sqrt(v/x):1,R=Math.sqrt(this._coastSum(u,d,f)/this._coastRef);for(let Y=0;Y<2;Y++){let q=ma.roar*this.mix.roar*R*(.3+.9*S)*Math.exp(.35*qr(e,Y*300,11,.0015,6));(Math.abs(q-this._roar[Y])>.01*this._roar[Y]||this._roar[Y]===0)&&(this.roarGs[Y].gain.setTargetAtTime(q,i,2),this._roar[Y]=q)}let A=y?n.tide(e):n.levelAt?n.levelAt(h,e):0,C=ya(h),H=y?this.coast.sample(h).x+12*A:n.shoreAtLevel?n.shoreAtLevel(h,A)[1]:C.x,D=d-A,G=(u-H)*C.nx,K=Math.max(1,G>0?Math.hypot(G,D):Math.abs(D)),ee=(1-.5*qo(-jr,0,G))*Math.PI*Math.log(1+jr*jr/(K*K))/fb,V=this.u10,W=Bt(.52*V,1,8);for(let Y=0;Y<2;Y++){let q=this.seaGs[Y],ue=ma.slap*this.mix.sea*Math.sqrt(Math.pow(V/Z0,3)*ee)*Math.exp(.6*qr(e,Y*157,13+Y,1/W,4)),I=ma.whitecap*this.mix.sea*Math.sqrt(Vp(V)/pb*ee)*Math.exp(.5*qr(e,Y*211,17+Y,.3,4));Math.abs(ue-q.lastSlap)>1e-6+.02*q.lastSlap&&(q.slap.gain.setTargetAtTime(ue,i,.15),q.lastSlap=ue),Math.abs(I-q.lastHiss)>1e-6+.02*q.lastHiss&&(q.hiss.gain.setTargetAtTime(I,i,.15),q.lastHiss=I)}this.lastUpdateMs=performance.now()-s}_shoreCrest(e,t){let o=this.wf,s=o.seaPeriod??o.period,r=e.mS,i=r===void 0?null:this._crest(e,r,!0);if(!i||t<i.tShore-2*s||t>i.tShore+4*s){if(!e.remote&&(o.crestIndexAt||o.crestCountAt)){if(this._budget<Up)return e.mS=void 0;this._budget-=Up}r=!e.remote&&o.crestIndexAt?o.crestIndexAt(e.s,t):Math.floor(o.crestCountAt?o.crestCountAt(e.Ts,t):(t-e.Ts)/s)}else if(t<i.tShore){for(let n;(n=this._crest(e,r-1,!0))&&n.tShore>t;)r--;this._crest(e,r-1,!0)&&r--}else for(let n;(n=this._crest(e,r+1,!0))&&n.tShore<=t;)r++;return e.mS=r}_prefetch(e){let t=this.grid,o=this.wf,s=o.seaPeriod??o.period;for(let r=0;r<yb&&this._budget>0;r++){let i=t[this._pf],n=this._shoreCrest(i,e);if(n===void 0)break;let l=!0;for(let h=n-Ln;h<n+gs-Ln-1;h++){let c=this._crest(i,h,!0);if(!c){l=!1;break}if(h>n&&c.brk[0].t>e+2)break}if(!l)break;this._pf=(this._pf+1)%t.length}}_setListener(e){let t=this.ctx.listener;t.positionX?(t.positionX.value=e.px,t.positionY.value=e.py,t.positionZ.value=e.pz,t.forwardX.value=e.fx,t.forwardY.value=e.fy,t.forwardZ.value=e.fz,t.upX.value=e.ux,t.upY.value=e.uy,t.upZ.value=e.uz):(t.setPosition(e.px,e.py,e.pz),t.setOrientation(e.fx,e.fy,e.fz,e.ux,e.uy,e.uz))}};function _b(a,e,t,o,s=.02){let r=a._last||(a._last=[NaN,NaN,NaN]);Math.abs(e-r[0])+Math.abs(t-r[1])+Math.abs(o-r[2])<s||(r[0]=e,r[1]=t,r[2]=o,a.positionX?(a.positionX.value=e,a.positionY.value=t,a.positionZ.value=o):a.setPosition(e,t,o))}function Eb(a,e){if(a.isObject3D){a.updateMatrixWorld();let t=a.matrixWorld.elements;e.px=t[12],e.py=t[13],e.pz=t[14];let o=-t[8],s=-t[9],r=-t[10],i=t[4],n=t[5],l=t[6],h=Math.hypot(o,s,r)||1,c=Math.hypot(i,n,l)||1;e.fx=o/h,e.fy=s/h,e.fz=r/h,e.ux=i/c,e.uy=n/c,e.uz=l/c}else{let t=(o,s)=>o?Array.isArray(o)?o:[o.x,o.y,o.z]:s;[e.px,e.py,e.pz]=t(a.position,[0,0,0]),[e.fx,e.fy,e.fz]=t(a.forward,[0,0,-1]),[e.ux,e.uy,e.uz]=t(a.up,[0,1,0])}return e}function Sb(a,e){let o=new Float32Array(4097);for(let s=0;s<4097;s++){let r=s/4096*2-1,i=Math.abs(r);o[s]=Math.sign(r)*(i<=a?i:a+e*Math.tanh((i-a)/e))}return o}var et=new URLSearchParams(location.search),Jt=(a,e)=>et.has(a)?Number(et.get(a)):e,$p=et.get("quality")||(matchMedia("(pointer: coarse)").matches?"low":"high"),qp=document.getElementById("status"),Dn=a=>{qp&&(qp.textContent=a)},Tb=()=>new Promise(a=>requestAnimationFrame(()=>a()));async function Rb(){let a=document.createElement("canvas"),e=()=>{a.style.width=`${innerWidth}px`,a.style.height=`${innerHeight}px`};e(),document.getElementById("app").appendChild(a);let t=()=>Math.min(devicePixelRatio,Jt("dpr",$p==="low"?1:1.5),Math.sqrt(1920*1080/Math.max(1,innerWidth*innerHeight))),o=await ep({canvas:a,width:innerWidth,height:innerHeight,quality:$p,pixelRatio:t(),toneCurve:et.get("tonemap")||"Neutral",canyon:et.get("canyon")==="1",exposure:Jt("exposure",.5),ev:Jt("ev",0),eyeAdaptation:!et.has("exposure")&&et.get("ae")!=="0",minutesBeforeSunset:Jt("minutes",35),time:Jt("t",0),paused:et.get("freeze")==="1",onProgress:_=>{_&&Dn(_)},tick:Tb}),{renderer:s,camera:r,atmosphere:i,waveField:n,sand:l,wetReflection:h,autoExposure:c,bloom:u,shared:d,scene:f,stage:p,startup:m}=o,v=new Tn(r,a,{onStep:_=>{let M=G.on?D.footstep({..._,feet:o.footprints.feet},o.time):kn(_.x,_.z,o.underwater.surfaceAtCamera,n,o.time);if(_.swim){_.under<zp&&o.ripples.step(_.x,_.z,j0(_,M.depth));return}M.kind==="splash"&&o.ripples.step(_.x,_.z,j0(_,M.depth)),o.footprints.step({..._,...M})},feet:()=>o.footprints.feet,waterPlane:()=>o.underwater.waterPlane,waterAt:()=>o.underwater.surfaceAtCamera??n.levelAt(r.position.z,o.time)});v.apply(So["West, into the sun"]),addEventListener("resize",()=>{e(),o.setSize(innerWidth,innerHeight,t())});let x=ip({now:et.get("now")}),g=xa.getTime()+35*6e4,w=()=>g-o.minutesBeforeSunset*6e4,E=!1,b=!1,y=-1/0,S=!et.has("x")&&!et.has("z")&&!et.has("view"),R=r.position.x;function A(_){let M=x.tick();(x.mode==="lapse"||_-y>=2e3)&&(o.minutesBeforeSunset=(g-M)/6e4,y=_,S&&(R=B0("West, into the sun",n.tide(o.time)).x))}function C(_){_!==E&&(E=_,b=_)}function H(_){C(!1),x.jumpTo(_,w()),y=-1/0,A(performance.now())}p("audio");let D=new Fn(n);et.has("hs")&&(o.swellHeight=Jt("hs",2.42)),et.has("u10")&&(o.windSpeed=Jt("u10",3),D.setWindSpeed(o.windSpeed)),et.has("seaTemp")&&(o.seaTemp=Jt("seaTemp",12.3)),et.has("surfactant")&&(o.surfactant=Jt("surfactant",.4)),et.has("feet")&&(o.footprints.feet=et.get("feet"));let G={volume:.8,on:!1,muted:!1},K=async()=>{if(!(G.muted||D.ctx?.state==="running"))try{D.setVolume(G.volume),await D.start(),G.on=!0}catch(_){console.warn("audio",_)}},Z=new AbortController,ee=()=>{G.muted||K().then(()=>{G.on&&Z.abort()})};for(let _ of["click","touchend","keydown"])window.addEventListener(_,ee,{signal:Z.signal});function V(_){G.muted=_,D.setVolume(_?0:G.volume),_||ee()}let W=gp(Xr,{get fov(){return v.fov},set fov(_){v.fov=_},get sceneTime(){return w()},get trackLocal(){return E},set trackLocal(_){C(_)},selectMinute:H,localTime:()=>C(!0),get muted(){return G.muted},set muted(_){V(_)},get toneCurve(){return o.toneCurve},set toneCurve(_){o.toneCurve=_},get eyeAdaptation(){return c.enabled},set eyeAdaptation(_){c.enabled=_},get compensation(){return c.compensation},set compensation(_){c.compensation=_},get exposure(){return s.toneMappingExposure},set exposure(_){s.toneMappingExposure=_},get bloom(){return u.strength},set bloom(_){u.strength=_},get volume(){return G.volume},set volume(_){G.volume=_,D.setVolume(G.muted?0:_)},get paused(){return o.paused},set paused(_){o.paused=_},get swellHeight(){return o.swellHeight},set swellHeight(_){o.swellHeight=_},get windSpeed(){return o.windSpeed},set windSpeed(_){o.windSpeed=_},get seaTemp(){return o.seaTemp},set seaTemp(_){o.seaTemp=_},get surfactant(){return o.surfactant},set surfactant(_){o.surfactant=_},get fly(){return v.fly},set fly(_){v.setFly(_)},get headMotion(){return v.headMotion},set headMotion(_){v.headMotion=_},get footprints(){return o.footprints.feet},set footprints(_){o.footprints.feet=_},applyPreset:_=>{S=!1,v.apply(B0(_,n.tide(o.time)))}});if(et.get("gui")==="0"?W.hide():et.has("gui")||W.close(),window.__beach={core:o,renderer:s,scene:f,camera:r,controls:v,atmosphere:i,waveField:n,audio:D,shared:d,sand:l,wetReflection:h,setTime(_){o.time=_},setView(_,M,z){v.yaw=_,v.pitch=M,z&&(v.fov=z),v.update(0)},setPosition(_,M,z){r.position.set(_,M??xe(_,z)+Ve.eye,z),v.fly=M!=null,v.update(0)},preset(_){v.apply(So[_])},pause(_=!0){o.paused=_},setSunMinutes(_){C(!1),o.minutesBeforeSunset=_},samplerAudit:()=>Promise.resolve(o.samplerAudit())},et.has("x")||et.has("z")){let _=Jt("x",r.position.x),M=Jt("z",r.position.z);et.get("fly")==="1"?window.__beach.setPosition(_,Jt("y",xe(_,M)+50),M):(v.eye=Jt("y",Ve.eye),window.__beach.setPosition(_,void 0,M))}(et.has("yaw")||et.has("pitch"))&&window.__beach.setView(Jt("yaw",v.yaw),Jt("pitch",v.pitch)),et.has("view")&&So[et.get("view")]&&v.apply(So[et.get("view")]),et.has("fov")&&(v.fov=Jt("fov",r.fov)),et.get("prepare")==="1"&&await o.prepare();let Y=document.getElementById("overlay");window.addEventListener("keydown",_=>{_.code!=="KeyM"||_.repeat||_.ctrlKey||_.metaKey||_.altKey||_.target.matches?.("input, textarea, [contenteditable]")||V(!G.muted)}),et.get("overlay")==="0"&&(Y.remove(),document.getElementById("help").remove()),Dn("Drawing the first waves\u2026"),p("first frames");let q=performance.now(),ue=0,I=s.getContext(),L=null;a.addEventListener("webglcontextlost",()=>{L=null,s.setAnimationLoop(null),document.body.appendChild(Y),Dn("Graphics interrupted. Reload to restart the beach.")}),s.setAnimationLoop(()=>{if(I.isContextLost()||document.hidden)return;if(L){if(I.clientWaitSync(L,0,0)===I.TIMEOUT_EXPIRED)return;I.deleteSync(L),L=null}ue===1&&Y.remove();let _=performance.now(),M=Math.min(.1,(_-q)/1e3);if(q=_,S&&(v.fly||["KeyW","KeyS","KeyA","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].some(z=>v.keys.has(z)))&&(S=!1),E&&o.paused&&(b=!0),E&&!o.paused&&(b&&(x.trackLocal(w()),y=-1/0,b=!1),A(_)),S&&!o.paused&&(r.position.x+=(R-r.position.x)*(1-Math.exp(-M/1.2))),W.updateTime(),v.update(M),o.frame(M),L=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0),I.flush(),ue===0&&ee(),G.on&&D.update(o.time,r,o.underwater),ue<6){let z=performance.now();m.push([`frame ${ue} (programs ${s.info.programs.length})`,Math.round(z-(window.__lastFrameT??z))]),window.__lastFrameT=z}++ue===6&&(p("done"),window.__beach.startup=m,window.__ready=!0,et.get("prepare")!=="1"&&setTimeout(()=>o.compileUnderwater(),2e3))})}Rb().catch(a=>{console.error(a),window.__error=String(a&&a.stack||a),Dn(`Failed to start: ${a.message}`)});
/*! Bundled license information:

lil-gui/dist/lil-gui.esm.js:
  (**
   * lil-gui
   * https://lil-gui.georgealways.com
   * @version 0.21.0
   * @author George Michael Brower
   * @license MIT
   *)
*/
