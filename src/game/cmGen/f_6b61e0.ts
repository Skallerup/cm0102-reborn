// 0x6b61e0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 48db80=1tc, 4b0870=1, 53b3d0=1, 53b900=1, 5c6710=1tc, 7e6f20=1c
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6b61e0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6b61e0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6b61e0:
        R.push((R.ebx >>> 0)); // 6b61e0: push ebx
        R.edx = (R.m.u32(((0x9cf668) | 0) >>> 0)) | 0; // 6b61e1: mov edx, dword ptr [0x9cf668]
        R.push((R.ebp >>> 0)); // 6b61e7: push ebp
        R.ebp = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 6b61e8: mov ebp, dword ptr [esp + 0xc]
        R.push((R.esi >>> 0)); // 6b61ec: push esi
        R.push((R.edi >>> 0)); // 6b61ed: push edi
        R.ecx = (R.m.u32(((R.ebp + 0x14) | 0) >>> 0)) | 0; // 6b61ee: mov ecx, dword ptr [ebp + 0x14]
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 6b61f1: mov eax, dword ptr [ecx]
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 6b61f3: cmp eax, edx
        if (R.zf) { pc = 0x6b64b1; continue; } // 6b61f5: je 0x6b64b1
        pc = 0x6b61fb; continue;
      case 0x6b61fb:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf684) | 0) >>> 0), 32); // 6b61fb: cmp eax, dword ptr [0x9cf684]
        if (R.zf) { pc = 0x6b64b1; continue; } // 6b6201: je 0x6b64b1
        pc = 0x6b6207; continue;
      case 0x6b6207:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf794) | 0) >>> 0), 32); // 6b6207: cmp eax, dword ptr [0x9cf794]
        if (R.zf) { pc = 0x6b627a; continue; } // 6b620d: je 0x6b627a
        pc = 0x6b620f; continue;
      case 0x6b620f:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf798) | 0) >>> 0), 32); // 6b620f: cmp eax, dword ptr [0x9cf798]
        if (R.zf) { pc = 0x6b627a; continue; } // 6b6215: je 0x6b627a
        pc = 0x6b6217; continue;
      case 0x6b6217:
        R.push((R.ecx >>> 0)); // 6b6217: push ecx
        R.ecx = (R.m.u32(((0xae2c74) | 0) >>> 0)) | 0; // 6b6218: mov ecx, dword ptr [0xae2c74]
        R.call(0x5c6710, { n: 1, thisEcx: true, calleeClean: true }); // 6b621e: call 0x5c6710
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6b6223: test eax, eax
        if (R.zf) { pc = 0x6b6281; continue; } // 6b6225: je 0x6b6281
        pc = 0x6b6227; continue;
      case 0x6b6227:
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 6b6227: xor esi, esi
        R.ebx = (0x1) | 0; // 6b6229: mov ebx, 1
        pc = 0x6b622e; continue;
      case 0x6b622e:
        R.eax = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 6b622e: mov eax, dword ptr [0xae2364]
        R.ecx = (((((R.esi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6b6233: movsx ecx, si
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6b6236: sub eax, ecx
        R.ecx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 6b6238: mov ecx, dword ptr [0xae23bc]
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 6b623e: dec eax
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 6b623f: lea edx, [eax + eax*4]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 6b6242: lea eax, [eax + edx*2]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6b6245: lea eax, [eax + eax*4]
        R.eax = (((R.ecx + R.eax * 2) | 0)) | 0; // 6b6248: lea eax, [ecx + eax*2]
        R.sub(R.m.u8(((R.eax + 0x5f) | 0) >>> 0), ((R.ebx >>> 0) & 0xff), 8); // 6b624b: cmp byte ptr [eax + 0x5f], bl
        if (!R.zf) { pc = 0x6b6273; continue; } // 6b624e: jne 0x6b6273
        pc = 0x6b6250; continue;
      case 0x6b6250:
        R.eax = (R.m.u32(((R.eax + 0x39) | 0) >>> 0)) | 0; // 6b6250: mov eax, dword ptr [eax + 0x39]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6b6253: test eax, eax
        if (R.zf) { pc = 0x6b6273; continue; } // 6b6255: je 0x6b6273
        pc = 0x6b6257; continue;
      case 0x6b6257:
        R.edx = (R.m.u32(((R.ebp + 0x14) | 0) >>> 0)) | 0; // 6b6257: mov edx, dword ptr [ebp + 0x14]
        R.ecx = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 6b625a: mov ecx, dword ptr [0xadadfc]
        R.push((R.eax >>> 0)); // 6b6260: push eax
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 6b6261: mov eax, dword ptr [edx]
        R.ecx = (R.m.u32(((R.ecx + R.eax * 4) | 0) >>> 0)) | 0; // 6b6263: mov ecx, dword ptr [ecx + eax*4]
        R.call(0x48db80, { n: 1, thisEcx: true, calleeClean: true }); // 6b6266: call 0x48db80
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6b626b: test al, al
        if (!R.zf) { pc = 0x6b632c; continue; } // 6b626d: jne 0x6b632c
        pc = 0x6b6273; continue;
      case 0x6b6273:
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 6b6273: inc esi
        R.sub(((R.esi >>> 0) & 0xffff), 0x10, 16); // 6b6274: cmp si, 0x10
        if (R.cL) { pc = 0x6b622e; continue; } // 6b6278: jl 0x6b622e
        pc = 0x6b627a; continue;
      case 0x6b627a:
        R.edi = (R.pop()) | 0; // 6b627a: pop edi
        R.esi = (R.pop()) | 0; // 6b627b: pop esi
        R.ebp = (R.pop()) | 0; // 6b627c: pop ebp
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6b627d: xor eax, eax
        R.ebx = (R.pop()) | 0; // 6b627f: pop ebx
        return R.ret(0); // 6b6280: ret 
      case 0x6b6281:
        R.edx = (R.m.u32(((R.ebp + 0x14) | 0) >>> 0)) | 0; // 6b6281: mov edx, dword ptr [ebp + 0x14]
        R.ecx = (R.m.u32(((0x9cf6f8) | 0) >>> 0)) | 0; // 6b6284: mov ecx, dword ptr [0x9cf6f8]
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 6b628a: mov eax, dword ptr [edx]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 6b628c: cmp eax, ecx
        if (!R.zf) { pc = 0x6b62a3; continue; } // 6b628e: jne 0x6b62a3
        pc = 0x6b6290; continue;
      case 0x6b6290:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.ebp + 0x30) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6b6290: mov cx, word ptr [ebp + 0x30]
        R.push((R.ecx >>> 0)); // 6b6294: push ecx
        R.call(0x4b0870, { n: 1, thisEcx: false, calleeClean: false }); // 6b6295: call 0x4b0870
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6b629a: add esp, 4
        R.sub(((R.eax >>> 0) & 0xffff), 0x96, 16); // 6b629d: cmp ax, 0x96
        if (!R.zf) { pc = 0x6b627a; continue; } // 6b62a1: jne 0x6b627a
        pc = 0x6b62a3; continue;
      case 0x6b62a3:
        R.eax = (R.m.u32(((R.ebp + 0x14) | 0) >>> 0)) | 0; // 6b62a3: mov eax, dword ptr [ebp + 0x14]
        R.ecx = (R.m.u32(((R.eax + 0x5d) | 0) >>> 0)) | 0; // 6b62a6: mov ecx, dword ptr [eax + 0x5d]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6b62a9: test ecx, ecx
        if (R.zf) { pc = 0x6b634b; continue; } // 6b62ab: je 0x6b634b
        pc = 0x6b62b1; continue;
      case 0x6b62b1:
        R.ecx = (R.m.u32(((0xb74434) | 0) >>> 0)) | 0; // 6b62b1: mov ecx, dword ptr [0xb74434]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6b62b7: test ecx, ecx
        if (R.zf) { pc = 0x6b62c5; continue; } // 6b62b9: je 0x6b62c5
        pc = 0x6b62bb; continue;
      case 0x6b62bb:
        R.push((R.eax >>> 0)); // 6b62bb: push eax
        R.call(0x7e6f20, { n: 1, thisEcx: false, calleeClean: true }); // 6b62bc: call 0x7e6f20
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6b62c1: test eax, eax
        if (!R.zf) { pc = 0x6b627a; continue; } // 6b62c3: jne 0x6b627a
        pc = 0x6b62c5; continue;
      case 0x6b62c5:
        R.esi = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 6b62c5: mov esi, dword ptr [0xae23bc]
        R.edi = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 6b62cb: mov edi, dword ptr [0xae2364]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 6b62d1: xor ecx, ecx
        R.ebx = (0x1) | 0; // 6b62d3: mov ebx, 1
        pc = 0x6b62d8; continue;
      case 0x6b62d8:
        R.edx = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6b62d8: movsx edx, cx
        R.eax = ((R.edi >>> 0)) | 0; // 6b62db: mov eax, edi
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6b62dd: sub eax, edx
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 6b62df: dec eax
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 6b62e0: lea edx, [eax + eax*4]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 6b62e3: lea eax, [eax + edx*2]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6b62e6: lea eax, [eax + eax*4]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + R.eax * 2 + 0x5f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6b62e9: mov dl, byte ptr [esi + eax*2 + 0x5f]
        R.eax = (((R.esi + R.eax * 2) | 0)) | 0; // 6b62ed: lea eax, [esi + eax*2]
        R.sub(((R.edx >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 6b62f0: cmp dl, bl
        if (!R.zf) { pc = 0x6b630a; continue; } // 6b62f2: jne 0x6b630a
        pc = 0x6b62f4; continue;
      case 0x6b62f4:
        R.edx = (R.m.u32(((R.eax + 0x39) | 0) >>> 0)) | 0; // 6b62f4: mov edx, dword ptr [eax + 0x39]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 6b62f7: test edx, edx
        if (R.zf) { pc = 0x6b630a; continue; } // 6b62f9: je 0x6b630a
        pc = 0x6b62fb; continue;
      case 0x6b62fb:
        R.ebp = (R.m.u32(((R.ebp + 0x14) | 0) >>> 0)) | 0; // 6b62fb: mov ebp, dword ptr [ebp + 0x14]
        R.edx = (R.m.u32(((R.edx + 0x53) | 0) >>> 0)) | 0; // 6b62fe: mov edx, dword ptr [edx + 0x53]
        R.sub((R.edx >>> 0), R.m.u32(((R.ebp + 0x5d) | 0) >>> 0), 32); // 6b6301: cmp edx, dword ptr [ebp + 0x5d]
        if (R.zf) { pc = 0x6b6318; continue; } // 6b6304: je 0x6b6318
        pc = 0x6b6306; continue;
      case 0x6b6306:
        R.ebp = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 6b6306: mov ebp, dword ptr [esp + 0x14]
        pc = 0x6b630a; continue;
      case 0x6b630a:
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 6b630a: inc ecx
        R.sub(((R.ecx >>> 0) & 0xffff), 0x10, 16); // 6b630b: cmp cx, 0x10
        if (R.cL) { pc = 0x6b62d8; continue; } // 6b630f: jl 0x6b62d8
        pc = 0x6b6311; continue;
      case 0x6b6311:
        R.edi = (R.pop()) | 0; // 6b6311: pop edi
        R.esi = (R.pop()) | 0; // 6b6312: pop esi
        R.ebp = (R.pop()) | 0; // 6b6313: pop ebp
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6b6314: xor eax, eax
        R.ebx = (R.pop()) | 0; // 6b6316: pop ebx
        return R.ret(0); // 6b6317: ret 
      case 0x6b6318:
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 6b6318: mov ecx, dword ptr [esp + 0x14]
        R.edx = (R.m.u32(((R.ecx + 0x1c) | 0) >>> 0)) | 0; // 6b631c: mov edx, dword ptr [ecx + 0x1c]
        R.ecx = (R.m.u32(((R.ecx + 0x14) | 0) >>> 0)) | 0; // 6b631f: mov ecx, dword ptr [ecx + 0x14]
        R.sub(R.m.u32(((R.edx + 0x57) | 0) >>> 0), (R.ecx >>> 0), 32); // 6b6322: cmp dword ptr [edx + 0x57], ecx
        if (R.zf) { pc = 0x6b6333; continue; } // 6b6325: je 0x6b6333
        pc = 0x6b6327; continue;
      case 0x6b6327:
        R.sub(R.m.u32(((R.edx + 0x60) | 0) >>> 0), (R.ecx >>> 0), 32); // 6b6327: cmp dword ptr [edx + 0x60], ecx
        if (R.zf) { pc = 0x6b6333; continue; } // 6b632a: je 0x6b6333
        pc = 0x6b632c; continue;
      case 0x6b632c:
        R.edi = (R.pop()) | 0; // 6b632c: pop edi
        R.esi = (R.pop()) | 0; // 6b632d: pop esi
        R.eax = ((R.ebx >>> 0)) | 0; // 6b632e: mov eax, ebx
        R.ebp = (R.pop()) | 0; // 6b6330: pop ebp
        R.ebx = (R.pop()) | 0; // 6b6331: pop ebx
        return R.ret(0); // 6b6332: ret 
      case 0x6b6333:
        R.eax = (R.m.u32(((R.eax + 0x39) | 0) >>> 0)) | 0; // 6b6333: mov eax, dword ptr [eax + 0x39]
        R.sub(R.m.u32(((R.eax + 0x57) | 0) >>> 0), (R.ecx >>> 0), 32); // 6b6336: cmp dword ptr [eax + 0x57], ecx
        if (R.zf) { pc = 0x6b6344; continue; } // 6b6339: je 0x6b6344
        pc = 0x6b633b; continue;
      case 0x6b633b:
        R.sub(R.m.u32(((R.eax + 0x60) | 0) >>> 0), (R.ecx >>> 0), 32); // 6b633b: cmp dword ptr [eax + 0x60], ecx
        if (!R.zf) { pc = 0x6b627a; continue; } // 6b633e: jne 0x6b627a
        pc = 0x6b6344; continue;
      case 0x6b6344:
        R.edi = (R.pop()) | 0; // 6b6344: pop edi
        R.esi = (R.pop()) | 0; // 6b6345: pop esi
        R.eax = ((R.ebx >>> 0)) | 0; // 6b6346: mov eax, ebx
        R.ebp = (R.pop()) | 0; // 6b6348: pop ebp
        R.ebx = (R.pop()) | 0; // 6b6349: pop ebx
        return R.ret(0); // 6b634a: ret 
      case 0x6b634b:
        R.edi = (R.m.u32(((R.eax + 0x59) | 0) >>> 0)) | 0; // 6b634b: mov edi, dword ptr [eax + 0x59]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 6b634e: test edi, edi
        if (!R.zf) { pc = 0x6b6400; continue; } // 6b6350: jne 0x6b6400
        pc = 0x6b6356; continue;
      case 0x6b6356:
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 6b6356: mov edx, dword ptr [eax]
        R.eax = (R.m.u32(((0x9cf77c) | 0) >>> 0)) | 0; // 6b6358: mov eax, dword ptr [0x9cf77c]
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 6b635d: cmp edx, eax
        if (R.zf) { pc = 0x6b63d1; continue; } // 6b635f: je 0x6b63d1
        pc = 0x6b6361; continue;
      case 0x6b6361:
        R.sub((R.edx >>> 0), R.m.u32(((0x9cf7ac) | 0) >>> 0), 32); // 6b6361: cmp edx, dword ptr [0x9cf7ac]
        if (R.zf) { pc = 0x6b63d1; continue; } // 6b6367: je 0x6b63d1
        pc = 0x6b6369; continue;
      case 0x6b6369:
        R.sub((R.edx >>> 0), R.m.u32(((0x9cf774) | 0) >>> 0), 32); // 6b6369: cmp edx, dword ptr [0x9cf774]
        if (!R.zf) { pc = 0x6b6379; continue; } // 6b636f: jne 0x6b6379
        pc = 0x6b6371; continue;
      case 0x6b6371:
        R.ecx = (R.m.u32(((0x9cfa0c) | 0) >>> 0)) | 0; // 6b6371: mov ecx, dword ptr [0x9cfa0c]
        pc = 0x6b63d7; continue; // 6b6377: jmp 0x6b63d7
      case 0x6b6379:
        R.sub((R.edx >>> 0), R.m.u32(((0x9cf770) | 0) >>> 0), 32); // 6b6379: cmp edx, dword ptr [0x9cf770]
        if (!R.zf) { pc = 0x6b6389; continue; } // 6b637f: jne 0x6b6389
        pc = 0x6b6381; continue;
      case 0x6b6381:
        R.ecx = (R.m.u32(((0x9cfa14) | 0) >>> 0)) | 0; // 6b6381: mov ecx, dword ptr [0x9cfa14]
        pc = 0x6b63d7; continue; // 6b6387: jmp 0x6b63d7
      case 0x6b6389:
        R.sub((R.edx >>> 0), R.m.u32(((0x9cf780) | 0) >>> 0), 32); // 6b6389: cmp edx, dword ptr [0x9cf780]
        if (R.zf) { pc = 0x6b63c9; continue; } // 6b638f: je 0x6b63c9
        pc = 0x6b6391; continue;
      case 0x6b6391:
        R.sub((R.edx >>> 0), R.m.u32(((0x9cf7a4) | 0) >>> 0), 32); // 6b6391: cmp edx, dword ptr [0x9cf7a4]
        if (R.zf) { pc = 0x6b63c9; continue; } // 6b6397: je 0x6b63c9
        pc = 0x6b6399; continue;
      case 0x6b6399:
        R.sub((R.edx >>> 0), R.m.u32(((0x9cf784) | 0) >>> 0), 32); // 6b6399: cmp edx, dword ptr [0x9cf784]
        if (R.zf) { pc = 0x6b63c9; continue; } // 6b639f: je 0x6b63c9
        pc = 0x6b63a1; continue;
      case 0x6b63a1:
        R.sub((R.edx >>> 0), R.m.u32(((0x9cf76c) | 0) >>> 0), 32); // 6b63a1: cmp edx, dword ptr [0x9cf76c]
        if (!R.zf) { pc = 0x6b63b1; continue; } // 6b63a7: jne 0x6b63b1
        pc = 0x6b63a9; continue;
      case 0x6b63a9:
        R.ecx = (R.m.u32(((0x9cfa18) | 0) >>> 0)) | 0; // 6b63a9: mov ecx, dword ptr [0x9cfa18]
        pc = 0x6b63d7; continue; // 6b63af: jmp 0x6b63d7
      case 0x6b63b1:
        R.sub((R.edx >>> 0), R.m.u32(((0x9cf778) | 0) >>> 0), 32); // 6b63b1: cmp edx, dword ptr [0x9cf778]
        if (R.zf) { pc = 0x6b63c1; continue; } // 6b63b7: je 0x6b63c1
        pc = 0x6b63b9; continue;
      case 0x6b63b9:
        R.sub((R.edx >>> 0), R.m.u32(((0x9cf7a8) | 0) >>> 0), 32); // 6b63b9: cmp edx, dword ptr [0x9cf7a8]
        if (!R.zf) { pc = 0x6b63ee; continue; } // 6b63bf: jne 0x6b63ee
        pc = 0x6b63c1; continue;
      case 0x6b63c1:
        R.ecx = (R.m.u32(((0x9cfa1c) | 0) >>> 0)) | 0; // 6b63c1: mov ecx, dword ptr [0x9cfa1c]
        pc = 0x6b63d7; continue; // 6b63c7: jmp 0x6b63d7
      case 0x6b63c9:
        R.ecx = (R.m.u32(((0x9cfa10) | 0) >>> 0)) | 0; // 6b63c9: mov ecx, dword ptr [0x9cfa10]
        pc = 0x6b63d7; continue; // 6b63cf: jmp 0x6b63d7
      case 0x6b63d1:
        R.ecx = (R.m.u32(((0x9cfa08) | 0) >>> 0)) | 0; // 6b63d1: mov ecx, dword ptr [0x9cfa08]
        pc = 0x6b63d7; continue;
      case 0x6b63d7:
        R.eax = ((R.ecx >>> 0)) | 0; // 6b63d7: mov eax, ecx
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 6b63d9: shl eax, 5
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6b63dc: add eax, ecx
        R.ecx = (R.m.u32(((0xae23a4) | 0) >>> 0)) | 0; // 6b63de: mov ecx, dword ptr [0xae23a4]
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 6b63e4: lea eax, [eax + eax*2]
        R.edi = (((R.ecx + R.eax * 2) | 0)) | 0; // 6b63e7: lea edi, [ecx + eax*2]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 6b63ea: test edi, edi
        if (!R.zf) { pc = 0x6b6400; continue; } // 6b63ec: jne 0x6b6400
        pc = 0x6b63ee; continue;
      case 0x6b63ee:
        R.sub((R.edx >>> 0), R.m.u32(((0x9cf7a0) | 0) >>> 0), 32); // 6b63ee: cmp edx, dword ptr [0x9cf7a0]
        if (R.zf) { pc = 0x6b6400; continue; } // 6b63f4: je 0x6b6400
        pc = 0x6b63f6; continue;
      case 0x6b63f6:
        R.edi = (R.pop()) | 0; // 6b63f6: pop edi
        R.esi = (R.pop()) | 0; // 6b63f7: pop esi
        R.ebp = (R.pop()) | 0; // 6b63f8: pop ebp
        R.eax = (0x1) | 0; // 6b63f9: mov eax, 1
        R.ebx = (R.pop()) | 0; // 6b63fe: pop ebx
        return R.ret(0); // 6b63ff: ret 
      case 0x6b6400:
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 6b6400: xor ebp, ebp
        R.ebx = (0x1) | 0; // 6b6402: mov ebx, 1
        pc = 0x6b6407; continue;
      case 0x6b6407:
        R.eax = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 6b6407: mov eax, dword ptr [0xae2364]
        R.edx = (((((R.ebp >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6b640c: movsx edx, bp
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6b640f: sub eax, edx
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 6b6411: dec eax
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 6b6412: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 6b6415: lea eax, [eax + ecx*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 6b6418: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 6b641b: mov eax, dword ptr [0xae23bc]
        R.esi = (((R.eax + R.edx * 2) | 0)) | 0; // 6b6420: lea esi, [eax + edx*2]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + R.edx * 2 + 0x5f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6b6423: mov al, byte ptr [eax + edx*2 + 0x5f]
        R.sub(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 6b6427: cmp al, bl
        if (!R.zf) { pc = 0x6b649f; continue; } // 6b6429: jne 0x6b649f
        pc = 0x6b642b; continue;
      case 0x6b642b:
        R.ecx = (R.m.u32(((R.esi + 0x1a) | 0) >>> 0)) | 0; // 6b642b: mov ecx, dword ptr [esi + 0x1a]
        R.push((R.ecx >>> 0)); // 6b642e: push ecx
        R.call(0x53b3d0, { n: 1, thisEcx: false, calleeClean: false }); // 6b642f: call 0x53b3d0
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 6b6434: mov edx, dword ptr [esp + 0x18]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6b6438: add esp, 4
        R.push((R.eax >>> 0)); // 6b643b: push eax
        R.eax = (R.m.u32(((R.edx + 0x14) | 0) >>> 0)) | 0; // 6b643c: mov eax, dword ptr [edx + 0x14]
        R.edx = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 6b643f: mov edx, dword ptr [0xadadfc]
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 6b6445: mov ecx, dword ptr [eax]
        R.ecx = (R.m.u32(((R.edx + R.ecx * 4) | 0) >>> 0)) | 0; // 6b6447: mov ecx, dword ptr [edx + ecx*4]
        R.call(0x48db80, { n: 1, thisEcx: true, calleeClean: true }); // 6b644a: call 0x48db80
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6b644f: test al, al
        if (!R.zf) { pc = 0x6b632c; continue; } // 6b6451: jne 0x6b632c
        pc = 0x6b6457; continue;
      case 0x6b6457:
        R.eax = (R.m.u32(((R.esi + 0x39) | 0) >>> 0)) | 0; // 6b6457: mov eax, dword ptr [esi + 0x39]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6b645a: test eax, eax
        if (R.zf) { pc = 0x6b649f; continue; } // 6b645c: je 0x6b649f
        pc = 0x6b645e; continue;
      case 0x6b645e:
        R.eax = (R.m.u32(((R.eax + 0x53) | 0) >>> 0)) | 0; // 6b645e: mov eax, dword ptr [eax + 0x53]
        R.sub(R.m.u32(((R.eax + 0x71) | 0) >>> 0), (R.edi >>> 0), 32); // 6b6461: cmp dword ptr [eax + 0x71], edi
        if (R.zf) { pc = 0x6b632c; continue; } // 6b6464: je 0x6b632c
        pc = 0x6b646a; continue;
      case 0x6b646a:
        R.ecx = (R.m.u32(((R.esi + 0x1a) | 0) >>> 0)) | 0; // 6b646a: mov ecx, dword ptr [esi + 0x1a]
        R.sub(R.m.u32(((R.ecx + 0x71) | 0) >>> 0), (R.edi >>> 0), 32); // 6b646d: cmp dword ptr [ecx + 0x71], edi
        if (R.zf) { pc = 0x6b632c; continue; } // 6b6470: je 0x6b632c
        pc = 0x6b6476; continue;
      case 0x6b6476:
        R.push((R.eax >>> 0)); // 6b6476: push eax
        R.call(0x53b3d0, { n: 1, thisEcx: false, calleeClean: false }); // 6b6477: call 0x53b3d0
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 6b647c: mov edx, dword ptr [esp + 0x18]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6b6480: add esp, 4
        R.push((R.eax >>> 0)); // 6b6483: push eax
        R.eax = (R.m.u32(((R.edx + 0x14) | 0) >>> 0)) | 0; // 6b6484: mov eax, dword ptr [edx + 0x14]
        R.edx = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 6b6487: mov edx, dword ptr [0xadadfc]
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 6b648d: mov ecx, dword ptr [eax]
        R.ecx = (R.m.u32(((R.edx + R.ecx * 4) | 0) >>> 0)) | 0; // 6b648f: mov ecx, dword ptr [edx + ecx*4]
        R.call(0x48db80, { n: 1, thisEcx: true, calleeClean: true }); // 6b6492: call 0x48db80
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6b6497: test al, al
        if (!R.zf) { pc = 0x6b632c; continue; } // 6b6499: jne 0x6b632c
        pc = 0x6b649f; continue;
      case 0x6b649f:
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 6b649f: inc ebp
        R.sub(((R.ebp >>> 0) & 0xffff), 0x10, 16); // 6b64a0: cmp bp, 0x10
        if (R.cL) { pc = 0x6b6407; continue; } // 6b64a4: jl 0x6b6407
        pc = 0x6b64aa; continue;
      case 0x6b64aa:
        R.edi = (R.pop()) | 0; // 6b64aa: pop edi
        R.esi = (R.pop()) | 0; // 6b64ab: pop esi
        R.ebp = (R.pop()) | 0; // 6b64ac: pop ebp
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6b64ad: xor eax, eax
        R.ebx = (R.pop()) | 0; // 6b64af: pop ebx
        return R.ret(0); // 6b64b0: ret 
      case 0x6b64b1:
        R.eax = (R.m.u32(((R.ebp + 0x1c) | 0) >>> 0)) | 0; // 6b64b1: mov eax, dword ptr [ebp + 0x1c]
        R.push((R.eax >>> 0)); // 6b64b4: push eax
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 6b64b5: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6b64ba: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6b64bd: test eax, eax
        if (R.zf) { pc = 0x6b64d1; continue; } // 6b64bf: je 0x6b64d1
        pc = 0x6b64c1; continue;
      case 0x6b64c1:
        R.ecx = (R.m.u32(((R.ebp + 0x1c) | 0) >>> 0)) | 0; // 6b64c1: mov ecx, dword ptr [ebp + 0x1c]
        R.edx = (R.m.u32(((R.ecx + 0x53) | 0) >>> 0)) | 0; // 6b64c4: mov edx, dword ptr [ecx + 0x53]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edx + 0x11c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6b64c7: mov al, byte ptr [edx + 0x11c]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6b64cd: test al, al
        if (!R.zf) { pc = 0x6b64f9; continue; } // 6b64cf: jne 0x6b64f9
        pc = 0x6b64d1; continue;
      case 0x6b64d1:
        R.eax = (R.m.u32(((R.ebp + 0x20) | 0) >>> 0)) | 0; // 6b64d1: mov eax, dword ptr [ebp + 0x20]
        R.push((R.eax >>> 0)); // 6b64d4: push eax
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 6b64d5: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6b64da: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6b64dd: test eax, eax
        if (R.zf) { pc = 0x6b627a; continue; } // 6b64df: je 0x6b627a
        pc = 0x6b64e5; continue;
      case 0x6b64e5:
        R.ecx = (R.m.u32(((R.ebp + 0x20) | 0) >>> 0)) | 0; // 6b64e5: mov ecx, dword ptr [ebp + 0x20]
        R.edx = (R.m.u32(((R.ecx + 0x53) | 0) >>> 0)) | 0; // 6b64e8: mov edx, dword ptr [ecx + 0x53]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edx + 0x11c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6b64eb: mov al, byte ptr [edx + 0x11c]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6b64f1: test al, al
        if (R.zf) { pc = 0x6b627a; continue; } // 6b64f3: je 0x6b627a
        pc = 0x6b64f9; continue;
      case 0x6b64f9:
        R.edi = (R.pop()) | 0; // 6b64f9: pop edi
        R.esi = (R.pop()) | 0; // 6b64fa: pop esi
        R.ebp = (R.pop()) | 0; // 6b64fb: pop ebp
        R.eax = (0x1) | 0; // 6b64fc: mov eax, 1
        R.ebx = (R.pop()) | 0; // 6b6501: pop ebx
        return R.ret(0); // 6b6502: ret 
      default: throw new Error(`f_6b61e0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
