// 0x83f3a0 – mekanisk oversat af ~/cm0102-engine/tools/x86lift.py (2. generation, 4/12-2026) fra cm0102.exe 3.9.68:
// lokale registre, dovne flag, 414 blokke i 5 stykker. Ret ikke i hånden – generér igen. Køretid: ./x86.ts, ./lift.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4cf5a0=1c, 4cf5f0=2tc, 4d0c60=5c, 4d1600=6tc, 4d42d0=3tc, 53b900=1, 53ca90=1, 53d980=3, 5407e0=0, 544410=2, 544520=2, 544590=2, 54c8e0=2tc, 587220=2, 5968d0=2tc, 5986b0=0t, 5a0590=1tc, 5fd210=1c, 5fea50=2c, 600a50=5, 600e90=0, 62ed70=1tc, 669340=1, 69d1b0=4c, 69fc60=1tc, 6e6340=6, 754740=5tc, 7875e0=1c, 7f7490=2tc, 83bd00=1c, 83f3a0=3tc, 840d80=6tc, 8423f0=2tc, 843e10=4tc, 844780=5tcf, 846920=6tcf, 84af00=8c, 84b180=3c, 84b230=3c, 84b6f0=4c, 85e410=0t, 85fa00=0t, 864550=6cf, 8c7560=3tc, 8cca10=2tc, 8ce990=4tc, 8d0040=3tc, 946464=5
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, type X86, PC_HOOK, TRACE } from './x86';
import { CC, SETF, RAWF } from './lift';

const CV0 = { n: 0, thisEcx: true, calleeClean: false };
const CV1 = { n: 1, thisEcx: false, calleeClean: false };
const CV2 = { n: 2, thisEcx: true, calleeClean: true };
const CV3 = { n: 2, thisEcx: false, calleeClean: false };
const CV4 = { n: 5, thisEcx: false, calleeClean: false };
const CV5 = { n: 0, thisEcx: false, calleeClean: false };
const CV6 = { n: 1, thisEcx: false, calleeClean: true };
const CV7 = { n: 2, thisEcx: false, calleeClean: true };
const CV8 = { n: 3, thisEcx: false, calleeClean: true };
const CV9 = { n: 1, thisEcx: true, calleeClean: true };
const CV10 = { n: 6, thisEcx: false, calleeClean: false };
const CV11 = { n: 4, thisEcx: true, calleeClean: true };
const CV12 = { n: 3, thisEcx: true, calleeClean: true };
const CV13 = { n: 3, thisEcx: false, calleeClean: false };
const CV14 = { n: 6, thisEcx: true, calleeClean: true };
const CV15 = { n: 4, thisEcx: false, calleeClean: true };
const CV16 = { n: 5, thisEcx: false, calleeClean: true };
const CV17 = { n: 8, thisEcx: false, calleeClean: true };
const CV18 = { n: 6, thisEcx: true, calleeClean: true, float: true };
const CV19 = { n: 5, thisEcx: true, calleeClean: true, float: true };
const CV20 = { n: 5, thisEcx: true, calleeClean: true };
const CV21 = { n: 6, thisEcx: false, calleeClean: true, float: true };
const IX = new Map<number, number>([[0x83f3a0, 0], [0x83f409, 1], [0x83f41e, 2], [0x83f426, 3], [0x83f42e, 4], [0x83f46f, 5], [0x83f471, 6], [0x83f481, 7], [0x83f4b4, 8], [0x83f4b6, 9], [0x83f4c6, 10], [0x83f4ca, 11], [0x83f4cc, 12], [0x83f4d8, 13], [0x83f4df, 14], [0x83f4ed, 15], [0x83f4fd, 16], [0x83f50c, 17], [0x83f514, 18], [0x83f51c, 19], [0x83f524, 20], [0x83f52c, 21], [0x83f534, 22], [0x83f542, 23], [0x83f548, 24], [0x83f54f, 25], [0x83f582, 26], [0x83f589, 27], [0x83f596, 28], [0x83f59f, 29], [0x83f5a6, 30], [0x83f5aa, 31], [0x83f5b8, 32], [0x83f5d8, 33], [0x83f5e0, 34], [0x83f5f9, 35], [0x83f60c, 36], [0x83f62f, 37], [0x83f64e, 38], [0x83f65b, 39], [0x83f66c, 40], [0x83f6a6, 41], [0x83f6b1, 42], [0x83f6bd, 43], [0x83f6c5, 44], [0x83f6cd, 45], [0x83f6d5, 46], [0x83f6e1, 47], [0x83f6f4, 48], [0x83f6f7, 49], [0x83f70b, 50], [0x83f718, 51], [0x83f72b, 52], [0x83f73e, 53], [0x83f74b, 54], [0x83f75e, 55], [0x83f771, 56], [0x83f782, 57], [0x83f791, 58], [0x83f797, 59], [0x83f7a8, 60], [0x83f7b8, 61], [0x83f7c4, 62], [0x83f7e1, 63], [0x83f7ec, 64], [0x83f7f0, 65], [0x83f7f4, 66], [0x83f7fb, 67], [0x83f815, 68], [0x83f81c, 69], [0x83f821, 70], [0x83f852, 71], [0x83f859, 72], [0x83f85e, 73], [0x83f863, 74], [0x83f870, 75], [0x83f878, 76], [0x83f87c, 77], [0x83f899, 78], [0x83f89f, 79], [0x83f8ab, 80], [0x83f8b9, 81], [0x83f8cf, 82], [0x83f8d8, 83], [0x83f8e4, 84], [0x83f8ec, 85], [0x83f903, 86], [0x83f90c, 87], [0x83f911, 88], [0x83f918, 89], [0x83f922, 90], [0x83f92c, 91], [0x83f934, 92], [0x83f93c, 93], [0x83f959, 94], [0x83f96d, 95], [0x83f971, 96], [0x83f976, 97], [0x83f97f, 98], [0x83f984, 99], [0x83f98d, 100], [0x83f992, 101], [0x83f99b, 102], [0x83f9a0, 103], [0x83f9a9, 104], [0x83f9ae, 105], [0x83f9b6, 106], [0x83f9bc, 107], [0x83f9ce, 108], [0x83f9da, 109], [0x83f9f8, 110], [0x83fa18, 111], [0x83fa1a, 112], [0x83fa25, 113], [0x83fa55, 114], [0x83fa68, 115], [0x83fa72, 116], [0x83fa7c, 117], [0x83fa83, 118], [0x83fa8d, 119], [0x83fa9b, 120], [0x83faa7, 121], [0x83fabf, 122], [0x83fad8, 123], [0x83fb12, 124], [0x83fb1a, 125], [0x83fb1e, 126], [0x83fb28, 127], [0x83fb2f, 128], [0x83fb39, 129], [0x83fb44, 130], [0x83fb63, 131], [0x83fb6a, 132], [0x83fb79, 133], [0x83fb89, 134], [0x83fb93, 135], [0x83fb97, 136], [0x83fbb3, 137], [0x83fbb8, 138], [0x83fbbf, 139], [0x83fbca, 140], [0x83fbdd, 141], [0x83fbdf, 142], [0x83fbea, 143], [0x83fc00, 144], [0x83fc09, 145], [0x83fc2c, 146], [0x83fc2e, 147], [0x83fc3a, 148], [0x83fc56, 149], [0x83fc64, 150], [0x83fc79, 151], [0x83fc91, 152], [0x83fc93, 153], [0x83fc9c, 154], [0x83fcbb, 155], [0x83fcc7, 156], [0x83fcd2, 157], [0x83fd0d, 158], [0x83fd0f, 159], [0x83fd1c, 160], [0x83fd30, 161], [0x83fd3d, 162], [0x83fd44, 163], [0x83fd57, 164], [0x83fd6e, 165], [0x83fd78, 166], [0x83fd83, 167], [0x83fd8b, 168], [0x83fd93, 169], [0x83fdb4, 170], [0x83fdb8, 171], [0x83fdd0, 172], [0x83fde6, 173], [0x83fdf2, 174], [0x83fdf6, 175], [0x83fdfe, 176], [0x83fe07, 177], [0x83fe12, 178], [0x83fe2c, 179], [0x83fe39, 180], [0x83fe4e, 181], [0x83fe68, 182], [0x83fe7d, 183], [0x83fe95, 184], [0x83fe97, 185], [0x83feac, 186], [0x83fec2, 187], [0x83fed8, 188], [0x83fee7, 189], [0x83ff03, 190], [0x83ff11, 191], [0x83ff1c, 192], [0x83ff23, 193], [0x83ff2c, 194], [0x83ff32, 195], [0x83ff42, 196], [0x83ff49, 197], [0x83ff55, 198], [0x83ff5f, 199], [0x83ff66, 200], [0x83ff70, 201], [0x83ff82, 202], [0x83ff89, 203], [0x83ff90, 204], [0x83ff95, 205], [0x83ff9c, 206], [0x83ffa9, 207], [0x83ffb5, 208], [0x83ffb9, 209], [0x83ffc1, 210], [0x83ffd0, 211], [0x840009, 212], [0x84000e, 213], [0x840016, 214], [0x840025, 215], [0x84005e, 216], [0x840060, 217], [0x84006c, 218], [0x840075, 219], [0x84007c, 220], [0x840087, 221], [0x84008e, 222], [0x840097, 223], [0x84009d, 224], [0x8400a7, 225], [0x8400ae, 226], [0x8400c6, 227], [0x8400c8, 228], [0x8400da, 229], [0x8400e2, 230], [0x84010f, 231], [0x840112, 232], [0x84013e, 233], [0x840148, 234], [0x840159, 235], [0x840167, 236], [0x84017c, 237], [0x840194, 238], [0x840196, 239], [0x8401a2, 240], [0x8401aa, 241], [0x8401be, 242], [0x8401d7, 243], [0x8401ec, 244], [0x840208, 245], [0x84020a, 246], [0x840210, 247], [0x84021a, 248], [0x840234, 249], [0x840240, 250], [0x840242, 251], [0x840248, 252], [0x840252, 253], [0x840256, 254], [0x84025f, 255], [0x840267, 256], [0x840277, 257], [0x84027b, 258], [0x84029a, 259], [0x8402a4, 260], [0x8402a7, 261], [0x8402af, 262], [0x8402b3, 263], [0x8402bb, 264], [0x8402c3, 265], [0x8402c8, 266], [0x8402dd, 267], [0x8402ef, 268], [0x840307, 269], [0x840309, 270], [0x840315, 271], [0x84031d, 272], [0x840321, 273], [0x840327, 274], [0x840333, 275], [0x84034c, 276], [0x84036a, 277], [0x840376, 278], [0x840393, 279], [0x840395, 280], [0x84039f, 281], [0x8403ab, 282], [0x8403b3, 283], [0x8403bd, 284], [0x8403f0, 285], [0x8403f8, 286], [0x8403fa, 287], [0x84042a, 288], [0x840432, 289], [0x840441, 290], [0x840449, 291], [0x840452, 292], [0x840467, 293], [0x84047f, 294], [0x840481, 295], [0x8404a9, 296], [0x8404ad, 297], [0x8404b9, 298], [0x8404c1, 299], [0x8404cd, 300], [0x84050e, 301], [0x84051a, 302], [0x840529, 303], [0x840533, 304], [0x840542, 305], [0x84054a, 306], [0x84056b, 307], [0x840575, 308], [0x840586, 309], [0x8405af, 310], [0x8405bf, 311], [0x8405c9, 312], [0x8405ea, 313], [0x8405f2, 314], [0x84060e, 315], [0x840642, 316], [0x84064a, 317], [0x84066f, 318], [0x840687, 319], [0x840696, 320], [0x8406a2, 321], [0x8406cf, 322], [0x8406ff, 323], [0x84071c, 324], [0x840723, 325], [0x840738, 326], [0x840742, 327], [0x84074c, 328], [0x84078a, 329], [0x8407a2, 330], [0x8407b7, 331], [0x8407c6, 332], [0x8407d2, 333], [0x8407f3, 334], [0x8407f5, 335], [0x8407fb, 336], [0x840803, 337], [0x84080a, 338], [0x84081d, 339], [0x84081f, 340], [0x840825, 341], [0x84082d, 342], [0x840834, 343], [0x84083e, 344], [0x840845, 345], [0x84084c, 346], [0x840850, 347], [0x84085e, 348], [0x84086c, 349], [0x840873, 350], [0x84087c, 351], [0x8408c6, 352], [0x8408ce, 353], [0x8408ea, 354], [0x8408fd, 355], [0x840905, 356], [0x84093f, 357], [0x84094e, 358], [0x840972, 359], [0x84097e, 360], [0x84099b, 361], [0x8409b4, 362], [0x8409d2, 363], [0x8409dd, 364], [0x8409f2, 365], [0x840a0a, 366], [0x840a0c, 367], [0x840a35, 368], [0x840a4a, 369], [0x840a62, 370], [0x840a64, 371], [0x840a74, 372], [0x840a81, 373], [0x840a99, 374], [0x840aa1, 375], [0x840ab3, 376], [0x840ac2, 377], [0x840ae2, 378], [0x840aee, 379], [0x840b1e, 380], [0x840b3b, 381], [0x840b46, 382], [0x840b5f, 383], [0x840b74, 384], [0x840b7f, 385], [0x840b97, 386], [0x840b99, 387], [0x840bc1, 388], [0x840bc5, 389], [0x840bda, 390], [0x840bec, 391], [0x840c04, 392], [0x840c06, 393], [0x840c0e, 394], [0x840c16, 395], [0x840c1a, 396], [0x840c1c, 397], [0x840c67, 398], [0x840c79, 399], [0x840c84, 400], [0x840c8e, 401], [0x840c94, 402], [0x840c9c, 403], [0x840cd2, 404], [0x840cdb, 405], [0x840ce8, 406], [0x840cf6, 407], [0x840d04, 408], [0x840d0b, 409], [0x840d18, 410], [0x840d34, 411], [0x840d62, 412], [0x840d69, 413]]);
const CH = new Uint8Array([0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4]);
const PCH = new Uint8Array([0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4]);

