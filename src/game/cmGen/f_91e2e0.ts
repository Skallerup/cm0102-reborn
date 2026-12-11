// 0x91e2e0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 521e60=0, 521eb0=16, 5e8290=9, 68a160=0, 68a1c0=7, 90d130=0, 944c9f=0, 944cff=5t, 944e46=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_91e2e0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x91e2e0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x91e2e0:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 91e2e0: mov al, byte ptr [esp + 4]
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 91e2e4: sub esp, 0x200
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 91e2ea: cmp al, 1
        R.push((R.ebx >>> 0)); // 91e2ec: push ebx
        R.push((R.esi >>> 0)); // 91e2ed: push esi
        R.push((R.edi >>> 0)); // 91e2ee: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 91e2ef: mov edi, ecx
        if (!R.cL) { pc = 0x91e626; continue; } // 91e2f1: jge 0x91e626
        pc = 0x91e2f7; continue;
      case 0x91e2f7:
        R.ecx = (R.m.u32(((R.esp + 0x21c) | 0) >>> 0)) | 0; // 91e2f7: mov ecx, dword ptr [esp + 0x21c]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 91e2fe: xor ebx, ebx
        R.sub((R.ecx >>> 0), (R.ebx >>> 0), 32); // 91e300: cmp ecx, ebx
        if (R.zf) { pc = 0x91e30a; continue; } // 91e302: je 0x91e30a
        pc = 0x91e304; continue;
      case 0x91e304:
        R.m.w32(((R.ecx) | 0) >>> 0, 0x1); // 91e304: mov dword ptr [ecx], 1
        pc = 0x91e30a; continue;
      case 0x91e30a:
        R.ecx = (R.m.u32(((R.esp + 0x214) | 0) >>> 0)) | 0; // 91e30a: mov ecx, dword ptr [esp + 0x214]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 91e311: xor edx, edx
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 91e313: cmp al, 0xff
        R.eax = (R.m.u32(((R.esp + 0x218) | 0) >>> 0)) | 0; // 91e315: mov eax, dword ptr [esp + 0x218]
        R.edx = ((R.edx & 0xffffff00) | (((!R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 91e31c: setne dl
        R.edx = (R.add((R.edx >>> 0), 0x3e8, 32)) | 0; // 91e31f: add edx, 0x3e8
        R.m.w16(((R.ecx) | 0) >>> 0, 0x5); // 91e325: mov word ptr [ecx], 5
        R.push(0x145); // 91e32a: push 0x145
        R.m.w16(((R.eax) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 91e32f: mov word ptr [eax], dx
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 91e332: call 0x944e46
        R.esi = ((R.eax >>> 0)) | 0; // 91e337: mov esi, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 91e339: add esp, 4
        R.sub((R.esi >>> 0), (R.ebx >>> 0), 32); // 91e33c: cmp esi, ebx
        if (!R.zf) { pc = 0x91e373; continue; } // 91e33e: jne 0x91e373
        pc = 0x91e340; continue;
      case 0x91e340:
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 91e340: lea ecx, [esp + 0xc]
        R.edx = (((R.esp + 0x10c) | 0)) | 0; // 91e344: lea edx, [esp + 0x10c]
        R.push((R.ecx >>> 0)); // 91e34b: push ecx
        R.push((R.edx >>> 0)); // 91e34c: push edx
        R.push((R.ebx >>> 0)); // 91e34d: push ebx
        R.push((R.ebx >>> 0)); // 91e34e: push ebx
        R.push(0xad4afc); // 91e34f: push 0xad4afc
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 91e354: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 91e359: add esp, 0x14
        R.eax = (((R.esp + 0xc) | 0)) | 0; // 91e35c: lea eax, [esp + 0xc]
        R.ecx = (((R.esp + 0x10c) | 0)) | 0; // 91e360: lea ecx, [esp + 0x10c]
        R.push(0xc1); // 91e367: push 0xc1
        R.push((R.eax >>> 0)); // 91e36c: push eax
        R.push((R.ecx >>> 0)); // 91e36d: push ecx
        pc = 0x91e782; continue; // 91e36e: jmp 0x91e782
      case 0x91e373:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 91e373: mov dx, word ptr [edi + 0x40]
        R.push(0x1); // 91e377: push 1
        R.push((R.edx >>> 0)); // 91e379: push edx
        R.push(0x1); // 91e37a: push 1
        R.push(0x5); // 91e37c: push 5
        R.push(0x1); // 91e37e: push 1
        R.push(0x3); // 91e380: push 3
        R.push(0x7); // 91e382: push 7
        R.push((R.ebx >>> 0)); // 91e384: push ebx
        R.push((R.esi >>> 0)); // 91e385: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 91e386: call 0x68a160
        R.push((R.ebx >>> 0)); // 91e38b: push ebx
        R.push(0xffffffff); // 91e38c: push -1
        R.push(0xffffffff); // 91e38e: push -1
        R.push(0xffffffff); // 91e390: push -1
        R.push(0x2); // 91e392: push 2
        R.push((R.ebx >>> 0)); // 91e394: push ebx
        R.push((R.esi >>> 0)); // 91e395: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 91e396: call 0x68a1c0
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 91e39b: mov ax, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 91e39f: add esp, 0x40
        R.push(0x1); // 91e3a2: push 1
        R.push((R.eax >>> 0)); // 91e3a4: push eax
        R.push(0x2); // 91e3a5: push 2
        R.push((R.ebx >>> 0)); // 91e3a7: push ebx
        R.push(0x1); // 91e3a8: push 1
        R.push(0x3); // 91e3aa: push 3
        R.push(0x9); // 91e3ac: push 9
        R.push(0x1); // 91e3ae: push 1
        R.push((R.esi >>> 0)); // 91e3b0: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 91e3b1: call 0x68a160
        R.push((R.ebx >>> 0)); // 91e3b6: push ebx
        R.push(0xffffffff); // 91e3b7: push -1
        R.push(0xffffffff); // 91e3b9: push -1
        R.push(0xffffffff); // 91e3bb: push -1
        R.push(0x2); // 91e3bd: push 2
        R.push(0x1); // 91e3bf: push 1
        R.push((R.esi >>> 0)); // 91e3c1: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 91e3c2: call 0x68a1c0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 91e3c7: mov cx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 91e3cb: add esp, 0x40
        R.push(0x1); // 91e3ce: push 1
        R.push((R.ecx >>> 0)); // 91e3d0: push ecx
        R.push(0x2); // 91e3d1: push 2
        R.push(0x2); // 91e3d3: push 2
        R.push(0x1); // 91e3d5: push 1
        R.push(0x3); // 91e3d7: push 3
        R.push(0xb); // 91e3d9: push 0xb
        R.push(0x2); // 91e3db: push 2
        R.push((R.esi >>> 0)); // 91e3dd: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 91e3de: call 0x68a160
        R.push((R.ebx >>> 0)); // 91e3e3: push ebx
        R.push(0xffffffff); // 91e3e4: push -1
        R.push(0xffffffff); // 91e3e6: push -1
        R.push(0xffffffff); // 91e3e8: push -1
        R.push(0x2); // 91e3ea: push 2
        R.push(0x2); // 91e3ec: push 2
        R.push((R.esi >>> 0)); // 91e3ee: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 91e3ef: call 0x68a1c0
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 91e3f4: mov dx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 91e3f8: add esp, 0x40
        R.push(0x1); // 91e3fb: push 1
        R.push((R.edx >>> 0)); // 91e3fd: push edx
        R.push(0x1); // 91e3fe: push 1
        R.push(0x5); // 91e400: push 5
        R.push(0x1); // 91e402: push 1
        R.push(0x3); // 91e404: push 3
        R.push(0xe); // 91e406: push 0xe
        R.push(0x3); // 91e408: push 3
        R.push((R.esi >>> 0)); // 91e40a: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 91e40b: call 0x68a160
        R.push((R.ebx >>> 0)); // 91e410: push ebx
        R.push(0xffffffff); // 91e411: push -1
        R.push(0xffffffff); // 91e413: push -1
        R.push(0xffffffff); // 91e415: push -1
        R.push(0x2); // 91e417: push 2
        R.push(0x3); // 91e419: push 3
        R.push((R.esi >>> 0)); // 91e41b: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 91e41c: call 0x68a1c0
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 91e421: add esp, 0x40
        R.push(0x1); // 91e424: push 1
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 91e426: mov ax, word ptr [edi + 0x40]
        R.push((R.eax >>> 0)); // 91e42a: push eax
        R.push(0x2); // 91e42b: push 2
        R.push((R.ebx >>> 0)); // 91e42d: push ebx
        R.push(0x1); // 91e42e: push 1
        R.push(0x3); // 91e430: push 3
        R.push(0x10); // 91e432: push 0x10
        R.push(0x4); // 91e434: push 4
        R.push((R.esi >>> 0)); // 91e436: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 91e437: call 0x68a160
        R.push((R.ebx >>> 0)); // 91e43c: push ebx
        R.push(0xffffffff); // 91e43d: push -1
        R.push(0xffffffff); // 91e43f: push -1
        R.push(0xffffffff); // 91e441: push -1
        R.push(0x2); // 91e443: push 2
        R.push(0x4); // 91e445: push 4
        R.push((R.esi >>> 0)); // 91e447: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 91e448: call 0x68a1c0
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x250) | 0) >>> 0)) & 0xff) << 0)) | 0; // 91e44d: mov al, byte ptr [esp + 0x250]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 91e454: add esp, 0x40
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 91e457: cmp al, 0xff
        if (!R.zf) { pc = 0x91e543; continue; } // 91e459: jne 0x91e543
        pc = 0x91e45f; continue;
      case 0x91e45f:
        R.push(0x80); // 91e45f: push 0x80
        R.push(0x3); // 91e464: push 3
        R.push(0x1); // 91e466: push 1
        R.push(0x5); // 91e468: push 5
        R.push((R.ebx >>> 0)); // 91e46a: push ebx
        R.push((R.ebx >>> 0)); // 91e46b: push ebx
        R.push((R.esi >>> 0)); // 91e46c: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 91e46d: call 0x68a1c0
        R.push(0x80); // 91e472: push 0x80
        R.push(0x3); // 91e477: push 3
        R.push(0x2); // 91e479: push 2
        R.push(0x5); // 91e47b: push 5
        R.push(0x1); // 91e47d: push 1
        R.push((R.ebx >>> 0)); // 91e47f: push ebx
        R.push((R.esi >>> 0)); // 91e480: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 91e481: call 0x68a1c0
        R.push(0x80); // 91e486: push 0x80
        R.push(0x3); // 91e48b: push 3
        R.push(0x1); // 91e48d: push 1
        R.push(0x1); // 91e48f: push 1
        R.push((R.ebx >>> 0)); // 91e491: push ebx
        R.push(0x1); // 91e492: push 1
        R.push((R.esi >>> 0)); // 91e494: push esi
        R.call(0x68a1c0, { n: 21, thisEcx: false, calleeClean: false }); // 91e495: call 0x68a1c0
        R.esp = (R.add((R.esp >>> 0), 0x54, 32)) | 0; // 91e49a: add esp, 0x54
        R.push(0x80); // 91e49d: push 0x80
        R.push(0x3); // 91e4a2: push 3
        R.push((R.ebx >>> 0)); // 91e4a4: push ebx
        R.push(0x1); // 91e4a5: push 1
        R.push(0x1); // 91e4a7: push 1
        R.push(0x1); // 91e4a9: push 1
        R.push((R.esi >>> 0)); // 91e4ab: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 91e4ac: call 0x68a1c0
        R.push(0x80); // 91e4b1: push 0x80
        R.push(0x3); // 91e4b6: push 3
        R.push(0x1); // 91e4b8: push 1
        R.push(0x4); // 91e4ba: push 4
        R.push((R.ebx >>> 0)); // 91e4bc: push ebx
        R.push(0x2); // 91e4bd: push 2
        R.push((R.esi >>> 0)); // 91e4bf: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 91e4c0: call 0x68a1c0
        R.push(0x80); // 91e4c5: push 0x80
        R.push(0x3); // 91e4ca: push 3
        R.push(0x2); // 91e4cc: push 2
        R.push(0x4); // 91e4ce: push 4
        R.push(0x1); // 91e4d0: push 1
        R.push(0x2); // 91e4d2: push 2
        R.push((R.esi >>> 0)); // 91e4d4: push esi
        R.call(0x68a1c0, { n: 21, thisEcx: false, calleeClean: false }); // 91e4d5: call 0x68a1c0
        R.esp = (R.add((R.esp >>> 0), 0x54, 32)) | 0; // 91e4da: add esp, 0x54
        R.push(0x80); // 91e4dd: push 0x80
        R.push(0x3); // 91e4e2: push 3
        R.push(0x1); // 91e4e4: push 1
        R.push(0x6); // 91e4e6: push 6
        R.push((R.ebx >>> 0)); // 91e4e8: push ebx
        R.push(0x3); // 91e4e9: push 3
        R.push((R.esi >>> 0)); // 91e4eb: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 91e4ec: call 0x68a1c0
        R.push(0x80); // 91e4f1: push 0x80
        R.push(0x3); // 91e4f6: push 3
        R.push(0x2); // 91e4f8: push 2
        R.push(0x6); // 91e4fa: push 6
        R.push(0x1); // 91e4fc: push 1
        R.push(0x3); // 91e4fe: push 3
        R.push((R.esi >>> 0)); // 91e500: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 91e501: call 0x68a1c0
        R.push(0x80); // 91e506: push 0x80
        R.push(0x3); // 91e50b: push 3
        R.push(0x1); // 91e50d: push 1
        R.push(0x1); // 91e50f: push 1
        R.push((R.ebx >>> 0)); // 91e511: push ebx
        R.push(0x4); // 91e512: push 4
        R.push((R.esi >>> 0)); // 91e514: push esi
        R.call(0x68a1c0, { n: 21, thisEcx: false, calleeClean: false }); // 91e515: call 0x68a1c0
        R.esp = (R.add((R.esp >>> 0), 0x54, 32)) | 0; // 91e51a: add esp, 0x54
        R.push(0x80); // 91e51d: push 0x80
        R.push(0x3); // 91e522: push 3
        R.push(0x2); // 91e524: push 2
        R.push(0x1); // 91e526: push 1
        R.push(0x1); // 91e528: push 1
        R.push(0x4); // 91e52a: push 4
        R.push((R.esi >>> 0)); // 91e52c: push esi
        R.call(0x68a1c0, { n: 7, thisEcx: false, calleeClean: false }); // 91e52d: call 0x68a1c0
        R.esp = (R.add((R.esp >>> 0), 0x1c, 32)) | 0; // 91e532: add esp, 0x1c
        R.eax = ((R.esi >>> 0)) | 0; // 91e535: mov eax, esi
        R.edi = (R.pop()) | 0; // 91e537: pop edi
        R.esi = (R.pop()) | 0; // 91e538: pop esi
        R.ebx = (R.pop()) | 0; // 91e539: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 91e53a: add esp, 0x200
        return R.ret(4); // 91e540: ret 0x10
      case 0x91e543:
        R.push(0x100); // 91e543: push 0x100
        R.push(0x3); // 91e548: push 3
        R.push(0x1); // 91e54a: push 1
        R.push(0x6); // 91e54c: push 6
        R.push((R.ebx >>> 0)); // 91e54e: push ebx
        R.push((R.ebx >>> 0)); // 91e54f: push ebx
        R.push((R.esi >>> 0)); // 91e550: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 91e551: call 0x68a1c0
        R.push(0x100); // 91e556: push 0x100
        R.push(0x3); // 91e55b: push 3
        R.push(0x2); // 91e55d: push 2
        R.push(0x6); // 91e55f: push 6
        R.push(0x1); // 91e561: push 1
        R.push((R.ebx >>> 0)); // 91e563: push ebx
        R.push((R.esi >>> 0)); // 91e564: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 91e565: call 0x68a1c0
        R.push(0x100); // 91e56a: push 0x100
        R.push(0x3); // 91e56f: push 3
        R.push(0x1); // 91e571: push 1
        R.push(0x2); // 91e573: push 2
        R.push((R.ebx >>> 0)); // 91e575: push ebx
        R.push(0x1); // 91e576: push 1
        R.push((R.esi >>> 0)); // 91e578: push esi
        R.call(0x68a1c0, { n: 21, thisEcx: false, calleeClean: false }); // 91e579: call 0x68a1c0
        R.esp = (R.add((R.esp >>> 0), 0x54, 32)) | 0; // 91e57e: add esp, 0x54
        R.push(0x100); // 91e581: push 0x100
        R.push(0x3); // 91e586: push 3
        R.push(0x2); // 91e588: push 2
        R.push(0x2); // 91e58a: push 2
        R.push(0x1); // 91e58c: push 1
        R.push(0x1); // 91e58e: push 1
        R.push((R.esi >>> 0)); // 91e590: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 91e591: call 0x68a1c0
        R.push(0x100); // 91e596: push 0x100
        R.push(0x3); // 91e59b: push 3
        R.push(0x1); // 91e59d: push 1
        R.push(0x5); // 91e59f: push 5
        R.push((R.ebx >>> 0)); // 91e5a1: push ebx
        R.push(0x2); // 91e5a2: push 2
        R.push((R.esi >>> 0)); // 91e5a4: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 91e5a5: call 0x68a1c0
        R.push(0x100); // 91e5aa: push 0x100
        R.push(0x3); // 91e5af: push 3
        R.push(0x2); // 91e5b1: push 2
        R.push(0x5); // 91e5b3: push 5
        R.push(0x1); // 91e5b5: push 1
        R.push(0x2); // 91e5b7: push 2
        R.push((R.esi >>> 0)); // 91e5b9: push esi
        R.call(0x68a1c0, { n: 21, thisEcx: false, calleeClean: false }); // 91e5ba: call 0x68a1c0
        R.esp = (R.add((R.esp >>> 0), 0x54, 32)) | 0; // 91e5bf: add esp, 0x54
        R.push(0x100); // 91e5c2: push 0x100
        R.push(0x3); // 91e5c7: push 3
        R.push(0x1); // 91e5c9: push 1
        R.push((R.ebx >>> 0)); // 91e5cb: push ebx
        R.push((R.ebx >>> 0)); // 91e5cc: push ebx
        R.push(0x3); // 91e5cd: push 3
        R.push((R.esi >>> 0)); // 91e5cf: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 91e5d0: call 0x68a1c0
        R.push(0x100); // 91e5d5: push 0x100
        R.push(0x3); // 91e5da: push 3
        R.push(0x2); // 91e5dc: push 2
        R.push((R.ebx >>> 0)); // 91e5de: push ebx
        R.push(0x1); // 91e5df: push 1
        R.push(0x3); // 91e5e1: push 3
        R.push((R.esi >>> 0)); // 91e5e3: push esi
        R.call(0x68a1c0, { n: 0, thisEcx: false, calleeClean: false }); // 91e5e4: call 0x68a1c0
        R.push(0x100); // 91e5e9: push 0x100
        R.push(0x3); // 91e5ee: push 3
        R.push(0x1); // 91e5f0: push 1
        R.push(0x2); // 91e5f2: push 2
        R.push((R.ebx >>> 0)); // 91e5f4: push ebx
        R.push(0x4); // 91e5f5: push 4
        R.push((R.esi >>> 0)); // 91e5f7: push esi
        R.call(0x68a1c0, { n: 21, thisEcx: false, calleeClean: false }); // 91e5f8: call 0x68a1c0
        R.esp = (R.add((R.esp >>> 0), 0x54, 32)) | 0; // 91e5fd: add esp, 0x54
        R.push(0x100); // 91e600: push 0x100
        R.push(0x3); // 91e605: push 3
        R.push(0x2); // 91e607: push 2
        R.push(0x2); // 91e609: push 2
        R.push(0x1); // 91e60b: push 1
        R.push(0x4); // 91e60d: push 4
        R.push((R.esi >>> 0)); // 91e60f: push esi
        R.call(0x68a1c0, { n: 7, thisEcx: false, calleeClean: false }); // 91e610: call 0x68a1c0
        R.esp = (R.add((R.esp >>> 0), 0x1c, 32)) | 0; // 91e615: add esp, 0x1c
        R.eax = ((R.esi >>> 0)) | 0; // 91e618: mov eax, esi
        R.edi = (R.pop()) | 0; // 91e61a: pop edi
        R.esi = (R.pop()) | 0; // 91e61b: pop esi
        R.ebx = (R.pop()) | 0; // 91e61c: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 91e61d: add esp, 0x200
        return R.ret(4); // 91e623: ret 0x10
      case 0x91e626:
        if (!R.zf) { pc = 0x91e715; continue; } // 91e626: jne 0x91e715
        pc = 0x91e62c; continue;
      case 0x91e62c:
        R.eax = (R.m.u32(((R.esp + 0x21c) | 0) >>> 0)) | 0; // 91e62c: mov eax, dword ptr [esp + 0x21c]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 91e633: xor ebx, ebx
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 91e635: cmp eax, ebx
        if (R.zf) { pc = 0x91e63b; continue; } // 91e637: je 0x91e63b
        pc = 0x91e639; continue;
      case 0x91e639:
        R.m.w32(((R.eax) | 0) >>> 0, (R.ebx >>> 0)); // 91e639: mov dword ptr [eax], ebx
        pc = 0x91e63b; continue;
      case 0x91e63b:
        R.ecx = (R.m.u32(((R.esp + 0x214) | 0) >>> 0)) | 0; // 91e63b: mov ecx, dword ptr [esp + 0x214]
        R.edx = (R.m.u32(((R.esp + 0x218) | 0) >>> 0)) | 0; // 91e642: mov edx, dword ptr [esp + 0x218]
        R.push(0x68); // 91e649: push 0x68
        R.m.w16(((R.ecx) | 0) >>> 0, 0x1); // 91e64b: mov word ptr [ecx], 1
        R.m.w16(((R.edx) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 91e650: mov word ptr [edx], bx
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 91e653: call 0x944e46
        R.esi = ((R.eax >>> 0)) | 0; // 91e658: mov esi, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 91e65a: add esp, 4
        R.sub((R.esi >>> 0), (R.ebx >>> 0), 32); // 91e65d: cmp esi, ebx
        if (!R.zf) { pc = 0x91e694; continue; } // 91e65f: jne 0x91e694
        pc = 0x91e661; continue;
      case 0x91e661:
        R.eax = (((R.esp + 0x10c) | 0)) | 0; // 91e661: lea eax, [esp + 0x10c]
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 91e668: lea ecx, [esp + 0xc]
        R.push((R.eax >>> 0)); // 91e66c: push eax
        R.push((R.ecx >>> 0)); // 91e66d: push ecx
        R.push((R.ebx >>> 0)); // 91e66e: push ebx
        R.push((R.ebx >>> 0)); // 91e66f: push ebx
        R.push(0xad4afc); // 91e670: push 0xad4afc
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 91e675: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 91e67a: add esp, 0x14
        R.edx = (((R.esp + 0x10c) | 0)) | 0; // 91e67d: lea edx, [esp + 0x10c]
        R.eax = (((R.esp + 0xc) | 0)) | 0; // 91e684: lea eax, [esp + 0xc]
        R.push(0x10b); // 91e688: push 0x10b
        R.push((R.edx >>> 0)); // 91e68d: push edx
        R.push((R.eax >>> 0)); // 91e68e: push eax
        pc = 0x91e782; continue; // 91e68f: jmp 0x91e782
      case 0x91e694:
        R.ecx = (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 91e694: movsx ecx, word ptr [edi + 0x40]
        R.push((R.ecx >>> 0)); // 91e698: push ecx
        R.push(0x3); // 91e699: push 3
        R.push(0x1); // 91e69b: push 1
        R.push(0x3); // 91e69d: push 3
        R.push(0x1c); // 91e69f: push 0x1c
        R.push((R.ebx >>> 0)); // 91e6a1: push ebx
        R.push((R.esi >>> 0)); // 91e6a2: push esi
        R.call(0x521e60, { n: 0, thisEcx: false, calleeClean: false }); // 91e6a3: call 0x521e60
        R.edx = (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 91e6a8: movsx edx, word ptr [edi + 0x40]
        R.push((R.ebx >>> 0)); // 91e6ac: push ebx
        R.edi = (0x2) | 0; // 91e6ad: mov edi, 2
        R.push((R.edx >>> 0)); // 91e6b2: push edx
        R.push((R.edi >>> 0)); // 91e6b3: push edi
        R.push((R.edi >>> 0)); // 91e6b4: push edi
        R.push(0x1); // 91e6b5: push 1
        R.push(0x5); // 91e6b7: push 5
        R.push(0x14); // 91e6b9: push 0x14
        R.push((R.ebx >>> 0)); // 91e6bb: push ebx
        R.push((R.esi >>> 0)); // 91e6bc: push esi
        R.call(0x521eb0, { n: 16, thisEcx: false, calleeClean: false }); // 91e6bd: call 0x521eb0
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 91e6c2: add esp, 0x40
        R.m.w16(((R.esi + 0x18) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 91e6c5: mov word ptr [esi + 0x18], di
        R.m.w16(((R.esi + 0x1c) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 91e6c9: mov word ptr [esi + 0x1c], di
        R.m.w16(((R.esi + 0x7) | 0) >>> 0, 0x96); // 91e6cd: mov word ptr [esi + 7], 0x96
        R.m.w16(((R.esi + 0x9) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 91e6d3: mov word ptr [esi + 9], bx
        R.m.w16(((R.esi + 0xb) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 91e6d7: mov word ptr [esi + 0xb], bx
        R.m.w16(((R.esi + 0xd) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 91e6db: mov word ptr [esi + 0xd], bx
        R.m.w8(((R.esi + 0x17) | 0) >>> 0, 0xa); // 91e6df: mov byte ptr [esi + 0x17], 0xa
        R.m.w16(((R.esi + 0x1a) | 0) >>> 0, 0x1); // 91e6e3: mov word ptr [esi + 0x1a], 1
        R.m.w16(((R.esi + 0xf) | 0) >>> 0, 0x3); // 91e6e9: mov word ptr [esi + 0xf], 3
        R.m.w16(((R.esi + 0x1e) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 91e6ef: mov word ptr [esi + 0x1e], bx
        R.m.w8(((R.esi + 0x20) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 91e6f3: mov byte ptr [esi + 0x20], bl
        R.m.w8(((R.esi + 0x21) | 0) >>> 0, 0x2); // 91e6f6: mov byte ptr [esi + 0x21], 2
        R.m.w8(((R.esi + 0x22) | 0) >>> 0, 0x4); // 91e6fa: mov byte ptr [esi + 0x22], 4
        R.m.w32(((R.esi + 0x5c) | 0) >>> 0, (R.ebx >>> 0)); // 91e6fe: mov dword ptr [esi + 0x5c], ebx
        R.m.w32(((R.esi + 0x60) | 0) >>> 0, (R.ebx >>> 0)); // 91e701: mov dword ptr [esi + 0x60], ebx
        R.m.w32(((R.esi + 0x64) | 0) >>> 0, (R.ebx >>> 0)); // 91e704: mov dword ptr [esi + 0x64], ebx
        R.eax = ((R.esi >>> 0)) | 0; // 91e707: mov eax, esi
        R.edi = (R.pop()) | 0; // 91e709: pop edi
        R.esi = (R.pop()) | 0; // 91e70a: pop esi
        R.ebx = (R.pop()) | 0; // 91e70b: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 91e70c: add esp, 0x200
        return R.ret(4); // 91e712: ret 0x10
      case 0x91e715:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 91e715: cmp al, 2
        if (!R.zf) { pc = 0x91e7b0; continue; } // 91e717: jne 0x91e7b0
        pc = 0x91e71d; continue;
      case 0x91e71d:
        R.eax = (R.m.u32(((R.esp + 0x21c) | 0) >>> 0)) | 0; // 91e71d: mov eax, dword ptr [esp + 0x21c]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 91e724: xor ebx, ebx
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 91e726: cmp eax, ebx
        if (R.zf) { pc = 0x91e72c; continue; } // 91e728: je 0x91e72c
        pc = 0x91e72a; continue;
      case 0x91e72a:
        R.m.w32(((R.eax) | 0) >>> 0, (R.ebx >>> 0)); // 91e72a: mov dword ptr [eax], ebx
        pc = 0x91e72c; continue;
      case 0x91e72c:
        R.eax = (R.m.u32(((R.esp + 0x214) | 0) >>> 0)) | 0; // 91e72c: mov eax, dword ptr [esp + 0x214]
        R.ecx = (R.m.u32(((R.esp + 0x218) | 0) >>> 0)) | 0; // 91e733: mov ecx, dword ptr [esp + 0x218]
        R.push(0x68); // 91e73a: push 0x68
        R.m.w16(((R.eax) | 0) >>> 0, 0x1); // 91e73c: mov word ptr [eax], 1
        R.m.w16(((R.ecx) | 0) >>> 0, 0xa0); // 91e741: mov word ptr [ecx], 0xa0
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 91e746: call 0x944e46
        R.esi = ((R.eax >>> 0)) | 0; // 91e74b: mov esi, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 91e74d: add esp, 4
        R.sub((R.esi >>> 0), (R.ebx >>> 0), 32); // 91e750: cmp esi, ebx
        if (!R.zf) { pc = 0x91e7be; continue; } // 91e752: jne 0x91e7be
        pc = 0x91e754; continue;
      case 0x91e754:
        R.edx = (((R.esp + 0x10c) | 0)) | 0; // 91e754: lea edx, [esp + 0x10c]
        R.eax = (((R.esp + 0xc) | 0)) | 0; // 91e75b: lea eax, [esp + 0xc]
        R.push((R.edx >>> 0)); // 91e75f: push edx
        R.push((R.eax >>> 0)); // 91e760: push eax
        R.push((R.ebx >>> 0)); // 91e761: push ebx
        R.push((R.ebx >>> 0)); // 91e762: push ebx
        R.push(0xad4afc); // 91e763: push 0xad4afc
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 91e768: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 91e76d: add esp, 0x14
        R.ecx = (((R.esp + 0x10c) | 0)) | 0; // 91e770: lea ecx, [esp + 0x10c]
        R.edx = (((R.esp + 0xc) | 0)) | 0; // 91e777: lea edx, [esp + 0xc]
        R.push(0x134); // 91e77b: push 0x134
        R.push((R.ecx >>> 0)); // 91e780: push ecx
        R.push((R.edx >>> 0)); // 91e781: push edx
        pc = 0x91e782; continue;
      case 0x91e782:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 91e782: call 0x90d130
        R.push((R.eax >>> 0)); // 91e787: push eax
        R.push(0x9870e8); // 91e788: push 0x9870e8
        R.push(0xae24d0); // 91e78d: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 91e792: call 0x944c9f
        R.push((R.ebx >>> 0)); // 91e797: push ebx
        R.push(0xae24d0); // 91e798: push 0xae24d0
        R.push(0x9870e0); // 91e79d: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 91e7a2: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 91e7a7: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 91e7aa: mov dword ptr [0xb67a34], ebx
        pc = 0x91e7b0; continue;
      case 0x91e7b0:
        R.edi = (R.pop()) | 0; // 91e7b0: pop edi
        R.esi = (R.pop()) | 0; // 91e7b1: pop esi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 91e7b2: xor eax, eax
        R.ebx = (R.pop()) | 0; // 91e7b4: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 91e7b5: add esp, 0x200
        return R.ret(4); // 91e7bb: ret 0x10
      case 0x91e7be:
        R.eax = (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 91e7be: movsx eax, word ptr [edi + 0x40]
        R.push((R.eax >>> 0)); // 91e7c2: push eax
        R.push(0x3); // 91e7c3: push 3
        R.push(0x1); // 91e7c5: push 1
        R.push(0xa); // 91e7c7: push 0xa
        R.push(0x17); // 91e7c9: push 0x17
        R.push((R.ebx >>> 0)); // 91e7cb: push ebx
        R.push((R.esi >>> 0)); // 91e7cc: push esi
        R.call(0x521e60, { n: 0, thisEcx: false, calleeClean: false }); // 91e7cd: call 0x521e60
        R.ecx = (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 91e7d2: movsx ecx, word ptr [edi + 0x40]
        R.push((R.ebx >>> 0)); // 91e7d6: push ebx
        R.push((R.ecx >>> 0)); // 91e7d7: push ecx
        R.push(0x1); // 91e7d8: push 1
        R.push(0x5); // 91e7da: push 5
        R.push(0x1); // 91e7dc: push 1
        R.edi = (0x2) | 0; // 91e7de: mov edi, 2
        R.push(0xb); // 91e7e3: push 0xb
        R.push((R.edi >>> 0)); // 91e7e5: push edi
        R.push((R.ebx >>> 0)); // 91e7e6: push ebx
        R.push((R.esi >>> 0)); // 91e7e7: push esi
        R.call(0x521eb0, { n: 16, thisEcx: false, calleeClean: false }); // 91e7e8: call 0x521eb0
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 91e7ed: add esp, 0x40
        R.m.w16(((R.esi + 0x18) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 91e7f0: mov word ptr [esi + 0x18], di
        R.m.w16(((R.esi + 0x1c) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 91e7f4: mov word ptr [esi + 0x1c], di
        R.m.w16(((R.esi + 0x7) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 91e7f8: mov word ptr [esi + 7], bx
        R.m.w16(((R.esi + 0x9) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 91e7fc: mov word ptr [esi + 9], bx
        R.m.w16(((R.esi + 0xb) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 91e800: mov word ptr [esi + 0xb], bx
        R.m.w16(((R.esi + 0xd) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 91e804: mov word ptr [esi + 0xd], bx
        R.m.w8(((R.esi + 0x17) | 0) >>> 0, 0xa); // 91e808: mov byte ptr [esi + 0x17], 0xa
        R.m.w16(((R.esi + 0x1a) | 0) >>> 0, 0x1); // 91e80c: mov word ptr [esi + 0x1a], 1
        R.m.w16(((R.esi + 0xf) | 0) >>> 0, 0x3); // 91e812: mov word ptr [esi + 0xf], 3
        R.m.w16(((R.esi + 0x1e) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 91e818: mov word ptr [esi + 0x1e], bx
        R.m.w8(((R.esi + 0x20) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 91e81c: mov byte ptr [esi + 0x20], bl
        R.m.w8(((R.esi + 0x21) | 0) >>> 0, 0x2); // 91e81f: mov byte ptr [esi + 0x21], 2
        R.m.w8(((R.esi + 0x22) | 0) >>> 0, 0x7); // 91e823: mov byte ptr [esi + 0x22], 7
        R.m.w32(((R.esi + 0x5c) | 0) >>> 0, (R.ebx >>> 0)); // 91e827: mov dword ptr [esi + 0x5c], ebx
        R.m.w32(((R.esi + 0x60) | 0) >>> 0, (R.ebx >>> 0)); // 91e82a: mov dword ptr [esi + 0x60], ebx
        R.m.w32(((R.esi + 0x64) | 0) >>> 0, (R.ebx >>> 0)); // 91e82d: mov dword ptr [esi + 0x64], ebx
        R.eax = ((R.esi >>> 0)) | 0; // 91e830: mov eax, esi
        R.edi = (R.pop()) | 0; // 91e832: pop edi
        R.esi = (R.pop()) | 0; // 91e833: pop esi
        R.ebx = (R.pop()) | 0; // 91e834: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 91e835: add esp, 0x200
        return R.ret(4); // 91e83b: ret 0x10
      default: throw new Error(`f_91e2e0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
