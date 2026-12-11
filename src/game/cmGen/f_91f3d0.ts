// 0x91f3d0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 549ef0=2tc, 5e8290=9, 6827d0=1tc, 6835c0=0t, 6847c0=2tc, 775070=2tc, 775220=2tc, 90d130=0, 91f1a0=0t, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_91f3d0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x91f3d0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x91f3d0:
        R.push(0xffffffff); // 91f3d0: push -1
        R.push(0x965b46); // 91f3d2: push 0x965b46
        R.eax = (0) | 0; // 91f3d7: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 91f3dd: push eax
        /* fs */ // 91f3de: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x218, 32)) | 0; // 91f3e5: sub esp, 0x218
        R.push((R.ebp >>> 0)); // 91f3eb: push ebp
        R.ebp = (R.m.u32(((R.esp + 0x22c) | 0) >>> 0)) | 0; // 91f3ec: mov ebp, dword ptr [esp + 0x22c]
        R.push((R.esi >>> 0)); // 91f3f3: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 91f3f4: mov esi, ecx
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 91f3f6: mov eax, dword ptr [ebp]
        R.ecx = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 91f3f9: mov ecx, dword ptr [ebp + 4]
        R.push((R.edi >>> 0)); // 91f3fc: push edi
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 91f3fd: mov dword ptr [esp + 0x1c], eax
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.ecx >>> 0)); // 91f401: mov dword ptr [esp + 0x20], ecx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esi + 0xb8) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 91f405: mov dx, word ptr [esi + 0xb8]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0xb6) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 91f40c: mov ax, word ptr [esi + 0xb6]
        R.edx = ((R.edx & 0xffff0000) | (((R.add(((R.edx >>> 0) & 0xffff), R.m.u16(((R.esi + 0x40) | 0) >>> 0), 16)) & 0xffff) << 0)) | 0; // 91f413: add dx, word ptr [esi + 0x40]
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 91f417: lea ecx, [esp + 0x14]
        R.m.w32(((R.esp + 0x22c) | 0) >>> 0, 0x0); // 91f41b: mov dword ptr [esp + 0x22c], 0
        R.push((R.edx >>> 0)); // 91f426: push edx
        R.push((R.eax >>> 0)); // 91f427: push eax
        R.call(0x549ef0, { n: 2, thisEcx: true, calleeClean: true }); // 91f428: call 0x549ef0
        R.edx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 91f42d: mov edx, dword ptr [ebp]
        R.ecx = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 91f430: mov ecx, dword ptr [ebp + 4]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x16) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 91f433: mov ax, word ptr [esp + 0x16]
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.edx >>> 0)); // 91f438: mov dword ptr [esp + 0xc], edx
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 91f43c: mov dword ptr [esp + 0x10], ecx
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0xe) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 91f440: mov cx, word ptr [esp + 0xe]
        R.sub(((R.ecx >>> 0) & 0xffff), ((R.eax >>> 0) & 0xffff), 16); // 91f445: cmp cx, ax
        R.m.w8(((R.esp + 0x22c) | 0) >>> 0, 0x1); // 91f448: mov byte ptr [esp + 0x22c], 1
        if (R.cf) { pc = 0x91f5f7; continue; } // 91f450: jb 0x91f5f7
        pc = 0x91f456; continue;
      case 0x91f456:
        R.edi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 91f456: mov edi, dword ptr [esp + 0x14]
        if (!R.cBE) { pc = 0x91f46c; continue; } // 91f45a: ja 0x91f46c
        pc = 0x91f45c; continue;
      case 0x91f45c:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 91f45c: xor ecx, ecx
        R.sub(((R.edx >>> 0) & 0xffff), ((R.edi >>> 0) & 0xffff), 16); // 91f45e: cmp dx, di
        R.ecx = ((R.ecx & 0xffffff00) | (((R.cL ? 1 : 0) & 0xff) << 0)) | 0; // 91f461: setl cl
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 91f464: test ecx, ecx
        if (!R.zf) { pc = 0x91f5f7; continue; } // 91f466: jne 0x91f5f7
        pc = 0x91f46c; continue;
      case 0x91f46c:
        R.ecx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 91f46c: mov ecx, dword ptr [ebp]
        R.edx = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 91f46f: mov edx, dword ptr [ebp + 4]
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.ecx >>> 0)); // 91f472: mov dword ptr [esp + 0xc], ecx
        R.sub(R.m.u16(((R.esp + 0xe) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16); // 91f476: cmp word ptr [esp + 0xe], ax
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edx >>> 0)); // 91f47b: mov dword ptr [esp + 0x10], edx
        if (!R.zf) { pc = 0x91f486; continue; } // 91f47f: jne 0x91f486
        pc = 0x91f481; continue;
      case 0x91f481:
        R.sub(((R.ecx >>> 0) & 0xffff), ((R.edi >>> 0) & 0xffff), 16); // 91f481: cmp cx, di
        if (R.zf) { pc = 0x91f492; continue; } // 91f484: je 0x91f492
        pc = 0x91f486; continue;
      case 0x91f486:
        R.sub(R.m.u16(((R.ebp + 0x2) | 0) >>> 0), 0x7d1, 16); // 91f486: cmp word ptr [ebp + 2], 0x7d1
        if (!R.zf) { pc = 0x91f609; continue; } // 91f48c: jne 0x91f609
        pc = 0x91f492; continue;
      case 0x91f492:
        R.eax = (R.m.u32(((R.esi + 0x45) | 0) >>> 0)) | 0; // 91f492: mov eax, dword ptr [esi + 0x45]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 91f495: test eax, eax
        if (!R.zf) { pc = 0x91f609; continue; } // 91f497: jne 0x91f609
        pc = 0x91f49d; continue;
      case 0x91f49d:
        R.eax = (R.m.u32(((R.esp + 0x238) | 0) >>> 0)) | 0; // 91f49d: mov eax, dword ptr [esp + 0x238]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 91f4a4: test eax, eax
        if (R.zf) { pc = 0x91f609; continue; } // 91f4a6: je 0x91f609
        pc = 0x91f4ac; continue;
      case 0x91f4ac:
        R.ecx = (R.m.u32(((0x9cfa18) | 0) >>> 0)) | 0; // 91f4ac: mov ecx, dword ptr [0x9cfa18]
        R.push(0x0); // 91f4b2: push 0
        R.eax = ((R.ecx >>> 0)) | 0; // 91f4b4: mov eax, ecx
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 91f4b6: shl eax, 5
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 91f4b9: add eax, ecx
        R.ecx = (R.m.u32(((0xae23a4) | 0) >>> 0)) | 0; // 91f4bb: mov ecx, dword ptr [0xae23a4]
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 91f4c1: lea eax, [eax + eax*2]
        R.edx = (((R.ecx + R.eax * 2) | 0)) | 0; // 91f4c4: lea edx, [ecx + eax*2]
        R.ecx = (R.m.u32(((0xb74318) | 0) >>> 0)) | 0; // 91f4c7: mov ecx, dword ptr [0xb74318]
        R.push((R.edx >>> 0)); // 91f4cd: push edx
        R.call(0x775070, { n: 2, thisEcx: true, calleeClean: true }); // 91f4ce: call 0x775070
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 91f4d3: xor edi, edi
        R.sub(R.m.u16(((R.esi + 0x3e) | 0) >>> 0), ((R.edi >>> 0) & 0xffff), 16); // 91f4d5: cmp word ptr [esi + 0x3e], di
        if (R.cLE) { pc = 0x91f510; continue; } // 91f4d9: jle 0x91f510
        pc = 0x91f4db; continue;
      case 0x91f4db:
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 91f4db: mov eax, dword ptr [esi + 4]
        R.push((R.eax >>> 0)); // 91f4de: push eax
        R.eax = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 91f4df: movsx eax, di
        R.ecx = (((R.eax * 8) | 0)) | 0; // 91f4e2: lea ecx, [eax*8]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 91f4e9: sub ecx, eax
        R.edx = (((R.eax + R.ecx * 4) | 0)) | 0; // 91f4eb: lea edx, [eax + ecx*4]
        R.ecx = (R.m.u32(((R.esi + 0xb1) | 0) >>> 0)) | 0; // 91f4ee: mov ecx, dword ptr [esi + 0xb1]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 91f4f4: lea eax, [eax + edx*2]
        R.edx = (R.m.u32(((R.eax + R.ecx) | 0) >>> 0)) | 0; // 91f4f7: mov edx, dword ptr [eax + ecx]
        R.ecx = (R.m.u32(((0xb74318) | 0) >>> 0)) | 0; // 91f4fa: mov ecx, dword ptr [0xb74318]
        R.eax = (R.m.u32(((R.edx + 0x53) | 0) >>> 0)) | 0; // 91f500: mov eax, dword ptr [edx + 0x53]
        R.push((R.eax >>> 0)); // 91f503: push eax
        R.call(0x775220, { n: 2, thisEcx: true, calleeClean: true }); // 91f504: call 0x775220
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 91f509: inc edi
        R.sub(((R.edi >>> 0) & 0xffff), R.m.u16(((R.esi + 0x3e) | 0) >>> 0), 16); // 91f50a: cmp di, word ptr [esi + 0x3e]
        if (R.cL) { pc = 0x91f4db; continue; } // 91f50e: jl 0x91f4db
        pc = 0x91f510; continue;
      case 0x91f510:
        R.eax = (R.m.u32(((R.esi + 0xf3) | 0) >>> 0)) | 0; // 91f510: mov eax, dword ptr [esi + 0xf3]
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 91f516: xor edi, edi
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 91f518: test eax, eax
        if (R.cLE) { pc = 0x91f54c; continue; } // 91f51a: jle 0x91f54c
        pc = 0x91f51c; continue;
      case 0x91f51c:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 91f51c: xor eax, eax
        pc = 0x91f51e; continue;
      case 0x91f51e:
        R.ecx = (R.m.u32(((R.esi + 0xef) | 0) >>> 0)) | 0; // 91f51e: mov ecx, dword ptr [esi + 0xef]
        R.eax = (R.m.u32(((R.ecx + R.eax * 4) | 0) >>> 0)) | 0; // 91f524: mov eax, dword ptr [ecx + eax*4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 91f527: test eax, eax
        if (R.zf) { pc = 0x91f53e; continue; } // 91f529: je 0x91f53e
        pc = 0x91f52b; continue;
      case 0x91f52b:
        R.edx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 91f52b: mov edx, dword ptr [esi + 4]
        R.eax = (R.m.u32(((R.eax + 0x53) | 0) >>> 0)) | 0; // 91f52e: mov eax, dword ptr [eax + 0x53]
        R.ecx = (R.m.u32(((0xb74318) | 0) >>> 0)) | 0; // 91f531: mov ecx, dword ptr [0xb74318]
        R.push((R.edx >>> 0)); // 91f537: push edx
        R.push((R.eax >>> 0)); // 91f538: push eax
        R.call(0x775220, { n: 2, thisEcx: true, calleeClean: true }); // 91f539: call 0x775220
        pc = 0x91f53e; continue;
      case 0x91f53e:
        R.ecx = (R.m.u32(((R.esi + 0xf3) | 0) >>> 0)) | 0; // 91f53e: mov ecx, dword ptr [esi + 0xf3]
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 91f544: inc edi
        R.eax = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 91f545: movsx eax, di
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 91f548: cmp eax, ecx
        if (R.cL) { pc = 0x91f51e; continue; } // 91f54a: jl 0x91f51e
        pc = 0x91f54c; continue;
      case 0x91f54c:
        R.ecx = ((R.esi >>> 0)) | 0; // 91f54c: mov ecx, esi
        R.call(0x6835c0, { n: 0, thisEcx: true, calleeClean: false }); // 91f54e: call 0x6835c0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 91f553: test eax, eax
        if (!R.zf) { pc = 0x91f587; continue; } // 91f555: jne 0x91f587
        pc = 0x91f557; continue;
      case 0x91f557:
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 91f557: lea ecx, [esp + 0x24]
        R.edx = (((R.esp + 0x124) | 0)) | 0; // 91f55b: lea edx, [esp + 0x124]
        R.push((R.ecx >>> 0)); // 91f562: push ecx
        R.push((R.edx >>> 0)); // 91f563: push edx
        R.push((R.eax >>> 0)); // 91f564: push eax
        R.push((R.eax >>> 0)); // 91f565: push eax
        R.push(0xad4afc); // 91f566: push 0xad4afc
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 91f56b: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 91f570: add esp, 0x14
        R.eax = (((R.esp + 0x24) | 0)) | 0; // 91f573: lea eax, [esp + 0x24]
        R.ecx = (((R.esp + 0x124) | 0)) | 0; // 91f577: lea ecx, [esp + 0x124]
        R.push(0x3a4); // 91f57e: push 0x3a4
        R.push((R.eax >>> 0)); // 91f583: push eax
        R.push((R.ecx >>> 0)); // 91f584: push ecx
        pc = 0x91f5c4; continue; // 91f585: jmp 0x91f5c4
      case 0x91f587:
        R.push(0x0); // 91f587: push 0
        R.ecx = ((R.esi >>> 0)) | 0; // 91f589: mov ecx, esi
        R.call(0x6827d0, { n: 1, thisEcx: true, calleeClean: true }); // 91f58b: call 0x6827d0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 91f590: test eax, eax
        if (!R.zf) { pc = 0x91f5fb; continue; } // 91f592: jne 0x91f5fb
        pc = 0x91f594; continue;
      case 0x91f594:
        R.edx = (((R.esp + 0x124) | 0)) | 0; // 91f594: lea edx, [esp + 0x124]
        R.eax = (((R.esp + 0x24) | 0)) | 0; // 91f59b: lea eax, [esp + 0x24]
        R.push((R.edx >>> 0)); // 91f59f: push edx
        R.push((R.eax >>> 0)); // 91f5a0: push eax
        R.push(0x0); // 91f5a1: push 0
        R.push(0x0); // 91f5a3: push 0
        R.push(0xad4afc); // 91f5a5: push 0xad4afc
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 91f5aa: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 91f5af: add esp, 0x14
        R.ecx = (((R.esp + 0x124) | 0)) | 0; // 91f5b2: lea ecx, [esp + 0x124]
        R.edx = (((R.esp + 0x24) | 0)) | 0; // 91f5b9: lea edx, [esp + 0x24]
        R.push(0x3ab); // 91f5bd: push 0x3ab
        R.push((R.ecx >>> 0)); // 91f5c2: push ecx
        R.push((R.edx >>> 0)); // 91f5c3: push edx
        pc = 0x91f5c4; continue;
      case 0x91f5c4:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 91f5c4: call 0x90d130
        R.push((R.eax >>> 0)); // 91f5c9: push eax
        R.push(0x9870e8); // 91f5ca: push 0x9870e8
        R.push(0xae24d0); // 91f5cf: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 91f5d4: call 0x944c9f
        R.push(0x0); // 91f5d9: push 0
        R.push(0xae24d0); // 91f5db: push 0xae24d0
        R.push(0x9870e0); // 91f5e0: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 91f5e5: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 91f5ea: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 91f5ed: mov dword ptr [0xb67a34], 0
        pc = 0x91f5f7; continue;
      case 0x91f5f7:
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 91f5f7: xor al, al
        pc = 0x91f619; continue; // 91f5f9: jmp 0x91f619
      case 0x91f5fb:
        R.ecx = ((R.esi >>> 0)) | 0; // 91f5fb: mov ecx, esi
        R.call(0x91f1a0, { n: 0, thisEcx: true, calleeClean: false }); // 91f5fd: call 0x91f1a0
        R.m.w32(((R.esi + 0x45) | 0) >>> 0, 0x1); // 91f602: mov dword ptr [esi + 0x45], 1
        pc = 0x91f609; continue;
      case 0x91f609:
        R.eax = (R.m.u32(((R.esp + 0x238) | 0) >>> 0)) | 0; // 91f609: mov eax, dword ptr [esp + 0x238]
        R.ecx = ((R.esi >>> 0)) | 0; // 91f610: mov ecx, esi
        R.push((R.eax >>> 0)); // 91f612: push eax
        R.push((R.ebp >>> 0)); // 91f613: push ebp
        R.call(0x6847c0, { n: 2, thisEcx: true, calleeClean: true }); // 91f614: call 0x6847c0
        pc = 0x91f619; continue;
      case 0x91f619:
        R.ecx = (R.m.u32(((R.esp + 0x224) | 0) >>> 0)) | 0; // 91f619: mov ecx, dword ptr [esp + 0x224]
        R.edi = (R.pop()) | 0; // 91f620: pop edi
        R.esi = (R.pop()) | 0; // 91f621: pop esi
        R.ebp = (R.pop()) | 0; // 91f622: pop ebp
        /* fs */ // 91f623: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x224, 32)) | 0; // 91f62a: add esp, 0x224
        return R.ret(2); // 91f630: ret 8
      default: throw new Error(`f_91f3d0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