function f_83f3a0_0(R: X86, pc: number): number {
  const m = R.m;
  let eax = R.eax, ebx = R.ebx, ecx = R.ecx, edx = R.edx, esi = R.esi, edi = R.edi, ebp = R.ebp, esp = R.esp;
  let fk = R.lk, fa = R.la, fb = R.lb, fr = R.lr;
  out: for (;;) {
    switch (pc) {
      case 0: // 83f3a0
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83f3a0, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebp); // 83f3a0: push ebp
        ebp = esp; // 83f3a1: mov ebp, esp
        esp = (esp & -8) | 0; // 83f3a3: and esp, 0xfffffff8
        esp = (esp - 4) | 0; m.w32(esp >>> 0, -1); // 83f3a6: push -1
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x9624a3); // 83f3a8: push 0x9624a3
        eax = 0; // 83f3ad: mov eax, dword ptr fs:[0]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 83f3b3: push eax
        /* fs */ // 83f3b4: mov dword ptr fs:[0], esp
        esp = ((esp - 0xfc) | 0) | 0; // 83f3bb: sub esp, 0xfc
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebx); // 83f3c1: push ebx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 83f3c2: push esi
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edi); // 83f3c3: push edi
        m.w32((esp + 0x10 /*loc108*/) >>> 0, ecx); // 83f3c4: mov dword ptr [esp + 0x10], ecx
        edi = 0; // 83f3c8: xor edi, edi
        ecx = (((esp + 0xb8) | 0)) | 0; // 83f3ca: lea ecx, [esp + 0xb8]
        m.w32((esp + 0x84 /*loc94*/) >>> 0, edi); // 83f3d1: mov dword ptr [esp + 0x84], edi
        m.w32((esp + 0x48 /*locd0*/) >>> 0, edi); // 83f3d8: mov dword ptr [esp + 0x48], edi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x85e410, CV0); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 83f3dc: call 0x85e410
        ebx = m.s32((ebp + 0xc /*arg1*/) >>> 0); // 83f3e1: mov ebx, dword ptr [ebp + 0xc]
        m.w32((esp + 0x110 /*loc8*/) >>> 0, edi); // 83f3e4: mov dword ptr [esp + 0x110], edi
        m.w32((esp + 0x80 /*loc98*/) >>> 0, 0x1); // 83f3eb: mov dword ptr [esp + 0x80], 1
        m.w32((esp + 0x28 /*locf0*/) >>> 0, 0x64); // 83f3f6: mov dword ptr [esp + 0x28], 0x64
        eax = m.s32((ebx + 0x53) >>> 0); // 83f3fe: mov eax, dword ptr [ebx + 0x53]
        fa = eax; fb = edi; fk = 2; // 83f401: cmp eax, edi
        if (fa === fb) { pc = 413; break out; } // 83f403: je 0x840d69
        { pc = 1; continue; }
      case 1: // 83f409
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83f409, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 83f409: push eax
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x669340, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 83f40a: call 0x669340
        ecx = m.s32((ebp + 0x8 /*arg0*/) >>> 0); // 83f40f: mov ecx, dword ptr [ebp + 8]
        esp = ((esp + 0x4) | 0) | 0; // 83f412: add esp, 4
        fa = m.u8((ecx) >>> 0); fb = 0xb; fk = 0; // 83f415: cmp byte ptr [ecx], 0xb
        if (fa !== fb) { pc = 13; continue; } // 83f418: jne 0x83f4d8
        { pc = 2; continue; }
      case 2: // 83f41e
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83f41e, R); }
        fr = ((eax & 0xff) & (eax & 0xff)) & 0xff; fk = 8; // 83f41e: test al, al
        if (((fr) & 0x80) !== 0) { pc = 14; continue; } // 83f420: jl 0x83f4df
        { pc = 3; continue; }
      case 3: // 83f426
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83f426, R); }
        fa = (eax & 0xff); fb = 0x23; fk = 0; // 83f426: cmp al, 0x23
        if (((fa) << 24 >> 24) >= ((fb) << 24 >> 24)) { pc = 14; continue; } // 83f428: jge 0x83f4df
        { pc = 4; continue; }
      case 4: // 83f42e
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83f42e, R); }
        eax = ((((eax & 0xff)) << 24 >> 24)) | 0; // 83f42e: movsx eax, al
        edx = (((esp + 0x5c) | 0)) | 0; // 83f431: lea edx, [esp + 0x5c]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x1c); // 83f435: push 0x1c
        esi = (((eax + eax * 8) | 0)) | 0; // 83f437: lea esi, [eax + eax*8]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 83f43a: push edx
        esi = (esi << 3) | 0; // 83f43b: shl esi, 3
        ecx = (((esi + 0xb63d8a) | 0)) | 0; // 83f43e: lea ecx, [esi + 0xb63d8a]
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x54c8e0, CV2); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 83f444: call 0x54c8e0
        ecx = m.s32((eax) >>> 0); // 83f449: mov ecx, dword ptr [eax]
        eax = m.s32((eax + 0x4) >>> 0); // 83f44b: mov eax, dword ptr [eax + 4]
        edx = (edx & -65536) | (((m.u16(0xae2c92)) & 0xffff) << 0); // 83f44e: mov dx, word ptr [0xae2c92]
        m.w32((esp + 0x4c /*loccc*/) >>> 0, ecx); // 83f455: mov dword ptr [esp + 0x4c], ecx
        m.w32((esp + 0x50 /*locc8*/) >>> 0, eax); // 83f459: mov dword ptr [esp + 0x50], eax
        eax = (eax & -65536) | (((m.u16((esp + 0x4e /*locca*/) >>> 0)) & 0xffff) << 0); // 83f45d: mov ax, word ptr [esp + 0x4e]
        fa = (eax & 0xffff); fb = (edx & 0xffff); fk = 1; // 83f462: cmp ax, dx
        m.w8((esp + 0x110 /*loc8*/) >>> 0, 0x1); // 83f465: mov byte ptr [esp + 0x110], 1
        if (fa < fb) { pc = 7; continue; } // 83f46d: jb 0x83f481
        { pc = 5; continue; }
      case 5: // 83f46f
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83f46f, R); }
        if (CC(7, fk, fa, fb, fr)) { pc = 11; continue; } // 83f46f: ja 0x83f4ca
        { pc = 6; continue; }
      case 6: // 83f471
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83f471, R); }
        eax = 0; // 83f471: xor eax, eax
        fa = (ecx & 0xffff); fb = m.u16(0xae2c90 /*TODAY*/); fk = 1; // 83f473: cmp cx, word ptr [0xae2c90]
        eax = (eax & -256) | ((((((fa) << 16 >> 16) < ((fb) << 16 >> 16)) ? 1 : 0) & 0xff) << 0); // 83f47a: setl al
        fa = eax; fb = edi; fk = 2; // 83f47d: cmp eax, edi
        if (fa === fb) { pc = 11; continue; } // 83f47f: je 0x83f4ca
        { pc = 7; continue; }
      case 7: // 83f481
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83f481, R); }
        ecx = (((esp + 0x98) | 0)) | 0; // 83f481: lea ecx, [esp + 0x98]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x1c); // 83f488: push 0x1c
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 83f48a: push ecx
        ecx = (((esi + 0xb63d99) | 0)) | 0; // 83f48b: lea ecx, [esi + 0xb63d99]
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x54c8e0, CV2); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 83f491: call 0x54c8e0
        ecx = m.s32((eax) >>> 0); // 83f496: mov ecx, dword ptr [eax]
        edx = m.s32((eax + 0x4) >>> 0); // 83f498: mov edx, dword ptr [eax + 4]
        m.w32((esp + 0x4c /*loccc*/) >>> 0, ecx); // 83f49b: mov dword ptr [esp + 0x4c], ecx
        eax = (eax & -65536) | (((m.u16((esp + 0x4e /*locca*/) >>> 0)) & 0xffff) << 0); // 83f49f: mov ax, word ptr [esp + 0x4e]
        m.w32((esp + 0x50 /*locc8*/) >>> 0, edx); // 83f4a4: mov dword ptr [esp + 0x50], edx
        edx = (edx & -65536) | (((m.u16(0xae2c92)) & 0xffff) << 0); // 83f4a8: mov dx, word ptr [0xae2c92]
        fa = (eax & 0xffff); fb = (edx & 0xffff); fk = 1; // 83f4af: cmp ax, dx
        if (fa > fb) { pc = 10; continue; } // 83f4b2: ja 0x83f4c6
        { pc = 8; continue; }
      case 8: // 83f4b4
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83f4b4, R); }
        if (CC(2, fk, fa, fb, fr)) { pc = 11; continue; } // 83f4b4: jb 0x83f4ca
        { pc = 9; continue; }
      case 9: // 83f4b6
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83f4b6, R); }
        eax = 0; // 83f4b6: xor eax, eax
        fa = (ecx & 0xffff); fb = m.u16(0xae2c90 /*TODAY*/); fk = 1; // 83f4b8: cmp cx, word ptr [0xae2c90]
        eax = (eax & -256) | ((((((fa) << 16 >> 16) > ((fb) << 16 >> 16)) ? 1 : 0) & 0xff) << 0); // 83f4bf: setg al
        fa = eax; fb = edi; fk = 2; // 83f4c2: cmp eax, edi
        if (fa === fb) { pc = 11; continue; } // 83f4c4: je 0x83f4ca
        { pc = 10; continue; }
      case 10: // 83f4c6
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83f4c6, R); }
        eax = (eax & -256) | (((0) & 0xff) << 0); // 83f4c6: xor al, al
        { pc = 12; continue; } // 83f4c8: jmp 0x83f4cc
      case 11: // 83f4ca
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83f4ca, R); }
        eax = (eax & -256) | (((0x1) & 0xff) << 0); // 83f4ca: mov al, 1
        { pc = 12; continue; }
      case 12: // 83f4cc
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83f4cc, R); }
        fr = ((eax & 0xff) & (eax & 0xff)) & 0xff; fk = 8; // 83f4cc: test al, al
        m.w8((esp + 0x110 /*loc8*/) >>> 0, 0x0); // 83f4ce: mov byte ptr [esp + 0x110], 0
        if (fr === 0) { pc = 14; continue; } // 83f4d6: je 0x83f4df
        { pc = 13; continue; }
      case 13: // 83f4d8
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83f4d8, R); }
        m.w32((esp + 0x80 /*loc98*/) >>> 0, edi); // 83f4d8: mov dword ptr [esp + 0x80], edi
        { pc = 14; continue; }
      case 14: // 83f4df
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83f4df, R); }
        ecx = (ecx & -65536) | (((m.u16((ebx + 0x80) >>> 0)) & 0xffff) << 0); // 83f4df: mov cx, word ptr [ebx + 0x80]
        fa = (ecx & 0xffff); fb = 0xdac; fk = 1; // 83f4e6: cmp cx, 0xdac
        if (((fa) << 16 >> 16) >= ((fb) << 16 >> 16)) { pc = 16; continue; } // 83f4eb: jge 0x83f4fd
        { pc = 15; continue; }
      case 15: // 83f4ed
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83f4ed, R); }
        eax = 0x1789; // 83f4ed: mov eax, 0x1789
        eax = ((eax - ecx) | 0) | 0; // 83f4f2: sub eax, ecx
        eax = (eax << 2) | 0; // 83f4f4: shl eax, 2
        m.w32((esp + 0x28 /*locf0*/) >>> 0, eax); // 83f4f7: mov dword ptr [esp + 0x28], eax
        { pc = 22; continue; } // 83f4fb: jmp 0x83f534
      case 16: // 83f4fd
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83f4fd, R); }
        eax = m.s32((ebx + 0x53) >>> 0); // 83f4fd: mov eax, dword ptr [ebx + 0x53]
        ecx = m.s32(0x9cf244); // 83f500: mov ecx, dword ptr [0x9cf244]
        eax = m.s32((eax) >>> 0); // 83f506: mov eax, dword ptr [eax]
        fa = eax; fb = ecx; fk = 2; // 83f508: cmp eax, ecx
        if (fa === fb) { pc = 21; continue; } // 83f50a: je 0x83f52c
        { pc = 17; continue; }
      case 17: // 83f50c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83f50c, R); }
        fa = eax; fb = m.s32(0x9cf338); fk = 2; // 83f50c: cmp eax, dword ptr [0x9cf338]
        if (fa === fb) { pc = 21; continue; } // 83f512: je 0x83f52c
        { pc = 18; continue; }
      case 18: // 83f514
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83f514, R); }
        fa = eax; fb = m.s32(0x9cf4a8); fk = 2; // 83f514: cmp eax, dword ptr [0x9cf4a8]
        if (fa === fb) { pc = 21; continue; } // 83f51a: je 0x83f52c
        { pc = 19; continue; }
      case 19: // 83f51c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83f51c, R); }
        fa = eax; fb = m.s32(0x9cf2c0); fk = 2; // 83f51c: cmp eax, dword ptr [0x9cf2c0]
        if (fa === fb) { pc = 21; continue; } // 83f522: je 0x83f52c
        { pc = 20; continue; }
      case 20: // 83f524
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83f524, R); }
        fa = eax; fb = m.s32(0x9cf408); fk = 2; // 83f524: cmp eax, dword ptr [0x9cf408]
        if (fa !== fb) { pc = 22; continue; } // 83f52a: jne 0x83f534
        { pc = 21; continue; }
      case 21: // 83f52c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83f52c, R); }
        m.w32((esp + 0x28 /*locf0*/) >>> 0, 0x32); // 83f52c: mov dword ptr [esp + 0x28], 0x32
        { pc = 22; continue; }
      case 22: // 83f534
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83f534, R); }
        edi = (((ebx + 0x1b3) | 0)) | 0; // 83f534: lea edi, [ebx + 0x1b3]
        m.w32((esp + 0x40 /*locd8*/) >>> 0, 0x7); // 83f53a: mov dword ptr [esp + 0x40], 7
        { pc = 23; continue; }
      case 23: // 83f542
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83f542, R); }
        eax = m.s32((edi) >>> 0); // 83f542: mov eax, dword ptr [edi]
        fr = (eax & eax) | 0; fk = 10; // 83f544: test eax, eax
        if (fr === 0) { pc = 26; continue; } // 83f546: je 0x83f582
        { pc = 24; continue; }
      case 24: // 83f548
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83f548, R); }
        eax = m.s32((eax + 0x69) >>> 0); // 83f548: mov eax, dword ptr [eax + 0x69]
        fr = (eax & eax) | 0; fk = 10; // 83f54b: test eax, eax
        if (fr === 0) { pc = 31; continue; } // 83f54d: je 0x83f5aa
        { pc = 25; continue; }
      case 25: // 83f54f
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83f54f, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x6); // 83f54f: push 6
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 83f551: push eax
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x544410, CV3); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 83f552: call 0x544410
        ecx = m.s32((edi) >>> 0); // 83f557: mov ecx, dword ptr [edi]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x5); // 83f559: push 5
        esi = (esi & -65536) | (((((((eax & 0xff)) << 24 >> 24)) & 0xffff) & 0xffff) << 0); // 83f55b: movsx si, al
        edx = m.s32((ecx + 0x69) >>> 0); // 83f55f: mov edx, dword ptr [ecx + 0x69]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 83f562: push edx
        esi = (esi << 1) | 0; // 83f563: shl esi, 1
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x544410, CV3); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 83f565: call 0x544410
        eax = (eax & -65536) | (((((((eax & 0xff)) << 24 >> 24)) & 0xffff) & 0xffff) << 0); // 83f56a: movsx ax, al
        ecx = 0x1e; // 83f56e: mov ecx, 0x1e
        esp = ((esp + 0x10) | 0) | 0; // 83f573: add esp, 0x10
        ecx = ((ecx - esi) | 0) | 0; // 83f576: sub ecx, esi
        ecx = ((ecx - eax) | 0) | 0; // 83f578: sub ecx, eax
        eax = m.s32((esp + 0x28 /*locf0*/) >>> 0); // 83f57a: mov eax, dword ptr [esp + 0x28]
        eax = ((eax + ecx) | 0) | 0; // 83f57e: add eax, ecx
        { pc = 30; continue; } // 83f580: jmp 0x83f5a6
      case 26: // 83f582
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83f582, R); }
        eax = m.s32((ebx + 0x57) >>> 0); // 83f582: mov eax, dword ptr [ebx + 0x57]
        fr = (eax & eax) | 0; fk = 10; // 83f585: test eax, eax
        if (fr === 0) { pc = 29; continue; } // 83f587: je 0x83f59f
        { pc = 27; continue; }
      case 27: // 83f589
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83f589, R); }
        edx = m.s32((eax) >>> 0); // 83f589: mov edx, dword ptr [eax]
        eax = m.s32(0xadadfc); // 83f58b: mov eax, dword ptr [0xadadfc]
        fa = m.s32((eax + edx * 4) >>> 0); fb = 0x0; fk = 2; // 83f590: cmp dword ptr [eax + edx*4], 0
        if (fa === fb) { pc = 29; continue; } // 83f594: je 0x83f59f
        { pc = 28; continue; }
      case 28: // 83f596
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83f596, R); }
        eax = m.s32((esp + 0x28 /*locf0*/) >>> 0); // 83f596: mov eax, dword ptr [esp + 0x28]
        eax = ((eax + 0xa) | 0) | 0; // 83f59a: add eax, 0xa
        { pc = 30; continue; } // 83f59d: jmp 0x83f5a6
      case 29: // 83f59f
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83f59f, R); }
        eax = m.s32((esp + 0x28 /*locf0*/) >>> 0); // 83f59f: mov eax, dword ptr [esp + 0x28]
        eax = ((eax + 0x5) | 0) | 0; // 83f5a3: add eax, 5
        { pc = 30; continue; }
      case 30: // 83f5a6
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83f5a6, R); }
        m.w32((esp + 0x28 /*locf0*/) >>> 0, eax); // 83f5a6: mov dword ptr [esp + 0x28], eax
        { pc = 31; continue; }
      case 31: // 83f5aa
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83f5aa, R); }
        eax = m.s32((esp + 0x40 /*locd8*/) >>> 0); // 83f5aa: mov eax, dword ptr [esp + 0x40]
        fa = edi; fb = 0x4; fr = (fa + fb) | 0; fk = 6; edi = (fr) | 0; // 83f5ae: add edi, 4
        fb = (CC(2, fk, fa, fb, fr)) ? 1 : 0; fr = (eax - 1) | 0; fk = 18; eax = (fr) | 0; // 83f5b1: dec eax
        m.w32((esp + 0x40 /*locd8*/) >>> 0, eax); // 83f5b2: mov dword ptr [esp + 0x40], eax
        if (fr !== 0) { pc = 23; continue; } // 83f5b6: jne 0x83f542
        { pc = 32; continue; }
      case 32: // 83f5b8
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83f5b8, R); }
        ecx = (((m.u16((esp + 0x28 /*locf0*/) >>> 0)) << 16 >> 16)) | 0; // 83f5b8: movsx ecx, word ptr [esp + 0x28]
        eax = 0x66666667; // 83f5bd: mov eax, 0x66666667
        { const p = BigInt(eax) * BigInt(ecx); eax = Number(BigInt.asIntN(32, p)); edx = Number(BigInt.asIntN(32, p >> 32n));  } // 83f5c2: imul ecx
        edx = (edx >> 2) | 0; // 83f5c4: sar edx, 2
        ecx = edx; // 83f5c7: mov ecx, edx
        ecx = ((ecx >>> 31) | 0) | 0; // 83f5c9: shr ecx, 0x1f
        edx = ((edx + ecx) | 0) | 0; // 83f5cc: add edx, ecx
        fa = (edx & 0xffff); fb = 0x2; fk = 1; // 83f5ce: cmp dx, 2
        m.w32((esp + 0x28 /*locf0*/) >>> 0, edx); // 83f5d2: mov dword ptr [esp + 0x28], edx
        if (((fa) << 16 >> 16) >= ((fb) << 16 >> 16)) { pc = 34; continue; } // 83f5d6: jge 0x83f5e0
        { pc = 33; continue; }
      case 33: // 83f5d8
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83f5d8, R); }
        m.w32((esp + 0x28 /*locf0*/) >>> 0, 0x2); // 83f5d8: mov dword ptr [esp + 0x28], 2
        { pc = 34; continue; }
      case 34: // 83f5e0
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83f5e0, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 83f5e0: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 83f5e2: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x1); // 83f5e4: push 1
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 83f5e6: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebx); // 83f5e8: push ebx
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x600a50, CV4); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 83f5e9: call 0x600a50
        esp = ((esp + 0x14) | 0) | 0; // 83f5ee: add esp, 0x14
        fr = (eax & eax) | 0; fk = 10; // 83f5f1: test eax, eax
        if (fr !== 0) { pc = 413; break out; } // 83f5f3: jne 0x840d69
        { pc = 35; continue; }
      case 35: // 83f5f9
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83f5f9, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 83f5f9: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 83f5fa: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x1); // 83f5fb: push 1
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x1); // 83f5fd: push 1
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebx); // 83f5ff: push ebx
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x600a50, CV4); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 83f600: call 0x600a50
        esp = ((esp + 0x14) | 0) | 0; // 83f605: add esp, 0x14
        fr = (eax & eax) | 0; fk = 10; // 83f608: test eax, eax
        if (fr === 0) { pc = 38; continue; } // 83f60a: je 0x83f64e
        { pc = 36; continue; }
      case 36: // 83f60c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83f60c, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebx); // 83f60c: push ebx
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x600e90, CV5); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 83f60d: call 0x600e90
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebx); // 83f612: push ebx
        m.w32((esp + 0x50 /*locd0*/) >>> 0, eax); // 83f613: mov dword ptr [esp + 0x50], eax
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x53ca90, CV3); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 83f617: call 0x53ca90
        ecx = m.s32(0xb63c98); // 83f61c: mov ecx, dword ptr [0xb63c98]
        esp = ((esp + 0x8) | 0) | 0; // 83f622: add esp, 8
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 83f625: push eax
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x5fd210, CV6); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 83f626: call 0x5fd210
        fr = (eax & eax) | 0; fk = 10; // 83f62b: test eax, eax
        if (fr === 0) { pc = 38; continue; } // 83f62d: je 0x83f64e
        { pc = 37; continue; }
      case 37: // 83f62f
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83f62f, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebx); // 83f62f: push ebx
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x53ca90, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 83f630: call 0x53ca90
        ecx = m.s32(0xb63c98); // 83f635: mov ecx, dword ptr [0xb63c98]
        esp = ((esp + 0x4) | 0) | 0; // 83f63b: add esp, 4
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 83f63e: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x4); // 83f63f: push 4
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x5fea50, CV7); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 83f641: call 0x5fea50
        fa = (eax & 0xff); fb = 0x1; fk = 0; // 83f646: cmp al, 1
        if (fa === fb) { pc = 413; break out; } // 83f648: je 0x840d69
        { pc = 38; continue; }
      case 38: // 83f64e
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83f64e, R); }
        esi = m.s32((ebp + 0x8 /*arg0*/) >>> 0); // 83f64e: mov esi, dword ptr [ebp + 8]
        fa = m.s32((esi + 0x17) >>> 0); fb = -1; fk = 2; // 83f651: cmp dword ptr [esi + 0x17], -1
        if (fa !== fb) { pc = 413; break out; } // 83f655: jne 0x840d69
        { pc = 39; continue; }
      case 39: // 83f65b
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83f65b, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebx); // 83f65b: push ebx
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x53b900, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 83f65c: call 0x53b900
        esp = ((esp + 0x4) | 0) | 0; // 83f661: add esp, 4
        fr = (eax & eax) | 0; fk = 10; // 83f664: test eax, eax
        if (fr !== 0) { pc = 413; break out; } // 83f666: jne 0x840d69
        { pc = 40; continue; }
      case 40: // 83f66c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83f66c, R); }
        ecx = (ecx & -65536) | (((m.u16((esi + 0x1) >>> 0)) & 0xffff) << 0); // 83f66c: mov cx, word ptr [esi + 1]
        m.w32((esp + 0x88 /*loc90*/) >>> 0, eax); // 83f670: mov dword ptr [esp + 0x88], eax
        eax = (eax & -256) | (((m.u8((esi + 0x24) >>> 0)) & 0xff) << 0); // 83f677: mov al, byte ptr [esi + 0x24]
        edx = m.s32((esi + 0x3) >>> 0); // 83f67a: mov edx, dword ptr [esi + 3]
        eax = (eax & -256) | ((((eax & 0xff) >>> 1) & 0xff) << 0); // 83f67d: shr al, 1
        eax = (eax & -256) | (((((eax & 0xff) & 0xf) & 0xff) & 0xff) << 0); // 83f67f: and al, 0xf
        m.w32((esp + 0x68 /*locb0*/) >>> 0, edx); // 83f681: mov dword ptr [esp + 0x68], edx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 83f685: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 83f686: push ecx
        ecx = m.s32((esp + 0x18 /*loc108*/) >>> 0); // 83f687: mov ecx, dword ptr [esp + 0x18]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebx); // 83f68b: push ebx
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x84b230, CV8); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 83f68c: call 0x84b230
        ecx = m.s32(0xae2a38); // 83f691: mov ecx, dword ptr [0xae2a38]
        m.w32((esp + 0x94 /*loc84*/) >>> 0, eax); // 83f697: mov dword ptr [esp + 0x94], eax
        fr = (ecx & ecx) | 0; fk = 10; // 83f69e: test ecx, ecx
        if (fr === 0) { pc = 57; continue; } // 83f6a0: je 0x83f782
        { pc = 41; continue; }
      case 41: // 83f6a6
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83f6a6, R); }
        eax = m.s32((ebx + 0x53) >>> 0); // 83f6a6: mov eax, dword ptr [ebx + 0x53]
        fr = (eax & eax) | 0; fk = 10; // 83f6a9: test eax, eax
        if (fr === 0) { pc = 56; continue; } // 83f6ab: je 0x83f771
        { pc = 42; continue; }
      case 42: // 83f6b1
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83f6b1, R); }
        eax = m.s32((eax) >>> 0); // 83f6b1: mov eax, dword ptr [eax]
        edx = m.s32(0x9cf360); // 83f6b3: mov edx, dword ptr [0x9cf360]
        fa = eax; fb = edx; fk = 2; // 83f6b9: cmp eax, edx
        if (fa === fb) { pc = 47; continue; } // 83f6bb: je 0x83f6e1
        { pc = 43; continue; }
      case 43: // 83f6bd
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83f6bd, R); }
        fa = eax; fb = m.s32(0x9cf2e4); fk = 2; // 83f6bd: cmp eax, dword ptr [0x9cf2e4]
        if (fa === fb) { pc = 47; continue; } // 83f6c3: je 0x83f6e1
        { pc = 44; continue; }
      case 44: // 83f6c5
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83f6c5, R); }
        fa = eax; fb = m.s32(0x9cf314); fk = 2; // 83f6c5: cmp eax, dword ptr [0x9cf314]
        if (fa === fb) { pc = 47; continue; } // 83f6cb: je 0x83f6e1
        { pc = 45; continue; }
      case 45: // 83f6cd
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83f6cd, R); }
        fa = eax; fb = m.s32(0x9cf300); fk = 2; // 83f6cd: cmp eax, dword ptr [0x9cf300]
        if (fa === fb) { pc = 47; continue; } // 83f6d3: je 0x83f6e1
        { pc = 46; continue; }
      case 46: // 83f6d5
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83f6d5, R); }
        fa = eax; fb = m.s32(0x9cf488); fk = 2; // 83f6d5: cmp eax, dword ptr [0x9cf488]
        if (fa !== fb) { pc = 56; continue; } // 83f6db: jne 0x83f771
        { pc = 47; continue; }
      case 47: // 83f6e1
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83f6e1, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebx); // 83f6e1: push ebx
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x5a0590, CV9); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 83f6e2: call 0x5a0590
        ecx = eax; // 83f6e7: mov ecx, eax
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x5986b0, CV0); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 83f6e9: call 0x5986b0
        eax = ((((eax & 0xff)) << 24 >> 24)) | 0; // 83f6ee: movsx eax, al
        fb = (CC(2, fk, fa, fb, fr)) ? 1 : 0; fr = (eax - 1) | 0; fk = 18; eax = (fr) | 0; // 83f6f1: dec eax
        if (fr === 0) { pc = 53; continue; } // 83f6f2: je 0x83f73e
        { pc = 48; continue; }
      case 48: // 83f6f4
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83f6f4, R); }
        fb = (CC(2, fk, fa, fb, fr)) ? 1 : 0; fr = (eax - 1) | 0; fk = 18; eax = (fr) | 0; // 83f6f4: dec eax
        if (fr === 0) { pc = 50; continue; } // 83f6f5: je 0x83f70b
        { pc = 49; continue; }
      case 49: // 83f6f7
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83f6f7, R); }
        edx = (((m.u16((ebx + 0x80) >>> 0)) << 16 >> 16)) | 0; // 83f6f7: movsx edx, word ptr [ebx + 0x80]
        m.w32((esp + 0x20 /*locf8*/) >>> 0, edx); // 83f6fe: mov dword ptr [esp + 0x20], edx
        R.fpush(R.m.s32(((esp + 0x20) | 0) >>> 0)); // 83f702: fild dword ptr [esp + 0x20]
        { pc = 58; continue; } // 83f706: jmp 0x83f791
      case 50: // 83f70b
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83f70b, R); }
        eax = (eax & -65536) | (((m.u16((ebx + 0x80) >>> 0)) & 0xffff) << 0); // 83f70b: mov ax, word ptr [ebx + 0x80]
        fa = (eax & 0xffff); fb = 0x128e; fk = 1; // 83f712: cmp ax, 0x128e
        if (((fa) << 16 >> 16) <= ((fb) << 16 >> 16)) { pc = 52; continue; } // 83f716: jle 0x83f72b
        { pc = 51; continue; }
      case 51: // 83f718
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83f718, R); }
        eax = ((((eax & 0xffff)) << 16 >> 16)) | 0; // 83f718: movsx eax, ax
        m.w32((esp + 0x20 /*locf8*/) >>> 0, eax); // 83f71b: mov dword ptr [esp + 0x20], eax
        R.fpush(R.m.s32(((esp + 0x20) | 0) >>> 0)); // 83f71f: fild dword ptr [esp + 0x20]
        R.st[0] = R.st[0] * 0.0009523809523809524; // 83f723: fmul qword ptr [0x96f8b8]
        { pc = 59; continue; } // 83f729: jmp 0x83f797
      case 52: // 83f72b
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83f72b, R); }
        ecx = ((((eax & 0xffff)) << 16 >> 16)) | 0; // 83f72b: movsx ecx, ax
        m.w32((esp + 0x20 /*locf8*/) >>> 0, ecx); // 83f72e: mov dword ptr [esp + 0x20], ecx
        R.fpush(R.m.s32(((esp + 0x20) | 0) >>> 0)); // 83f732: fild dword ptr [esp + 0x20]
        R.st[0] = R.st[0] * 0.0008888888888888889; // 83f736: fmul qword ptr [0x96f8b0]
        { pc = 59; continue; } // 83f73c: jmp 0x83f797
      case 53: // 83f73e
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83f73e, R); }
        eax = (eax & -65536) | (((m.u16((ebx + 0x80) >>> 0)) & 0xffff) << 0); // 83f73e: mov ax, word ptr [ebx + 0x80]
        fa = (eax & 0xffff); fb = 0x186a; fk = 1; // 83f745: cmp ax, 0x186a
        if (((fa) << 16 >> 16) <= ((fb) << 16 >> 16)) { pc = 55; continue; } // 83f749: jle 0x83f75e
        { pc = 54; continue; }
      case 54: // 83f74b
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83f74b, R); }
        edx = ((((eax & 0xffff)) << 16 >> 16)) | 0; // 83f74b: movsx edx, ax
        m.w32((esp + 0x20 /*locf8*/) >>> 0, edx); // 83f74e: mov dword ptr [esp + 0x20], edx
        R.fpush(R.m.s32(((esp + 0x20) | 0) >>> 0)); // 83f752: fild dword ptr [esp + 0x20]
        R.st[0] = R.st[0] * 0.0008888888888888889; // 83f756: fmul qword ptr [0x96f8b0]
        { pc = 59; continue; } // 83f75c: jmp 0x83f797
      case 55: // 83f75e
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83f75e, R); }
        eax = ((((eax & 0xffff)) << 16 >> 16)) | 0; // 83f75e: movsx eax, ax
        m.w32((esp + 0x20 /*locf8*/) >>> 0, eax); // 83f761: mov dword ptr [esp + 0x20], eax
        R.fpush(R.m.s32(((esp + 0x20) | 0) >>> 0)); // 83f765: fild dword ptr [esp + 0x20]
        R.st[0] = R.st[0] * 0.000851063829787234; // 83f769: fmul qword ptr [0x96f8a8]
        { pc = 59; continue; } // 83f76f: jmp 0x83f797
      case 56: // 83f771
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83f771, R); }
        ecx = (((m.u16((ebx + 0x80) >>> 0)) << 16 >> 16)) | 0; // 83f771: movsx ecx, word ptr [ebx + 0x80]
        m.w32((esp + 0x20 /*locf8*/) >>> 0, ecx); // 83f778: mov dword ptr [esp + 0x20], ecx
        R.fpush(R.m.s32(((esp + 0x20) | 0) >>> 0)); // 83f77c: fild dword ptr [esp + 0x20]
        { pc = 58; continue; } // 83f780: jmp 0x83f791
      case 57: // 83f782
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83f782, R); }
        edx = (((m.u16((ebx + 0x80) >>> 0)) << 16 >> 16)) | 0; // 83f782: movsx edx, word ptr [ebx + 0x80]
        m.w32((esp + 0x20 /*locf8*/) >>> 0, edx); // 83f789: mov dword ptr [esp + 0x20], edx
        R.fpush(R.m.s32(((esp + 0x20) | 0) >>> 0)); // 83f78d: fild dword ptr [esp + 0x20]
        { pc = 58; continue; }
      case 58: // 83f791
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83f791, R); }
        R.st[0] = R.st[0] * 0.0008; // 83f791: fmul qword ptr [0x96a618]
        { pc = 59; continue; }
      case 59: // 83f797
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83f797, R); }
        R.m.wf64(((esp + 0x6c) | 0) >>> 0, R.st[0]); // 83f797: fst qword ptr [esp + 0x6c]
        R.fcom(R.st[0], 1.0); R.fpop(); // 83f79b: fcomp qword ptr [0x967890]
        eax = (eax & -65536) | R.sw(); // 83f7a1: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x41) & 0xff; fk = 8; // 83f7a3: test ah, 0x41
        if (fr === 0) { pc = 61; continue; } // 83f7a6: je 0x83f7b8
        { pc = 60; continue; }
      case 60: // 83f7a8
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83f7a8, R); }
        m.w32((esp + 0x6c /*locac*/) >>> 0, 0x0); // 83f7a8: mov dword ptr [esp + 0x6c], 0
        m.w32((esp + 0x70 /*loca8*/) >>> 0, 0x3ff00000); // 83f7b0: mov dword ptr [esp + 0x70], 0x3ff00000
        { pc = 61; continue; }
      case 61: // 83f7b8
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83f7b8, R); }
        eax = m.s32((esi + 0x13) >>> 0); // 83f7b8: mov eax, dword ptr [esi + 0x13]
        fa = eax; fb = -1; fk = 2; // 83f7bb: cmp eax, -1
        if (fa <= fb) { pc = 80; continue; } // 83f7be: jle 0x83f8ab
        { pc = 62; continue; }
      case 62: // 83f7c4
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83f7c4, R); }
        ecx = (((eax + eax * 4) | 0)) | 0; // 83f7c4: lea ecx, [eax + eax*4]
        eax = (((eax + ecx * 2) | 0)) | 0; // 83f7c7: lea eax, [eax + ecx*2]
        edx = (((eax + eax * 4) | 0)) | 0; // 83f7ca: lea edx, [eax + eax*4]
        eax = m.s32(0xae23bc /*STAFF*/); // 83f7cd: mov eax, dword ptr [0xae23bc]
        esi = (((eax + edx * 2) | 0)) | 0; // 83f7d2: lea esi, [eax + edx*2]
        eax = m.s32((ebp + 0x8 /*arg0*/) >>> 0); // 83f7d5: mov eax, dword ptr [ebp + 8]
        fa = m.u8((eax) >>> 0); fb = 0xb; fk = 0; // 83f7d8: cmp byte ptr [eax], 0xb
        if (fa !== fb) { pc = 413; break out; } // 83f7db: jne 0x840d69
        { pc = 63; continue; }
      case 63: // 83f7e1
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83f7e1, R); }
        eax = (eax & -256) | (((m.u8((eax + 0x24) >>> 0)) & 0xff) << 0); // 83f7e1: mov al, byte ptr [eax + 0x24]
        eax = (eax & -256) | ((((eax & 0xff) >>> 1) & 0xff) << 0); // 83f7e4: shr al, 1
        eax = (eax & -256) | (((((eax & 0xff) & 0xf) & 0xff) & 0xff) << 0); // 83f7e6: and al, 0xf
        fa = (eax & 0xff); fb = 0x2; fk = 0; // 83f7e8: cmp al, 2
        if (fa < fb) { pc = 69; continue; } // 83f7ea: jb 0x83f81c
        { pc = 64; continue; }
      case 64: // 83f7ec
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83f7ec, R); }
        fa = (eax & 0xff); fb = 0x3; fk = 0; // 83f7ec: cmp al, 3
        if (fa <= fb) { pc = 67; continue; } // 83f7ee: jbe 0x83f7fb
        { pc = 65; continue; }
      case 65: // 83f7f0
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83f7f0, R); }
        fa = (eax & 0xff); fb = 0x4; fk = 0; // 83f7f0: cmp al, 4
        if (fa !== fb) { pc = 69; continue; } // 83f7f2: jne 0x83f81c
        { pc = 66; continue; }
      case 66: // 83f7f4
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83f7f4, R); }
        edi = 0x19c2; // 83f7f4: mov edi, 0x19c2
        { pc = 70; continue; } // 83f7f9: jmp 0x83f821
      case 67: // 83f7fb
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83f7fb, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 83f7fb: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 83f7fd: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x1); // 83f7ff: push 1
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x1); // 83f801: push 1
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebx); // 83f803: push ebx
        edi = 0x18c2; // 83f804: mov edi, 0x18c2
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x600a50, CV4); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 83f809: call 0x600a50
        esp = ((esp + 0x14) | 0) | 0; // 83f80e: add esp, 0x14
        fr = (eax & eax) | 0; fk = 10; // 83f811: test eax, eax
        if (fr === 0) { pc = 70; continue; } // 83f813: je 0x83f821
        { pc = 68; continue; }
      case 68: // 83f815
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83f815, R); }
        edi = 0x8118c2; // 83f815: mov edi, 0x8118c2
        { pc = 70; continue; } // 83f81a: jmp 0x83f821
      case 69: // 83f81c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83f81c, R); }
        edi = 0x1902; // 83f81c: mov edi, 0x1902
        { pc = 70; continue; }
      case 70: // 83f821
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83f821, R); }
        ecx = m.s32((esp + 0x48 /*locd0*/) >>> 0); // 83f821: mov ecx, dword ptr [esp + 0x48]
        edx = m.s32((ebp + 0x8 /*arg0*/) >>> 0); // 83f825: mov edx, dword ptr [ebp + 8]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 83f828: push ecx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, -1); // 83f829: push -1
        eax = (eax & -65536) | (((m.u16((edx + 0x1) >>> 0)) & 0xffff) << 0); // 83f82b: mov ax, word ptr [edx + 1]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebx); // 83f82f: push ebx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edi); // 83f830: push edi
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 83f831: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 83f832: push esi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x6e6340, CV10); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 83f833: call 0x6e6340
        ecx = m.s32(0xae1050 /*CONTRACT_MANAGER*/); // 83f838: mov ecx, dword ptr [0xae1050]
        esp = ((esp + 0x18) | 0) | 0; // 83f83e: add esp, 0x18
        edi = eax; // 83f841: mov edi, eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebx); // 83f843: push ebx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 83f844: push esi
        m.w32((esp + 0x48 /*locd8*/) >>> 0, edi); // 83f845: mov dword ptr [esp + 0x48], edi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x4cf5f0, CV2); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 83f849: call 0x4cf5f0
        fr = (eax & eax) | 0; fk = 10; // 83f84e: test eax, eax
        if (fr === 0) { pc = 75; continue; } // 83f850: je 0x83f870
        { pc = 71; continue; }
      case 71: // 83f852
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83f852, R); }
        ecx = m.s32((eax + 0x45) >>> 0); // 83f852: mov ecx, dword ptr [eax + 0x45]
        fr = (ecx & ecx) | 0; fk = 10; // 83f855: test ecx, ecx
        if (fr === 0) { pc = 77; continue; } // 83f857: je 0x83f87c
        { pc = 72; continue; }
      case 72: // 83f859
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83f859, R); }
        fr = (((ecx >>> 8) & 0xff) & 0x1) & 0xff; fk = 8; // 83f859: test ch, 1
        if (fr !== 0) { pc = 75; continue; } // 83f85c: jne 0x83f870
        { pc = 73; continue; }
      case 73: // 83f85e
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83f85e, R); }
        fr = ((ecx & 0xff) & 0x1) & 0xff; fk = 8; // 83f85e: test cl, 1
        if (fr !== 0) { pc = 75; continue; } // 83f861: jne 0x83f870
        { pc = 74; continue; }
      case 74: // 83f863
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83f863, R); }
        ecx = eax; // 83f863: mov ecx, eax
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x85fa00, CV0); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 83f865: call 0x85fa00
        fa = (eax & 0xffff); fb = 0x16d; fk = 1; // 83f86a: cmp ax, 0x16d
        if (((fa) << 16 >> 16) >= ((fb) << 16 >> 16)) { pc = 77; continue; } // 83f86e: jge 0x83f87c
        { pc = 75; continue; }
      case 75: // 83f870
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83f870, R); }
        eax = m.s32((esp + 0x68 /*locb0*/) >>> 0); // 83f870: mov eax, dword ptr [esp + 0x68]
        fa = edi; fb = eax; fk = 2; // 83f874: cmp edi, eax
        if (fa < fb) { pc = 77; continue; } // 83f876: jl 0x83f87c
        { pc = 76; continue; }
      case 76: // 83f878
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83f878, R); }
        m.w32((esp + 0x40 /*locd8*/) >>> 0, eax); // 83f878: mov dword ptr [esp + 0x40], eax
        { pc = 77; continue; }
      case 77: // 83f87c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83f87c, R); }
        R.fpush(R.m.s32(((esp + 0x68) | 0) >>> 0)); // 83f87c: fild dword ptr [esp + 0x68]
        R.fpush(R.m.s32(((esp + 0x40) | 0) >>> 0)); // 83f880: fild dword ptr [esp + 0x40]
        R.st[0] = R.st[0] * 1.05; // 83f884: fmul qword ptr [0x9689b8]
        R.m.wf64(((esp + 0x4c) | 0) >>> 0, R.st[0]); R.fpop(); // 83f88a: fstp qword ptr [esp + 0x4c]
        R.fcom(R.st[0], R.f64(((esp + 0x4c) | 0))); // 83f88e: fcom qword ptr [esp + 0x4c]
        eax = (eax & -65536) | R.sw(); // 83f892: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x41) & 0xff; fk = 8; // 83f894: test ah, 0x41
        if (fr === 0) { pc = 79; continue; } // 83f897: je 0x83f89f
        { pc = 78; continue; }
      case 78: // 83f899
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83f899, R); }
        R.fpop(); // 83f899: fstp st(0)
        R.fpush(R.f64(((esp + 0x4c) | 0))); // 83f89b: fld qword ptr [esp + 0x4c]
        { pc = 79; continue; }
      case 79: // 83f89f
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83f89f, R); }
        R.ftol(); eax = R.eax; edx = R.edx; // 83f89f: call 0x945640
        esi = m.s32((ebp + 0x8 /*arg0*/) >>> 0); // 83f8a4: mov esi, dword ptr [ebp + 8]
        m.w32((esp + 0x68 /*locb0*/) >>> 0, eax); // 83f8a7: mov dword ptr [esp + 0x68], eax
        { pc = 80; continue; }
      case 80: // 83f8ab
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83f8ab, R); }
        eax = (eax & -256) | (((m.u8((esi) >>> 0)) & 0xff) << 0); // 83f8ab: mov al, byte ptr [esi]
        ecx = m.s32((esp + 0x68 /*locb0*/) >>> 0); // 83f8ad: mov ecx, dword ptr [esp + 0x68]
        fa = (eax & 0xff); fb = 0xb; fk = 0; // 83f8b1: cmp al, 0xb
        m.w32((esp + 0x58 /*locc0*/) >>> 0, ecx); // 83f8b3: mov dword ptr [esp + 0x58], ecx
        if (fa !== fb) { pc = 82; continue; } // 83f8b7: jne 0x83f8cf
        { pc = 81; continue; }
      case 81: // 83f8b9
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83f8b9, R); }
        edx = (edx & -65536) | (((m.u16((esi + 0x1) >>> 0)) & 0xffff) << 0); // 83f8b9: mov dx, word ptr [esi + 1]
        ecx = m.s32((esp + 0x10 /*loc108*/) >>> 0); // 83f8bd: mov ecx, dword ptr [esp + 0x10]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 83f8c1: push edx
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x83bd00, CV6); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 83f8c2: call 0x83bd00
        ecx = (ecx & -256) | ((((eax & 0xff)) & 0xff) << 0); // 83f8c7: mov cl, al
        m.w8((esp + 0xf /*loc109*/) >>> 0, (ecx & 0xff)); // 83f8c9: mov byte ptr [esp + 0xf], cl
        { pc = 83; continue; } // 83f8cd: jmp 0x83f8d8
      case 82: // 83f8cf
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83f8cf, R); }
        m.w8((esp + 0xf /*loc109*/) >>> 0, 0xf); // 83f8cf: mov byte ptr [esp + 0xf], 0xf
        ecx = (ecx & -256) | (((m.u8((esp + 0xf /*loc109*/) >>> 0)) & 0xff) << 0); // 83f8d4: mov cl, byte ptr [esp + 0xf]
        { pc = 83; continue; }
      case 83: // 83f8d8
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83f8d8, R); }
        eax = m.s32((esi + 0x7) >>> 0); // 83f8d8: mov eax, dword ptr [esi + 7]
        fa = eax; fb = 0x1; fk = 2; // 83f8db: cmp eax, 1
        m.w32((esp + 0x20 /*locf8*/) >>> 0, eax); // 83f8de: mov dword ptr [esp + 0x20], eax
        if (fa > fb) { pc = 85; continue; } // 83f8e2: jg 0x83f8ec
        { pc = 84; continue; }
      case 84: // 83f8e4
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83f8e4, R); }
        m.w32((esp + 0x20 /*locf8*/) >>> 0, 0x1); // 83f8e4: mov dword ptr [esp + 0x20], 1
        { pc = 85; continue; }
      case 85: // 83f8ec
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83f8ec, R); }
        eax = (eax & -256) | (((m.u8((esi) >>> 0)) & 0xff) << 0); // 83f8ec: mov al, byte ptr [esi]
        edx = 0; // 83f8ee: xor edx, edx
        fa = (eax & 0xff); fb = 0xb; fk = 0; // 83f8f0: cmp al, 0xb
        edx = (edx & -256) | ((((fa === fb) ? 1 : 0) & 0xff) << 0); // 83f8f2: sete dl
        edi = edx; // 83f8f5: mov edi, edx
        edx = (edx & -256) | (((m.u8((esi + 0x24) >>> 0)) & 0xff) << 0); // 83f8f7: mov dl, byte ptr [esi + 0x24]
        fr = ((edx & 0xff) & 0x1) & 0xff; fk = 8; // 83f8fa: test dl, 1
        m.w32((esp + 0x14 /*loc104*/) >>> 0, edi); // 83f8fd: mov dword ptr [esp + 0x14], edi
        if (fr === 0) { pc = 87; continue; } // 83f901: je 0x83f90c
        { pc = 86; continue; }
      case 86: // 83f903
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83f903, R); }
        fa = (eax & 0xff); fb = 0xb; fk = 0; // 83f903: cmp al, 0xb
        m.w8((esp + 0x33 /*loce5*/) >>> 0, 0x1); // 83f905: mov byte ptr [esp + 0x33], 1
        if (fa === fb) { pc = 88; continue; } // 83f90a: je 0x83f911
        { pc = 87; continue; }
      case 87: // 83f90c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83f90c, R); }
        m.w8((esp + 0x33 /*loce5*/) >>> 0, 0x0); // 83f90c: mov byte ptr [esp + 0x33], 0
        { pc = 88; continue; }
      case 88: // 83f911
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83f911, R); }
        edx = m.s32((ebp + 0x10 /*arg2*/) >>> 0); // 83f911: mov edx, dword ptr [ebp + 0x10]
        fr = (edx & edx) | 0; fk = 10; // 83f914: test edx, edx
        if (fr === 0) { pc = 96; continue; } // 83f916: je 0x83f971
        { pc = 89; continue; }
      case 89: // 83f918
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83f918, R); }
        esi = m.s32((esp + 0x10 /*loc108*/) >>> 0); // 83f918: mov esi, dword ptr [esp + 0x10]
        eax = m.s32((esi) >>> 0); // 83f91c: mov eax, dword ptr [esi]
        fr = (eax & eax) | 0; fk = 10; // 83f91e: test eax, eax
        if (fr === 0) { pc = 96; continue; } // 83f920: je 0x83f971
        { pc = 90; continue; }
      case 90: // 83f922
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83f922, R); }
        ecx = m.s32((edx) >>> 0); // 83f922: mov ecx, dword ptr [edx]
        fr = (ebx & ebx) | 0; fk = 10; // 83f924: test ebx, ebx
        m.w32((esp + 0x18 /*loc100*/) >>> 0, ecx); // 83f926: mov dword ptr [esp + 0x18], ecx
        if (fr === 0) { pc = 92; continue; } // 83f92a: je 0x83f934
        { pc = 91; continue; }
      case 91: // 83f92c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83f92c, R); }
        edx = m.s32((ebx) >>> 0); // 83f92c: mov edx, dword ptr [ebx]
        m.w32((esp + 0x1c /*locfc*/) >>> 0, edx); // 83f92e: mov dword ptr [esp + 0x1c], edx
        { pc = 93; continue; } // 83f932: jmp 0x83f93c
      case 92: // 83f934
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83f934, R); }
        m.w32((esp + 0x1c /*locfc*/) >>> 0, -1); // 83f934: mov dword ptr [esp + 0x1c], 0xffffffff
        { pc = 93; continue; }
      case 93: // 83f93c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83f93c, R); }
        ecx = m.s32((esi + 0x10) >>> 0); // 83f93c: mov ecx, dword ptr [esi + 0x10]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x757ea0); // 83f93f: push 0x757ea0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x8); // 83f944: push 8
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 83f946: push ecx
        edx = (((esp + 0x24) | 0)) | 0; // 83f947: lea edx, [esp + 0x24]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 83f94b: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 83f94c: push edx
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x946464, CV4); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 83f94d: call 0x946464
        esp = ((esp + 0x14) | 0) | 0; // 83f952: add esp, 0x14
        fr = (eax & eax) | 0; fk = 10; // 83f955: test eax, eax
        if (fr === 0) { pc = 95; continue; } // 83f957: je 0x83f96d
        { pc = 94; continue; }
      case 94: // 83f959
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83f959, R); }
        ecx = m.s32((ebp + 0x10 /*arg2*/) >>> 0); // 83f959: mov ecx, dword ptr [ebp + 0x10]
        fr = (edi & edi) | 0; fk = 10; // 83f95c: test edi, edi
        eax = (eax & -256) | ((((fr === 0) ? 1 : 0) & 0xff) << 0); // 83f95e: sete al
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 83f961: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x3); // 83f962: push 3
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebx); // 83f964: push ebx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 83f965: push ecx
        ecx = esi; // 83f966: mov ecx, esi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x843e10, CV11); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 83f968: call 0x843e10
        { pc = 95; continue; }
      case 95: // 83f96d
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83f96d, R); }
        ecx = (ecx & -256) | (((m.u8((esp + 0xf /*loc109*/) >>> 0)) & 0xff) << 0); // 83f96d: mov cl, byte ptr [esp + 0xf]
        { pc = 96; continue; }
      case 96: // 83f971
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83f971, R); }
        fa = (ecx & 0xff); fb = 0x11; fk = 0; // 83f971: cmp cl, 0x11
        if (fa !== fb) { pc = 98; continue; } // 83f974: jne 0x83f97f
        { pc = 97; continue; }
      case 97: // 83f976
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83f976, R); }
        eax = (eax & -256) | (((0x1) & 0xff) << 0); // 83f976: mov al, 1
        m.w8((esp + 0xe /*loc10a*/) >>> 0, 0x4); // 83f978: mov byte ptr [esp + 0xe], 4
        { pc = 107; continue; } // 83f97d: jmp 0x83f9bc
      case 98: // 83f97f
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83f97f, R); }
        fa = (ecx & 0xff); fb = 0x12; fk = 0; // 83f97f: cmp cl, 0x12
        if (fa !== fb) { pc = 100; continue; } // 83f982: jne 0x83f98d
        { pc = 99; continue; }
      case 99: // 83f984
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83f984, R); }
        eax = (eax & -256) | (((0x8) & 0xff) << 0); // 83f984: mov al, 8
        m.w8((esp + 0xe /*loc10a*/) >>> 0, 0xd); // 83f986: mov byte ptr [esp + 0xe], 0xd
        { pc = 107; continue; } // 83f98b: jmp 0x83f9bc
      case 100: // 83f98d
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83f98d, R); }
        fa = (ecx & 0xff); fb = 0x13; fk = 0; // 83f98d: cmp cl, 0x13
        if (fa !== fb) { pc = 102; continue; } // 83f990: jne 0x83f99b
        { pc = 101; continue; }
      case 101: // 83f992
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83f992, R); }
        eax = (eax & -256) | (((0x5) & 0xff) << 0); // 83f992: mov al, 5
        m.w8((esp + 0xe /*loc10a*/) >>> 0, 0x7); // 83f994: mov byte ptr [esp + 0xe], 7
        { pc = 107; continue; } // 83f999: jmp 0x83f9bc
      case 102: // 83f99b
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83f99b, R); }
        fa = (ecx & 0xff); fb = 0x15; fk = 0; // 83f99b: cmp cl, 0x15
        if (fa !== fb) { pc = 104; continue; } // 83f99e: jne 0x83f9a9
        { pc = 103; continue; }
      case 103: // 83f9a0
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83f9a0, R); }
        eax = (eax & -256) | (((0xb) & 0xff) << 0); // 83f9a0: mov al, 0xb
        m.w8((esp + 0xe /*loc10a*/) >>> 0, 0xd); // 83f9a2: mov byte ptr [esp + 0xe], 0xd
        { pc = 107; continue; } // 83f9a7: jmp 0x83f9bc
      case 104: // 83f9a9
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83f9a9, R); }
        fa = (ecx & 0xff); fb = 0x14; fk = 0; // 83f9a9: cmp cl, 0x14
        if (fa !== fb) { pc = 106; continue; } // 83f9ac: jne 0x83f9b6
        { pc = 105; continue; }
      case 105: // 83f9ae
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83f9ae, R); }
        eax = (eax & -256) | (((0xe) & 0xff) << 0); // 83f9ae: mov al, 0xe
        m.w8((esp + 0xe /*loc10a*/) >>> 0, (eax & 0xff)); // 83f9b0: mov byte ptr [esp + 0xe], al
        { pc = 107; continue; } // 83f9b4: jmp 0x83f9bc
      case 106: // 83f9b6
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83f9b6, R); }
        m.w8((esp + 0xe /*loc10a*/) >>> 0, (ecx & 0xff)); // 83f9b6: mov byte ptr [esp + 0xe], cl
        eax = (eax & -256) | ((((ecx & 0xff)) & 0xff) << 0); // 83f9ba: mov al, cl
        { pc = 107; continue; }
      case 107: // 83f9bc
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83f9bc, R); }
        ecx = (ecx & -256) | (((m.u8((esp + 0xe /*loc10a*/) >>> 0)) & 0xff) << 0); // 83f9bc: mov cl, byte ptr [esp + 0xe]
        ebx = (ebx & -256) | ((((eax & 0xff)) & 0xff) << 0); // 83f9c0: mov bl, al
        fa = (eax & 0xff); fb = (ecx & 0xff); fk = 0; // 83f9c2: cmp al, cl
        m.w8((esp + 0xf /*loc109*/) >>> 0, (ebx & 0xff)); // 83f9c4: mov byte ptr [esp + 0xf], bl
        if (((fa) << 24 >> 24) > ((fb) << 24 >> 24)) { pc = 398; break out; } // 83f9c8: jg 0x840c67
        { pc = 108; continue; }
      case 108: // 83f9ce
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83f9ce, R); }
        esi = (((m.u8((esp + 0x33 /*loce5*/) >>> 0)) << 24 >> 24)) | 0; // 83f9ce: movsx esi, byte ptr [esp + 0x33]
        esi = (esi << 4) | 0; // 83f9d3: shl esi, 4
        m.w32((esp + 0x78 /*loca0*/) >>> 0, esi); // 83f9d6: mov dword ptr [esp + 0x78], esi
        { pc = 109; continue; }
      case 109: // 83f9da
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83f9da, R); }
        ecx = m.s32((esp + 0x10 /*loc108*/) >>> 0); // 83f9da: mov ecx, dword ptr [esp + 0x10]
        eax = ((((ebx & 0xff)) << 24 >> 24)) | 0; // 83f9de: movsx eax, bl
        edx = (((eax + esi) | 0)) | 0; // 83f9e1: lea edx, [eax + esi]
        edx = m.s32((ecx + edx * 4 + 0x18) >>> 0); // 83f9e4: mov edx, dword ptr [ecx + edx*4 + 0x18]
        m.w32((esp + 0x90 /*loc88*/) >>> 0, edx); // 83f9e8: mov dword ptr [esp + 0x90], edx
        fa = m.s32((edx) >>> 0); fb = -1; fk = 2; // 83f9ef: cmp dword ptr [edx], -1
        if (fa === fb) { pc = 376; break out; } // 83f9f2: je 0x840ab3
        { pc = 110; continue; }
      case 110: // 83f9f8
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83f9f8, R); }
        ecx = m.s32((esp + 0x10 /*loc108*/) >>> 0); // 83f9f8: mov ecx, dword ptr [esp + 0x10]
        eax = m.s32((ecx + eax * 4 + 0x98) >>> 0); // 83f9fc: mov eax, dword ptr [ecx + eax*4 + 0x98]
        ecx = 0; // 83fa03: xor ecx, ecx
        fr = (eax & eax) | 0; fk = 10; // 83fa05: test eax, eax
        m.w32((esp + 0x8c /*loc8c*/) >>> 0, eax); // 83fa07: mov dword ptr [esp + 0x8c], eax
        m.w32((esp + 0x40 /*locd8*/) >>> 0, ecx); // 83fa0e: mov dword ptr [esp + 0x40], ecx
        if ((fr === 0 || ((fr) | 0) < 0)) { pc = 375; break out; } // 83fa12: jle 0x840aa1
        { pc = 111; continue; }
      case 111: // 83fa18
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83fa18, R); }
        { pc = 113; break out; } // 83fa18: jmp 0x83fa25
      case 112: // 83fa1a
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83fa1a, R); }
        edx = m.s32((esp + 0x90 /*loc88*/) >>> 0); // 83fa1a: mov edx, dword ptr [esp + 0x90]
        ecx = m.s32((esp + 0x40 /*locd8*/) >>> 0); // 83fa21: mov ecx, dword ptr [esp + 0x40]
        { pc = 113; break out; }
      default: throw new Error(`f_83f3a0: blok ${pc}`);
    }
  }
  R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.lk = fk; R.la = fa; R.lb = fb; R.lr = fr;
  return pc;
}
function f_83f3a0_1(R: X86, pc: number): number {
  const m = R.m;
  let eax = R.eax, ebx = R.ebx, ecx = R.ecx, edx = R.edx, esi = R.esi, edi = R.edi, ebp = R.ebp, esp = R.esp;
  let fk = R.lk, fa = R.la, fb = R.lb, fr = R.lr;
  out: for (;;) {
    switch (pc) {
      case 113: // 83fa25
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83fa25, R); }
        { const h = PC_HOOK[0x83fa25]; if (h) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); const np = h(R); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; fr = RAWF(R); fk = 20; if (np) { pc = IX.get(np) ?? -2; if (CH[pc] === 1) continue; break out; } } }
        eax = (((ecx + ecx * 2) | 0)) | 0; // 83fa25: lea eax, [ecx + ecx*2]
        m.w32((esp + 0x34 /*loce4*/) >>> 0, 0x0); // 83fa28: mov dword ptr [esp + 0x34], 0
        ebx = (((edx + eax * 4) | 0)) | 0; // 83fa30: lea ebx, [edx + eax*4]
        m.w32((esp + 0x24 /*locf4*/) >>> 0, ebx); // 83fa33: mov dword ptr [esp + 0x24], ebx
        eax = m.s32((ebx) >>> 0); // 83fa37: mov eax, dword ptr [ebx]
        ecx = (((eax + eax * 4) | 0)) | 0; // 83fa39: lea ecx, [eax + eax*4]
        eax = (((eax + ecx * 2) | 0)) | 0; // 83fa3c: lea eax, [eax + ecx*2]
        edx = (((eax + eax * 4) | 0)) | 0; // 83fa3f: lea edx, [eax + eax*4]
        eax = m.s32(0xae23bc /*STAFF*/); // 83fa42: mov eax, dword ptr [0xae23bc]
        esi = (((eax + edx * 2) | 0)) | 0; // 83fa47: lea esi, [eax + edx*2]
        eax = m.s32((ebp + 0x10 /*arg2*/) >>> 0); // 83fa4a: mov eax, dword ptr [ebp + 0x10]
        fa = esi; fb = eax; fk = 2; // 83fa4d: cmp esi, eax
        if (fa === fb) { pc = 373; break out; } // 83fa4f: je 0x840a81
        { pc = 114; continue; }
      case 114: // 83fa55
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83fa55, R); }
        ecx = m.s32(0xae2364 /*STAFF_COUNT*/); // 83fa55: mov ecx, dword ptr [0xae2364]
        eax = m.s32((esi) >>> 0); // 83fa5b: mov eax, dword ptr [esi]
        ecx = ((ecx + -16) | 0) | 0; // 83fa5d: add ecx, -0x10
        fa = eax; fb = ecx; fk = 2; // 83fa60: cmp eax, ecx
        if (fa >= fb) { pc = 373; break out; } // 83fa62: jge 0x840a81
        { pc = 115; continue; }
      case 115: // 83fa68
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83fa68, R); }
        fa = m.u8((esi + 0x3d) >>> 0); fb = 0x5; fk = 0; // 83fa68: cmp byte ptr [esi + 0x3d], 5
        if (fa === fb) { pc = 373; break out; } // 83fa6c: je 0x840a81
        { pc = 116; continue; }
      case 116: // 83fa72
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83fa72, R); }
        fa = m.u8((esi + 0x28) >>> 0); fb = 0x5; fk = 0; // 83fa72: cmp byte ptr [esi + 0x28], 5
        if (fa === fb) { pc = 373; break out; } // 83fa76: je 0x840a81
        { pc = 117; continue; }
      case 117: // 83fa7c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83fa7c, R); }
        eax = m.s32((esi + 0x69) >>> 0); // 83fa7c: mov eax, dword ptr [esi + 0x69]
        fr = (eax & eax) | 0; fk = 10; // 83fa7f: test eax, eax
        if (fr === 0) { pc = 120; continue; } // 83fa81: je 0x83fa9b
        { pc = 118; continue; }
      case 118: // 83fa83
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83fa83, R); }
        ecx = m.s32(0xb67a44); // 83fa83: mov ecx, dword ptr [0xb67a44]
        fr = (ecx & ecx) | 0; fk = 10; // 83fa89: test ecx, ecx
        if (fr === 0) { pc = 120; continue; } // 83fa8b: je 0x83fa9b
        { pc = 119; continue; }
      case 119: // 83fa8d
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83fa8d, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 83fa8d: push esi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x69fc60, CV9); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 83fa8e: call 0x69fc60
        fr = ((eax & 0xff) & (eax & 0xff)) & 0xff; fk = 8; // 83fa93: test al, al
        if (fr !== 0) { pc = 373; break out; } // 83fa95: jne 0x840a81
        { pc = 120; continue; }
      case 120: // 83fa9b
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83fa9b, R); }
        eax = m.s32((esp + 0x14 /*loc104*/) >>> 0); // 83fa9b: mov eax, dword ptr [esp + 0x14]
        fr = (eax & eax) | 0; fk = 10; // 83fa9f: test eax, eax
        if (fr === 0) { pc = 142; continue; } // 83faa1: je 0x83fbdf
        { pc = 121; continue; }
      case 121: // 83faa7
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83faa7, R); }
        edi = m.s32((ebp + 0xc /*arg1*/) >>> 0); // 83faa7: mov edi, dword ptr [ebp + 0xc]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 83faaa: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 83faac: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x1); // 83faae: push 1
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x1); // 83fab0: push 1
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edi); // 83fab2: push edi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x600a50, CV4); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 83fab3: call 0x600a50
        esp = ((esp + 0x14) | 0) | 0; // 83fab8: add esp, 0x14
        fr = (eax & eax) | 0; fk = 10; // 83fabb: test eax, eax
        if (fr === 0) { pc = 126; continue; } // 83fabd: je 0x83fb1e
        { pc = 122; continue; }
      case 122: // 83fabf
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83fabf, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edi); // 83fabf: push edi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x53ca90, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 83fac0: call 0x53ca90
        ecx = m.s32(0xb63c98); // 83fac5: mov ecx, dword ptr [0xb63c98]
        esp = ((esp + 0x4) | 0) | 0; // 83facb: add esp, 4
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 83face: push eax
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x5fd210, CV6); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 83facf: call 0x5fd210
        fr = (eax & eax) | 0; fk = 10; // 83fad4: test eax, eax
        if (fr === 0) { pc = 126; continue; } // 83fad6: je 0x83fb1e
        { pc = 123; continue; }
      case 123: // 83fad8
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83fad8, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edi); // 83fad8: push edi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x53ca90, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 83fad9: call 0x53ca90
        ecx = m.s32(0xb74448); // 83fade: mov ecx, dword ptr [0xb74448]
        esp = ((esp + 0x4) | 0) | 0; // 83fae4: add esp, 4
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 83fae7: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 83fae8: push esi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x7f7490, CV2); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 83fae9: call 0x7f7490
        ebx = eax; // 83faee: mov ebx, eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edi); // 83faf0: push edi
        m.w32((esp + 0x88 /*loc94*/) >>> 0, ebx); // 83faf1: mov dword ptr [esp + 0x88], ebx
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x53ca90, CV1); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 83faf8: call 0x53ca90
        ecx = m.s32(0xb63c98); // 83fafd: mov ecx, dword ptr [0xb63c98]
        esp = ((esp + 0x4) | 0) | 0; // 83fb03: add esp, 4
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 83fb06: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x4); // 83fb07: push 4
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x5fea50, CV7); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 83fb09: call 0x5fea50
        fa = (eax & 0xff); fb = 0x2; fk = 0; // 83fb0e: cmp al, 2
        if (fa !== fb) { pc = 125; continue; } // 83fb10: jne 0x83fb1a
        { pc = 124; continue; }
      case 124: // 83fb12
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83fb12, R); }
        fr = (ebx & ebx) | 0; fk = 10; // 83fb12: test ebx, ebx
        if (fr === 0) { pc = 373; break out; } // 83fb14: je 0x840a81
        { pc = 125; continue; }
      case 125: // 83fb1a
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83fb1a, R); }
        ebx = m.s32((esp + 0x24 /*locf4*/) >>> 0); // 83fb1a: mov ebx, dword ptr [esp + 0x24]
        { pc = 126; continue; }
      case 126: // 83fb1e
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83fb1e, R); }
        fa = m.u8((esi + 0x3d) >>> 0); fb = 0xb; fk = 0; // 83fb1e: cmp byte ptr [esi + 0x3d], 0xb
        if (fa !== fb) { pc = 373; break out; } // 83fb22: jne 0x840a81
        { pc = 127; continue; }
      case 127: // 83fb28
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83fb28, R); }
        eax = m.s32((esi + 0x24) >>> 0); // 83fb28: mov eax, dword ptr [esi + 0x24]
        fr = (eax & eax) | 0; fk = 10; // 83fb2b: test eax, eax
        if (fr === 0) { pc = 129; continue; } // 83fb2d: je 0x83fb39
        { pc = 128; continue; }
      case 128: // 83fb2f
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83fb2f, R); }
        fa = m.u8((esi + 0x28) >>> 0); fb = 0x5; fk = 0; // 83fb2f: cmp byte ptr [esi + 0x28], 5
        if (fa === fb) { pc = 373; break out; } // 83fb33: je 0x840a81
        { pc = 129; continue; }
      case 129: // 83fb39
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83fb39, R); }
        eax = m.s32((esi + 0x61) >>> 0); // 83fb39: mov eax, dword ptr [esi + 0x61]
        fr = (eax & eax) | 0; fk = 10; // 83fb3c: test eax, eax
        if (fr === 0) { pc = 373; break out; } // 83fb3e: je 0x840a81
        { pc = 130; continue; }
      case 130: // 83fb44
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83fb44, R); }
        eax = m.s32((esi) >>> 0); // 83fb44: mov eax, dword ptr [esi]
        edx = (((eax + eax * 4) | 0)) | 0; // 83fb46: lea edx, [eax + eax*4]
        edx = (edx << 4) | 0; // 83fb49: shl edx, 4
        edx = ((edx - eax) | 0) | 0; // 83fb4c: sub edx, eax
        eax = m.s32(0xae2d0c /*ROWS*/); // 83fb4e: mov eax, dword ptr [0xae2d0c]
        ecx = (ecx & -256) | (((m.u8((edx + eax + 0xb) >>> 0)) & 0xff) << 0); // 83fb53: mov cl, byte ptr [edx + eax + 0xb]
        ecx = (ecx & -256) | (((((ecx & 0xff) & 0x30) & 0xff) & 0xff) << 0); // 83fb57: and cl, 0x30
        fa = (ecx & 0xff); fb = 0x10; fk = 0; // 83fb5a: cmp cl, 0x10
        if (fa === fb) { pc = 373; break out; } // 83fb5d: je 0x840a81
        { pc = 131; continue; }
      case 131: // 83fb63
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83fb63, R); }
        eax = m.s32((esi + 0x1a) >>> 0); // 83fb63: mov eax, dword ptr [esi + 0x1a]
        fr = (eax & eax) | 0; fk = 10; // 83fb66: test eax, eax
        if (fr === 0) { pc = 133; continue; } // 83fb68: je 0x83fb79
        { pc = 132; continue; }
      case 132: // 83fb6a
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83fb6a, R); }
        edx = m.s32((eax) >>> 0); // 83fb6a: mov edx, dword ptr [eax]
        eax = m.s32(0x9cf458); // 83fb6c: mov eax, dword ptr [0x9cf458]
        fa = edx; fb = eax; fk = 2; // 83fb71: cmp edx, eax
        if (fa === fb) { pc = 373; break out; } // 83fb73: je 0x840a81
        { pc = 133; continue; }
      case 133: // 83fb79
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83fb79, R); }
        eax = m.s32((ebp + 0x8 /*arg0*/) >>> 0); // 83fb79: mov eax, dword ptr [ebp + 8]
        eax = (eax & -256) | (((m.u8((eax + 0x24) >>> 0)) & 0xff) << 0); // 83fb7c: mov al, byte ptr [eax + 0x24]
        ecx = (ecx & -256) | ((((eax & 0xff)) & 0xff) << 0); // 83fb7f: mov cl, al
        ecx = (ecx & -256) | (((((ecx & 0xff) & 0x1e) & 0xff) & 0xff) << 0); // 83fb81: and cl, 0x1e
        fa = (ecx & 0xff); fb = 0xa; fk = 0; // 83fb84: cmp cl, 0xa
        if (fa !== fb) { pc = 135; continue; } // 83fb87: jne 0x83fb93
        { pc = 134; continue; }
      case 134: // 83fb89
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83fb89, R); }
        fa = m.u8((esi + 0x18) >>> 0); fb = 0x17; fk = 0; // 83fb89: cmp byte ptr [esi + 0x18], 0x17
        if (((fa) << 24 >> 24) > ((fb) << 24 >> 24)) { pc = 373; break out; } // 83fb8d: jg 0x840a81
        { pc = 135; continue; }
      case 135: // 83fb93
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83fb93, R); }
        fr = ((eax & 0xff) & 0x1) & 0xff; fk = 8; // 83fb93: test al, 1
        if (fr !== 0) { pc = 138; continue; } // 83fb95: jne 0x83fbb8
        { pc = 136; continue; }
      case 136: // 83fb97
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83fb97, R); }
        R.fpush(R.m.s32(((ebx + 0x8) | 0) >>> 0)); // 83fb97: fild dword ptr [ebx + 8]
        edx = m.s32((ebp + 0x8 /*arg0*/) >>> 0); // 83fb9a: mov edx, dword ptr [ebp + 8]
        R.st[0] = R.st[0] * 1.3; // 83fb9d: fmul qword ptr [0x968de8]
        R.fpush(R.m.s32(((edx + 0x7) | 0) >>> 0)); // 83fba3: fild dword ptr [edx + 7]
        R.fcom(R.st[0], R.st[1]); R.fpop(); R.fpop(); // 83fba6: fcompp
        eax = (eax & -65536) | R.sw(); // 83fba8: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x1) & 0xff; fk = 8; // 83fbaa: test ah, 1
        if (fr !== 0) { pc = 373; break out; } // 83fbad: jne 0x840a81
        { pc = 137; continue; }
      case 137: // 83fbb3
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83fbb3, R); }
        { pc = 149; continue; } // 83fbb3: jmp 0x83fc56
      case 138: // 83fbb8
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83fbb8, R); }
        eax = m.s32((esi + 0x39) >>> 0); // 83fbb8: mov eax, dword ptr [esi + 0x39]
        fr = (eax & eax) | 0; fk = 10; // 83fbbb: test eax, eax
        if (fr === 0) { pc = 140; continue; } // 83fbbd: je 0x83fbca
        { pc = 139; continue; }
      case 139: // 83fbbf
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83fbbf, R); }
        eax = m.s32((ebx + 0x8) >>> 0); // 83fbbf: mov eax, dword ptr [ebx + 8]
        fr = (eax & eax) | 0; fk = 10; // 83fbc2: test eax, eax
        if ((fr === 0 || ((fr) | 0) < 0)) { pc = 149; continue; } // 83fbc4: jle 0x83fc56
        { pc = 140; continue; }
      case 140: // 83fbca
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83fbca, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 83fbca: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 83fbcc: push esi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x544590, CV3); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 83fbcd: call 0x544590
        esp = ((esp + 0x8) | 0) | 0; // 83fbd2: add esp, 8
        fr = (eax & eax) | 0; fk = 10; // 83fbd5: test eax, eax
        if (fr === 0) { pc = 373; break out; } // 83fbd7: je 0x840a81
        { pc = 141; continue; }
      case 141: // 83fbdd
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83fbdd, R); }
        { pc = 149; continue; } // 83fbdd: jmp 0x83fc56
      case 142: // 83fbdf
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83fbdf, R); }
        eax = m.s32((esi + 0x69) >>> 0); // 83fbdf: mov eax, dword ptr [esi + 0x69]
        fr = (eax & eax) | 0; fk = 10; // 83fbe2: test eax, eax
        if (fr === 0) { pc = 373; break out; } // 83fbe4: je 0x840a81
        { pc = 143; continue; }
      case 143: // 83fbea
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83fbea, R); }
        ecx = m.s32(0xae1050 /*CONTRACT_MANAGER*/); // 83fbea: mov ecx, dword ptr [0xae1050]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 83fbf0: push esi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x4cf5a0, CV6); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 83fbf1: call 0x4cf5a0
        edi = eax; // 83fbf6: mov edi, eax
        fr = (edi & edi) | 0; fk = 10; // 83fbf8: test edi, edi
        m.w32((esp + 0x34 /*loce4*/) >>> 0, edi); // 83fbfa: mov dword ptr [esp + 0x34], edi
        if (fr === 0) { pc = 146; continue; } // 83fbfe: je 0x83fc2c
        { pc = 144; continue; }
      case 144: // 83fc00
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83fc00, R); }
        eax = (eax & -256) | (((m.u8((edi + 0x35) >>> 0)) & 0xff) << 0); // 83fc00: mov al, byte ptr [edi + 0x35]
        eax = (eax & -256) | (((((eax & 0xff) & 0x3f) & 0xff) & 0xff) << 0); // 83fc03: and al, 0x3f
        fa = (eax & 0xff); fb = 0x2; fk = 0; // 83fc05: cmp al, 2
        if (fa !== fb) { pc = 146; continue; } // 83fc07: jne 0x83fc2c
        { pc = 145; continue; }
      case 145: // 83fc09
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83fc09, R); }
        ecx = edi; // 83fc09: mov ecx, edi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x85fa00, CV0); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 83fc0b: call 0x85fa00
        ecx = ((((eax & 0xffff)) << 16 >> 16)) | 0; // 83fc10: movsx ecx, ax
        ecx = (Math.imul(m.s32((edi + 0xc) >>> 0), ecx)) | 0; // 83fc13: imul ecx, dword ptr [edi + 0xc]
        eax = -1840700269; // 83fc17: mov eax, 0x92492493
        { const p = BigInt(eax) * BigInt(ecx); eax = Number(BigInt.asIntN(32, p)); edx = Number(BigInt.asIntN(32, p >> 32n));  } // 83fc1c: imul ecx
        edx = ((edx + ecx) | 0) | 0; // 83fc1e: add edx, ecx
        edx = (edx >> 2) | 0; // 83fc20: sar edx, 2
        ecx = edx; // 83fc23: mov ecx, edx
        ecx = ((ecx >>> 31) | 0) | 0; // 83fc25: shr ecx, 0x1f
        edx = ((edx + ecx) | 0) | 0; // 83fc28: add edx, ecx
        { pc = 147; continue; } // 83fc2a: jmp 0x83fc2e
      case 146: // 83fc2c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83fc2c, R); }
        edx = 0; // 83fc2c: xor edx, edx
        { pc = 147; continue; }
      case 147: // 83fc2e
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83fc2e, R); }
        eax = m.s32((ebp + 0x8 /*arg0*/) >>> 0); // 83fc2e: mov eax, dword ptr [ebp + 8]
        fa = edx; fb = m.s32((eax + 0x7) >>> 0); fk = 2; // 83fc31: cmp edx, dword ptr [eax + 7]
        if (fa >= fb) { pc = 373; break out; } // 83fc34: jge 0x840a81
        { pc = 148; continue; }
      case 148: // 83fc3a
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83fc3a, R); }
        ecx = m.s32((ebp + 0xc /*arg1*/) >>> 0); // 83fc3a: mov ecx, dword ptr [ebp + 0xc]
        eax = (((m.u16((ecx + 0x80) >>> 0)) << 16 >> 16)) | 0; // 83fc3d: movsx eax, word ptr [ecx + 0x80]
        eax = ((eax + 0x1f4) | 0) | 0; // 83fc44: add eax, 0x1f4
        eax = (((eax + eax * 4) | 0)) | 0; // 83fc49: lea eax, [eax + eax*4]
        eax = (eax << 1) | 0; // 83fc4c: shl eax, 1
        fa = edx; fb = eax; fk = 2; // 83fc4e: cmp edx, eax
        if (fa > fb) { pc = 373; break out; } // 83fc50: jg 0x840a81
        { pc = 149; continue; }
      case 149: // 83fc56
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83fc56, R); }
        ecx = m.s32((ebp + 0xc /*arg1*/) >>> 0); // 83fc56: mov ecx, dword ptr [ebp + 0xc]
        eax = m.s32((esi + 0x39) >>> 0); // 83fc59: mov eax, dword ptr [esi + 0x39]
        fa = eax; fb = ecx; fk = 2; // 83fc5c: cmp eax, ecx
        if (fa === fb) { pc = 373; break out; } // 83fc5e: je 0x840a81
        { pc = 150; continue; }
      case 150: // 83fc64
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83fc64, R); }
        ecx = m.s32(0xae1050 /*CONTRACT_MANAGER*/); // 83fc64: mov ecx, dword ptr [0xae1050]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 83fc6a: push esi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x4cf5a0, CV6); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 83fc6b: call 0x4cf5a0
        fr = (eax & eax) | 0; fk = 10; // 83fc70: test eax, eax
        m.w32(0xae1080 /*LAST_CONTRACT*/, eax); // 83fc72: mov dword ptr [0xae1080], eax
        if (fr === 0) { pc = 152; continue; } // 83fc77: je 0x83fc91
        { pc = 151; continue; }
      case 151: // 83fc79
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83fc79, R); }
        eax = m.s32((eax + 0x4) >>> 0); // 83fc79: mov eax, dword ptr [eax + 4]
        ecx = m.s32(0xae23b4 /*CLUBS*/); // 83fc7c: mov ecx, dword ptr [0xae23b4]
        edx = (((eax + eax * 8) | 0)) | 0; // 83fc82: lea edx, [eax + eax*8]
        edx = (edx << 4) | 0; // 83fc85: shl edx, 4
        edx = ((edx + eax) | 0) | 0; // 83fc88: add edx, eax
        ecx = ((ecx + eax) | 0) | 0; // 83fc8a: add ecx, eax
        eax = (((ecx + edx * 4) | 0)) | 0; // 83fc8c: lea eax, [ecx + edx*4]
        { pc = 153; continue; } // 83fc8f: jmp 0x83fc93
      case 152: // 83fc91
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83fc91, R); }
        eax = 0; // 83fc91: xor eax, eax
        { pc = 153; continue; }
      case 153: // 83fc93
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83fc93, R); }
        fa = eax; fb = m.s32((ebp + 0xc /*arg1*/) >>> 0); fk = 2; // 83fc93: cmp eax, dword ptr [ebp + 0xc]
        if (fa === fb) { pc = 373; break out; } // 83fc96: je 0x840a81
        { pc = 154; continue; }
      case 154: // 83fc9c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83fc9c, R); }
        eax = m.s32((esi) >>> 0); // 83fc9c: mov eax, dword ptr [esi]
        edx = (((eax + eax * 4) | 0)) | 0; // 83fc9e: lea edx, [eax + eax*4]
        edx = (edx << 4) | 0; // 83fca1: shl edx, 4
        edx = ((edx - eax) | 0) | 0; // 83fca4: sub edx, eax
        eax = m.s32(0xae2d0c /*ROWS*/); // 83fca6: mov eax, dword ptr [0xae2d0c]
        ecx = (ecx & -256) | (((m.u8((edx + eax + 0xb) >>> 0)) & 0xff) << 0); // 83fcab: mov cl, byte ptr [edx + eax + 0xb]
        ecx = (ecx & -256) | (((((ecx & 0xff) & 0xf) & 0xff) & 0xff) << 0); // 83fcaf: and cl, 0xf
        fa = (ecx & 0xff); fb = 0xa; fk = 0; // 83fcb2: cmp cl, 0xa
        if (fa >= fb) { pc = 373; break out; } // 83fcb5: jae 0x840a81
        { pc = 155; continue; }
      case 155: // 83fcbb
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83fcbb, R); }
        eax = m.s32((esp + 0x14 /*loc104*/) >>> 0); // 83fcbb: mov eax, dword ptr [esp + 0x14]
        fr = (eax & eax) | 0; fk = 10; // 83fcbf: test eax, eax
        if (fr === 0) { pc = 164; continue; } // 83fcc1: je 0x83fd57
        { pc = 156; continue; }
      case 156: // 83fcc7
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83fcc7, R); }
        eax = m.s32((esi + 0x39) >>> 0); // 83fcc7: mov eax, dword ptr [esi + 0x39]
        fr = (eax & eax) | 0; fk = 10; // 83fcca: test eax, eax
        if (fr === 0) { pc = 164; continue; } // 83fccc: je 0x83fd57
        { pc = 157; continue; }
      case 157: // 83fcd2
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83fcd2, R); }
        edx = (((esp + 0xb0) | 0)) | 0; // 83fcd2: lea edx, [esp + 0xb0]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0xc8); // 83fcd9: push 0xc8
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 83fcde: push edx
        ecx = 0xae2c90; // 83fcdf: mov ecx, 0xae2c90
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x54c8e0, CV2); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 83fce4: call 0x54c8e0
        ecx = m.s32((eax) >>> 0); // 83fce9: mov ecx, dword ptr [eax]
        eax = m.s32((eax + 0x4) >>> 0); // 83fceb: mov eax, dword ptr [eax + 4]
        m.w32((esp + 0xa8 /*loc70*/) >>> 0, ecx); // 83fcee: mov dword ptr [esp + 0xa8], ecx
        edx = (edx & -65536) | (((m.u16((esp + 0xaa /*loc6e*/) >>> 0)) & 0xffff) << 0); // 83fcf5: mov dx, word ptr [esp + 0xaa]
        m.w32((esp + 0xac /*loc6c*/) >>> 0, eax); // 83fcfd: mov dword ptr [esp + 0xac], eax
        eax = (eax & -65536) | (((m.u16((esi + 0x40) >>> 0)) & 0xffff) << 0); // 83fd04: mov ax, word ptr [esi + 0x40]
        fa = (edx & 0xffff); fb = (eax & 0xffff); fk = 1; // 83fd08: cmp dx, ax
        if (fa < fb) { pc = 160; continue; } // 83fd0b: jb 0x83fd1c
        { pc = 158; continue; }
      case 158: // 83fd0d
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83fd0d, R); }
        if (CC(7, fk, fa, fb, fr)) { pc = 164; continue; } // 83fd0d: ja 0x83fd57
        { pc = 159; continue; }
      case 159: // 83fd0f
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83fd0f, R); }
        eax = 0; // 83fd0f: xor eax, eax
        fa = (ecx & 0xffff); fb = m.u16((esi + 0x3e) >>> 0); fk = 1; // 83fd11: cmp cx, word ptr [esi + 0x3e]
        eax = (eax & -256) | ((((((fa) << 16 >> 16) < ((fb) << 16 >> 16)) ? 1 : 0) & 0xff) << 0); // 83fd15: setl al
        fr = (eax & eax) | 0; fk = 10; // 83fd18: test eax, eax
        if (fr === 0) { pc = 164; continue; } // 83fd1a: je 0x83fd57
        { pc = 160; continue; }
      case 160: // 83fd1c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83fd1c, R); }
        ecx = m.s32(0xae1050 /*CONTRACT_MANAGER*/); // 83fd1c: mov ecx, dword ptr [0xae1050]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 83fd22: push esi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x4cf5a0, CV6); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 83fd23: call 0x4cf5a0
        fr = (eax & eax) | 0; fk = 10; // 83fd28: test eax, eax
        m.w32((esp + 0x34 /*loce4*/) >>> 0, eax); // 83fd2a: mov dword ptr [esp + 0x34], eax
        if (fr === 0) { pc = 164; continue; } // 83fd2e: je 0x83fd57
        { pc = 161; continue; }
      case 161: // 83fd30
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83fd30, R); }
        ecx = eax; // 83fd30: mov ecx, eax
        edx = (edx & -256) | (((m.u8((ecx + 0x4f) >>> 0)) & 0xff) << 0); // 83fd32: mov dl, byte ptr [ecx + 0x4f]
        edx = (edx & -256) | (((((edx & 0xff) & 0xf0) & 0xff) & 0xff) << 0); // 83fd35: and dl, 0xf0
        fa = (edx & 0xff); fb = 0x70; fk = 0; // 83fd38: cmp dl, 0x70
        if (fa === fb) { pc = 164; continue; } // 83fd3b: je 0x83fd57
        { pc = 162; continue; }
      case 162: // 83fd3d
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83fd3d, R); }
        ecx = m.s32((eax + 0x45) >>> 0); // 83fd3d: mov ecx, dword ptr [eax + 0x45]
        fr = (ecx & ecx) | 0; fk = 10; // 83fd40: test ecx, ecx
        if (fr !== 0) { pc = 164; continue; } // 83fd42: jne 0x83fd57
        { pc = 163; continue; }
      case 163: // 83fd44
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83fd44, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 83fd44: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 83fd46: push esi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x544520, CV3); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 83fd47: call 0x544520
        esp = ((esp + 0x8) | 0) | 0; // 83fd4c: add esp, 8
        fr = (eax & eax) | 0; fk = 10; // 83fd4f: test eax, eax
        if (fr === 0) { pc = 373; break out; } // 83fd51: je 0x840a81
        { pc = 164; continue; }
      case 164: // 83fd57
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83fd57, R); }
        eax = m.s32((esi) >>> 0); // 83fd57: mov eax, dword ptr [esi]
        edx = m.s32(0xae2d0c /*ROWS*/); // 83fd59: mov edx, dword ptr [0xae2d0c]
        ecx = (((eax + eax * 4) | 0)) | 0; // 83fd5f: lea ecx, [eax + eax*4]
        ecx = (ecx << 4) | 0; // 83fd62: shl ecx, 4
        ecx = ((ecx - eax) | 0) | 0; // 83fd65: sub ecx, eax
        fr = (m.u8((ecx + edx + 0xb) >>> 0) & 0xf) & 0xff; fk = 8; // 83fd67: test byte ptr [ecx + edx + 0xb], 0xf
        if (fr === 0) { pc = 170; continue; } // 83fd6c: je 0x83fdb4
        { pc = 165; continue; }
      case 165: // 83fd6e
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83fd6e, R); }
        edx = m.s32((esp + 0x10 /*loc108*/) >>> 0); // 83fd6e: mov edx, dword ptr [esp + 0x10]
        ecx = m.s32((edx) >>> 0); // 83fd72: mov ecx, dword ptr [edx]
        fr = (ecx & ecx) | 0; fk = 10; // 83fd74: test ecx, ecx
        if (fr === 0) { pc = 171; continue; } // 83fd76: je 0x83fdb8
        { pc = 166; continue; }
      case 166: // 83fd78
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83fd78, R); }
        m.w32((esp + 0x4c /*loccc*/) >>> 0, eax); // 83fd78: mov dword ptr [esp + 0x4c], eax
        eax = m.s32((ebp + 0xc /*arg1*/) >>> 0); // 83fd7c: mov eax, dword ptr [ebp + 0xc]
        fr = (eax & eax) | 0; fk = 10; // 83fd7f: test eax, eax
        if (fr === 0) { pc = 168; continue; } // 83fd81: je 0x83fd8b
        { pc = 167; continue; }
      case 167: // 83fd83
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83fd83, R); }
        eax = m.s32((eax) >>> 0); // 83fd83: mov eax, dword ptr [eax]
        m.w32((esp + 0x50 /*locc8*/) >>> 0, eax); // 83fd85: mov dword ptr [esp + 0x50], eax
        { pc = 169; continue; } // 83fd89: jmp 0x83fd93
      case 168: // 83fd8b
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83fd8b, R); }
        m.w32((esp + 0x50 /*locc8*/) >>> 0, -1); // 83fd8b: mov dword ptr [esp + 0x50], 0xffffffff
        { pc = 169; continue; }
      case 169: // 83fd93
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83fd93, R); }
        edx = m.s32((edx + 0x10) >>> 0); // 83fd93: mov edx, dword ptr [edx + 0x10]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x757ea0); // 83fd96: push 0x757ea0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x8); // 83fd9b: push 8
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 83fd9d: push edx
        eax = (((esp + 0x58) | 0)) | 0; // 83fd9e: lea eax, [esp + 0x58]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 83fda2: push ecx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 83fda3: push eax
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x946464, CV4); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 83fda4: call 0x946464
        esp = ((esp + 0x14) | 0) | 0; // 83fda9: add esp, 0x14
        fr = (eax & eax) | 0; fk = 10; // 83fdac: test eax, eax
        if (fr !== 0) { pc = 373; break out; } // 83fdae: jne 0x840a81
        { pc = 170; continue; }
      case 170: // 83fdb4
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83fdb4, R); }
        edx = m.s32((esp + 0x10 /*loc108*/) >>> 0); // 83fdb4: mov edx, dword ptr [esp + 0x10]
        { pc = 171; continue; }
      case 171: // 83fdb8
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83fdb8, R); }
        ecx = m.s32((ebp + 0xc /*arg1*/) >>> 0); // 83fdb8: mov ecx, dword ptr [ebp + 0xc]
        eax = m.s32((esi + 0x39) >>> 0); // 83fdbb: mov eax, dword ptr [esi + 0x39]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 83fdbe: push ecx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 83fdbf: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 83fdc0: push esi
        ecx = edx; // 83fdc1: mov ecx, edx
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x84b180, CV8); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 83fdc3: call 0x84b180
        fr = ((eax & 0xff) & (eax & 0xff)) & 0xff; fk = 8; // 83fdc8: test al, al
        if (fr === 0) { pc = 373; break out; } // 83fdca: je 0x840a81
        { pc = 172; continue; }
      case 172: // 83fdd0
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83fdd0, R); }
        ecx = m.s32((ebp + 0xc /*arg1*/) >>> 0); // 83fdd0: mov ecx, dword ptr [ebp + 0xc]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x1); // 83fdd3: push 1
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 83fdd5: push ecx
        ecx = m.s32(0xde1f54); // 83fdd6: mov ecx, dword ptr [0xde1f54]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 83fddc: push esi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x8c7560, CV12); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 83fddd: call 0x8c7560
        fr = (eax & eax) | 0; fk = 10; // 83fde2: test eax, eax
        if (fr === 0) { pc = 176; continue; } // 83fde4: je 0x83fdfe
        { pc = 173; continue; }
      case 173: // 83fde6
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83fde6, R); }
        edx = m.s32((ebp + 0x8 /*arg0*/) >>> 0); // 83fde6: mov edx, dword ptr [ebp + 8]
        eax = (eax & -256) | (((m.u8((edx + 0x24) >>> 0)) & 0xff) << 0); // 83fde9: mov al, byte ptr [edx + 0x24]
        eax = (eax & -256) | (((((eax & 0xff) & 0x1e) & 0xff) & 0xff) << 0); // 83fdec: and al, 0x1e
        fa = (eax & 0xff); fb = 0x2; fk = 0; // 83fdee: cmp al, 2
        if (fa === fb) { pc = 176; continue; } // 83fdf0: je 0x83fdfe
        { pc = 174; continue; }
      case 174: // 83fdf2
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83fdf2, R); }
        fa = (eax & 0xff); fb = 0x4; fk = 0; // 83fdf2: cmp al, 4
        if (fa === fb) { pc = 176; continue; } // 83fdf4: je 0x83fdfe
        { pc = 175; continue; }
      case 175: // 83fdf6
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83fdf6, R); }
        fa = (eax & 0xff); fb = 0x6; fk = 0; // 83fdf6: cmp al, 6
        if (fa !== fb) { pc = 373; break out; } // 83fdf8: jne 0x840a81
        { pc = 176; continue; }
      case 176: // 83fdfe
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83fdfe, R); }
        eax = m.s32((ebp + 0x8 /*arg0*/) >>> 0); // 83fdfe: mov eax, dword ptr [ebp + 8]
        fr = (m.u8((eax + 0x24) >>> 0) & 0x1) & 0xff; fk = 8; // 83fe01: test byte ptr [eax + 0x24], 1
        if (fr === 0) { pc = 179; continue; } // 83fe05: je 0x83fe2c
        { pc = 177; continue; }
      case 177: // 83fe07
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83fe07, R); }
        eax = m.s32((esi + 0x39) >>> 0); // 83fe07: mov eax, dword ptr [esi + 0x39]
        fr = (eax & eax) | 0; fk = 10; // 83fe0a: test eax, eax
        if (fr === 0) { pc = 373; break out; } // 83fe0c: je 0x840a81
        { pc = 178; continue; }
      case 178: // 83fe12
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83fe12, R); }
        ecx = m.s32((ebp + 0xc /*arg1*/) >>> 0); // 83fe12: mov ecx, dword ptr [ebp + 0xc]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 83fe15: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 83fe17: push esi
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 83fe18: push ecx
        ecx = m.s32(0xde1f54); // 83fe19: mov ecx, dword ptr [0xde1f54]
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x8d0040, CV12); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 83fe1f: call 0x8d0040
        fr = (eax & eax) | 0; fk = 10; // 83fe24: test eax, eax
        if (fr === 0) { pc = 373; break out; } // 83fe26: je 0x840a81
        { pc = 179; continue; }
      case 179: // 83fe2c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83fe2c, R); }
        edx = m.s32((ebp + 0x8 /*arg0*/) >>> 0); // 83fe2c: mov edx, dword ptr [ebp + 8]
        fr = (m.u8((edx + 0x24) >>> 0) & 0x1) & 0xff; fk = 8; // 83fe2f: test byte ptr [edx + 0x24], 1
        if (fr === 0) { pc = 187; continue; } // 83fe33: je 0x83fec2
        { pc = 180; continue; }
      case 180: // 83fe39
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83fe39, R); }
        ecx = m.s32(0xae1050 /*CONTRACT_MANAGER*/); // 83fe39: mov ecx, dword ptr [0xae1050]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 83fe3f: push esi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x4cf5a0, CV6); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 83fe40: call 0x4cf5a0
        fr = (eax & eax) | 0; fk = 10; // 83fe45: test eax, eax
        m.w32(0xae1080 /*LAST_CONTRACT*/, eax); // 83fe47: mov dword ptr [0xae1080], eax
        if (fr === 0) { pc = 187; continue; } // 83fe4c: je 0x83fec2
        { pc = 181; continue; }
      case 181: // 83fe4e
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83fe4e, R); }
        eax = m.s32((eax + 0x4) >>> 0); // 83fe4e: mov eax, dword ptr [eax + 4]
        edx = m.s32(0xae23b4 /*CLUBS*/); // 83fe51: mov edx, dword ptr [0xae23b4]
        edx = ((edx + eax) | 0) | 0; // 83fe57: add edx, eax
        ecx = (((eax + eax * 8) | 0)) | 0; // 83fe59: lea ecx, [eax + eax*8]
        ecx = (ecx << 4) | 0; // 83fe5c: shl ecx, 4
        ecx = ((ecx + eax) | 0) | 0; // 83fe5f: add ecx, eax
        eax = (((edx + ecx * 4) | 0)) | 0; // 83fe61: lea eax, [edx + ecx*4]
        fr = (eax & eax) | 0; fk = 10; // 83fe64: test eax, eax
        if (fr === 0) { pc = 187; continue; } // 83fe66: je 0x83fec2
        { pc = 182; continue; }
      case 182: // 83fe68
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83fe68, R); }
        ecx = m.s32(0xae1050 /*CONTRACT_MANAGER*/); // 83fe68: mov ecx, dword ptr [0xae1050]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 83fe6e: push esi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x4cf5a0, CV6); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 83fe6f: call 0x4cf5a0
        fr = (eax & eax) | 0; fk = 10; // 83fe74: test eax, eax
        m.w32(0xae1080 /*LAST_CONTRACT*/, eax); // 83fe76: mov dword ptr [0xae1080], eax
        if (fr === 0) { pc = 184; continue; } // 83fe7b: je 0x83fe95
        { pc = 183; continue; }
      case 183: // 83fe7d
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83fe7d, R); }
        eax = m.s32((eax + 0x4) >>> 0); // 83fe7d: mov eax, dword ptr [eax + 4]
        edx = m.s32(0xae23b4 /*CLUBS*/); // 83fe80: mov edx, dword ptr [0xae23b4]
        ecx = (((eax + eax * 8) | 0)) | 0; // 83fe86: lea ecx, [eax + eax*8]
        ecx = (ecx << 4) | 0; // 83fe89: shl ecx, 4
        ecx = ((ecx + eax) | 0) | 0; // 83fe8c: add ecx, eax
        edx = ((edx + eax) | 0) | 0; // 83fe8e: add edx, eax
        eax = (((edx + ecx * 4) | 0)) | 0; // 83fe90: lea eax, [edx + ecx*4]
        { pc = 185; continue; } // 83fe93: jmp 0x83fe97
      case 184: // 83fe95
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83fe95, R); }
        eax = 0; // 83fe95: xor eax, eax
        { pc = 185; continue; }
      case 185: // 83fe97
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83fe97, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 83fe97: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 83fe99: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x1); // 83fe9b: push 1
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 83fe9d: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 83fe9f: push eax
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x600a50, CV4); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 83fea0: call 0x600a50
        esp = ((esp + 0x14) | 0) | 0; // 83fea5: add esp, 0x14
        fr = (eax & eax) | 0; fk = 10; // 83fea8: test eax, eax
        if (fr === 0) { pc = 187; continue; } // 83feaa: je 0x83fec2
        { pc = 186; continue; }
      case 186: // 83feac
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83feac, R); }
        ecx = m.s32(0xae1050 /*CONTRACT_MANAGER*/); // 83feac: mov ecx, dword ptr [0xae1050]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 83feb2: push esi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x4cf5a0, CV6); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 83feb3: call 0x4cf5a0
        fr = (m.u8((eax + 0x4e) >>> 0) & 0x2) & 0xff; fk = 8; // 83feb8: test byte ptr [eax + 0x4e], 2
        if (fr === 0) { pc = 373; break out; } // 83febc: je 0x840a81
        { pc = 187; continue; }
      case 187: // 83fec2
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83fec2, R); }
        ecx = m.s32(0xde1f54); // 83fec2: mov ecx, dword ptr [0xde1f54]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 83fec8: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 83feca: push esi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x8cca10, CV2); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 83fecb: call 0x8cca10
        fr = (eax & eax) | 0; fk = 10; // 83fed0: test eax, eax
        if (fr !== 0) { pc = 373; break out; } // 83fed2: jne 0x840a81
        { pc = 188; continue; }
      case 188: // 83fed8
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83fed8, R); }
        eax = m.s32((esp + 0x84 /*loc94*/) >>> 0); // 83fed8: mov eax, dword ptr [esp + 0x84]
        fr = (eax & eax) | 0; fk = 10; // 83fedf: test eax, eax
        if (fr !== 0) { pc = 229; break out; } // 83fee1: jne 0x8400da
        { pc = 189; continue; }
      case 189: // 83fee7
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83fee7, R); }
        ebx = m.s32((ebp + 0xc /*arg1*/) >>> 0); // 83fee7: mov ebx, dword ptr [ebp + 0xc]
        eax = m.s32((esi) >>> 0); // 83feea: mov eax, dword ptr [esi]
        ecx = m.s32((ebx) >>> 0); // 83feec: mov ecx, dword ptr [ebx]
        edi = (((eax + ecx) | 0)) | 0; // 83feee: lea edi, [eax + ecx]
        ecx = (((m.u16((esp + 0x28 /*locf0*/) >>> 0)) << 16 >> 16)) | 0; // 83fef1: movsx ecx, word ptr [esp + 0x28]
        eax = edi; // 83fef6: mov eax, edi
        edx = eax >> 31; // 83fef8: cdq
        { const d = ecx; if (d === 0) throw new Error("idiv 0"); if (edx === eax >> 31 && !(eax === -2147483648 && d === -1)) { const q = (eax / d) | 0; edx = (eax - Math.imul(q, d)) | 0; eax = q; } else { const n = (BigInt(edx) << 32n) | BigInt(eax >>> 0); const D = BigInt(d); eax = Number(BigInt.asIntN(32, n / D)); edx = Number(BigInt.asIntN(32, n % D)); } } // 83fef9: idiv ecx
        fr = (edx & edx) | 0; fk = 10; // 83fefb: test edx, edx
        if (fr === 0) { pc = 229; break out; } // 83fefd: je 0x8400da
        { pc = 190; continue; }
      case 190: // 83ff03
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83ff03, R); }
        ecx = m.s32((ebx + 0x53) >>> 0); // 83ff03: mov ecx, dword ptr [ebx + 0x53]
        eax = m.s32((esi + 0x1a) >>> 0); // 83ff06: mov eax, dword ptr [esi + 0x1a]
        fa = ecx; fb = eax; fk = 2; // 83ff09: cmp ecx, eax
        if (fa === fb) { pc = 217; continue; } // 83ff0b: je 0x840060
        { pc = 191; continue; }
      case 191: // 83ff11
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83ff11, R); }
        eax = (eax & -256) | (((m.u8((esi + 0x22) >>> 0)) & 0xff) << 0); // 83ff11: mov al, byte ptr [esi + 0x22]
        fr = ((eax & 0xff) & (eax & 0xff)) & 0xff; fk = 8; // 83ff14: test al, al
        if (fr !== 0) { pc = 217; continue; } // 83ff16: jne 0x840060
        { pc = 192; continue; }
      case 192: // 83ff1c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83ff1c, R); }
        eax = m.s32((esi + 0x39) >>> 0); // 83ff1c: mov eax, dword ptr [esi + 0x39]
        fr = (eax & eax) | 0; fk = 10; // 83ff1f: test eax, eax
        if (fr === 0) { pc = 194; continue; } // 83ff21: je 0x83ff2c
        { pc = 193; continue; }
      case 193: // 83ff23
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83ff23, R); }
        fa = m.s32((eax + 0x53) >>> 0); fb = ecx; fk = 2; // 83ff23: cmp dword ptr [eax + 0x53], ecx
        if (fa === fb) { pc = 217; continue; } // 83ff26: je 0x840060
        { pc = 194; continue; }
      case 194: // 83ff2c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83ff2c, R); }
        fa = m.u8((esi + 0x18) >>> 0); fb = 0x17; fk = 0; // 83ff2c: cmp byte ptr [esi + 0x18], 0x17
        if (((fa) << 24 >> 24) >= ((fb) << 24 >> 24)) { pc = 198; continue; } // 83ff30: jge 0x83ff55
        { pc = 195; continue; }
      case 195: // 83ff32
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83ff32, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x1); // 83ff32: push 1
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 83ff34: push ecx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 83ff35: push esi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x53d980, CV13); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 83ff36: call 0x53d980
        esp = ((esp + 0xc) | 0) | 0; // 83ff3b: add esp, 0xc
        fr = (eax & eax) | 0; fk = 10; // 83ff3e: test eax, eax
        if (fr === 0) { pc = 198; continue; } // 83ff40: je 0x83ff55
        { pc = 196; continue; }
      case 196: // 83ff42
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83ff42, R); }
        eax = m.s32((esi + 0x61) >>> 0); // 83ff42: mov eax, dword ptr [esi + 0x61]
        fr = (eax & eax) | 0; fk = 10; // 83ff45: test eax, eax
        if (fr === 0) { pc = 198; continue; } // 83ff47: je 0x83ff55
        { pc = 197; continue; }
      case 197: // 83ff49
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83ff49, R); }
        fa = m.u16((eax + 0xd) >>> 0); fb = 0xcb2; fk = 1; // 83ff49: cmp word ptr [eax + 0xd], 0xcb2
        if (((fa) << 16 >> 16) < ((fb) << 16 >> 16)) { pc = 373; break out; } // 83ff4f: jl 0x840a81
        { pc = 198; continue; }
      case 198: // 83ff55
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83ff55, R); }
        ecx = m.s32((ebp + 0xc /*arg1*/) >>> 0); // 83ff55: mov ecx, dword ptr [ebp + 0xc]
        edi = m.s32((ecx + 0x53) >>> 0); // 83ff58: mov edi, dword ptr [ecx + 0x53]
        fr = (edi & edi) | 0; fk = 10; // 83ff5b: test edi, edi
        if (fr === 0) { pc = 207; continue; } // 83ff5d: je 0x83ffa9
        { pc = 199; continue; }
      case 199: // 83ff5f
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83ff5f, R); }
        eax = m.s32((esi + 0x1a) >>> 0); // 83ff5f: mov eax, dword ptr [esi + 0x1a]
        fr = (eax & eax) | 0; fk = 10; // 83ff62: test eax, eax
        if (fr === 0) { pc = 207; continue; } // 83ff64: je 0x83ffa9
        { pc = 200; continue; }
      case 200: // 83ff66
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83ff66, R); }
        edx = (edx & -256) | (((m.u8((edi + 0x75) >>> 0)) & 0xff) << 0); // 83ff66: mov dl, byte ptr [edi + 0x75]
        ebx = (ebx & -256) | (((m.u8((eax + 0x75) >>> 0)) & 0xff) << 0); // 83ff69: mov bl, byte ptr [eax + 0x75]
        fa = (edx & 0xff); fb = (ebx & 0xff); fk = 0; // 83ff6c: cmp dl, bl
        if (fa === fb) { pc = 207; continue; } // 83ff6e: je 0x83ffa9
        { pc = 201; continue; }
      case 201: // 83ff70
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83ff70, R); }
        ecx = (ecx & -65536) | (((m.u16((ecx + 0x80) >>> 0)) & 0xffff) << 0); // 83ff70: mov cx, word ptr [ecx + 0x80]
        fa = (ecx & 0xffff); fb = 0xabe; fk = 1; // 83ff77: cmp cx, 0xabe
        if (((fa) << 16 >> 16) < ((fb) << 16 >> 16)) { pc = 373; break out; } // 83ff7c: jl 0x840a81
        { pc = 202; continue; }
      case 202: // 83ff82
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83ff82, R); }
        eax = m.s32((esi + 0x39) >>> 0); // 83ff82: mov eax, dword ptr [esi + 0x39]
        fr = (eax & eax) | 0; fk = 10; // 83ff85: test eax, eax
        if (fr === 0) { pc = 205; continue; } // 83ff87: je 0x83ff95
        { pc = 203; continue; }
      case 203: // 83ff89
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83ff89, R); }
        eax = m.s32((eax + 0x53) >>> 0); // 83ff89: mov eax, dword ptr [eax + 0x53]
        fr = (eax & eax) | 0; fk = 10; // 83ff8c: test eax, eax
        if (fr === 0) { pc = 207; continue; } // 83ff8e: je 0x83ffa9
        { pc = 204; continue; }
      case 204: // 83ff90
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83ff90, R); }
        fa = m.u8((eax + 0x75) >>> 0); fb = (edx & 0xff); fk = 0; // 83ff90: cmp byte ptr [eax + 0x75], dl
        if (fa === fb) { pc = 207; continue; } // 83ff93: je 0x83ffa9
        { pc = 205; continue; }
      case 205: // 83ff95
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83ff95, R); }
        fa = (ecx & 0xffff); fb = 0x109a; fk = 1; // 83ff95: cmp cx, 0x109a
        if (((fa) << 16 >> 16) >= ((fb) << 16 >> 16)) { pc = 207; continue; } // 83ff9a: jge 0x83ffa9
        { pc = 206; continue; }
      case 206: // 83ff9c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83ff9c, R); }
        fa = m.u8((edi + 0x85) >>> 0); fb = 0xc; fk = 0; // 83ff9c: cmp byte ptr [edi + 0x85], 0xc
        if (((fa) << 24 >> 24) < ((fb) << 24 >> 24)) { pc = 373; break out; } // 83ffa3: jl 0x840a81
        { pc = 207; continue; }
      case 207: // 83ffa9
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83ffa9, R); }
        edx = m.s32((ebp + 0x8 /*arg0*/) >>> 0); // 83ffa9: mov edx, dword ptr [ebp + 8]
        eax = (eax & -256) | (((m.u8((edx + 0x24) >>> 0)) & 0xff) << 0); // 83ffac: mov al, byte ptr [edx + 0x24]
        eax = (eax & -256) | (((((eax & 0xff) & 0x1e) & 0xff) & 0xff) << 0); // 83ffaf: and al, 0x1e
        fa = (eax & 0xff); fb = 0xa; fk = 0; // 83ffb1: cmp al, 0xa
        if (fa === fb) { pc = 213; continue; } // 83ffb3: je 0x84000e
        { pc = 208; continue; }
      case 208: // 83ffb5
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83ffb5, R); }
        fa = (eax & 0xff); fb = 0xc; fk = 0; // 83ffb5: cmp al, 0xc
        if (fa === fb) { pc = 213; continue; } // 83ffb7: je 0x84000e
        { pc = 209; continue; }
      case 209: // 83ffb9
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83ffb9, R); }
        eax = m.s32((esp + 0x14 /*loc104*/) >>> 0); // 83ffb9: mov eax, dword ptr [esp + 0x14]
        fr = (eax & eax) | 0; fk = 10; // 83ffbd: test eax, eax
        if (fr === 0) { pc = 211; continue; } // 83ffbf: je 0x83ffd0
        { pc = 210; continue; }
      case 210: // 83ffc1
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83ffc1, R); }
        eax = m.s32((esi + 0x61) >>> 0); // 83ffc1: mov eax, dword ptr [esi + 0x61]
        fa = m.u16((eax + 0xd) >>> 0); fb = 0xabe; fk = 1; // 83ffc4: cmp word ptr [eax + 0xd], 0xabe
        if (((fa) << 16 >> 16) < ((fb) << 16 >> 16)) { pc = 373; break out; } // 83ffca: jl 0x840a81
        { pc = 211; continue; }
      case 211: // 83ffd0
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x83ffd0, R); }
        eax = m.s32((esp + 0x14 /*loc104*/) >>> 0); // 83ffd0: mov eax, dword ptr [esp + 0x14]
        edx = m.s32((ebp + 0xc /*arg1*/) >>> 0); // 83ffd4: mov edx, dword ptr [ebp + 0xc]
        ecx = 0; // 83ffd7: xor ecx, ecx
        fr = (eax & eax) | 0; fk = 10; // 83ffd9: test eax, eax
        eax = m.s32((edx + 0xcf) >>> 0); // 83ffdb: mov eax, dword ptr [edx + 0xcf]
        ecx = (ecx & -256) | ((((fr === 0) ? 1 : 0) & 0xff) << 0); // 83ffe1: sete cl
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 83ffe4: push ecx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 83ffe5: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 83ffe6: push esi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x5407e0, CV5); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 83ffe7: call 0x5407e0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x7d0); // 83ffec: push 0x7d0
        edi = ((((eax & 0xffff)) << 16 >> 16)) | 0; // 83fff1: movsx edi, ax
        eax = R.c.rand(m.s32(esp >>> 0)) | 0; // 83fff4: call 0x90cfc0
        eax = ((eax + 0xcb2) | 0) | 0; // 83fff9: add eax, 0xcb2
        esp = ((esp + 0x10) | 0) | 0; // 83fffe: add esp, 0x10
        fa = edi; fb = eax; fk = 2; // 840001: cmp edi, eax
        if (fa >= fb) { pc = 229; break out; } // 840003: jge 0x8400da
        { pc = 212; continue; }
      case 212: // 840009
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x840009, R); }
        { pc = 373; break out; } // 840009: jmp 0x840a81
      case 213: // 84000e
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84000e, R); }
        eax = m.s32((esp + 0x14 /*loc104*/) >>> 0); // 84000e: mov eax, dword ptr [esp + 0x14]
        fr = (eax & eax) | 0; fk = 10; // 840012: test eax, eax
        if (fr === 0) { pc = 215; continue; } // 840014: je 0x840025
        { pc = 214; continue; }
      case 214: // 840016
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x840016, R); }
        ecx = m.s32((esi + 0x61) >>> 0); // 840016: mov ecx, dword ptr [esi + 0x61]
        fa = m.u16((ecx + 0xd) >>> 0); fb = 0x6d6; fk = 1; // 840019: cmp word ptr [ecx + 0xd], 0x6d6
        if (((fa) << 16 >> 16) < ((fb) << 16 >> 16)) { pc = 373; break out; } // 84001f: jl 0x840a81
        { pc = 215; continue; }
      case 215: // 840025
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x840025, R); }
        eax = m.s32((esp + 0x14 /*loc104*/) >>> 0); // 840025: mov eax, dword ptr [esp + 0x14]
        edx = 0; // 840029: xor edx, edx
        fr = (eax & eax) | 0; fk = 10; // 84002b: test eax, eax
        eax = m.s32((ebp + 0xc /*arg1*/) >>> 0); // 84002d: mov eax, dword ptr [ebp + 0xc]
        edx = (edx & -256) | ((((fr === 0) ? 1 : 0) & 0xff) << 0); // 840030: sete dl
        ecx = m.s32((eax + 0xcf) >>> 0); // 840033: mov ecx, dword ptr [eax + 0xcf]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 840039: push edx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 84003a: push ecx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 84003b: push esi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x5407e0, CV5); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 84003c: call 0x5407e0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x7d0); // 840041: push 0x7d0
        edi = ((((eax & 0xffff)) << 16 >> 16)) | 0; // 840046: movsx edi, ax
        eax = R.c.rand(m.s32(esp >>> 0)) | 0; // 840049: call 0x90cfc0
        eax = ((eax + 0xabe) | 0) | 0; // 84004e: add eax, 0xabe
        esp = ((esp + 0x10) | 0) | 0; // 840053: add esp, 0x10
        fa = edi; fb = eax; fk = 2; // 840056: cmp edi, eax
        if (fa < fb) { pc = 373; break out; } // 840058: jl 0x840a81
        { pc = 216; continue; }
      case 216: // 84005e
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84005e, R); }
        { pc = 229; break out; } // 84005e: jmp 0x8400da
      case 217: // 840060
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x840060, R); }
        eax = m.s32((esp + 0x14 /*loc104*/) >>> 0); // 840060: mov eax, dword ptr [esp + 0x14]
        fr = (eax & eax) | 0; fk = 10; // 840064: test eax, eax
        if (fr === 0) { pc = 232; break out; } // 840066: je 0x840112
        { pc = 218; continue; }
      case 218: // 84006c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84006c, R); }
        edx = m.s32((ebp + 0x8 /*arg0*/) >>> 0); // 84006c: mov edx, dword ptr [ebp + 8]
        fr = (m.u8((edx + 0x24) >>> 0) & 0x1) & 0xff; fk = 8; // 84006f: test byte ptr [edx + 0x24], 1
        if (fr !== 0) { pc = 229; break out; } // 840073: jne 0x8400da
        { pc = 219; continue; }
      case 219: // 840075
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x840075, R); }
        eax = m.s32((esi + 0x61) >>> 0); // 840075: mov eax, dword ptr [esi + 0x61]
        fr = (eax & eax) | 0; fk = 10; // 840078: test eax, eax
        if (fr === 0) { pc = 229; break out; } // 84007a: je 0x8400da
        { pc = 220; continue; }
      case 220: // 84007c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84007c, R); }
        ecx = 0xcb2; // 84007c: mov ecx, 0xcb2
        fa = m.u16((eax + 0x9) >>> 0); fb = (ecx & 0xffff); fk = 1; // 840081: cmp word ptr [eax + 9], cx
        if (((fa) << 16 >> 16) >= ((fb) << 16 >> 16)) { pc = 229; break out; } // 840085: jge 0x8400da
        { pc = 221; break out; }
      default: throw new Error(`f_83f3a0: blok ${pc}`);
    }
  }
  R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.lk = fk; R.la = fa; R.lb = fb; R.lr = fr;
  return pc;
}
function f_83f3a0_2(R: X86, pc: number): number {
  const m = R.m;
  let eax = R.eax, ebx = R.ebx, ecx = R.ecx, edx = R.edx, esi = R.esi, edi = R.edi, ebp = R.ebp, esp = R.esp;
  let fk = R.lk, fa = R.la, fb = R.lb, fr = R.lr;
  out: for (;;) {
    switch (pc) {
      case 221: // 840087
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x840087, R); }
        eax = m.s32((esi + 0x39) >>> 0); // 840087: mov eax, dword ptr [esi + 0x39]
        fr = (eax & eax) | 0; fk = 10; // 84008a: test eax, eax
        if (fr === 0) { pc = 223; continue; } // 84008c: je 0x840097
        { pc = 222; continue; }
      case 222: // 84008e
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84008e, R); }
        fa = m.u16((eax + 0x80) >>> 0); fb = (ecx & 0xffff); fk = 1; // 84008e: cmp word ptr [eax + 0x80], cx
        if (((fa) << 16 >> 16) >= ((fb) << 16 >> 16)) { pc = 229; continue; } // 840095: jge 0x8400da
        { pc = 223; continue; }
      case 223: // 840097
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x840097, R); }
        fa = m.u8((esi + 0x18) >>> 0); fb = 0x14; fk = 0; // 840097: cmp byte ptr [esi + 0x18], 0x14
        if (((fa) << 24 >> 24) >= ((fb) << 24 >> 24)) { pc = 229; continue; } // 84009b: jge 0x8400da
        { pc = 224; continue; }
      case 224: // 84009d
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84009d, R); }
        eax = m.s32((ebx + 0xcf) >>> 0); // 84009d: mov eax, dword ptr [ebx + 0xcf]
        fr = (eax & eax) | 0; fk = 10; // 8400a3: test eax, eax
        if (fr === 0) { pc = 228; continue; } // 8400a5: je 0x8400c8
        { pc = 225; continue; }
      case 225: // 8400a7
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8400a7, R); }
        eax = m.s32((eax + 0x69) >>> 0); // 8400a7: mov eax, dword ptr [eax + 0x69]
        fr = (eax & eax) | 0; fk = 10; // 8400aa: test eax, eax
        if (fr === 0) { pc = 228; continue; } // 8400ac: je 0x8400c8
        { pc = 226; continue; }
      case 226: // 8400ae
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8400ae, R); }
        eax = (((m.u8((eax + 0x22) >>> 0)) << 24 >> 24)) | 0; // 8400ae: movsx eax, byte ptr [eax + 0x22]
        ecx = 0x19; // 8400b2: mov ecx, 0x19
        ecx = ((ecx - eax) | 0) | 0; // 8400b7: sub ecx, eax
        eax = edi; // 8400b9: mov eax, edi
        edx = eax >> 31; // 8400bb: cdq
        { const d = ecx; if (d === 0) throw new Error("idiv 0"); if (edx === eax >> 31 && !(eax === -2147483648 && d === -1)) { const q = (eax / d) | 0; edx = (eax - Math.imul(q, d)) | 0; eax = q; } else { const n = (BigInt(edx) << 32n) | BigInt(eax >>> 0); const D = BigInt(d); eax = Number(BigInt.asIntN(32, n / D)); edx = Number(BigInt.asIntN(32, n % D)); } } // 8400bc: idiv ecx
        fr = (edx & edx) | 0; fk = 10; // 8400be: test edx, edx
        if (fr !== 0) { pc = 373; break out; } // 8400c0: jne 0x840a81
        { pc = 227; continue; }
      case 227: // 8400c6
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8400c6, R); }
        { pc = 229; continue; } // 8400c6: jmp 0x8400da
      case 228: // 8400c8
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8400c8, R); }
        eax = edi; // 8400c8: mov eax, edi
        ecx = 0xf; // 8400ca: mov ecx, 0xf
        edx = eax >> 31; // 8400cf: cdq
        { const d = ecx; if (d === 0) throw new Error("idiv 0"); if (edx === eax >> 31 && !(eax === -2147483648 && d === -1)) { const q = (eax / d) | 0; edx = (eax - Math.imul(q, d)) | 0; eax = q; } else { const n = (BigInt(edx) << 32n) | BigInt(eax >>> 0); const D = BigInt(d); eax = Number(BigInt.asIntN(32, n / D)); edx = Number(BigInt.asIntN(32, n % D)); } } // 8400d0: idiv ecx
        fr = (edx & edx) | 0; fk = 10; // 8400d2: test edx, edx
        if (fr !== 0) { pc = 373; break out; } // 8400d4: jne 0x840a81
        { pc = 229; continue; }
      case 229: // 8400da
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8400da, R); }
        eax = m.s32((esp + 0x14 /*loc104*/) >>> 0); // 8400da: mov eax, dword ptr [esp + 0x14]
        fr = (eax & eax) | 0; fk = 10; // 8400de: test eax, eax
        if (fr === 0) { pc = 231; continue; } // 8400e0: je 0x84010f
        { pc = 230; continue; }
      case 230: // 8400e2
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8400e2, R); }
        edx = m.s32((esp + 0x58 /*locc0*/) >>> 0); // 8400e2: mov edx, dword ptr [esp + 0x58]
        ecx = m.s32((ebp + 0x8 /*arg0*/) >>> 0); // 8400e6: mov ecx, dword ptr [ebp + 8]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x1); // 8400e9: push 1
        eax = (((esp + 0x30) | 0)) | 0; // 8400eb: lea eax, [esp + 0x30]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 8400ef: push edx
        edx = m.s32((ebp + 0xc /*arg1*/) >>> 0); // 8400f0: mov edx, dword ptr [ebp + 0xc]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 8400f3: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 8400f4: push ecx
        ecx = m.s32((esp + 0x20 /*loc108*/) >>> 0); // 8400f5: mov ecx, dword ptr [esp + 0x20]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 8400f9: push esi
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 8400fa: push edx
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x840d80, CV14); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 8400fb: call 0x840d80
        ecx = m.s32((esp + 0x2c /*locec*/) >>> 0); // 840100: mov ecx, dword ptr [esp + 0x2c]
        edx = eax >> 31; // 840104: cdq
        m.w32((esp + 0x18 /*loc100*/) >>> 0, eax); // 840105: mov dword ptr [esp + 0x18], eax
        m.w32((esp + 0x1c /*locfc*/) >>> 0, edx); // 840109: mov dword ptr [esp + 0x1c], edx
        { pc = 233; continue; } // 84010d: jmp 0x84013e
      case 231: // 84010f
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84010f, R); }
        ebx = m.s32((ebp + 0xc /*arg1*/) >>> 0); // 84010f: mov ebx, dword ptr [ebp + 0xc]
        { pc = 232; continue; }
      case 232: // 840112
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x840112, R); }
        eax = m.s32((ebp + 0x8 /*arg0*/) >>> 0); // 840112: mov eax, dword ptr [ebp + 8]
        edx = m.s32((ebx + 0xcf) >>> 0); // 840115: mov edx, dword ptr [ebx + 0xcf]
        ecx = (ecx & -256) | (((m.u8((eax) >>> 0)) & 0xff) << 0); // 84011b: mov cl, byte ptr [eax]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 84011d: push ecx
        ecx = m.s32(0xb67a44); // 84011e: mov ecx, dword ptr [0xb67a44]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 840124: push edx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebx); // 840125: push ebx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 840126: push esi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x69d1b0, CV15); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 840127: call 0x69d1b0
        ecx = eax; // 84012c: mov ecx, eax
        m.w32((esp + 0x2c /*locec*/) >>> 0, ecx); // 84012e: mov dword ptr [esp + 0x2c], ecx
        eax = m.s32((esi + 0x52) >>> 0); // 840132: mov eax, dword ptr [esi + 0x52]
        edx = eax >> 31; // 840135: cdq
        m.w32((esp + 0x18 /*loc100*/) >>> 0, eax); // 840136: mov dword ptr [esp + 0x18], eax
        m.w32((esp + 0x1c /*locfc*/) >>> 0, edx); // 84013a: mov dword ptr [esp + 0x1c], edx
        { pc = 233; continue; }
      case 233: // 84013e
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84013e, R); }
        fa = ecx; fb = m.s32((esp + 0x68 /*locb0*/) >>> 0); fk = 2; // 84013e: cmp ecx, dword ptr [esp + 0x68]
        if (fa < fb) { pc = 373; break out; } // 840142: jl 0x840a81
        { pc = 234; continue; }
      case 234: // 840148
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x840148, R); }
        eax = m.s32((esp + 0x58 /*locc0*/) >>> 0); // 840148: mov eax, dword ptr [esp + 0x58]
        eax = ((eax + -10000) | 0) | 0; // 84014c: add eax, 0xffffd8f0
        fa = ecx; fb = eax; fk = 2; // 840151: cmp ecx, eax
        if (fa < fb) { pc = 373; break out; } // 840153: jl 0x840a81
        { pc = 235; continue; }
      case 235: // 840159
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x840159, R); }
        ecx = m.s32((ebp + 0x8 /*arg0*/) >>> 0); // 840159: mov ecx, dword ptr [ebp + 8]
        eax = (eax & -256) | (((m.u8((ecx + 0x24) >>> 0)) & 0xff) << 0); // 84015c: mov al, byte ptr [ecx + 0x24]
        fr = ((eax & 0xff) & 0x1) & 0xff; fk = 8; eax = (eax & -256) | (((fr) & 0xff) << 0); // 84015f: and al, 1
        if (fr !== 0) { pc = 309; continue; } // 840161: jne 0x840586
        { pc = 236; continue; }
      case 236: // 840167
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x840167, R); }
        ecx = m.s32(0xae1050 /*CONTRACT_MANAGER*/); // 840167: mov ecx, dword ptr [0xae1050]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 84016d: push esi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x4cf5a0, CV6); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 84016e: call 0x4cf5a0
        fr = (eax & eax) | 0; fk = 10; // 840173: test eax, eax
        m.w32(0xae1080 /*LAST_CONTRACT*/, eax); // 840175: mov dword ptr [0xae1080], eax
        if (fr === 0) { pc = 238; continue; } // 84017a: je 0x840194
        { pc = 237; continue; }
      case 237: // 84017c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84017c, R); }
        eax = m.s32((eax + 0x4) >>> 0); // 84017c: mov eax, dword ptr [eax + 4]
        ecx = m.s32(0xae23b4 /*CLUBS*/); // 84017f: mov ecx, dword ptr [0xae23b4]
        edx = (((eax + eax * 8) | 0)) | 0; // 840185: lea edx, [eax + eax*8]
        edx = (edx << 4) | 0; // 840188: shl edx, 4
        edx = ((edx + eax) | 0) | 0; // 84018b: add edx, eax
        ecx = ((ecx + eax) | 0) | 0; // 84018d: add ecx, eax
        edi = (((ecx + edx * 4) | 0)) | 0; // 84018f: lea edi, [ecx + edx*4]
        { pc = 239; continue; } // 840192: jmp 0x840196
      case 238: // 840194
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x840194, R); }
        edi = 0; // 840194: xor edi, edi
        { pc = 239; continue; }
      case 239: // 840196
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x840196, R); }
        ebx = m.s32((esp + 0x14 /*loc104*/) >>> 0); // 840196: mov ebx, dword ptr [esp + 0x14]
        fr = (ebx & ebx) | 0; fk = 10; // 84019a: test ebx, ebx
        if (fr === 0) { pc = 255; continue; } // 84019c: je 0x84025f
        { pc = 240; continue; }
      case 240: // 8401a2
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8401a2, R); }
        fr = (edi & edi) | 0; fk = 10; // 8401a2: test edi, edi
        if (fr === 0) { pc = 255; continue; } // 8401a4: je 0x84025f
        { pc = 241; continue; }
      case 241: // 8401aa
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8401aa, R); }
        ecx = m.s32(0xae2a38); // 8401aa: mov ecx, dword ptr [0xae2a38]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edi); // 8401b0: push edi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x5a0590, CV9); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 8401b1: call 0x5a0590
        fr = (eax & eax) | 0; fk = 10; // 8401b6: test eax, eax
        if (fr === 0) { pc = 255; continue; } // 8401b8: je 0x84025f
        { pc = 242; continue; }
      case 242: // 8401be
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8401be, R); }
        ecx = m.s32(0xae2a38); // 8401be: mov ecx, dword ptr [0xae2a38]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edi); // 8401c4: push edi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x5a0590, CV9); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 8401c5: call 0x5a0590
        fa = m.u8((eax + 0x165) >>> 0); fb = 0x1; fk = 0; // 8401ca: cmp byte ptr [eax + 0x165], 1
        if (fa !== fb) { pc = 255; continue; } // 8401d1: jne 0x84025f
        { pc = 243; continue; }
      case 243: // 8401d7
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8401d7, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 8401d7: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 8401d9: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x1); // 8401db: push 1
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 8401dd: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edi); // 8401df: push edi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x600a50, CV4); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 8401e0: call 0x600a50
        esp = ((esp + 0x14) | 0) | 0; // 8401e5: add esp, 0x14
        fr = (eax & eax) | 0; fk = 10; // 8401e8: test eax, eax
        if (fr === 0) { pc = 249; continue; } // 8401ea: je 0x840234
        { pc = 244; continue; }
      case 244: // 8401ec
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8401ec, R); }
        ecx = m.s32(0xae1050 /*CONTRACT_MANAGER*/); // 8401ec: mov ecx, dword ptr [0xae1050]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 8401f2: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, -1); // 8401f4: push -1
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 8401f6: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edi); // 8401f8: push edi
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 8401f9: push esi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x4d0c60, CV16); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 8401fa: call 0x4d0c60
        ecx = m.s32((esp + 0x1c /*locfc*/) >>> 0); // 8401ff: mov ecx, dword ptr [esp + 0x1c]
        edx = eax >> 31; // 840203: cdq
        fa = ecx; fb = edx; fk = 2; // 840204: cmp ecx, edx
        if (fa > fb) { pc = 248; continue; } // 840206: jg 0x84021a
        { pc = 245; continue; }
      case 245: // 840208
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x840208, R); }
        if (CC(12, fk, fa, fb, fr)) { pc = 247; continue; } // 840208: jl 0x840210
        { pc = 246; continue; }
      case 246: // 84020a
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84020a, R); }
        fa = m.s32((esp + 0x18 /*loc100*/) >>> 0); fb = eax; fk = 2; // 84020a: cmp dword ptr [esp + 0x18], eax
        if ((fa >>> 0) >= (fb >>> 0)) { pc = 248; continue; } // 84020e: jae 0x84021a
        { pc = 247; continue; }
      case 247: // 840210
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x840210, R); }
        eax = m.s32((esp + 0x18 /*loc100*/) >>> 0); // 840210: mov eax, dword ptr [esp + 0x18]
        m.w32((esp + 0x60 /*locb8*/) >>> 0, ecx); // 840214: mov dword ptr [esp + 0x60], ecx
        { pc = 254; continue; } // 840218: jmp 0x840256
      case 248: // 84021a
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84021a, R); }
        ecx = m.s32(0xae1050 /*CONTRACT_MANAGER*/); // 84021a: mov ecx, dword ptr [0xae1050]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 840220: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, -1); // 840222: push -1
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 840224: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edi); // 840226: push edi
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 840227: push esi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x4d0c60, CV16); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 840228: call 0x4d0c60
        edx = eax >> 31; // 84022d: cdq
        m.w32((esp + 0x60 /*locb8*/) >>> 0, edx); // 84022e: mov dword ptr [esp + 0x60], edx
        { pc = 254; continue; } // 840232: jmp 0x840256
      case 249: // 840234
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x840234, R); }
        eax = m.s32((esi + 0x52) >>> 0); // 840234: mov eax, dword ptr [esi + 0x52]
        ecx = m.s32((esp + 0x1c /*locfc*/) >>> 0); // 840237: mov ecx, dword ptr [esp + 0x1c]
        edx = eax >> 31; // 84023b: cdq
        fa = ecx; fb = edx; fk = 2; // 84023c: cmp ecx, edx
        if (fa > fb) { pc = 253; continue; } // 84023e: jg 0x840252
        { pc = 250; continue; }
      case 250: // 840240
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x840240, R); }
        if (CC(12, fk, fa, fb, fr)) { pc = 252; continue; } // 840240: jl 0x840248
        { pc = 251; continue; }
      case 251: // 840242
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x840242, R); }
        fa = m.s32((esp + 0x18 /*loc100*/) >>> 0); fb = eax; fk = 2; // 840242: cmp dword ptr [esp + 0x18], eax
        if ((fa >>> 0) >= (fb >>> 0)) { pc = 253; continue; } // 840246: jae 0x840252
        { pc = 252; continue; }
      case 252: // 840248
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x840248, R); }
        eax = m.s32((esp + 0x18 /*loc100*/) >>> 0); // 840248: mov eax, dword ptr [esp + 0x18]
        m.w32((esp + 0x60 /*locb8*/) >>> 0, ecx); // 84024c: mov dword ptr [esp + 0x60], ecx
        { pc = 254; continue; } // 840250: jmp 0x840256
      case 253: // 840252
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x840252, R); }
        m.w32((esp + 0x60 /*locb8*/) >>> 0, edx); // 840252: mov dword ptr [esp + 0x60], edx
        { pc = 254; continue; }
      case 254: // 840256
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x840256, R); }
        edx = eax >> 31; // 840256: cdq
        m.w32((esp + 0x18 /*loc100*/) >>> 0, eax); // 840257: mov dword ptr [esp + 0x18], eax
        m.w32((esp + 0x1c /*locfc*/) >>> 0, edx); // 84025b: mov dword ptr [esp + 0x1c], edx
        { pc = 255; continue; }
      case 255: // 84025f
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84025f, R); }
        eax = m.s32((esp + 0x34 /*loce4*/) >>> 0); // 84025f: mov eax, dword ptr [esp + 0x34]
        fr = (eax & eax) | 0; fk = 10; // 840263: test eax, eax
        if (fr !== 0) { pc = 257; continue; } // 840265: jne 0x840277
        { pc = 256; continue; }
      case 256: // 840267
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x840267, R); }
        ecx = m.s32(0xae1050 /*CONTRACT_MANAGER*/); // 840267: mov ecx, dword ptr [0xae1050]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 84026d: push esi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x4cf5a0, CV6); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 84026e: call 0x4cf5a0
        m.w32((esp + 0x34 /*loce4*/) >>> 0, eax); // 840273: mov dword ptr [esp + 0x34], eax
        { pc = 257; continue; }
      case 257: // 840277
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x840277, R); }
        fr = (ebx & ebx) | 0; fk = 10; // 840277: test ebx, ebx
        if (fr === 0) { pc = 260; continue; } // 840279: je 0x8402a4
        { pc = 258; continue; }
      case 258: // 84027b
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84027b, R); }
        ebx = m.s32((ebp + 0xc /*arg1*/) >>> 0); // 84027b: mov ebx, dword ptr [ebp + 0xc]
        eax = m.s32((esp + 0x34 /*loce4*/) >>> 0); // 84027e: mov eax, dword ptr [esp + 0x34]
        ecx = m.s32((ebp + 0x8 /*arg0*/) >>> 0); // 840282: mov ecx, dword ptr [ebp + 8]
        edx = (((esp + 0x7c) | 0)) | 0; // 840285: lea edx, [esp + 0x7c]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 840289: push edx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebx); // 84028a: push ebx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 84028b: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 84028c: push ecx
        ecx = m.s32((esp + 0x20 /*loc108*/) >>> 0); // 84028d: mov ecx, dword ptr [esp + 0x20]
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x84b6f0, CV15); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 840291: call 0x84b6f0
        fr = (eax & eax) | 0; fk = 10; // 840296: test eax, eax
        if (fr === 0) { pc = 261; continue; } // 840298: je 0x8402a7
        { pc = 259; continue; }
      case 259: // 84029a
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84029a, R); }
        m.w32((esp + 0x44 /*locd4*/) >>> 0, 0x1); // 84029a: mov dword ptr [esp + 0x44], 1
        { pc = 262; continue; } // 8402a2: jmp 0x8402af
      case 260: // 8402a4
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8402a4, R); }
        ebx = m.s32((ebp + 0xc /*arg1*/) >>> 0); // 8402a4: mov ebx, dword ptr [ebp + 0xc]
        { pc = 261; continue; }
      case 261: // 8402a7
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8402a7, R); }
        m.w32((esp + 0x44 /*locd4*/) >>> 0, 0x0); // 8402a7: mov dword ptr [esp + 0x44], 0
        { pc = 262; continue; }
      case 262: // 8402af
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8402af, R); }
        fr = (edi & edi) | 0; fk = 10; // 8402af: test edi, edi
        if (fr === 0) { pc = 269; continue; } // 8402b1: je 0x840307
        { pc = 263; continue; }
      case 263: // 8402b3
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8402b3, R); }
        eax = m.s32((esp + 0x44 /*locd4*/) >>> 0); // 8402b3: mov eax, dword ptr [esp + 0x44]
        fr = (eax & eax) | 0; fk = 10; // 8402b7: test eax, eax
        if (fr !== 0) { pc = 269; continue; } // 8402b9: jne 0x840307
        { pc = 264; continue; }
      case 264: // 8402bb
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8402bb, R); }
        eax = m.s32((esp + 0x14 /*loc104*/) >>> 0); // 8402bb: mov eax, dword ptr [esp + 0x14]
        fr = (eax & eax) | 0; fk = 10; // 8402bf: test eax, eax
        if (fr !== 0) { pc = 266; continue; } // 8402c1: jne 0x8402c8
        { pc = 265; continue; }
      case 265: // 8402c3
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8402c3, R); }
        edi = m.s32((esi + 0x52) >>> 0); // 8402c3: mov edi, dword ptr [esi + 0x52]
        { pc = 270; continue; } // 8402c6: jmp 0x840309
      case 266: // 8402c8
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8402c8, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 8402c8: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 8402ca: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x1); // 8402cc: push 1
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 8402ce: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edi); // 8402d0: push edi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x600a50, CV4); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 8402d1: call 0x600a50
        esp = ((esp + 0x14) | 0) | 0; // 8402d6: add esp, 0x14
        fr = (eax & eax) | 0; fk = 10; // 8402d9: test eax, eax
        if (fr === 0) { pc = 268; continue; } // 8402db: je 0x8402ef
        { pc = 267; continue; }
      case 267: // 8402dd
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8402dd, R); }
        ecx = m.s32(0xae1050 /*CONTRACT_MANAGER*/); // 8402dd: mov ecx, dword ptr [0xae1050]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 8402e3: push esi
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebx); // 8402e4: push ebx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edi); // 8402e5: push edi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x4d42d0, CV12); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 8402e6: call 0x4d42d0
        edi = eax; // 8402eb: mov edi, eax
        { pc = 270; continue; } // 8402ed: jmp 0x840309
      case 268: // 8402ef
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8402ef, R); }
        ecx = m.s32(0xae1050 /*CONTRACT_MANAGER*/); // 8402ef: mov ecx, dword ptr [0xae1050]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x1); // 8402f5: push 1
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x1); // 8402f7: push 1
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 8402f9: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 8402fb: push esi
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebx); // 8402fc: push ebx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edi); // 8402fd: push edi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x4d1600, CV14); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 8402fe: call 0x4d1600
        edi = eax; // 840303: mov edi, eax
        { pc = 270; continue; } // 840305: jmp 0x840309
      case 269: // 840307
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x840307, R); }
        edi = 0; // 840307: xor edi, edi
        { pc = 270; continue; }
      case 270: // 840309
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x840309, R); }
        eax = m.s32((esp + 0x7c /*loc9c*/) >>> 0); // 840309: mov eax, dword ptr [esp + 0x7c]
        m.w32((esp + 0x34 /*loce4*/) >>> 0, edi); // 84030d: mov dword ptr [esp + 0x34], edi
        fr = (eax & eax) | 0; fk = 10; // 840311: test eax, eax
        if (fr === 0) { pc = 274; continue; } // 840313: je 0x840327
        { pc = 271; continue; }
      case 271: // 840315
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x840315, R); }
        ecx = m.s32((esp + 0x44 /*locd4*/) >>> 0); // 840315: mov ecx, dword ptr [esp + 0x44]
        fr = (ecx & ecx) | 0; fk = 10; // 840319: test ecx, ecx
        if (fr === 0) { pc = 274; continue; } // 84031b: je 0x840327
        { pc = 272; continue; }
      case 272: // 84031d
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84031d, R); }
        fa = eax; fb = edi; fk = 2; // 84031d: cmp eax, edi
        if (fa >= fb) { pc = 274; continue; } // 84031f: jge 0x840327
        { pc = 273; continue; }
      case 273: // 840321
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x840321, R); }
        edi = eax; // 840321: mov edi, eax
        m.w32((esp + 0x34 /*loce4*/) >>> 0, edi); // 840323: mov dword ptr [esp + 0x34], edi
        { pc = 274; continue; }
      case 274: // 840327
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x840327, R); }
        eax = m.s32((esp + 0x14 /*loc104*/) >>> 0); // 840327: mov eax, dword ptr [esp + 0x14]
        fr = (eax & eax) | 0; fk = 10; // 84032b: test eax, eax
        if (fr === 0) { pc = 297; continue; } // 84032d: je 0x8404ad
        { pc = 275; continue; }
      case 275: // 840333
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x840333, R); }
        ecx = m.s32(0xae1050 /*CONTRACT_MANAGER*/); // 840333: mov ecx, dword ptr [0xae1050]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 840339: push esi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x4cf5a0, CV6); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 84033a: call 0x4cf5a0
        fr = (eax & eax) | 0; fk = 10; // 84033f: test eax, eax
        m.w32(0xae1080 /*LAST_CONTRACT*/, eax); // 840341: mov dword ptr [0xae1080], eax
        if (fr === 0) { pc = 297; continue; } // 840346: je 0x8404ad
        { pc = 276; continue; }
      case 276: // 84034c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84034c, R); }
        eax = m.s32((eax + 0x4) >>> 0); // 84034c: mov eax, dword ptr [eax + 4]
        ecx = m.s32(0xae23b4 /*CLUBS*/); // 84034f: mov ecx, dword ptr [0xae23b4]
        ecx = ((ecx + eax) | 0) | 0; // 840355: add ecx, eax
        edx = (((eax + eax * 8) | 0)) | 0; // 840357: lea edx, [eax + eax*8]
        edx = (edx << 4) | 0; // 84035a: shl edx, 4
        edx = ((edx + eax) | 0) | 0; // 84035d: add edx, eax
        eax = (((ecx + edx * 4) | 0)) | 0; // 84035f: lea eax, [ecx + edx*4]
        fr = (eax & eax) | 0; fk = 10; // 840362: test eax, eax
        if (fr === 0) { pc = 297; continue; } // 840364: je 0x8404ad
        { pc = 277; continue; }
      case 277: // 84036a
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84036a, R); }
        eax = m.s32((esp + 0x44 /*locd4*/) >>> 0); // 84036a: mov eax, dword ptr [esp + 0x44]
        fr = (eax & eax) | 0; fk = 10; // 84036e: test eax, eax
        if (fr !== 0) { pc = 297; continue; } // 840370: jne 0x8404ad
        { pc = 278; continue; }
      case 278: // 840376
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x840376, R); }
        eax = m.s32((esp + 0x34 /*loce4*/) >>> 0); // 840376: mov eax, dword ptr [esp + 0x34]
        ecx = m.s32((esp + 0x1c /*locfc*/) >>> 0); // 84037a: mov ecx, dword ptr [esp + 0x1c]
        edx = eax >> 31; // 84037e: cdq
        edi = edx; // 84037f: mov edi, edx
        m.w32((esp + 0x24 /*locf4*/) >>> 0, 0x0); // 840381: mov dword ptr [esp + 0x24], 0
        fa = edi; fb = ecx; fk = 2; // 840389: cmp edi, ecx
        ebx = eax; // 84038b: mov ebx, eax
        if (fa < fb) { pc = 292; continue; } // 84038d: jl 0x840452
        { pc = 279; continue; }
      case 279: // 840393
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x840393, R); }
        if (CC(15, fk, fa, fb, fr)) { pc = 281; continue; } // 840393: jg 0x84039f
        { pc = 280; continue; }
      case 280: // 840395
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x840395, R); }
        fa = ebx; fb = m.s32((esp + 0x18 /*loc100*/) >>> 0); fk = 2; // 840395: cmp ebx, dword ptr [esp + 0x18]
        if ((fa >>> 0) <= (fb >>> 0)) { pc = 292; continue; } // 840399: jbe 0x840452
        { pc = 281; continue; }
      case 281: // 84039f
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84039f, R); }
        edx = m.s32((ebp + 0x8 /*arg0*/) >>> 0); // 84039f: mov edx, dword ptr [ebp + 8]
        eax = (eax & -256) | (((m.u8((edx + 0x24) >>> 0)) & 0xff) << 0); // 8403a2: mov al, byte ptr [edx + 0x24]
        eax = (eax & -256) | (((((eax & 0xff) & 0x1e) & 0xff) & 0xff) << 0); // 8403a5: and al, 0x1e
        fa = (eax & 0xff); fb = 0xa; fk = 0; // 8403a7: cmp al, 0xa
        if (fa === fb) { pc = 284; continue; } // 8403a9: je 0x8403bd
        { pc = 282; continue; }
      case 282: // 8403ab
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8403ab, R); }
        fa = (eax & 0xff); fb = 0x8; fk = 0; // 8403ab: cmp al, 8
        if (fa !== fb) { pc = 292; continue; } // 8403ad: jne 0x840452
        { pc = 283; continue; }
      case 283: // 8403b3
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8403b3, R); }
        fa = m.u8((esi + 0x18) >>> 0); fb = 0x1c; fk = 0; // 8403b3: cmp byte ptr [esi + 0x18], 0x1c
        if (((fa) << 24 >> 24) >= ((fb) << 24 >> 24)) { pc = 292; continue; } // 8403b7: jge 0x840452
        { pc = 284; continue; }
      case 284: // 8403bd
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8403bd, R); }
        eax = m.s32((ebp + 0xc /*arg1*/) >>> 0); // 8403bd: mov eax, dword ptr [ebp + 0xc]
        edx = (((m.u16((eax + 0x80) >>> 0)) << 16 >> 16)) | 0; // 8403c0: movsx edx, word ptr [eax + 0x80]
        m.w32((esp + 0x24 /*locf4*/) >>> 0, edx); // 8403c7: mov dword ptr [esp + 0x24], edx
        R.fpush(R.m.s32(((esp + 0x24) | 0) >>> 0)); // 8403cb: fild dword ptr [esp + 0x24]
        R.st[0] = R.st[0] * 7.692307692307693e-05; // 8403cf: fmul qword ptr [0x96f8a0]
        R.st[0] = R.st[0] + 0.5; // 8403d5: fadd qword ptr [0x968968]
        R.fpush(R.i64(((esp + 0x18) | 0))); // 8403db: fild qword ptr [esp + 0x18]
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 8403df: fmulp st(1)
        R.fpush(2500000.0); // 8403e1: fld qword ptr [0x96a650]
        R.fcom(R.st[0], R.st[1]); R.fpop(); // 8403e7: fcomp st(1)
        eax = (eax & -65536) | R.sw(); // 8403e9: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x1) & 0xff; fk = 8; // 8403eb: test ah, 1
        if (fr === 0) { pc = 286; continue; } // 8403ee: je 0x8403f8
        { pc = 285; continue; }
      case 285: // 8403f0
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8403f0, R); }
        R.fpush(2500000.0); // 8403f0: fld qword ptr [0x96a650]
        { pc = 287; continue; } // 8403f6: jmp 0x8403fa
      case 286: // 8403f8
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8403f8, R); }
        R.fpush(R.st[0]); // 8403f8: fld st(0)
        { pc = 287; continue; }
      case 287: // 8403fa
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8403fa, R); }
        edx = m.s32((esp + 0x18 /*loc100*/) >>> 0); // 8403fa: mov edx, dword ptr [esp + 0x18]
        eax = ebx; // 8403fe: mov eax, ebx
        fa = eax; fb = edx; fk = 2; eax = ((fa - fb) | 0) | 0; // 840400: sub eax, edx
        edx = edi; // 840402: mov edx, edi
        { const c = ((fa >>> 0) < (fb >>> 0)) ? 1 : 0; edx = (R.sub((edx >>> 0), (ecx >>> 0), 32, c)) | 0; fr = RAWF(R); fk = 20; } // 840404: sbb edx, ecx
        m.w32((esp + 0xa0 /*loc78*/) >>> 0, eax); // 840406: mov dword ptr [esp + 0xa0], eax
        m.w32((esp + 0xa4 /*loc74*/) >>> 0, edx); // 84040d: mov dword ptr [esp + 0xa4], edx
        R.fpush(R.i64(((esp + 0xa0) | 0))); // 840414: fild qword ptr [esp + 0xa0]
        R.m.wf64(((esp + 0x5c) | 0) >>> 0, R.st[0]); // 84041b: fst qword ptr [esp + 0x5c]
        R.fcom(R.st[0], R.st[1]); R.fpop(); // 84041f: fcomp st(1)
        eax = (eax & -65536) | R.sw(); // 840421: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x1) & 0xff; fk = 8; // 840423: test ah, 1
        R.fpop(); // 840426: fstp st(0)
        if (fr === 0) { pc = 289; continue; } // 840428: je 0x840432
        { pc = 288; continue; }
      case 288: // 84042a
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84042a, R); }
        R.fpop(); // 84042a: fstp st(0)
        R.fpush(R.f64(((esp + 0x5c) | 0))); // 84042c: fld qword ptr [esp + 0x5c]
        { pc = 291; continue; } // 840430: jmp 0x840449
      case 289: // 840432
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x840432, R); }
        R.fpush(2500000.0); // 840432: fld qword ptr [0x96a650]
        R.fcom(R.st[0], R.st[1]); R.fpop(); // 840438: fcomp st(1)
        eax = (eax & -65536) | R.sw(); // 84043a: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x1) & 0xff; fk = 8; // 84043c: test ah, 1
        if (fr === 0) { pc = 291; continue; } // 84043f: je 0x840449
        { pc = 290; continue; }
      case 290: // 840441
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x840441, R); }
        R.fpop(); // 840441: fstp st(0)
        R.fpush(2500000.0); // 840443: fld qword ptr [0x96a650]
        { pc = 291; continue; }
      case 291: // 840449
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x840449, R); }
        R.ftol(); eax = R.eax; edx = R.edx; // 840449: call 0x945640
        m.w32((esp + 0x24 /*locf4*/) >>> 0, eax); // 84044e: mov dword ptr [esp + 0x24], eax
        { pc = 292; continue; }
      case 292: // 840452
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x840452, R); }
        ecx = m.s32(0xae1050 /*CONTRACT_MANAGER*/); // 840452: mov ecx, dword ptr [0xae1050]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 840458: push esi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x4cf5a0, CV6); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 840459: call 0x4cf5a0
        fr = (eax & eax) | 0; fk = 10; // 84045e: test eax, eax
        m.w32(0xae1080 /*LAST_CONTRACT*/, eax); // 840460: mov dword ptr [0xae1080], eax
        if (fr === 0) { pc = 294; continue; } // 840465: je 0x84047f
        { pc = 293; continue; }
      case 293: // 840467
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x840467, R); }
        eax = m.s32((eax + 0x4) >>> 0); // 840467: mov eax, dword ptr [eax + 4]
        edx = m.s32(0xae23b4 /*CLUBS*/); // 84046a: mov edx, dword ptr [0xae23b4]
        ecx = (((eax + eax * 8) | 0)) | 0; // 840470: lea ecx, [eax + eax*8]
        ecx = (ecx << 4) | 0; // 840473: shl ecx, 4
        ecx = ((ecx + eax) | 0) | 0; // 840476: add ecx, eax
        edx = ((edx + eax) | 0) | 0; // 840478: add edx, eax
        ecx = (((edx + ecx * 4) | 0)) | 0; // 84047a: lea ecx, [edx + ecx*4]
        { pc = 295; continue; } // 84047d: jmp 0x840481
      case 294: // 84047f
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84047f, R); }
        ecx = 0; // 84047f: xor ecx, ecx
        { pc = 295; continue; }
      case 295: // 840481
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x840481, R); }
        eax = m.s32((ebp + 0xc /*arg1*/) >>> 0); // 840481: mov eax, dword ptr [ebp + 0xc]
        edx = m.s32((esp + 0x18 /*loc100*/) >>> 0); // 840484: mov edx, dword ptr [esp + 0x18]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 840488: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edi); // 84048a: push edi
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebx); // 84048b: push ebx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 84048c: push eax
        eax = m.s32((esp + 0x34 /*locf4*/) >>> 0); // 84048d: mov eax, dword ptr [esp + 0x34]
        eax = ((eax + edx) | 0) | 0; // 840491: add eax, edx
        edx = eax >> 31; // 840493: cdq
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 840494: push edx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 840495: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 840496: push esi
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 840497: push ecx
        ecx = m.s32((esp + 0x30 /*loc108*/) >>> 0); // 840498: mov ecx, dword ptr [esp + 0x30]
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x84af00, CV17); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 84049c: call 0x84af00
        fa = (eax & 0xff); fb = 0x2; fk = 0; // 8404a1: cmp al, 2
        if (fa === fb) { pc = 373; break out; } // 8404a3: je 0x840a81
        { pc = 296; continue; }
      case 296: // 8404a9
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8404a9, R); }
        edi = m.s32((esp + 0x34 /*loce4*/) >>> 0); // 8404a9: mov edi, dword ptr [esp + 0x34]
        { pc = 297; continue; }
      case 297: // 8404ad
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8404ad, R); }
        eax = m.s32((esp + 0x94 /*loc84*/) >>> 0); // 8404ad: mov eax, dword ptr [esp + 0x94]
        fa = eax; fb = -1; fk = 2; // 8404b4: cmp eax, -1
        if (fa === fb) { pc = 299; continue; } // 8404b7: je 0x8404c1
        { pc = 298; continue; }
      case 298: // 8404b9
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8404b9, R); }
        fa = edi; fb = eax; fk = 2; // 8404b9: cmp edi, eax
        if (fa > fb) { pc = 373; break out; } // 8404bb: jg 0x840a81
        { pc = 299; continue; }
      case 299: // 8404c1
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8404c1, R); }
        eax = m.s32((esp + 0x14 /*loc104*/) >>> 0); // 8404c1: mov eax, dword ptr [esp + 0x14]
        fr = (eax & eax) | 0; fk = 10; // 8404c5: test eax, eax
        if (fr === 0) { pc = 315; continue; } // 8404c7: je 0x84060e
        { pc = 300; continue; }
      case 300: // 8404cd
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8404cd, R); }
        ecx = m.s32((esp + 0x1c /*locfc*/) >>> 0); // 8404cd: mov ecx, dword ptr [esp + 0x1c]
        eax = edi; // 8404d1: mov eax, edi
        edi = m.s32((esp + 0x18 /*loc100*/) >>> 0); // 8404d3: mov edi, dword ptr [esp + 0x18]
        edx = eax >> 31; // 8404d7: cdq
        fa = eax; fb = edi; fk = 2; eax = ((fa - fb) | 0) | 0; // 8404d8: sub eax, edi
        { const c = ((fa >>> 0) < (fb >>> 0)) ? 1 : 0; edx = (R.sub((edx >>> 0), (ecx >>> 0), 32, c)) | 0; fr = RAWF(R); fk = 20; } // 8404da: sbb edx, ecx
        m.w32((esp + 0x98 /*loc80*/) >>> 0, eax); // 8404dc: mov dword ptr [esp + 0x98], eax
        m.w32((esp + 0x9c /*loc7c*/) >>> 0, edx); // 8404e3: mov dword ptr [esp + 0x9c], edx
        R.fpush(R.i64(((esp + 0x98) | 0))); // 8404ea: fild qword ptr [esp + 0x98]
        R.fpush(R.m.s32(((esp + 0x20) | 0) >>> 0)); // 8404f1: fild dword ptr [esp + 0x20]
        R.st[0] = R.st[0] * R.f64(((esp + 0x6c) | 0)); // 8404f5: fmul qword ptr [esp + 0x6c]
        R.st[1] = R.st[1] / R.st[0]; R.fpop(); // 8404f9: fdivp st(1)
        R.st[0] = 1.0 - R.st[0]; // 8404fb: fsubr qword ptr [0x967890]
        R.fcom(R.st[0], 1.0); // 840501: fcom qword ptr [0x967890]
        eax = (eax & -65536) | R.sw(); // 840507: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x41) & 0xff; fk = 8; // 840509: test ah, 0x41
        if (fr !== 0) { pc = 302; continue; } // 84050c: jne 0x84051a
        { pc = 301; continue; }
      case 301: // 84050e
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84050e, R); }
        R.st[0] = R.st[0] * 0.3333333333333333; // 84050e: fmul qword ptr [0x968a80]
        R.st[0] = R.st[0] + 0.67; // 840514: fadd qword ptr [0x968f80]
        { pc = 302; continue; }
      case 302: // 84051a
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84051a, R); }
        R.fpush(0.01); // 84051a: fld qword ptr [0x967898]
        R.fcom(R.st[0], R.st[1]); R.fpop(); // 840520: fcomp st(1)
        eax = (eax & -65536) | R.sw(); // 840522: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x41) & 0xff; fk = 8; // 840524: test ah, 0x41
        if (fr !== 0) { pc = 304; continue; } // 840527: jne 0x840533
        { pc = 303; continue; }
      case 303: // 840529
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x840529, R); }
        R.fpop(); // 840529: fstp st(0)
        R.fpush(0.01); // 84052b: fld qword ptr [0x967898]
        { pc = 306; continue; } // 840531: jmp 0x84054a
      case 304: // 840533
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x840533, R); }
        R.fpush(3.0); // 840533: fld qword ptr [0x968930]
        R.fcom(R.st[0], R.st[1]); R.fpop(); // 840539: fcomp st(1)
        eax = (eax & -65536) | R.sw(); // 84053b: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x1) & 0xff; fk = 8; // 84053d: test ah, 1
        if (fr === 0) { pc = 306; continue; } // 840540: je 0x84054a
        { pc = 305; continue; }
      case 305: // 840542
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x840542, R); }
        R.fpop(); // 840542: fstp st(0)
        R.fpush(3.0); // 840544: fld qword ptr [0x968930]
        { pc = 306; continue; }
      case 306: // 84054a
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84054a, R); }
        R.fpush(R.m.s32(((esp + 0x2c) | 0) >>> 0)); // 84054a: fild dword ptr [esp + 0x2c]
        R.st[0] = R.st[0] * R.st[1]; // 84054e: fmul st(1)
        R.ftol(); eax = R.eax; edx = R.edx; // 840550: call 0x945640
        ecx = m.s32(0xb63d28); // 840555: mov ecx, dword ptr [0xb63d28]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 84055b: push esi
        R.fpop(); // 84055c: fstp st(0)
        m.w32((esp + 0x30 /*locec*/) >>> 0, eax); // 84055e: mov dword ptr [esp + 0x30], eax
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x62ed70, CV9); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 840562: call 0x62ed70
        fr = (eax & eax) | 0; fk = 10; // 840567: test eax, eax
        if (fr === 0) { pc = 313; continue; } // 840569: je 0x8405ea
        { pc = 307; continue; }
      case 307: // 84056b
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84056b, R); }
        eax = (eax & -65536) | (((m.u16((eax + 0x2c) >>> 0)) & 0xffff) << 0); // 84056b: mov ax, word ptr [eax + 0x2c]
        fa = (eax & 0xffff); fb = 0xf; fk = 1; // 84056f: cmp ax, 0xf
        if (((fa) << 16 >> 16) <= ((fb) << 16 >> 16)) { pc = 313; continue; } // 840573: jle 0x8405ea
        { pc = 308; continue; }
      case 308: // 840575
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x840575, R); }
        eax = ((((eax & 0xffff)) << 16 >> 16)) | 0; // 840575: movsx eax, ax
        eax = ((eax + -15) | 0) | 0; // 840578: add eax, -0xf
        ecx = eax; // 84057b: mov ecx, eax
        ecx = (Math.imul(eax, ecx)) | 0; // 84057d: imul ecx, eax
        m.w32((esp + 0x2c /*locec*/) >>> 0, (m.s32((esp + 0x2c /*locec*/) >>> 0) - ecx) | 0); // 840580: sub dword ptr [esp + 0x2c], ecx
        { pc = 313; continue; } // 840584: jmp 0x8405ea
      case 309: // 840586
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x840586, R); }
        edx = m.s32((ebp + 0xc /*arg1*/) >>> 0); // 840586: mov edx, dword ptr [ebp + 0xc]
        ecx = m.s32((esp + 0x18 /*loc100*/) >>> 0); // 840589: mov ecx, dword ptr [esp + 0x18]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 84058d: push eax
        eax = m.s32((esp + 0x20 /*locfc*/) >>> 0); // 84058e: mov eax, dword ptr [esp + 0x20]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, -1); // 840592: push -1
        esp = (esp - 4) | 0; m.w32(esp >>> 0, -1); // 840594: push -1
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 840596: push edx
        edx = m.s32((esi + 0x39) >>> 0); // 840597: mov edx, dword ptr [esi + 0x39]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 84059a: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 84059b: push ecx
        ecx = m.s32((esp + 0x28 /*loc108*/) >>> 0); // 84059c: mov ecx, dword ptr [esp + 0x28]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 8405a0: push esi
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 8405a1: push edx
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x84af00, CV17); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 8405a2: call 0x84af00
        fa = (eax & 0xff); fb = 0x2; fk = 0; // 8405a7: cmp al, 2
        if (fa === fb) { pc = 373; break out; } // 8405a9: je 0x840a81
        { pc = 310; continue; }
      case 310: // 8405af
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8405af, R); }
        ecx = m.s32(0xb63d28); // 8405af: mov ecx, dword ptr [0xb63d28]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 8405b5: push esi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x62ed70, CV9); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 8405b6: call 0x62ed70
        fr = (eax & eax) | 0; fk = 10; // 8405bb: test eax, eax
        if (fr === 0) { pc = 313; continue; } // 8405bd: je 0x8405ea
        { pc = 311; continue; }
      case 311: // 8405bf
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8405bf, R); }
        eax = (eax & -65536) | (((m.u16((eax + 0x2c) >>> 0)) & 0xffff) << 0); // 8405bf: mov ax, word ptr [eax + 0x2c]
        fa = (eax & 0xffff); fb = 0xa; fk = 1; // 8405c3: cmp ax, 0xa
        if (((fa) << 16 >> 16) <= ((fb) << 16 >> 16)) { pc = 313; continue; } // 8405c7: jle 0x8405ea
        { pc = 312; continue; }
      case 312: // 8405c9
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8405c9, R); }
        ecx = ((((eax & 0xffff)) << 16 >> 16)) | 0; // 8405c9: movsx ecx, ax
        eax = 0xa; // 8405cc: mov eax, 0xa
        eax = ((eax - ecx) | 0) | 0; // 8405d1: sub eax, ecx
        ecx = ((ecx + -10) | 0) | 0; // 8405d3: add ecx, -0xa
        eax = (Math.imul(ecx, eax)) | 0; // 8405d6: imul eax, ecx
        ecx = (((eax + eax * 2) | 0)) | 0; // 8405d9: lea ecx, [eax + eax*2]
        edx = (((eax + ecx * 8) | 0)) | 0; // 8405dc: lea edx, [eax + ecx*8]
        eax = m.s32((esp + 0x2c /*locec*/) >>> 0); // 8405df: mov eax, dword ptr [esp + 0x2c]
        ecx = (((eax + edx * 8) | 0)) | 0; // 8405e3: lea ecx, [eax + edx*8]
        m.w32((esp + 0x2c /*locec*/) >>> 0, ecx); // 8405e6: mov dword ptr [esp + 0x2c], ecx
        { pc = 313; continue; }
      case 313: // 8405ea
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8405ea, R); }
        eax = m.s32((esp + 0x14 /*loc104*/) >>> 0); // 8405ea: mov eax, dword ptr [esp + 0x14]
        fr = (eax & eax) | 0; fk = 10; // 8405ee: test eax, eax
        if (fr === 0) { pc = 315; continue; } // 8405f0: je 0x84060e
        { pc = 314; continue; }
      case 314: // 8405f2
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8405f2, R); }
        edx = m.s32((ebp + 0xc /*arg1*/) >>> 0); // 8405f2: mov edx, dword ptr [ebp + 0xc]
        ecx = m.s32(0xde1f54); // 8405f5: mov ecx, dword ptr [0xde1f54]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 8405fb: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 8405fd: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 8405ff: push edx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 840600: push esi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x8ce990, CV11); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 840601: call 0x8ce990
        fr = (eax & eax) | 0; fk = 10; // 840606: test eax, eax
        if (fr === 0) { pc = 373; break out; } // 840608: je 0x840a81
        { pc = 315; continue; }
      case 315: // 84060e
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84060e, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x11); // 84060e: push 0x11
        eax = R.c.rand(m.s32(esp >>> 0)) | 0; // 840610: call 0x90cfc0
        eax = ((eax + 0x5c) | 0) | 0; // 840615: add eax, 0x5c
        esp = ((esp + 0x4) | 0) | 0; // 840618: add esp, 4
        m.w32((esp + 0x24 /*locf4*/) >>> 0, eax); // 84061b: mov dword ptr [esp + 0x24], eax
        R.fpush(R.m.s32(((esp + 0x24) | 0) >>> 0)); // 84061f: fild dword ptr [esp + 0x24]
        R.st[0] = R.st[0] * 0.01; // 840623: fmul qword ptr [0x967898]
        R.st[0] = R.st[0] * R.m.s32(((esp + 0x2c) | 0) >>> 0); // 840629: fimul dword ptr [esp + 0x2c]
        R.ftol(); eax = R.eax; edx = R.edx; // 84062d: call 0x945640
        ecx = m.s32((esp + 0x58 /*locc0*/) >>> 0); // 840632: mov ecx, dword ptr [esp + 0x58]
        m.w32((esp + 0x2c /*locec*/) >>> 0, eax); // 840636: mov dword ptr [esp + 0x2c], eax
        fa = eax; fb = ecx; fk = 2; // 84063a: cmp eax, ecx
        if (fa <= fb) { pc = 358; break out; } // 84063c: jle 0x84094e
        { pc = 316; continue; }
      case 316: // 840642
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x840642, R); }
        eax = m.s32((esp + 0x14 /*loc104*/) >>> 0); // 840642: mov eax, dword ptr [esp + 0x14]
        fr = (eax & eax) | 0; fk = 10; // 840646: test eax, eax
        if (fr === 0) { pc = 318; continue; } // 840648: je 0x84066f
        { pc = 317; continue; }
      case 317: // 84064a
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84064a, R); }
        edi = m.s32((ebp + 0x8 /*arg0*/) >>> 0); // 84064a: mov edi, dword ptr [ebp + 8]
        ebx = m.s32((ebp + 0xc /*arg1*/) >>> 0); // 84064d: mov ebx, dword ptr [ebp + 0xc]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 840650: push 0
        eax = (eax & -256) | (((m.u8((edi + 0x24) >>> 0)) & 0xff) << 0); // 840652: mov al, byte ptr [edi + 0x24]
        ecx = (ecx & -256) | ((((eax & 0xff)) & 0xff) << 0); // 840655: mov cl, al
        eax = (eax & -256) | (((((eax & 0xff) & 0x1) & 0xff) & 0xff) << 0); // 840657: and al, 1
        ecx = (ecx & -256) | ((((ecx & 0xff) >>> 1) & 0xff) << 0); // 840659: shr cl, 1
        ecx = (ecx & -256) | (((((ecx & 0xff) & 0xf) & 0xff) & 0xff) << 0); // 84065b: and cl, 0xf
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 84065e: push ecx
        ecx = m.s32((esp + 0x18 /*loc108*/) >>> 0); // 84065f: mov ecx, dword ptr [esp + 0x18]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 840663: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x1); // 840664: push 1
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebx); // 840666: push ebx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 840667: push esi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x846920, CV18); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 840668: call 0x846920
        { pc = 319; continue; } // 84066d: jmp 0x840687
      case 318: // 84066f
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84066f, R); }
        edi = m.s32((ebp + 0x8 /*arg0*/) >>> 0); // 84066f: mov edi, dword ptr [ebp + 8]
        ebx = m.s32((ebp + 0xc /*arg1*/) >>> 0); // 840672: mov ebx, dword ptr [ebp + 0xc]
        ecx = m.s32((esp + 0x10 /*loc108*/) >>> 0); // 840675: mov ecx, dword ptr [esp + 0x10]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 840679: push 0
        edx = (edx & -256) | (((m.u8((edi) >>> 0)) & 0xff) << 0); // 84067b: mov dl, byte ptr [edi]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 84067d: push edx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x1); // 84067e: push 1
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebx); // 840680: push ebx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 840681: push esi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x844780, CV19); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 840682: call 0x844780
        { pc = 319; continue; }
      case 319: // 840687
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x840687, R); }
        eax = (eax & -256) | (((m.u8((edi + 0x24) >>> 0)) & 0xff) << 0); // 840687: mov al, byte ptr [edi + 0x24]
        R.m.wf64(((esp + 0x34) | 0) >>> 0, R.st[0]); R.fpop(); // 84068a: fstp qword ptr [esp + 0x34]
        fr = ((eax & 0xff) & 0x1) & 0xff; fk = 8; // 84068e: test al, 1
        if (fr !== 0) { pc = 330; break out; } // 840690: jne 0x8407a2
        { pc = 320; continue; }
      case 320: // 840696
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x840696, R); }
        eax = m.s32((esp + 0x14 /*loc104*/) >>> 0); // 840696: mov eax, dword ptr [esp + 0x14]
        fr = (eax & eax) | 0; fk = 10; // 84069a: test eax, eax
        if (fr === 0) { pc = 330; break out; } // 84069c: je 0x8407a2
        { pc = 321; break out; }
      default: throw new Error(`f_83f3a0: blok ${pc}`);
    }
  }
  R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.lk = fk; R.la = fa; R.lb = fb; R.lr = fr;
  return pc;
}
function f_83f3a0_3(R: X86, pc: number): number {
  const m = R.m;
  let eax = R.eax, ebx = R.ebx, ecx = R.ecx, edx = R.edx, esi = R.esi, edi = R.edi, ebp = R.ebp, esp = R.esp;
  let fk = R.lk, fa = R.la, fb = R.lb, fr = R.lr;
  out: for (;;) {
    switch (pc) {
      case 321: // 8406a2
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8406a2, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x14); // 8406a2: push 0x14
        eax = R.c.rand(m.s32(esp >>> 0)) | 0; // 8406a4: call 0x90cfc0
        m.w32((esp + 0x28 /*locf4*/) >>> 0, eax); // 8406a9: mov dword ptr [esp + 0x28], eax
        esp = ((esp + 0x4) | 0) | 0; // 8406ad: add esp, 4
        R.fpush(R.m.s32(((esp + 0x24) | 0) >>> 0)); // 8406b0: fild dword ptr [esp + 0x24]
        R.st[0] = R.st[0] * 0.1; // 8406b4: fmul qword ptr [0x967880]
        R.st[0] = 3.15 - R.st[0]; // 8406ba: fsubr qword ptr [0x968e58]
        R.fcom(R.st[0], R.f64(((esp + 0x34) | 0))); R.fpop(); // 8406c0: fcomp qword ptr [esp + 0x34]
        eax = (eax & -65536) | R.sw(); // 8406c4: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x41) & 0xff; fk = 8; // 8406c6: test ah, 0x41
        if (fr === 0) { pc = 330; continue; } // 8406c9: je 0x8407a2
        { pc = 322; continue; }
      case 322: // 8406cf
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8406cf, R); }
        eax = m.s32((esi + 0x61) >>> 0); // 8406cf: mov eax, dword ptr [esi + 0x61]
        ecx = (((m.u16((eax + 0xb) >>> 0)) << 16 >> 16)) | 0; // 8406d2: movsx ecx, word ptr [eax + 0xb]
        eax = 0x1b4e81b5; // 8406d6: mov eax, 0x1b4e81b5
        { const p = BigInt(eax) * BigInt(ecx); eax = Number(BigInt.asIntN(32, p)); edx = Number(BigInt.asIntN(32, p >> 32n));  } // 8406db: imul ecx
        edx = (edx >> 4) | 0; // 8406dd: sar edx, 4
        ecx = edx; // 8406e0: mov ecx, edx
        eax = 0x4f; // 8406e2: mov eax, 0x4f
        ecx = ((ecx >>> 31) | 0) | 0; // 8406e7: shr ecx, 0x1f
        edx = ((edx + ecx) | 0) | 0; // 8406ea: add edx, ecx
        eax = ((eax - edx) | 0) | 0; // 8406ec: sub eax, edx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 8406ee: push eax
        eax = R.c.rand(m.s32(esp >>> 0)) | 0; // 8406ef: call 0x90cfc0
        esp = ((esp + 0x4) | 0) | 0; // 8406f4: add esp, 4
        fr = (eax & eax) | 0; fk = 10; // 8406f7: test eax, eax
        if (fr !== 0) { pc = 330; continue; } // 8406f9: jne 0x8407a2
        { pc = 323; continue; }
      case 323: // 8406ff
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8406ff, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x7d0); // 8406ff: push 0x7d0
        eax = R.c.rand(m.s32(esp >>> 0)) | 0; // 840704: call 0x90cfc0
        ecx = m.s32((esi + 0x61) >>> 0); // 840709: mov ecx, dword ptr [esi + 0x61]
        eax = ((eax + 0x1388) | 0) | 0; // 84070c: add eax, 0x1388
        esp = ((esp + 0x4) | 0) | 0; // 840711: add esp, 4
        edx = (((m.u16((ecx + 0xb) >>> 0)) << 16 >> 16)) | 0; // 840714: movsx edx, word ptr [ecx + 0xb]
        fa = edx; fb = eax; fk = 2; // 840718: cmp edx, eax
        if (fa > fb) { pc = 326; continue; } // 84071a: jg 0x840738
        { pc = 324; continue; }
      case 324: // 84071c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84071c, R); }
        eax = m.s32((esi + 0x39) >>> 0); // 84071c: mov eax, dword ptr [esi + 0x39]
        fr = (eax & eax) | 0; fk = 10; // 84071f: test eax, eax
        if (fr === 0) { pc = 330; continue; } // 840721: je 0x8407a2
        { pc = 325; continue; }
      case 325: // 840723
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x840723, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 840723: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 840725: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x1); // 840727: push 1
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 840729: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 84072b: push eax
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x600a50, CV4); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 84072c: call 0x600a50
        esp = ((esp + 0x14) | 0) | 0; // 840731: add esp, 0x14
        fr = (eax & eax) | 0; fk = 10; // 840734: test eax, eax
        if (fr === 0) { pc = 330; continue; } // 840736: je 0x8407a2
        { pc = 326; continue; }
      case 326: // 840738
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x840738, R); }
        ecx = m.s32((esp + 0x44 /*locd4*/) >>> 0); // 840738: mov ecx, dword ptr [esp + 0x44]
        eax = 0; // 84073c: xor eax, eax
        fa = ecx; fb = eax; fk = 2; // 84073e: cmp ecx, eax
        if (fa === fb) { pc = 328; continue; } // 840740: je 0x84074c
        { pc = 327; continue; }
      case 327: // 840742
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x840742, R); }
        m.w32((esp + 0x18 /*loc100*/) >>> 0, eax); // 840742: mov dword ptr [esp + 0x18], eax
        m.w32((esp + 0x1c /*locfc*/) >>> 0, eax); // 840746: mov dword ptr [esp + 0x1c], eax
        { pc = 329; continue; } // 84074a: jmp 0x84078a
      case 328: // 84074c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84074c, R); }
        R.fpush(R.i64(((esp + 0x18) | 0))); // 84074c: fild qword ptr [esp + 0x18]
        R.m.wf64(((esp + 0x5c) | 0) >>> 0, R.st[0]); // 840750: fst qword ptr [esp + 0x5c]
        R.st[0] = R.st[0] * 1.25; // 840754: fmul qword ptr [0x968928]
        R.ftol(); eax = R.eax; edx = R.edx; // 84075a: call 0x945640
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 84075f: push eax
        eax = R.c.rand(m.s32(esp >>> 0)) | 0; // 840760: call 0x90cfc0
        m.w32((esp + 0x28 /*locf4*/) >>> 0, eax); // 840765: mov dword ptr [esp + 0x28], eax
        esp = ((esp + 0x4) | 0) | 0; // 840769: add esp, 4
        R.fpush(R.m.s32(((esp + 0x24) | 0) >>> 0)); // 84076c: fild dword ptr [esp + 0x24]
        R.fpush(R.f64(((esp + 0x5c) | 0))); // 840770: fld qword ptr [esp + 0x5c]
        R.st[0] = R.st[0] * 0.75; // 840774: fmul qword ptr [0x969040]
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 84077a: faddp st(1)
        R.ftol(); eax = R.eax; edx = R.edx; // 84077c: call 0x945640
        edx = eax >> 31; // 840781: cdq
        m.w32((esp + 0x18 /*loc100*/) >>> 0, eax); // 840782: mov dword ptr [esp + 0x18], eax
        m.w32((esp + 0x1c /*locfc*/) >>> 0, edx); // 840786: mov dword ptr [esp + 0x1c], edx
        { pc = 329; continue; }
      case 329: // 84078a
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84078a, R); }
        ecx = m.s32((esp + 0x38 /*loce0*/) >>> 0); // 84078a: mov ecx, dword ptr [esp + 0x38]
        edx = m.s32((esp + 0x34 /*loce4*/) >>> 0); // 84078e: mov edx, dword ptr [esp + 0x34]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 840792: push ecx
        ecx = m.s32(0xb6b7c8); // 840793: mov ecx, dword ptr [0xb6b7c8]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 840799: push edx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 84079a: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebx); // 84079b: push ebx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 84079c: push esi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x754740, CV20); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 84079d: call 0x754740
        { pc = 330; continue; }
      case 330: // 8407a2
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8407a2, R); }
        R.fpush(R.f64(((esp + 0x34) | 0))); // 8407a2: fld qword ptr [esp + 0x34]
        R.fcom(R.st[0], 3.15); R.fpop(); // 8407a6: fcomp qword ptr [0x968e58]
        eax = (eax & -65536) | R.sw(); // 8407ac: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x1) & 0xff; fk = 8; // 8407ae: test ah, 1
        if (fr !== 0) { pc = 358; continue; } // 8407b1: jne 0x84094e
        { pc = 331; continue; }
      case 331: // 8407b7
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8407b7, R); }
        eax = m.s32((ebp + 0x8 /*arg0*/) >>> 0); // 8407b7: mov eax, dword ptr [ebp + 8]
        ebx = (ebx & -256) | (((m.u8((eax + 0x24) >>> 0)) & 0xff) << 0); // 8407ba: mov bl, byte ptr [eax + 0x24]
        fr = ((ebx & 0xff) & 0x1) & 0xff; fk = 8; // 8407bd: test bl, 1
        if (fr !== 0) { pc = 357; continue; } // 8407c0: jne 0x84093f
        { pc = 332; continue; }
      case 332: // 8407c6
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8407c6, R); }
        eax = m.s32((esp + 0x14 /*loc104*/) >>> 0); // 8407c6: mov eax, dword ptr [esp + 0x14]
        fr = (eax & eax) | 0; fk = 10; // 8407ca: test eax, eax
        if (fr === 0) { pc = 357; continue; } // 8407cc: je 0x84093f
        { pc = 333; continue; }
      case 333: // 8407d2
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8407d2, R); }
        ecx = m.s32((ebp + 0xc /*arg1*/) >>> 0); // 8407d2: mov ecx, dword ptr [ebp + 0xc]
        edi = m.s32((esp + 0x1c /*locfc*/) >>> 0); // 8407d5: mov edi, dword ptr [esp + 0x1c]
        ecx = (((m.u16((ecx + 0x80) >>> 0)) << 16 >> 16)) | 0; // 8407d9: movsx ecx, word ptr [ecx + 0x80]
        edx = (((ecx + ecx * 2) | 0)) | 0; // 8407e0: lea edx, [ecx + ecx*2]
        eax = (((ecx + edx * 8) | 0)) | 0; // 8407e3: lea eax, [ecx + edx*8]
        eax = (((eax + eax * 4) | 0)) | 0; // 8407e6: lea eax, [eax + eax*4]
        eax = (((eax + eax * 4) | 0)) | 0; // 8407e9: lea eax, [eax + eax*4]
        eax = (eax << 1) | 0; // 8407ec: shl eax, 1
        edx = eax >> 31; // 8407ee: cdq
        fa = edi; fb = edx; fk = 2; // 8407ef: cmp edi, edx
        if (fa < fb) { pc = 338; continue; } // 8407f1: jl 0x84080a
        { pc = 334; continue; }
      case 334: // 8407f3
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8407f3, R); }
        if (CC(15, fk, fa, fb, fr)) { pc = 336; continue; } // 8407f3: jg 0x8407fb
        { pc = 335; continue; }
      case 335: // 8407f5
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8407f5, R); }
        fa = m.s32((esp + 0x18 /*loc100*/) >>> 0); fb = eax; fk = 2; // 8407f5: cmp dword ptr [esp + 0x18], eax
        if ((fa >>> 0) <= (fb >>> 0)) { pc = 338; continue; } // 8407f9: jbe 0x84080a
        { pc = 336; continue; }
      case 336: // 8407fb
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8407fb, R); }
        eax = (eax & -256) | ((((ebx & 0xff)) & 0xff) << 0); // 8407fb: mov al, bl
        eax = (eax & -256) | (((((eax & 0xff) & 0x1e) & 0xff) & 0xff) << 0); // 8407fd: and al, 0x1e
        fa = (eax & 0xff); fb = 0x2; fk = 0; // 8407ff: cmp al, 2
        if (fa === fb) { pc = 338; continue; } // 840801: je 0x84080a
        { pc = 337; continue; }
      case 337: // 840803
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x840803, R); }
        m.w8((esp + 0x48 /*locd0*/) >>> 0, 0x1); // 840803: mov byte ptr [esp + 0x48], 1
        { pc = 351; continue; } // 840808: jmp 0x84087c
      case 338: // 84080a
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84080a, R); }
        edx = (((ecx + ecx * 2) | 0)) | 0; // 84080a: lea edx, [ecx + ecx*2]
        eax = (((ecx + edx * 8) | 0)) | 0; // 84080d: lea eax, [ecx + edx*8]
        eax = (((eax + eax * 2) | 0)) | 0; // 840810: lea eax, [eax + eax*2]
        eax = (((eax + eax * 4) | 0)) | 0; // 840813: lea eax, [eax + eax*4]
        eax = (eax << 1) | 0; // 840816: shl eax, 1
        edx = eax >> 31; // 840818: cdq
        fa = edi; fb = edx; fk = 2; // 840819: cmp edi, edx
        if (fa < fb) { pc = 343; continue; } // 84081b: jl 0x840834
        { pc = 339; continue; }
      case 339: // 84081d
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84081d, R); }
        if (CC(15, fk, fa, fb, fr)) { pc = 341; continue; } // 84081d: jg 0x840825
        { pc = 340; continue; }
      case 340: // 84081f
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84081f, R); }
        fa = m.s32((esp + 0x18 /*loc100*/) >>> 0); fb = eax; fk = 2; // 84081f: cmp dword ptr [esp + 0x18], eax
        if ((fa >>> 0) <= (fb >>> 0)) { pc = 343; continue; } // 840823: jbe 0x840834
        { pc = 341; continue; }
      case 341: // 840825
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x840825, R); }
        eax = (eax & -256) | ((((ebx & 0xff)) & 0xff) << 0); // 840825: mov al, bl
        eax = (eax & -256) | (((((eax & 0xff) & 0x1e) & 0xff) & 0xff) << 0); // 840827: and al, 0x1e
        fa = (eax & 0xff); fb = 0x4; fk = 0; // 840829: cmp al, 4
        if (fa >= fb) { pc = 343; continue; } // 84082b: jae 0x840834
        { pc = 342; continue; }
      case 342: // 84082d
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84082d, R); }
        m.w8((esp + 0x48 /*locd0*/) >>> 0, 0x2); // 84082d: mov byte ptr [esp + 0x48], 2
        { pc = 351; continue; } // 840832: jmp 0x84087c
      case 343: // 840834
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x840834, R); }
        edx = (edx & -256) | ((((ebx & 0xff)) & 0xff) << 0); // 840834: mov dl, bl
        edx = (edx & -256) | (((((edx & 0xff) & 0x1e) & 0xff) & 0xff) << 0); // 840836: and dl, 0x1e
        fa = (edx & 0xff); fb = 0xa; fk = 0; // 840839: cmp dl, 0xa
        if (fa !== fb) { pc = 350; continue; } // 84083c: jne 0x840873
        { pc = 344; continue; }
      case 344: // 84083e
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84083e, R); }
        edx = m.s32((esi + 0x61) >>> 0); // 84083e: mov edx, dword ptr [esi + 0x61]
        fr = (edx & edx) | 0; fk = 10; // 840841: test edx, edx
        if (fr === 0) { pc = 350; continue; } // 840843: je 0x840873
        { pc = 345; continue; }
      case 345: // 840845
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x840845, R); }
        eax = (eax & -256) | (((m.u8((esi + 0x18) >>> 0)) & 0xff) << 0); // 840845: mov al, byte ptr [esi + 0x18]
        fa = (eax & 0xff); fb = 0x14; fk = 0; // 840848: cmp al, 0x14
        if (((fa) << 24 >> 24) <= ((fb) << 24 >> 24)) { pc = 350; continue; } // 84084a: jle 0x840873
        { pc = 346; continue; }
      case 346: // 84084c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84084c, R); }
        fa = (eax & 0xff); fb = 0x18; fk = 0; // 84084c: cmp al, 0x18
        if (((fa) << 24 >> 24) >= ((fb) << 24 >> 24)) { pc = 350; continue; } // 84084e: jge 0x840873
        { pc = 347; continue; }
      case 347: // 840850
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x840850, R); }
        eax = m.s32((ebp + 0xc /*arg1*/) >>> 0); // 840850: mov eax, dword ptr [ebp + 0xc]
        fa = m.u16((eax + 0x80) >>> 0); fb = 0x109a; fk = 1; // 840853: cmp word ptr [eax + 0x80], 0x109a
        if (((fa) << 16 >> 16) >= ((fb) << 16 >> 16)) { pc = 350; continue; } // 84085c: jge 0x840873
        { pc = 348; continue; }
      case 348: // 84085e
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84085e, R); }
        edx = (((m.u16((edx + 0xb) >>> 0)) << 16 >> 16)) | 0; // 84085e: movsx edx, word ptr [edx + 0xb]
        edx = ((edx - 0x2ee) | 0) | 0; // 840862: sub edx, 0x2ee
        fa = edx; fb = ecx; fk = 2; // 840868: cmp edx, ecx
        if (fa <= fb) { pc = 350; continue; } // 84086a: jle 0x840873
        { pc = 349; continue; }
      case 349: // 84086c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84086c, R); }
        m.w8((esp + 0x48 /*locd0*/) >>> 0, 0x3); // 84086c: mov byte ptr [esp + 0x48], 3
        { pc = 351; continue; } // 840871: jmp 0x84087c
      case 350: // 840873
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x840873, R); }
        ebx = (ebx & -256) | ((((ebx & 0xff) >>> 1) & 0xff) << 0); // 840873: shr bl, 1
        ebx = (ebx & -256) | (((((ebx & 0xff) & 0xf) & 0xff) & 0xff) << 0); // 840875: and bl, 0xf
        m.w8((esp + 0x48 /*locd0*/) >>> 0, (ebx & 0xff)); // 840878: mov byte ptr [esp + 0x48], bl
        { pc = 351; continue; }
      case 351: // 84087c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84087c, R); }
        edi = m.s32((esp + 0x48 /*locd0*/) >>> 0); // 84087c: mov edi, dword ptr [esp + 0x48]
        ebx = m.s32((ebp + 0xc /*arg1*/) >>> 0); // 840880: mov ebx, dword ptr [ebp + 0xc]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 840883: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0xb); // 840885: push 0xb
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edi); // 840887: push edi
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 840888: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebx); // 84088a: push ebx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 84088b: push esi
        ecx = (((esp + 0xd0) | 0)) | 0; // 84088c: lea ecx, [esp + 0xd0]
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x864550, CV21); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 840893: call 0x864550
        eax = m.s32((ebp + 0x8 /*arg0*/) >>> 0); // 840898: mov eax, dword ptr [ebp + 8]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 84089b: push 0
        R.m.wf32(((esp + 0x28) | 0) >>> 0, R.st[0]); R.fpop(); // 84089d: fstp dword ptr [esp + 0x28]
        ecx = (ecx & -256) | (((m.u8((eax + 0x24) >>> 0)) & 0xff) << 0); // 8408a1: mov cl, byte ptr [eax + 0x24]
        ecx = (ecx & -256) | ((((ecx & 0xff) >>> 1) & 0xff) << 0); // 8408a4: shr cl, 1
        ecx = (ecx & -256) | (((((ecx & 0xff) & 0xf) & 0xff) & 0xff) << 0); // 8408a6: and cl, 0xf
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 8408a9: push ecx
        ecx = m.s32((esp + 0x18 /*loc108*/) >>> 0); // 8408aa: mov ecx, dword ptr [esp + 0x18]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 8408ae: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 8408b0: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebx); // 8408b2: push ebx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 8408b3: push esi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x846920, CV18); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 8408b4: call 0x846920
        R.fcom(R.st[0], 0.1); R.fpop(); // 8408b9: fcomp qword ptr [0x967880]
        eax = (eax & -65536) | R.sw(); // 8408bf: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x1) & 0xff; fk = 8; // 8408c1: test ah, 1
        if (fr === 0) { pc = 353; continue; } // 8408c4: je 0x8408ce
        { pc = 352; continue; }
      case 352: // 8408c6
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8408c6, R); }
        R.fpush(0.1); // 8408c6: fld qword ptr [0x967880]
        { pc = 354; continue; } // 8408cc: jmp 0x8408ea
      case 353: // 8408ce
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8408ce, R); }
        edx = m.s32((ebp + 0x8 /*arg0*/) >>> 0); // 8408ce: mov edx, dword ptr [ebp + 8]
        ecx = m.s32((esp + 0x10 /*loc108*/) >>> 0); // 8408d1: mov ecx, dword ptr [esp + 0x10]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 8408d5: push 0
        eax = (eax & -256) | (((m.u8((edx + 0x24) >>> 0)) & 0xff) << 0); // 8408d7: mov al, byte ptr [edx + 0x24]
        eax = (eax & -256) | ((((eax & 0xff) >>> 1) & 0xff) << 0); // 8408da: shr al, 1
        eax = (eax & -256) | (((((eax & 0xff) & 0xf) & 0xff) & 0xff) << 0); // 8408dc: and al, 0xf
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 8408de: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 8408df: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 8408e1: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebx); // 8408e3: push ebx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 8408e4: push esi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x846920, CV18); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 8408e5: call 0x846920
        { pc = 354; continue; }
      case 354: // 8408ea
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8408ea, R); }
        R.st[0] = 3.5 / R.st[0]; // 8408ea: fdivr qword ptr [0x968e38]
        R.fcom(R.st[0], 0.9); // 8408f0: fcom qword ptr [0x9689d8]
        eax = (eax & -65536) | R.sw(); // 8408f6: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x1) & 0xff; fk = 8; // 8408f8: test ah, 1
        if (fr === 0) { pc = 356; continue; } // 8408fb: je 0x840905
        { pc = 355; continue; }
      case 355: // 8408fd
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8408fd, R); }
        R.fpop(); // 8408fd: fstp st(0)
        R.fpush(0.8999999761581421); // 8408ff: fld dword ptr [0x96a32c]
        { pc = 356; continue; }
      case 356: // 840905
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x840905, R); }
        R.st[0] = R.st[0] * R.f32(((esp + 0x24) | 0)); // 840905: fmul dword ptr [esp + 0x24]
        ecx = m.s32(0xae2a38); // 840909: mov ecx, dword ptr [0xae2a38]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edi); // 84090f: push edi
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 840910: push esi
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebx); // 840911: push ebx
        R.m.wf64(((esp + 0x68) | 0) >>> 0, R.st[0]); R.fpop(); // 840912: fstp qword ptr [esp + 0x68]
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x5a0590, CV9); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 840916: call 0x5a0590
        ecx = eax; // 84091b: mov ecx, eax
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x5968d0, CV2); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 84091d: call 0x5968d0
        m.w32((esp + 0x24 /*locf4*/) >>> 0, eax); // 840922: mov dword ptr [esp + 0x24], eax
        R.fpush(R.m.s32(((esp + 0x24) | 0) >>> 0)); // 840926: fild dword ptr [esp + 0x24]
        R.st[0] = R.st[0] * 1.2; // 84092a: fmul qword ptr [0x968978]
        R.fcom(R.st[0], R.f64(((esp + 0x5c) | 0))); R.fpop(); // 840930: fcomp qword ptr [esp + 0x5c]
        eax = (eax & -65536) | R.sw(); // 840934: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x1) & 0xff; fk = 8; // 840936: test ah, 1
        if (fr !== 0) { pc = 373; continue; } // 840939: jne 0x840a81
        { pc = 357; continue; }
      case 357: // 84093f
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84093f, R); }
        ecx = m.s32((esp + 0x2c /*locec*/) >>> 0); // 84093f: mov ecx, dword ptr [esp + 0x2c]
        m.w32((esp + 0x88 /*loc90*/) >>> 0, esi); // 840943: mov dword ptr [esp + 0x88], esi
        m.w32((esp + 0x58 /*locc0*/) >>> 0, ecx); // 84094a: mov dword ptr [esp + 0x58], ecx
        { pc = 358; continue; }
      case 358: // 84094e
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84094e, R); }
        R.fpush(R.m.s32(((esp + 0x2c) | 0) >>> 0)); // 84094e: fild dword ptr [esp + 0x2c]
        R.st[0] = R.st[0] * 1.5; // 840952: fmul qword ptr [0x968940]
        R.ftol(); eax = R.eax; edx = R.edx; // 840958: call 0x945640
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 84095d: push eax
        eax = R.c.rand(m.s32(esp >>> 0)) | 0; // 84095e: call 0x90cfc0
        ecx = m.s32((esp + 0x5c /*locc0*/) >>> 0); // 840963: mov ecx, dword ptr [esp + 0x5c]
        esp = ((esp + 0x4) | 0) | 0; // 840967: add esp, 4
        fa = eax; fb = ecx; fk = 2; // 84096a: cmp eax, ecx
        if (fa <= fb) { pc = 373; continue; } // 84096c: jle 0x840a81
        { pc = 359; continue; }
      case 359: // 840972
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x840972, R); }
        eax = m.s32((esp + 0x14 /*loc104*/) >>> 0); // 840972: mov eax, dword ptr [esp + 0x14]
        fr = (eax & eax) | 0; fk = 10; // 840976: test eax, eax
        if (fr === 0) { pc = 373; continue; } // 840978: je 0x840a81
        { pc = 360; continue; }
      case 360: // 84097e
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84097e, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x6); // 84097e: push 6
        eax = R.c.rand(m.s32(esp >>> 0)) | 0; // 840980: call 0x90cfc0
        edx = 0x1c; // 840985: mov edx, 0x1c
        esp = ((esp + 0x4) | 0) | 0; // 84098a: add esp, 4
        edx = ((edx - eax) | 0) | 0; // 84098d: sub edx, eax
        eax = (((m.u8((esi + 0x18) >>> 0)) << 24 >> 24)) | 0; // 84098f: movsx eax, byte ptr [esi + 0x18]
        fa = eax; fb = edx; fk = 2; // 840993: cmp eax, edx
        if (fa >= fb) { pc = 373; continue; } // 840995: jge 0x840a81
        { pc = 361; continue; }
      case 361: // 84099b
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x84099b, R); }
        ecx = m.s32(0xae1050 /*CONTRACT_MANAGER*/); // 84099b: mov ecx, dword ptr [0xae1050]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 8409a1: push esi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x4cf5a0, CV6); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 8409a2: call 0x4cf5a0
        fr = (eax & eax) | 0; fk = 10; // 8409a7: test eax, eax
        m.w32(0xae1080 /*LAST_CONTRACT*/, eax); // 8409a9: mov dword ptr [0xae1080], eax
        if (fr === 0) { pc = 373; continue; } // 8409ae: je 0x840a81
        { pc = 362; continue; }
      case 362: // 8409b4
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8409b4, R); }
        eax = m.s32((eax + 0x4) >>> 0); // 8409b4: mov eax, dword ptr [eax + 4]
        edx = m.s32(0xae23b4 /*CLUBS*/); // 8409b7: mov edx, dword ptr [0xae23b4]
        edx = ((edx + eax) | 0) | 0; // 8409bd: add edx, eax
        ecx = (((eax + eax * 8) | 0)) | 0; // 8409bf: lea ecx, [eax + eax*8]
        ecx = (ecx << 4) | 0; // 8409c2: shl ecx, 4
        ecx = ((ecx + eax) | 0) | 0; // 8409c5: add ecx, eax
        eax = (((edx + ecx * 4) | 0)) | 0; // 8409c7: lea eax, [edx + ecx*4]
        fr = (eax & eax) | 0; fk = 10; // 8409ca: test eax, eax
        if (fr === 0) { pc = 373; continue; } // 8409cc: je 0x840a81
        { pc = 363; continue; }
      case 363: // 8409d2
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8409d2, R); }
        eax = m.s32((esi + 0x39) >>> 0); // 8409d2: mov eax, dword ptr [esi + 0x39]
        fr = (eax & eax) | 0; fk = 10; // 8409d5: test eax, eax
        if (fr === 0) { pc = 373; continue; } // 8409d7: je 0x840a81
        { pc = 364; continue; }
      case 364: // 8409dd
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8409dd, R); }
        ecx = m.s32(0xae1050 /*CONTRACT_MANAGER*/); // 8409dd: mov ecx, dword ptr [0xae1050]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 8409e3: push esi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x4cf5a0, CV6); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 8409e4: call 0x4cf5a0
        fr = (eax & eax) | 0; fk = 10; // 8409e9: test eax, eax
        m.w32(0xae1080 /*LAST_CONTRACT*/, eax); // 8409eb: mov dword ptr [0xae1080], eax
        if (fr === 0) { pc = 366; continue; } // 8409f0: je 0x840a0a
        { pc = 365; continue; }
      case 365: // 8409f2
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x8409f2, R); }
        eax = m.s32((eax + 0x4) >>> 0); // 8409f2: mov eax, dword ptr [eax + 4]
        edx = m.s32(0xae23b4 /*CLUBS*/); // 8409f5: mov edx, dword ptr [0xae23b4]
        ecx = (((eax + eax * 8) | 0)) | 0; // 8409fb: lea ecx, [eax + eax*8]
        ecx = (ecx << 4) | 0; // 8409fe: shl ecx, 4
        ecx = ((ecx + eax) | 0) | 0; // 840a01: add ecx, eax
        edx = ((edx + eax) | 0) | 0; // 840a03: add edx, eax
        edi = (((edx + ecx * 4) | 0)) | 0; // 840a05: lea edi, [edx + ecx*4]
        { pc = 367; continue; } // 840a08: jmp 0x840a0c
      case 366: // 840a0a
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x840a0a, R); }
        edi = 0; // 840a0a: xor edi, edi
        { pc = 367; continue; }
      case 367: // 840a0c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x840a0c, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x3e8); // 840a0c: push 0x3e8
        eax = R.c.rand(m.s32(esp >>> 0)) | 0; // 840a11: call 0x90cfc0
        ecx = (((m.u16((edi + 0x80) >>> 0)) << 16 >> 16)) | 0; // 840a16: movsx ecx, word ptr [edi + 0x80]
        esp = ((esp + 0x4) | 0) | 0; // 840a1d: add esp, 4
        edx = (((eax + ecx + 0x7d0) | 0)) | 0; // 840a20: lea edx, [eax + ecx + 0x7d0]
        eax = m.s32((ebp + 0xc /*arg1*/) >>> 0); // 840a27: mov eax, dword ptr [ebp + 0xc]
        ecx = (((m.u16((eax + 0x80) >>> 0)) << 16 >> 16)) | 0; // 840a2a: movsx ecx, word ptr [eax + 0x80]
        fa = ecx; fb = edx; fk = 2; // 840a31: cmp ecx, edx
        if (fa <= fb) { pc = 373; continue; } // 840a33: jle 0x840a81
        { pc = 368; continue; }
      case 368: // 840a35
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x840a35, R); }
        ecx = m.s32(0xae1050 /*CONTRACT_MANAGER*/); // 840a35: mov ecx, dword ptr [0xae1050]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 840a3b: push esi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x4cf5a0, CV6); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 840a3c: call 0x4cf5a0
        fr = (eax & eax) | 0; fk = 10; // 840a41: test eax, eax
        m.w32(0xae1080 /*LAST_CONTRACT*/, eax); // 840a43: mov dword ptr [0xae1080], eax
        if (fr === 0) { pc = 370; continue; } // 840a48: je 0x840a62
        { pc = 369; continue; }
      case 369: // 840a4a
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x840a4a, R); }
        eax = m.s32((eax + 0x4) >>> 0); // 840a4a: mov eax, dword ptr [eax + 4]
        ecx = m.s32(0xae23b4 /*CLUBS*/); // 840a4d: mov ecx, dword ptr [0xae23b4]
        edx = (((eax + eax * 8) | 0)) | 0; // 840a53: lea edx, [eax + eax*8]
        edx = (edx << 4) | 0; // 840a56: shl edx, 4
        edx = ((edx + eax) | 0) | 0; // 840a59: add edx, eax
        ecx = ((ecx + eax) | 0) | 0; // 840a5b: add ecx, eax
        eax = (((ecx + edx * 4) | 0)) | 0; // 840a5d: lea eax, [ecx + edx*4]
        { pc = 371; continue; } // 840a60: jmp 0x840a64
      case 370: // 840a62
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x840a62, R); }
        eax = 0; // 840a62: xor eax, eax
        { pc = 371; continue; }
      case 371: // 840a64
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x840a64, R); }
        ecx = m.s32(0xb7431c); // 840a64: mov ecx, dword ptr [0xb7431c]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 840a6a: push eax
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x7875e0, CV6); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 840a6b: call 0x7875e0
        fr = (eax & eax) | 0; fk = 10; // 840a70: test eax, eax
        if (fr === 0) { pc = 373; continue; } // 840a72: je 0x840a81
        { pc = 372; continue; }
      case 372: // 840a74
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x840a74, R); }
        edx = m.s32((ebp + 0xc /*arg1*/) >>> 0); // 840a74: mov edx, dword ptr [ebp + 0xc]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 840a77: push edx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 840a78: push esi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x587220, CV3); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 840a79: call 0x587220
        esp = ((esp + 0x8) | 0) | 0; // 840a7e: add esp, 8
        { pc = 373; continue; }
      case 373: // 840a81
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x840a81, R); }
        eax = m.s32((esp + 0x40 /*locd8*/) >>> 0); // 840a81: mov eax, dword ptr [esp + 0x40]
        ecx = m.s32((esp + 0x8c /*loc8c*/) >>> 0); // 840a85: mov ecx, dword ptr [esp + 0x8c]
        eax = ((eax + 1) | 0) | 0; // 840a8c: inc eax
        fa = eax; fb = ecx; fk = 2; // 840a8d: cmp eax, ecx
        m.w32((esp + 0x40 /*locd8*/) >>> 0, eax); // 840a8f: mov dword ptr [esp + 0x40], eax
        if (fa < fb) { pc = 112; break out; } // 840a93: jl 0x83fa1a
        { pc = 374; continue; }
      case 374: // 840a99
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x840a99, R); }
        esi = m.s32((esp + 0x78 /*loca0*/) >>> 0); // 840a99: mov esi, dword ptr [esp + 0x78]
        ebx = (ebx & -256) | (((m.u8((esp + 0xf /*loc109*/) >>> 0)) & 0xff) << 0); // 840a9d: mov bl, byte ptr [esp + 0xf]
        { pc = 375; continue; }
      case 375: // 840aa1
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x840aa1, R); }
        eax = (eax & -256) | (((m.u8((esp + 0xe /*loc10a*/) >>> 0)) & 0xff) << 0); // 840aa1: mov al, byte ptr [esp + 0xe]
        ebx = (ebx & -256) | (((((ebx & 0xff) + 1) & 0xff) & 0xff) << 0); // 840aa5: inc bl
        fa = (ebx & 0xff); fb = (eax & 0xff); fk = 0; // 840aa7: cmp bl, al
        m.w8((esp + 0xf /*loc109*/) >>> 0, (ebx & 0xff)); // 840aa9: mov byte ptr [esp + 0xf], bl
        if (((fa) << 24 >> 24) <= ((fb) << 24 >> 24)) { pc = 109; break out; } // 840aad: jle 0x83f9da
        { pc = 376; continue; }
      case 376: // 840ab3
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x840ab3, R); }
        ebx = m.s32((esp + 0x88 /*loc90*/) >>> 0); // 840ab3: mov ebx, dword ptr [esp + 0x88]
        fr = (ebx & ebx) | 0; fk = 10; // 840aba: test ebx, ebx
        if (fr === 0) { pc = 398; continue; } // 840abc: je 0x840c67
        { pc = 377; continue; }
      case 377: // 840ac2
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x840ac2, R); }
        edi = m.s32((ebp + 0xc /*arg1*/) >>> 0); // 840ac2: mov edi, dword ptr [ebp + 0xc]
        esi = m.s32((ebp + 0x8 /*arg0*/) >>> 0); // 840ac5: mov esi, dword ptr [ebp + 8]
        eax = m.s32((ebx) >>> 0); // 840ac8: mov eax, dword ptr [ebx]
        ecx = m.s32((esp + 0x10 /*loc108*/) >>> 0); // 840aca: mov ecx, dword ptr [esp + 0x10]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edi); // 840ace: push edi
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebx); // 840acf: push ebx
        m.w32((esi + 0xf) >>> 0, eax); // 840ad0: mov dword ptr [esi + 0xf], eax
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x8423f0, CV2); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 840ad3: call 0x8423f0
        fr = (m.u8((esi + 0x24) >>> 0) & 0x1) & 0xff; fk = 8; // 840ad8: test byte ptr [esi + 0x24], 1
        if (fr !== 0) { pc = 413; break out; } // 840adc: jne 0x840d69
        { pc = 378; continue; }
      case 378: // 840ae2
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x840ae2, R); }
        eax = m.s32((esp + 0x14 /*loc104*/) >>> 0); // 840ae2: mov eax, dword ptr [esp + 0x14]
        fr = (eax & eax) | 0; fk = 10; // 840ae6: test eax, eax
        if (fr === 0) { pc = 413; break out; } // 840ae8: je 0x840d69
        { pc = 379; continue; }
      case 379: // 840aee
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x840aee, R); }
        ecx = m.s32((ebx + 0x61) >>> 0); // 840aee: mov ecx, dword ptr [ebx + 0x61]
        eax = 0x1b4e81b5; // 840af1: mov eax, 0x1b4e81b5
        ecx = (((m.u16((ecx + 0xb) >>> 0)) << 16 >> 16)) | 0; // 840af6: movsx ecx, word ptr [ecx + 0xb]
        { const p = BigInt(eax) * BigInt(ecx); eax = Number(BigInt.asIntN(32, p)); edx = Number(BigInt.asIntN(32, p >> 32n));  } // 840afa: imul ecx
        edx = (edx >> 5) | 0; // 840afc: sar edx, 5
        eax = edx; // 840aff: mov eax, edx
        ecx = 0x25; // 840b01: mov ecx, 0x25
        eax = ((eax >>> 31) | 0) | 0; // 840b06: shr eax, 0x1f
        edx = ((edx + eax) | 0) | 0; // 840b09: add edx, eax
        ecx = ((ecx - edx) | 0) | 0; // 840b0b: sub ecx, edx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 840b0d: push ecx
        eax = R.c.rand(m.s32(esp >>> 0)) | 0; // 840b0e: call 0x90cfc0
        esp = ((esp + 0x4) | 0) | 0; // 840b13: add esp, 4
        fr = (eax & eax) | 0; fk = 10; // 840b16: test eax, eax
        if (fr !== 0) { pc = 413; break out; } // 840b18: jne 0x840d69
        { pc = 380; continue; }
      case 380: // 840b1e
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x840b1e, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x7d0); // 840b1e: push 0x7d0
        eax = R.c.rand(m.s32(esp >>> 0)) | 0; // 840b23: call 0x90cfc0
        edx = m.s32((ebx + 0x61) >>> 0); // 840b28: mov edx, dword ptr [ebx + 0x61]
        eax = ((eax + 0x1388) | 0) | 0; // 840b2b: add eax, 0x1388
        esp = ((esp + 0x4) | 0) | 0; // 840b30: add esp, 4
        ecx = (((m.u16((edx + 0xb) >>> 0)) << 16 >> 16)) | 0; // 840b33: movsx ecx, word ptr [edx + 0xb]
        fa = ecx; fb = eax; fk = 2; // 840b37: cmp ecx, eax
        if (fa > fb) { pc = 383; continue; } // 840b39: jg 0x840b5f
        { pc = 381; continue; }
      case 381: // 840b3b
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x840b3b, R); }
        eax = m.s32((ebx + 0x39) >>> 0); // 840b3b: mov eax, dword ptr [ebx + 0x39]
        fr = (eax & eax) | 0; fk = 10; // 840b3e: test eax, eax
        if (fr === 0) { pc = 413; break out; } // 840b40: je 0x840d69
        { pc = 382; continue; }
      case 382: // 840b46
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x840b46, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 840b46: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 840b48: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x1); // 840b4a: push 1
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 840b4c: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 840b4e: push eax
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x600a50, CV4); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 840b4f: call 0x600a50
        esp = ((esp + 0x14) | 0) | 0; // 840b54: add esp, 0x14
        fr = (eax & eax) | 0; fk = 10; // 840b57: test eax, eax
        if (fr === 0) { pc = 413; break out; } // 840b59: je 0x840d69
        { pc = 383; continue; }
      case 383: // 840b5f
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x840b5f, R); }
        ecx = m.s32(0xae1050 /*CONTRACT_MANAGER*/); // 840b5f: mov ecx, dword ptr [0xae1050]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebx); // 840b65: push ebx
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x4cf5a0, CV6); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 840b66: call 0x4cf5a0
        fr = (eax & eax) | 0; fk = 10; // 840b6b: test eax, eax
        m.w32(0xae1080 /*LAST_CONTRACT*/, eax); // 840b6d: mov dword ptr [0xae1080], eax
        if (fr === 0) { pc = 386; continue; } // 840b72: je 0x840b97
        { pc = 384; continue; }
      case 384: // 840b74
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x840b74, R); }
        edx = (edx & -256) | (((m.u8((eax + 0x35) >>> 0)) & 0xff) << 0); // 840b74: mov dl, byte ptr [eax + 0x35]
        edx = (edx & -256) | (((((edx & 0xff) & 0x3f) & 0xff) & 0xff) << 0); // 840b77: and dl, 0x3f
        fa = (edx & 0xff); fb = 0x5; fk = 0; // 840b7a: cmp dl, 5
        if (fa === fb) { pc = 386; continue; } // 840b7d: je 0x840b97
        { pc = 385; continue; }
      case 385: // 840b7f
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x840b7f, R); }
        eax = m.s32((eax + 0x4) >>> 0); // 840b7f: mov eax, dword ptr [eax + 4]
        edx = m.s32(0xae23b4 /*CLUBS*/); // 840b82: mov edx, dword ptr [0xae23b4]
        ecx = (((eax + eax * 8) | 0)) | 0; // 840b88: lea ecx, [eax + eax*8]
        ecx = (ecx << 4) | 0; // 840b8b: shl ecx, 4
        ecx = ((ecx + eax) | 0) | 0; // 840b8e: add ecx, eax
        edx = ((edx + eax) | 0) | 0; // 840b90: add edx, eax
        esi = (((edx + ecx * 4) | 0)) | 0; // 840b92: lea esi, [edx + ecx*4]
        { pc = 387; continue; } // 840b95: jmp 0x840b99
      case 386: // 840b97
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x840b97, R); }
        esi = 0; // 840b97: xor esi, esi
        { pc = 387; continue; }
      case 387: // 840b99
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x840b99, R); }
        ecx = m.s32(0xae1050 /*CONTRACT_MANAGER*/); // 840b99: mov ecx, dword ptr [0xae1050]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebx); // 840b9f: push ebx
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x4cf5a0, CV6); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 840ba0: call 0x4cf5a0
        edx = m.s32((ebp + 0x8 /*arg0*/) >>> 0); // 840ba5: mov edx, dword ptr [ebp + 8]
        ecx = (((esp + 0x7c) | 0)) | 0; // 840ba8: lea ecx, [esp + 0x7c]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 840bac: push ecx
        ecx = m.s32((esp + 0x14 /*loc108*/) >>> 0); // 840bad: mov ecx, dword ptr [esp + 0x14]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edi); // 840bb1: push edi
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 840bb2: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edx); // 840bb3: push edx
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x84b6f0, CV15); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 840bb4: call 0x84b6f0
        fr = (esi & esi) | 0; fk = 10; // 840bb9: test esi, esi
        m.w32((esp + 0x44 /*locd4*/) >>> 0, eax); // 840bbb: mov dword ptr [esp + 0x44], eax
        if (fr === 0) { pc = 392; continue; } // 840bbf: je 0x840c04
        { pc = 388; continue; }
      case 388: // 840bc1
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x840bc1, R); }
        fr = (eax & eax) | 0; fk = 10; // 840bc1: test eax, eax
        if (fr !== 0) { pc = 392; continue; } // 840bc3: jne 0x840c04
        { pc = 389; continue; }
      case 389: // 840bc5
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x840bc5, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 840bc5: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 840bc7: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x1); // 840bc9: push 1
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 840bcb: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 840bcd: push esi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x600a50, CV4); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 840bce: call 0x600a50
        esp = ((esp + 0x14) | 0) | 0; // 840bd3: add esp, 0x14
        fr = (eax & eax) | 0; fk = 10; // 840bd6: test eax, eax
        if (fr === 0) { pc = 391; continue; } // 840bd8: je 0x840bec
        { pc = 390; continue; }
      case 390: // 840bda
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x840bda, R); }
        ecx = m.s32(0xae1050 /*CONTRACT_MANAGER*/); // 840bda: mov ecx, dword ptr [0xae1050]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebx); // 840be0: push ebx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edi); // 840be1: push edi
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 840be2: push esi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x4d42d0, CV12); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 840be3: call 0x4d42d0
        esi = eax; // 840be8: mov esi, eax
        { pc = 393; continue; } // 840bea: jmp 0x840c06
      case 391: // 840bec
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x840bec, R); }
        ecx = m.s32(0xae1050 /*CONTRACT_MANAGER*/); // 840bec: mov ecx, dword ptr [0xae1050]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x1); // 840bf2: push 1
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x1); // 840bf4: push 1
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 840bf6: push 0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebx); // 840bf8: push ebx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edi); // 840bf9: push edi
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 840bfa: push esi
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x4d1600, CV14); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 840bfb: call 0x4d1600
        esi = eax; // 840c00: mov esi, eax
        { pc = 393; continue; } // 840c02: jmp 0x840c06
      case 392: // 840c04
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x840c04, R); }
        esi = 0; // 840c04: xor esi, esi
        { pc = 393; continue; }
      case 393: // 840c06
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x840c06, R); }
        eax = m.s32((esp + 0x7c /*loc9c*/) >>> 0); // 840c06: mov eax, dword ptr [esp + 0x7c]
        fr = (eax & eax) | 0; fk = 10; // 840c0a: test eax, eax
        if (fr === 0) { pc = 397; continue; } // 840c0c: je 0x840c1c
        { pc = 394; continue; }
      case 394: // 840c0e
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x840c0e, R); }
        ecx = m.s32((esp + 0x44 /*locd4*/) >>> 0); // 840c0e: mov ecx, dword ptr [esp + 0x44]
        fr = (ecx & ecx) | 0; fk = 10; // 840c12: test ecx, ecx
        if (fr === 0) { pc = 397; continue; } // 840c14: je 0x840c1c
        { pc = 395; continue; }
      case 395: // 840c16
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x840c16, R); }
        fa = eax; fb = esi; fk = 2; // 840c16: cmp eax, esi
        if (fa >= fb) { pc = 397; continue; } // 840c18: jge 0x840c1c
        { pc = 396; continue; }
      case 396: // 840c1a
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x840c1a, R); }
        esi = eax; // 840c1a: mov esi, eax
        { pc = 397; continue; }
      case 397: // 840c1c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x840c1c, R); }
        eax = m.s32((ebp + 0x8 /*arg0*/) >>> 0); // 840c1c: mov eax, dword ptr [ebp + 8]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x0); // 840c1f: push 0
        eax = (eax & -256) | (((m.u8((eax + 0x24) >>> 0)) & 0xff) << 0); // 840c21: mov al, byte ptr [eax + 0x24]
        ecx = (ecx & -256) | ((((eax & 0xff)) & 0xff) << 0); // 840c24: mov cl, al
        eax = (eax & -256) | (((((eax & 0xff) & 0x1) & 0xff) & 0xff) << 0); // 840c26: and al, 1
        ecx = (ecx & -256) | ((((ecx & 0xff) >>> 1) & 0xff) << 0); // 840c28: shr cl, 1
        ecx = (ecx & -256) | (((((ecx & 0xff) & 0xf) & 0xff) & 0xff) << 0); // 840c2a: and cl, 0xf
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 840c2d: push ecx
        ecx = m.s32((esp + 0x18 /*loc108*/) >>> 0); // 840c2e: mov ecx, dword ptr [esp + 0x18]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 840c32: push eax
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x1); // 840c33: push 1
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edi); // 840c35: push edi
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebx); // 840c36: push ebx
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x846920, CV18); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 840c37: call 0x846920
        ecx = m.s32(0xb6b7c8); // 840c3c: mov ecx, dword ptr [0xb6b7c8]
        esp = ((esp - 0x8) | 0) | 0; // 840c42: sub esp, 8
        R.m.wf64(((esp) | 0) >>> 0, R.st[0]); R.fpop(); // 840c45: fstp qword ptr [esp]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 840c48: push esi
        esp = (esp - 4) | 0; m.w32(esp >>> 0, edi); // 840c49: push edi
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebx); // 840c4a: push ebx
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x754740, CV20); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 840c4b: call 0x754740
        ecx = m.s32((esp + 0x108 /*loc10*/) >>> 0); // 840c50: mov ecx, dword ptr [esp + 0x108]
        /* fs */ // 840c57: mov dword ptr fs:[0], ecx
        edi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 840c5e: pop edi
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 840c5f: pop esi
        ebx = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 840c60: pop ebx
        esp = ebp; // 840c61: mov esp, ebp
        ebp = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 840c63: pop ebp
        R.retN = 3; R.rv = eax; pc = -1; break out; // 840c64: ret 0xc
      case 398: // 840c67
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x840c67, R); }
        eax = m.s32((esp + 0x80 /*loc98*/) >>> 0); // 840c67: mov eax, dword ptr [esp + 0x80]
        esi = m.s32((ebp + 0x8 /*arg0*/) >>> 0); // 840c6e: mov esi, dword ptr [ebp + 8]
        fr = (eax & eax) | 0; fk = 10; // 840c71: test eax, eax
        if (fr === 0) { pc = 412; break out; } // 840c73: je 0x840d62
        { pc = 399; continue; }
      case 399: // 840c79
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x840c79, R); }
        eax = (eax & -256) | (((m.u8((esi + 0x24) >>> 0)) & 0xff) << 0); // 840c79: mov al, byte ptr [esi + 0x24]
        fr = ((eax & 0xff) & 0x1) & 0xff; fk = 8; // 840c7c: test al, 1
        if (fr !== 0) { pc = 412; break out; } // 840c7e: jne 0x840d62
        { pc = 400; continue; }
      case 400: // 840c84
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x840c84, R); }
        fa = m.s32((esi + 0xf) >>> 0); fb = -1; fk = 2; // 840c84: cmp dword ptr [esi + 0xf], -1
        if (fa !== fb) { pc = 412; break out; } // 840c88: jne 0x840d62
        { pc = 401; continue; }
      case 401: // 840c8e
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x840c8e, R); }
        eax = (eax & -256) | (((((eax & 0xff) & 0x1e) & 0xff) & 0xff) << 0); // 840c8e: and al, 0x1e
        fa = (eax & 0xff); fb = 0x4; fk = 0; // 840c90: cmp al, 4
        if (fa === fb) { pc = 403; continue; } // 840c92: je 0x840c9c
        { pc = 402; continue; }
      case 402: // 840c94
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x840c94, R); }
        fa = (eax & 0xff); fb = 0x6; fk = 0; // 840c94: cmp al, 6
        if (fa !== fb) { pc = 412; break out; } // 840c96: jne 0x840d62
        { pc = 403; continue; }
      case 403: // 840c9c
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x840c9c, R); }
        ebx = m.s32((ebp + 0xc /*arg1*/) >>> 0); // 840c9c: mov ebx, dword ptr [ebp + 0xc]
        ecx = (ecx & -65536) | (((m.u16((ebx + 0x80) >>> 0)) & 0xffff) << 0); // 840c9f: mov cx, word ptr [ebx + 0x80]
        edx = ((((ecx & 0xffff)) << 16 >> 16)) | 0; // 840ca6: movsx edx, cx
        m.w32((esp + 0x78 /*loca0*/) >>> 0, edx); // 840ca9: mov dword ptr [esp + 0x78], edx
        R.fpush(R.m.s32(((esp + 0x78) | 0) >>> 0)); // 840cad: fild dword ptr [esp + 0x78]
        R.fpush(R.m.s32(((esi + 0xb) | 0) >>> 0)); // 840cb1: fild dword ptr [esi + 0xb]
        R.fpush(R.st[1]); // 840cb4: fld st(1)
        R.st[0] = R.st[0] * 4e-09; // 840cb6: fmul qword ptr [0x96f898]
        R.st[0] = R.st[0] * R.st[2]; // 840cbc: fmul st(2)
        R.st[0] = R.st[0] + 0.6; // 840cbe: fadd qword ptr [0x968e48]
        R.st[0] = R.st[0] * R.m.s32(((esi + 0x3) | 0) >>> 0); // 840cc4: fimul dword ptr [esi + 3]
        R.fcom(R.st[0], R.st[1]); R.fpop(); R.fpop(); // 840cc7: fcompp
        eax = (eax & -65536) | R.sw(); // 840cc9: fnstsw ax
        fr = (((eax >>> 8) & 0xff) & 0x1) & 0xff; fk = 8; // 840ccb: test ah, 1
        R.fpop(); // 840cce: fstp st(0)
        if (fr !== 0) { pc = 409; break out; } // 840cd0: jne 0x840d0b
        { pc = 404; break out; }
      default: throw new Error(`f_83f3a0: blok ${pc}`);
    }
  }
  R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.lk = fk; R.la = fa; R.lb = fb; R.lr = fr;
  return pc;
}
function f_83f3a0_4(R: X86, pc: number): number {
  const m = R.m;
  let eax = R.eax, ebx = R.ebx, ecx = R.ecx, edx = R.edx, esi = R.esi, edi = R.edi, ebp = R.ebp, esp = R.esp;
  let fk = R.lk, fa = R.la, fb = R.lb, fr = R.lr;
  out: for (;;) {
    switch (pc) {
      case 404: // 840cd2
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x840cd2, R); }
        fa = m.s32((esi + 0x7) >>> 0); fb = 0xc350; fk = 2; // 840cd2: cmp dword ptr [esi + 7], 0xc350
        if (fa < fb) { pc = 409; continue; } // 840cd9: jl 0x840d0b
        { pc = 405; continue; }
      case 405: // 840cdb
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x840cdb, R); }
        eax = m.s32((ebx + 0x53) >>> 0); // 840cdb: mov eax, dword ptr [ebx + 0x53]
        ecx = m.s32(0x9cf360); // 840cde: mov ecx, dword ptr [0x9cf360]
        fa = m.s32((eax) >>> 0); fb = ecx; fk = 2; // 840ce4: cmp dword ptr [eax], ecx
        if (fa !== fb) { pc = 412; continue; } // 840ce6: jne 0x840d62
        { pc = 406; continue; }
      case 406: // 840ce8
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x840ce8, R); }
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x2); // 840ce8: push 2
        eax = R.c.rand(m.s32(esp >>> 0)) | 0; // 840cea: call 0x90cfc0
        esp = ((esp + 0x4) | 0) | 0; // 840cef: add esp, 4
        fr = (eax & eax) | 0; fk = 10; // 840cf2: test eax, eax
        if (fr === 0) { pc = 412; continue; } // 840cf4: je 0x840d62
        { pc = 407; continue; }
      case 407: // 840cf6
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x840cf6, R); }
        ecx = (ecx & -65536) | (((m.u16((ebx + 0x80) >>> 0)) & 0xffff) << 0); // 840cf6: mov cx, word ptr [ebx + 0x80]
        fa = (ecx & 0xffff); fb = 0xbb8; fk = 1; // 840cfd: cmp cx, 0xbb8
        if (((fa) << 16 >> 16) <= ((fb) << 16 >> 16)) { pc = 412; continue; } // 840d02: jle 0x840d62
        { pc = 408; continue; }
      case 408: // 840d04
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x840d04, R); }
        fa = (ecx & 0xffff); fb = 0x1770; fk = 1; // 840d04: cmp cx, 0x1770
        if (((fa) << 16 >> 16) >= ((fb) << 16 >> 16)) { pc = 412; continue; } // 840d09: jge 0x840d62
        { pc = 409; continue; }
      case 409: // 840d0b
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x840d0b, R); }
        edx = m.s32((ebx + 0x53) >>> 0); // 840d0b: mov edx, dword ptr [ebx + 0x53]
        eax = (eax & -256) | (((m.u8((edx + 0x11c) >>> 0)) & 0xff) << 0); // 840d0e: mov al, byte ptr [edx + 0x11c]
        fr = ((eax & 0xff) & (eax & 0xff)) & 0xff; fk = 8; // 840d14: test al, al
        if (fr !== 0) { pc = 411; continue; } // 840d16: jne 0x840d34
        { pc = 410; continue; }
      case 410: // 840d18
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x840d18, R); }
        eax = ((((ecx & 0xffff)) << 16 >> 16)) | 0; // 840d18: movsx eax, cx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, eax); // 840d1b: push eax
        eax = R.c.rand(m.s32(esp >>> 0)) | 0; // 840d1c: call 0x90cfc0
        esp = (esp - 4) | 0; m.w32(esp >>> 0, 0x4e20); // 840d21: push 0x4e20
        edi = eax; // 840d26: mov edi, eax
        eax = R.c.rand(m.s32(esp >>> 0)) | 0; // 840d28: call 0x90cfc0
        esp = ((esp + 0x8) | 0) | 0; // 840d2d: add esp, 8
        fa = edi; fb = eax; fk = 2; // 840d30: cmp edi, eax
        if (fa <= fb) { pc = 412; continue; } // 840d32: jle 0x840d62
        { pc = 411; continue; }
      case 411: // 840d34
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x840d34, R); }
        ecx = m.s32((ebp + 0x10 /*arg2*/) >>> 0); // 840d34: mov ecx, dword ptr [ebp + 0x10]
        eax = (eax & -256) | (((m.u8((esi + 0x24) >>> 0)) & 0xff) << 0); // 840d37: mov al, byte ptr [esi + 0x24]
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ecx); // 840d3a: push ecx
        ecx = m.s32((esp + 0x14 /*loc108*/) >>> 0); // 840d3b: mov ecx, dword ptr [esp + 0x14]
        eax = (eax & -256) | (((((eax & 0xff) | 0x1) & 0xff) & 0xff) << 0); // 840d3f: or al, 1
        esp = (esp - 4) | 0; m.w32(esp >>> 0, ebx); // 840d41: push ebx
        esp = (esp - 4) | 0; m.w32(esp >>> 0, esi); // 840d42: push esi
        m.w8((esi + 0x24) >>> 0, (eax & 0xff)); // 840d43: mov byte ptr [esi + 0x24], al
        R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.call(0x83f3a0, CV12); eax = R.eax; ebx = R.ebx; ecx = R.ecx; edx = R.edx; esi = R.esi; edi = R.edi; ebp = R.ebp; esp = R.esp; // 840d46: call 0x83f3a0
        ecx = m.s32((esp + 0x108 /*loc10*/) >>> 0); // 840d4b: mov ecx, dword ptr [esp + 0x108]
        /* fs */ // 840d52: mov dword ptr fs:[0], ecx
        edi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 840d59: pop edi
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 840d5a: pop esi
        ebx = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 840d5b: pop ebx
        esp = ebp; // 840d5c: mov esp, ebp
        ebp = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 840d5e: pop ebp
        R.retN = 3; R.rv = eax; pc = -1; break out; // 840d5f: ret 0xc
      case 412: // 840d62
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x840d62, R); }
        m.w32((esi + 0xf) >>> 0, -1); // 840d62: mov dword ptr [esi + 0xf], 0xffffffff
        { pc = 413; continue; }
      case 413: // 840d69
        if (TRACE.on) { R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; SETF(R, fk, fa, fb, fr); TRACE.f!(0x840d69, R); }
        ecx = m.s32((esp + 0x108 /*loc10*/) >>> 0); // 840d69: mov ecx, dword ptr [esp + 0x108]
        edi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 840d70: pop edi
        esi = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 840d71: pop esi
        /* fs */ // 840d72: mov dword ptr fs:[0], ecx
        ebx = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 840d79: pop ebx
        esp = ebp; // 840d7a: mov esp, ebp
        ebp = m.s32(esp >>> 0); esp = (esp + 4) | 0; // 840d7c: pop ebp
        R.retN = 3; R.rv = eax; pc = -1; break out; // 840d7d: ret 0xc
      default: throw new Error(`f_83f3a0: blok ${pc}`);
    }
  }
  R.eax = eax; R.ebx = ebx; R.ecx = ecx; R.edx = edx; R.esi = esi; R.edi = edi; R.ebp = ebp; R.esp = esp; R.lk = fk; R.la = fa; R.lb = fb; R.lr = fr;
  return pc;
}

export function f_83f3a0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  R.lk = 20; R.lr = 0;
  const P = [f_83f3a0_0, f_83f3a0_1, f_83f3a0_2, f_83f3a0_3, f_83f3a0_4];
  let pc = 0;
  while (pc >= 0) pc = P[PCH[pc]](R, pc);
  if (pc !== -1) throw new Error(`f_83f3a0: blok ${pc}`);
  return R.rv;
}
f_83f3a0.shared = true;
