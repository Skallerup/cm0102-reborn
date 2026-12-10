// 0x8c36b0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4cf5a0=1tc, 600a50=5, 8bf680=3tc, 8bfcb0=3tc, 8c1290=1tc, 8c6220=3tc, 8dda90=2tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_8c36b0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x8c36b0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x8c36b0:
        R.push((R.esi >>> 0)); // 8c36b0: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 8c36b1: mov esi, ecx
        R.ecx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 8c36b3: mov ecx, dword ptr [esp + 8]
        R.push((R.edi >>> 0)); // 8c36b7: push edi
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x2c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8c36b8: mov al, byte ptr [ecx + 0x2c]
        R.sub(((R.eax >>> 0) & 0xff), 0x11, 8); // 8c36bb: cmp al, 0x11
        if (R.zf) { pc = 0x8c38a7; continue; } // 8c36bd: je 0x8c38a7
        pc = 0x8c36c3; continue;
      case 0x8c36c3:
        R.sub(((R.eax >>> 0) & 0xff), 0x12, 8); // 8c36c3: cmp al, 0x12
        if (R.zf) { pc = 0x8c38a7; continue; } // 8c36c5: je 0x8c38a7
        pc = 0x8c36cb; continue;
      case 0x8c36cb:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8c36cb: mov al, byte ptr [ecx + 0x2e]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 8c36ce: inc al
        R.m.w8(((R.ecx + 0x2e) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 8c36d0: mov byte ptr [ecx + 0x2e], al
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 8c36d3: mov eax, dword ptr [esp + 0x10]
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 8c36d7: mov ecx, dword ptr [eax]
        R.eax = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 8c36d9: mov eax, dword ptr [esp + 0xc]
        R.sub((R.ecx >>> 0), R.m.u32(((R.eax + 0x8) | 0) >>> 0), 32); // 8c36dd: cmp ecx, dword ptr [eax + 8]
        if (!R.zf) { pc = 0x8c37b0; continue; } // 8c36e0: jne 0x8c37b0
        pc = 0x8c36e6; continue;
      case 0x8c36e6:
        R.edi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 8c36e6: mov edi, dword ptr [esp + 0x14]
        R.m.w8(((R.eax + 0x2c) | 0) >>> 0, 0x12); // 8c36ea: mov byte ptr [eax + 0x2c], 0x12
        R.sub(((R.edi >>> 0) & 0xffff), 0x8, 16); // 8c36ee: cmp di, 8
        if (!R.zf) { pc = 0x8c3709; continue; } // 8c36f2: jne 0x8c3709
        pc = 0x8c36f4; continue;
      case 0x8c36f4:
        R.edx = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 8c36f4: mov edx, dword ptr [esp + 0xc]
        R.push(0x0); // 8c36f8: push 0
        R.push(0x7); // 8c36fa: push 7
        R.push((R.edx >>> 0)); // 8c36fc: push edx
        R.ecx = ((R.esi >>> 0)) | 0; // 8c36fd: mov ecx, esi
        R.call(0x8c6220, { n: 3, thisEcx: true, calleeClean: true }); // 8c36ff: call 0x8c6220
        R.edi = (R.pop()) | 0; // 8c3704: pop edi
        R.esi = (R.pop()) | 0; // 8c3705: pop esi
        return R.ret(3); // 8c3706: ret 0xc
      case 0x8c3709:
        R.eax = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 8c3709: mov eax, dword ptr [esp + 0xc]
        R.eax = (R.m.u32(((R.eax + 0xc) | 0) >>> 0)) | 0; // 8c370d: mov eax, dword ptr [eax + 0xc]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 8c3710: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 8c3713: lea eax, [eax + ecx*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8c3716: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8c3719: mov eax, dword ptr [0xae23bc]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 8c371e: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 8c3721: push ecx
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8c3722: mov ecx, dword ptr [0xae1050]
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 8c3728: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c372d: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 8c372f: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x8c3774; continue; } // 8c3734: je 0x8c3774
        pc = 0x8c3736; continue;
      case 0x8c3736:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8c3736: mov dl, byte ptr [eax + 0x35]
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) & 0x3f, 8)) & 0xff) << 0)) | 0; // 8c3739: and dl, 0x3f
        R.sub(((R.edx >>> 0) & 0xff), 0x5, 8); // 8c373c: cmp dl, 5
        if (R.zf) { pc = 0x8c3774; continue; } // 8c373f: je 0x8c3774
        pc = 0x8c3741; continue;
      case 0x8c3741:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 8c3741: mov eax, dword ptr [eax + 4]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8c3744: mov edx, dword ptr [0xae23b4]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c374a: add edx, eax
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 8c374c: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 8c374f: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c3752: add ecx, eax
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 8c3754: lea eax, [edx + ecx*4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c3757: test eax, eax
        if (R.zf) { pc = 0x8c3774; continue; } // 8c3759: je 0x8c3774
        pc = 0x8c375b; continue;
      case 0x8c375b:
        R.push(0x0); // 8c375b: push 0
        R.push(0x0); // 8c375d: push 0
        R.push(0x1); // 8c375f: push 1
        R.push(0x0); // 8c3761: push 0
        R.push((R.eax >>> 0)); // 8c3763: push eax
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 8c3764: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 8c3769: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c376c: test eax, eax
        if (!R.zf) { pc = 0x8c388a; continue; } // 8c376e: jne 0x8c388a
        pc = 0x8c3774; continue;
      case 0x8c3774:
        R.eax = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 8c3774: mov eax, dword ptr [esp + 0xc]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8c3778: mov al, byte ptr [eax + 0x2e]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 8c377b: cmp al, 1
        if (R.cBE) { pc = 0x8c388a; continue; } // 8c377d: jbe 0x8c388a
        pc = 0x8c3783; continue;
      case 0x8c3783:
        R.eax = (R.logic((R.eax >>> 0) & 0xff, 32)) | 0; // 8c3783: and eax, 0xff
        R.eax = (R.shl((R.eax >>> 0), 0x1, 32)) | 0; // 8c3788: shl eax, 1
        R.push((R.eax >>> 0)); // 8c378a: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 8c378b: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8c3790: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c3793: test eax, eax
        if (R.zf) { pc = 0x8c388a; continue; } // 8c3795: je 0x8c388a
        pc = 0x8c379b; continue;
      case 0x8c379b:
        R.push(0x6); // 8c379b: push 6
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 8c379d: lea ecx, [esp + 0x10]
        R.push(0x0); // 8c37a1: push 0
        R.push((R.ecx >>> 0)); // 8c37a3: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 8c37a4: mov ecx, esi
        R.call(0x8bf680, { n: 3, thisEcx: true, calleeClean: true }); // 8c37a6: call 0x8bf680
        R.edi = (R.pop()) | 0; // 8c37ab: pop edi
        R.esi = (R.pop()) | 0; // 8c37ac: pop esi
        return R.ret(3); // 8c37ad: ret 0xc
      case 0x8c37b0:
        R.m.w8(((R.eax + 0x2c) | 0) >>> 0, 0x11); // 8c37b0: mov byte ptr [eax + 0x2c], 0x11
        R.eax = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 8c37b4: mov eax, dword ptr [esp + 0xc]
        R.push((R.eax >>> 0)); // 8c37b8: push eax
        R.ecx = ((R.esi >>> 0)) | 0; // 8c37b9: mov ecx, esi
        R.call(0x8c1290, { n: 1, thisEcx: true, calleeClean: true }); // 8c37bb: call 0x8c1290
        R.ecx = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 8c37c0: mov ecx, dword ptr [esp + 0xc]
        R.edi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 8c37c4: mov edi, dword ptr [esp + 0x14]
        R.push(0x0); // 8c37c8: push 0
        R.push(0x0); // 8c37ca: push 0
        R.eax = (R.m.u32(((R.ecx + 0x8) | 0) >>> 0)) | 0; // 8c37cc: mov eax, dword ptr [ecx + 8]
        R.sub(((R.edi >>> 0) & 0xffff), 0x8, 16); // 8c37cf: cmp di, 8
        R.push(0x1); // 8c37d3: push 1
        R.push(0x0); // 8c37d5: push 0
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 8c37d7: lea edx, [eax + eax*8]
        if (!R.zf) { pc = 0x8c3839; continue; } // 8c37da: jne 0x8c3839
        pc = 0x8c37dc; continue;
      case 0x8c37dc:
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8c37dc: mov ecx, dword ptr [0xae23b4]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 8c37e2: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c37e5: add edx, eax
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c37e7: add ecx, eax
        R.edx = (((R.ecx + R.edx * 4) | 0)) | 0; // 8c37e9: lea edx, [ecx + edx*4]
        R.push((R.edx >>> 0)); // 8c37ec: push edx
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 8c37ed: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 8c37f2: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c37f5: test eax, eax
        if (!R.zf) { pc = 0x8c3824; continue; } // 8c37f7: jne 0x8c3824
        pc = 0x8c37f9; continue;
      case 0x8c37f9:
        R.ecx = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 8c37f9: mov ecx, dword ptr [esp + 0xc]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8c37fd: mov al, byte ptr [ecx + 0x2e]
        R.eax = (R.shl((R.eax >>> 0), 0x1, 32)) | 0; // 8c3800: shl eax, 1
        R.push((R.eax >>> 0)); // 8c3802: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 8c3803: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8c3808: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c380b: test eax, eax
        if (R.zf) { pc = 0x8c3824; continue; } // 8c380d: je 0x8c3824
        pc = 0x8c380f; continue;
      case 0x8c380f:
        R.push(0x6); // 8c380f: push 6
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 8c3811: lea edx, [esp + 0x10]
        R.push(0x0); // 8c3815: push 0
        R.push((R.edx >>> 0)); // 8c3817: push edx
        R.ecx = ((R.esi >>> 0)) | 0; // 8c3818: mov ecx, esi
        R.call(0x8bfcb0, { n: 3, thisEcx: true, calleeClean: true }); // 8c381a: call 0x8bfcb0
        R.edi = (R.pop()) | 0; // 8c381f: pop edi
        R.esi = (R.pop()) | 0; // 8c3820: pop esi
        return R.ret(3); // 8c3821: ret 0xc
      case 0x8c3824:
        R.eax = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 8c3824: mov eax, dword ptr [esp + 0xc]
        R.push(0x0); // 8c3828: push 0
        R.push(0x7); // 8c382a: push 7
        R.push((R.eax >>> 0)); // 8c382c: push eax
        R.ecx = ((R.esi >>> 0)) | 0; // 8c382d: mov ecx, esi
        R.call(0x8c6220, { n: 3, thisEcx: true, calleeClean: true }); // 8c382f: call 0x8c6220
        R.edi = (R.pop()) | 0; // 8c3834: pop edi
        R.esi = (R.pop()) | 0; // 8c3835: pop esi
        return R.ret(3); // 8c3836: ret 0xc
      case 0x8c3839:
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8c3839: mov ecx, dword ptr [0xae23b4]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 8c383f: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c3842: add edx, eax
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c3844: add ecx, eax
        R.edx = (((R.ecx + R.edx * 4) | 0)) | 0; // 8c3846: lea edx, [ecx + edx*4]
        R.push((R.edx >>> 0)); // 8c3849: push edx
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 8c384a: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 8c384f: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c3852: test eax, eax
        if (!R.zf) { pc = 0x8c388a; continue; } // 8c3854: jne 0x8c388a
        pc = 0x8c3856; continue;
      case 0x8c3856:
        R.eax = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 8c3856: mov eax, dword ptr [esp + 0xc]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8c385a: mov al, byte ptr [eax + 0x2e]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 8c385d: cmp al, 1
        if (R.cBE) { pc = 0x8c388a; continue; } // 8c385f: jbe 0x8c388a
        pc = 0x8c3861; continue;
      case 0x8c3861:
        R.eax = (R.logic((R.eax >>> 0) & 0xff, 32)) | 0; // 8c3861: and eax, 0xff
        R.eax = (R.shl((R.eax >>> 0), 0x1, 32)) | 0; // 8c3866: shl eax, 1
        R.push((R.eax >>> 0)); // 8c3868: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 8c3869: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8c386e: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c3871: test eax, eax
        if (R.zf) { pc = 0x8c388a; continue; } // 8c3873: je 0x8c388a
        pc = 0x8c3875; continue;
      case 0x8c3875:
        R.push(0x6); // 8c3875: push 6
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 8c3877: lea ecx, [esp + 0x10]
        R.push(0x0); // 8c387b: push 0
        R.push((R.ecx >>> 0)); // 8c387d: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 8c387e: mov ecx, esi
        R.call(0x8bfcb0, { n: 3, thisEcx: true, calleeClean: true }); // 8c3880: call 0x8bfcb0
        R.edi = (R.pop()) | 0; // 8c3885: pop edi
        R.esi = (R.pop()) | 0; // 8c3886: pop esi
        return R.ret(3); // 8c3887: ret 0xc
      case 0x8c388a:
        R.edx = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 8c388a: mov edx, dword ptr [esp + 0xc]
        R.push(0x0); // 8c388e: push 0
        R.push(0x7); // 8c3890: push 7
        R.push((R.edx >>> 0)); // 8c3892: push edx
        R.ecx = ((R.esi >>> 0)) | 0; // 8c3893: mov ecx, esi
        R.call(0x8c6220, { n: 3, thisEcx: true, calleeClean: true }); // 8c3895: call 0x8c6220
        R.eax = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 8c389a: mov eax, dword ptr [esp + 0xc]
        R.push((R.edi >>> 0)); // 8c389e: push edi
        R.push((R.eax >>> 0)); // 8c389f: push eax
        R.ecx = ((R.esi >>> 0)) | 0; // 8c38a0: mov ecx, esi
        R.call(0x8dda90, { n: 2, thisEcx: true, calleeClean: true }); // 8c38a2: call 0x8dda90
        pc = 0x8c38a7; continue;
      case 0x8c38a7:
        R.edi = (R.pop()) | 0; // 8c38a7: pop edi
        R.esi = (R.pop()) | 0; // 8c38a8: pop esi
        return R.ret(3); // 8c38a9: ret 0xc
      default: throw new Error(`f_8c36b0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
