# Hukommelse på svage telefoner (måling 6/12, origin/main cb24a4ae)

Mål: JS-heap under 450 MB på 2 GB-telefoner. Måleopsætning: `scripts/heap-continue.mjs` (Chromium, Samsung-UA, deviceMemory 2, Vite-udviklingsserver, gemt spil 15/8-2001 med den originale database; measure-id a2d1e9d4f852 / a9896e46b0bb) og `scripts/webkit-newgame.mjs 7 webkit` (WebKit/iPhone, produktionsbygning via `PROD=`, phys_footprint for hele fanens proces; id 74e4d99dfd64 / b8df497664ec). 7 dage Continue, ÉN kørsel ad gangen.

## Chromium, 2 GB Android (heap = V8-heap, sider = ArrayBuffer-lagre/SparseMem)

| Størrelse | Heap efter indlæsning | Heap-top inde i dagen | Sider-top | Heap efter dag (GC) | Sider efter dag |
|---|---|---|---|---|---|
| Maximum | 196 MB | 455–514 MB | 402–526 MB | 286–303 MB | 156–159 MB |
| Normal | 142 MB | 252–298 MB | 214–271 MB | 180–197 MB | 101–106 MB |

Maximum dagtid: 3,3–5,7 s pr. dag; Normal 0,7–2,2 s.

## WebKit iPhone (footprint, hele processen)

| Størrelse | Nyt spil (top) | 7 dages Continue (top) | Bemærkning |
|---|---|---|---|
| Normal | 769 MB (før 777) | 769 MB (dag-top 801 MB peak) | Continue ligger under nyt-spil-toppen |
| Maximum | 1266 MB | 3979 MB ved Continue 3 (kampdag) | footprint, ikke heap; headless Mac, ikke en rigtig 2 GB-iPhone |

## Konklusion
- Normal er under 450 MB heap (top 298 MB) – 2 GB-telefoner er sikre. WebKit Normal nyt spil 769 MB, uændret fra 777 MB.
- Maximum overskrider stadig 450 MB heap inde i dagen (455–514 MB; mellem dage 286–303 MB heap + 157 MB sider ≈ 450 MB) – kun marginalt over, og Maximum advarer allerede ≤ 2 GB.
- Hvad der stadig topper: affald i den gamle generation inde i dagen (heap) og SparseMem-sider (ønskelister/medier) under dagen, ca. 400–500 MB. WebKit Maximum: footprint 1,3 GB ved nyt spil og ~4 GB ved første kampdag (ikke undersøgt videre – bør målingen gentages med heap-snapshot, hvis iPhone/Maximum skal understøttes).
