// 0x57c320 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t, 945501=2
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_57c320(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x57c320;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x57c320:
        R.esp = (R.sub((R.esp >>> 0), 0x20c, 32)) | 0; // 57c320: sub esp, 0x20c
        R.push((R.ebx >>> 0)); // 57c326: push ebx
        R.push((R.esi >>> 0)); // 57c327: push esi
        R.push((R.edi >>> 0)); // 57c328: push edi
        R.ebx = ((R.ebx & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 57c329: mov bl, 1
        R.push(0x5); // 57c32b: push 5
        R.edi = ((R.ecx >>> 0)) | 0; // 57c32d: mov edi, ecx
        R.push(0x10); // 57c32f: push 0x10
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 57c331: mov byte ptr [esp + 0x14], bl
        R.m.w8(((R.esp + 0x15) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 57c335: mov byte ptr [esp + 0x15], bl
        R.m.w8(((R.esp + 0x16) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 57c339: mov byte ptr [esp + 0x16], bl
        R.m.w8(((R.esp + 0x17) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 57c33d: mov byte ptr [esp + 0x17], bl
        R.call(0x945501, { n: 2, thisEcx: false, calleeClean: false }); // 57c341: call 0x945501
        R.esi = ((R.eax >>> 0)) | 0; // 57c346: mov esi, eax
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 57c348: add esp, 8
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 57c34b: test esi, esi
        if (!R.zf) { pc = 0x57c3b7; continue; } // 57c34d: jne 0x57c3b7
        pc = 0x57c34f; continue;
      case 0x57c34f:
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 57c34f: lea eax, [esp + 0x18]
        R.ecx = (((R.esp + 0x118) | 0)) | 0; // 57c353: lea ecx, [esp + 0x118]
        R.push((R.eax >>> 0)); // 57c35a: push eax
        R.push((R.ecx >>> 0)); // 57c35b: push ecx
        R.push((R.esi >>> 0)); // 57c35c: push esi
        R.push((R.esi >>> 0)); // 57c35d: push esi
        R.push(0x9c4638); // 57c35e: push 0x9c4638
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 57c363: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 57c368: add esp, 0x14
        R.edx = (((R.esp + 0x18) | 0)) | 0; // 57c36b: lea edx, [esp + 0x18]
        R.eax = (((R.esp + 0x118) | 0)) | 0; // 57c36f: lea eax, [esp + 0x118]
        R.push(0x3be); // 57c376: push 0x3be
        R.push((R.edx >>> 0)); // 57c37b: push edx
        R.push((R.eax >>> 0)); // 57c37c: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 57c37d: call 0x90d130
        R.push((R.eax >>> 0)); // 57c382: push eax
        R.push(0x9870e8); // 57c383: push 0x9870e8
        R.push(0xae24d0); // 57c388: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 57c38d: call 0x944c9f
        R.push((R.esi >>> 0)); // 57c392: push esi
        R.push(0xae24d0); // 57c393: push 0xae24d0
        R.push(0x9870e0); // 57c398: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 57c39d: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 57c3a2: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.esi >>> 0)); // 57c3a5: mov dword ptr [0xb67a34], esi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 57c3ab: xor eax, eax
        R.edi = (R.pop()) | 0; // 57c3ad: pop edi
        R.esi = (R.pop()) | 0; // 57c3ae: pop esi
        R.ebx = (R.pop()) | 0; // 57c3af: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x20c, 32)) | 0; // 57c3b0: add esp, 0x20c
        return R.ret(0); // 57c3b6: ret 
      case 0x57c3b7:
        R.ecx = (R.m.u32(((R.edi + 0xee) | 0) >>> 0)) | 0; // 57c3b7: mov ecx, dword ptr [edi + 0xee]
        R.m.w8(((R.esi + 0x4) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 57c3bd: mov byte ptr [esi + 4], bl
        R.m.w32(((R.esi) | 0) >>> 0, (R.ecx >>> 0)); // 57c3c0: mov dword ptr [esi], ecx
        R.edx = (R.m.u32(((R.edi + 0xf3) | 0) >>> 0)) | 0; // 57c3c2: mov edx, dword ptr [edi + 0xf3]
        R.m.w32(((R.esi + 0x5) | 0) >>> 0, (R.edx >>> 0)); // 57c3c8: mov dword ptr [esi + 5], edx
        R.m.w8(((R.esi + 0x9) | 0) >>> 0, 0x2); // 57c3cb: mov byte ptr [esi + 9], 2
        R.eax = (R.m.u32(((R.edi + 0xf8) | 0) >>> 0)) | 0; // 57c3cf: mov eax, dword ptr [edi + 0xf8]
        R.m.w8(((R.esi + 0xe) | 0) >>> 0, 0x3); // 57c3d5: mov byte ptr [esi + 0xe], 3
        R.m.w32(((R.esi + 0xa) | 0) >>> 0, (R.eax >>> 0)); // 57c3d9: mov dword ptr [esi + 0xa], eax
        R.ecx = (R.m.u32(((R.edi + 0xfd) | 0) >>> 0)) | 0; // 57c3dc: mov ecx, dword ptr [edi + 0xfd]
        R.push((R.ebp >>> 0)); // 57c3e2: push ebp
        R.m.w32(((R.esi + 0xf) | 0) >>> 0, (R.ecx >>> 0)); // 57c3e3: mov dword ptr [esi + 0xf], ecx
        R.m.w8(((R.esi + 0x13) | 0) >>> 0, 0x4); // 57c3e6: mov byte ptr [esi + 0x13], 4
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, 0x4); // 57c3ea: mov dword ptr [esp + 0x14], 4
        R.ebp = (((R.esi + 0x14) | 0)) | 0; // 57c3f2: lea ebp, [esi + 0x14]
        R.edi = (R.add((R.edi >>> 0), 0x102, 32)) | 0; // 57c3f5: add edi, 0x102
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, 0xc); // 57c3fb: mov dword ptr [esp + 0x18], 0xc
        pc = 0x57c403; continue;
      case 0x57c403:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 57c403: mov eax, dword ptr [esp + 0x14]
        R.push(0x4); // 57c407: push 4
        R.edx = R.eax < 0 ? -1 : 0; // 57c409: cdq 
        R.edx = (R.logic((R.edx >>> 0) & 0x3, 32)) | 0; // 57c40a: and edx, 3
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 57c40d: add eax, edx
        R.ebx = ((R.eax >>> 0)) | 0; // 57c40f: mov ebx, eax
        R.ebx = (R.sar((R.ebx >>> 0), 0x2, 32)) | 0; // 57c411: sar ebx, 2
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 57c414: inc bl
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 57c416: call 0x90cfc0
        R.edx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 57c41b: movsx edx, ax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 57c41e: add esp, 4
        R.sub(R.m.u8(((R.esp + R.edx + 0x10) | 0) >>> 0), ((R.ebx >>> 0) & 0xff), 8); // 57c421: cmp byte ptr [esp + edx + 0x10], bl
        if (R.cL) { pc = 0x57c43a; continue; } // 57c425: jl 0x57c43a
        pc = 0x57c427; continue;
      case 0x57c427:
        R.push(0x4); // 57c427: push 4
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 57c429: call 0x90cfc0
        R.ecx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 57c42e: movsx ecx, ax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 57c431: add esp, 4
        R.sub(R.m.u8(((R.esp + R.ecx + 0x10) | 0) >>> 0), ((R.ebx >>> 0) & 0xff), 8); // 57c434: cmp byte ptr [esp + ecx + 0x10], bl
        if (!R.cL) { pc = 0x57c427; continue; } // 57c438: jge 0x57c427
        pc = 0x57c43a; continue;
      case 0x57c43a:
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 57c43a: mov edx, dword ptr [edi]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 57c43c: mov cl, al
        R.m.w32(((R.ebp) | 0) >>> 0, (R.edx >>> 0)); // 57c43e: mov dword ptr [ebp], edx
        R.ebx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 57c441: mov ebx, dword ptr [esp + 0x14]
        R.edx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 57c445: movsx edx, ax
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 57c448: inc cl
        R.edi = (R.add((R.edi >>> 0), 0x5, 32)) | 0; // 57c44a: add edi, 5
        R.eax = (((R.esp + R.edx + 0x10) | 0)) | 0; // 57c44d: lea eax, [esp + edx + 0x10]
        R.m.w8(((R.ebp + 0x4) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 57c451: mov byte ptr [ebp + 4], cl
        R.ebp = (R.add((R.ebp >>> 0), 0x5, 32)) | 0; // 57c454: add ebp, 5
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax) | 0) >>> 0)) & 0xff) << 0)) | 0; // 57c457: mov cl, byte ptr [eax]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 57c459: inc cl
        R.ebx = (R.incdec((R.ebx >>> 0), 1, 32)) | 0; // 57c45b: inc ebx
        R.m.w8(((R.eax) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 57c45c: mov byte ptr [eax], cl
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 57c45e: mov eax, dword ptr [esp + 0x18]
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 57c462: dec eax
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ebx >>> 0)); // 57c463: mov dword ptr [esp + 0x14], ebx
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 57c467: mov dword ptr [esp + 0x18], eax
        if (!R.zf) { pc = 0x57c403; continue; } // 57c46b: jne 0x57c403
        pc = 0x57c46d; continue;
      case 0x57c46d:
        R.ebp = (R.pop()) | 0; // 57c46d: pop ebp
        R.eax = ((R.esi >>> 0)) | 0; // 57c46e: mov eax, esi
        R.edi = (R.pop()) | 0; // 57c470: pop edi
        R.esi = (R.pop()) | 0; // 57c471: pop esi
        R.ebx = (R.pop()) | 0; // 57c472: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x20c, 32)) | 0; // 57c473: add esp, 0x20c
        return R.ret(0); // 57c479: ret 
      default: throw new Error(`f_57c320: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
