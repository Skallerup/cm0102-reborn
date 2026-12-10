// 0x528080 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 544f30=0t, 90cd50=1, 944c94=1, 9452ca=1t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_528080(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x528080;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x528080:
        R.eax = (R.m.u32(((0xae23a4) | 0) >>> 0)) | 0; // 528080: mov eax, dword ptr [0xae23a4]
        R.push((R.esi >>> 0)); // 528085: push esi
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 528086: xor esi, esi
        R.push((R.edi >>> 0)); // 528088: push edi
        R.edi = (0x585912) | 0; // 528089: mov edi, dword ptr [0x9670f4]
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 52808f: cmp eax, esi
        if (R.zf) { pc = 0x5280b6; continue; } // 528091: je 0x5280b6
        pc = 0x528093; continue;
      case 0x528093:
        R.ecx = (R.m.u32(((0xae2340) | 0) >>> 0)) | 0; // 528093: mov ecx, dword ptr [0xae2340]
        R.push((R.eax >>> 0)); // 528099: push eax
        R.sub((R.ecx >>> 0), (R.esi >>> 0), 32); // 52809a: cmp ecx, esi
        if (R.zf) { pc = 0x5280a2; continue; } // 52809c: je 0x5280a2
        pc = 0x52809e; continue;
      case 0x52809e:
        R.callInd((R.edi >>> 0)); // 52809e: call edi
        pc = 0x5280aa; continue; // 5280a0: jmp 0x5280aa
      case 0x5280a2:
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 5280a2: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5280a7: add esp, 4
        pc = 0x5280aa; continue;
      case 0x5280aa:
        R.m.w32(((0xae23a4) | 0) >>> 0, (R.esi >>> 0)); // 5280aa: mov dword ptr [0xae23a4], esi
        R.m.w32(((0xae234c) | 0) >>> 0, (R.esi >>> 0)); // 5280b0: mov dword ptr [0xae234c], esi
        pc = 0x5280b6; continue;
      case 0x5280b6:
        R.eax = (R.m.u32(((0xae23cc) | 0) >>> 0)) | 0; // 5280b6: mov eax, dword ptr [0xae23cc]
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 5280bb: cmp eax, esi
        if (R.zf) { pc = 0x5280e2; continue; } // 5280bd: je 0x5280e2
        pc = 0x5280bf; continue;
      case 0x5280bf:
        R.ecx = (R.m.u32(((0xae2340) | 0) >>> 0)) | 0; // 5280bf: mov ecx, dword ptr [0xae2340]
        R.push((R.eax >>> 0)); // 5280c5: push eax
        R.sub((R.ecx >>> 0), (R.esi >>> 0), 32); // 5280c6: cmp ecx, esi
        if (R.zf) { pc = 0x5280ce; continue; } // 5280c8: je 0x5280ce
        pc = 0x5280ca; continue;
      case 0x5280ca:
        R.callInd((R.edi >>> 0)); // 5280ca: call edi
        pc = 0x5280d6; continue; // 5280cc: jmp 0x5280d6
      case 0x5280ce:
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 5280ce: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5280d3: add esp, 4
        pc = 0x5280d6; continue;
      case 0x5280d6:
        R.m.w32(((0xae23cc) | 0) >>> 0, (R.esi >>> 0)); // 5280d6: mov dword ptr [0xae23cc], esi
        R.m.w32(((0xae2374) | 0) >>> 0, (R.esi >>> 0)); // 5280dc: mov dword ptr [0xae2374], esi
        pc = 0x5280e2; continue;
      case 0x5280e2:
        R.eax = (R.m.u32(((0xae23e4) | 0) >>> 0)) | 0; // 5280e2: mov eax, dword ptr [0xae23e4]
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 5280e7: cmp eax, esi
        if (R.zf) { pc = 0x52810e; continue; } // 5280e9: je 0x52810e
        pc = 0x5280eb; continue;
      case 0x5280eb:
        R.ecx = (R.m.u32(((0xae2340) | 0) >>> 0)) | 0; // 5280eb: mov ecx, dword ptr [0xae2340]
        R.push((R.eax >>> 0)); // 5280f1: push eax
        R.sub((R.ecx >>> 0), (R.esi >>> 0), 32); // 5280f2: cmp ecx, esi
        if (R.zf) { pc = 0x5280fa; continue; } // 5280f4: je 0x5280fa
        pc = 0x5280f6; continue;
      case 0x5280f6:
        R.callInd((R.edi >>> 0)); // 5280f6: call edi
        pc = 0x528102; continue; // 5280f8: jmp 0x528102
      case 0x5280fa:
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 5280fa: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5280ff: add esp, 4
        pc = 0x528102; continue;
      case 0x528102:
        R.m.w32(((0xae23e4) | 0) >>> 0, (R.esi >>> 0)); // 528102: mov dword ptr [0xae23e4], esi
        R.m.w32(((0xae238c) | 0) >>> 0, (R.esi >>> 0)); // 528108: mov dword ptr [0xae238c], esi
        pc = 0x52810e; continue;
      case 0x52810e:
        R.eax = (R.m.u32(((0xae23d4) | 0) >>> 0)) | 0; // 52810e: mov eax, dword ptr [0xae23d4]
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 528113: cmp eax, esi
        if (R.zf) { pc = 0x52812c; continue; } // 528115: je 0x52812c
        pc = 0x528117; continue;
      case 0x528117:
        R.push((R.eax >>> 0)); // 528117: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 528118: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 52811d: add esp, 4
        R.m.w32(((0xae23d4) | 0) >>> 0, (R.esi >>> 0)); // 528120: mov dword ptr [0xae23d4], esi
        R.m.w32(((0xae237c) | 0) >>> 0, (R.esi >>> 0)); // 528126: mov dword ptr [0xae237c], esi
        pc = 0x52812c; continue;
      case 0x52812c:
        R.eax = (R.m.u32(((0xae23c8) | 0) >>> 0)) | 0; // 52812c: mov eax, dword ptr [0xae23c8]
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 528131: cmp eax, esi
        if (R.zf) { pc = 0x52814a; continue; } // 528133: je 0x52814a
        pc = 0x528135; continue;
      case 0x528135:
        R.push((R.eax >>> 0)); // 528135: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 528136: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 52813b: add esp, 4
        R.m.w32(((0xae23c8) | 0) >>> 0, (R.esi >>> 0)); // 52813e: mov dword ptr [0xae23c8], esi
        R.m.w32(((0xae2370) | 0) >>> 0, (R.esi >>> 0)); // 528144: mov dword ptr [0xae2370], esi
        pc = 0x52814a; continue;
      case 0x52814a:
        R.eax = (R.m.u32(((0xae2404) | 0) >>> 0)) | 0; // 52814a: mov eax, dword ptr [0xae2404]
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 52814f: cmp eax, esi
        if (R.zf) { pc = 0x528168; continue; } // 528151: je 0x528168
        pc = 0x528153; continue;
      case 0x528153:
        R.push((R.eax >>> 0)); // 528153: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 528154: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 528159: add esp, 4
        R.m.w32(((0xae2404) | 0) >>> 0, (R.esi >>> 0)); // 52815c: mov dword ptr [0xae2404], esi
        R.m.w32(((0xae2400) | 0) >>> 0, (R.esi >>> 0)); // 528162: mov dword ptr [0xae2400], esi
        pc = 0x528168; continue;
      case 0x528168:
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 528168: mov eax, dword ptr [0xae23bc]
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 52816d: cmp eax, esi
        if (R.zf) { pc = 0x528186; continue; } // 52816f: je 0x528186
        pc = 0x528171; continue;
      case 0x528171:
        R.push((R.eax >>> 0)); // 528171: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 528172: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 528177: add esp, 4
        R.m.w32(((0xae23bc) | 0) >>> 0, (R.esi >>> 0)); // 52817a: mov dword ptr [0xae23bc], esi
        R.m.w32(((0xae2364) | 0) >>> 0, (R.esi >>> 0)); // 528180: mov dword ptr [0xae2364], esi
        pc = 0x528186; continue;
      case 0x528186:
        R.eax = (R.m.u32(((0xae23c4) | 0) >>> 0)) | 0; // 528186: mov eax, dword ptr [0xae23c4]
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 52818b: cmp eax, esi
        if (R.zf) { pc = 0x5281a4; continue; } // 52818d: je 0x5281a4
        pc = 0x52818f; continue;
      case 0x52818f:
        R.push((R.eax >>> 0)); // 52818f: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 528190: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 528195: add esp, 4
        R.m.w32(((0xae23c4) | 0) >>> 0, (R.esi >>> 0)); // 528198: mov dword ptr [0xae23c4], esi
        R.m.w32(((0xae236c) | 0) >>> 0, (R.esi >>> 0)); // 52819e: mov dword ptr [0xae236c], esi
        pc = 0x5281a4; continue;
      case 0x5281a4:
        R.eax = (R.m.u32(((0xae23c0) | 0) >>> 0)) | 0; // 5281a4: mov eax, dword ptr [0xae23c0]
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 5281a9: cmp eax, esi
        if (R.zf) { pc = 0x5281c2; continue; } // 5281ab: je 0x5281c2
        pc = 0x5281ad; continue;
      case 0x5281ad:
        R.push((R.eax >>> 0)); // 5281ad: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 5281ae: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5281b3: add esp, 4
        R.m.w32(((0xae23c0) | 0) >>> 0, (R.esi >>> 0)); // 5281b6: mov dword ptr [0xae23c0], esi
        R.m.w32(((0xae2368) | 0) >>> 0, (R.esi >>> 0)); // 5281bc: mov dword ptr [0xae2368], esi
        pc = 0x5281c2; continue;
      case 0x5281c2:
        R.eax = (R.m.u32(((0xae23e8) | 0) >>> 0)) | 0; // 5281c2: mov eax, dword ptr [0xae23e8]
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 5281c7: cmp eax, esi
        if (R.zf) { pc = 0x5281e0; continue; } // 5281c9: je 0x5281e0
        pc = 0x5281cb; continue;
      case 0x5281cb:
        R.push((R.eax >>> 0)); // 5281cb: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 5281cc: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5281d1: add esp, 4
        R.m.w32(((0xae23e8) | 0) >>> 0, (R.esi >>> 0)); // 5281d4: mov dword ptr [0xae23e8], esi
        R.m.w32(((0xae2390) | 0) >>> 0, (R.esi >>> 0)); // 5281da: mov dword ptr [0xae2390], esi
        pc = 0x5281e0; continue;
      case 0x5281e0:
        R.eax = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 5281e0: mov eax, dword ptr [0xae23b4]
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 5281e5: cmp eax, esi
        if (R.zf) { pc = 0x52820a; continue; } // 5281e7: je 0x52820a
        pc = 0x5281e9; continue;
      case 0x5281e9:
        R.push((R.eax >>> 0)); // 5281e9: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 5281ea: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5281ef: add esp, 4
        R.m.w32(((0xae23b4) | 0) >>> 0, (R.esi >>> 0)); // 5281f2: mov dword ptr [0xae23b4], esi
        R.m.w32(((0xae235c) | 0) >>> 0, (R.esi >>> 0)); // 5281f8: mov dword ptr [0xae235c], esi
        R.m.w32(((0xae23b8) | 0) >>> 0, (R.esi >>> 0)); // 5281fe: mov dword ptr [0xae23b8], esi
        R.m.w32(((0xae2360) | 0) >>> 0, (R.esi >>> 0)); // 528204: mov dword ptr [0xae2360], esi
        pc = 0x52820a; continue;
      case 0x52820a:
        R.sub(R.m.u32(((0xae2340) | 0) >>> 0), (R.esi >>> 0), 32); // 52820a: cmp dword ptr [0xae2340], esi
        if (R.zf) { pc = 0x5282b1; continue; } // 528210: je 0x5282b1
        pc = 0x528216; continue;
      case 0x528216:
        R.m.w32(((0xae23f0) | 0) >>> 0, (R.esi >>> 0)); // 528216: mov dword ptr [0xae23f0], esi
        R.m.w32(((0xae23f4) | 0) >>> 0, (R.esi >>> 0)); // 52821c: mov dword ptr [0xae23f4], esi
        R.m.w32(((0xae23f8) | 0) >>> 0, (R.esi >>> 0)); // 528222: mov dword ptr [0xae23f8], esi
        R.m.w32(((0xae23ac) | 0) >>> 0, (R.esi >>> 0)); // 528228: mov dword ptr [0xae23ac], esi
        R.m.w32(((0xae23e0) | 0) >>> 0, (R.esi >>> 0)); // 52822e: mov dword ptr [0xae23e0], esi
        R.m.w32(((0xae23d0) | 0) >>> 0, (R.esi >>> 0)); // 528234: mov dword ptr [0xae23d0], esi
        R.m.w32(((0xae23d8) | 0) >>> 0, (R.esi >>> 0)); // 52823a: mov dword ptr [0xae23d8], esi
        R.m.w32(((0xae23dc) | 0) >>> 0, (R.esi >>> 0)); // 528240: mov dword ptr [0xae23dc], esi
        R.m.w32(((0xae23ec) | 0) >>> 0, (R.esi >>> 0)); // 528246: mov dword ptr [0xae23ec], esi
        R.m.w32(((0xae23a8) | 0) >>> 0, (R.esi >>> 0)); // 52824c: mov dword ptr [0xae23a8], esi
        R.m.w32(((0xae23b0) | 0) >>> 0, (R.esi >>> 0)); // 528252: mov dword ptr [0xae23b0], esi
        R.m.w32(((0xae23c0) | 0) >>> 0, (R.esi >>> 0)); // 528258: mov dword ptr [0xae23c0], esi
        R.m.w32(((0xae23c4) | 0) >>> 0, (R.esi >>> 0)); // 52825e: mov dword ptr [0xae23c4], esi
        R.m.w32(((0xae2398) | 0) >>> 0, (R.esi >>> 0)); // 528264: mov dword ptr [0xae2398], esi
        R.m.w32(((0xae239c) | 0) >>> 0, (R.esi >>> 0)); // 52826a: mov dword ptr [0xae239c], esi
        R.m.w32(((0xae23a0) | 0) >>> 0, (R.esi >>> 0)); // 528270: mov dword ptr [0xae23a0], esi
        R.m.w32(((0xae2354) | 0) >>> 0, (R.esi >>> 0)); // 528276: mov dword ptr [0xae2354], esi
        R.m.w32(((0xae2388) | 0) >>> 0, (R.esi >>> 0)); // 52827c: mov dword ptr [0xae2388], esi
        R.m.w32(((0xae2378) | 0) >>> 0, (R.esi >>> 0)); // 528282: mov dword ptr [0xae2378], esi
        R.m.w32(((0xae2380) | 0) >>> 0, (R.esi >>> 0)); // 528288: mov dword ptr [0xae2380], esi
        R.m.w32(((0xae2384) | 0) >>> 0, (R.esi >>> 0)); // 52828e: mov dword ptr [0xae2384], esi
        R.m.w32(((0xae2394) | 0) >>> 0, (R.esi >>> 0)); // 528294: mov dword ptr [0xae2394], esi
        R.m.w32(((0xae2350) | 0) >>> 0, (R.esi >>> 0)); // 52829a: mov dword ptr [0xae2350], esi
        R.m.w32(((0xae2358) | 0) >>> 0, (R.esi >>> 0)); // 5282a0: mov dword ptr [0xae2358], esi
        R.m.w32(((0xae2368) | 0) >>> 0, (R.esi >>> 0)); // 5282a6: mov dword ptr [0xae2368], esi
        pc = 0x5284d9; continue; // 5282ac: jmp 0x5284d9
      case 0x5282b1:
        R.eax = (R.m.u32(((0xae23f0) | 0) >>> 0)) | 0; // 5282b1: mov eax, dword ptr [0xae23f0]
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 5282b6: cmp eax, esi
        if (R.zf) { pc = 0x5282cf; continue; } // 5282b8: je 0x5282cf
        pc = 0x5282ba; continue;
      case 0x5282ba:
        R.push((R.eax >>> 0)); // 5282ba: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 5282bb: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5282c0: add esp, 4
        R.m.w32(((0xae23f0) | 0) >>> 0, (R.esi >>> 0)); // 5282c3: mov dword ptr [0xae23f0], esi
        R.m.w32(((0xae2398) | 0) >>> 0, (R.esi >>> 0)); // 5282c9: mov dword ptr [0xae2398], esi
        pc = 0x5282cf; continue;
      case 0x5282cf:
        R.eax = (R.m.u32(((0xae23f4) | 0) >>> 0)) | 0; // 5282cf: mov eax, dword ptr [0xae23f4]
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 5282d4: cmp eax, esi
        if (R.zf) { pc = 0x5282fb; continue; } // 5282d6: je 0x5282fb
        pc = 0x5282d8; continue;
      case 0x5282d8:
        R.ecx = (R.m.u32(((0xae2340) | 0) >>> 0)) | 0; // 5282d8: mov ecx, dword ptr [0xae2340]
        R.push((R.eax >>> 0)); // 5282de: push eax
        R.sub((R.ecx >>> 0), (R.esi >>> 0), 32); // 5282df: cmp ecx, esi
        if (R.zf) { pc = 0x5282e7; continue; } // 5282e1: je 0x5282e7
        pc = 0x5282e3; continue;
      case 0x5282e3:
        R.callInd((R.edi >>> 0)); // 5282e3: call edi
        pc = 0x5282ef; continue; // 5282e5: jmp 0x5282ef
      case 0x5282e7:
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 5282e7: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5282ec: add esp, 4
        pc = 0x5282ef; continue;
      case 0x5282ef:
        R.m.w32(((0xae23f4) | 0) >>> 0, (R.esi >>> 0)); // 5282ef: mov dword ptr [0xae23f4], esi
        R.m.w32(((0xae239c) | 0) >>> 0, (R.esi >>> 0)); // 5282f5: mov dword ptr [0xae239c], esi
        pc = 0x5282fb; continue;
      case 0x5282fb:
        R.eax = (R.m.u32(((0xae23f8) | 0) >>> 0)) | 0; // 5282fb: mov eax, dword ptr [0xae23f8]
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 528300: cmp eax, esi
        if (R.zf) { pc = 0x528327; continue; } // 528302: je 0x528327
        pc = 0x528304; continue;
      case 0x528304:
        R.ecx = (R.m.u32(((0xae2340) | 0) >>> 0)) | 0; // 528304: mov ecx, dword ptr [0xae2340]
        R.push((R.eax >>> 0)); // 52830a: push eax
        R.sub((R.ecx >>> 0), (R.esi >>> 0), 32); // 52830b: cmp ecx, esi
        if (R.zf) { pc = 0x528313; continue; } // 52830d: je 0x528313
        pc = 0x52830f; continue;
      case 0x52830f:
        R.callInd((R.edi >>> 0)); // 52830f: call edi
        pc = 0x52831b; continue; // 528311: jmp 0x52831b
      case 0x528313:
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 528313: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 528318: add esp, 4
        pc = 0x52831b; continue;
      case 0x52831b:
        R.m.w32(((0xae23f8) | 0) >>> 0, (R.esi >>> 0)); // 52831b: mov dword ptr [0xae23f8], esi
        R.m.w32(((0xae23a0) | 0) >>> 0, (R.esi >>> 0)); // 528321: mov dword ptr [0xae23a0], esi
        pc = 0x528327; continue;
      case 0x528327:
        R.eax = (R.m.u32(((0xae23ac) | 0) >>> 0)) | 0; // 528327: mov eax, dword ptr [0xae23ac]
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 52832c: cmp eax, esi
        if (R.zf) { pc = 0x528353; continue; } // 52832e: je 0x528353
        pc = 0x528330; continue;
      case 0x528330:
        R.ecx = (R.m.u32(((0xae2340) | 0) >>> 0)) | 0; // 528330: mov ecx, dword ptr [0xae2340]
        R.push((R.eax >>> 0)); // 528336: push eax
        R.sub((R.ecx >>> 0), (R.esi >>> 0), 32); // 528337: cmp ecx, esi
        if (R.zf) { pc = 0x52833f; continue; } // 528339: je 0x52833f
        pc = 0x52833b; continue;
      case 0x52833b:
        R.callInd((R.edi >>> 0)); // 52833b: call edi
        pc = 0x528347; continue; // 52833d: jmp 0x528347
      case 0x52833f:
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 52833f: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 528344: add esp, 4
        pc = 0x528347; continue;
      case 0x528347:
        R.m.w32(((0xae23ac) | 0) >>> 0, (R.esi >>> 0)); // 528347: mov dword ptr [0xae23ac], esi
        R.m.w32(((0xae2354) | 0) >>> 0, (R.esi >>> 0)); // 52834d: mov dword ptr [0xae2354], esi
        pc = 0x528353; continue;
      case 0x528353:
        R.eax = (R.m.u32(((0xae23e0) | 0) >>> 0)) | 0; // 528353: mov eax, dword ptr [0xae23e0]
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 528358: cmp eax, esi
        if (R.zf) { pc = 0x52837f; continue; } // 52835a: je 0x52837f
        pc = 0x52835c; continue;
      case 0x52835c:
        R.ecx = (R.m.u32(((0xae2340) | 0) >>> 0)) | 0; // 52835c: mov ecx, dword ptr [0xae2340]
        R.push((R.eax >>> 0)); // 528362: push eax
        R.sub((R.ecx >>> 0), (R.esi >>> 0), 32); // 528363: cmp ecx, esi
        if (R.zf) { pc = 0x52836b; continue; } // 528365: je 0x52836b
        pc = 0x528367; continue;
      case 0x528367:
        R.callInd((R.edi >>> 0)); // 528367: call edi
        pc = 0x528373; continue; // 528369: jmp 0x528373
      case 0x52836b:
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 52836b: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 528370: add esp, 4
        pc = 0x528373; continue;
      case 0x528373:
        R.m.w32(((0xae23e0) | 0) >>> 0, (R.esi >>> 0)); // 528373: mov dword ptr [0xae23e0], esi
        R.m.w32(((0xae2388) | 0) >>> 0, (R.esi >>> 0)); // 528379: mov dword ptr [0xae2388], esi
        pc = 0x52837f; continue;
      case 0x52837f:
        R.eax = (R.m.u32(((0xae23d0) | 0) >>> 0)) | 0; // 52837f: mov eax, dword ptr [0xae23d0]
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 528384: cmp eax, esi
        if (R.zf) { pc = 0x5283ab; continue; } // 528386: je 0x5283ab
        pc = 0x528388; continue;
      case 0x528388:
        R.ecx = (R.m.u32(((0xae2340) | 0) >>> 0)) | 0; // 528388: mov ecx, dword ptr [0xae2340]
        R.push((R.eax >>> 0)); // 52838e: push eax
        R.sub((R.ecx >>> 0), (R.esi >>> 0), 32); // 52838f: cmp ecx, esi
        if (R.zf) { pc = 0x528397; continue; } // 528391: je 0x528397
        pc = 0x528393; continue;
      case 0x528393:
        R.callInd((R.edi >>> 0)); // 528393: call edi
        pc = 0x52839f; continue; // 528395: jmp 0x52839f
      case 0x528397:
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 528397: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 52839c: add esp, 4
        pc = 0x52839f; continue;
      case 0x52839f:
        R.m.w32(((0xae23d0) | 0) >>> 0, (R.esi >>> 0)); // 52839f: mov dword ptr [0xae23d0], esi
        R.m.w32(((0xae2378) | 0) >>> 0, (R.esi >>> 0)); // 5283a5: mov dword ptr [0xae2378], esi
        pc = 0x5283ab; continue;
      case 0x5283ab:
        R.eax = (R.m.u32(((0xae23d8) | 0) >>> 0)) | 0; // 5283ab: mov eax, dword ptr [0xae23d8]
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 5283b0: cmp eax, esi
        if (R.zf) { pc = 0x5283d7; continue; } // 5283b2: je 0x5283d7
        pc = 0x5283b4; continue;
      case 0x5283b4:
        R.ecx = (R.m.u32(((0xae2340) | 0) >>> 0)) | 0; // 5283b4: mov ecx, dword ptr [0xae2340]
        R.push((R.eax >>> 0)); // 5283ba: push eax
        R.sub((R.ecx >>> 0), (R.esi >>> 0), 32); // 5283bb: cmp ecx, esi
        if (R.zf) { pc = 0x5283c3; continue; } // 5283bd: je 0x5283c3
        pc = 0x5283bf; continue;
      case 0x5283bf:
        R.callInd((R.edi >>> 0)); // 5283bf: call edi
        pc = 0x5283cb; continue; // 5283c1: jmp 0x5283cb
      case 0x5283c3:
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 5283c3: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5283c8: add esp, 4
        pc = 0x5283cb; continue;
      case 0x5283cb:
        R.m.w32(((0xae23d8) | 0) >>> 0, (R.esi >>> 0)); // 5283cb: mov dword ptr [0xae23d8], esi
        R.m.w32(((0xae2380) | 0) >>> 0, (R.esi >>> 0)); // 5283d1: mov dword ptr [0xae2380], esi
        pc = 0x5283d7; continue;
      case 0x5283d7:
        R.eax = (R.m.u32(((0xae23dc) | 0) >>> 0)) | 0; // 5283d7: mov eax, dword ptr [0xae23dc]
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 5283dc: cmp eax, esi
        if (R.zf) { pc = 0x528403; continue; } // 5283de: je 0x528403
        pc = 0x5283e0; continue;
      case 0x5283e0:
        R.ecx = (R.m.u32(((0xae2340) | 0) >>> 0)) | 0; // 5283e0: mov ecx, dword ptr [0xae2340]
        R.push((R.eax >>> 0)); // 5283e6: push eax
        R.sub((R.ecx >>> 0), (R.esi >>> 0), 32); // 5283e7: cmp ecx, esi
        if (R.zf) { pc = 0x5283ef; continue; } // 5283e9: je 0x5283ef
        pc = 0x5283eb; continue;
      case 0x5283eb:
        R.callInd((R.edi >>> 0)); // 5283eb: call edi
        pc = 0x5283f7; continue; // 5283ed: jmp 0x5283f7
      case 0x5283ef:
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 5283ef: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5283f4: add esp, 4
        pc = 0x5283f7; continue;
      case 0x5283f7:
        R.m.w32(((0xae23dc) | 0) >>> 0, (R.esi >>> 0)); // 5283f7: mov dword ptr [0xae23dc], esi
        R.m.w32(((0xae2384) | 0) >>> 0, (R.esi >>> 0)); // 5283fd: mov dword ptr [0xae2384], esi
        pc = 0x528403; continue;
      case 0x528403:
        R.eax = (R.m.u32(((0xae23ec) | 0) >>> 0)) | 0; // 528403: mov eax, dword ptr [0xae23ec]
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 528408: cmp eax, esi
        if (R.zf) { pc = 0x52842f; continue; } // 52840a: je 0x52842f
        pc = 0x52840c; continue;
      case 0x52840c:
        R.ecx = (R.m.u32(((0xae2340) | 0) >>> 0)) | 0; // 52840c: mov ecx, dword ptr [0xae2340]
        R.push((R.eax >>> 0)); // 528412: push eax
        R.sub((R.ecx >>> 0), (R.esi >>> 0), 32); // 528413: cmp ecx, esi
        if (R.zf) { pc = 0x52841b; continue; } // 528415: je 0x52841b
        pc = 0x528417; continue;
      case 0x528417:
        R.callInd((R.edi >>> 0)); // 528417: call edi
        pc = 0x528423; continue; // 528419: jmp 0x528423
      case 0x52841b:
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 52841b: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 528420: add esp, 4
        pc = 0x528423; continue;
      case 0x528423:
        R.m.w32(((0xae23ec) | 0) >>> 0, (R.esi >>> 0)); // 528423: mov dword ptr [0xae23ec], esi
        R.m.w32(((0xae2394) | 0) >>> 0, (R.esi >>> 0)); // 528429: mov dword ptr [0xae2394], esi
        pc = 0x52842f; continue;
      case 0x52842f:
        R.eax = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 52842f: mov eax, dword ptr [0xae23a8]
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 528434: cmp eax, esi
        if (R.zf) { pc = 0x52845b; continue; } // 528436: je 0x52845b
        pc = 0x528438; continue;
      case 0x528438:
        R.ecx = (R.m.u32(((0xae2340) | 0) >>> 0)) | 0; // 528438: mov ecx, dword ptr [0xae2340]
        R.push((R.eax >>> 0)); // 52843e: push eax
        R.sub((R.ecx >>> 0), (R.esi >>> 0), 32); // 52843f: cmp ecx, esi
        if (R.zf) { pc = 0x528447; continue; } // 528441: je 0x528447
        pc = 0x528443; continue;
      case 0x528443:
        R.callInd((R.edi >>> 0)); // 528443: call edi
        pc = 0x52844f; continue; // 528445: jmp 0x52844f
      case 0x528447:
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 528447: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 52844c: add esp, 4
        pc = 0x52844f; continue;
      case 0x52844f:
        R.m.w32(((0xae23a8) | 0) >>> 0, (R.esi >>> 0)); // 52844f: mov dword ptr [0xae23a8], esi
        R.m.w32(((0xae2350) | 0) >>> 0, (R.esi >>> 0)); // 528455: mov dword ptr [0xae2350], esi
        pc = 0x52845b; continue;
      case 0x52845b:
        R.eax = (R.m.u32(((0xae23b0) | 0) >>> 0)) | 0; // 52845b: mov eax, dword ptr [0xae23b0]
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 528460: cmp eax, esi
        if (R.zf) { pc = 0x528487; continue; } // 528462: je 0x528487
        pc = 0x528464; continue;
      case 0x528464:
        R.ecx = (R.m.u32(((0xae2340) | 0) >>> 0)) | 0; // 528464: mov ecx, dword ptr [0xae2340]
        R.push((R.eax >>> 0)); // 52846a: push eax
        R.sub((R.ecx >>> 0), (R.esi >>> 0), 32); // 52846b: cmp ecx, esi
        if (R.zf) { pc = 0x528473; continue; } // 52846d: je 0x528473
        pc = 0x52846f; continue;
      case 0x52846f:
        R.callInd((R.edi >>> 0)); // 52846f: call edi
        pc = 0x52847b; continue; // 528471: jmp 0x52847b
      case 0x528473:
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 528473: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 528478: add esp, 4
        pc = 0x52847b; continue;
      case 0x52847b:
        R.m.w32(((0xae23b0) | 0) >>> 0, (R.esi >>> 0)); // 52847b: mov dword ptr [0xae23b0], esi
        R.m.w32(((0xae2358) | 0) >>> 0, (R.esi >>> 0)); // 528481: mov dword ptr [0xae2358], esi
        pc = 0x528487; continue;
      case 0x528487:
        R.eax = (R.m.u32(((0xae23c0) | 0) >>> 0)) | 0; // 528487: mov eax, dword ptr [0xae23c0]
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 52848c: cmp eax, esi
        if (R.zf) { pc = 0x5284b3; continue; } // 52848e: je 0x5284b3
        pc = 0x528490; continue;
      case 0x528490:
        R.ecx = (R.m.u32(((0xae2340) | 0) >>> 0)) | 0; // 528490: mov ecx, dword ptr [0xae2340]
        R.push((R.eax >>> 0)); // 528496: push eax
        R.sub((R.ecx >>> 0), (R.esi >>> 0), 32); // 528497: cmp ecx, esi
        if (R.zf) { pc = 0x52849f; continue; } // 528499: je 0x52849f
        pc = 0x52849b; continue;
      case 0x52849b:
        R.callInd((R.edi >>> 0)); // 52849b: call edi
        pc = 0x5284a7; continue; // 52849d: jmp 0x5284a7
      case 0x52849f:
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 52849f: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5284a4: add esp, 4
        pc = 0x5284a7; continue;
      case 0x5284a7:
        R.m.w32(((0xae23c0) | 0) >>> 0, (R.esi >>> 0)); // 5284a7: mov dword ptr [0xae23c0], esi
        R.m.w32(((0xae2368) | 0) >>> 0, (R.esi >>> 0)); // 5284ad: mov dword ptr [0xae2368], esi
        pc = 0x5284b3; continue;
      case 0x5284b3:
        R.eax = (R.m.u32(((0xae23c4) | 0) >>> 0)) | 0; // 5284b3: mov eax, dword ptr [0xae23c4]
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 5284b8: cmp eax, esi
        if (R.zf) { pc = 0x5284df; continue; } // 5284ba: je 0x5284df
        pc = 0x5284bc; continue;
      case 0x5284bc:
        R.ecx = (R.m.u32(((0xae2340) | 0) >>> 0)) | 0; // 5284bc: mov ecx, dword ptr [0xae2340]
        R.push((R.eax >>> 0)); // 5284c2: push eax
        R.sub((R.ecx >>> 0), (R.esi >>> 0), 32); // 5284c3: cmp ecx, esi
        if (R.zf) { pc = 0x5284cb; continue; } // 5284c5: je 0x5284cb
        pc = 0x5284c7; continue;
      case 0x5284c7:
        R.callInd((R.edi >>> 0)); // 5284c7: call edi
        pc = 0x5284d3; continue; // 5284c9: jmp 0x5284d3
      case 0x5284cb:
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 5284cb: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5284d0: add esp, 4
        pc = 0x5284d3; continue;
      case 0x5284d3:
        R.m.w32(((0xae23c4) | 0) >>> 0, (R.esi >>> 0)); // 5284d3: mov dword ptr [0xae23c4], esi
        pc = 0x5284d9; continue;
      case 0x5284d9:
        R.m.w32(((0xae236c) | 0) >>> 0, (R.esi >>> 0)); // 5284d9: mov dword ptr [0xae236c], esi
        pc = 0x5284df; continue;
      case 0x5284df:
        R.eax = (R.m.u32(((0xae23fc) | 0) >>> 0)) | 0; // 5284df: mov eax, dword ptr [0xae23fc]
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 5284e4: cmp eax, esi
        if (R.zf) { pc = 0x5284f7; continue; } // 5284e6: je 0x5284f7
        pc = 0x5284e8; continue;
      case 0x5284e8:
        R.push((R.eax >>> 0)); // 5284e8: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 5284e9: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5284ee: add esp, 4
        R.m.w32(((0xae23fc) | 0) >>> 0, (R.esi >>> 0)); // 5284f1: mov dword ptr [0xae23fc], esi
        pc = 0x5284f7; continue;
      case 0x5284f7:
        R.ecx = (R.m.u32(((0xae2408) | 0) >>> 0)) | 0; // 5284f7: mov ecx, dword ptr [0xae2408]
        R.sub((R.ecx >>> 0), (R.esi >>> 0), 32); // 5284fd: cmp ecx, esi
        if (R.zf) { pc = 0x528517; continue; } // 5284ff: je 0x528517
        pc = 0x528501; continue;
      case 0x528501:
        R.edi = ((R.ecx >>> 0)) | 0; // 528501: mov edi, ecx
        R.call(0x544f30, { n: 0, thisEcx: true, calleeClean: false }); // 528503: call 0x544f30
        R.push((R.edi >>> 0)); // 528508: push edi
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 528509: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 52850e: add esp, 4
        R.m.w32(((0xae2408) | 0) >>> 0, (R.esi >>> 0)); // 528511: mov dword ptr [0xae2408], esi
        pc = 0x528517; continue;
      case 0x528517:
        R.push(0x9b5b38); // 528517: push 0x9b5b38
        R.m.w32(((0x9b5984) | 0) >>> 0, 0xffffffff); // 52851c: mov dword ptr [0x9b5984], 0xffffffff
        R.call(0x90cd50, { n: 1, thisEcx: false, calleeClean: false }); // 528526: call 0x90cd50
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 52852b: add esp, 4
        R.edi = (R.pop()) | 0; // 52852e: pop edi
        R.esi = (R.pop()) | 0; // 52852f: pop esi
        return R.ret(0); // 528530: ret 
      default: throw new Error(`f_528080: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
