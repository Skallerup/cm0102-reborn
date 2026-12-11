// 0x916250 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4afd80=2, 53b3d0=1, 5e8290=9, 5fa730=5tc, 90d130=0, 944c9f=0, 944cff=5t, 945333=8, 945501=2
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_916250(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x916250;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x916250:
        R.esp = (R.sub((R.esp >>> 0), 0x214, 32)) | 0; // 916250: sub esp, 0x214
        R.push((R.ebx >>> 0)); // 916256: push ebx
        R.push((R.ebp >>> 0)); // 916257: push ebp
        R.push((R.esi >>> 0)); // 916258: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 916259: mov esi, ecx
        R.push((R.edi >>> 0)); // 91625b: push edi
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 91625c: xor ebp, ebp
        R.m.w8(((R.esi + 0xba) | 0) >>> 0, 0x0); // 91625e: mov byte ptr [esi + 0xba], 0
        R.m.w8(((R.esi + 0xbb) | 0) >>> 0, 0x0); // 916265: mov byte ptr [esi + 0xbb], 0
        R.m.w8(((R.esi + 0xbc) | 0) >>> 0, 0x0); // 91626c: mov byte ptr [esi + 0xbc], 0
        R.ecx = (R.m.u32(((0xb5e134) | 0) >>> 0)) | 0; // 916273: mov ecx, dword ptr [0xb5e134]
        R.edi = (R.logic((R.edi >>> 0) | 0xffffffff, 32)) | 0; // 916279: or edi, 0xffffffff
        R.sub((R.ecx >>> 0), (R.ebp >>> 0), 32); // 91627c: cmp ecx, ebp
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ebp >>> 0)); // 91627e: mov dword ptr [esp + 0x14], ebp
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ebp >>> 0)); // 916282: mov dword ptr [esp + 0x10], ebp
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edi >>> 0)); // 916286: mov dword ptr [esp + 0x18], edi
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edi >>> 0)); // 91628a: mov dword ptr [esp + 0x1c], edi
        if (!R.zf) { pc = 0x9162f1; continue; } // 91628e: jne 0x9162f1
        pc = 0x916290; continue;
      case 0x916290:
        R.eax = (((R.esp + 0x24) | 0)) | 0; // 916290: lea eax, [esp + 0x24]
        R.ecx = (((R.esp + 0x124) | 0)) | 0; // 916294: lea ecx, [esp + 0x124]
        R.push((R.eax >>> 0)); // 91629b: push eax
        R.push((R.ecx >>> 0)); // 91629c: push ecx
        R.push((R.ebp >>> 0)); // 91629d: push ebp
        R.push((R.ebp >>> 0)); // 91629e: push ebp
        R.push(0xad4850); // 91629f: push 0xad4850
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 9162a4: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 9162a9: add esp, 0x14
        R.edx = (((R.esp + 0x24) | 0)) | 0; // 9162ac: lea edx, [esp + 0x24]
        R.eax = (((R.esp + 0x124) | 0)) | 0; // 9162b0: lea eax, [esp + 0x124]
        R.push(0x467); // 9162b7: push 0x467
        R.push((R.edx >>> 0)); // 9162bc: push edx
        R.push((R.eax >>> 0)); // 9162bd: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 9162be: call 0x90d130
        R.push((R.eax >>> 0)); // 9162c3: push eax
        R.push(0x9870e8); // 9162c4: push 0x9870e8
        R.push(0xae24d0); // 9162c9: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 9162ce: call 0x944c9f
        R.push((R.ebp >>> 0)); // 9162d3: push ebp
        R.push(0xae24d0); // 9162d4: push 0xae24d0
        R.push(0x9870e0); // 9162d9: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 9162de: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 9162e3: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebp >>> 0)); // 9162e6: mov dword ptr [0xb67a34], ebp
        pc = 0x916375; continue; // 9162ec: jmp 0x916375
      case 0x9162f1:
        R.edx = (((R.esp + 0x1c) | 0)) | 0; // 9162f1: lea edx, [esp + 0x1c]
        R.push(0x1); // 9162f5: push 1
        R.push((R.edx >>> 0)); // 9162f7: push edx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 9162f8: mov dx, word ptr [esi + 0x40]
        R.eax = (((R.esp + 0x20) | 0)) | 0; // 9162fc: lea eax, [esp + 0x20]
        R.edx = ((R.edx & 0xffff0000) | (((R.add(((R.edx >>> 0) & 0xffff), 0x2, 16)) & 0xffff) << 0)) | 0; // 916300: add dx, 2
        R.push((R.eax >>> 0)); // 916304: push eax
        R.eax = (R.m.u32(((0x9cf79c) | 0) >>> 0)) | 0; // 916305: mov eax, dword ptr [0x9cf79c]
        R.push((R.edx >>> 0)); // 91630a: push edx
        R.push((R.eax >>> 0)); // 91630b: push eax
        R.call(0x5fa730, { n: 5, thisEcx: true, calleeClean: true }); // 91630c: call 0x5fa730
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 916311: mov bl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 916313: xor al, al
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 916315: test bl, bl
        if (R.cLE) { pc = 0x916375; continue; } // 916317: jle 0x916375
        pc = 0x916319; continue;
      case 0x916319:
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 916319: movsx ecx, al
        R.edx = (R.m.u32(((R.esp + R.ecx * 4 + 0x18) | 0) >>> 0)) | 0; // 91631c: mov edx, dword ptr [esp + ecx*4 + 0x18]
        R.sub((R.edx >>> 0), (R.edi >>> 0), 32); // 916320: cmp edx, edi
        if (R.zf) { pc = 0x916375; continue; } // 916322: je 0x916375
        pc = 0x916324; continue;
      case 0x916324:
        R.ecx = (((R.edx + R.edx * 8) | 0)) | 0; // 916324: lea ecx, [edx + edx*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 916327: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 91632a: add ecx, edx
        R.edx = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 91632c: mov edx, dword ptr [0xae23a8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x1, 32)) | 0; // 916332: shl ecx, 1
        R.edx = (R.m.u32(((R.ecx + R.edx + 0x71) | 0) >>> 0)) | 0; // 916334: mov edx, dword ptr [ecx + edx + 0x71]
        R.sub((R.edx >>> 0), (R.ebp >>> 0), 32); // 916338: cmp edx, ebp
        if (R.zf) { pc = 0x91636f; continue; } // 91633a: je 0x91636f
        pc = 0x91633c; continue;
      case 0x91633c:
        R.edx = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 91633c: mov edx, dword ptr [edx]
        R.sub((R.edx >>> 0), R.m.u32(((0x9cfa14) | 0) >>> 0), 32); // 91633e: cmp edx, dword ptr [0x9cfa14]
        if (!R.zf) { pc = 0x91636f; continue; } // 916344: jne 0x91636f
        pc = 0x916346; continue;
      case 0x916346:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0xba) | 0) >>> 0)) & 0xff) << 0)) | 0; // 916346: mov dl, byte ptr [esi + 0xba]
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 91634c: inc dl
        R.m.w8(((R.esi + 0xba) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 91634e: mov byte ptr [esi + 0xba], dl
        R.edx = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 916354: mov edx, dword ptr [0xae23a8]
        R.sub(R.m.u8(((R.ecx + R.edx + 0x75) | 0) >>> 0), 0x6, 8); // 91635a: cmp byte ptr [ecx + edx + 0x75], 6
        if (!R.zf) { pc = 0x916369; continue; } // 91635f: jne 0x916369
        pc = 0x916361; continue;
      case 0x916361:
        R.m.w8(((R.esi + 0xbb) | 0) >>> 0, R.incdec(R.m.u8(((R.esi + 0xbb) | 0) >>> 0), 1, 8)); // 916361: inc byte ptr [esi + 0xbb]
        pc = 0x91636f; continue; // 916367: jmp 0x91636f
      case 0x916369:
        R.m.w8(((R.esi + 0xbc) | 0) >>> 0, R.incdec(R.m.u8(((R.esi + 0xbc) | 0) >>> 0), 1, 8)); // 916369: inc byte ptr [esi + 0xbc]
        pc = 0x91636f; continue;
      case 0x91636f:
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 91636f: inc al
        R.sub(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 916371: cmp al, bl
        if (R.cL) { pc = 0x916319; continue; } // 916373: jl 0x916319
        pc = 0x916375; continue;
      case 0x916375:
        R.eax = (R.m.u32(((0x9cf79c) | 0) >>> 0)) | 0; // 916375: mov eax, dword ptr [0x9cf79c]
        R.edi = (R.m.u32(((0xae23d0) | 0) >>> 0)) | 0; // 91637a: mov edi, dword ptr [0xae23d0]
        R.push((R.ebp >>> 0)); // 916380: push ebp
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 916381: lea ecx, [eax + eax*2]
        R.ecx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 916384: lea ecx, [ecx + ecx*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x2, 32)) | 0; // 916387: shl ecx, 2
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 91638a: sub ecx, eax
        R.ecx = (R.add((R.ecx >>> 0), (R.edi >>> 0), 32)) | 0; // 91638c: add ecx, edi
        R.push((R.ecx >>> 0)); // 91638e: push ecx
        R.call(0x4afd80, { n: 2, thisEcx: false, calleeClean: false }); // 91638f: call 0x4afd80
        R.edx = ((R.eax >>> 0)) | 0; // 916394: mov edx, eax
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 916396: add esp, 8
        R.sub((R.edx >>> 0), (R.ebp >>> 0), 32); // 916399: cmp edx, ebp
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.edx >>> 0)); // 91639b: mov dword ptr [esp + 0x20], edx
        if (R.zf) { pc = 0x9163f0; continue; } // 91639f: je 0x9163f0
        pc = 0x9163a1; continue;
      case 0x9163a1:
        R.eax = (R.m.u32(((R.edx + 0x53) | 0) >>> 0)) | 0; // 9163a1: mov eax, dword ptr [edx + 0x53]
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 9163a4: cmp eax, ebp
        if (R.zf) { pc = 0x9163f0; continue; } // 9163a6: je 0x9163f0
        pc = 0x9163a8; continue;
      case 0x9163a8:
        R.ecx = (R.m.u32(((R.eax + 0x71) | 0) >>> 0)) | 0; // 9163a8: mov ecx, dword ptr [eax + 0x71]
        R.sub((R.ecx >>> 0), (R.ebp >>> 0), 32); // 9163ab: cmp ecx, ebp
        if (R.zf) { pc = 0x9163f0; continue; } // 9163ad: je 0x9163f0
        pc = 0x9163af; continue;
      case 0x9163af:
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 9163af: mov ecx, dword ptr [ecx]
        R.edi = (R.m.u32(((0x9cfa14) | 0) >>> 0)) | 0; // 9163b1: mov edi, dword ptr [0x9cfa14]
        R.sub((R.ecx >>> 0), (R.edi >>> 0), 32); // 9163b7: cmp ecx, edi
        if (!R.zf) { pc = 0x9163f0; continue; } // 9163b9: jne 0x9163f0
        pc = 0x9163bb; continue;
      case 0x9163bb:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 9163bb: mov eax, dword ptr [eax]
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 9163bd: mov ecx, dword ptr [esp + 0x18]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 9163c1: cmp eax, ecx
        if (R.zf) { pc = 0x9163f0; continue; } // 9163c3: je 0x9163f0
        pc = 0x9163c5; continue;
      case 0x9163c5:
        R.sub((R.eax >>> 0), R.m.u32(((R.esp + 0x1c) | 0) >>> 0), 32); // 9163c5: cmp eax, dword ptr [esp + 0x1c]
        if (R.zf) { pc = 0x9163f0; continue; } // 9163c9: je 0x9163f0
        pc = 0x9163cb; continue;
      case 0x9163cb:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0xba) | 0) >>> 0)) & 0xff) << 0)) | 0; // 9163cb: mov cl, byte ptr [esi + 0xba]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 9163d1: inc cl
        R.m.w8(((R.esi + 0xba) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 9163d3: mov byte ptr [esi + 0xba], cl
        R.edx = (R.m.u32(((R.edx + 0x53) | 0) >>> 0)) | 0; // 9163d9: mov edx, dword ptr [edx + 0x53]
        R.sub(R.m.u8(((R.edx + 0x75) | 0) >>> 0), 0x6, 8); // 9163dc: cmp byte ptr [edx + 0x75], 6
        if (!R.zf) { pc = 0x9163ea; continue; } // 9163e0: jne 0x9163ea
        pc = 0x9163e2; continue;
      case 0x9163e2:
        R.m.w8(((R.esi + 0xbb) | 0) >>> 0, R.incdec(R.m.u8(((R.esi + 0xbb) | 0) >>> 0), 1, 8)); // 9163e2: inc byte ptr [esi + 0xbb]
        pc = 0x9163f0; continue; // 9163e8: jmp 0x9163f0
      case 0x9163ea:
        R.m.w8(((R.esi + 0xbc) | 0) >>> 0, R.incdec(R.m.u8(((R.esi + 0xbc) | 0) >>> 0), 1, 8)); // 9163ea: inc byte ptr [esi + 0xbc]
        pc = 0x9163f0; continue;
      case 0x9163f0:
        R.push(0x4); // 9163f0: push 4
        R.push(0x23); // 9163f2: push 0x23
        R.m.w32(((R.esi + 0xb6) | 0) >>> 0, 0x23); // 9163f4: mov dword ptr [esi + 0xb6], 0x23
        R.call(0x945501, { n: 2, thisEcx: false, calleeClean: false }); // 9163fe: call 0x945501
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 916403: add esp, 8
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 916406: cmp eax, ebp
        R.m.w32(((R.esi + 0xb2) | 0) >>> 0, (R.eax >>> 0)); // 916408: mov dword ptr [esi + 0xb2], eax
        if (!R.zf) { pc = 0x916479; continue; } // 91640e: jne 0x916479
        pc = 0x916410; continue;
      case 0x916410:
        R.eax = (((R.esp + 0x124) | 0)) | 0; // 916410: lea eax, [esp + 0x124]
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 916417: lea ecx, [esp + 0x24]
        R.push((R.eax >>> 0)); // 91641b: push eax
        R.push((R.ecx >>> 0)); // 91641c: push ecx
        R.push((R.ebp >>> 0)); // 91641d: push ebp
        R.push((R.ebp >>> 0)); // 91641e: push ebp
        R.push(0xad4850); // 91641f: push 0xad4850
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 916424: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 916429: add esp, 0x14
        R.edx = (((R.esp + 0x124) | 0)) | 0; // 91642c: lea edx, [esp + 0x124]
        R.eax = (((R.esp + 0x24) | 0)) | 0; // 916433: lea eax, [esp + 0x24]
        R.push(0x4aa); // 916437: push 0x4aa
        R.push((R.edx >>> 0)); // 91643c: push edx
        R.push((R.eax >>> 0)); // 91643d: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 91643e: call 0x90d130
        R.push((R.eax >>> 0)); // 916443: push eax
        R.push(0x9870e8); // 916444: push 0x9870e8
        R.push(0xae24d0); // 916449: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 91644e: call 0x944c9f
        R.push((R.ebp >>> 0)); // 916453: push ebp
        R.push(0xae24d0); // 916454: push 0xae24d0
        R.push(0x9870e0); // 916459: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 91645e: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 916463: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebp >>> 0)); // 916466: mov dword ptr [0xb67a34], ebp
        pc = 0x91646c; continue;
      case 0x91646c:
        R.edi = (R.pop()) | 0; // 91646c: pop edi
        R.esi = (R.pop()) | 0; // 91646d: pop esi
        R.ebp = (R.pop()) | 0; // 91646e: pop ebp
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 91646f: xor eax, eax
        R.ebx = (R.pop()) | 0; // 916471: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x214, 32)) | 0; // 916472: add esp, 0x214
        return R.ret(0); // 916478: ret 
      case 0x916479:
        R.sub(R.m.u16(((R.esi + 0x40) | 0) >>> 0), 0x7d0, 16); // 916479: cmp word ptr [esi + 0x40], 0x7d0
        if (!R.zf) { pc = 0x9169a4; continue; } // 91647f: jne 0x9169a4
        pc = 0x916485; continue;
      case 0x916485:
        R.eax = (R.m.u32(((0x9cf2b0) | 0) >>> 0)) | 0; // 916485: mov eax, dword ptr [0x9cf2b0]
        R.edx = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 91648a: mov edx, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 916490: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 916493: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 916496: add ecx, eax
        R.eax = (((R.edx + R.ecx * 2) | 0)) | 0; // 916498: lea eax, [edx + ecx*2]
        R.push((R.eax >>> 0)); // 91649b: push eax
        R.call(0x53b3d0, { n: 0, thisEcx: false, calleeClean: false }); // 91649c: call 0x53b3d0
        R.ecx = (R.m.u32(((R.esi + 0xb2) | 0) >>> 0)) | 0; // 9164a1: mov ecx, dword ptr [esi + 0xb2]
        R.m.w32(((R.ecx) | 0) >>> 0, (R.eax >>> 0)); // 9164a7: mov dword ptr [ecx], eax
        R.eax = (R.m.u32(((0x9cf288) | 0) >>> 0)) | 0; // 9164a9: mov eax, dword ptr [0x9cf288]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 9164ae: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 9164b1: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 9164b4: add edx, eax
        R.eax = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 9164b6: mov eax, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 9164bb: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 9164be: push ecx
        R.call(0x53b3d0, { n: 0, thisEcx: false, calleeClean: false }); // 9164bf: call 0x53b3d0
        R.edx = (R.m.u32(((R.esi + 0xb2) | 0) >>> 0)) | 0; // 9164c4: mov edx, dword ptr [esi + 0xb2]
        R.m.w32(((R.edx + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 9164ca: mov dword ptr [edx + 4], eax
        R.eax = (R.m.u32(((0x9cf494) | 0) >>> 0)) | 0; // 9164cd: mov eax, dword ptr [0x9cf494]
        R.edx = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 9164d2: mov edx, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 9164d8: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 9164db: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 9164de: add ecx, eax
        R.eax = (((R.edx + R.ecx * 2) | 0)) | 0; // 9164e0: lea eax, [edx + ecx*2]
        R.push((R.eax >>> 0)); // 9164e3: push eax
        R.call(0x53b3d0, { n: 0, thisEcx: false, calleeClean: false }); // 9164e4: call 0x53b3d0
        R.ecx = (R.m.u32(((R.esi + 0xb2) | 0) >>> 0)) | 0; // 9164e9: mov ecx, dword ptr [esi + 0xb2]
        R.m.w32(((R.ecx + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 9164ef: mov dword ptr [ecx + 8], eax
        R.eax = (R.m.u32(((0x9cf4a0) | 0) >>> 0)) | 0; // 9164f2: mov eax, dword ptr [0x9cf4a0]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 9164f7: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 9164fa: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 9164fd: add edx, eax
        R.eax = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 9164ff: mov eax, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 916504: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 916507: push ecx
        R.call(0x53b3d0, { n: 0, thisEcx: false, calleeClean: false }); // 916508: call 0x53b3d0
        R.edx = (R.m.u32(((R.esi + 0xb2) | 0) >>> 0)) | 0; // 91650d: mov edx, dword ptr [esi + 0xb2]
        R.m.w32(((R.edx + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 916513: mov dword ptr [edx + 0xc], eax
        R.eax = (R.m.u32(((0x9cf220) | 0) >>> 0)) | 0; // 916516: mov eax, dword ptr [0x9cf220]
        R.edx = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 91651b: mov edx, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 916521: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 916524: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 916527: add ecx, eax
        R.eax = (((R.edx + R.ecx * 2) | 0)) | 0; // 916529: lea eax, [edx + ecx*2]
        R.push((R.eax >>> 0)); // 91652c: push eax
        R.call(0x53b3d0, { n: 0, thisEcx: false, calleeClean: false }); // 91652d: call 0x53b3d0
        R.ecx = (R.m.u32(((R.esi + 0xb2) | 0) >>> 0)) | 0; // 916532: mov ecx, dword ptr [esi + 0xb2]
        R.m.w32(((R.ecx + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 916538: mov dword ptr [ecx + 0x10], eax
        R.eax = (R.m.u32(((0x9cf438) | 0) >>> 0)) | 0; // 91653b: mov eax, dword ptr [0x9cf438]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 916540: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 916543: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 916546: add edx, eax
        R.eax = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 916548: mov eax, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 91654d: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 916550: push ecx
        R.call(0x53b3d0, { n: 0, thisEcx: false, calleeClean: false }); // 916551: call 0x53b3d0
        R.edx = (R.m.u32(((R.esi + 0xb2) | 0) >>> 0)) | 0; // 916556: mov edx, dword ptr [esi + 0xb2]
        R.m.w32(((R.edx + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 91655c: mov dword ptr [edx + 0x14], eax
        R.eax = (R.m.u32(((0x9cf23c) | 0) >>> 0)) | 0; // 91655f: mov eax, dword ptr [0x9cf23c]
        R.edx = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 916564: mov edx, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 91656a: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 91656d: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 916570: add ecx, eax
        R.eax = (((R.edx + R.ecx * 2) | 0)) | 0; // 916572: lea eax, [edx + ecx*2]
        R.push((R.eax >>> 0)); // 916575: push eax
        R.call(0x53b3d0, { n: 0, thisEcx: false, calleeClean: false }); // 916576: call 0x53b3d0
        R.ecx = (R.m.u32(((R.esi + 0xb2) | 0) >>> 0)) | 0; // 91657b: mov ecx, dword ptr [esi + 0xb2]
        R.m.w32(((R.ecx + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 916581: mov dword ptr [ecx + 0x18], eax
        R.eax = (R.m.u32(((0x9cf320) | 0) >>> 0)) | 0; // 916584: mov eax, dword ptr [0x9cf320]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 916589: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 91658c: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 91658f: add edx, eax
        R.eax = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 916591: mov eax, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 916596: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 916599: push ecx
        R.call(0x53b3d0, { n: 0, thisEcx: false, calleeClean: false }); // 91659a: call 0x53b3d0
        R.edx = (R.m.u32(((R.esi + 0xb2) | 0) >>> 0)) | 0; // 91659f: mov edx, dword ptr [esi + 0xb2]
        R.m.w32(((R.edx + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 9165a5: mov dword ptr [edx + 0x1c], eax
        R.eax = (R.m.u32(((0x9cf498) | 0) >>> 0)) | 0; // 9165a8: mov eax, dword ptr [0x9cf498]
        R.edx = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 9165ad: mov edx, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 9165b3: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 9165b6: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 9165b9: add ecx, eax
        R.eax = (((R.edx + R.ecx * 2) | 0)) | 0; // 9165bb: lea eax, [edx + ecx*2]
        R.push((R.eax >>> 0)); // 9165be: push eax
        R.call(0x53b3d0, { n: 0, thisEcx: false, calleeClean: false }); // 9165bf: call 0x53b3d0
        R.ecx = (R.m.u32(((R.esi + 0xb2) | 0) >>> 0)) | 0; // 9165c4: mov ecx, dword ptr [esi + 0xb2]
        R.m.w32(((R.ecx + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 9165ca: mov dword ptr [ecx + 0x20], eax
        R.eax = (R.m.u32(((0x9cf53c) | 0) >>> 0)) | 0; // 9165cd: mov eax, dword ptr [0x9cf53c]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 9165d2: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 9165d5: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 9165d8: add edx, eax
        R.eax = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 9165da: mov eax, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 9165df: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 9165e2: push ecx
        R.call(0x53b3d0, { n: 0, thisEcx: false, calleeClean: false }); // 9165e3: call 0x53b3d0
        R.edx = (R.m.u32(((R.esi + 0xb2) | 0) >>> 0)) | 0; // 9165e8: mov edx, dword ptr [esi + 0xb2]
        R.m.w32(((R.edx + 0x24) | 0) >>> 0, (R.eax >>> 0)); // 9165ee: mov dword ptr [edx + 0x24], eax
        R.eax = (R.m.u32(((0x9cf490) | 0) >>> 0)) | 0; // 9165f1: mov eax, dword ptr [0x9cf490]
        R.edx = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 9165f6: mov edx, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 9165fc: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 9165ff: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 916602: add ecx, eax
        R.eax = (((R.edx + R.ecx * 2) | 0)) | 0; // 916604: lea eax, [edx + ecx*2]
        R.push((R.eax >>> 0)); // 916607: push eax
        R.call(0x53b3d0, { n: 0, thisEcx: false, calleeClean: false }); // 916608: call 0x53b3d0
        R.ecx = (R.m.u32(((R.esi + 0xb2) | 0) >>> 0)) | 0; // 91660d: mov ecx, dword ptr [esi + 0xb2]
        R.m.w32(((R.ecx + 0x28) | 0) >>> 0, (R.eax >>> 0)); // 916613: mov dword ptr [ecx + 0x28], eax
        R.eax = (R.m.u32(((0x9cf538) | 0) >>> 0)) | 0; // 916616: mov eax, dword ptr [0x9cf538]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 91661b: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 91661e: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 916621: add edx, eax
        R.eax = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 916623: mov eax, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 916628: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 91662b: push ecx
        R.call(0x53b3d0, { n: 0, thisEcx: false, calleeClean: false }); // 91662c: call 0x53b3d0
        R.edx = (R.m.u32(((R.esi + 0xb2) | 0) >>> 0)) | 0; // 916631: mov edx, dword ptr [esi + 0xb2]
        R.m.w32(((R.edx + 0x2c) | 0) >>> 0, (R.eax >>> 0)); // 916637: mov dword ptr [edx + 0x2c], eax
        R.eax = (R.m.u32(((0x9cf330) | 0) >>> 0)) | 0; // 91663a: mov eax, dword ptr [0x9cf330]
        R.edx = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 91663f: mov edx, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 916645: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 916648: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 91664b: add ecx, eax
        R.eax = (((R.edx + R.ecx * 2) | 0)) | 0; // 91664d: lea eax, [edx + ecx*2]
        R.push((R.eax >>> 0)); // 916650: push eax
        R.call(0x53b3d0, { n: 0, thisEcx: false, calleeClean: false }); // 916651: call 0x53b3d0
        R.ecx = (R.m.u32(((R.esi + 0xb2) | 0) >>> 0)) | 0; // 916656: mov ecx, dword ptr [esi + 0xb2]
        R.m.w32(((R.ecx + 0x30) | 0) >>> 0, (R.eax >>> 0)); // 91665c: mov dword ptr [ecx + 0x30], eax
        R.eax = (R.m.u32(((0x9cf214) | 0) >>> 0)) | 0; // 91665f: mov eax, dword ptr [0x9cf214]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 916664: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 916667: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 91666a: add edx, eax
        R.eax = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 91666c: mov eax, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 916671: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 916674: push ecx
        R.call(0x53b3d0, { n: 0, thisEcx: false, calleeClean: false }); // 916675: call 0x53b3d0
        R.edx = (R.m.u32(((R.esi + 0xb2) | 0) >>> 0)) | 0; // 91667a: mov edx, dword ptr [esi + 0xb2]
        R.m.w32(((R.edx + 0x34) | 0) >>> 0, (R.eax >>> 0)); // 916680: mov dword ptr [edx + 0x34], eax
        R.eax = (R.m.u32(((0x9cf534) | 0) >>> 0)) | 0; // 916683: mov eax, dword ptr [0x9cf534]
        R.edx = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 916688: mov edx, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 91668e: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 916691: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 916694: add ecx, eax
        R.eax = (((R.edx + R.ecx * 2) | 0)) | 0; // 916696: lea eax, [edx + ecx*2]
        R.push((R.eax >>> 0)); // 916699: push eax
        R.call(0x53b3d0, { n: 0, thisEcx: false, calleeClean: false }); // 91669a: call 0x53b3d0
        R.ecx = (R.m.u32(((R.esi + 0xb2) | 0) >>> 0)) | 0; // 91669f: mov ecx, dword ptr [esi + 0xb2]
        R.m.w32(((R.ecx + 0x38) | 0) >>> 0, (R.eax >>> 0)); // 9166a5: mov dword ptr [ecx + 0x38], eax
        R.eax = (R.m.u32(((0x9cf250) | 0) >>> 0)) | 0; // 9166a8: mov eax, dword ptr [0x9cf250]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 9166ad: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 9166b0: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 9166b3: add edx, eax
        R.eax = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 9166b5: mov eax, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 9166ba: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 9166bd: push ecx
        R.call(0x53b3d0, { n: 16, thisEcx: false, calleeClean: false }); // 9166be: call 0x53b3d0
        R.edx = (R.m.u32(((R.esi + 0xb2) | 0) >>> 0)) | 0; // 9166c3: mov edx, dword ptr [esi + 0xb2]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 9166c9: add esp, 0x40
        R.m.w32(((R.edx + 0x3c) | 0) >>> 0, (R.eax >>> 0)); // 9166cc: mov dword ptr [edx + 0x3c], eax
        R.eax = (R.m.u32(((0x9cf4d4) | 0) >>> 0)) | 0; // 9166cf: mov eax, dword ptr [0x9cf4d4]
        R.edx = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 9166d4: mov edx, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 9166da: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 9166dd: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 9166e0: add ecx, eax
        R.eax = (((R.edx + R.ecx * 2) | 0)) | 0; // 9166e2: lea eax, [edx + ecx*2]
        R.push((R.eax >>> 0)); // 9166e5: push eax
        R.call(0x53b3d0, { n: 0, thisEcx: false, calleeClean: false }); // 9166e6: call 0x53b3d0
        R.ecx = (R.m.u32(((R.esi + 0xb2) | 0) >>> 0)) | 0; // 9166eb: mov ecx, dword ptr [esi + 0xb2]
        R.m.w32(((R.ecx + 0x40) | 0) >>> 0, (R.eax >>> 0)); // 9166f1: mov dword ptr [ecx + 0x40], eax
        R.eax = (R.m.u32(((0x9cf3f0) | 0) >>> 0)) | 0; // 9166f4: mov eax, dword ptr [0x9cf3f0]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 9166f9: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 9166fc: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 9166ff: add edx, eax
        R.eax = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 916701: mov eax, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 916706: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 916709: push ecx
        R.call(0x53b3d0, { n: 0, thisEcx: false, calleeClean: false }); // 91670a: call 0x53b3d0
        R.edx = (R.m.u32(((R.esi + 0xb2) | 0) >>> 0)) | 0; // 91670f: mov edx, dword ptr [esi + 0xb2]
        R.m.w32(((R.edx + 0x44) | 0) >>> 0, (R.eax >>> 0)); // 916715: mov dword ptr [edx + 0x44], eax
        R.eax = (R.m.u32(((0x9cf2cc) | 0) >>> 0)) | 0; // 916718: mov eax, dword ptr [0x9cf2cc]
        R.edx = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 91671d: mov edx, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 916723: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 916726: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 916729: add ecx, eax
        R.eax = (((R.edx + R.ecx * 2) | 0)) | 0; // 91672b: lea eax, [edx + ecx*2]
        R.push((R.eax >>> 0)); // 91672e: push eax
        R.call(0x53b3d0, { n: 0, thisEcx: false, calleeClean: false }); // 91672f: call 0x53b3d0
        R.ecx = (R.m.u32(((R.esi + 0xb2) | 0) >>> 0)) | 0; // 916734: mov ecx, dword ptr [esi + 0xb2]
        R.m.w32(((R.ecx + 0x48) | 0) >>> 0, (R.eax >>> 0)); // 91673a: mov dword ptr [ecx + 0x48], eax
        R.eax = (R.m.u32(((0x9cf544) | 0) >>> 0)) | 0; // 91673d: mov eax, dword ptr [0x9cf544]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 916742: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 916745: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 916748: add edx, eax
        R.eax = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 91674a: mov eax, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 91674f: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 916752: push ecx
        R.call(0x53b3d0, { n: 0, thisEcx: false, calleeClean: false }); // 916753: call 0x53b3d0
        R.edx = (R.m.u32(((R.esi + 0xb2) | 0) >>> 0)) | 0; // 916758: mov edx, dword ptr [esi + 0xb2]
        R.m.w32(((R.edx + 0x4c) | 0) >>> 0, (R.eax >>> 0)); // 91675e: mov dword ptr [edx + 0x4c], eax
        R.eax = (R.m.u32(((0x9cf2c8) | 0) >>> 0)) | 0; // 916761: mov eax, dword ptr [0x9cf2c8]
        R.edx = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 916766: mov edx, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 91676c: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 91676f: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 916772: add ecx, eax
        R.eax = (((R.edx + R.ecx * 2) | 0)) | 0; // 916774: lea eax, [edx + ecx*2]
        R.push((R.eax >>> 0)); // 916777: push eax
        R.call(0x53b3d0, { n: 0, thisEcx: false, calleeClean: false }); // 916778: call 0x53b3d0
        R.ecx = (R.m.u32(((R.esi + 0xb2) | 0) >>> 0)) | 0; // 91677d: mov ecx, dword ptr [esi + 0xb2]
        R.m.w32(((R.ecx + 0x50) | 0) >>> 0, (R.eax >>> 0)); // 916783: mov dword ptr [ecx + 0x50], eax
        R.eax = (R.m.u32(((0x9cf334) | 0) >>> 0)) | 0; // 916786: mov eax, dword ptr [0x9cf334]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 91678b: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 91678e: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 916791: add edx, eax
        R.eax = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 916793: mov eax, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 916798: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 91679b: push ecx
        R.call(0x53b3d0, { n: 0, thisEcx: false, calleeClean: false }); // 91679c: call 0x53b3d0
        R.edx = (R.m.u32(((R.esi + 0xb2) | 0) >>> 0)) | 0; // 9167a1: mov edx, dword ptr [esi + 0xb2]
        R.m.w32(((R.edx + 0x54) | 0) >>> 0, (R.eax >>> 0)); // 9167a7: mov dword ptr [edx + 0x54], eax
        R.eax = (R.m.u32(((0x9cf540) | 0) >>> 0)) | 0; // 9167aa: mov eax, dword ptr [0x9cf540]
        R.edx = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 9167af: mov edx, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 9167b5: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 9167b8: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 9167bb: add ecx, eax
        R.eax = (((R.edx + R.ecx * 2) | 0)) | 0; // 9167bd: lea eax, [edx + ecx*2]
        R.push((R.eax >>> 0)); // 9167c0: push eax
        R.call(0x53b3d0, { n: 0, thisEcx: false, calleeClean: false }); // 9167c1: call 0x53b3d0
        R.ecx = (R.m.u32(((R.esi + 0xb2) | 0) >>> 0)) | 0; // 9167c6: mov ecx, dword ptr [esi + 0xb2]
        R.m.w32(((R.ecx + 0x58) | 0) >>> 0, (R.eax >>> 0)); // 9167cc: mov dword ptr [ecx + 0x58], eax
        R.eax = (R.m.u32(((0x9cf230) | 0) >>> 0)) | 0; // 9167cf: mov eax, dword ptr [0x9cf230]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 9167d4: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 9167d7: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 9167da: add edx, eax
        R.eax = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 9167dc: mov eax, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 9167e1: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 9167e4: push ecx
        R.call(0x53b3d0, { n: 0, thisEcx: false, calleeClean: false }); // 9167e5: call 0x53b3d0
        R.edx = (R.m.u32(((R.esi + 0xb2) | 0) >>> 0)) | 0; // 9167ea: mov edx, dword ptr [esi + 0xb2]
        R.m.w32(((R.edx + 0x5c) | 0) >>> 0, (R.eax >>> 0)); // 9167f0: mov dword ptr [edx + 0x5c], eax
        R.eax = (R.m.u32(((0x9cf368) | 0) >>> 0)) | 0; // 9167f3: mov eax, dword ptr [0x9cf368]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 9167f8: lea ecx, [eax + eax*8]
        R.edx = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 9167fb: mov edx, dword ptr [0xae23a8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 916801: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 916804: add ecx, eax
        R.eax = (((R.edx + R.ecx * 2) | 0)) | 0; // 916806: lea eax, [edx + ecx*2]
        R.push((R.eax >>> 0)); // 916809: push eax
        R.call(0x53b3d0, { n: 0, thisEcx: false, calleeClean: false }); // 91680a: call 0x53b3d0
        R.ecx = (R.m.u32(((R.esi + 0xb2) | 0) >>> 0)) | 0; // 91680f: mov ecx, dword ptr [esi + 0xb2]
        R.m.w32(((R.ecx + 0x60) | 0) >>> 0, (R.eax >>> 0)); // 916815: mov dword ptr [ecx + 0x60], eax
        R.eax = (R.m.u32(((0x9cf33c) | 0) >>> 0)) | 0; // 916818: mov eax, dword ptr [0x9cf33c]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 91681d: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 916820: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 916823: add edx, eax
        R.eax = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 916825: mov eax, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 91682a: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 91682d: push ecx
        R.call(0x53b3d0, { n: 0, thisEcx: false, calleeClean: false }); // 91682e: call 0x53b3d0
        R.edx = (R.m.u32(((R.esi + 0xb2) | 0) >>> 0)) | 0; // 916833: mov edx, dword ptr [esi + 0xb2]
        R.m.w32(((R.edx + 0x64) | 0) >>> 0, (R.eax >>> 0)); // 916839: mov dword ptr [edx + 0x64], eax
        R.eax = (R.m.u32(((0x9cf2e0) | 0) >>> 0)) | 0; // 91683c: mov eax, dword ptr [0x9cf2e0]
        R.edx = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 916841: mov edx, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 916847: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 91684a: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 91684d: add ecx, eax
        R.eax = (((R.edx + R.ecx * 2) | 0)) | 0; // 91684f: lea eax, [edx + ecx*2]
        R.push((R.eax >>> 0)); // 916852: push eax
        R.call(0x53b3d0, { n: 0, thisEcx: false, calleeClean: false }); // 916853: call 0x53b3d0
        R.ecx = (R.m.u32(((R.esi + 0xb2) | 0) >>> 0)) | 0; // 916858: mov ecx, dword ptr [esi + 0xb2]
        R.m.w32(((R.ecx + 0x68) | 0) >>> 0, (R.eax >>> 0)); // 91685e: mov dword ptr [ecx + 0x68], eax
        R.eax = (R.m.u32(((0x9cf324) | 0) >>> 0)) | 0; // 916861: mov eax, dword ptr [0x9cf324]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 916866: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 916869: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 91686c: add edx, eax
        R.eax = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 91686e: mov eax, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 916873: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 916876: push ecx
        R.call(0x53b3d0, { n: 0, thisEcx: false, calleeClean: false }); // 916877: call 0x53b3d0
        R.edx = (R.m.u32(((R.esi + 0xb2) | 0) >>> 0)) | 0; // 91687c: mov edx, dword ptr [esi + 0xb2]
        R.m.w32(((R.edx + 0x6c) | 0) >>> 0, (R.eax >>> 0)); // 916882: mov dword ptr [edx + 0x6c], eax
        R.eax = (R.m.u32(((0x9cf418) | 0) >>> 0)) | 0; // 916885: mov eax, dword ptr [0x9cf418]
        R.edx = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 91688a: mov edx, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 916890: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 916893: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 916896: add ecx, eax
        R.eax = (((R.edx + R.ecx * 2) | 0)) | 0; // 916898: lea eax, [edx + ecx*2]
        R.push((R.eax >>> 0)); // 91689b: push eax
        R.call(0x53b3d0, { n: 0, thisEcx: false, calleeClean: false }); // 91689c: call 0x53b3d0
        R.ecx = (R.m.u32(((R.esi + 0xb2) | 0) >>> 0)) | 0; // 9168a1: mov ecx, dword ptr [esi + 0xb2]
        R.m.w32(((R.ecx + 0x70) | 0) >>> 0, (R.eax >>> 0)); // 9168a7: mov dword ptr [ecx + 0x70], eax
        R.eax = (R.m.u32(((0x9cf248) | 0) >>> 0)) | 0; // 9168aa: mov eax, dword ptr [0x9cf248]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 9168af: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 9168b2: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 9168b5: add edx, eax
        R.eax = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 9168b7: mov eax, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 9168bc: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 9168bf: push ecx
        R.call(0x53b3d0, { n: 0, thisEcx: false, calleeClean: false }); // 9168c0: call 0x53b3d0
        R.edx = (R.m.u32(((R.esi + 0xb2) | 0) >>> 0)) | 0; // 9168c5: mov edx, dword ptr [esi + 0xb2]
        R.m.w32(((R.edx + 0x74) | 0) >>> 0, (R.eax >>> 0)); // 9168cb: mov dword ptr [edx + 0x74], eax
        R.eax = (R.m.u32(((0x9cf3f8) | 0) >>> 0)) | 0; // 9168ce: mov eax, dword ptr [0x9cf3f8]
        R.edx = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 9168d3: mov edx, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 9168d9: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 9168dc: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 9168df: add ecx, eax
        R.eax = (((R.edx + R.ecx * 2) | 0)) | 0; // 9168e1: lea eax, [edx + ecx*2]
        R.push((R.eax >>> 0)); // 9168e4: push eax
        R.call(0x53b3d0, { n: 0, thisEcx: false, calleeClean: false }); // 9168e5: call 0x53b3d0
        R.ecx = (R.m.u32(((R.esi + 0xb2) | 0) >>> 0)) | 0; // 9168ea: mov ecx, dword ptr [esi + 0xb2]
        R.m.w32(((R.ecx + 0x78) | 0) >>> 0, (R.eax >>> 0)); // 9168f0: mov dword ptr [ecx + 0x78], eax
        R.eax = (R.m.u32(((0x9cf280) | 0) >>> 0)) | 0; // 9168f3: mov eax, dword ptr [0x9cf280]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 9168f8: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 9168fb: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 9168fe: add edx, eax
        R.eax = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 916900: mov eax, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 916905: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 916908: push ecx
        R.call(0x53b3d0, { n: 16, thisEcx: false, calleeClean: false }); // 916909: call 0x53b3d0
        R.edx = (R.m.u32(((R.esi + 0xb2) | 0) >>> 0)) | 0; // 91690e: mov edx, dword ptr [esi + 0xb2]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 916914: add esp, 0x40
        R.m.w32(((R.edx + 0x7c) | 0) >>> 0, (R.eax >>> 0)); // 916917: mov dword ptr [edx + 0x7c], eax
        R.eax = (R.m.u32(((0x9cf2a8) | 0) >>> 0)) | 0; // 91691a: mov eax, dword ptr [0x9cf2a8]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 91691f: lea ecx, [eax + eax*8]
        R.edx = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 916922: mov edx, dword ptr [0xae23a8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 916928: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 91692b: add ecx, eax
        R.eax = (((R.edx + R.ecx * 2) | 0)) | 0; // 91692d: lea eax, [edx + ecx*2]
        R.push((R.eax >>> 0)); // 916930: push eax
        R.call(0x53b3d0, { n: 0, thisEcx: false, calleeClean: false }); // 916931: call 0x53b3d0
        R.ecx = (R.m.u32(((R.esi + 0xb2) | 0) >>> 0)) | 0; // 916936: mov ecx, dword ptr [esi + 0xb2]
        R.m.w32(((R.ecx + 0x80) | 0) >>> 0, (R.eax >>> 0)); // 91693c: mov dword ptr [ecx + 0x80], eax
        R.eax = (R.m.u32(((0x9cf3d0) | 0) >>> 0)) | 0; // 916942: mov eax, dword ptr [0x9cf3d0]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 916947: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 91694a: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 91694d: add edx, eax
        R.eax = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 91694f: mov eax, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 916954: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 916957: push ecx
        R.call(0x53b3d0, { n: 0, thisEcx: false, calleeClean: false }); // 916958: call 0x53b3d0
        R.edx = (R.m.u32(((R.esi + 0xb2) | 0) >>> 0)) | 0; // 91695d: mov edx, dword ptr [esi + 0xb2]
        R.m.w32(((R.edx + 0x84) | 0) >>> 0, (R.eax >>> 0)); // 916963: mov dword ptr [edx + 0x84], eax
        R.eax = (R.m.u32(((0x9cf4f8) | 0) >>> 0)) | 0; // 916969: mov eax, dword ptr [0x9cf4f8]
        R.edx = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 91696e: mov edx, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 916974: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 916977: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 91697a: add ecx, eax
        R.eax = (((R.edx + R.ecx * 2) | 0)) | 0; // 91697c: lea eax, [edx + ecx*2]
        R.push((R.eax >>> 0)); // 91697f: push eax
        R.call(0x53b3d0, { n: 3, thisEcx: false, calleeClean: false }); // 916980: call 0x53b3d0
        R.ecx = (R.m.u32(((R.esi + 0xb2) | 0) >>> 0)) | 0; // 916985: mov ecx, dword ptr [esi + 0xb2]
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 91698b: add esp, 0xc
        R.edi = (R.pop()) | 0; // 91698e: pop edi
        R.esi = (R.pop()) | 0; // 91698f: pop esi
        R.m.w32(((R.ecx + 0x88) | 0) >>> 0, (R.eax >>> 0)); // 916990: mov dword ptr [ecx + 0x88], eax
        R.ebp = (R.pop()) | 0; // 916996: pop ebp
        R.eax = (0x1) | 0; // 916997: mov eax, 1
        R.ebx = (R.pop()) | 0; // 91699c: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x214, 32)) | 0; // 91699d: add esp, 0x214
        return R.ret(0); // 9169a3: ret 
      case 0x9169a4:
        R.eax = (R.m.u32(((0xae2350) | 0) >>> 0)) | 0; // 9169a4: mov eax, dword ptr [0xae2350]
        R.edi = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 9169a9: mov edi, dword ptr [0xae23a8]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 9169af: test eax, eax
        if (R.cLE) { pc = 0x916a74; continue; } // 9169b1: jle 0x916a74
        pc = 0x9169b7; continue;
      case 0x9169b7:
        R.ebx = (0x64) | 0; // 9169b7: mov ebx, 0x64
        pc = 0x9169bc; continue;
      case 0x9169bc:
        R.eax = (R.m.u32(((R.edi + 0x71) | 0) >>> 0)) | 0; // 9169bc: mov eax, dword ptr [edi + 0x71]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 9169bf: test eax, eax
        if (R.zf) { pc = 0x9169d2; continue; } // 9169c1: je 0x9169d2
        pc = 0x9169c3; continue;
      case 0x9169c3:
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 9169c3: mov edx, dword ptr [eax]
        R.eax = (R.m.u32(((0x9cfa14) | 0) >>> 0)) | 0; // 9169c5: mov eax, dword ptr [0x9cfa14]
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 9169ca: cmp edx, eax
        if (!R.zf) { pc = 0x916a5d; continue; } // 9169cc: jne 0x916a5d
        pc = 0x9169d2; continue;
      case 0x9169d2:
        R.push((R.edi >>> 0)); // 9169d2: push edi
        R.call(0x53b3d0, { n: 1, thisEcx: false, calleeClean: false }); // 9169d3: call 0x53b3d0
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 9169d8: mov ecx, dword ptr [edi]
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 9169da: mov edx, dword ptr [esp + 0x1c]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 9169de: add esp, 4
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 9169e1: cmp ecx, edx
        if (R.zf) { pc = 0x916a5d; continue; } // 9169e3: je 0x916a5d
        pc = 0x9169e5; continue;
      case 0x9169e5:
        R.sub((R.ecx >>> 0), R.m.u32(((R.esp + 0x1c) | 0) >>> 0), 32); // 9169e5: cmp ecx, dword ptr [esp + 0x1c]
        if (R.zf) { pc = 0x916a5d; continue; } // 9169e9: je 0x916a5d
        pc = 0x9169eb; continue;
      case 0x9169eb:
        R.sub((R.eax >>> 0), R.m.u32(((R.esp + 0x20) | 0) >>> 0), 32); // 9169eb: cmp eax, dword ptr [esp + 0x20]
        if (R.zf) { pc = 0x916a5d; continue; } // 9169ef: je 0x916a5d
        pc = 0x9169f1; continue;
      case 0x9169f1:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x75) | 0) >>> 0)) & 0xff) << 0)) | 0; // 9169f1: mov cl, byte ptr [edi + 0x75]
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 9169f4: mov edx, dword ptr [esp + 0x14]
        R.sub(((R.ecx >>> 0) & 0xff), 0x6, 8); // 9169f8: cmp cl, 6
        if (!R.zf) { pc = 0x916a13; continue; } // 9169fb: jne 0x916a13
        pc = 0x9169fd; continue;
      case 0x9169fd:
        R.sub((R.edx >>> 0), 0x19, 32); // 9169fd: cmp edx, 0x19
        if (!R.cL) { pc = 0x916a13; continue; } // 916a00: jge 0x916a13
        pc = 0x916a02; continue;
      case 0x916a02:
        R.ecx = (R.m.u32(((R.esi + 0xb2) | 0) >>> 0)) | 0; // 916a02: mov ecx, dword ptr [esi + 0xb2]
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 916a08: inc edx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edx >>> 0)); // 916a09: mov dword ptr [esp + 0x14], edx
        R.m.w32(((R.ecx + R.edx * 4 + -0x4) | 0) >>> 0, (R.eax >>> 0)); // 916a0d: mov dword ptr [ecx + edx*4 - 4], eax
        pc = 0x916a35; continue; // 916a11: jmp 0x916a35
      case 0x916a13:
        R.sub(((R.ecx >>> 0) & 0xff), 0x7, 8); // 916a13: cmp cl, 7
        if (!R.zf) { pc = 0x916a35; continue; } // 916a16: jne 0x916a35
        pc = 0x916a18; continue;
      case 0x916a18:
        R.sub((R.ebx >>> 0), 0x8c, 32); // 916a18: cmp ebx, 0x8c
        if (!R.cL) { pc = 0x916a35; continue; } // 916a1e: jge 0x916a35
        pc = 0x916a20; continue;
      case 0x916a20:
        R.ecx = (R.m.u32(((R.esi + 0xb2) | 0) >>> 0)) | 0; // 916a20: mov ecx, dword ptr [esi + 0xb2]
        R.m.w32(((R.ebx + R.ecx) | 0) >>> 0, (R.eax >>> 0)); // 916a26: mov dword ptr [ebx + ecx], eax
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 916a29: mov ecx, dword ptr [esp + 0x10]
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 916a2d: inc ecx
        R.ebx = (R.add((R.ebx >>> 0), 0x4, 32)) | 0; // 916a2e: add ebx, 4
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 916a31: mov dword ptr [esp + 0x10], ecx
        pc = 0x916a35; continue;
      case 0x916a35:
        R.eax = (((R.m.u8(((R.esi + 0xbb) | 0) >>> 0)) << 24 >> 24)) | 0; // 916a35: movsx eax, byte ptr [esi + 0xbb]
        R.ecx = (0x19) | 0; // 916a3c: mov ecx, 0x19
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 916a41: sub ecx, eax
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 916a43: cmp edx, ecx
        if (!R.zf) { pc = 0x916a5d; continue; } // 916a45: jne 0x916a5d
        pc = 0x916a47; continue;
      case 0x916a47:
        R.eax = (((R.m.u8(((R.esi + 0xbc) | 0) >>> 0)) << 24 >> 24)) | 0; // 916a47: movsx eax, byte ptr [esi + 0xbc]
        R.ecx = (0xa) | 0; // 916a4e: mov ecx, 0xa
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 916a53: sub ecx, eax
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 916a55: mov eax, dword ptr [esp + 0x10]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 916a59: cmp eax, ecx
        if (R.zf) { pc = 0x916a78; continue; } // 916a5b: je 0x916a78
        pc = 0x916a5d; continue;
      case 0x916a5d:
        R.eax = (R.m.u32(((0xae2350) | 0) >>> 0)) | 0; // 916a5d: mov eax, dword ptr [0xae2350]
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 916a62: inc ebp
        R.edx = (((((R.ebp >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 916a63: movsx edx, bp
        R.edi = (R.add((R.edi >>> 0), 0x122, 32)) | 0; // 916a66: add edi, 0x122
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 916a6c: cmp edx, eax
        if (R.cL) { pc = 0x9169bc; continue; } // 916a6e: jl 0x9169bc
        pc = 0x916a74; continue;
      case 0x916a74:
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 916a74: mov edx, dword ptr [esp + 0x14]
        pc = 0x916a78; continue;
      case 0x916a78:
        R.eax = (((R.m.u8(((R.esi + 0xbb) | 0) >>> 0)) << 24 >> 24)) | 0; // 916a78: movsx eax, byte ptr [esi + 0xbb]
        R.ecx = (0x19) | 0; // 916a7f: mov ecx, 0x19
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 916a84: sub ecx, eax
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 916a86: cmp edx, ecx
        if (!R.zf) { pc = 0x91646c; continue; } // 916a88: jne 0x91646c
        pc = 0x916a8e; continue;
      case 0x916a8e:
        R.eax = (((R.m.u8(((R.esi + 0xbc) | 0) >>> 0)) << 24 >> 24)) | 0; // 916a8e: movsx eax, byte ptr [esi + 0xbc]
        R.ecx = (0xa) | 0; // 916a95: mov ecx, 0xa
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 916a9a: sub ecx, eax
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 916a9c: mov eax, dword ptr [esp + 0x10]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 916aa0: cmp eax, ecx
        if (!R.zf) { pc = 0x91646c; continue; } // 916aa2: jne 0x91646c
        pc = 0x916aa8; continue;
      case 0x916aa8:
        R.push(0x4b0810); // 916aa8: push 0x4b0810
        R.push(0x4); // 916aad: push 4
        R.push((R.edx >>> 0)); // 916aaf: push edx
        R.edx = (R.m.u32(((R.esi + 0xb2) | 0) >>> 0)) | 0; // 916ab0: mov edx, dword ptr [esi + 0xb2]
        R.push((R.edx >>> 0)); // 916ab6: push edx
        R.call(0x945333, { n: 0, thisEcx: false, calleeClean: false }); // 916ab7: call 0x945333
        R.ecx = (R.m.u32(((R.esi + 0xb2) | 0) >>> 0)) | 0; // 916abc: mov ecx, dword ptr [esi + 0xb2]
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 916ac2: mov eax, dword ptr [esp + 0x20]
        R.push(0x4b0810); // 916ac6: push 0x4b0810
        R.push(0x4); // 916acb: push 4
        R.ecx = (R.add((R.ecx >>> 0), 0x64, 32)) | 0; // 916acd: add ecx, 0x64
        R.push((R.eax >>> 0)); // 916ad0: push eax
        R.push((R.ecx >>> 0)); // 916ad1: push ecx
        R.call(0x945333, { n: 8, thisEcx: false, calleeClean: false }); // 916ad2: call 0x945333
        R.esp = (R.add((R.esp >>> 0), 0x20, 32)) | 0; // 916ad7: add esp, 0x20
        R.eax = (0x1) | 0; // 916ada: mov eax, 1
        R.edi = (R.pop()) | 0; // 916adf: pop edi
        R.esi = (R.pop()) | 0; // 916ae0: pop esi
        R.ebp = (R.pop()) | 0; // 916ae1: pop ebp
        R.ebx = (R.pop()) | 0; // 916ae2: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x214, 32)) | 0; // 916ae3: add esp, 0x214
        return R.ret(0); // 916ae9: ret 
      default: throw new Error(`f_916250: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
