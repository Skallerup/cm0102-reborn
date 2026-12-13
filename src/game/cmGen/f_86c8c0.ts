// 0x86c8c0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 417c10=2tc, 4cda70=7tc, 4cf5a0=1tc, 4cf5f0=2tc, 54a110=0t, 54cdb0=2tc, 58a070=3, 58e340=3tc, 5e8290=9, 849ce0=4tc, 86f5b0=2tc, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_86c8c0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x86c8c0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x86c8c0:
        R.eax = (0) | 0; // 86c8c0: mov eax, dword ptr fs:[0]
        R.push(0xffffffff); // 86c8c6: push -1
        R.push(0x962d1b); // 86c8c8: push 0x962d1b
        R.push((R.eax >>> 0)); // 86c8cd: push eax
        /* fs */ // 86c8ce: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x440, 32)) | 0; // 86c8d5: sub esp, 0x440
        R.push((R.ebp >>> 0)); // 86c8db: push ebp
        R.push((R.esi >>> 0)); // 86c8dc: push esi
        R.esi = (R.m.u32(((R.esp + 0x458) | 0) >>> 0)) | 0; // 86c8dd: mov esi, dword ptr [esp + 0x458]
        R.push((R.edi >>> 0)); // 86c8e4: push edi
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 86c8e5: test esi, esi
        R.edi = ((R.ecx >>> 0)) | 0; // 86c8e7: mov edi, ecx
        if (R.zf) { pc = 0x86cbc5; continue; } // 86c8e9: je 0x86cbc5
        pc = 0x86c8ef; continue;
      case 0x86c8ef:
        R.eax = (R.m.u32(((R.esp + 0x464) | 0) >>> 0)) | 0; // 86c8ef: mov eax, dword ptr [esp + 0x464]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 86c8f6: test eax, eax
        if (R.zf) { pc = 0x86cbc5; continue; } // 86c8f8: je 0x86cbc5
        pc = 0x86c8fe; continue;
      case 0x86c8fe:
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 86c8fe: lea ecx, [esp + 0xc]
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 86c902: call 0x54a110
        R.eax = (((R.esp + 0x44) | 0)) | 0; // 86c907: lea eax, [esp + 0x44]
        R.push(0xae2c90); // 86c90b: push 0xae2c90
        R.push((R.eax >>> 0)); // 86c910: push eax
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 86c911: lea ecx, [esp + 0x14]
        R.m.w32(((R.esp + 0x45c) | 0) >>> 0, 0x0); // 86c915: mov dword ptr [esp + 0x45c], 0
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 86c920: call 0x417c10
        R.ebp = (R.m.u32(((R.esp + 0x460) | 0) >>> 0)) | 0; // 86c925: mov ebp, dword ptr [esp + 0x460]
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, 0x33); // 86c92c: mov byte ptr [esp + 0x18], 0x33
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 86c931: test ebp, ebp
        if (R.zf) { pc = 0x86c93e; continue; } // 86c933: je 0x86c93e
        pc = 0x86c935; continue;
      case 0x86c935:
        R.ecx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 86c935: mov ecx, dword ptr [ebp]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 86c938: mov dword ptr [esp + 0x14], ecx
        pc = 0x86c946; continue; // 86c93c: jmp 0x86c946
      case 0x86c93e:
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, 0xffffffff); // 86c93e: mov dword ptr [esp + 0x14], 0xffffffff
        pc = 0x86c946; continue;
      case 0x86c946:
        R.edx = (R.m.u32(((R.esp + 0x464) | 0) >>> 0)) | 0; // 86c946: mov edx, dword ptr [esp + 0x464]
        R.ecx = (R.m.u32(((R.esp + 0x468) | 0) >>> 0)) | 0; // 86c94d: mov ecx, dword ptr [esp + 0x468]
        R.ecx = (R.logic((R.ecx >>> 0) & 0xff, 32)) | 0; // 86c954: and ecx, 0xff
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 86c95a: mov eax, dword ptr [edx]
        R.edx = (R.m.u32(((R.esp + 0x46c) | 0) >>> 0)) | 0; // 86c95c: mov edx, dword ptr [esp + 0x46c]
        R.m.w32(((R.esp + 0x19) | 0) >>> 0, (R.eax >>> 0)); // 86c963: mov dword ptr [esp + 0x19], eax
        R.eax = (((R.esp + 0xc) | 0)) | 0; // 86c967: lea eax, [esp + 0xc]
        R.edx = (R.logic((R.edx >>> 0) & 0xffff, 32)) | 0; // 86c96b: and edx, 0xffff
        R.m.w32(((R.esp + 0x1d) | 0) >>> 0, (R.ecx >>> 0)); // 86c971: mov dword ptr [esp + 0x1d], ecx
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 86c975: test eax, eax
        R.m.w32(((R.esp + 0x21) | 0) >>> 0, (R.edx >>> 0)); // 86c977: mov dword ptr [esp + 0x21], edx
        if (R.zf) { pc = 0x86c998; continue; } // 86c97b: je 0x86c998
        pc = 0x86c97d; continue;
      case 0x86c97d:
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 86c97d: mov ecx, dword ptr [esi]
        R.edx = (R.m.u32(((R.edi + 0xc) | 0) >>> 0)) | 0; // 86c97f: mov edx, dword ptr [edi + 0xc]
        R.eax = (((R.edx + R.ecx * 8) | 0)) | 0; // 86c982: lea eax, [edx + ecx*8]
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 86c985: lea ecx, [esp + 0xc]
        R.push((R.ecx >>> 0)); // 86c989: push ecx
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 86c98a: mov ecx, dword ptr [edi]
        R.edx = (((R.eax + 0x4) | 0)) | 0; // 86c98c: lea edx, [eax + 4]
        R.push((R.edx >>> 0)); // 86c98f: push edx
        R.push((R.eax >>> 0)); // 86c990: push eax
        R.call(0x58e340, { n: 3, thisEcx: true, calleeClean: true }); // 86c991: call 0x58e340
        pc = 0x86c9fb; continue; // 86c996: jmp 0x86c9fb
      case 0x86c998:
        R.eax = (((R.esp + 0x4c) | 0)) | 0; // 86c998: lea eax, [esp + 0x4c]
        R.ecx = (((R.esp + 0x24c) | 0)) | 0; // 86c99c: lea ecx, [esp + 0x24c]
        R.push((R.eax >>> 0)); // 86c9a3: push eax
        R.push((R.ecx >>> 0)); // 86c9a4: push ecx
        R.push(0x0); // 86c9a5: push 0
        R.push(0x0); // 86c9a7: push 0
        R.push(0xa83b78); // 86c9a9: push 0xa83b78
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 86c9ae: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 86c9b3: add esp, 0x14
        R.edx = (((R.esp + 0x4c) | 0)) | 0; // 86c9b6: lea edx, [esp + 0x4c]
        R.eax = (((R.esp + 0x24c) | 0)) | 0; // 86c9ba: lea eax, [esp + 0x24c]
        R.push(0x1010); // 86c9c1: push 0x1010
        R.push((R.edx >>> 0)); // 86c9c6: push edx
        R.push((R.eax >>> 0)); // 86c9c7: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 86c9c8: call 0x90d130
        R.push((R.eax >>> 0)); // 86c9cd: push eax
        R.push(0x9870e8); // 86c9ce: push 0x9870e8
        R.push(0xae24d0); // 86c9d3: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 86c9d8: call 0x944c9f
        R.push(0x0); // 86c9dd: push 0
        R.push(0xae24d0); // 86c9df: push 0xae24d0
        R.push(0x9870e0); // 86c9e4: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 86c9e9: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 86c9ee: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 86c9f1: mov dword ptr [0xb67a34], 0
        pc = 0x86c9fb; continue;
      case 0x86c9fb:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x3d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 86c9fb: mov al, byte ptr [esi + 0x3d]
        R.sub(((R.eax >>> 0) & 0xff), 0x5, 8); // 86c9fe: cmp al, 5
        if (R.zf) { pc = 0x86cbae; continue; } // 86ca00: je 0x86cbae
        pc = 0x86ca06; continue;
      case 0x86ca06:
        R.sub(((R.eax >>> 0) & 0xff), 0xc, 8); // 86ca06: cmp al, 0xc
        if (R.zf) { pc = 0x86cbae; continue; } // 86ca08: je 0x86cbae
        pc = 0x86ca0e; continue;
      case 0x86ca0e:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x28) | 0) >>> 0)) & 0xff) << 0)) | 0; // 86ca0e: mov al, byte ptr [esi + 0x28]
        R.sub(((R.eax >>> 0) & 0xff), 0x5, 8); // 86ca11: cmp al, 5
        if (R.zf) { pc = 0x86cbae; continue; } // 86ca13: je 0x86cbae
        pc = 0x86ca19; continue;
      case 0x86ca19:
        R.sub(((R.eax >>> 0) & 0xff), 0xc, 8); // 86ca19: cmp al, 0xc
        if (R.zf) { pc = 0x86cbae; continue; } // 86ca1b: je 0x86cbae
        pc = 0x86ca21; continue;
      case 0x86ca21:
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 86ca21: mov eax, dword ptr [esi + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 86ca24: test eax, eax
        if (R.zf) { pc = 0x86cc2e; continue; } // 86ca26: je 0x86cc2e
        pc = 0x86ca2c; continue;
      case 0x86ca2c:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 86ca2c: mov ecx, dword ptr [0xae1050]
        R.push((R.esi >>> 0)); // 86ca32: push esi
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 86ca33: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 86ca38: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 86ca3a: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x86cc2e; continue; } // 86ca3f: je 0x86cc2e
        pc = 0x86ca45; continue;
      case 0x86ca45:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 86ca45: mov cl, byte ptr [eax + 0x35]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) & 0x3f, 8)) & 0xff) << 0)) | 0; // 86ca48: and cl, 0x3f
        R.sub(((R.ecx >>> 0) & 0xff), 0x5, 8); // 86ca4b: cmp cl, 5
        if (R.zf) { pc = 0x86cc2e; continue; } // 86ca4e: je 0x86cc2e
        pc = 0x86ca54; continue;
      case 0x86ca54:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 86ca54: mov eax, dword ptr [eax + 4]
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 86ca57: mov ecx, dword ptr [0xae23b4]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 86ca5d: add ecx, eax
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 86ca5f: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 86ca62: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 86ca65: add edx, eax
        R.eax = (((R.ecx + R.edx * 4) | 0)) | 0; // 86ca67: lea eax, [ecx + edx*4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 86ca6a: test eax, eax
        if (R.zf) { pc = 0x86cc2e; continue; } // 86ca6c: je 0x86cc2e
        pc = 0x86ca72; continue;
      case 0x86ca72:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 86ca72: mov ecx, dword ptr [0xae1050]
        R.push((R.esi >>> 0)); // 86ca78: push esi
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 86ca79: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 86ca7e: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 86ca80: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x86caaa; continue; } // 86ca85: je 0x86caaa
        pc = 0x86ca87; continue;
      case 0x86ca87:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 86ca87: mov dl, byte ptr [eax + 0x35]
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) & 0x3f, 8)) & 0xff) << 0)) | 0; // 86ca8a: and dl, 0x3f
        R.sub(((R.edx >>> 0) & 0xff), 0x5, 8); // 86ca8d: cmp dl, 5
        if (R.zf) { pc = 0x86caaa; continue; } // 86ca90: je 0x86caaa
        pc = 0x86ca92; continue;
      case 0x86ca92:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 86ca92: mov eax, dword ptr [eax + 4]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 86ca95: mov edx, dword ptr [0xae23b4]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 86ca9b: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 86ca9e: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 86caa1: add ecx, eax
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 86caa3: add edx, eax
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 86caa5: lea eax, [edx + ecx*4]
        pc = 0x86caac; continue; // 86caa8: jmp 0x86caac
      case 0x86caaa:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 86caaa: xor eax, eax
        pc = 0x86caac; continue;
      case 0x86caac:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 86caac: mov ecx, dword ptr [0xae1050]
        R.push((R.eax >>> 0)); // 86cab2: push eax
        R.push((R.esi >>> 0)); // 86cab3: push esi
        R.call(0x4cf5f0, { n: 2, thisEcx: true, calleeClean: true }); // 86cab4: call 0x4cf5f0
        R.edi = ((R.eax >>> 0)) | 0; // 86cab9: mov edi, eax
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 86cabb: test edi, edi
        if (R.zf) { pc = 0x86cc2e; continue; } // 86cabd: je 0x86cc2e
        pc = 0x86cac3; continue;
      case 0x86cac3:
        R.eax = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 86cac3: mov eax, dword ptr [0xde1f54]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 86cac8: test eax, eax
        if (R.zf) { pc = 0x86cb62; continue; } // 86caca: je 0x86cb62
        pc = 0x86cad0; continue;
      case 0x86cad0:
        R.eax = (R.m.u32(((R.edi + 0x29) | 0) >>> 0)) | 0; // 86cad0: mov eax, dword ptr [edi + 0x29]
        R.ecx = (R.m.u32(((R.edi + 0x25) | 0) >>> 0)) | 0; // 86cad3: mov ecx, dword ptr [edi + 0x25]
        R.push((R.eax >>> 0)); // 86cad6: push eax
        R.push((R.ecx >>> 0)); // 86cad7: push ecx
        R.ecx = (0xae2c90) | 0; // 86cad8: mov ecx, 0xae2c90
        R.call(0x54cdb0, { n: 2, thisEcx: true, calleeClean: true }); // 86cadd: call 0x54cdb0
        R.sub((R.eax >>> 0), 0x12c, 32); // 86cae2: cmp eax, 0x12c
        if (R.cLE) { pc = 0x86cb62; continue; } // 86cae7: jle 0x86cb62
        pc = 0x86cae9; continue;
      case 0x86cae9:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 86cae9: mov ecx, dword ptr [0xae1050]
        R.push((R.esi >>> 0)); // 86caef: push esi
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 86caf0: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 86caf5: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 86caf7: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x86cb21; continue; } // 86cafc: je 0x86cb21
        pc = 0x86cafe; continue;
      case 0x86cafe:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 86cafe: mov dl, byte ptr [eax + 0x35]
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) & 0x3f, 8)) & 0xff) << 0)) | 0; // 86cb01: and dl, 0x3f
        R.sub(((R.edx >>> 0) & 0xff), 0x5, 8); // 86cb04: cmp dl, 5
        if (R.zf) { pc = 0x86cb21; continue; } // 86cb07: je 0x86cb21
        pc = 0x86cb09; continue;
      case 0x86cb09:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 86cb09: mov eax, dword ptr [eax + 4]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 86cb0c: mov edx, dword ptr [0xae23b4]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 86cb12: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 86cb15: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 86cb18: add ecx, eax
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 86cb1a: add edx, eax
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 86cb1c: lea eax, [edx + ecx*4]
        pc = 0x86cb23; continue; // 86cb1f: jmp 0x86cb23
      case 0x86cb21:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 86cb21: xor eax, eax
        pc = 0x86cb23; continue;
      case 0x86cb23:
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 86cb23: mov ecx, dword ptr [0xde1f54]
        R.push(0x0); // 86cb29: push 0
        R.push(0x0); // 86cb2b: push 0
        R.push((R.esi >>> 0)); // 86cb2d: push esi
        R.ecx = (R.m.u32(((R.ecx + 0x856) | 0) >>> 0)) | 0; // 86cb2e: mov ecx, dword ptr [ecx + 0x856]
        R.push((R.eax >>> 0)); // 86cb34: push eax
        R.call(0x849ce0, { n: 4, thisEcx: true, calleeClean: true }); // 86cb35: call 0x849ce0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 86cb3a: test eax, eax
        if (R.zf) { pc = 0x86cb62; continue; } // 86cb3c: je 0x86cb62
        pc = 0x86cb3e; continue;
      case 0x86cb3e:
        R.edx = (R.m.u32(((R.eax + 0xf) | 0) >>> 0)) | 0; // 86cb3e: mov edx, dword ptr [eax + 0xf]
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 86cb41: mov eax, dword ptr [esi]
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 86cb43: cmp edx, eax
        if (!R.zf) { pc = 0x86cb62; continue; } // 86cb45: jne 0x86cb62
        pc = 0x86cb47; continue;
      case 0x86cb47:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 86cb47: mov ecx, dword ptr [0xae1050]
        R.push(0x1); // 86cb4d: push 1
        R.push(0x3ff00000); // 86cb4f: push 0x3ff00000
        R.push(0x0); // 86cb54: push 0
        R.push(0xffffffff); // 86cb56: push -1
        R.push(0x0); // 86cb58: push 0
        R.push(0x0); // 86cb5a: push 0
        R.push((R.esi >>> 0)); // 86cb5c: push esi
        R.call(0x4cda70, { n: 7, thisEcx: true, calleeClean: true }); // 86cb5d: call 0x4cda70
        pc = 0x86cb62; continue;
      case 0x86cb62:
        R.eax = (R.m.u32(((R.edi + 0x45) | 0) >>> 0)) | 0; // 86cb62: mov eax, dword ptr [edi + 0x45]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 86cb65: test eax, eax
        if (!R.zf) { pc = 0x86cc2e; continue; } // 86cb67: jne 0x86cc2e
        pc = 0x86cb6d; continue;
      case 0x86cb6d:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x59) | 0) >>> 0)) & 0xff) << 0)) | 0; // 86cb6d: mov al, byte ptr [esi + 0x59]
        R.sub(((R.eax >>> 0) & 0xff), 0xf, 8); // 86cb70: cmp al, 0xf
        if (R.cLE) { pc = 0x86cc2e; continue; } // 86cb72: jle 0x86cc2e
        pc = 0x86cb78; continue;
      case 0x86cb78:
        R.sub(R.m.u8(((R.esi + 0x5b) | 0) >>> 0), 0xa, 8); // 86cb78: cmp byte ptr [esi + 0x5b], 0xa
        if (R.cLE) { pc = 0x86cc2e; continue; } // 86cb7c: jle 0x86cc2e
        pc = 0x86cb82; continue;
      case 0x86cb82:
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 86cb82: movsx eax, al
        R.push((R.eax >>> 0)); // 86cb85: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 86cb86: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 86cb8b: add esp, 4
        R.sub((R.eax >>> 0), 0x5, 32); // 86cb8e: cmp eax, 5
        if (R.cLE) { pc = 0x86cc2e; continue; } // 86cb91: jle 0x86cc2e
        pc = 0x86cb97; continue;
      case 0x86cb97:
        R.ecx = (R.m.u32(((R.esp + 0x464) | 0) >>> 0)) | 0; // 86cb97: mov ecx, dword ptr [esp + 0x464]
        R.push((R.ecx >>> 0)); // 86cb9e: push ecx
        R.push((R.ebp >>> 0)); // 86cb9f: push ebp
        R.push((R.esi >>> 0)); // 86cba0: push esi
        R.call(0x58a070, { n: 3, thisEcx: false, calleeClean: false }); // 86cba1: call 0x58a070
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 86cba6: add esp, 0xc
        pc = 0x86cc2e; continue; // 86cba9: jmp 0x86cc2e
      case 0x86cbae:
        R.push(0x1); // 86cbae: push 1
        R.push((R.esi >>> 0)); // 86cbb0: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 86cbb1: mov ecx, edi
        R.call(0x86f5b0, { n: 2, thisEcx: true, calleeClean: true }); // 86cbb3: call 0x86f5b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 86cbb8: test eax, eax
        if (R.zf) { pc = 0x86cc2e; continue; } // 86cbba: je 0x86cc2e
        pc = 0x86cbbc; continue;
      case 0x86cbbc:
        R.m.w16(((R.eax + 0x9e) | 0) >>> 0, R.incdec(R.m.u16(((R.eax + 0x9e) | 0) >>> 0), 1, 16)); // 86cbbc: inc word ptr [eax + 0x9e]
        pc = 0x86cc2e; continue; // 86cbc3: jmp 0x86cc2e
      case 0x86cbc5:
        R.edx = (((R.esp + 0x14c) | 0)) | 0; // 86cbc5: lea edx, [esp + 0x14c]
        R.eax = (((R.esp + 0x34c) | 0)) | 0; // 86cbcc: lea eax, [esp + 0x34c]
        R.push((R.edx >>> 0)); // 86cbd3: push edx
        R.push((R.eax >>> 0)); // 86cbd4: push eax
        R.push(0x0); // 86cbd5: push 0
        R.push(0x0); // 86cbd7: push 0
        R.push(0xa83b78); // 86cbd9: push 0xa83b78
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 86cbde: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 86cbe3: add esp, 0x14
        R.ecx = (((R.esp + 0x14c) | 0)) | 0; // 86cbe6: lea ecx, [esp + 0x14c]
        R.edx = (((R.esp + 0x34c) | 0)) | 0; // 86cbed: lea edx, [esp + 0x34c]
        R.push(0x813); // 86cbf4: push 0x813
        R.push((R.ecx >>> 0)); // 86cbf9: push ecx
        R.push((R.edx >>> 0)); // 86cbfa: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 86cbfb: call 0x90d130
        R.push((R.eax >>> 0)); // 86cc00: push eax
        R.push(0x9870e8); // 86cc01: push 0x9870e8
        R.push(0xae24d0); // 86cc06: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 86cc0b: call 0x944c9f
        R.push(0x0); // 86cc10: push 0
        R.push(0xae24d0); // 86cc12: push 0xae24d0
        R.push(0x9870e0); // 86cc17: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 86cc1c: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 86cc21: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 86cc24: mov dword ptr [0xb67a34], 0
        pc = 0x86cc2e; continue;
      case 0x86cc2e:
        R.ecx = (R.m.u32(((R.esp + 0x44c) | 0) >>> 0)) | 0; // 86cc2e: mov ecx, dword ptr [esp + 0x44c]
        R.edi = (R.pop()) | 0; // 86cc35: pop edi
        R.esi = (R.pop()) | 0; // 86cc36: pop esi
        R.ebp = (R.pop()) | 0; // 86cc37: pop ebp
        /* fs */ // 86cc38: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x44c, 32)) | 0; // 86cc3f: add esp, 0x44c
        return R.ret(5); // 86cc45: ret 0x14
      default: throw new Error(`f_86c8c0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
