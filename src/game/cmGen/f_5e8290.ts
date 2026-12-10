// 0x5e8290 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5a8f60=0, 5cc7d0=0, 5e2eb0=7, 5e3dd0=5, 5e3fd0=0, 5e5ad0=2, 5e5df0=0, 5e6d80=16, 66f4e0=3, 68d520=0, 9452ca=1t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5e8290(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5e8290;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x5e8290:
        R.esp = (R.sub((R.esp >>> 0), 0x6c, 32)) | 0; // 5e8290: sub esp, 0x6c
        R.ecx = (R.m.u32(((0xb67a30) | 0) >>> 0)) | 0; // 5e8293: mov ecx, dword ptr [0xb67a30]
        R.push((R.ebx >>> 0)); // 5e8299: push ebx
        R.push((R.ebp >>> 0)); // 5e829a: push ebp
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 5e829b: xor ebp, ebp
        R.eax = (0x1) | 0; // 5e829d: mov eax, 1
        R.push((R.esi >>> 0)); // 5e82a2: push esi
        R.sub((R.ecx >>> 0), (R.ebp >>> 0), 32); // 5e82a3: cmp ecx, ebp
        R.push((R.edi >>> 0)); // 5e82a5: push edi
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 5e82a6: mov dword ptr [esp + 0x20], eax
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.ebp >>> 0)); // 5e82aa: mov dword ptr [esp + 0x24], ebp
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.ebp >>> 0)); // 5e82ae: mov dword ptr [esp + 0x28], ebp
        if (R.zf) { pc = 0x5e8879; continue; } // 5e82b2: je 0x5e8879
        pc = 0x5e82b8; continue;
      case 0x5e82b8:
        R.sub(R.m.u32(((0xaebe0c) | 0) >>> 0), (R.ebp >>> 0), 32); // 5e82b8: cmp dword ptr [0xaebe0c], ebp
        if (!R.zf) { pc = 0x5e8879; continue; } // 5e82be: jne 0x5e8879
        pc = 0x5e82c4; continue;
      case 0x5e82c4:
        R.sub(R.m.u32(((0xb0be30) | 0) >>> 0), (R.ebp >>> 0), 32); // 5e82c4: cmp dword ptr [0xb0be30], ebp
        if (!R.zf) { pc = 0x5e8896; continue; } // 5e82ca: jne 0x5e8896
        pc = 0x5e82d0; continue;
      case 0x5e82d0:
        R.ecx = (R.m.u32(((R.esp + 0x84) | 0) >>> 0)) | 0; // 5e82d0: mov ecx, dword ptr [esp + 0x84]
        R.m.w32(((0xb0be30) | 0) >>> 0, (R.eax >>> 0)); // 5e82d7: mov dword ptr [0xb0be30], eax
        R.push((R.ecx >>> 0)); // 5e82dc: push ecx
        R.push((R.eax >>> 0)); // 5e82dd: push eax
        R.call(0x5e5ad0, { n: 2, thisEcx: false, calleeClean: false }); // 5e82de: call 0x5e5ad0
        R.ecx = ((R.eax >>> 0)) | 0; // 5e82e3: mov ecx, eax
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5e82e5: add esp, 8
        R.ecx = (R.add((R.ecx >>> 0), 0x18, 32)) | 0; // 5e82e8: add ecx, 0x18
        R.sub((R.ecx >>> 0), 0xc8, 32); // 5e82eb: cmp ecx, 0xc8
        if (R.cLE) { pc = 0x5e82fd; continue; } // 5e82f1: jle 0x5e82fd
        pc = 0x5e82f3; continue;
      case 0x5e82f3:
        R.sub((R.ecx >>> 0), 0x258, 32); // 5e82f3: cmp ecx, 0x258
        if (!R.cL) { pc = 0x5e8304; continue; } // 5e82f9: jge 0x5e8304
        pc = 0x5e82fb; continue;
      case 0x5e82fb:
        pc = 0x5e8309; continue; // 5e82fb: jmp 0x5e8309
      case 0x5e82fd:
        R.ecx = (0xc8) | 0; // 5e82fd: mov ecx, 0xc8
        pc = 0x5e8309; continue; // 5e8302: jmp 0x5e8309
      case 0x5e8304:
        R.ecx = (0x258) | 0; // 5e8304: mov ecx, 0x258
        pc = 0x5e8309; continue;
      case 0x5e8309:
        R.eax = (0x320) | 0; // 5e8309: mov eax, 0x320
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 5e830e: sub eax, ecx
        R.edx = R.eax < 0 ? -1 : 0; // 5e8310: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 5e8311: sub eax, edx
        R.esi = ((R.eax >>> 0)) | 0; // 5e8313: mov esi, eax
        R.eax = (R.m.u32(((R.esp + 0x88) | 0) >>> 0)) | 0; // 5e8315: mov eax, dword ptr [esp + 0x88]
        R.esi = (R.sar((R.esi >>> 0), 0x1, 32)) | 0; // 5e831c: sar esi, 1
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 5e831e: cmp eax, ebp
        R.edi = (((R.esi + R.ecx + -0x1) | 0)) | 0; // 5e8320: lea edi, [esi + ecx - 1]
        if (R.zf) { pc = 0x5e8354; continue; } // 5e8324: je 0x5e8354
        pc = 0x5e8326; continue;
      case 0x5e8326:
        R.eax = (((R.ecx + -0x8c) | 0)) | 0; // 5e8326: lea eax, [ecx - 0x8c]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, 0x13e); // 5e832c: mov dword ptr [esp + 0x14], 0x13e
        R.edx = R.eax < 0 ? -1 : 0; // 5e8334: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 5e8335: sub eax, edx
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, 0x156); // 5e8337: mov dword ptr [esp + 0x1c], 0x156
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 5e833f: sar eax, 1
        R.ebx = (((R.eax + R.esi) | 0)) | 0; // 5e8341: lea ebx, [eax + esi]
        R.eax = (((R.ebx + 0x55) | 0)) | 0; // 5e8344: lea eax, [ebx + 0x55]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 5e8347: mov dword ptr [esp + 0x10], eax
        R.eax = (R.add((R.eax >>> 0), 0x4a, 32)) | 0; // 5e834b: add eax, 0x4a
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 5e834e: mov dword ptr [esp + 0x18], eax
        pc = 0x5e8373; continue; // 5e8352: jmp 0x5e8373
      case 0x5e8354:
        R.eax = (((R.ecx + -0x4b) | 0)) | 0; // 5e8354: lea eax, [ecx - 0x4b]
        R.edx = R.eax < 0 ? -1 : 0; // 5e8357: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 5e8358: sub eax, edx
        R.ebx = ((R.eax >>> 0)) | 0; // 5e835a: mov ebx, eax
        R.ebx = (R.sar((R.ebx >>> 0), 0x1, 32)) | 0; // 5e835c: sar ebx, 1
        R.ebx = (R.add((R.ebx >>> 0), (R.esi >>> 0), 32)) | 0; // 5e835e: add ebx, esi
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 5e8360: or eax, 0xffffffff
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 5e8363: mov dword ptr [esp + 0x10], eax
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 5e8367: mov dword ptr [esp + 0x14], eax
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 5e836b: mov dword ptr [esp + 0x18], eax
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 5e836f: mov dword ptr [esp + 0x1c], eax
        pc = 0x5e8373; continue;
      case 0x5e8373:
        R.push((R.ebp >>> 0)); // 5e8373: push ebp
        R.push(0x165); // 5e8374: push 0x165
        R.push((R.edi >>> 0)); // 5e8379: push edi
        R.push(0xf2); // 5e837a: push 0xf2
        R.push((R.esi >>> 0)); // 5e837f: push esi
        R.call(0x5e3dd0, { n: 5, thisEcx: false, calleeClean: false }); // 5e8380: call 0x5e3dd0
        R.edx = (R.m.u32(((0x9cd804) | 0) >>> 0)) | 0; // 5e8385: mov edx, dword ptr [0x9cd804]
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5e838b: add esp, 0x14
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.eax >>> 0)); // 5e838e: mov dword ptr [esp + 0x30], eax
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.edx >>> 0)); // 5e8392: mov dword ptr [esp + 0x2c], edx
        pc = 0x5e8396; continue;
      case 0x5e8396:
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 5e8396: mov eax, dword ptr [esp + 0x20]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5e839a: test eax, eax
        if (R.zf) { pc = 0x5e85e2; continue; } // 5e839c: je 0x5e85e2
        pc = 0x5e83a2; continue;
      case 0x5e83a2:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((0xae317e) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5e83a2: mov ax, word ptr [0xae317e]
        R.push(0x0); // 5e83a8: push 0
        R.push((R.eax >>> 0)); // 5e83aa: push eax
        R.push(0x30); // 5e83ab: push 0x30
        R.push(0x165); // 5e83ad: push 0x165
        R.push((R.edi >>> 0)); // 5e83b2: push edi
        R.push(0xf2); // 5e83b3: push 0xf2
        R.push((R.esi >>> 0)); // 5e83b8: push esi
        R.call(0x5e5df0, { n: 0, thisEcx: false, calleeClean: false }); // 5e83b9: call 0x5e5df0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((0xaebe04) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5e83be: mov cx, word ptr [0xaebe04]
        R.push(0x0); // 5e83c5: push 0
        R.push((R.ecx >>> 0)); // 5e83c7: push ecx
        R.push(0x210); // 5e83c8: push 0x210
        R.edx = (((R.edi + -0x2) | 0)) | 0; // 5e83cd: lea edx, [edi - 2]
        R.push(0x108); // 5e83d0: push 0x108
        R.push((R.edx >>> 0)); // 5e83d5: push edx
        R.eax = (((R.esi + 0x2) | 0)) | 0; // 5e83d6: lea eax, [esi + 2]
        R.push(0xf4); // 5e83d9: push 0xf4
        R.push((R.eax >>> 0)); // 5e83de: push eax
        R.call(0x5e5df0, { n: 0, thisEcx: false, calleeClean: false }); // 5e83df: call 0x5e5df0
        R.ecx = (R.m.u32(((R.esp + 0xb8) | 0) >>> 0)) | 0; // 5e83e4: mov ecx, dword ptr [esp + 0xb8]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xae3184) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5e83eb: mov dx, word ptr [0xae3184]
        R.push(0xffffffff); // 5e83f2: push -1
        R.push((R.ecx >>> 0)); // 5e83f4: push ecx
        R.push((R.edx >>> 0)); // 5e83f5: push edx
        R.push(0x1); // 5e83f6: push 1
        R.push(0x9); // 5e83f8: push 9
        R.eax = (((R.edi + -0xa) | 0)) | 0; // 5e83fa: lea eax, [edi - 0xa]
        R.push(0x108); // 5e83fd: push 0x108
        R.push((R.eax >>> 0)); // 5e8402: push eax
        R.ecx = (((R.esi + 0xa) | 0)) | 0; // 5e8403: lea ecx, [esi + 0xa]
        R.push(0xf4); // 5e8406: push 0xf4
        R.push((R.ecx >>> 0)); // 5e840b: push ecx
        R.call(0x5e6d80, { n: 23, thisEcx: false, calleeClean: false }); // 5e840c: call 0x5e6d80
        R.edx = (R.m.u32(((R.esp + 0xe0) | 0) >>> 0)) | 0; // 5e8411: mov edx, dword ptr [esp + 0xe0]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((0xae3184) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5e8418: mov ax, word ptr [0xae3184]
        R.esp = (R.add((R.esp >>> 0), 0x5c, 32)) | 0; // 5e841e: add esp, 0x5c
        R.ecx = (((R.edi + -0xc) | 0)) | 0; // 5e8421: lea ecx, [edi - 0xc]
        R.push(0xffffffff); // 5e8424: push -1
        R.push((R.edx >>> 0)); // 5e8426: push edx
        R.push((R.eax >>> 0)); // 5e8427: push eax
        R.push(0x1); // 5e8428: push 1
        R.push(0x10c); // 5e842a: push 0x10c
        R.push(0x13b); // 5e842f: push 0x13b
        R.push((R.ecx >>> 0)); // 5e8434: push ecx
        R.edx = (((R.esi + 0xc) | 0)) | 0; // 5e8435: lea edx, [esi + 0xc]
        R.push(0x10a); // 5e8438: push 0x10a
        R.push((R.edx >>> 0)); // 5e843d: push edx
        R.call(0x5e6d80, { n: 9, thisEcx: false, calleeClean: false }); // 5e843e: call 0x5e6d80
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5e8443: add esp, 0x24
        R.eax = (((R.esp + 0x34) | 0)) | 0; // 5e8446: lea eax, [esp + 0x34]
        R.push(0x990f7c); // 5e844a: push 0x990f7c
        R.push((R.eax >>> 0)); // 5e844f: push eax
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 5e8450: call 0x66f4e0
        R.eax = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 5e8455: mov eax, dword ptr [esp + 0x30]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5e8459: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5e845c: test eax, eax
        R.push(0x0); // 5e845e: push 0
        if (R.zf) { pc = 0x5e84a6; continue; } // 5e8460: je 0x5e84a6
        pc = 0x5e8462; continue;
      case 0x5e8462:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((0xae317e) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5e8462: mov cx, word ptr [0xae317e]
        R.ebp = (((R.ebx + 0x4a) | 0)) | 0; // 5e8469: lea ebp, [ebx + 0x4a]
        R.push((R.ecx >>> 0)); // 5e846c: push ecx
        R.push(0x70); // 5e846d: push 0x70
        R.push(0x156); // 5e846f: push 0x156
        R.push((R.ebp >>> 0)); // 5e8474: push ebp
        R.push(0x13e); // 5e8475: push 0x13e
        R.push((R.ebx >>> 0)); // 5e847a: push ebx
        R.call(0x5e5df0, { n: 0, thisEcx: false, calleeClean: false }); // 5e847b: call 0x5e5df0
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((0xae3184) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5e8480: mov ax, word ptr [0xae3184]
        R.edx = (((R.esp + 0x50) | 0)) | 0; // 5e8486: lea edx, [esp + 0x50]
        R.push(0xffffffff); // 5e848a: push -1
        R.push((R.edx >>> 0)); // 5e848c: push edx
        R.push((R.eax >>> 0)); // 5e848d: push eax
        R.push(0x1); // 5e848e: push 1
        R.push(0xc); // 5e8490: push 0xc
        R.ebp = (R.add((R.ebp >>> 0), 0x2, 32)) | 0; // 5e8492: add ebp, 2
        R.push(0x158); // 5e8495: push 0x158
        R.push((R.ebp >>> 0)); // 5e849a: push ebp
        R.ecx = (((R.ebx + 0x2) | 0)) | 0; // 5e849b: lea ecx, [ebx + 2]
        R.push(0x140); // 5e849e: push 0x140
        R.push((R.ecx >>> 0)); // 5e84a3: push ecx
        pc = 0x5e84e3; continue; // 5e84a4: jmp 0x5e84e3
      case 0x5e84a6:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xae317e) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5e84a6: mov dx, word ptr [0xae317e]
        R.ebp = (((R.ebx + 0x4a) | 0)) | 0; // 5e84ad: lea ebp, [ebx + 0x4a]
        R.push((R.edx >>> 0)); // 5e84b0: push edx
        R.push(0x30); // 5e84b1: push 0x30
        R.push(0x156); // 5e84b3: push 0x156
        R.push((R.ebp >>> 0)); // 5e84b8: push ebp
        R.push(0x13e); // 5e84b9: push 0x13e
        R.push((R.ebx >>> 0)); // 5e84be: push ebx
        R.call(0x5e5df0, { n: 0, thisEcx: false, calleeClean: false }); // 5e84bf: call 0x5e5df0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((0xae3184) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5e84c4: mov cx, word ptr [0xae3184]
        R.eax = (((R.esp + 0x50) | 0)) | 0; // 5e84cb: lea eax, [esp + 0x50]
        R.push(0xffffffff); // 5e84cf: push -1
        R.push((R.eax >>> 0)); // 5e84d1: push eax
        R.push((R.ecx >>> 0)); // 5e84d2: push ecx
        R.push(0x1); // 5e84d3: push 1
        R.push(0xc); // 5e84d5: push 0xc
        R.push(0x156); // 5e84d7: push 0x156
        R.push((R.ebp >>> 0)); // 5e84dc: push ebp
        R.push(0x13e); // 5e84dd: push 0x13e
        R.push((R.ebx >>> 0)); // 5e84e2: push ebx
        pc = 0x5e84e3; continue;
      case 0x5e84e3:
        R.call(0x5e6d80, { n: 16, thisEcx: false, calleeClean: false }); // 5e84e3: call 0x5e6d80
        R.eax = (R.m.u32(((R.esp + 0xc8) | 0) >>> 0)) | 0; // 5e84e8: mov eax, dword ptr [esp + 0xc8]
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 5e84ef: xor ebp, ebp
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 5e84f1: add esp, 0x40
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 5e84f4: cmp eax, ebp
        if (R.zf) { pc = 0x5e85c4; continue; } // 5e84f6: je 0x5e85c4
        pc = 0x5e84fc; continue;
      case 0x5e84fc:
        R.push(0xad9c64); // 5e84fc: push 0xad9c64
        R.edx = (((R.esp + 0x38) | 0)) | 0; // 5e8501: lea edx, [esp + 0x38]
        R.push(0x9cda80); // 5e8505: push 0x9cda80
        R.push((R.edx >>> 0)); // 5e850a: push edx
        R.call(0x66f4e0, { n: 3, thisEcx: false, calleeClean: false }); // 5e850b: call 0x66f4e0
        R.eax = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 5e8510: mov eax, dword ptr [esp + 0x30]
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 5e8514: add esp, 0xc
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 5e8517: cmp eax, ebp
        R.push((R.ebp >>> 0)); // 5e8519: push ebp
        if (R.zf) { pc = 0x5e8572; continue; } // 5e851a: je 0x5e8572
        pc = 0x5e851c; continue;
      case 0x5e851c:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((0xae317e) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5e851c: mov ax, word ptr [0xae317e]
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 5e8522: mov ecx, dword ptr [esp + 0x20]
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 5e8526: mov edx, dword ptr [esp + 0x1c]
        R.push((R.eax >>> 0)); // 5e852a: push eax
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 5e852b: mov eax, dword ptr [esp + 0x1c]
        R.push(0x70); // 5e852f: push 0x70
        R.push((R.ecx >>> 0)); // 5e8531: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 5e8532: mov ecx, dword ptr [esp + 0x20]
        R.push((R.edx >>> 0)); // 5e8536: push edx
        R.push((R.eax >>> 0)); // 5e8537: push eax
        R.push((R.ecx >>> 0)); // 5e8538: push ecx
        R.call(0x5e5df0, { n: 0, thisEcx: false, calleeClean: false }); // 5e8539: call 0x5e5df0
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((0xae3184) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5e853e: mov ax, word ptr [0xae3184]
        R.ecx = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 5e8544: mov ecx, dword ptr [esp + 0x38]
        R.edx = (((R.esp + 0x50) | 0)) | 0; // 5e8548: lea edx, [esp + 0x50]
        R.push(0xffffffff); // 5e854c: push -1
        R.push((R.edx >>> 0)); // 5e854e: push edx
        R.edx = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 5e854f: mov edx, dword ptr [esp + 0x3c]
        R.push((R.eax >>> 0)); // 5e8553: push eax
        R.eax = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 5e8554: mov eax, dword ptr [esp + 0x3c]
        R.push(0x1); // 5e8558: push 1
        R.ecx = (R.add((R.ecx >>> 0), 0x2, 32)) | 0; // 5e855a: add ecx, 2
        R.push(0xc); // 5e855d: push 0xc
        R.push((R.ecx >>> 0)); // 5e855f: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 5e8560: mov ecx, dword ptr [esp + 0x44]
        R.edx = (R.add((R.edx >>> 0), 0x2, 32)) | 0; // 5e8564: add edx, 2
        R.eax = (R.add((R.eax >>> 0), 0x2, 32)) | 0; // 5e8567: add eax, 2
        R.push((R.edx >>> 0)); // 5e856a: push edx
        R.ecx = (R.add((R.ecx >>> 0), 0x2, 32)) | 0; // 5e856b: add ecx, 2
        R.push((R.eax >>> 0)); // 5e856e: push eax
        R.push((R.ecx >>> 0)); // 5e856f: push ecx
        pc = 0x5e85bc; continue; // 5e8570: jmp 0x5e85bc
      case 0x5e8572:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xae317e) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5e8572: mov dx, word ptr [0xae317e]
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 5e8579: mov eax, dword ptr [esp + 0x20]
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 5e857d: mov ecx, dword ptr [esp + 0x1c]
        R.push((R.edx >>> 0)); // 5e8581: push edx
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 5e8582: mov edx, dword ptr [esp + 0x1c]
        R.push(0x30); // 5e8586: push 0x30
        R.push((R.eax >>> 0)); // 5e8588: push eax
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 5e8589: mov eax, dword ptr [esp + 0x20]
        R.push((R.ecx >>> 0)); // 5e858d: push ecx
        R.push((R.edx >>> 0)); // 5e858e: push edx
        R.push((R.eax >>> 0)); // 5e858f: push eax
        R.call(0x5e5df0, { n: 0, thisEcx: false, calleeClean: false }); // 5e8590: call 0x5e5df0
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xae3184) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5e8595: mov dx, word ptr [0xae3184]
        R.eax = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 5e859c: mov eax, dword ptr [esp + 0x38]
        R.ecx = (((R.esp + 0x50) | 0)) | 0; // 5e85a0: lea ecx, [esp + 0x50]
        R.push(0xffffffff); // 5e85a4: push -1
        R.push((R.ecx >>> 0)); // 5e85a6: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 5e85a7: mov ecx, dword ptr [esp + 0x3c]
        R.push((R.edx >>> 0)); // 5e85ab: push edx
        R.edx = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 5e85ac: mov edx, dword ptr [esp + 0x3c]
        R.push(0x1); // 5e85b0: push 1
        R.push(0xc); // 5e85b2: push 0xc
        R.push((R.eax >>> 0)); // 5e85b4: push eax
        R.eax = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 5e85b5: mov eax, dword ptr [esp + 0x44]
        R.push((R.ecx >>> 0)); // 5e85b9: push ecx
        R.push((R.edx >>> 0)); // 5e85ba: push edx
        R.push((R.eax >>> 0)); // 5e85bb: push eax
        pc = 0x5e85bc; continue;
      case 0x5e85bc:
        R.call(0x5e6d80, { n: 16, thisEcx: false, calleeClean: false }); // 5e85bc: call 0x5e6d80
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 5e85c1: add esp, 0x40
        pc = 0x5e85c4; continue;
      case 0x5e85c4:
        R.push(0x165); // 5e85c4: push 0x165
        R.push((R.edi >>> 0)); // 5e85c9: push edi
        R.push(0xf2); // 5e85ca: push 0xf2
        R.push((R.esi >>> 0)); // 5e85cf: push esi
        R.call(0x5e2eb0, { n: 4, thisEcx: false, calleeClean: false }); // 5e85d0: call 0x5e2eb0
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 5e85d5: add esp, 0x10
        R.m.w32(((0xaebe10) | 0) >>> 0, (R.ebp >>> 0)); // 5e85d8: mov dword ptr [0xaebe10], ebp
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.ebp >>> 0)); // 5e85de: mov dword ptr [esp + 0x20], ebp
        pc = 0x5e85e2; continue;
      case 0x5e85e2:
        R.call(0x68d520, { n: 0, thisEcx: false, calleeClean: false }); // 5e85e2: call 0x68d520
        R.eax = (R.m.u32(((0xb67a20) | 0) >>> 0)) | 0; // 5e85e7: mov eax, dword ptr [0xb67a20]
        R.ecx = (R.m.u32(((0xb67a14) | 0) >>> 0)) | 0; // 5e85ec: mov ecx, dword ptr [0xb67a14]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 5e85f2: cmp eax, ebx
        if (R.cL) { pc = 0x5e8639; continue; } // 5e85f4: jl 0x5e8639
        pc = 0x5e85f6; continue;
      case 0x5e85f6:
        R.sub((R.ecx >>> 0), 0x13e, 32); // 5e85f6: cmp ecx, 0x13e
        if (R.cL) { pc = 0x5e8639; continue; } // 5e85fc: jl 0x5e8639
        pc = 0x5e85fe; continue;
      case 0x5e85fe:
        R.edx = (((R.ebx + 0x4a) | 0)) | 0; // 5e85fe: lea edx, [ebx + 0x4a]
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 5e8601: cmp eax, edx
        if (!R.cLE) { pc = 0x5e8639; continue; } // 5e8603: jg 0x5e8639
        pc = 0x5e8605; continue;
      case 0x5e8605:
        R.sub((R.ecx >>> 0), 0x156, 32); // 5e8605: cmp ecx, 0x156
        if (!R.cLE) { pc = 0x5e8639; continue; } // 5e860b: jg 0x5e8639
        pc = 0x5e860d; continue;
      case 0x5e860d:
        R.ebp = (R.m.u32(((0x9cd804) | 0) >>> 0)) | 0; // 5e860d: mov ebp, dword ptr [0x9cd804]
        R.edx = (0x2) | 0; // 5e8613: mov edx, 2
        R.sub((R.ebp >>> 0), (R.edx >>> 0), 32); // 5e8618: cmp ebp, edx
        if (R.zf) { pc = 0x5e86bd; continue; } // 5e861a: je 0x5e86bd
        pc = 0x5e8620; continue;
      case 0x5e8620:
        R.ebp = (0x585ab2) | 0; // 5e8620: mov ebp, dword ptr [0x9671c0]
        R.push(0x0); // 5e8626: push 0
        R.m.w32(((0x9cd804) | 0) >>> 0, (R.edx >>> 0)); // 5e8628: mov dword ptr [0x9cd804], edx
        R.callInd((R.ebp >>> 0)); // 5e862e: call ebp
        R.ecx = (R.m.u32(((0xaebe20) | 0) >>> 0)) | 0; // 5e8630: mov ecx, dword ptr [0xaebe20]
        R.push((R.ecx >>> 0)); // 5e8636: push ecx
        pc = 0x5e86a8; continue; // 5e8637: jmp 0x5e86a8
      case 0x5e8639:
        R.edx = (R.m.u32(((R.esp + 0x88) | 0) >>> 0)) | 0; // 5e8639: mov edx, dword ptr [esp + 0x88]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 5e8640: test edx, edx
        if (R.zf) { pc = 0x5e8684; continue; } // 5e8642: je 0x5e8684
        pc = 0x5e8644; continue;
      case 0x5e8644:
        R.sub((R.eax >>> 0), R.m.u32(((R.esp + 0x10) | 0) >>> 0), 32); // 5e8644: cmp eax, dword ptr [esp + 0x10]
        if (R.cL) { pc = 0x5e8684; continue; } // 5e8648: jl 0x5e8684
        pc = 0x5e864a; continue;
      case 0x5e864a:
        R.sub((R.ecx >>> 0), R.m.u32(((R.esp + 0x14) | 0) >>> 0), 32); // 5e864a: cmp ecx, dword ptr [esp + 0x14]
        if (R.cL) { pc = 0x5e8684; continue; } // 5e864e: jl 0x5e8684
        pc = 0x5e8650; continue;
      case 0x5e8650:
        R.sub((R.eax >>> 0), R.m.u32(((R.esp + 0x18) | 0) >>> 0), 32); // 5e8650: cmp eax, dword ptr [esp + 0x18]
        if (!R.cLE) { pc = 0x5e8684; continue; } // 5e8654: jg 0x5e8684
        pc = 0x5e8656; continue;
      case 0x5e8656:
        R.sub((R.ecx >>> 0), R.m.u32(((R.esp + 0x1c) | 0) >>> 0), 32); // 5e8656: cmp ecx, dword ptr [esp + 0x1c]
        if (!R.cLE) { pc = 0x5e8684; continue; } // 5e865a: jg 0x5e8684
        pc = 0x5e865c; continue;
      case 0x5e865c:
        R.ebp = (R.m.u32(((0x9cd804) | 0) >>> 0)) | 0; // 5e865c: mov ebp, dword ptr [0x9cd804]
        R.edx = (0x2) | 0; // 5e8662: mov edx, 2
        R.sub((R.ebp >>> 0), (R.edx >>> 0), 32); // 5e8667: cmp ebp, edx
        if (R.zf) { pc = 0x5e86bd; continue; } // 5e8669: je 0x5e86bd
        pc = 0x5e866b; continue;
      case 0x5e866b:
        R.ebp = (0x585ab2) | 0; // 5e866b: mov ebp, dword ptr [0x9671c0]
        R.push(0x0); // 5e8671: push 0
        R.m.w32(((0x9cd804) | 0) >>> 0, (R.edx >>> 0)); // 5e8673: mov dword ptr [0x9cd804], edx
        R.callInd((R.ebp >>> 0)); // 5e8679: call ebp
        R.edx = (R.m.u32(((0xaebe20) | 0) >>> 0)) | 0; // 5e867b: mov edx, dword ptr [0xaebe20]
        R.push((R.edx >>> 0)); // 5e8681: push edx
        pc = 0x5e86a8; continue; // 5e8682: jmp 0x5e86a8
      case 0x5e8684:
        R.edx = (R.m.u32(((0x9cd804) | 0) >>> 0)) | 0; // 5e8684: mov edx, dword ptr [0x9cd804]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 5e868a: test edx, edx
        if (R.zf) { pc = 0x5e86bd; continue; } // 5e868c: je 0x5e86bd
        pc = 0x5e868e; continue;
      case 0x5e868e:
        R.ebp = (0x585ab2) | 0; // 5e868e: mov ebp, dword ptr [0x9671c0]
        R.push(0x0); // 5e8694: push 0
        R.m.w32(((0x9cd804) | 0) >>> 0, 0x0); // 5e8696: mov dword ptr [0x9cd804], 0
        R.callInd((R.ebp >>> 0)); // 5e86a0: call ebp
        R.eax = (R.m.u32(((0xaebe24) | 0) >>> 0)) | 0; // 5e86a2: mov eax, dword ptr [0xaebe24]
        R.push((R.eax >>> 0)); // 5e86a7: push eax
        pc = 0x5e86a8; continue;
      case 0x5e86a8:
        R.api('user32.dll!SetCursor'); // 5e86a8: call dword ptr [0x9671bc]
        R.push(0x1); // 5e86ae: push 1
        R.callInd((R.ebp >>> 0)); // 5e86b0: call ebp
        R.eax = (R.m.u32(((0xb67a20) | 0) >>> 0)) | 0; // 5e86b2: mov eax, dword ptr [0xb67a20]
        R.ecx = (R.m.u32(((0xb67a14) | 0) >>> 0)) | 0; // 5e86b7: mov ecx, dword ptr [0xb67a14]
        pc = 0x5e86bd; continue;
      case 0x5e86bd:
        R.edx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 5e86bd: mov edx, dword ptr [esp + 0x28]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 5e86c1: test edx, edx
        R.edx = (R.m.u32(((0xb67a34) | 0) >>> 0)) | 0; // 5e86c3: mov edx, dword ptr [0xb67a34]
        if (!R.zf) { pc = 0x5e86f4; continue; } // 5e86c9: jne 0x5e86f4
        pc = 0x5e86cb; continue;
      case 0x5e86cb:
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 5e86cb: test edx, edx
        if (R.zf) { pc = 0x5e8727; continue; } // 5e86cd: je 0x5e8727
        pc = 0x5e86cf; continue;
      case 0x5e86cf:
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 5e86cf: cmp eax, ebx
        if (R.cL) { pc = 0x5e8727; continue; } // 5e86d1: jl 0x5e8727
        pc = 0x5e86d3; continue;
      case 0x5e86d3:
        R.sub((R.ecx >>> 0), 0x13e, 32); // 5e86d3: cmp ecx, 0x13e
        if (R.cL) { pc = 0x5e8727; continue; } // 5e86d9: jl 0x5e8727
        pc = 0x5e86db; continue;
      case 0x5e86db:
        R.ebp = (((R.ebx + 0x4a) | 0)) | 0; // 5e86db: lea ebp, [ebx + 0x4a]
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 5e86de: cmp eax, ebp
        if (!R.cLE) { pc = 0x5e8727; continue; } // 5e86e0: jg 0x5e8727
        pc = 0x5e86e2; continue;
      case 0x5e86e2:
        R.sub((R.ecx >>> 0), 0x156, 32); // 5e86e2: cmp ecx, 0x156
        if (!R.cLE) { pc = 0x5e8727; continue; } // 5e86e8: jg 0x5e8727
        pc = 0x5e86ea; continue;
      case 0x5e86ea:
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, 0x1); // 5e86ea: mov dword ptr [esp + 0x28], 1
        pc = 0x5e871f; continue; // 5e86f2: jmp 0x5e871f
      case 0x5e86f4:
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 5e86f4: test edx, edx
        if (!R.zf) { pc = 0x5e8727; continue; } // 5e86f6: jne 0x5e8727
        pc = 0x5e86f8; continue;
      case 0x5e86f8:
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 5e86f8: cmp eax, ebx
        if (R.cL) { pc = 0x5e8717; continue; } // 5e86fa: jl 0x5e8717
        pc = 0x5e86fc; continue;
      case 0x5e86fc:
        R.sub((R.ecx >>> 0), 0x13e, 32); // 5e86fc: cmp ecx, 0x13e
        if (R.cL) { pc = 0x5e8717; continue; } // 5e8702: jl 0x5e8717
        pc = 0x5e8704; continue;
      case 0x5e8704:
        R.ebp = (((R.ebx + 0x4a) | 0)) | 0; // 5e8704: lea ebp, [ebx + 0x4a]
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 5e8707: cmp eax, ebp
        if (!R.cLE) { pc = 0x5e8717; continue; } // 5e8709: jg 0x5e8717
        pc = 0x5e870b; continue;
      case 0x5e870b:
        R.sub((R.ecx >>> 0), 0x156, 32); // 5e870b: cmp ecx, 0x156
        if (R.cLE) { pc = 0x5e87d9; continue; } // 5e8711: jle 0x5e87d9
        pc = 0x5e8717; continue;
      case 0x5e8717:
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, 0x0); // 5e8717: mov dword ptr [esp + 0x28], 0
        pc = 0x5e871f; continue;
      case 0x5e871f:
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, 0x1); // 5e871f: mov dword ptr [esp + 0x20], 1
        pc = 0x5e8727; continue;
      case 0x5e8727:
        R.ebp = (R.m.u32(((R.esp + 0x88) | 0) >>> 0)) | 0; // 5e8727: mov ebp, dword ptr [esp + 0x88]
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 5e872e: test ebp, ebp
        if (R.zf) { pc = 0x5e879b; continue; } // 5e8730: je 0x5e879b
        pc = 0x5e8732; continue;
      case 0x5e8732:
        R.ebp = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 5e8732: mov ebp, dword ptr [esp + 0x24]
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 5e8736: test ebp, ebp
        if (!R.zf) { pc = 0x5e876d; continue; } // 5e8738: jne 0x5e876d
        pc = 0x5e873a; continue;
      case 0x5e873a:
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 5e873a: test edx, edx
        if (R.zf) { pc = 0x5e8765; continue; } // 5e873c: je 0x5e8765
        pc = 0x5e873e; continue;
      case 0x5e873e:
        R.sub((R.eax >>> 0), R.m.u32(((R.esp + 0x10) | 0) >>> 0), 32); // 5e873e: cmp eax, dword ptr [esp + 0x10]
        if (R.cL) { pc = 0x5e8765; continue; } // 5e8742: jl 0x5e8765
        pc = 0x5e8744; continue;
      case 0x5e8744:
        R.sub((R.ecx >>> 0), R.m.u32(((R.esp + 0x14) | 0) >>> 0), 32); // 5e8744: cmp ecx, dword ptr [esp + 0x14]
        if (R.cL) { pc = 0x5e8765; continue; } // 5e8748: jl 0x5e8765
        pc = 0x5e874a; continue;
      case 0x5e874a:
        R.sub((R.eax >>> 0), R.m.u32(((R.esp + 0x18) | 0) >>> 0), 32); // 5e874a: cmp eax, dword ptr [esp + 0x18]
        if (!R.cLE) { pc = 0x5e8765; continue; } // 5e874e: jg 0x5e8765
        pc = 0x5e8750; continue;
      case 0x5e8750:
        R.sub((R.ecx >>> 0), R.m.u32(((R.esp + 0x1c) | 0) >>> 0), 32); // 5e8750: cmp ecx, dword ptr [esp + 0x1c]
        if (!R.cLE) { pc = 0x5e8765; continue; } // 5e8754: jg 0x5e8765
        pc = 0x5e8756; continue;
      case 0x5e8756:
        R.eax = (0x1) | 0; // 5e8756: mov eax, 1
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.eax >>> 0)); // 5e875b: mov dword ptr [esp + 0x24], eax
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 5e875f: mov dword ptr [esp + 0x20], eax
        pc = 0x5e87a4; continue; // 5e8763: jmp 0x5e87a4
      case 0x5e8765:
        R.ebp = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 5e8765: mov ebp, dword ptr [esp + 0x24]
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 5e8769: test ebp, ebp
        if (R.zf) { pc = 0x5e879b; continue; } // 5e876b: je 0x5e879b
        pc = 0x5e876d; continue;
      case 0x5e876d:
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 5e876d: test edx, edx
        if (!R.zf) { pc = 0x5e879b; continue; } // 5e876f: jne 0x5e879b
        pc = 0x5e8771; continue;
      case 0x5e8771:
        R.sub((R.eax >>> 0), R.m.u32(((R.esp + 0x10) | 0) >>> 0), 32); // 5e8771: cmp eax, dword ptr [esp + 0x10]
        if (R.cL) { pc = 0x5e8789; continue; } // 5e8775: jl 0x5e8789
        pc = 0x5e8777; continue;
      case 0x5e8777:
        R.sub((R.ecx >>> 0), R.m.u32(((R.esp + 0x14) | 0) >>> 0), 32); // 5e8777: cmp ecx, dword ptr [esp + 0x14]
        if (R.cL) { pc = 0x5e8789; continue; } // 5e877b: jl 0x5e8789
        pc = 0x5e877d; continue;
      case 0x5e877d:
        R.sub((R.eax >>> 0), R.m.u32(((R.esp + 0x18) | 0) >>> 0), 32); // 5e877d: cmp eax, dword ptr [esp + 0x18]
        if (!R.cLE) { pc = 0x5e8789; continue; } // 5e8781: jg 0x5e8789
        pc = 0x5e8783; continue;
      case 0x5e8783:
        R.sub((R.ecx >>> 0), R.m.u32(((R.esp + 0x1c) | 0) >>> 0), 32); // 5e8783: cmp ecx, dword ptr [esp + 0x1c]
        if (R.cLE) { pc = 0x5e87be; continue; } // 5e8787: jle 0x5e87be
        pc = 0x5e8789; continue;
      case 0x5e8789:
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, 0x0); // 5e8789: mov dword ptr [esp + 0x24], 0
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, 0x1); // 5e8791: mov dword ptr [esp + 0x20], 1
        pc = 0x5e87a4; continue; // 5e8799: jmp 0x5e87a4
      case 0x5e879b:
        R.sub(R.m.u32(((0xb67a04) | 0) >>> 0), 0xd, 32); // 5e879b: cmp dword ptr [0xb67a04], 0xd
        if (R.zf) { pc = 0x5e87cf; continue; } // 5e87a2: je 0x5e87cf
        pc = 0x5e87a4; continue;
      case 0x5e87a4:
        R.eax = (R.m.u32(((0xaebe10) | 0) >>> 0)) | 0; // 5e87a4: mov eax, dword ptr [0xaebe10]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5e87a9: test eax, eax
        if (R.zf) { pc = 0x5e8396; continue; } // 5e87ab: je 0x5e8396
        pc = 0x5e87b1; continue;
      case 0x5e87b1:
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, 0x1); // 5e87b1: mov dword ptr [esp + 0x20], 1
        pc = 0x5e8396; continue; // 5e87b9: jmp 0x5e8396
      case 0x5e87be:
        R.call(0x5cc7d0, { n: 0, thisEcx: false, calleeClean: false }); // 5e87be: call 0x5cc7d0
        R.call(0x5a8f60, { n: 0, thisEcx: false, calleeClean: false }); // 5e87c3: call 0x5a8f60
        R.push(0xffffffff); // 5e87c8: push -1
        throw new Error('C++-undtagelse (0x945934)'); // 5e87ca: call 0x945934
        pc = 0x5e87cf; continue;
      case 0x5e87cf:
        R.m.w32(((0xb67a04) | 0) >>> 0, 0x0); // 5e87cf: mov dword ptr [0xb67a04], 0
        pc = 0x5e87d9; continue;
      case 0x5e87d9:
        R.ebx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 5e87d9: mov ebx, dword ptr [esp + 0x2c]
        R.eax = (R.m.u32(((0x9cd804) | 0) >>> 0)) | 0; // 5e87dd: mov eax, dword ptr [0x9cd804]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 5e87e2: cmp eax, ebx
        if (R.zf) { pc = 0x5e8825; continue; } // 5e87e4: je 0x5e8825
        pc = 0x5e87e6; continue;
      case 0x5e87e6:
        R.ebp = (0x585ab2) | 0; // 5e87e6: mov ebp, dword ptr [0x9671c0]
        R.push(0x0); // 5e87ec: push 0
        R.m.w32(((0x9cd804) | 0) >>> 0, (R.ebx >>> 0)); // 5e87ee: mov dword ptr [0x9cd804], ebx
        R.callInd((R.ebp >>> 0)); // 5e87f4: call ebp
        R.eax = ((R.ebx >>> 0)) | 0; // 5e87f6: mov eax, ebx
        R.eax = (R.sub((R.eax >>> 0), 0x0, 32)) | 0; // 5e87f8: sub eax, 0
        if (R.zf) { pc = 0x5e8815; continue; } // 5e87fb: je 0x5e8815
        pc = 0x5e87fd; continue;
      case 0x5e87fd:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 5e87fd: dec eax
        if (R.zf) { pc = 0x5e880c; continue; } // 5e87fe: je 0x5e880c
        pc = 0x5e8800; continue;
      case 0x5e8800:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 5e8800: dec eax
        if (!R.zf) { pc = 0x5e8821; continue; } // 5e8801: jne 0x5e8821
        pc = 0x5e8803; continue;
      case 0x5e8803:
        R.ecx = (R.m.u32(((0xaebe20) | 0) >>> 0)) | 0; // 5e8803: mov ecx, dword ptr [0xaebe20]
        R.push((R.ecx >>> 0)); // 5e8809: push ecx
        pc = 0x5e881b; continue; // 5e880a: jmp 0x5e881b
      case 0x5e880c:
        R.edx = (R.m.u32(((0xaebe1c) | 0) >>> 0)) | 0; // 5e880c: mov edx, dword ptr [0xaebe1c]
        R.push((R.edx >>> 0)); // 5e8812: push edx
        pc = 0x5e881b; continue; // 5e8813: jmp 0x5e881b
      case 0x5e8815:
        R.eax = (R.m.u32(((0xaebe24) | 0) >>> 0)) | 0; // 5e8815: mov eax, dword ptr [0xaebe24]
        R.push((R.eax >>> 0)); // 5e881a: push eax
        pc = 0x5e881b; continue;
      case 0x5e881b:
        R.api('user32.dll!SetCursor'); // 5e881b: call dword ptr [0x9671bc]
        pc = 0x5e8821; continue;
      case 0x5e8821:
        R.push(0x1); // 5e8821: push 1
        R.callInd((R.ebp >>> 0)); // 5e8823: call ebp
        pc = 0x5e8825; continue;
      case 0x5e8825:
        R.ebx = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 5e8825: mov ebx, dword ptr [esp + 0x30]
        R.push((R.ebx >>> 0)); // 5e8829: push ebx
        R.push(0xf2); // 5e882a: push 0xf2
        R.push((R.esi >>> 0)); // 5e882f: push esi
        R.call(0x5e3fd0, { n: 0, thisEcx: false, calleeClean: false }); // 5e8830: call 0x5e3fd0
        R.push(0x165); // 5e8835: push 0x165
        R.push((R.edi >>> 0)); // 5e883a: push edi
        R.push(0xf2); // 5e883b: push 0xf2
        R.push((R.esi >>> 0)); // 5e8840: push esi
        R.call(0x5e2eb0, { n: 7, thisEcx: false, calleeClean: false }); // 5e8841: call 0x5e2eb0
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 5e8846: xor esi, esi
        R.esp = (R.add((R.esp >>> 0), 0x1c, 32)) | 0; // 5e8848: add esp, 0x1c
        R.sub((R.ebx >>> 0), (R.esi >>> 0), 32); // 5e884b: cmp ebx, esi
        if (R.zf) { pc = 0x5e886b; continue; } // 5e884d: je 0x5e886b
        pc = 0x5e884f; continue;
      case 0x5e884f:
        R.eax = (R.m.u32(((R.ebx + 0xc) | 0) >>> 0)) | 0; // 5e884f: mov eax, dword ptr [ebx + 0xc]
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 5e8852: cmp eax, esi
        if (R.zf) { pc = 0x5e8862; continue; } // 5e8854: je 0x5e8862
        pc = 0x5e8856; continue;
      case 0x5e8856:
        R.push((R.eax >>> 0)); // 5e8856: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 5e8857: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5e885c: add esp, 4
        R.m.w32(((R.ebx + 0xc) | 0) >>> 0, (R.esi >>> 0)); // 5e885f: mov dword ptr [ebx + 0xc], esi
        pc = 0x5e8862; continue;
      case 0x5e8862:
        R.push((R.ebx >>> 0)); // 5e8862: push ebx
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 5e8863: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5e8868: add esp, 4
        pc = 0x5e886b; continue;
      case 0x5e886b:
        R.m.w32(((0xb0be30) | 0) >>> 0, (R.esi >>> 0)); // 5e886b: mov dword ptr [0xb0be30], esi
        R.edi = (R.pop()) | 0; // 5e8871: pop edi
        R.esi = (R.pop()) | 0; // 5e8872: pop esi
        R.ebp = (R.pop()) | 0; // 5e8873: pop ebp
        R.ebx = (R.pop()) | 0; // 5e8874: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x6c, 32)) | 0; // 5e8875: add esp, 0x6c
        return R.ret(0); // 5e8878: ret 
      case 0x5e8879:
        R.ecx = (R.m.u32(((R.esp + 0x80) | 0) >>> 0)) | 0; // 5e8879: mov ecx, dword ptr [esp + 0x80]
        R.edx = (R.m.u32(((R.esp + 0x84) | 0) >>> 0)) | 0; // 5e8880: mov edx, dword ptr [esp + 0x84]
        R.eax = (R.m.u32(((0xb67a2c) | 0) >>> 0)) | 0; // 5e8887: mov eax, dword ptr [0xb67a2c]
        R.push((R.ebp >>> 0)); // 5e888c: push ebp
        R.push((R.ecx >>> 0)); // 5e888d: push ecx
        R.push((R.edx >>> 0)); // 5e888e: push edx
        R.push((R.eax >>> 0)); // 5e888f: push eax
        R.api('user32.dll!MessageBoxA'); // 5e8890: call dword ptr [0x9671d4]
        pc = 0x5e8896; continue;
      case 0x5e8896:
        R.edi = (R.pop()) | 0; // 5e8896: pop edi
        R.esi = (R.pop()) | 0; // 5e8897: pop esi
        R.ebp = (R.pop()) | 0; // 5e8898: pop ebp
        R.ebx = (R.pop()) | 0; // 5e8899: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x6c, 32)) | 0; // 5e889a: add esp, 0x6c
        return R.ret(0); // 5e889d: ret 
      default: throw new Error(`f_5e8290: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
