// 0x6c4290 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 6ceb90=3tc, 6f0630=0t, 6f46b0=2tc, 7160e0=1tc, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6c4290(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6c4290;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6c4290:
        R.esp = (R.sub((R.esp >>> 0), 0x20c, 32)) | 0; // 6c4290: sub esp, 0x20c
        R.push((R.ebx >>> 0)); // 6c4296: push ebx
        R.push((R.ebp >>> 0)); // 6c4297: push ebp
        R.push((R.esi >>> 0)); // 6c4298: push esi
        R.push((R.edi >>> 0)); // 6c4299: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 6c429a: mov edi, ecx
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x8eae) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c429c: mov al, byte ptr [edi + 0x8eae]
        R.ebx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6c42a2: movsx ebx, al
        R.m.w8(((R.esp + 0x10) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6c42a5: mov byte ptr [esp + 0x10], al
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ebx >>> 0)); // 6c42a9: mov dword ptr [esp + 0x18], ebx
        R.eax = (((R.ebx + R.ebx * 2) | 0)) | 0; // 6c42ad: lea eax, [ebx + ebx*2]
        R.eax = (((R.eax + R.eax * 8) | 0)) | 0; // 6c42b0: lea eax, [eax + eax*8]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + R.eax * 2 + 0xf5c8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c42b3: mov cl, byte ptr [edi + eax*2 + 0xf5c8]
        R.eax = (((R.edi + R.eax * 2 + 0xf5c8) | 0)) | 0; // 6c42ba: lea eax, [edi + eax*2 + 0xf5c8]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6c42c1: inc cl
        R.m.w8(((R.eax) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6c42c3: mov byte ptr [eax], cl
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x8ea7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c42c5: mov al, byte ptr [edi + 0x8ea7]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c42cb: test al, al
        if (!R.cL) { pc = 0x6c42d6; continue; } // 6c42cd: jge 0x6c42d6
        pc = 0x6c42cf; continue;
      case 0x6c42cf:
        R.m.w8(((R.edi + 0x8ea7) | 0) >>> 0, 0x0); // 6c42cf: mov byte ptr [edi + 0x8ea7], 0
        pc = 0x6c42d6; continue;
      case 0x6c42d6:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x8ea7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c42d6: mov cl, byte ptr [edi + 0x8ea7]
        R.eax = ((R.eax & 0xffffff00) | (((0x8) & 0xff) << 0)) | 0; // 6c42dc: mov al, 8
        R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 6c42de: cmp cl, al
        if (R.cLE) { pc = 0x6c42e8; continue; } // 6c42e0: jle 0x6c42e8
        pc = 0x6c42e2; continue;
      case 0x6c42e2:
        R.m.w8(((R.edi + 0x8ea7) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6c42e2: mov byte ptr [edi + 0x8ea7], al
        pc = 0x6c42e8; continue;
      case 0x6c42e8:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x8ea8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c42e8: mov al, byte ptr [edi + 0x8ea8]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c42ee: test al, al
        if (!R.cL) { pc = 0x6c42fb; continue; } // 6c42f0: jge 0x6c42fb
        pc = 0x6c42f2; continue;
      case 0x6c42f2:
        R.m.w8(((R.edi + 0x8ea8) | 0) >>> 0, 0x0); // 6c42f2: mov byte ptr [edi + 0x8ea8], 0
        pc = 0x6c4306; continue; // 6c42f9: jmp 0x6c4306
      case 0x6c42fb:
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 6c42fb: cmp al, 0xb
        if (R.cLE) { pc = 0x6c4306; continue; } // 6c42fd: jle 0x6c4306
        pc = 0x6c42ff; continue;
      case 0x6c42ff:
        R.m.w8(((R.edi + 0x8ea8) | 0) >>> 0, 0xb); // 6c42ff: mov byte ptr [edi + 0x8ea8], 0xb
        pc = 0x6c4306; continue;
      case 0x6c4306:
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 6c4306: mov ecx, dword ptr [esp + 0x10]
        R.push(0x0); // 6c430a: push 0
        R.push(0x2); // 6c430c: push 2
        R.push((R.ecx >>> 0)); // 6c430e: push ecx
        R.ecx = ((R.edi >>> 0)) | 0; // 6c430f: mov ecx, edi
        R.call(0x6ceb90, { n: 3, thisEcx: true, calleeClean: true }); // 6c4311: call 0x6ceb90
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 6c4316: mov dword ptr [esp + 0x10], eax
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 6c431a: xor ebp, ebp
        R.esi = (((R.edi + 0x4796) | 0)) | 0; // 6c431c: lea esi, [edi + 0x4796]
        pc = 0x6c4328; continue; // 6c4322: jmp 0x6c4328
      case 0x6c4324:
        R.ebx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 6c4324: mov ebx, dword ptr [esp + 0x18]
        pc = 0x6c4328; continue;
      case 0x6c4328:
        R.sub((R.ebx >>> 0), (R.ebp >>> 0), 32); // 6c4328: cmp ebx, ebp
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, 0x14); // 6c432a: mov dword ptr [esp + 0x14], 0x14
        R.ebx = ((R.ebx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6c4332: sete bl
        pc = 0x6c4335; continue;
      case 0x6c4335:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c4335: mov al, byte ptr [esi + 0x19]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c4338: test al, al
        if (R.cL) { pc = 0x6c438b; continue; } // 6c433a: jl 0x6c438b
        pc = 0x6c433c; continue;
      case 0x6c433c:
        R.sub(R.m.u8(((R.esi + 0x27) | 0) >>> 0), 0x1, 8); // 6c433c: cmp byte ptr [esi + 0x27], 1
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6c4340: movsx edx, al
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6c4343: movsx eax, bl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6c4346: sete cl
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 6c4349: lea eax, [eax + edx*2]
        R.edx = (((R.m.u8(((R.edi + 0x8ea7) | 0) >>> 0)) << 24 >> 24)) | 0; // 6c434c: movsx edx, byte ptr [edi + 0x8ea7]
        R.eax = (((R.eax + R.eax * 8) | 0)) | 0; // 6c4353: lea eax, [eax + eax*8]
        R.ecx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6c4356: movsx ecx, cl
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6c4359: add eax, edx
        R.edx = (R.m.u32(((R.edi + R.ecx * 4 + 0xf56e) | 0) >>> 0)) | 0; // 6c435b: mov edx, dword ptr [edi + ecx*4 + 0xf56e]
        R.ecx = (((R.m.u8(((R.edi + 0x8ea8) | 0) >>> 0)) << 24 >> 24)) | 0; // 6c4362: movsx ecx, byte ptr [edi + 0x8ea8]
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 6c4369: lea eax, [eax + eax*2]
        R.eax = (((R.edx + R.eax * 4) | 0)) | 0; // 6c436c: lea eax, [edx + eax*4]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + R.ecx) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c436f: mov al, byte ptr [eax + ecx]
        R.ecx = ((R.esi >>> 0)) | 0; // 6c4372: mov ecx, esi
        R.edx = ((R.edx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6c4374: mov dl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xf, 8)) & 0xff) << 0)) | 0; // 6c4376: and al, 0xf
        R.edx = ((R.edx & 0xffffff00) | (((R.shr(((R.edx >>> 0) & 0xff), 0x4, 8)) & 0xff) << 0)) | 0; // 6c4378: shr dl, 4
        R.push((R.edx >>> 0)); // 6c437b: push edx
        R.push((R.eax >>> 0)); // 6c437c: push eax
        R.call(0x6f46b0, { n: 2, thisEcx: true, calleeClean: true }); // 6c437d: call 0x6f46b0
        R.push(0x0); // 6c4382: push 0
        R.ecx = ((R.esi >>> 0)) | 0; // 6c4384: mov ecx, esi
        R.call(0x7160e0, { n: 1, thisEcx: true, calleeClean: true }); // 6c4386: call 0x7160e0
        pc = 0x6c438b; continue;
      case 0x6c438b:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 6c438b: mov eax, dword ptr [esp + 0x14]
        R.esi = (R.add((R.esi >>> 0), 0x1be, 32)) | 0; // 6c438f: add esi, 0x1be
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 6c4395: dec eax
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 6c4396: mov dword ptr [esp + 0x14], eax
        if (!R.zf) { pc = 0x6c4335; continue; } // 6c439a: jne 0x6c4335
        pc = 0x6c439c; continue;
      case 0x6c439c:
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 6c439c: inc ebp
        R.sub((R.ebp >>> 0), 0x2, 32); // 6c439d: cmp ebp, 2
        if (R.cL) { pc = 0x6c4324; continue; } // 6c43a0: jl 0x6c4324
        pc = 0x6c43a2; continue;
      case 0x6c43a2:
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 6c43a2: mov ecx, dword ptr [esp + 0x10]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6c43a6: test ecx, ecx
        if (R.zf) { pc = 0x6c43f5; continue; } // 6c43a8: je 0x6c43f5
        pc = 0x6c43aa; continue;
      case 0x6c43aa:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x8ea8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c43aa: mov al, byte ptr [edi + 0x8ea8]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x8ea7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c43b0: mov dl, byte ptr [edi + 0x8ea7]
        R.push((R.eax >>> 0)); // 6c43b6: push eax
        R.push((R.edx >>> 0)); // 6c43b7: push edx
        R.call(0x6f46b0, { n: 2, thisEcx: true, calleeClean: true }); // 6c43b8: call 0x6f46b0
        R.esi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 6c43bd: mov esi, dword ptr [esp + 0x10]
        R.ecx = ((R.esi >>> 0)) | 0; // 6c43c1: mov ecx, esi
        R.call(0x6f0630, { n: 0, thisEcx: true, calleeClean: false }); // 6c43c3: call 0x6f0630
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x8ea7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c43c8: mov al, byte ptr [edi + 0x8ea7]
        R.m.w16(((R.esi + 0x19c) | 0) >>> 0, 0xc8); // 6c43ce: mov word ptr [esi + 0x19c], 0xc8
        R.eax = ((R.eax & 0xffffff00) | (((R.neg(((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6c43d7: neg al
        R.eax = (R.sub((R.eax >>> 0), (R.eax >>> 0), 32, R.cf ? 1 : 0)) | 0; // 6c43d9: sbb eax, eax
        R.edi = (R.pop()) | 0; // 6c43db: pop edi
        R.eax = (R.logic((R.eax >>> 0) & 0xb4, 32)) | 0; // 6c43dc: and eax, 0xb4
        R.eax = (R.add((R.eax >>> 0), 0x5a, 32)) | 0; // 6c43e1: add eax, 0x5a
        R.m.w16(((R.esi + 0x19a) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6c43e4: mov word ptr [esi + 0x19a], ax
        R.esi = (R.pop()) | 0; // 6c43eb: pop esi
        R.ebp = (R.pop()) | 0; // 6c43ec: pop ebp
        R.ebx = (R.pop()) | 0; // 6c43ed: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x20c, 32)) | 0; // 6c43ee: add esp, 0x20c
        return R.ret(0); // 6c43f4: ret 
      case 0x6c43f5:
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 6c43f5: lea ecx, [esp + 0x1c]
        R.edx = (((R.esp + 0x11c) | 0)) | 0; // 6c43f9: lea edx, [esp + 0x11c]
        R.push((R.ecx >>> 0)); // 6c4400: push ecx
        R.push((R.edx >>> 0)); // 6c4401: push edx
        R.push(0x0); // 6c4402: push 0
        R.push(0x0); // 6c4404: push 0
        R.push(0xa15884); // 6c4406: push 0xa15884
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 6c440b: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 6c4410: add esp, 0x14
        R.eax = (((R.esp + 0x1c) | 0)) | 0; // 6c4413: lea eax, [esp + 0x1c]
        R.ecx = (((R.esp + 0x11c) | 0)) | 0; // 6c4417: lea ecx, [esp + 0x11c]
        R.push(0x23b1); // 6c441e: push 0x23b1
        R.push((R.eax >>> 0)); // 6c4423: push eax
        R.push((R.ecx >>> 0)); // 6c4424: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 6c4425: call 0x90d130
        R.push((R.eax >>> 0)); // 6c442a: push eax
        R.push(0x9870e8); // 6c442b: push 0x9870e8
        R.push(0xae24d0); // 6c4430: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 6c4435: call 0x944c9f
        R.push(0x0); // 6c443a: push 0
        R.push(0xae24d0); // 6c443c: push 0xae24d0
        R.push(0x9870e0); // 6c4441: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 6c4446: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 6c444b: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 6c444e: mov dword ptr [0xb67a34], 0
        R.m.w8(((R.edi) | 0) >>> 0, 0x1); // 6c4458: mov byte ptr [edi], 1
        R.edi = (R.pop()) | 0; // 6c445b: pop edi
        R.esi = (R.pop()) | 0; // 6c445c: pop esi
        R.ebp = (R.pop()) | 0; // 6c445d: pop ebp
        R.ebx = (R.pop()) | 0; // 6c445e: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x20c, 32)) | 0; // 6c445f: add esp, 0x20c
        return R.ret(0); // 6c4465: ret 
      default: throw new Error(`f_6c4290: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
