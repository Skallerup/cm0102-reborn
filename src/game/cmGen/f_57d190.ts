// 0x57d190 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 521e60=0, 521eb0=0, 5e8290=9, 68a160=0, 68a1c0=16, 90d130=0, 944c9f=0, 944cff=5t, 944e46=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_57d190(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x57d190;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x57d190:
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 57d190: sub esp, 0x200
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x204) | 0) >>> 0)) & 0xff) << 0)) | 0; // 57d196: mov al, byte ptr [esp + 0x204]
        R.push((R.ebx >>> 0)); // 57d19d: push ebx
        R.push((R.esi >>> 0)); // 57d19e: push esi
        R.push((R.edi >>> 0)); // 57d19f: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 57d1a0: mov edi, ecx
        R.sub(((R.eax >>> 0) & 0xff), R.m.u8(((R.edi + 0xff) | 0) >>> 0), 8); // 57d1a2: cmp al, byte ptr [edi + 0xff]
        if (!R.cLE) { pc = 0x57d3dd; continue; } // 57d1a8: jg 0x57d3dd
        pc = 0x57d1ae; continue;
      case 0x57d1ae:
        R.ecx = (R.m.u32(((R.esp + 0x21c) | 0) >>> 0)) | 0; // 57d1ae: mov ecx, dword ptr [esp + 0x21c]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 57d1b5: xor ebx, ebx
        R.sub((R.ecx >>> 0), (R.ebx >>> 0), 32); // 57d1b7: cmp ecx, ebx
        if (R.zf) { pc = 0x57d1c1; continue; } // 57d1b9: je 0x57d1c1
        pc = 0x57d1bb; continue;
      case 0x57d1bb:
        R.m.w32(((R.ecx) | 0) >>> 0, 0x1); // 57d1bb: mov dword ptr [ecx], 1
        pc = 0x57d1c1; continue;
      case 0x57d1c1:
        R.ecx = (R.m.u32(((R.esp + 0x214) | 0) >>> 0)) | 0; // 57d1c1: mov ecx, dword ptr [esp + 0x214]
        R.push(0x28a); // 57d1c8: push 0x28a
        R.edx = ((R.edx & 0xffff0000) | (((((((R.eax >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 57d1cd: movsx dx, al
        R.eax = (R.m.u32(((R.esp + 0x21c) | 0) >>> 0)) | 0; // 57d1d1: mov eax, dword ptr [esp + 0x21c]
        R.edx = (R.add((R.edx >>> 0), 0x3e9, 32)) | 0; // 57d1d8: add edx, 0x3e9
        R.m.w16(((R.ecx) | 0) >>> 0, 0xa); // 57d1de: mov word ptr [ecx], 0xa
        R.m.w16(((R.eax) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 57d1e3: mov word ptr [eax], dx
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 57d1e6: call 0x944e46
        R.esi = ((R.eax >>> 0)) | 0; // 57d1eb: mov esi, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 57d1ed: add esp, 4
        R.sub((R.esi >>> 0), (R.ebx >>> 0), 32); // 57d1f0: cmp esi, ebx
        if (!R.zf) { pc = 0x57d227; continue; } // 57d1f2: jne 0x57d227
        pc = 0x57d1f4; continue;
      case 0x57d1f4:
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 57d1f4: lea ecx, [esp + 0xc]
        R.edx = (((R.esp + 0x10c) | 0)) | 0; // 57d1f8: lea edx, [esp + 0x10c]
        R.push((R.ecx >>> 0)); // 57d1ff: push ecx
        R.push((R.edx >>> 0)); // 57d200: push edx
        R.push((R.ebx >>> 0)); // 57d201: push ebx
        R.push((R.ebx >>> 0)); // 57d202: push ebx
        R.push(0x9c4674); // 57d203: push 0x9c4674
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 57d208: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 57d20d: add esp, 0x14
        R.eax = (((R.esp + 0xc) | 0)) | 0; // 57d210: lea eax, [esp + 0xc]
        R.ecx = (((R.esp + 0x10c) | 0)) | 0; // 57d214: lea ecx, [esp + 0x10c]
        R.push(0xbb); // 57d21b: push 0xbb
        R.push((R.eax >>> 0)); // 57d220: push eax
        R.push((R.ecx >>> 0)); // 57d221: push ecx
        pc = 0x57d458; continue; // 57d222: jmp 0x57d458
      case 0x57d227:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 57d227: mov dx, word ptr [edi + 0x40]
        R.push((R.ebx >>> 0)); // 57d22b: push ebx
        R.push((R.edx >>> 0)); // 57d22c: push edx
        R.push(0x1); // 57d22d: push 1
        R.push(0x5); // 57d22f: push 5
        R.push((R.ebx >>> 0)); // 57d231: push ebx
        R.push(0x8); // 57d232: push 8
        R.push(0x2); // 57d234: push 2
        R.push((R.ebx >>> 0)); // 57d236: push ebx
        R.push((R.esi >>> 0)); // 57d237: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 57d238: call 0x68a160
        R.push((R.ebx >>> 0)); // 57d23d: push ebx
        R.push(0xffffffff); // 57d23e: push -1
        R.push(0xffffffff); // 57d240: push -1
        R.push(0xffffffff); // 57d242: push -1
        R.push((R.ebx >>> 0)); // 57d244: push ebx
        R.push((R.ebx >>> 0)); // 57d245: push ebx
        R.push((R.esi >>> 0)); // 57d246: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 57d247: call 0x68a1c0
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 57d24c: mov ax, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 57d250: add esp, 0x40
        R.push((R.ebx >>> 0)); // 57d253: push ebx
        R.push((R.eax >>> 0)); // 57d254: push eax
        R.push(0x2); // 57d255: push 2
        R.push(0x2); // 57d257: push 2
        R.push((R.ebx >>> 0)); // 57d259: push ebx
        R.push(0x8); // 57d25a: push 8
        R.push(0x6); // 57d25c: push 6
        R.push(0x1); // 57d25e: push 1
        R.push((R.esi >>> 0)); // 57d260: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 57d261: call 0x68a160
        R.push((R.ebx >>> 0)); // 57d266: push ebx
        R.push(0xffffffff); // 57d267: push -1
        R.push(0xffffffff); // 57d269: push -1
        R.push(0xffffffff); // 57d26b: push -1
        R.push((R.ebx >>> 0)); // 57d26d: push ebx
        R.push(0x1); // 57d26e: push 1
        R.push((R.esi >>> 0)); // 57d270: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 57d271: call 0x68a1c0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 57d276: mov cx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 57d27a: add esp, 0x40
        R.push((R.ebx >>> 0)); // 57d27d: push ebx
        R.push((R.ecx >>> 0)); // 57d27e: push ecx
        R.push(0x1); // 57d27f: push 1
        R.push(0x5); // 57d281: push 5
        R.push((R.ebx >>> 0)); // 57d283: push ebx
        R.push(0x9); // 57d284: push 9
        R.push(0x7); // 57d286: push 7
        R.push(0x2); // 57d288: push 2
        R.push((R.esi >>> 0)); // 57d28a: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 57d28b: call 0x68a160
        R.push((R.ebx >>> 0)); // 57d290: push ebx
        R.push(0xffffffff); // 57d291: push -1
        R.push(0xffffffff); // 57d293: push -1
        R.push(0xffffffff); // 57d295: push -1
        R.push((R.ebx >>> 0)); // 57d297: push ebx
        R.push(0x2); // 57d298: push 2
        R.push((R.esi >>> 0)); // 57d29a: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 57d29b: call 0x68a1c0
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 57d2a0: mov dx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 57d2a4: add esp, 0x40
        R.push((R.ebx >>> 0)); // 57d2a7: push ebx
        R.push((R.edx >>> 0)); // 57d2a8: push edx
        R.push(0x2); // 57d2a9: push 2
        R.push(0x2); // 57d2ab: push 2
        R.push((R.ebx >>> 0)); // 57d2ad: push ebx
        R.push(0x9); // 57d2ae: push 9
        R.push(0xb); // 57d2b0: push 0xb
        R.push(0x3); // 57d2b2: push 3
        R.push((R.esi >>> 0)); // 57d2b4: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 57d2b5: call 0x68a160
        R.push((R.ebx >>> 0)); // 57d2ba: push ebx
        R.push(0xffffffff); // 57d2bb: push -1
        R.push(0xffffffff); // 57d2bd: push -1
        R.push(0xffffffff); // 57d2bf: push -1
        R.push((R.ebx >>> 0)); // 57d2c1: push ebx
        R.push(0x3); // 57d2c2: push 3
        R.push((R.esi >>> 0)); // 57d2c4: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 57d2c5: call 0x68a1c0
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 57d2ca: add esp, 0x40
        R.push((R.ebx >>> 0)); // 57d2cd: push ebx
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 57d2ce: mov ax, word ptr [edi + 0x40]
        R.push((R.eax >>> 0)); // 57d2d2: push eax
        R.push(0x1); // 57d2d3: push 1
        R.push(0x5); // 57d2d5: push 5
        R.push(0x1); // 57d2d7: push 1
        R.push(0x2); // 57d2d9: push 2
        R.push(0x18); // 57d2db: push 0x18
        R.push(0x4); // 57d2dd: push 4
        R.push((R.esi >>> 0)); // 57d2df: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 57d2e0: call 0x68a160
        R.push((R.ebx >>> 0)); // 57d2e5: push ebx
        R.push(0xffffffff); // 57d2e6: push -1
        R.push(0xffffffff); // 57d2e8: push -1
        R.push(0xffffffff); // 57d2ea: push -1
        R.push((R.ebx >>> 0)); // 57d2ec: push ebx
        R.push(0x4); // 57d2ed: push 4
        R.push((R.esi >>> 0)); // 57d2ef: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 57d2f0: call 0x68a1c0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 57d2f5: mov cx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 57d2f9: add esp, 0x40
        R.push((R.ebx >>> 0)); // 57d2fc: push ebx
        R.push((R.ecx >>> 0)); // 57d2fd: push ecx
        R.push(0x2); // 57d2fe: push 2
        R.push(0x2); // 57d300: push 2
        R.push(0x1); // 57d302: push 1
        R.push(0x2); // 57d304: push 2
        R.push(0x1c); // 57d306: push 0x1c
        R.push(0x5); // 57d308: push 5
        R.push((R.esi >>> 0)); // 57d30a: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 57d30b: call 0x68a160
        R.push((R.ebx >>> 0)); // 57d310: push ebx
        R.push(0xffffffff); // 57d311: push -1
        R.push(0xffffffff); // 57d313: push -1
        R.push(0xffffffff); // 57d315: push -1
        R.push((R.ebx >>> 0)); // 57d317: push ebx
        R.push(0x5); // 57d318: push 5
        R.push((R.esi >>> 0)); // 57d31a: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 57d31b: call 0x68a1c0
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 57d320: mov dx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 57d324: add esp, 0x40
        R.push((R.ebx >>> 0)); // 57d327: push ebx
        R.push((R.edx >>> 0)); // 57d328: push edx
        R.push(0x2); // 57d329: push 2
        R.push(0x2); // 57d32b: push 2
        R.push(0x1); // 57d32d: push 1
        R.push(0x5); // 57d32f: push 5
        R.push(0x6); // 57d331: push 6
        R.push(0x6); // 57d333: push 6
        R.push((R.esi >>> 0)); // 57d335: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 57d336: call 0x68a160
        R.push((R.ebx >>> 0)); // 57d33b: push ebx
        R.push(0xffffffff); // 57d33c: push -1
        R.push(0xffffffff); // 57d33e: push -1
        R.push(0xffffffff); // 57d340: push -1
        R.push((R.ebx >>> 0)); // 57d342: push ebx
        R.push(0x6); // 57d343: push 6
        R.push((R.esi >>> 0)); // 57d345: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 57d346: call 0x68a1c0
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 57d34b: mov ax, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 57d34f: add esp, 0x40
        R.push((R.ebx >>> 0)); // 57d352: push ebx
        R.push((R.eax >>> 0)); // 57d353: push eax
        R.push(0x1); // 57d354: push 1
        R.push(0x5); // 57d356: push 5
        R.push(0x1); // 57d358: push 1
        R.push(0x8); // 57d35a: push 8
        R.push(0x2); // 57d35c: push 2
        R.push(0x7); // 57d35e: push 7
        R.push((R.esi >>> 0)); // 57d360: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 57d361: call 0x68a160
        R.push((R.ebx >>> 0)); // 57d366: push ebx
        R.push(0xffffffff); // 57d367: push -1
        R.push(0xffffffff); // 57d369: push -1
        R.push(0xffffffff); // 57d36b: push -1
        R.push((R.ebx >>> 0)); // 57d36d: push ebx
        R.push(0x7); // 57d36e: push 7
        R.push((R.esi >>> 0)); // 57d370: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 57d371: call 0x68a1c0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 57d376: mov cx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 57d37a: add esp, 0x40
        R.push((R.ebx >>> 0)); // 57d37d: push ebx
        R.push((R.ecx >>> 0)); // 57d37e: push ecx
        R.push(0x2); // 57d37f: push 2
        R.push(0x2); // 57d381: push 2
        R.push(0x1); // 57d383: push 1
        R.push(0x8); // 57d385: push 8
        R.push(0x6); // 57d387: push 6
        R.push(0x8); // 57d389: push 8
        R.push((R.esi >>> 0)); // 57d38b: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 57d38c: call 0x68a160
        R.push((R.ebx >>> 0)); // 57d391: push ebx
        R.push(0xffffffff); // 57d392: push -1
        R.push(0xffffffff); // 57d394: push -1
        R.push(0xffffffff); // 57d396: push -1
        R.push((R.ebx >>> 0)); // 57d398: push ebx
        R.push(0x8); // 57d399: push 8
        R.push((R.esi >>> 0)); // 57d39b: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 57d39c: call 0x68a1c0
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 57d3a1: mov dx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 57d3a5: add esp, 0x40
        R.push((R.ebx >>> 0)); // 57d3a8: push ebx
        R.push((R.edx >>> 0)); // 57d3a9: push edx
        R.push(0x1); // 57d3aa: push 1
        R.push(0x5); // 57d3ac: push 5
        R.push(0x1); // 57d3ae: push 1
        R.push(0x9); // 57d3b0: push 9
        R.push(0x7); // 57d3b2: push 7
        R.push(0x9); // 57d3b4: push 9
        R.push((R.esi >>> 0)); // 57d3b6: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 57d3b7: call 0x68a160
        R.push((R.ebx >>> 0)); // 57d3bc: push ebx
        R.push(0xffffffff); // 57d3bd: push -1
        R.push(0xffffffff); // 57d3bf: push -1
        R.push(0xffffffff); // 57d3c1: push -1
        R.push((R.ebx >>> 0)); // 57d3c3: push ebx
        R.push(0x9); // 57d3c4: push 9
        R.push((R.esi >>> 0)); // 57d3c6: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 57d3c7: call 0x68a1c0
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 57d3cc: add esp, 0x40
        R.eax = ((R.esi >>> 0)) | 0; // 57d3cf: mov eax, esi
        R.edi = (R.pop()) | 0; // 57d3d1: pop edi
        R.esi = (R.pop()) | 0; // 57d3d2: pop esi
        R.ebx = (R.pop()) | 0; // 57d3d3: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 57d3d4: add esp, 0x200
        return R.ret(4); // 57d3da: ret 0x10
      case 0x57d3dd:
        R.sub(((R.eax >>> 0) & 0xff), R.m.u8(((R.edi + 0x100) | 0) >>> 0), 8); // 57d3dd: cmp al, byte ptr [edi + 0x100]
        if (R.zf) { pc = 0x57d486; continue; } // 57d3e3: je 0x57d486
        pc = 0x57d3e9; continue;
      case 0x57d3e9:
        R.sub(((R.eax >>> 0) & 0xff), R.m.u8(((R.edi + 0x101) | 0) >>> 0), 8); // 57d3e9: cmp al, byte ptr [edi + 0x101]
        if (!R.zf) { pc = 0x57d486; continue; } // 57d3ef: jne 0x57d486
        pc = 0x57d3f5; continue;
      case 0x57d3f5:
        R.eax = (R.m.u32(((R.esp + 0x21c) | 0) >>> 0)) | 0; // 57d3f5: mov eax, dword ptr [esp + 0x21c]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 57d3fc: xor ebx, ebx
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 57d3fe: cmp eax, ebx
        if (R.zf) { pc = 0x57d404; continue; } // 57d400: je 0x57d404
        pc = 0x57d402; continue;
      case 0x57d402:
        R.m.w32(((R.eax) | 0) >>> 0, (R.ebx >>> 0)); // 57d402: mov dword ptr [eax], ebx
        pc = 0x57d404; continue;
      case 0x57d404:
        R.eax = (R.m.u32(((R.esp + 0x214) | 0) >>> 0)) | 0; // 57d404: mov eax, dword ptr [esp + 0x214]
        R.ecx = (R.m.u32(((R.esp + 0x218) | 0) >>> 0)) | 0; // 57d40b: mov ecx, dword ptr [esp + 0x218]
        R.push(0x68); // 57d412: push 0x68
        R.m.w16(((R.eax) | 0) >>> 0, 0x1); // 57d414: mov word ptr [eax], 1
        R.m.w16(((R.ecx) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 57d419: mov word ptr [ecx], bx
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 57d41c: call 0x944e46
        R.esi = ((R.eax >>> 0)) | 0; // 57d421: mov esi, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 57d423: add esp, 4
        R.sub((R.esi >>> 0), (R.ebx >>> 0), 32); // 57d426: cmp esi, ebx
        if (!R.zf) { pc = 0x57d494; continue; } // 57d428: jne 0x57d494
        pc = 0x57d42a; continue;
      case 0x57d42a:
        R.edx = (((R.esp + 0x10c) | 0)) | 0; // 57d42a: lea edx, [esp + 0x10c]
        R.eax = (((R.esp + 0xc) | 0)) | 0; // 57d431: lea eax, [esp + 0xc]
        R.push((R.edx >>> 0)); // 57d435: push edx
        R.push((R.eax >>> 0)); // 57d436: push eax
        R.push((R.ebx >>> 0)); // 57d437: push ebx
        R.push((R.ebx >>> 0)); // 57d438: push ebx
        R.push(0x9c4674); // 57d439: push 0x9c4674
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 57d43e: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 57d443: add esp, 0x14
        R.ecx = (((R.esp + 0x10c) | 0)) | 0; // 57d446: lea ecx, [esp + 0x10c]
        R.edx = (((R.esp + 0xc) | 0)) | 0; // 57d44d: lea edx, [esp + 0xc]
        R.push(0xf5); // 57d451: push 0xf5
        R.push((R.ecx >>> 0)); // 57d456: push ecx
        R.push((R.edx >>> 0)); // 57d457: push edx
        pc = 0x57d458; continue;
      case 0x57d458:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 57d458: call 0x90d130
        R.push((R.eax >>> 0)); // 57d45d: push eax
        R.push(0x9870e8); // 57d45e: push 0x9870e8
        R.push(0xae24d0); // 57d463: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 57d468: call 0x944c9f
        R.push((R.ebx >>> 0)); // 57d46d: push ebx
        R.push(0xae24d0); // 57d46e: push 0xae24d0
        R.push(0x9870e0); // 57d473: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 57d478: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 57d47d: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 57d480: mov dword ptr [0xb67a34], ebx
        pc = 0x57d486; continue;
      case 0x57d486:
        R.edi = (R.pop()) | 0; // 57d486: pop edi
        R.esi = (R.pop()) | 0; // 57d487: pop esi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 57d488: xor eax, eax
        R.ebx = (R.pop()) | 0; // 57d48a: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 57d48b: add esp, 0x200
        return R.ret(4); // 57d491: ret 0x10
      case 0x57d494:
        R.eax = (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 57d494: movsx eax, word ptr [edi + 0x40]
        R.push((R.eax >>> 0)); // 57d498: push eax
        R.push(0x2); // 57d499: push 2
        R.push(0x1); // 57d49b: push 1
        R.push(0x9); // 57d49d: push 9
        R.push(0xb); // 57d49f: push 0xb
        R.push((R.ebx >>> 0)); // 57d4a1: push ebx
        R.push((R.esi >>> 0)); // 57d4a2: push esi
        R.call(0x521e60, { n: 0, thisEcx: false, calleeClean: false }); // 57d4a3: call 0x521e60
        R.ecx = (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 57d4a8: movsx ecx, word ptr [edi + 0x40]
        R.push((R.ebx >>> 0)); // 57d4ac: push ebx
        R.push((R.ecx >>> 0)); // 57d4ad: push ecx
        R.push(0x1); // 57d4ae: push 1
        R.push(0x5); // 57d4b0: push 5
        R.push(0x1); // 57d4b2: push 1
        R.push(0xa); // 57d4b4: push 0xa
        R.push(0xb); // 57d4b6: push 0xb
        R.push((R.ebx >>> 0)); // 57d4b8: push ebx
        R.push((R.esi >>> 0)); // 57d4b9: push esi
        R.call(0x521eb0, { n: 0, thisEcx: false, calleeClean: false }); // 57d4ba: call 0x521eb0
        R.m.w16(((R.esi + 0x7) | 0) >>> 0, 0xa0); // 57d4bf: mov word ptr [esi + 7], 0xa0
        R.m.w16(((R.esi + 0x9) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 57d4c5: mov word ptr [esi + 9], bx
        R.m.w16(((R.esi + 0xb) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 57d4c9: mov word ptr [esi + 0xb], bx
        R.m.w16(((R.esi + 0xd) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 57d4cd: mov word ptr [esi + 0xd], bx
        R.m.w8(((R.esi + 0x17) | 0) >>> 0, 0xa); // 57d4d1: mov byte ptr [esi + 0x17], 0xa
        R.m.w16(((R.esi + 0xf) | 0) >>> 0, 0x3); // 57d4d5: mov word ptr [esi + 0xf], 3
        R.m.w16(((R.esi + 0x1e) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 57d4db: mov word ptr [esi + 0x1e], bx
        R.m.w8(((R.esi + 0x20) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 57d4df: mov byte ptr [esi + 0x20], bl
        R.m.w8(((R.esi + 0x21) | 0) >>> 0, 0x2); // 57d4e2: mov byte ptr [esi + 0x21], 2
        R.m.w8(((R.esi + 0x22) | 0) >>> 0, 0x4); // 57d4e6: mov byte ptr [esi + 0x22], 4
        R.m.w32(((R.esi + 0x5c) | 0) >>> 0, (R.ebx >>> 0)); // 57d4ea: mov dword ptr [esi + 0x5c], ebx
        R.m.w32(((R.esi + 0x60) | 0) >>> 0, (R.ebx >>> 0)); // 57d4ed: mov dword ptr [esi + 0x60], ebx
        R.m.w32(((R.esi + 0x64) | 0) >>> 0, (R.ebx >>> 0)); // 57d4f0: mov dword ptr [esi + 0x64], ebx
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0xf6) | 0) >>> 0)) & 0xff) << 0)) | 0; // 57d4f3: mov al, byte ptr [edi + 0xf6]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 57d4f9: add esp, 0x40
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 57d4fc: cmp al, 1
        if (!R.zf) { pc = 0x57d520; continue; } // 57d4fe: jne 0x57d520
        pc = 0x57d500; continue;
      case 0x57d500:
        R.m.w16(((R.esi + 0x18) | 0) >>> 0, 0x6); // 57d500: mov word ptr [esi + 0x18], 6
        R.m.w16(((R.esi + 0x1a) | 0) >>> 0, 0x3); // 57d506: mov word ptr [esi + 0x1a], 3
        R.m.w16(((R.esi + 0x1c) | 0) >>> 0, 0x6); // 57d50c: mov word ptr [esi + 0x1c], 6
        R.eax = ((R.esi >>> 0)) | 0; // 57d512: mov eax, esi
        R.edi = (R.pop()) | 0; // 57d514: pop edi
        R.esi = (R.pop()) | 0; // 57d515: pop esi
        R.ebx = (R.pop()) | 0; // 57d516: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 57d517: add esp, 0x200
        return R.ret(4); // 57d51d: ret 0x10
      case 0x57d520:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 57d520: cmp al, 2
        if (!R.zf) { pc = 0x57d544; continue; } // 57d522: jne 0x57d544
        pc = 0x57d524; continue;
      case 0x57d524:
        R.m.w16(((R.esi + 0x18) | 0) >>> 0, 0x8); // 57d524: mov word ptr [esi + 0x18], 8
        R.m.w16(((R.esi + 0x1a) | 0) >>> 0, 0x4); // 57d52a: mov word ptr [esi + 0x1a], 4
        R.m.w16(((R.esi + 0x1c) | 0) >>> 0, 0x8); // 57d530: mov word ptr [esi + 0x1c], 8
        R.eax = ((R.esi >>> 0)) | 0; // 57d536: mov eax, esi
        R.edi = (R.pop()) | 0; // 57d538: pop edi
        R.esi = (R.pop()) | 0; // 57d539: pop esi
        R.ebx = (R.pop()) | 0; // 57d53a: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 57d53b: add esp, 0x200
        return R.ret(4); // 57d541: ret 0x10
      case 0x57d544:
        R.edx = (((R.esp + 0x10c) | 0)) | 0; // 57d544: lea edx, [esp + 0x10c]
        R.eax = (((R.esp + 0xc) | 0)) | 0; // 57d54b: lea eax, [esp + 0xc]
        R.push((R.edx >>> 0)); // 57d54f: push edx
        R.push((R.eax >>> 0)); // 57d550: push eax
        R.push((R.ebx >>> 0)); // 57d551: push ebx
        R.push((R.ebx >>> 0)); // 57d552: push ebx
        R.push(0x9c4674); // 57d553: push 0x9c4674
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 57d558: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 57d55d: add esp, 0x14
        R.ecx = (((R.esp + 0x10c) | 0)) | 0; // 57d560: lea ecx, [esp + 0x10c]
        R.edx = (((R.esp + 0xc) | 0)) | 0; // 57d567: lea edx, [esp + 0xc]
        R.push(0x11b); // 57d56b: push 0x11b
        R.push((R.ecx >>> 0)); // 57d570: push ecx
        R.push((R.edx >>> 0)); // 57d571: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 57d572: call 0x90d130
        R.push((R.eax >>> 0)); // 57d577: push eax
        R.push(0x9870e8); // 57d578: push 0x9870e8
        R.push(0xae24d0); // 57d57d: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 57d582: call 0x944c9f
        R.push((R.ebx >>> 0)); // 57d587: push ebx
        R.push(0xae24d0); // 57d588: push 0xae24d0
        R.push(0x9870e0); // 57d58d: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 57d592: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 57d597: add esp, 0x24
        R.eax = ((R.esi >>> 0)) | 0; // 57d59a: mov eax, esi
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 57d59c: mov dword ptr [0xb67a34], ebx
        R.edi = (R.pop()) | 0; // 57d5a2: pop edi
        R.esi = (R.pop()) | 0; // 57d5a3: pop esi
        R.ebx = (R.pop()) | 0; // 57d5a4: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 57d5a5: add esp, 0x200
        return R.ret(4); // 57d5ab: ret 0x10
      default: throw new Error(`f_57d190: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
