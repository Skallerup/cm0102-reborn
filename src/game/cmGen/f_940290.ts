// 0x940290 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 940160=1, 9446e0=0, 944840=0
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_940290(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x940290;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x940290:
        R.esp = (R.sub((R.esp >>> 0), 0x20, 32)) | 0; // 940290: sub esp, 0x20
        R.eax = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 940293: mov eax, dword ptr [esp + 0x28]
        R.ecx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 940297: mov ecx, dword ptr [esp + 0x2c]
        R.edx = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 94029b: mov edx, dword ptr [esp + 0x30]
        R.push((R.ebx >>> 0)); // 94029f: push ebx
        R.push((R.ebp >>> 0)); // 9402a0: push ebp
        R.ebp = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 9402a1: mov ebp, dword ptr [esp + 0x3c]
        R.push((R.esi >>> 0)); // 9402a5: push esi
        R.esi = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 9402a6: mov esi, dword ptr [esp + 0x30]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) | 0x1, 8)) & 0xff) << 0)) | 0; // 9402aa: or al, 1
        R.ecx = (R.logic((R.ecx >>> 0) | 0x1, 32)) | 0; // 9402ac: or ecx, 1
        R.edx = (R.logic((R.edx >>> 0) | 0x1, 32)) | 0; // 9402af: or edx, 1
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2203) | 0) >>> 0)) & 0xff) << 0)) | 0; // 9402b2: mov bl, byte ptr [esi + 0x2203]
        R.ebp = (R.logic((R.ebp >>> 0) | 0x1, 32)) | 0; // 9402b8: or ebp, 1
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 9402bb: test bl, bl
        R.push((R.edi >>> 0)); // 9402bd: push edi
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, (R.eax >>> 0)); // 9402be: mov dword ptr [esp + 0x38], eax
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.ecx >>> 0)); // 9402c2: mov dword ptr [esp + 0x3c], ecx
        R.m.w32(((R.esp + 0x40) | 0) >>> 0, (R.edx >>> 0)); // 9402c6: mov dword ptr [esp + 0x40], edx
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, (R.ebp >>> 0)); // 9402ca: mov dword ptr [esp + 0x44], ebp
        if (R.zf) { pc = 0x940560; continue; } // 9402ce: je 0x940560
        pc = 0x9402d4; continue;
      case 0x9402d4:
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 9402d4: cmp eax, edx
        if (!R.cL) { pc = 0x9402eb; continue; } // 9402d6: jge 0x9402eb
        pc = 0x9402d8; continue;
      case 0x9402d8:
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 9402d8: mov dword ptr [esp + 0x18], eax
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 9402dc: mov dword ptr [esp + 0x10], ecx
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.edx >>> 0)); // 9402e0: mov dword ptr [esp + 0x28], edx
        R.m.w8(((R.esp + 0x1c) | 0) >>> 0, 0x1); // 9402e4: mov byte ptr [esp + 0x1c], 1
        pc = 0x940304; continue; // 9402e9: jmp 0x940304
      case 0x9402eb:
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.eax >>> 0)); // 9402eb: mov dword ptr [esp + 0x28], eax
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edx >>> 0)); // 9402ef: mov dword ptr [esp + 0x18], edx
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ebp >>> 0)); // 9402f3: mov dword ptr [esp + 0x10], ebp
        R.eax = ((R.edx >>> 0)) | 0; // 9402f7: mov eax, edx
        R.edx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 9402f9: mov edx, dword ptr [esp + 0x28]
        R.ebp = ((R.ecx >>> 0)) | 0; // 9402fd: mov ebp, ecx
        R.m.w8(((R.esp + 0x1c) | 0) >>> 0, 0x0); // 9402ff: mov byte ptr [esp + 0x1c], 0
        pc = 0x940304; continue;
      case 0x940304:
        R.ecx = (((R.eax + 0x1f) | 0)) | 0; // 940304: lea ecx, [eax + 0x1f]
        R.ecx = (R.logic((R.ecx >>> 0) & 0xffffffc0, 32)) | 0; // 940307: and ecx, 0xffffffc0
        R.ecx = (R.add((R.ecx >>> 0), 0x20, 32)) | 0; // 94030a: add ecx, 0x20
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 94030d: cmp ecx, edx
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.ecx >>> 0)); // 94030f: mov dword ptr [esp + 0x34], ecx
        if (!R.cLE) { pc = 0x940560; continue; } // 940313: jg 0x940560
        pc = 0x940319; continue;
      case 0x940319:
        R.ebx = (R.m.u32(((R.esi + 0x158) | 0) >>> 0)) | 0; // 940319: mov ebx, dword ptr [esi + 0x158]
        R.edi = ((R.ecx >>> 0)) | 0; // 94031f: mov edi, ecx
        R.edi = (R.sar((R.edi >>> 0), 0x6, 32)) | 0; // 940321: sar edi, 6
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 940324: sub edx, eax
        R.ebx = (((R.ebx + R.edi * 4) | 0)) | 0; // 940326: lea ebx, [ebx + edi*4]
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.edx >>> 0)); // 940329: mov dword ptr [esp + 0x24], edx
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 94032d: test edx, edx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ebx >>> 0)); // 94032f: mov dword ptr [esp + 0x14], ebx
        if (R.zf) { pc = 0x9404f7; continue; } // 940333: je 0x9404f7
        pc = 0x940339; continue;
      case 0x940339:
        R.edi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 940339: mov edi, dword ptr [esp + 0x10]
        R.ebp = (R.sub((R.ebp >>> 0), (R.edi >>> 0), 32)) | 0; // 94033d: sub ebp, edi
        R.edi = (R.m.u32(((R.esi + 0x44) | 0) >>> 0)) | 0; // 94033f: mov edi, dword ptr [esi + 0x44]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 940342: test edi, edi
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.ebp >>> 0)); // 940344: mov dword ptr [esp + 0x2c], ebp
        if (R.zf) { pc = 0x94042d; continue; } // 940348: je 0x94042d
        pc = 0x94034e; continue;
      case 0x94034e:
        R.sub((R.edx >>> 0), 0xb504, 32); // 94034e: cmp edx, 0xb504
        if (!R.cL) { pc = 0x94036a; continue; } // 940354: jge 0x94036a
        pc = 0x940356; continue;
      case 0x940356:
        R.sub((R.ebp >>> 0), 0xb504, 32); // 940356: cmp ebp, 0xb504
        if (!R.cL) { pc = 0x94036a; continue; } // 94035c: jge 0x94036a
        pc = 0x94035e; continue;
      case 0x94035e:
        R.sub((R.ebp >>> 0), 0xffff4afc, 32); // 94035e: cmp ebp, 0xffff4afc
        if (!R.cLE) { pc = 0x94042d; continue; } // 940364: jg 0x94042d
        pc = 0x94036a; continue;
      case 0x94036a:
        R.edi = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 94036a: mov edi, dword ptr [esp + 0x1c]
        R.edi = (R.logic((R.edi >>> 0) & 0xff, 32)) | 0; // 94036e: and edi, 0xff
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.edi >>> 0)); // 940374: mov dword ptr [esp + 0x20], edi
        pc = 0x94038a; continue; // 940378: jmp 0x94038a
      case 0x94037a:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 94037a: mov eax, dword ptr [esp + 0x18]
        R.ebx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 94037e: mov ebx, dword ptr [esp + 0x14]
        R.ecx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 940382: mov ecx, dword ptr [esp + 0x34]
        R.edx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 940386: mov edx, dword ptr [esp + 0x24]
        pc = 0x94038a; continue;
      case 0x94038a:
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 94038a: sub ecx, eax
        R.push((R.edx >>> 0)); // 94038c: push edx
        R.push((R.ecx >>> 0)); // 94038d: push ecx
        R.call(0x944840, { n: 0, thisEcx: false, calleeClean: false }); // 94038e: call 0x944840
        R.push((R.eax >>> 0)); // 940393: push eax
        R.eax = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 940394: mov eax, dword ptr [esp + 0x38]
        R.push((R.eax >>> 0)); // 940398: push eax
        R.call(0x9446e0, { n: 0, thisEcx: false, calleeClean: false }); // 940399: call 0x9446e0
        R.ebp = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 94039e: mov ebp, dword ptr [esp + 0x20]
        R.edi = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 9403a2: mov edi, dword ptr [esp + 0x24]
        R.edx = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 9403a6: mov edx, dword ptr [esp + 0x30]
        R.ecx = (R.m.u32(((R.esi + 0x16c) | 0) >>> 0)) | 0; // 9403aa: mov ecx, dword ptr [esi + 0x16c]
        R.eax = (R.add((R.eax >>> 0), (R.ebp >>> 0), 32)) | 0; // 9403b0: add eax, ebp
        R.ebp = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 9403b2: mov ebp, dword ptr [ebx]
        R.edi = (R.add((R.edi >>> 0), 0x4, 32)) | 0; // 9403b4: add edi, 4
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 9403b7: add esp, 0x10
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edi >>> 0)); // 9403ba: mov dword ptr [esp + 0x14], edi
        R.edi = (((R.eax + R.eax) | 0)) | 0; // 9403be: lea edi, [eax + eax]
        R.eax = (R.m.u32(((R.esi + 0x168) | 0) >>> 0)) | 0; // 9403c1: mov eax, dword ptr [esi + 0x168]
        R.edi = (R.logic((R.edi >>> 0) | (R.edx >>> 0), 32)) | 0; // 9403c7: or edi, edx
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 9403c9: cmp eax, ecx
        if (R.cf) { pc = 0x9403d6; continue; } // 9403cb: jb 0x9403d6
        pc = 0x9403cd; continue;
      case 0x9403cd:
        R.push((R.esi >>> 0)); // 9403cd: push esi
        R.call(0x940160, { n: 1, thisEcx: false, calleeClean: false }); // 9403ce: call 0x940160
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 9403d3: add esp, 4
        pc = 0x9403d6; continue;
      case 0x9403d6:
        R.edx = (R.m.u32(((R.esi + 0x168) | 0) >>> 0)) | 0; // 9403d6: mov edx, dword ptr [esi + 0x168]
        R.edx = (R.add((R.edx >>> 0), 0x8, 32)) | 0; // 9403dc: add edx, 8
        R.m.w32(((R.esi + 0x168) | 0) >>> 0, (R.edx >>> 0)); // 9403df: mov dword ptr [esi + 0x168], edx
        R.m.w32(((R.eax) | 0) >>> 0, (R.edi >>> 0)); // 9403e5: mov dword ptr [eax], edi
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 9403e7: test ebp, ebp
        if (R.zf) { pc = 0x94040c; continue; } // 9403e9: je 0x94040c
        pc = 0x9403eb; continue;
      case 0x9403eb:
        R.sub(R.m.u32(((R.ebp) | 0) >>> 0), (R.edi >>> 0), 32); // 9403eb: cmp dword ptr [ebp], edi
        if (!R.cLE) { pc = 0x94040c; continue; } // 9403ee: jg 0x94040c
        pc = 0x9403f0; continue;
      case 0x9403f0:
        R.ecx = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 9403f0: mov ecx, dword ptr [ebp + 4]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 9403f3: test ecx, ecx
        if (R.zf) { pc = 0x940404; continue; } // 9403f5: je 0x940404
        pc = 0x9403f7; continue;
      case 0x9403f7:
        R.sub(R.m.u32(((R.ecx) | 0) >>> 0), (R.edi >>> 0), 32); // 9403f7: cmp dword ptr [ecx], edi
        if (!R.cLE) { pc = 0x940404; continue; } // 9403f9: jg 0x940404
        pc = 0x9403fb; continue;
      case 0x9403fb:
        R.ebp = ((R.ecx >>> 0)) | 0; // 9403fb: mov ebp, ecx
        R.ecx = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 9403fd: mov ecx, dword ptr [ecx + 4]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 940400: test ecx, ecx
        if (!R.zf) { pc = 0x9403f7; continue; } // 940402: jne 0x9403f7
        pc = 0x940404; continue;
      case 0x940404:
        R.m.w32(((R.eax + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 940404: mov dword ptr [eax + 4], ecx
        R.m.w32(((R.ebp + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 940407: mov dword ptr [ebp + 4], eax
        pc = 0x940411; continue; // 94040a: jmp 0x940411
      case 0x94040c:
        R.m.w32(((R.eax + 0x4) | 0) >>> 0, (R.ebp >>> 0)); // 94040c: mov dword ptr [eax + 4], ebp
        R.m.w32(((R.ebx) | 0) >>> 0, (R.eax >>> 0)); // 94040f: mov dword ptr [ebx], eax
        pc = 0x940411; continue;
      case 0x940411:
        R.eax = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 940411: mov eax, dword ptr [esp + 0x34]
        R.ecx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 940415: mov ecx, dword ptr [esp + 0x28]
        R.eax = (R.add((R.eax >>> 0), 0x40, 32)) | 0; // 940419: add eax, 0x40
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 94041c: cmp eax, ecx
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.eax >>> 0)); // 94041e: mov dword ptr [esp + 0x34], eax
        if (R.cLE) { pc = 0x94037a; continue; } // 940422: jle 0x94037a
        pc = 0x940428; continue;
      case 0x940428:
        pc = 0x940560; continue; // 940428: jmp 0x940560
      case 0x94042d:
        R.edx = ((R.ecx >>> 0)) | 0; // 94042d: mov edx, ecx
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 94042f: sub edx, eax
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 940431: mov eax, dword ptr [esp + 0x1c]
        { const p = BigInt((((R.ebp >>> 0)) | 0)) * BigInt((((R.edx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.edx = (Number(BigInt.asIntN(32, p))) | 0; } // 940435: imul edx, ebp
        R.ebp = (R.shl((R.ebp >>> 0), 0x6, 32)) | 0; // 940438: shl ebp, 6
        R.eax = (R.logic((R.eax >>> 0) & 0xff, 32)) | 0; // 94043b: and eax, 0xff
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edx >>> 0)); // 940440: mov dword ptr [esp + 0x18], edx
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.ebp >>> 0)); // 940444: mov dword ptr [esp + 0x2c], ebp
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 940448: mov dword ptr [esp + 0x20], eax
        pc = 0x940452; continue; // 94044c: jmp 0x940452
      case 0x94044e:
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 94044e: mov edx, dword ptr [esp + 0x18]
        pc = 0x940452; continue;
      case 0x940452:
        R.eax = ((R.ebx >>> 0)) | 0; // 940452: mov eax, ebx
        R.edi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 940454: mov edi, dword ptr [esp + 0x10]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 940458: mov dword ptr [esp + 0x14], eax
        R.ebx = (R.add((R.ebx >>> 0), 0x4, 32)) | 0; // 94045c: add ebx, 4
        R.ebp = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 94045f: mov ebp, dword ptr [eax]
        R.eax = ((R.edx >>> 0)) | 0; // 940461: mov eax, edx
        R.edx = R.eax < 0 ? -1 : 0; // 940463: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt(((R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 940464: idiv dword ptr [esp + 0x24]
        R.edx = (R.m.u32(((R.esi + 0x16c) | 0) >>> 0)) | 0; // 940468: mov edx, dword ptr [esi + 0x16c]
        R.eax = (R.add((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 94046e: add eax, edi
        R.eax = (R.shl((R.eax >>> 0), 0x1, 32)) | 0; // 940470: shl eax, 1
        R.edi = ((R.eax >>> 0)) | 0; // 940472: mov edi, eax
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 940474: mov eax, dword ptr [esp + 0x20]
        R.edi = (R.logic((R.edi >>> 0) | (R.eax >>> 0), 32)) | 0; // 940478: or edi, eax
        R.eax = (R.m.u32(((R.esi + 0x168) | 0) >>> 0)) | 0; // 94047a: mov eax, dword ptr [esi + 0x168]
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 940480: cmp eax, edx
        if (R.cf) { pc = 0x940491; continue; } // 940482: jb 0x940491
        pc = 0x940484; continue;
      case 0x940484:
        R.push((R.esi >>> 0)); // 940484: push esi
        R.call(0x940160, { n: 1, thisEcx: false, calleeClean: false }); // 940485: call 0x940160
        R.ecx = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 94048a: mov ecx, dword ptr [esp + 0x38]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 94048e: add esp, 4
        pc = 0x940491; continue;
      case 0x940491:
        R.edx = (R.m.u32(((R.esi + 0x168) | 0) >>> 0)) | 0; // 940491: mov edx, dword ptr [esi + 0x168]
        R.edx = (R.add((R.edx >>> 0), 0x8, 32)) | 0; // 940497: add edx, 8
        R.m.w32(((R.esi + 0x168) | 0) >>> 0, (R.edx >>> 0)); // 94049a: mov dword ptr [esi + 0x168], edx
        R.m.w32(((R.eax) | 0) >>> 0, (R.edi >>> 0)); // 9404a0: mov dword ptr [eax], edi
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 9404a2: test ebp, ebp
        if (R.zf) { pc = 0x9404cb; continue; } // 9404a4: je 0x9404cb
        pc = 0x9404a6; continue;
      case 0x9404a6:
        R.sub(R.m.u32(((R.ebp) | 0) >>> 0), (R.edi >>> 0), 32); // 9404a6: cmp dword ptr [ebp], edi
        if (!R.cLE) { pc = 0x9404cb; continue; } // 9404a9: jg 0x9404cb
        pc = 0x9404ab; continue;
      case 0x9404ab:
        R.ecx = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 9404ab: mov ecx, dword ptr [ebp + 4]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 9404ae: test ecx, ecx
        if (R.zf) { pc = 0x9404bf; continue; } // 9404b0: je 0x9404bf
        pc = 0x9404b2; continue;
      case 0x9404b2:
        R.sub(R.m.u32(((R.ecx) | 0) >>> 0), (R.edi >>> 0), 32); // 9404b2: cmp dword ptr [ecx], edi
        if (!R.cLE) { pc = 0x9404bf; continue; } // 9404b4: jg 0x9404bf
        pc = 0x9404b6; continue;
      case 0x9404b6:
        R.ebp = ((R.ecx >>> 0)) | 0; // 9404b6: mov ebp, ecx
        R.ecx = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 9404b8: mov ecx, dword ptr [ecx + 4]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 9404bb: test ecx, ecx
        if (!R.zf) { pc = 0x9404b2; continue; } // 9404bd: jne 0x9404b2
        pc = 0x9404bf; continue;
      case 0x9404bf:
        R.m.w32(((R.eax + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 9404bf: mov dword ptr [eax + 4], ecx
        R.ecx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 9404c2: mov ecx, dword ptr [esp + 0x34]
        R.m.w32(((R.ebp + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 9404c6: mov dword ptr [ebp + 4], eax
        pc = 0x9404d4; continue; // 9404c9: jmp 0x9404d4
      case 0x9404cb:
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 9404cb: mov edx, dword ptr [esp + 0x14]
        R.m.w32(((R.eax + 0x4) | 0) >>> 0, (R.ebp >>> 0)); // 9404cf: mov dword ptr [eax + 4], ebp
        R.m.w32(((R.edx) | 0) >>> 0, (R.eax >>> 0)); // 9404d2: mov dword ptr [edx], eax
        pc = 0x9404d4; continue;
      case 0x9404d4:
        R.eax = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 9404d4: mov eax, dword ptr [esp + 0x2c]
        R.edi = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 9404d8: mov edi, dword ptr [esp + 0x18]
        R.edi = (R.add((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 9404dc: add edi, eax
        R.eax = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 9404de: mov eax, dword ptr [esp + 0x28]
        R.ecx = (R.add((R.ecx >>> 0), 0x40, 32)) | 0; // 9404e2: add ecx, 0x40
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edi >>> 0)); // 9404e5: mov dword ptr [esp + 0x18], edi
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 9404e9: cmp ecx, eax
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.ecx >>> 0)); // 9404eb: mov dword ptr [esp + 0x34], ecx
        if (R.cLE) { pc = 0x94044e; continue; } // 9404ef: jle 0x94044e
        pc = 0x9404f5; continue;
      case 0x9404f5:
        pc = 0x940560; continue; // 9404f5: jmp 0x940560
      case 0x9404f7:
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 9404f7: mov ecx, dword ptr [esp + 0x10]
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 9404fb: mov edx, dword ptr [esp + 0x1c]
        R.eax = (R.m.u32(((R.esi + 0x168) | 0) >>> 0)) | 0; // 9404ff: mov eax, dword ptr [esi + 0x168]
        R.ebp = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 940505: mov ebp, dword ptr [ebx]
        R.edi = (((R.ecx + R.ecx) | 0)) | 0; // 940507: lea edi, [ecx + ecx]
        R.ecx = (R.m.u32(((R.esi + 0x16c) | 0) >>> 0)) | 0; // 94050a: mov ecx, dword ptr [esi + 0x16c]
        R.edx = (R.logic((R.edx >>> 0) & 0xff, 32)) | 0; // 940510: and edx, 0xff
        R.edi = (R.logic((R.edi >>> 0) | (R.edx >>> 0), 32)) | 0; // 940516: or edi, edx
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 940518: cmp eax, ecx
        if (R.cf) { pc = 0x940525; continue; } // 94051a: jb 0x940525
        pc = 0x94051c; continue;
      case 0x94051c:
        R.push((R.esi >>> 0)); // 94051c: push esi
        R.call(0x940160, { n: 1, thisEcx: false, calleeClean: false }); // 94051d: call 0x940160
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 940522: add esp, 4
        pc = 0x940525; continue;
      case 0x940525:
        R.edx = (R.m.u32(((R.esi + 0x168) | 0) >>> 0)) | 0; // 940525: mov edx, dword ptr [esi + 0x168]
        R.edx = (R.add((R.edx >>> 0), 0x8, 32)) | 0; // 94052b: add edx, 8
        R.m.w32(((R.esi + 0x168) | 0) >>> 0, (R.edx >>> 0)); // 94052e: mov dword ptr [esi + 0x168], edx
        R.m.w32(((R.eax) | 0) >>> 0, (R.edi >>> 0)); // 940534: mov dword ptr [eax], edi
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 940536: test ebp, ebp
        if (R.zf) { pc = 0x94055b; continue; } // 940538: je 0x94055b
        pc = 0x94053a; continue;
      case 0x94053a:
        R.sub(R.m.u32(((R.ebp) | 0) >>> 0), (R.edi >>> 0), 32); // 94053a: cmp dword ptr [ebp], edi
        if (!R.cLE) { pc = 0x94055b; continue; } // 94053d: jg 0x94055b
        pc = 0x94053f; continue;
      case 0x94053f:
        R.ecx = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 94053f: mov ecx, dword ptr [ebp + 4]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 940542: test ecx, ecx
        if (R.zf) { pc = 0x940553; continue; } // 940544: je 0x940553
        pc = 0x940546; continue;
      case 0x940546:
        R.sub(R.m.u32(((R.ecx) | 0) >>> 0), (R.edi >>> 0), 32); // 940546: cmp dword ptr [ecx], edi
        if (!R.cLE) { pc = 0x940553; continue; } // 940548: jg 0x940553
        pc = 0x94054a; continue;
      case 0x94054a:
        R.ebp = ((R.ecx >>> 0)) | 0; // 94054a: mov ebp, ecx
        R.ecx = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 94054c: mov ecx, dword ptr [ecx + 4]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 94054f: test ecx, ecx
        if (!R.zf) { pc = 0x940546; continue; } // 940551: jne 0x940546
        pc = 0x940553; continue;
      case 0x940553:
        R.m.w32(((R.eax + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 940553: mov dword ptr [eax + 4], ecx
        R.m.w32(((R.ebp + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 940556: mov dword ptr [ebp + 4], eax
        pc = 0x940560; continue; // 940559: jmp 0x940560
      case 0x94055b:
        R.m.w32(((R.eax + 0x4) | 0) >>> 0, (R.ebp >>> 0)); // 94055b: mov dword ptr [eax + 4], ebp
        R.m.w32(((R.ebx) | 0) >>> 0, (R.eax >>> 0)); // 94055e: mov dword ptr [ebx], eax
        pc = 0x940560; continue;
      case 0x940560:
        R.eax = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 940560: mov eax, dword ptr [esp + 0x3c]
        R.ecx = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 940564: mov ecx, dword ptr [esp + 0x44]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 940568: cmp eax, ecx
        if (!R.cL) { pc = 0x940587; continue; } // 94056a: jge 0x940587
        pc = 0x94056c; continue;
      case 0x94056c:
        R.edx = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 94056c: mov edx, dword ptr [esp + 0x38]
        R.ebp = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 940570: mov ebp, dword ptr [esp + 0x40]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 940574: mov dword ptr [esp + 0x10], eax
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edx >>> 0)); // 940578: mov dword ptr [esp + 0x18], edx
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.ecx >>> 0)); // 94057c: mov dword ptr [esp + 0x3c], ecx
        R.m.w8(((R.esp + 0x1c) | 0) >>> 0, 0x1); // 940580: mov byte ptr [esp + 0x1c], 1
        pc = 0x9405a8; continue; // 940585: jmp 0x9405a8
      case 0x940587:
        R.ebp = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 940587: mov ebp, dword ptr [esp + 0x38]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 94058b: mov dword ptr [esp + 0x10], ecx
        R.ecx = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 94058f: mov ecx, dword ptr [esp + 0x40]
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.eax >>> 0)); // 940593: mov dword ptr [esp + 0x3c], eax
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 940597: mov eax, dword ptr [esp + 0x10]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ecx >>> 0)); // 94059b: mov dword ptr [esp + 0x18], ecx
        R.ecx = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 94059f: mov ecx, dword ptr [esp + 0x3c]
        R.m.w8(((R.esp + 0x1c) | 0) >>> 0, 0x0); // 9405a3: mov byte ptr [esp + 0x1c], 0
        pc = 0x9405a8; continue;
      case 0x9405a8:
        R.edx = (((R.eax + 0x1f) | 0)) | 0; // 9405a8: lea edx, [eax + 0x1f]
        R.edx = (R.logic((R.edx >>> 0) & 0xffffffc0, 32)) | 0; // 9405ab: and edx, 0xffffffc0
        R.edx = (R.add((R.edx >>> 0), 0x20, 32)) | 0; // 9405ae: add edx, 0x20
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 9405b1: cmp edx, ecx
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.edx >>> 0)); // 9405b3: mov dword ptr [esp + 0x34], edx
        if (!R.cLE) { pc = 0x940815; continue; } // 9405b7: jg 0x940815
        pc = 0x9405bd; continue;
      case 0x9405bd:
        R.ebx = (R.m.u32(((R.esi + 0xc8) | 0) >>> 0)) | 0; // 9405bd: mov ebx, dword ptr [esi + 0xc8]
        R.edi = ((R.edx >>> 0)) | 0; // 9405c3: mov edi, edx
        R.edi = (R.sar((R.edi >>> 0), 0x6, 32)) | 0; // 9405c5: sar edi, 6
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 9405c8: sub ecx, eax
        R.edi = (((R.ebx + R.edi * 4) | 0)) | 0; // 9405ca: lea edi, [ebx + edi*4]
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.ecx >>> 0)); // 9405cd: mov dword ptr [esp + 0x24], ecx
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 9405d1: test ecx, ecx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edi >>> 0)); // 9405d3: mov dword ptr [esp + 0x14], edi
        if (R.zf) { pc = 0x9407a6; continue; } // 9405d7: je 0x9407a6
        pc = 0x9405dd; continue;
      case 0x9405dd:
        R.ebx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 9405dd: mov ebx, dword ptr [esp + 0x18]
        R.ebp = (R.sub((R.ebp >>> 0), (R.ebx >>> 0), 32)) | 0; // 9405e1: sub ebp, ebx
        R.ebx = (R.m.u32(((R.esi + 0x44) | 0) >>> 0)) | 0; // 9405e3: mov ebx, dword ptr [esi + 0x44]
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 9405e6: test ebx, ebx
        R.m.w32(((R.esp + 0x40) | 0) >>> 0, (R.ebp >>> 0)); // 9405e8: mov dword ptr [esp + 0x40], ebp
        if (R.zf) { pc = 0x9406d6; continue; } // 9405ec: je 0x9406d6
        pc = 0x9405f2; continue;
      case 0x9405f2:
        R.sub((R.ecx >>> 0), 0xb504, 32); // 9405f2: cmp ecx, 0xb504
        if (!R.cL) { pc = 0x94060e; continue; } // 9405f8: jge 0x94060e
        pc = 0x9405fa; continue;
      case 0x9405fa:
        R.sub((R.ebp >>> 0), 0xb504, 32); // 9405fa: cmp ebp, 0xb504
        if (!R.cL) { pc = 0x94060e; continue; } // 940600: jge 0x94060e
        pc = 0x940602; continue;
      case 0x940602:
        R.sub((R.ebp >>> 0), 0xffff4afc, 32); // 940602: cmp ebp, 0xffff4afc
        if (!R.cLE) { pc = 0x9406d6; continue; } // 940608: jg 0x9406d6
        pc = 0x94060e; continue;
      case 0x94060e:
        R.ebx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 94060e: mov ebx, dword ptr [esp + 0x1c]
        R.ebx = (R.logic((R.ebx >>> 0) & 0xff, 32)) | 0; // 940612: and ebx, 0xff
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.ebx >>> 0)); // 940618: mov dword ptr [esp + 0x20], ebx
        pc = 0x94062e; continue; // 94061c: jmp 0x94062e
      case 0x94061e:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 94061e: mov eax, dword ptr [esp + 0x10]
        R.ecx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 940622: mov ecx, dword ptr [esp + 0x24]
        R.edi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 940626: mov edi, dword ptr [esp + 0x14]
        R.edx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 94062a: mov edx, dword ptr [esp + 0x34]
        pc = 0x94062e; continue;
      case 0x94062e:
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 94062e: sub edx, eax
        R.push((R.ecx >>> 0)); // 940630: push ecx
        R.push((R.edx >>> 0)); // 940631: push edx
        R.call(0x944840, { n: 0, thisEcx: false, calleeClean: false }); // 940632: call 0x944840
        R.edx = (R.m.u32(((R.esp + 0x48) | 0) >>> 0)) | 0; // 940637: mov edx, dword ptr [esp + 0x48]
        R.push((R.eax >>> 0)); // 94063b: push eax
        R.push((R.edx >>> 0)); // 94063c: push edx
        R.call(0x9446e0, { n: 0, thisEcx: false, calleeClean: false }); // 94063d: call 0x9446e0
        R.ebx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 940642: mov ebx, dword ptr [esp + 0x28]
        R.edx = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 940646: mov edx, dword ptr [esp + 0x30]
        R.eax = (R.add((R.eax >>> 0), (R.ebx >>> 0), 32)) | 0; // 94064a: add eax, ebx
        R.ecx = (R.m.u32(((R.esi + 0x16c) | 0) >>> 0)) | 0; // 94064c: mov ecx, dword ptr [esi + 0x16c]
        R.ebx = ((R.edi >>> 0)) | 0; // 940652: mov ebx, edi
        R.edi = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 940654: mov edi, dword ptr [esp + 0x24]
        R.edi = (R.add((R.edi >>> 0), 0x4, 32)) | 0; // 940658: add edi, 4
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 94065b: add esp, 0x10
        R.ebp = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 94065e: mov ebp, dword ptr [ebx]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edi >>> 0)); // 940660: mov dword ptr [esp + 0x14], edi
        R.edi = (((R.eax + R.eax) | 0)) | 0; // 940664: lea edi, [eax + eax]
        R.eax = (R.m.u32(((R.esi + 0x168) | 0) >>> 0)) | 0; // 940667: mov eax, dword ptr [esi + 0x168]
        R.edi = (R.logic((R.edi >>> 0) | (R.edx >>> 0), 32)) | 0; // 94066d: or edi, edx
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 94066f: cmp eax, ecx
        if (R.cf) { pc = 0x94067c; continue; } // 940671: jb 0x94067c
        pc = 0x940673; continue;
      case 0x940673:
        R.push((R.esi >>> 0)); // 940673: push esi
        R.call(0x940160, { n: 1, thisEcx: false, calleeClean: false }); // 940674: call 0x940160
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 940679: add esp, 4
        pc = 0x94067c; continue;
      case 0x94067c:
        R.edx = (R.m.u32(((R.esi + 0x168) | 0) >>> 0)) | 0; // 94067c: mov edx, dword ptr [esi + 0x168]
        R.edx = (R.add((R.edx >>> 0), 0x8, 32)) | 0; // 940682: add edx, 8
        R.m.w32(((R.esi + 0x168) | 0) >>> 0, (R.edx >>> 0)); // 940685: mov dword ptr [esi + 0x168], edx
        R.m.w32(((R.eax) | 0) >>> 0, (R.edi >>> 0)); // 94068b: mov dword ptr [eax], edi
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 94068d: test ebp, ebp
        if (R.zf) { pc = 0x9406b2; continue; } // 94068f: je 0x9406b2
        pc = 0x940691; continue;
      case 0x940691:
        R.sub(R.m.u32(((R.ebp) | 0) >>> 0), (R.edi >>> 0), 32); // 940691: cmp dword ptr [ebp], edi
        if (!R.cLE) { pc = 0x9406b2; continue; } // 940694: jg 0x9406b2
        pc = 0x940696; continue;
      case 0x940696:
        R.ecx = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 940696: mov ecx, dword ptr [ebp + 4]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 940699: test ecx, ecx
        if (R.zf) { pc = 0x9406aa; continue; } // 94069b: je 0x9406aa
        pc = 0x94069d; continue;
      case 0x94069d:
        R.sub(R.m.u32(((R.ecx) | 0) >>> 0), (R.edi >>> 0), 32); // 94069d: cmp dword ptr [ecx], edi
        if (!R.cLE) { pc = 0x9406aa; continue; } // 94069f: jg 0x9406aa
        pc = 0x9406a1; continue;
      case 0x9406a1:
        R.ebp = ((R.ecx >>> 0)) | 0; // 9406a1: mov ebp, ecx
        R.ecx = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 9406a3: mov ecx, dword ptr [ecx + 4]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 9406a6: test ecx, ecx
        if (!R.zf) { pc = 0x94069d; continue; } // 9406a8: jne 0x94069d
        pc = 0x9406aa; continue;
      case 0x9406aa:
        R.m.w32(((R.eax + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 9406aa: mov dword ptr [eax + 4], ecx
        R.m.w32(((R.ebp + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 9406ad: mov dword ptr [ebp + 4], eax
        pc = 0x9406b7; continue; // 9406b0: jmp 0x9406b7
      case 0x9406b2:
        R.m.w32(((R.eax + 0x4) | 0) >>> 0, (R.ebp >>> 0)); // 9406b2: mov dword ptr [eax + 4], ebp
        R.m.w32(((R.ebx) | 0) >>> 0, (R.eax >>> 0)); // 9406b5: mov dword ptr [ebx], eax
        pc = 0x9406b7; continue;
      case 0x9406b7:
        R.eax = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 9406b7: mov eax, dword ptr [esp + 0x34]
        R.ecx = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 9406bb: mov ecx, dword ptr [esp + 0x3c]
        R.eax = (R.add((R.eax >>> 0), 0x40, 32)) | 0; // 9406bf: add eax, 0x40
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 9406c2: cmp eax, ecx
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.eax >>> 0)); // 9406c4: mov dword ptr [esp + 0x34], eax
        if (R.cLE) { pc = 0x94061e; continue; } // 9406c8: jle 0x94061e
        pc = 0x9406ce; continue;
      case 0x9406ce:
        R.edi = (R.pop()) | 0; // 9406ce: pop edi
        R.esi = (R.pop()) | 0; // 9406cf: pop esi
        R.ebp = (R.pop()) | 0; // 9406d0: pop ebp
        R.ebx = (R.pop()) | 0; // 9406d1: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x20, 32)) | 0; // 9406d2: add esp, 0x20
        return R.ret(0); // 9406d5: ret 
      case 0x9406d6:
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 9406d6: sub edx, eax
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 9406d8: mov eax, dword ptr [esp + 0x1c]
        { const p = BigInt((((R.ebp >>> 0)) | 0)) * BigInt((((R.edx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.edx = (Number(BigInt.asIntN(32, p))) | 0; } // 9406dc: imul edx, ebp
        R.ebp = (R.shl((R.ebp >>> 0), 0x6, 32)) | 0; // 9406df: shl ebp, 6
        R.eax = (R.logic((R.eax >>> 0) & 0xff, 32)) | 0; // 9406e2: and eax, 0xff
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, (R.edx >>> 0)); // 9406e7: mov dword ptr [esp + 0x38], edx
        R.m.w32(((R.esp + 0x40) | 0) >>> 0, (R.ebp >>> 0)); // 9406eb: mov dword ptr [esp + 0x40], ebp
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 9406ef: mov dword ptr [esp + 0x20], eax
        pc = 0x9406fd; continue; // 9406f3: jmp 0x9406fd
      case 0x9406f5:
        R.edi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 9406f5: mov edi, dword ptr [esp + 0x14]
        R.edx = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 9406f9: mov edx, dword ptr [esp + 0x38]
        pc = 0x9406fd; continue;
      case 0x9406fd:
        R.eax = ((R.edx >>> 0)) | 0; // 9406fd: mov eax, edx
        R.ebx = ((R.edi >>> 0)) | 0; // 9406ff: mov ebx, edi
        R.edx = R.eax < 0 ? -1 : 0; // 940701: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ecx >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 940702: idiv ecx
        R.edi = (R.add((R.edi >>> 0), 0x4, 32)) | 0; // 940704: add edi, 4
        R.edx = (R.m.u32(((R.esi + 0x16c) | 0) >>> 0)) | 0; // 940707: mov edx, dword ptr [esi + 0x16c]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edi >>> 0)); // 94070d: mov dword ptr [esp + 0x14], edi
        R.edi = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 940711: mov edi, dword ptr [esp + 0x18]
        R.ebp = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 940715: mov ebp, dword ptr [ebx]
        R.eax = (R.add((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 940717: add eax, edi
        R.eax = (R.shl((R.eax >>> 0), 0x1, 32)) | 0; // 940719: shl eax, 1
        R.edi = ((R.eax >>> 0)) | 0; // 94071b: mov edi, eax
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 94071d: mov eax, dword ptr [esp + 0x20]
        R.edi = (R.logic((R.edi >>> 0) | (R.eax >>> 0), 32)) | 0; // 940721: or edi, eax
        R.eax = (R.m.u32(((R.esi + 0x168) | 0) >>> 0)) | 0; // 940723: mov eax, dword ptr [esi + 0x168]
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 940729: cmp eax, edx
        if (R.cf) { pc = 0x94073a; continue; } // 94072b: jb 0x94073a
        pc = 0x94072d; continue;
      case 0x94072d:
        R.push((R.esi >>> 0)); // 94072d: push esi
        R.call(0x940160, { n: 1, thisEcx: false, calleeClean: false }); // 94072e: call 0x940160
        R.ecx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 940733: mov ecx, dword ptr [esp + 0x28]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 940737: add esp, 4
        pc = 0x94073a; continue;
      case 0x94073a:
        R.edx = (R.m.u32(((R.esi + 0x168) | 0) >>> 0)) | 0; // 94073a: mov edx, dword ptr [esi + 0x168]
        R.edx = (R.add((R.edx >>> 0), 0x8, 32)) | 0; // 940740: add edx, 8
        R.m.w32(((R.esi + 0x168) | 0) >>> 0, (R.edx >>> 0)); // 940743: mov dword ptr [esi + 0x168], edx
        R.m.w32(((R.eax) | 0) >>> 0, (R.edi >>> 0)); // 940749: mov dword ptr [eax], edi
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 94074b: test ebp, ebp
        if (R.zf) { pc = 0x940774; continue; } // 94074d: je 0x940774
        pc = 0x94074f; continue;
      case 0x94074f:
        R.sub(R.m.u32(((R.ebp) | 0) >>> 0), (R.edi >>> 0), 32); // 94074f: cmp dword ptr [ebp], edi
        if (!R.cLE) { pc = 0x940774; continue; } // 940752: jg 0x940774
        pc = 0x940754; continue;
      case 0x940754:
        R.ecx = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 940754: mov ecx, dword ptr [ebp + 4]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 940757: test ecx, ecx
        if (R.zf) { pc = 0x940768; continue; } // 940759: je 0x940768
        pc = 0x94075b; continue;
      case 0x94075b:
        R.sub(R.m.u32(((R.ecx) | 0) >>> 0), (R.edi >>> 0), 32); // 94075b: cmp dword ptr [ecx], edi
        if (!R.cLE) { pc = 0x940768; continue; } // 94075d: jg 0x940768
        pc = 0x94075f; continue;
      case 0x94075f:
        R.ebp = ((R.ecx >>> 0)) | 0; // 94075f: mov ebp, ecx
        R.ecx = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 940761: mov ecx, dword ptr [ecx + 4]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 940764: test ecx, ecx
        if (!R.zf) { pc = 0x94075b; continue; } // 940766: jne 0x94075b
        pc = 0x940768; continue;
      case 0x940768:
        R.m.w32(((R.eax + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 940768: mov dword ptr [eax + 4], ecx
        R.ecx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 94076b: mov ecx, dword ptr [esp + 0x24]
        R.m.w32(((R.ebp + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 94076f: mov dword ptr [ebp + 4], eax
        pc = 0x940779; continue; // 940772: jmp 0x940779
      case 0x940774:
        R.m.w32(((R.eax + 0x4) | 0) >>> 0, (R.ebp >>> 0)); // 940774: mov dword ptr [eax + 4], ebp
        R.m.w32(((R.ebx) | 0) >>> 0, (R.eax >>> 0)); // 940777: mov dword ptr [ebx], eax
        pc = 0x940779; continue;
      case 0x940779:
        R.eax = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 940779: mov eax, dword ptr [esp + 0x40]
        R.ebx = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 94077d: mov ebx, dword ptr [esp + 0x38]
        R.edx = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 940781: mov edx, dword ptr [esp + 0x3c]
        R.ebx = (R.add((R.ebx >>> 0), (R.eax >>> 0), 32)) | 0; // 940785: add ebx, eax
        R.eax = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 940787: mov eax, dword ptr [esp + 0x34]
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, (R.ebx >>> 0)); // 94078b: mov dword ptr [esp + 0x38], ebx
        R.eax = (R.add((R.eax >>> 0), 0x40, 32)) | 0; // 94078f: add eax, 0x40
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 940792: cmp eax, edx
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.eax >>> 0)); // 940794: mov dword ptr [esp + 0x34], eax
        if (R.cLE) { pc = 0x9406f5; continue; } // 940798: jle 0x9406f5
        pc = 0x94079e; continue;
      case 0x94079e:
        R.edi = (R.pop()) | 0; // 94079e: pop edi
        R.esi = (R.pop()) | 0; // 94079f: pop esi
        R.ebp = (R.pop()) | 0; // 9407a0: pop ebp
        R.ebx = (R.pop()) | 0; // 9407a1: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x20, 32)) | 0; // 9407a2: add esp, 0x20
        return R.ret(0); // 9407a5: ret 
      case 0x9407a6:
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 9407a6: mov ecx, dword ptr [esp + 0x18]
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 9407aa: mov edx, dword ptr [esp + 0x1c]
        R.eax = (R.m.u32(((R.esi + 0x168) | 0) >>> 0)) | 0; // 9407ae: mov eax, dword ptr [esi + 0x168]
        R.ebp = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 9407b4: mov ebp, dword ptr [edi]
        R.ebx = (((R.ecx + R.ecx) | 0)) | 0; // 9407b6: lea ebx, [ecx + ecx]
        R.ecx = (R.m.u32(((R.esi + 0x16c) | 0) >>> 0)) | 0; // 9407b9: mov ecx, dword ptr [esi + 0x16c]
        R.edx = (R.logic((R.edx >>> 0) & 0xff, 32)) | 0; // 9407bf: and edx, 0xff
        R.ebx = (R.logic((R.ebx >>> 0) | (R.edx >>> 0), 32)) | 0; // 9407c5: or ebx, edx
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 9407c7: cmp eax, ecx
        if (R.cf) { pc = 0x9407d4; continue; } // 9407c9: jb 0x9407d4
        pc = 0x9407cb; continue;
      case 0x9407cb:
        R.push((R.esi >>> 0)); // 9407cb: push esi
        R.call(0x940160, { n: 1, thisEcx: false, calleeClean: false }); // 9407cc: call 0x940160
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 9407d1: add esp, 4
        pc = 0x9407d4; continue;
      case 0x9407d4:
        R.edx = (R.m.u32(((R.esi + 0x168) | 0) >>> 0)) | 0; // 9407d4: mov edx, dword ptr [esi + 0x168]
        R.edx = (R.add((R.edx >>> 0), 0x8, 32)) | 0; // 9407da: add edx, 8
        R.m.w32(((R.esi + 0x168) | 0) >>> 0, (R.edx >>> 0)); // 9407dd: mov dword ptr [esi + 0x168], edx
        R.m.w32(((R.eax) | 0) >>> 0, (R.ebx >>> 0)); // 9407e3: mov dword ptr [eax], ebx
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 9407e5: test ebp, ebp
        if (R.zf) { pc = 0x940810; continue; } // 9407e7: je 0x940810
        pc = 0x9407e9; continue;
      case 0x9407e9:
        R.sub(R.m.u32(((R.ebp) | 0) >>> 0), (R.ebx >>> 0), 32); // 9407e9: cmp dword ptr [ebp], ebx
        if (!R.cLE) { pc = 0x940810; continue; } // 9407ec: jg 0x940810
        pc = 0x9407ee; continue;
      case 0x9407ee:
        R.ecx = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 9407ee: mov ecx, dword ptr [ebp + 4]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 9407f1: test ecx, ecx
        if (R.zf) { pc = 0x940802; continue; } // 9407f3: je 0x940802
        pc = 0x9407f5; continue;
      case 0x9407f5:
        R.sub(R.m.u32(((R.ecx) | 0) >>> 0), (R.ebx >>> 0), 32); // 9407f5: cmp dword ptr [ecx], ebx
        if (!R.cLE) { pc = 0x940802; continue; } // 9407f7: jg 0x940802
        pc = 0x9407f9; continue;
      case 0x9407f9:
        R.ebp = ((R.ecx >>> 0)) | 0; // 9407f9: mov ebp, ecx
        R.ecx = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 9407fb: mov ecx, dword ptr [ecx + 4]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 9407fe: test ecx, ecx
        if (!R.zf) { pc = 0x9407f5; continue; } // 940800: jne 0x9407f5
        pc = 0x940802; continue;
      case 0x940802:
        R.m.w32(((R.eax + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 940802: mov dword ptr [eax + 4], ecx
        R.edi = (R.pop()) | 0; // 940805: pop edi
        R.m.w32(((R.ebp + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 940806: mov dword ptr [ebp + 4], eax
        R.esi = (R.pop()) | 0; // 940809: pop esi
        R.ebp = (R.pop()) | 0; // 94080a: pop ebp
        R.ebx = (R.pop()) | 0; // 94080b: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x20, 32)) | 0; // 94080c: add esp, 0x20
        return R.ret(0); // 94080f: ret 
      case 0x940810:
        R.m.w32(((R.eax + 0x4) | 0) >>> 0, (R.ebp >>> 0)); // 940810: mov dword ptr [eax + 4], ebp
        R.m.w32(((R.edi) | 0) >>> 0, (R.eax >>> 0)); // 940813: mov dword ptr [edi], eax
        pc = 0x940815; continue;
      case 0x940815:
        R.edi = (R.pop()) | 0; // 940815: pop edi
        R.esi = (R.pop()) | 0; // 940816: pop esi
        R.ebp = (R.pop()) | 0; // 940817: pop ebp
        R.ebx = (R.pop()) | 0; // 940818: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x20, 32)) | 0; // 940819: add esp, 0x20
        return R.ret(0); // 94081c: ret 
      default: throw new Error(`f_940290: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
