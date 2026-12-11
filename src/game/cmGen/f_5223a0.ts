// 0x5223a0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4a2540=2tc, 4c08f0=2, 5a8f60=0, 5cc7d0=0, 5e8290=6, 66f4e0=0, 90d130=0, 944c9f=7, 944cff=5t, 944e46=1, 9452ca=1t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5223a0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5223a0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x5223a0:
        R.esp = (R.sub((R.esp >>> 0), 0x210, 32)) | 0; // 5223a0: sub esp, 0x210
        R.push((R.ebp >>> 0)); // 5223a6: push ebp
        R.push((R.esi >>> 0)); // 5223a7: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 5223a8: mov esi, ecx
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 5223aa: mov al, 1
        R.m.w8(((R.esp + 0x10) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5223ac: mov byte ptr [esp + 0x10], al
        R.m.w8(((R.esp + 0xb) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5223b0: mov byte ptr [esp + 0xb], al
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 5223b4: mov eax, dword ptr [esi + 8]
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 5223b7: xor ebp, ebp
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 5223b9: cmp eax, ebp
        R.push((R.edi >>> 0)); // 5223bb: push edi
        if (!R.zf) { pc = 0x522424; continue; } // 5223bc: jne 0x522424
        pc = 0x5223be; continue;
      case 0x5223be:
        R.eax = (((R.esp + 0x1c) | 0)) | 0; // 5223be: lea eax, [esp + 0x1c]
        R.ecx = (((R.esp + 0x11c) | 0)) | 0; // 5223c2: lea ecx, [esp + 0x11c]
        R.push((R.eax >>> 0)); // 5223c9: push eax
        R.push((R.ecx >>> 0)); // 5223ca: push ecx
        R.push((R.ebp >>> 0)); // 5223cb: push ebp
        R.push((R.ebp >>> 0)); // 5223cc: push ebp
        R.push(0x9b55ac); // 5223cd: push 0x9b55ac
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5223d2: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5223d7: add esp, 0x14
        R.edx = (((R.esp + 0x1c) | 0)) | 0; // 5223da: lea edx, [esp + 0x1c]
        R.eax = (((R.esp + 0x11c) | 0)) | 0; // 5223de: lea eax, [esp + 0x11c]
        R.push(0x1827); // 5223e5: push 0x1827
        R.push((R.edx >>> 0)); // 5223ea: push edx
        R.push((R.eax >>> 0)); // 5223eb: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5223ec: call 0x90d130
        R.push((R.eax >>> 0)); // 5223f1: push eax
        R.push(0x9870e8); // 5223f2: push 0x9870e8
        R.push(0xae24d0); // 5223f7: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5223fc: call 0x944c9f
        R.push((R.ebp >>> 0)); // 522401: push ebp
        R.push(0xae24d0); // 522402: push 0xae24d0
        R.push(0x9870e0); // 522407: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 52240c: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 522411: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebp >>> 0)); // 522414: mov dword ptr [0xb67a34], ebp
        R.edi = (R.pop()) | 0; // 52241a: pop edi
        R.esi = (R.pop()) | 0; // 52241b: pop esi
        R.ebp = (R.pop()) | 0; // 52241c: pop ebp
        R.esp = (R.add((R.esp >>> 0), 0x210, 32)) | 0; // 52241d: add esp, 0x210
        return R.ret(0); // 522423: ret 
      case 0x522424:
        R.ecx = (((R.m.u16(((R.esi + 0x3e) | 0) >>> 0)) << 16 >> 16)) | 0; // 522424: movsx ecx, word ptr [esi + 0x3e]
        R.ecx = (R.shl((R.ecx >>> 0), 0x2, 32)) | 0; // 522428: shl ecx, 2
        R.push((R.ecx >>> 0)); // 52242b: push ecx
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 52242c: call 0x944e46
        R.edi = ((R.eax >>> 0)) | 0; // 522431: mov edi, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 522433: add esp, 4
        R.sub((R.edi >>> 0), (R.ebp >>> 0), 32); // 522436: cmp edi, ebp
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edi >>> 0)); // 522438: mov dword ptr [esp + 0x10], edi
        if (!R.zf) { pc = 0x5224dd; continue; } // 52243c: jne 0x5224dd
        pc = 0x522442; continue;
      case 0x522442:
        R.edx = (((R.esp + 0x11c) | 0)) | 0; // 522442: lea edx, [esp + 0x11c]
        R.eax = (((R.esp + 0x1c) | 0)) | 0; // 522449: lea eax, [esp + 0x1c]
        R.push((R.edx >>> 0)); // 52244d: push edx
        R.push((R.eax >>> 0)); // 52244e: push eax
        R.push((R.ebp >>> 0)); // 52244f: push ebp
        R.push((R.ebp >>> 0)); // 522450: push ebp
        R.push(0x9b55ac); // 522451: push 0x9b55ac
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 522456: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 52245b: add esp, 0x14
        R.ecx = (((R.esp + 0x11c) | 0)) | 0; // 52245e: lea ecx, [esp + 0x11c]
        R.edx = (((R.esp + 0x1c) | 0)) | 0; // 522465: lea edx, [esp + 0x1c]
        R.push(0x9b5914); // 522469: push 0x9b5914
        R.push(0x182f); // 52246e: push 0x182f
        R.push((R.ecx >>> 0)); // 522473: push ecx
        R.push((R.edx >>> 0)); // 522474: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 522475: call 0x90d130
        R.push((R.eax >>> 0)); // 52247a: push eax
        R.push(0x9a8120); // 52247b: push 0x9a8120
        R.push(0xae24d0); // 522480: push 0xae24d0
        R.call(0x944c9f, { n: 7, thisEcx: false, calleeClean: false }); // 522485: call 0x944c9f
        R.esp = (R.add((R.esp >>> 0), 0x1c, 32)) | 0; // 52248a: add esp, 0x1c
        R.push(0x9a8108); // 52248d: push 0x9a8108
        R.push(0xae28bc); // 522492: push 0xae28bc
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 522497: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 52249c: add esp, 8
        R.push(0xae24d0); // 52249f: push 0xae24d0
        R.push(0x9a7ff8); // 5224a4: push 0x9a7ff8
        R.push(0xae26c4); // 5224a9: push 0xae26c4
        R.call(0x66f4e0, { n: 0, thisEcx: false, calleeClean: false }); // 5224ae: call 0x66f4e0
        R.push((R.ebp >>> 0)); // 5224b3: push ebp
        R.push(0xae26c4); // 5224b4: push 0xae26c4
        R.push(0xae28bc); // 5224b9: push 0xae28bc
        R.call(0x5e8290, { n: 6, thisEcx: false, calleeClean: false }); // 5224be: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 5224c3: add esp, 0x18
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebp >>> 0)); // 5224c6: mov dword ptr [0xb67a34], ebp
        R.call(0x5cc7d0, { n: 0, thisEcx: false, calleeClean: false }); // 5224cc: call 0x5cc7d0
        R.call(0x5a8f60, { n: 0, thisEcx: false, calleeClean: false }); // 5224d1: call 0x5a8f60
        R.push(0xffffffff); // 5224d6: push -1
        throw new Error('C++-undtagelse (0x945934)'); // 5224d8: call 0x945934
        pc = 0x5224dd; continue;
      case 0x5224dd:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 5224dd: xor edx, edx
        R.sub(R.m.u16(((R.esi + 0x3e) | 0) >>> 0), ((R.ebp >>> 0) & 0xffff), 16); // 5224df: cmp word ptr [esi + 0x3e], bp
        R.push((R.ebx >>> 0)); // 5224e3: push ebx
        if (R.cLE) { pc = 0x522505; continue; } // 5224e4: jle 0x522505
        pc = 0x5224e6; continue;
      case 0x5224e6:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5224e6: xor eax, eax
        R.ecx = ((R.edi >>> 0)) | 0; // 5224e8: mov ecx, edi
        pc = 0x5224ea; continue;
      case 0x5224ea:
        R.ebx = (R.m.u32(((R.esi + 0xa7) | 0) >>> 0)) | 0; // 5224ea: mov ebx, dword ptr [esi + 0xa7]
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 5224f0: inc edx
        R.ecx = (R.add((R.ecx >>> 0), 0x4, 32)) | 0; // 5224f1: add ecx, 4
        R.ebx = (R.m.u32(((R.ebx + R.eax) | 0) >>> 0)) | 0; // 5224f4: mov ebx, dword ptr [ebx + eax]
        R.eax = (R.add((R.eax >>> 0), 0x6, 32)) | 0; // 5224f7: add eax, 6
        R.m.w32(((R.ecx + -0x4) | 0) >>> 0, (R.ebx >>> 0)); // 5224fa: mov dword ptr [ecx - 4], ebx
        R.ebx = (((R.m.u16(((R.esi + 0x3e) | 0) >>> 0)) << 16 >> 16)) | 0; // 5224fd: movsx ebx, word ptr [esi + 0x3e]
        R.sub((R.edx >>> 0), (R.ebx >>> 0), 32); // 522501: cmp edx, ebx
        if (R.cL) { pc = 0x5224ea; continue; } // 522503: jl 0x5224ea
        pc = 0x522505; continue;
      case 0x522505:
        R.eax = (((R.m.u16(((R.esi + 0x3e) | 0) >>> 0)) << 16 >> 16)) | 0; // 522505: movsx eax, word ptr [esi + 0x3e]
        R.push((R.eax >>> 0)); // 522509: push eax
        R.push((R.edi >>> 0)); // 52250a: push edi
        R.call(0x4c08f0, { n: 2, thisEcx: false, calleeClean: false }); // 52250b: call 0x4c08f0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi + 0x3c) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 522510: mov cx, word ptr [esi + 0x3c]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 522514: add esp, 8
        R.ecx = ((R.ecx & 0xffff0000) | (((R.sub(((R.ecx >>> 0) & 0xffff), 0x2, 16)) & 0xffff) << 0)) | 0; // 522517: sub cx, 2
        R.ecx = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 52251b: movsx ecx, cx
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 52251e: test ecx, ecx
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ecx >>> 0)); // 522520: mov dword ptr [esp + 0x1c], ecx
        if (R.cL) { pc = 0x5225f7; continue; } // 522524: jl 0x5225f7
        pc = 0x52252a; continue;
      case 0x52252a:
        R.edx = (((R.ecx + R.ecx * 2) | 0)) | 0; // 52252a: lea edx, [ecx + ecx*2]
        R.ebx = (((R.ecx + R.edx * 4) | 0)) | 0; // 52252d: lea ebx, [ecx + edx*4]
        R.ebx = (R.shl((R.ebx >>> 0), 0x3, 32)) | 0; // 522530: shl ebx, 3
        pc = 0x522533; continue;
      case 0x522533:
        R.eax = (((((R.ebp >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 522533: movsx eax, bp
        R.sub(R.m.u32(((R.edi + R.eax * 4) | 0) >>> 0), 0x0, 32); // 522536: cmp dword ptr [edi + eax*4], 0
        if (R.zf) { pc = 0x5225f7; continue; } // 52253a: je 0x5225f7
        pc = 0x522540; continue;
      case 0x522540:
        R.edx = (((R.m.u16(((R.esi + 0x3c) | 0) >>> 0)) << 16 >> 16)) | 0; // 522540: movsx edx, word ptr [esi + 0x3c]
        R.edx = (R.sub((R.edx >>> 0), 0x2, 32)) | 0; // 522544: sub edx, 2
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 522547: cmp ecx, edx
        if (!R.zf) { pc = 0x522591; continue; } // 522549: jne 0x522591
        pc = 0x52254b; continue;
      case 0x52254b:
        R.eax = (R.m.u32(((R.esi + 0xa3) | 0) >>> 0)) | 0; // 52254b: mov eax, dword ptr [esi + 0xa3]
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 522551: xor edi, edi
        R.sub(R.m.u16(((R.eax + R.ebx + 0x1a) | 0) >>> 0), ((R.edi >>> 0) & 0xffff), 16); // 522553: cmp word ptr [eax + ebx + 0x1a], di
        if (R.cLE) { pc = 0x522591; continue; } // 522558: jle 0x522591
        pc = 0x52255a; continue;
      case 0x52255a:
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 52255a: mov edx, dword ptr [esp + 0x14]
        R.ecx = (((((R.ebp >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 52255e: movsx ecx, bp
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 522561: inc ebp
        R.eax = (R.m.u32(((R.edx + R.ecx * 4) | 0) >>> 0)) | 0; // 522562: mov eax, dword ptr [edx + ecx*4]
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 522565: mov ecx, dword ptr [esp + 0x18]
        R.push((R.ecx >>> 0)); // 522569: push ecx
        R.ecx = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 52256a: mov ecx, dword ptr [esi + 8]
        R.push((R.eax >>> 0)); // 52256d: push eax
        R.call(0x4a2540, { n: 2, thisEcx: true, calleeClean: true }); // 52256e: call 0x4a2540
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 522573: mov al, byte ptr [esp + 0x13]
        R.edx = (R.m.u32(((R.esi + 0xa3) | 0) >>> 0)) | 0; // 522577: mov edx, dword ptr [esi + 0xa3]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 52257d: inc al
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 52257f: inc edi
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 522580: mov byte ptr [esp + 0x13], al
        R.eax = (((R.m.u16(((R.edx + R.ebx + 0x1a) | 0) >>> 0)) << 16 >> 16)) | 0; // 522584: movsx eax, word ptr [edx + ebx + 0x1a]
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 522589: cmp edi, eax
        if (R.cL) { pc = 0x52255a; continue; } // 52258b: jl 0x52255a
        pc = 0x52258d; continue;
      case 0x52258d:
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 52258d: mov ecx, dword ptr [esp + 0x1c]
        pc = 0x522591; continue;
      case 0x522591:
        R.eax = (R.m.u32(((R.esi + 0xa3) | 0) >>> 0)) | 0; // 522591: mov eax, dword ptr [esi + 0xa3]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 522597: mov dl, byte ptr [esp + 0x13]
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 52259b: xor edi, edi
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 52259d: mov byte ptr [esp + 0x18], dl
        R.sub(R.m.u16(((R.eax + R.ebx + 0x1a) | 0) >>> 0), ((R.edi >>> 0) & 0xffff), 16); // 5225a1: cmp word ptr [eax + ebx + 0x1a], di
        if (R.cLE) { pc = 0x5225e3; continue; } // 5225a6: jle 0x5225e3
        pc = 0x5225a8; continue;
      case 0x5225a8:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 5225a8: mov eax, dword ptr [esp + 0x14]
        R.edx = (((((R.ebp >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5225ac: movsx edx, bp
        R.eax = (R.m.u32(((R.eax + R.edx * 4) | 0) >>> 0)) | 0; // 5225af: mov eax, dword ptr [eax + edx*4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5225b2: test eax, eax
        if (R.zf) { pc = 0x5225c9; continue; } // 5225b4: je 0x5225c9
        pc = 0x5225b6; continue;
      case 0x5225b6:
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 5225b6: mov ecx, dword ptr [esp + 0x18]
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 5225ba: inc ebp
        R.push((R.ecx >>> 0)); // 5225bb: push ecx
        R.ecx = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 5225bc: mov ecx, dword ptr [esi + 8]
        R.push((R.eax >>> 0)); // 5225bf: push eax
        R.call(0x4a2540, { n: 2, thisEcx: true, calleeClean: true }); // 5225c0: call 0x4a2540
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 5225c5: mov ecx, dword ptr [esp + 0x1c]
        pc = 0x5225c9; continue;
      case 0x5225c9:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5225c9: mov dl, byte ptr [esp + 0x13]
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 5225cd: inc dl
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 5225cf: inc edi
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 5225d0: mov byte ptr [esp + 0x13], dl
        R.edx = (R.m.u32(((R.esi + 0xa3) | 0) >>> 0)) | 0; // 5225d4: mov edx, dword ptr [esi + 0xa3]
        R.eax = (((R.m.u16(((R.edx + R.ebx + 0x1a) | 0) >>> 0)) << 16 >> 16)) | 0; // 5225da: movsx eax, word ptr [edx + ebx + 0x1a]
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 5225df: cmp edi, eax
        if (R.cL) { pc = 0x5225a8; continue; } // 5225e1: jl 0x5225a8
        pc = 0x5225e3; continue;
      case 0x5225e3:
        R.edi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 5225e3: mov edi, dword ptr [esp + 0x14]
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 5225e7: dec ecx
        R.ebx = (R.sub((R.ebx >>> 0), 0x68, 32)) | 0; // 5225e8: sub ebx, 0x68
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ecx >>> 0)); // 5225eb: mov dword ptr [esp + 0x1c], ecx
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 5225ef: test ecx, ecx
        if (!R.cL) { pc = 0x522533; continue; } // 5225f1: jge 0x522533
        pc = 0x5225f7; continue;
      case 0x5225f7:
        R.push((R.edi >>> 0)); // 5225f7: push edi
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 5225f8: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5225fd: add esp, 4
        R.ebx = (R.pop()) | 0; // 522600: pop ebx
        R.edi = (R.pop()) | 0; // 522601: pop edi
        R.esi = (R.pop()) | 0; // 522602: pop esi
        R.ebp = (R.pop()) | 0; // 522603: pop ebp
        R.esp = (R.add((R.esp >>> 0), 0x210, 32)) | 0; // 522604: add esp, 0x210
        return R.ret(0); // 52260a: ret 
      default: throw new Error(`f_5223a0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
