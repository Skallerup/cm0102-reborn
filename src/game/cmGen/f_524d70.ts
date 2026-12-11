// 0x524d70 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 417c10=2tc, 527240=0, 549ef0=2tc, 54a110=0t, 5a8f60=0, 5cc7d0=0, 5e8290=9, 90d130=0, 944c94=1, 944c9f=3, 944cf1=1, 944cff=5t, 9452ca=1t, 945501=2, 945667=8t, 945e40=4c, 945e80=4c, 946a04=0
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_524d70(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x524d70;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x524d70:
        R.push(0xffffffff); // 524d70: push -1
        R.push(0x9578a7); // 524d72: push 0x9578a7
        R.eax = (0) | 0; // 524d77: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 524d7d: push eax
        /* fs */ // 524d7e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x660, 32)) | 0; // 524d85: sub esp, 0x660
        R.eax = (R.m.u32(((0xae23c4) | 0) >>> 0)) | 0; // 524d8b: mov eax, dword ptr [0xae23c4]
        R.ecx = (R.m.u32(((0xae23c0) | 0) >>> 0)) | 0; // 524d90: mov ecx, dword ptr [0xae23c0]
        R.edx = (R.m.u32(((0xae23c8) | 0) >>> 0)) | 0; // 524d96: mov edx, dword ptr [0xae23c8]
        R.push((R.ebx >>> 0)); // 524d9c: push ebx
        R.ebx = (R.m.u32(((R.esp + 0x674) | 0) >>> 0)) | 0; // 524d9d: mov ebx, dword ptr [esp + 0x674]
        R.push((R.ebp >>> 0)); // 524da4: push ebp
        R.push((R.esi >>> 0)); // 524da5: push esi
        R.push((R.edi >>> 0)); // 524da6: push edi
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 524da7: xor edi, edi
        R.sub((R.ebx >>> 0), 0x2, 32); // 524da9: cmp ebx, 2
        R.m.w32(((R.esp + 0x48) | 0) >>> 0, (R.eax >>> 0)); // 524dac: mov dword ptr [esp + 0x48], eax
        R.m.w32(((R.esp + 0x68) | 0) >>> 0, (R.ecx >>> 0)); // 524db0: mov dword ptr [esp + 0x68], ecx
        R.m.w32(((R.esp + 0x40) | 0) >>> 0, (R.edx >>> 0)); // 524db4: mov dword ptr [esp + 0x40], edx
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.edi >>> 0)); // 524db8: mov dword ptr [esp + 0x20], edi
        R.m.w32(((R.esp + 0x58) | 0) >>> 0, (R.edi >>> 0)); // 524dbc: mov dword ptr [esp + 0x58], edi
        R.m.w32(((R.esp + 0x50) | 0) >>> 0, (R.edi >>> 0)); // 524dc0: mov dword ptr [esp + 0x50], edi
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.edi >>> 0)); // 524dc4: mov dword ptr [esp + 0x30], edi
        if (R.zf) { pc = 0x524dcf; continue; } // 524dc8: je 0x524dcf
        pc = 0x524dca; continue;
      case 0x524dca:
        R.sub((R.ebx >>> 0), 0x1, 32); // 524dca: cmp ebx, 1
        if (!R.zf) { pc = 0x524de1; continue; } // 524dcd: jne 0x524de1
        pc = 0x524dcf; continue;
      case 0x524dcf:
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, 0x47ae147b); // 524dcf: mov dword ptr [esp + 0x28], 0x47ae147b
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, 0x3f947ae1); // 524dd7: mov dword ptr [esp + 0x2c], 0x3f947ae1
        pc = 0x524df1; continue; // 524ddf: jmp 0x524df1
      case 0x524de1:
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, 0x47ae147b); // 524de1: mov dword ptr [esp + 0x28], 0x47ae147b
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, 0x3f847ae1); // 524de9: mov dword ptr [esp + 0x2c], 0x3f847ae1
        pc = 0x524df1; continue;
      case 0x524df1:
        R.eax = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 524df1: mov eax, dword ptr [0xae2364]
        R.ecx = (((R.eax * 4) | 0)) | 0; // 524df6: lea ecx, [eax*4]
        R.push((R.ecx >>> 0)); // 524dfd: push ecx
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 524dfe: call 0x944cf1
        R.esi = ((R.eax >>> 0)) | 0; // 524e03: mov esi, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 524e05: add esp, 4
        R.sub((R.esi >>> 0), (R.edi >>> 0), 32); // 524e08: cmp esi, edi
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.esi >>> 0)); // 524e0a: mov dword ptr [esp + 0x10], esi
        if (R.zf) { pc = 0x5267a1; continue; } // 524e0e: je 0x5267a1
        pc = 0x524e14; continue;
      case 0x524e14:
        R.sub(R.m.u32(((0xae23a8) | 0) >>> 0), (R.edi >>> 0), 32); // 524e14: cmp dword ptr [0xae23a8], edi
        if (!R.zf) { pc = 0x524e8c; continue; } // 524e1a: jne 0x524e8c
        pc = 0x524e1c; continue;
      case 0x524e1c:
        R.edx = (((R.esp + 0x270) | 0)) | 0; // 524e1c: lea edx, [esp + 0x270]
        R.eax = (((R.esp + 0x370) | 0)) | 0; // 524e23: lea eax, [esp + 0x370]
        R.push((R.edx >>> 0)); // 524e2a: push edx
        R.push((R.eax >>> 0)); // 524e2b: push eax
        R.push((R.edi >>> 0)); // 524e2c: push edi
        R.push((R.edi >>> 0)); // 524e2d: push edi
        R.push(0x9b5ac8); // 524e2e: push 0x9b5ac8
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 524e33: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 524e38: add esp, 0x14
        R.ecx = (((R.esp + 0x270) | 0)) | 0; // 524e3b: lea ecx, [esp + 0x270]
        R.edx = (((R.esp + 0x370) | 0)) | 0; // 524e42: lea edx, [esp + 0x370]
        R.push(0x282); // 524e49: push 0x282
        R.push((R.ecx >>> 0)); // 524e4e: push ecx
        R.push((R.edx >>> 0)); // 524e4f: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 524e50: call 0x90d130
        R.push((R.eax >>> 0)); // 524e55: push eax
        R.push(0x9870e8); // 524e56: push 0x9870e8
        R.push(0xae24d0); // 524e5b: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 524e60: call 0x944c9f
        R.push((R.edi >>> 0)); // 524e65: push edi
        R.push(0xae24d0); // 524e66: push 0xae24d0
        R.push(0x9870e0); // 524e6b: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 524e70: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 524e75: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.edi >>> 0)); // 524e78: mov dword ptr [0xb67a34], edi
        R.push((R.esi >>> 0)); // 524e7e: push esi
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 524e7f: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 524e84: add esp, 4
        pc = 0x5267a1; continue; // 524e87: jmp 0x5267a1
      case 0x524e8c:
        R.sub(((R.ebx >>> 0) & 0xff), 0x2, 8); // 524e8c: cmp bl, 2
        if (R.zf) { pc = 0x524e9a; continue; } // 524e8f: je 0x524e9a
        pc = 0x524e91; continue;
      case 0x524e91:
        R.sub(((R.ebx >>> 0) & 0xff), 0x1, 8); // 524e91: cmp bl, 1
        if (R.zf) { pc = 0x524e9a; continue; } // 524e94: je 0x524e9a
        pc = 0x524e96; continue;
      case 0x524e96:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 524e96: xor bl, bl
        pc = 0x524e9c; continue; // 524e98: jmp 0x524e9c
      case 0x524e9a:
        R.ebx = ((R.ebx & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 524e9a: mov bl, 1
        pc = 0x524e9c; continue;
      case 0x524e9c:
        R.m.w8(((R.esp + 0x17) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 524e9c: mov byte ptr [esp + 0x17], bl
        R.call(0x527240, { n: 0, thisEcx: false, calleeClean: false }); // 524ea0: call 0x527240
        R.eax = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 524ea5: mov eax, dword ptr [0xae2364]
        R.push(0x4); // 524eaa: push 4
        R.push((R.eax >>> 0)); // 524eac: push eax
        R.call(0x945501, { n: 2, thisEcx: false, calleeClean: false }); // 524ead: call 0x945501
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 524eb2: add esp, 8
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 524eb5: cmp eax, edi
        R.m.w32(((R.esp + 0x60) | 0) >>> 0, (R.eax >>> 0)); // 524eb7: mov dword ptr [esp + 0x60], eax
        if (!R.zf) { pc = 0x524f30; continue; } // 524ebb: jne 0x524f30
        pc = 0x524ebd; continue;
      case 0x524ebd:
        R.ecx = (((R.esp + 0x570) | 0)) | 0; // 524ebd: lea ecx, [esp + 0x570]
        R.edx = (((R.esp + 0x470) | 0)) | 0; // 524ec4: lea edx, [esp + 0x470]
        R.push((R.ecx >>> 0)); // 524ecb: push ecx
        R.push((R.edx >>> 0)); // 524ecc: push edx
        R.push((R.edi >>> 0)); // 524ecd: push edi
        R.push((R.edi >>> 0)); // 524ece: push edi
        R.push(0x9b5ac8); // 524ecf: push 0x9b5ac8
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 524ed4: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 524ed9: add esp, 0x14
        R.eax = (((R.esp + 0x570) | 0)) | 0; // 524edc: lea eax, [esp + 0x570]
        R.ecx = (((R.esp + 0x470) | 0)) | 0; // 524ee3: lea ecx, [esp + 0x470]
        R.push(0x2a2); // 524eea: push 0x2a2
        R.push((R.eax >>> 0)); // 524eef: push eax
        R.push((R.ecx >>> 0)); // 524ef0: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 524ef1: call 0x90d130
        R.push((R.eax >>> 0)); // 524ef6: push eax
        R.push(0x9870e8); // 524ef7: push 0x9870e8
        R.push(0xae24d0); // 524efc: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 524f01: call 0x944c9f
        R.push((R.edi >>> 0)); // 524f06: push edi
        R.push(0xae24d0); // 524f07: push 0xae24d0
        R.push(0x9870e0); // 524f0c: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 524f11: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 524f16: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.edi >>> 0)); // 524f19: mov dword ptr [0xb67a34], edi
        R.call(0x5cc7d0, { n: 0, thisEcx: false, calleeClean: false }); // 524f1f: call 0x5cc7d0
        R.call(0x5a8f60, { n: 0, thisEcx: false, calleeClean: false }); // 524f24: call 0x5a8f60
        R.push(0xffffffff); // 524f29: push -1
        throw new Error('C++-undtagelse (0x945934)'); // 524f2b: call 0x945934
        pc = 0x524f30; continue;
      case 0x524f30:
        R.ecx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 524f30: mov ecx, dword ptr [0xae2364]
        R.edi = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 524f36: mov edi, dword ptr [0xae23bc]
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 524f3c: test bl, bl
        R.edx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 524f3e: lea edx, [ecx + ecx*4]
        R.eax = (((R.ecx + R.edx * 2) | 0)) | 0; // 524f41: lea eax, [ecx + edx*2]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 524f44: lea eax, [eax + eax*4]
        R.edx = (((R.edi + R.eax * 2 + -0x6e) | 0)) | 0; // 524f47: lea edx, [edi + eax*2 - 0x6e]
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, (R.edx >>> 0)); // 524f4b: mov dword ptr [esp + 0x38], edx
        if (!R.zf) { pc = 0x525316; continue; } // 524f4f: jne 0x525316
        pc = 0x524f55; continue;
      case 0x524f55:
        R.eax = (R.m.u32(((0xae2350) | 0) >>> 0)) | 0; // 524f55: mov eax, dword ptr [0xae2350]
        R.push(0x1c8); // 524f5a: push 0x1c8
        R.push((R.eax >>> 0)); // 524f5f: push eax
        R.call(0x945501, { n: 2, thisEcx: false, calleeClean: false }); // 524f60: call 0x945501
        R.ebx = ((R.eax >>> 0)) | 0; // 524f65: mov ebx, eax
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 524f67: add esp, 8
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 524f6a: test ebx, ebx
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ebx >>> 0)); // 524f6c: mov dword ptr [esp + 0x1c], ebx
        if (!R.zf) { pc = 0x524fdf; continue; } // 524f70: jne 0x524fdf
        pc = 0x524f72; continue;
      case 0x524f72:
        R.ecx = (((R.esp + 0x170) | 0)) | 0; // 524f72: lea ecx, [esp + 0x170]
        R.edx = (((R.esp + 0x70) | 0)) | 0; // 524f79: lea edx, [esp + 0x70]
        R.push((R.ecx >>> 0)); // 524f7d: push ecx
        R.push((R.edx >>> 0)); // 524f7e: push edx
        R.push((R.eax >>> 0)); // 524f7f: push eax
        R.push((R.eax >>> 0)); // 524f80: push eax
        R.push(0x9b5ac8); // 524f81: push 0x9b5ac8
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 524f86: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 524f8b: add esp, 0x14
        R.eax = (((R.esp + 0x170) | 0)) | 0; // 524f8e: lea eax, [esp + 0x170]
        R.ecx = (((R.esp + 0x70) | 0)) | 0; // 524f95: lea ecx, [esp + 0x70]
        R.push(0x2ad); // 524f99: push 0x2ad
        R.push((R.eax >>> 0)); // 524f9e: push eax
        R.push((R.ecx >>> 0)); // 524f9f: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 524fa0: call 0x90d130
        R.push((R.eax >>> 0)); // 524fa5: push eax
        R.push(0x9870e8); // 524fa6: push 0x9870e8
        R.push(0xae24d0); // 524fab: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 524fb0: call 0x944c9f
        R.push((R.ebx >>> 0)); // 524fb5: push ebx
        R.push(0xae24d0); // 524fb6: push 0xae24d0
        R.push(0x9870e0); // 524fbb: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 524fc0: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 524fc5: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 524fc8: mov dword ptr [0xb67a34], ebx
        R.call(0x5cc7d0, { n: 0, thisEcx: false, calleeClean: false }); // 524fce: call 0x5cc7d0
        R.call(0x5a8f60, { n: 0, thisEcx: false, calleeClean: false }); // 524fd3: call 0x5a8f60
        R.push(0xffffffff); // 524fd8: push -1
        throw new Error('C++-undtagelse (0x945934)'); // 524fda: call 0x945934
        pc = 0x524fdf; continue;
      case 0x524fdf:
        R.ebp = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 524fdf: mov ebp, dword ptr [0xae23bc]
        R.eax = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 524fe5: mov eax, dword ptr [esp + 0x38]
        R.sub((R.ebp >>> 0), (R.eax >>> 0), 32); // 524fe9: cmp ebp, eax
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ebp >>> 0)); // 524feb: mov dword ptr [esp + 0x18], ebp
        if (!R.cBE) { pc = 0x52529b; continue; } // 524fef: ja 0x52529b
        pc = 0x524ff5; continue;
      case 0x524ff5:
        R.edx = (R.m.u32(((R.ebp + 0x1a) | 0) >>> 0)) | 0; // 524ff5: mov edx, dword ptr [ebp + 0x1a]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 524ff8: test edx, edx
        if (R.zf) { pc = 0x525288; continue; } // 524ffa: je 0x525288
        pc = 0x525000; continue;
      case 0x525000:
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 525000: mov eax, dword ptr [edx]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 525002: lea ecx, [eax + eax*8]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 525005: lea eax, [eax + ecx*2]
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 525008: lea eax, [eax + eax*2]
        R.ecx = (((R.ebx + R.eax * 8) | 0)) | 0; // 52500b: lea ecx, [ebx + eax*8]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x5f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 52500e: mov al, byte ptr [ebp + 0x5f]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 525011: cmp al, 1
        if (R.zf) { pc = 0x52501d; continue; } // 525013: je 0x52501d
        pc = 0x525015; continue;
      case 0x525015:
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 525015: cmp al, 3
        if (!R.zf) { pc = 0x525137; continue; } // 525017: jne 0x525137
        pc = 0x52501d; continue;
      case 0x52501d:
        R.edi = (R.m.u32(((R.ebp + 0x69) | 0) >>> 0)) | 0; // 52501d: mov edi, dword ptr [ebp + 0x69]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 525020: test edi, edi
        if (R.zf) { pc = 0x525137; continue; } // 525022: je 0x525137
        pc = 0x525028; continue;
      case 0x525028:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edx + 0x8e) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 525028: mov dx, word ptr [edx + 0x8e]
        R.sub(((R.edx >>> 0) & 0xffff), 0x5, 16); // 52502f: cmp dx, 5
        if (R.cLE) { pc = 0x525048; continue; } // 525033: jle 0x525048
        pc = 0x525035; continue;
      case 0x525035:
        R.eax = (((((R.edx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 525035: movsx eax, dx
        R.sub((R.eax >>> 0), 0xf, 32); // 525038: cmp eax, 0xf
        if (!R.cL) { pc = 0x52504f; continue; } // 52503b: jge 0x52504f
        pc = 0x52503d; continue;
      case 0x52503d:
        R.sub(((R.edx >>> 0) & 0xffff), 0x5, 16); // 52503d: cmp dx, 5
        if (R.cLE) { pc = 0x525048; continue; } // 525041: jle 0x525048
        pc = 0x525043; continue;
      case 0x525043:
        R.eax = (((((R.edx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 525043: movsx eax, dx
        pc = 0x525054; continue; // 525046: jmp 0x525054
      case 0x525048:
        R.eax = (0x5) | 0; // 525048: mov eax, 5
        pc = 0x525054; continue; // 52504d: jmp 0x525054
      case 0x52504f:
        R.eax = (0xf) | 0; // 52504f: mov eax, 0xf
        pc = 0x525054; continue;
      case 0x525054:
        R.esi = (((R.eax + R.eax * 4) | 0)) | 0; // 525054: lea esi, [eax + eax*4]
        R.eax = (0x88888889) | 0; // 525057: mov eax, 0x88888889
        R.esi = (R.shl((R.esi >>> 0), 0x1, 32)) | 0; // 52505c: shl esi, 1
        { const p = BigInt(R.eax | 0) * BigInt((((R.esi >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 52505e: imul esi
        R.edx = (R.add((R.edx >>> 0), (R.esi >>> 0), 32)) | 0; // 525060: add edx, esi
        R.edx = (R.sar((R.edx >>> 0), 0x3, 32)) | 0; // 525062: sar edx, 3
        R.eax = ((R.edx >>> 0)) | 0; // 525065: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 525067: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 52506a: add edx, eax
        R.eax = (R.m.u32(((R.ecx + 0x28) | 0) >>> 0)) | 0; // 52506c: mov eax, dword ptr [ecx + 0x28]
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 52506f: cmp eax, edx
        if (!R.cL) { pc = 0x5250b2; continue; } // 525071: jge 0x5250b2
        pc = 0x525073; continue;
      case 0x525073:
        R.edx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 525073: mov edx, dword ptr [ebp]
        R.m.w32(((R.ecx + R.eax * 4) | 0) >>> 0, (R.edx >>> 0)); // 525076: mov dword ptr [ecx + eax*4], edx
        R.edx = (R.m.u32(((R.ecx + 0x28) | 0) >>> 0)) | 0; // 525079: mov edx, dword ptr [ecx + 0x28]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 52507c: test edx, edx
        if (R.zf) { pc = 0x5250a6; continue; } // 52507e: je 0x5250a6
        pc = 0x525080; continue;
      case 0x525080:
        R.eax = (R.m.u32(((R.ecx + 0x2c) | 0) >>> 0)) | 0; // 525080: mov eax, dword ptr [ecx + 0x2c]
        R.eax = (R.m.u32(((R.ecx + R.eax * 4) | 0) >>> 0)) | 0; // 525083: mov eax, dword ptr [ecx + eax*4]
        R.esi = (((R.eax + R.eax * 4) | 0)) | 0; // 525086: lea esi, [eax + eax*4]
        R.eax = (((R.eax + R.esi * 2) | 0)) | 0; // 525089: lea eax, [eax + esi*2]
        R.esi = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 52508c: mov esi, dword ptr [0xae23bc]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 525092: lea eax, [eax + eax*4]
        R.eax = (R.m.u32(((R.esi + R.eax * 2 + 0x69) | 0) >>> 0)) | 0; // 525095: mov eax, dword ptr [esi + eax*2 + 0x69]
        R.esi = (R.m.u32(((R.ebp + 0x69) | 0) >>> 0)) | 0; // 525099: mov esi, dword ptr [ebp + 0x69]
        R.esi = ((R.esi & 0xffff0000) | (((R.m.u16(((R.esi + 0x4) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 52509c: mov si, word ptr [esi + 4]
        R.sub(((R.esi >>> 0) & 0xffff), R.m.u16(((R.eax + 0x4) | 0) >>> 0), 16); // 5250a0: cmp si, word ptr [eax + 4]
        if (!R.cL) { pc = 0x5250a9; continue; } // 5250a4: jge 0x5250a9
        pc = 0x5250a6; continue;
      case 0x5250a6:
        R.m.w32(((R.ecx + 0x2c) | 0) >>> 0, (R.edx >>> 0)); // 5250a6: mov dword ptr [ecx + 0x2c], edx
        pc = 0x5250a9; continue;
      case 0x5250a9:
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 5250a9: inc edx
        R.m.w32(((R.ecx + 0x28) | 0) >>> 0, (R.edx >>> 0)); // 5250aa: mov dword ptr [ecx + 0x28], edx
        pc = 0x525137; continue; // 5250ad: jmp 0x525137
      case 0x5250b2:
        R.edx = (R.m.u32(((R.ecx + 0x2c) | 0) >>> 0)) | 0; // 5250b2: mov edx, dword ptr [ecx + 0x2c]
        R.eax = (R.m.u32(((R.ecx + R.edx * 4) | 0) >>> 0)) | 0; // 5250b5: mov eax, dword ptr [ecx + edx*4]
        R.edx = (((R.ecx + R.edx * 4) | 0)) | 0; // 5250b8: lea edx, [ecx + edx*4]
        R.esi = (((R.eax + R.eax * 4) | 0)) | 0; // 5250bb: lea esi, [eax + eax*4]
        R.eax = (((R.eax + R.esi * 2) | 0)) | 0; // 5250be: lea eax, [eax + esi*2]
        R.esi = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 5250c1: mov esi, dword ptr [0xae23bc]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 5250c7: lea eax, [eax + eax*4]
        R.eax = (R.m.u32(((R.esi + R.eax * 2 + 0x69) | 0) >>> 0)) | 0; // 5250ca: mov eax, dword ptr [esi + eax*2 + 0x69]
        R.esi = ((R.esi & 0xffff0000) | (((R.m.u16(((R.edi + 0x4) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5250ce: mov si, word ptr [edi + 4]
        R.sub(((R.esi >>> 0) & 0xffff), R.m.u16(((R.eax + 0x4) | 0) >>> 0), 16); // 5250d2: cmp si, word ptr [eax + 4]
        if (R.cLE) { pc = 0x525137; continue; } // 5250d6: jle 0x525137
        pc = 0x5250d8; continue;
      case 0x5250d8:
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 5250d8: mov eax, dword ptr [ebp]
        R.m.w32(((R.edx) | 0) >>> 0, (R.eax >>> 0)); // 5250db: mov dword ptr [edx], eax
        R.edi = (R.m.u32(((R.ecx + 0x28) | 0) >>> 0)) | 0; // 5250dd: mov edi, dword ptr [ecx + 0x28]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 5250e0: xor edx, edx
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 5250e2: test edi, edi
        if (R.cLE) { pc = 0x525137; continue; } // 5250e4: jle 0x525137
        pc = 0x5250e6; continue;
      case 0x5250e6:
        R.esi = ((R.ecx >>> 0)) | 0; // 5250e6: mov esi, ecx
        pc = 0x5250e8; continue;
      case 0x5250e8:
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 5250e8: test edx, edx
        if (R.zf) { pc = 0x525128; continue; } // 5250ea: je 0x525128
        pc = 0x5250ec; continue;
      case 0x5250ec:
        R.eax = (R.m.u32(((R.ecx + 0x2c) | 0) >>> 0)) | 0; // 5250ec: mov eax, dword ptr [ecx + 0x2c]
        R.eax = (R.m.u32(((R.ecx + R.eax * 4) | 0) >>> 0)) | 0; // 5250ef: mov eax, dword ptr [ecx + eax*4]
        R.ebx = (((R.eax + R.eax * 4) | 0)) | 0; // 5250f2: lea ebx, [eax + eax*4]
        R.eax = (((R.eax + R.ebx * 2) | 0)) | 0; // 5250f5: lea eax, [eax + ebx*2]
        R.ebx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 5250f8: mov ebx, dword ptr [0xae23bc]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 5250fe: lea eax, [eax + eax*4]
        R.ebx = (R.m.u32(((R.ebx + R.eax * 2 + 0x69) | 0) >>> 0)) | 0; // 525101: mov ebx, dword ptr [ebx + eax*2 + 0x69]
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 525105: mov eax, dword ptr [esi]
        R.ebp = (((R.eax + R.eax * 4) | 0)) | 0; // 525107: lea ebp, [eax + eax*4]
        R.eax = (((R.eax + R.ebp * 2) | 0)) | 0; // 52510a: lea eax, [eax + ebp*2]
        R.ebp = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 52510d: mov ebp, dword ptr [0xae23bc]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 525113: lea eax, [eax + eax*4]
        R.eax = (R.m.u32(((R.ebp + R.eax * 2 + 0x69) | 0) >>> 0)) | 0; // 525116: mov eax, dword ptr [ebp + eax*2 + 0x69]
        R.ebp = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 52511a: mov ebp, dword ptr [esp + 0x18]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.eax + 0x4) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 52511e: mov ax, word ptr [eax + 4]
        R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((R.ebx + 0x4) | 0) >>> 0), 16); // 525122: cmp ax, word ptr [ebx + 4]
        if (!R.cL) { pc = 0x52512b; continue; } // 525126: jge 0x52512b
        pc = 0x525128; continue;
      case 0x525128:
        R.m.w32(((R.ecx + 0x2c) | 0) >>> 0, (R.edx >>> 0)); // 525128: mov dword ptr [ecx + 0x2c], edx
        pc = 0x52512b; continue;
      case 0x52512b:
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 52512b: inc edx
        R.esi = (R.add((R.esi >>> 0), 0x4, 32)) | 0; // 52512c: add esi, 4
        R.sub((R.edx >>> 0), (R.edi >>> 0), 32); // 52512f: cmp edx, edi
        if (R.cL) { pc = 0x5250e8; continue; } // 525131: jl 0x5250e8
        pc = 0x525133; continue;
      case 0x525133:
        R.ebx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 525133: mov ebx, dword ptr [esp + 0x1c]
        pc = 0x525137; continue;
      case 0x525137:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x5f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 525137: mov al, byte ptr [ebp + 0x5f]
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 52513a: cmp al, 2
        if (R.zf) { pc = 0x525146; continue; } // 52513c: je 0x525146
        pc = 0x52513e; continue;
      case 0x52513e:
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 52513e: cmp al, 3
        if (!R.zf) { pc = 0x525288; continue; } // 525140: jne 0x525288
        pc = 0x525146; continue;
      case 0x525146:
        R.edi = (R.m.u32(((R.ebp + 0x61) | 0) >>> 0)) | 0; // 525146: mov edi, dword ptr [ebp + 0x61]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 525149: test edi, edi
        if (R.zf) { pc = 0x525288; continue; } // 52514b: je 0x525288
        pc = 0x525151; continue;
      case 0x525151:
        R.edx = (R.m.u32(((R.ebp + 0x1a) | 0) >>> 0)) | 0; // 525151: mov edx, dword ptr [ebp + 0x1a]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edx + 0x8e) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 525154: mov ax, word ptr [edx + 0x8e]
        R.sub(((R.eax >>> 0) & 0xffff), 0x5, 16); // 52515b: cmp ax, 5
        if (R.cLE) { pc = 0x525174; continue; } // 52515f: jle 0x525174
        pc = 0x525161; continue;
      case 0x525161:
        R.edx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 525161: movsx edx, ax
        R.sub((R.edx >>> 0), 0xf, 32); // 525164: cmp edx, 0xf
        if (!R.cL) { pc = 0x52517b; continue; } // 525167: jge 0x52517b
        pc = 0x525169; continue;
      case 0x525169:
        R.sub(((R.eax >>> 0) & 0xffff), 0x5, 16); // 525169: cmp ax, 5
        if (R.cLE) { pc = 0x525174; continue; } // 52516d: jle 0x525174
        pc = 0x52516f; continue;
      case 0x52516f:
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 52516f: movsx eax, ax
        pc = 0x525180; continue; // 525172: jmp 0x525180
      case 0x525174:
        R.eax = (0x5) | 0; // 525174: mov eax, 5
        pc = 0x525180; continue; // 525179: jmp 0x525180
      case 0x52517b:
        R.eax = (0xf) | 0; // 52517b: mov eax, 0xf
        pc = 0x525180; continue;
      case 0x525180:
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 525180: lea eax, [eax + eax*4]
        R.esi = (((R.eax + R.eax * 4) | 0)) | 0; // 525183: lea esi, [eax + eax*4]
        R.eax = (0x88888889) | 0; // 525186: mov eax, 0x88888889
        R.esi = (R.shl((R.esi >>> 0), 0x2, 32)) | 0; // 52518b: shl esi, 2
        { const p = BigInt(R.eax | 0) * BigInt((((R.esi >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 52518e: imul esi
        R.edx = (R.add((R.edx >>> 0), (R.esi >>> 0), 32)) | 0; // 525190: add edx, esi
        R.edx = (R.sar((R.edx >>> 0), 0x3, 32)) | 0; // 525192: sar edx, 3
        R.eax = ((R.edx >>> 0)) | 0; // 525195: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 525197: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 52519a: add edx, eax
        R.eax = (R.m.u32(((R.ecx + 0x1c0) | 0) >>> 0)) | 0; // 52519c: mov eax, dword ptr [ecx + 0x1c0]
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 5251a2: cmp eax, edx
        if (!R.cL) { pc = 0x5251f3; continue; } // 5251a4: jge 0x5251f3
        pc = 0x5251a6; continue;
      case 0x5251a6:
        R.edx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 5251a6: mov edx, dword ptr [ebp]
        R.m.w32(((R.ecx + R.eax * 4 + 0x30) | 0) >>> 0, (R.edx >>> 0)); // 5251a9: mov dword ptr [ecx + eax*4 + 0x30], edx
        R.edx = (R.m.u32(((R.ecx + 0x1c0) | 0) >>> 0)) | 0; // 5251ad: mov edx, dword ptr [ecx + 0x1c0]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 5251b3: test edx, edx
        if (R.zf) { pc = 0x5251e1; continue; } // 5251b5: je 0x5251e1
        pc = 0x5251b7; continue;
      case 0x5251b7:
        R.eax = (R.m.u32(((R.ecx + 0x1c4) | 0) >>> 0)) | 0; // 5251b7: mov eax, dword ptr [ecx + 0x1c4]
        R.eax = (R.m.u32(((R.ecx + R.eax * 4 + 0x30) | 0) >>> 0)) | 0; // 5251bd: mov eax, dword ptr [ecx + eax*4 + 0x30]
        R.esi = (((R.eax + R.eax * 4) | 0)) | 0; // 5251c1: lea esi, [eax + eax*4]
        R.eax = (((R.eax + R.esi * 2) | 0)) | 0; // 5251c4: lea eax, [eax + esi*2]
        R.esi = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 5251c7: mov esi, dword ptr [0xae23bc]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 5251cd: lea eax, [eax + eax*4]
        R.eax = (R.m.u32(((R.esi + R.eax * 2 + 0x61) | 0) >>> 0)) | 0; // 5251d0: mov eax, dword ptr [esi + eax*2 + 0x61]
        R.esi = (R.m.u32(((R.ebp + 0x61) | 0) >>> 0)) | 0; // 5251d4: mov esi, dword ptr [ebp + 0x61]
        R.esi = ((R.esi & 0xffff0000) | (((R.m.u16(((R.esi + 0x5) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5251d7: mov si, word ptr [esi + 5]
        R.sub(((R.esi >>> 0) & 0xffff), R.m.u16(((R.eax + 0x5) | 0) >>> 0), 16); // 5251db: cmp si, word ptr [eax + 5]
        if (!R.cL) { pc = 0x5251e7; continue; } // 5251df: jge 0x5251e7
        pc = 0x5251e1; continue;
      case 0x5251e1:
        R.m.w32(((R.ecx + 0x1c4) | 0) >>> 0, (R.edx >>> 0)); // 5251e1: mov dword ptr [ecx + 0x1c4], edx
        pc = 0x5251e7; continue;
      case 0x5251e7:
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 5251e7: inc edx
        R.m.w32(((R.ecx + 0x1c0) | 0) >>> 0, (R.edx >>> 0)); // 5251e8: mov dword ptr [ecx + 0x1c0], edx
        pc = 0x525288; continue; // 5251ee: jmp 0x525288
      case 0x5251f3:
        R.edx = (R.m.u32(((R.ecx + 0x1c4) | 0) >>> 0)) | 0; // 5251f3: mov edx, dword ptr [ecx + 0x1c4]
        R.eax = (R.m.u32(((R.ecx + R.edx * 4 + 0x30) | 0) >>> 0)) | 0; // 5251f9: mov eax, dword ptr [ecx + edx*4 + 0x30]
        R.edx = (((R.ecx + R.edx * 4 + 0x30) | 0)) | 0; // 5251fd: lea edx, [ecx + edx*4 + 0x30]
        R.esi = (((R.eax + R.eax * 4) | 0)) | 0; // 525201: lea esi, [eax + eax*4]
        R.eax = (((R.eax + R.esi * 2) | 0)) | 0; // 525204: lea eax, [eax + esi*2]
        R.esi = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 525207: mov esi, dword ptr [0xae23bc]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 52520d: lea eax, [eax + eax*4]
        R.eax = (R.m.u32(((R.esi + R.eax * 2 + 0x61) | 0) >>> 0)) | 0; // 525210: mov eax, dword ptr [esi + eax*2 + 0x61]
        R.esi = ((R.esi & 0xffff0000) | (((R.m.u16(((R.edi + 0x5) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 525214: mov si, word ptr [edi + 5]
        R.sub(((R.esi >>> 0) & 0xffff), R.m.u16(((R.eax + 0x5) | 0) >>> 0), 16); // 525218: cmp si, word ptr [eax + 5]
        if (R.cLE) { pc = 0x525288; continue; } // 52521c: jle 0x525288
        pc = 0x52521e; continue;
      case 0x52521e:
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 52521e: mov eax, dword ptr [ebp]
        R.m.w32(((R.edx) | 0) >>> 0, (R.eax >>> 0)); // 525221: mov dword ptr [edx], eax
        R.edi = (R.m.u32(((R.ecx + 0x1c0) | 0) >>> 0)) | 0; // 525223: mov edi, dword ptr [ecx + 0x1c0]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 525229: xor edx, edx
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 52522b: test edi, edi
        if (R.cLE) { pc = 0x525288; continue; } // 52522d: jle 0x525288
        pc = 0x52522f; continue;
      case 0x52522f:
        R.esi = (((R.ecx + 0x30) | 0)) | 0; // 52522f: lea esi, [ecx + 0x30]
        pc = 0x525232; continue;
      case 0x525232:
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 525232: test edx, edx
        if (R.zf) { pc = 0x525276; continue; } // 525234: je 0x525276
        pc = 0x525236; continue;
      case 0x525236:
        R.eax = (R.m.u32(((R.ecx + 0x1c4) | 0) >>> 0)) | 0; // 525236: mov eax, dword ptr [ecx + 0x1c4]
        R.eax = (R.m.u32(((R.ecx + R.eax * 4 + 0x30) | 0) >>> 0)) | 0; // 52523c: mov eax, dword ptr [ecx + eax*4 + 0x30]
        R.ebx = (((R.eax + R.eax * 4) | 0)) | 0; // 525240: lea ebx, [eax + eax*4]
        R.eax = (((R.eax + R.ebx * 2) | 0)) | 0; // 525243: lea eax, [eax + ebx*2]
        R.ebx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 525246: mov ebx, dword ptr [0xae23bc]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 52524c: lea eax, [eax + eax*4]
        R.ebx = (R.m.u32(((R.ebx + R.eax * 2 + 0x61) | 0) >>> 0)) | 0; // 52524f: mov ebx, dword ptr [ebx + eax*2 + 0x61]
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 525253: mov eax, dword ptr [esi]
        R.ebp = (((R.eax + R.eax * 4) | 0)) | 0; // 525255: lea ebp, [eax + eax*4]
        R.eax = (((R.eax + R.ebp * 2) | 0)) | 0; // 525258: lea eax, [eax + ebp*2]
        R.ebp = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 52525b: mov ebp, dword ptr [0xae23bc]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 525261: lea eax, [eax + eax*4]
        R.eax = (R.m.u32(((R.ebp + R.eax * 2 + 0x61) | 0) >>> 0)) | 0; // 525264: mov eax, dword ptr [ebp + eax*2 + 0x61]
        R.ebp = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 525268: mov ebp, dword ptr [esp + 0x18]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.eax + 0x5) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 52526c: mov ax, word ptr [eax + 5]
        R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((R.ebx + 0x5) | 0) >>> 0), 16); // 525270: cmp ax, word ptr [ebx + 5]
        if (!R.cL) { pc = 0x52527c; continue; } // 525274: jge 0x52527c
        pc = 0x525276; continue;
      case 0x525276:
        R.m.w32(((R.ecx + 0x1c4) | 0) >>> 0, (R.edx >>> 0)); // 525276: mov dword ptr [ecx + 0x1c4], edx
        pc = 0x52527c; continue;
      case 0x52527c:
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 52527c: inc edx
        R.esi = (R.add((R.esi >>> 0), 0x4, 32)) | 0; // 52527d: add esi, 4
        R.sub((R.edx >>> 0), (R.edi >>> 0), 32); // 525280: cmp edx, edi
        if (R.cL) { pc = 0x525232; continue; } // 525282: jl 0x525232
        pc = 0x525284; continue;
      case 0x525284:
        R.ebx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 525284: mov ebx, dword ptr [esp + 0x1c]
        pc = 0x525288; continue;
      case 0x525288:
        R.eax = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 525288: mov eax, dword ptr [esp + 0x38]
        R.ebp = (R.add((R.ebp >>> 0), 0x6e, 32)) | 0; // 52528c: add ebp, 0x6e
        R.sub((R.ebp >>> 0), (R.eax >>> 0), 32); // 52528f: cmp ebp, eax
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ebp >>> 0)); // 525291: mov dword ptr [esp + 0x18], ebp
        if (R.cBE) { pc = 0x524ff5; continue; } // 525295: jbe 0x524ff5
        pc = 0x52529b; continue;
      case 0x52529b:
        R.eax = (R.m.u32(((0xae2350) | 0) >>> 0)) | 0; // 52529b: mov eax, dword ptr [0xae2350]
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 5252a0: xor esi, esi
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5252a2: test eax, eax
        if (R.cLE) { pc = 0x525301; continue; } // 5252a4: jle 0x525301
        pc = 0x5252a6; continue;
      case 0x5252a6:
        R.edi = (R.m.u32(((R.esp + 0x60) | 0) >>> 0)) | 0; // 5252a6: mov edi, dword ptr [esp + 0x60]
        R.eax = ((R.ebx >>> 0)) | 0; // 5252aa: mov eax, ebx
        pc = 0x5252ac; continue;
      case 0x5252ac:
        R.edx = (R.m.u32(((R.eax + 0x28) | 0) >>> 0)) | 0; // 5252ac: mov edx, dword ptr [eax + 0x28]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 5252af: xor ecx, ecx
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 5252b1: test edx, edx
        if (R.cLE) { pc = 0x5252cb; continue; } // 5252b3: jle 0x5252cb
        pc = 0x5252b5; continue;
      case 0x5252b5:
        R.edx = ((R.eax >>> 0)) | 0; // 5252b5: mov edx, eax
        pc = 0x5252b7; continue;
      case 0x5252b7:
        R.ebp = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 5252b7: mov ebp, dword ptr [edx]
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 5252b9: inc ecx
        R.edx = (R.add((R.edx >>> 0), 0x4, 32)) | 0; // 5252ba: add edx, 4
        R.m.w32(((R.edi + R.ebp * 4) | 0) >>> 0, 0x1); // 5252bd: mov dword ptr [edi + ebp*4], 1
        R.ebp = (R.m.u32(((R.eax + 0x28) | 0) >>> 0)) | 0; // 5252c4: mov ebp, dword ptr [eax + 0x28]
        R.sub((R.ecx >>> 0), (R.ebp >>> 0), 32); // 5252c7: cmp ecx, ebp
        if (R.cL) { pc = 0x5252b7; continue; } // 5252c9: jl 0x5252b7
        pc = 0x5252cb; continue;
      case 0x5252cb:
        R.edx = (R.m.u32(((R.eax + 0x1c0) | 0) >>> 0)) | 0; // 5252cb: mov edx, dword ptr [eax + 0x1c0]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 5252d1: xor ecx, ecx
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 5252d3: test edx, edx
        if (R.cLE) { pc = 0x5252f1; continue; } // 5252d5: jle 0x5252f1
        pc = 0x5252d7; continue;
      case 0x5252d7:
        R.edx = (((R.eax + 0x30) | 0)) | 0; // 5252d7: lea edx, [eax + 0x30]
        pc = 0x5252da; continue;
      case 0x5252da:
        R.ebp = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 5252da: mov ebp, dword ptr [edx]
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 5252dc: inc ecx
        R.edx = (R.add((R.edx >>> 0), 0x4, 32)) | 0; // 5252dd: add edx, 4
        R.m.w32(((R.edi + R.ebp * 4) | 0) >>> 0, 0x1); // 5252e0: mov dword ptr [edi + ebp*4], 1
        R.ebp = (R.m.u32(((R.eax + 0x1c0) | 0) >>> 0)) | 0; // 5252e7: mov ebp, dword ptr [eax + 0x1c0]
        R.sub((R.ecx >>> 0), (R.ebp >>> 0), 32); // 5252ed: cmp ecx, ebp
        if (R.cL) { pc = 0x5252da; continue; } // 5252ef: jl 0x5252da
        pc = 0x5252f1; continue;
      case 0x5252f1:
        R.ecx = (R.m.u32(((0xae2350) | 0) >>> 0)) | 0; // 5252f1: mov ecx, dword ptr [0xae2350]
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 5252f7: inc esi
        R.eax = (R.add((R.eax >>> 0), 0x1c8, 32)) | 0; // 5252f8: add eax, 0x1c8
        R.sub((R.esi >>> 0), (R.ecx >>> 0), 32); // 5252fd: cmp esi, ecx
        if (R.cL) { pc = 0x5252ac; continue; } // 5252ff: jl 0x5252ac
        pc = 0x525301; continue;
      case 0x525301:
        R.push((R.ebx >>> 0)); // 525301: push ebx
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 525302: call 0x9452ca
        R.ecx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 525307: mov ecx, dword ptr [0xae2364]
        R.edi = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 52530d: mov edi, dword ptr [0xae23bc]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 525313: add esp, 4
        pc = 0x525316; continue;
      case 0x525316:
        R.eax = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 525316: mov eax, dword ptr [esp + 0x38]
        R.ebp = ((R.edi >>> 0)) | 0; // 52531a: mov ebp, edi
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 52531c: cmp edi, eax
        if (!R.cBE) { pc = 0x525961; continue; } // 52531e: ja 0x525961
        pc = 0x525324; continue;
      case 0x525324:
        R.esi = (0x96) | 0; // 525324: mov esi, 0x96
        pc = 0x525331; continue; // 525329: jmp 0x525331
      case 0x52532b:
        R.ecx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 52532b: mov ecx, dword ptr [0xae2364]
        pc = 0x525331; continue;
      case 0x525331:
        R.sub(R.m.u8(((R.edi + 0x5f) | 0) >>> 0), 0x6, 8); // 525331: cmp byte ptr [edi + 0x5f], 6
        if (!R.zf) { pc = 0x525349; continue; } // 525335: jne 0x525349
        pc = 0x525337; continue;
      case 0x525337:
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 525337: mov ecx, dword ptr [edi]
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 525339: mov edx, dword ptr [esp + 0x10]
        R.m.w32(((R.edx + R.ecx * 4) | 0) >>> 0, 0x0); // 52533d: mov dword ptr [edx + ecx*4], 0
        pc = 0x525952; continue; // 525344: jmp 0x525952
      case 0x525349:
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 525349: mov edx, dword ptr [edi]
        R.eax = (R.m.u32(((R.esp + 0x60) | 0) >>> 0)) | 0; // 52534b: mov eax, dword ptr [esp + 0x60]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edx >>> 0)); // 52534f: mov dword ptr [esp + 0x1c], edx
        R.sub(R.m.u32(((R.eax + R.edx * 4) | 0) >>> 0), 0x0, 32); // 525353: cmp dword ptr [eax + edx*4], 0
        if (R.zf) { pc = 0x525368; continue; } // 525357: je 0x525368
        pc = 0x525359; continue;
      case 0x525359:
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 525359: mov ecx, dword ptr [esp + 0x10]
        R.m.w32(((R.ecx + R.edx * 4) | 0) >>> 0, (R.ebp >>> 0)); // 52535d: mov dword ptr [ecx + edx*4], ebp
        R.ebp = (R.add((R.ebp >>> 0), 0x6e, 32)) | 0; // 525360: add ebp, 0x6e
        pc = 0x525952; continue; // 525363: jmp 0x525952
      case 0x525368:
        R.ecx = (R.add((R.ecx >>> 0), 0xfffffff0, 32)) | 0; // 525368: add ecx, -0x10
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 52536b: cmp edx, ecx
        if (R.cL) { pc = 0x52537e; continue; } // 52536d: jl 0x52537e
        pc = 0x52536f; continue;
      case 0x52536f:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 52536f: mov eax, dword ptr [esp + 0x10]
        R.m.w32(((R.eax + R.edx * 4) | 0) >>> 0, (R.ebp >>> 0)); // 525373: mov dword ptr [eax + edx*4], ebp
        R.ebp = (R.add((R.ebp >>> 0), 0x6e, 32)) | 0; // 525376: add ebp, 0x6e
        pc = 0x525952; continue; // 525379: jmp 0x525952
      case 0x52537e:
        R.ecx = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 52537e: mov ecx, dword ptr [edi + 4]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 525381: test ecx, ecx
        if (R.zf) { pc = 0x52548d; continue; } // 525383: je 0x52548d
        pc = 0x525389; continue;
      case 0x525389:
        R.eax = (R.m.u32(((R.edi + 0x8) | 0) >>> 0)) | 0; // 525389: mov eax, dword ptr [edi + 8]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 52538c: test eax, eax
        if (R.zf) { pc = 0x52548d; continue; } // 52538e: je 0x52548d
        pc = 0x525394; continue;
      case 0x525394:
        R.esi = (0x9b5ac0) | 0; // 525394: mov esi, 0x9b5ac0
        R.edx = ((R.ecx >>> 0)) | 0; // 525399: mov edx, ecx
        pc = 0x52539b; continue;
      case 0x52539b:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.edx) | 0) >>> 0)) & 0xff) << 0)) | 0; // 52539b: mov bl, byte ptr [edx]
        R.eax = ((R.eax & 0xffffff00) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 52539d: mov al, bl
        R.sub(((R.ebx >>> 0) & 0xff), R.m.u8(((R.esi) | 0) >>> 0), 8); // 52539f: cmp bl, byte ptr [esi]
        if (!R.zf) { pc = 0x5253bf; continue; } // 5253a1: jne 0x5253bf
        pc = 0x5253a3; continue;
      case 0x5253a3:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 5253a3: test al, al
        if (R.zf) { pc = 0x5253bb; continue; } // 5253a5: je 0x5253bb
        pc = 0x5253a7; continue;
      case 0x5253a7:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.edx + 0x1) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5253a7: mov bl, byte ptr [edx + 1]
        R.eax = ((R.eax & 0xffffff00) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 5253aa: mov al, bl
        R.sub(((R.ebx >>> 0) & 0xff), R.m.u8(((R.esi + 0x1) | 0) >>> 0), 8); // 5253ac: cmp bl, byte ptr [esi + 1]
        if (!R.zf) { pc = 0x5253bf; continue; } // 5253af: jne 0x5253bf
        pc = 0x5253b1; continue;
      case 0x5253b1:
        R.edx = (R.add((R.edx >>> 0), 0x2, 32)) | 0; // 5253b1: add edx, 2
        R.esi = (R.add((R.esi >>> 0), 0x2, 32)) | 0; // 5253b4: add esi, 2
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 5253b7: test al, al
        if (!R.zf) { pc = 0x52539b; continue; } // 5253b9: jne 0x52539b
        pc = 0x5253bb; continue;
      case 0x5253bb:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5253bb: xor eax, eax
        pc = 0x5253c4; continue; // 5253bd: jmp 0x5253c4
      case 0x5253bf:
        R.eax = (R.sub((R.eax >>> 0), (R.eax >>> 0), 32, R.cf ? 1 : 0)) | 0; // 5253bf: sbb eax, eax
        R.eax = (R.sub((R.eax >>> 0), 0xffffffff, 32, R.cf ? 1 : 0)) | 0; // 5253c1: sbb eax, -1
        pc = 0x5253c4; continue;
      case 0x5253c4:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5253c4: test eax, eax
        if (!R.zf) { pc = 0x5253fd; continue; } // 5253c6: jne 0x5253fd
        pc = 0x5253c8; continue;
      case 0x5253c8:
        R.edx = (R.m.u32(((R.edi + 0x8) | 0) >>> 0)) | 0; // 5253c8: mov edx, dword ptr [edi + 8]
        R.esi = (0x9b5ab8) | 0; // 5253cb: mov esi, 0x9b5ab8
        pc = 0x5253d0; continue;
      case 0x5253d0:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.edx) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5253d0: mov bl, byte ptr [edx]
        R.eax = ((R.eax & 0xffffff00) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 5253d2: mov al, bl
        R.sub(((R.ebx >>> 0) & 0xff), R.m.u8(((R.esi) | 0) >>> 0), 8); // 5253d4: cmp bl, byte ptr [esi]
        if (!R.zf) { pc = 0x5253f4; continue; } // 5253d6: jne 0x5253f4
        pc = 0x5253d8; continue;
      case 0x5253d8:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 5253d8: test al, al
        if (R.zf) { pc = 0x5253f0; continue; } // 5253da: je 0x5253f0
        pc = 0x5253dc; continue;
      case 0x5253dc:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.edx + 0x1) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5253dc: mov bl, byte ptr [edx + 1]
        R.eax = ((R.eax & 0xffffff00) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 5253df: mov al, bl
        R.sub(((R.ebx >>> 0) & 0xff), R.m.u8(((R.esi + 0x1) | 0) >>> 0), 8); // 5253e1: cmp bl, byte ptr [esi + 1]
        if (!R.zf) { pc = 0x5253f4; continue; } // 5253e4: jne 0x5253f4
        pc = 0x5253e6; continue;
      case 0x5253e6:
        R.edx = (R.add((R.edx >>> 0), 0x2, 32)) | 0; // 5253e6: add edx, 2
        R.esi = (R.add((R.esi >>> 0), 0x2, 32)) | 0; // 5253e9: add esi, 2
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 5253ec: test al, al
        if (!R.zf) { pc = 0x5253d0; continue; } // 5253ee: jne 0x5253d0
        pc = 0x5253f0; continue;
      case 0x5253f0:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5253f0: xor eax, eax
        pc = 0x5253f9; continue; // 5253f2: jmp 0x5253f9
      case 0x5253f4:
        R.eax = (R.sub((R.eax >>> 0), (R.eax >>> 0), 32, R.cf ? 1 : 0)) | 0; // 5253f4: sbb eax, eax
        R.eax = (R.sub((R.eax >>> 0), 0xffffffff, 32, R.cf ? 1 : 0)) | 0; // 5253f6: sbb eax, -1
        pc = 0x5253f9; continue;
      case 0x5253f9:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5253f9: test eax, eax
        if (R.zf) { pc = 0x52546c; continue; } // 5253fb: je 0x52546c
        pc = 0x5253fd; continue;
      case 0x5253fd:
        R.esi = (0x9b5ab0) | 0; // 5253fd: mov esi, 0x9b5ab0
        pc = 0x525402; continue;
      case 0x525402:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx) | 0) >>> 0)) & 0xff) << 0)) | 0; // 525402: mov dl, byte ptr [ecx]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 525404: mov bl, byte ptr [esi]
        R.eax = ((R.eax & 0xffffff00) | (((((R.edx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 525406: mov al, dl
        R.sub(((R.edx >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 525408: cmp dl, bl
        if (!R.zf) { pc = 0x52542a; continue; } // 52540a: jne 0x52542a
        pc = 0x52540c; continue;
      case 0x52540c:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 52540c: test al, al
        if (R.zf) { pc = 0x525426; continue; } // 52540e: je 0x525426
        pc = 0x525410; continue;
      case 0x525410:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x1) | 0) >>> 0)) & 0xff) << 0)) | 0; // 525410: mov al, byte ptr [ecx + 1]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi + 0x1) | 0) >>> 0)) & 0xff) << 0)) | 0; // 525413: mov bl, byte ptr [esi + 1]
        R.edx = ((R.edx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 525416: mov dl, al
        R.sub(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 525418: cmp al, bl
        if (!R.zf) { pc = 0x52542a; continue; } // 52541a: jne 0x52542a
        pc = 0x52541c; continue;
      case 0x52541c:
        R.ecx = (R.add((R.ecx >>> 0), 0x2, 32)) | 0; // 52541c: add ecx, 2
        R.esi = (R.add((R.esi >>> 0), 0x2, 32)) | 0; // 52541f: add esi, 2
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 525422: test dl, dl
        if (!R.zf) { pc = 0x525402; continue; } // 525424: jne 0x525402
        pc = 0x525426; continue;
      case 0x525426:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 525426: xor eax, eax
        pc = 0x52542f; continue; // 525428: jmp 0x52542f
      case 0x52542a:
        R.eax = (R.sub((R.eax >>> 0), (R.eax >>> 0), 32, R.cf ? 1 : 0)) | 0; // 52542a: sbb eax, eax
        R.eax = (R.sub((R.eax >>> 0), 0xffffffff, 32, R.cf ? 1 : 0)) | 0; // 52542c: sbb eax, -1
        pc = 0x52542f; continue;
      case 0x52542f:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 52542f: test eax, eax
        if (!R.zf) { pc = 0x525484; continue; } // 525431: jne 0x525484
        pc = 0x525433; continue;
      case 0x525433:
        R.eax = (R.m.u32(((R.edi + 0x8) | 0) >>> 0)) | 0; // 525433: mov eax, dword ptr [edi + 8]
        R.esi = (0x9b5aa4) | 0; // 525436: mov esi, 0x9b5aa4
        pc = 0x52543b; continue;
      case 0x52543b:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax) | 0) >>> 0)) & 0xff) << 0)) | 0; // 52543b: mov dl, byte ptr [eax]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 52543d: mov bl, byte ptr [esi]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.edx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 52543f: mov cl, dl
        R.sub(((R.edx >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 525441: cmp dl, bl
        if (!R.zf) { pc = 0x525463; continue; } // 525443: jne 0x525463
        pc = 0x525445; continue;
      case 0x525445:
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 525445: test cl, cl
        if (R.zf) { pc = 0x52545f; continue; } // 525447: je 0x52545f
        pc = 0x525449; continue;
      case 0x525449:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x1) | 0) >>> 0)) & 0xff) << 0)) | 0; // 525449: mov dl, byte ptr [eax + 1]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi + 0x1) | 0) >>> 0)) & 0xff) << 0)) | 0; // 52544c: mov bl, byte ptr [esi + 1]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.edx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 52544f: mov cl, dl
        R.sub(((R.edx >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 525451: cmp dl, bl
        if (!R.zf) { pc = 0x525463; continue; } // 525453: jne 0x525463
        pc = 0x525455; continue;
      case 0x525455:
        R.eax = (R.add((R.eax >>> 0), 0x2, 32)) | 0; // 525455: add eax, 2
        R.esi = (R.add((R.esi >>> 0), 0x2, 32)) | 0; // 525458: add esi, 2
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 52545b: test cl, cl
        if (!R.zf) { pc = 0x52543b; continue; } // 52545d: jne 0x52543b
        pc = 0x52545f; continue;
      case 0x52545f:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 52545f: xor eax, eax
        pc = 0x525468; continue; // 525461: jmp 0x525468
      case 0x525463:
        R.eax = (R.sub((R.eax >>> 0), (R.eax >>> 0), 32, R.cf ? 1 : 0)) | 0; // 525463: sbb eax, eax
        R.eax = (R.sub((R.eax >>> 0), 0xffffffff, 32, R.cf ? 1 : 0)) | 0; // 525465: sbb eax, -1
        pc = 0x525468; continue;
      case 0x525468:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 525468: test eax, eax
        if (!R.zf) { pc = 0x525484; continue; } // 52546a: jne 0x525484
        pc = 0x52546c; continue;
      case 0x52546c:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 52546c: mov eax, dword ptr [esp + 0x10]
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 525470: mov ecx, dword ptr [esp + 0x1c]
        R.esi = (0x96) | 0; // 525474: mov esi, 0x96
        R.m.w32(((R.eax + R.ecx * 4) | 0) >>> 0, (R.ebp >>> 0)); // 525479: mov dword ptr [eax + ecx*4], ebp
        R.ebp = (R.add((R.ebp >>> 0), 0x6e, 32)) | 0; // 52547c: add ebp, 0x6e
        pc = 0x525952; continue; // 52547f: jmp 0x525952
      case 0x525484:
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 525484: mov edx, dword ptr [esp + 0x1c]
        R.esi = (0x96) | 0; // 525488: mov esi, 0x96
        pc = 0x52548d; continue;
      case 0x52548d:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x17) | 0) >>> 0)) & 0xff) << 0)) | 0; // 52548d: mov bl, byte ptr [esp + 0x17]
        R.eax = (R.m.u32(((R.edi + 0x1a) | 0) >>> 0)) | 0; // 525491: mov eax, dword ptr [edi + 0x1a]
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 525494: test bl, bl
        if (!R.zf) { pc = 0x5254b5; continue; } // 525496: jne 0x5254b5
        pc = 0x525498; continue;
      case 0x525498:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 525498: test eax, eax
        if (R.zf) { pc = 0x5254fb; continue; } // 52549a: je 0x5254fb
        pc = 0x52549c; continue;
      case 0x52549c:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x11c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 52549c: mov cl, byte ptr [eax + 0x11c]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 5254a2: test cl, cl
        if (R.zf) { pc = 0x5254fb; continue; } // 5254a4: je 0x5254fb
        pc = 0x5254a6; continue;
      case 0x5254a6:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5254a6: mov eax, dword ptr [esp + 0x10]
        R.m.w32(((R.eax + R.edx * 4) | 0) >>> 0, (R.ebp >>> 0)); // 5254aa: mov dword ptr [eax + edx*4], ebp
        R.ebp = (R.add((R.ebp >>> 0), 0x6e, 32)) | 0; // 5254ad: add ebp, 0x6e
        pc = 0x525952; continue; // 5254b0: jmp 0x525952
      case 0x5254b5:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5254b5: test eax, eax
        if (R.zf) { pc = 0x52551b; continue; } // 5254b7: je 0x52551b
        pc = 0x5254b9; continue;
      case 0x5254b9:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x11c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5254b9: mov cl, byte ptr [eax + 0x11c]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 5254bf: test cl, cl
        if (R.zf) { pc = 0x52551b; continue; } // 5254c1: je 0x52551b
        pc = 0x5254c3; continue;
      case 0x5254c3:
        R.eax = (R.m.u32(((R.edi + 0x39) | 0) >>> 0)) | 0; // 5254c3: mov eax, dword ptr [edi + 0x39]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5254c6: test eax, eax
        if (R.zf) { pc = 0x5254dc; continue; } // 5254c8: je 0x5254dc
        pc = 0x5254ca; continue;
      case 0x5254ca:
        R.eax = (R.m.u32(((R.eax + 0x57) | 0) >>> 0)) | 0; // 5254ca: mov eax, dword ptr [eax + 0x57]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5254cd: test eax, eax
        if (R.zf) { pc = 0x5254dc; continue; } // 5254cf: je 0x5254dc
        pc = 0x5254d1; continue;
      case 0x5254d1:
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5254d1: mov ecx, dword ptr [eax]
        R.eax = (R.m.u32(((0x9cf764) | 0) >>> 0)) | 0; // 5254d3: mov eax, dword ptr [0x9cf764]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 5254d8: cmp ecx, eax
        if (!R.zf) { pc = 0x5254ea; continue; } // 5254da: jne 0x5254ea
        pc = 0x5254dc; continue;
      case 0x5254dc:
        R.push(0x14); // 5254dc: push 0x14
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5254de: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5254e3: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5254e6: test eax, eax
        if (!R.zf) { pc = 0x52551b; continue; } // 5254e8: jne 0x52551b
        pc = 0x5254ea; continue;
      case 0x5254ea:
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 5254ea: mov edx, dword ptr [edi]
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5254ec: mov eax, dword ptr [esp + 0x10]
        R.m.w32(((R.eax + R.edx * 4) | 0) >>> 0, (R.ebp >>> 0)); // 5254f0: mov dword ptr [eax + edx*4], ebp
        R.ebp = (R.add((R.ebp >>> 0), 0x6e, 32)) | 0; // 5254f3: add ebp, 0x6e
        pc = 0x525952; continue; // 5254f6: jmp 0x525952
      case 0x5254fb:
        R.eax = (R.m.u32(((R.edi + 0x1e) | 0) >>> 0)) | 0; // 5254fb: mov eax, dword ptr [edi + 0x1e]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5254fe: test eax, eax
        if (R.zf) { pc = 0x525564; continue; } // 525500: je 0x525564
        pc = 0x525502; continue;
      case 0x525502:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x11c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 525502: mov cl, byte ptr [eax + 0x11c]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 525508: test cl, cl
        if (R.zf) { pc = 0x525564; continue; } // 52550a: je 0x525564
        pc = 0x52550c; continue;
      case 0x52550c:
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 52550c: mov ecx, dword ptr [esp + 0x10]
        R.m.w32(((R.ecx + R.edx * 4) | 0) >>> 0, (R.ebp >>> 0)); // 525510: mov dword ptr [ecx + edx*4], ebp
        R.ebp = (R.add((R.ebp >>> 0), 0x6e, 32)) | 0; // 525513: add ebp, 0x6e
        pc = 0x525952; continue; // 525516: jmp 0x525952
      case 0x52551b:
        R.eax = (R.m.u32(((R.edi + 0x1e) | 0) >>> 0)) | 0; // 52551b: mov eax, dword ptr [edi + 0x1e]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 52551e: test eax, eax
        if (R.zf) { pc = 0x52558b; continue; } // 525520: je 0x52558b
        pc = 0x525522; continue;
      case 0x525522:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x11c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 525522: mov cl, byte ptr [eax + 0x11c]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 525528: test cl, cl
        if (R.zf) { pc = 0x52558b; continue; } // 52552a: je 0x52558b
        pc = 0x52552c; continue;
      case 0x52552c:
        R.eax = (R.m.u32(((R.edi + 0x39) | 0) >>> 0)) | 0; // 52552c: mov eax, dword ptr [edi + 0x39]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 52552f: test eax, eax
        if (R.zf) { pc = 0x52558b; continue; } // 525531: je 0x52558b
        pc = 0x525533; continue;
      case 0x525533:
        R.eax = (R.m.u32(((R.eax + 0x57) | 0) >>> 0)) | 0; // 525533: mov eax, dword ptr [eax + 0x57]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 525536: test eax, eax
        if (R.zf) { pc = 0x52558b; continue; } // 525538: je 0x52558b
        pc = 0x52553a; continue;
      case 0x52553a:
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 52553a: mov edx, dword ptr [eax]
        R.eax = (R.m.u32(((0x9cf764) | 0) >>> 0)) | 0; // 52553c: mov eax, dword ptr [0x9cf764]
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 525541: cmp edx, eax
        if (R.zf) { pc = 0x52558b; continue; } // 525543: je 0x52558b
        pc = 0x525545; continue;
      case 0x525545:
        R.push(0x32); // 525545: push 0x32
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 525547: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 52554c: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 52554f: test eax, eax
        if (!R.zf) { pc = 0x52558b; continue; } // 525551: jne 0x52558b
        pc = 0x525553; continue;
      case 0x525553:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 525553: mov eax, dword ptr [edi]
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 525555: mov ecx, dword ptr [esp + 0x10]
        R.m.w32(((R.ecx + R.eax * 4) | 0) >>> 0, (R.ebp >>> 0)); // 525559: mov dword ptr [ecx + eax*4], ebp
        R.ebp = (R.add((R.ebp >>> 0), 0x6e, 32)) | 0; // 52555c: add ebp, 0x6e
        pc = 0x525952; continue; // 52555f: jmp 0x525952
      case 0x525564:
        R.eax = (R.m.u32(((R.edi + 0x39) | 0) >>> 0)) | 0; // 525564: mov eax, dword ptr [edi + 0x39]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 525567: test eax, eax
        if (R.zf) { pc = 0x5255d5; continue; } // 525569: je 0x5255d5
        pc = 0x52556b; continue;
      case 0x52556b:
        R.eax = (R.m.u32(((R.eax + 0x53) | 0) >>> 0)) | 0; // 52556b: mov eax, dword ptr [eax + 0x53]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 52556e: test eax, eax
        if (R.zf) { pc = 0x5255d5; continue; } // 525570: je 0x5255d5
        pc = 0x525572; continue;
      case 0x525572:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x11c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 525572: mov cl, byte ptr [eax + 0x11c]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 525578: test cl, cl
        if (R.zf) { pc = 0x5255d5; continue; } // 52557a: je 0x5255d5
        pc = 0x52557c; continue;
      case 0x52557c:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 52557c: mov eax, dword ptr [esp + 0x10]
        R.m.w32(((R.eax + R.edx * 4) | 0) >>> 0, (R.ebp >>> 0)); // 525580: mov dword ptr [eax + edx*4], ebp
        R.ebp = (R.add((R.ebp >>> 0), 0x6e, 32)) | 0; // 525583: add ebp, 0x6e
        pc = 0x525952; continue; // 525586: jmp 0x525952
      case 0x52558b:
        R.eax = (R.m.u32(((R.edi + 0x39) | 0) >>> 0)) | 0; // 52558b: mov eax, dword ptr [edi + 0x39]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 52558e: test eax, eax
        if (R.zf) { pc = 0x5255d5; continue; } // 525590: je 0x5255d5
        pc = 0x525592; continue;
      case 0x525592:
        R.ecx = (R.m.u32(((R.eax + 0x53) | 0) >>> 0)) | 0; // 525592: mov ecx, dword ptr [eax + 0x53]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 525595: test ecx, ecx
        if (R.zf) { pc = 0x5255d5; continue; } // 525597: je 0x5255d5
        pc = 0x525599; continue;
      case 0x525599:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x11c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 525599: mov dl, byte ptr [ecx + 0x11c]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 52559f: test dl, dl
        if (R.zf) { pc = 0x5255d5; continue; } // 5255a1: je 0x5255d5
        pc = 0x5255a3; continue;
      case 0x5255a3:
        R.eax = (R.m.u32(((R.eax + 0x57) | 0) >>> 0)) | 0; // 5255a3: mov eax, dword ptr [eax + 0x57]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5255a6: test eax, eax
        if (R.zf) { pc = 0x5255b6; continue; } // 5255a8: je 0x5255b6
        pc = 0x5255aa; continue;
      case 0x5255aa:
        R.ecx = (R.m.u32(((0x9cf764) | 0) >>> 0)) | 0; // 5255aa: mov ecx, dword ptr [0x9cf764]
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5255b0: mov edx, dword ptr [eax]
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 5255b2: cmp edx, ecx
        if (!R.zf) { pc = 0x5255c4; continue; } // 5255b4: jne 0x5255c4
        pc = 0x5255b6; continue;
      case 0x5255b6:
        R.push(0x23); // 5255b6: push 0x23
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5255b8: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5255bd: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5255c0: test eax, eax
        if (!R.zf) { pc = 0x5255d5; continue; } // 5255c2: jne 0x5255d5
        pc = 0x5255c4; continue;
      case 0x5255c4:
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 5255c4: mov edx, dword ptr [edi]
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5255c6: mov eax, dword ptr [esp + 0x10]
        R.m.w32(((R.eax + R.edx * 4) | 0) >>> 0, (R.ebp >>> 0)); // 5255ca: mov dword ptr [eax + edx*4], ebp
        R.ebp = (R.add((R.ebp >>> 0), 0x6e, 32)) | 0; // 5255cd: add ebp, 0x6e
        pc = 0x525952; continue; // 5255d0: jmp 0x525952
      case 0x5255d5:
        R.eax = (R.m.u32(((R.edi + 0x24) | 0) >>> 0)) | 0; // 5255d5: mov eax, dword ptr [edi + 0x24]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5255d8: test eax, eax
        if (R.zf) { pc = 0x5255f8; continue; } // 5255da: je 0x5255f8
        pc = 0x5255dc; continue;
      case 0x5255dc:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x28) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5255dc: mov al, byte ptr [edi + 0x28]
        R.sub(((R.eax >>> 0) & 0xff), 0x5, 8); // 5255df: cmp al, 5
        if (R.zf) { pc = 0x5255e7; continue; } // 5255e1: je 0x5255e7
        pc = 0x5255e3; continue;
      case 0x5255e3:
        R.sub(((R.eax >>> 0) & 0xff), 0xc, 8); // 5255e3: cmp al, 0xc
        if (!R.zf) { pc = 0x5255f8; continue; } // 5255e5: jne 0x5255f8
        pc = 0x5255e7; continue;
      case 0x5255e7:
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 5255e7: mov ecx, dword ptr [edi]
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5255e9: mov edx, dword ptr [esp + 0x10]
        R.m.w32(((R.edx + R.ecx * 4) | 0) >>> 0, (R.ebp >>> 0)); // 5255ed: mov dword ptr [edx + ecx*4], ebp
        R.ebp = (R.add((R.ebp >>> 0), 0x6e, 32)) | 0; // 5255f0: add ebp, 0x6e
        pc = 0x525952; continue; // 5255f3: jmp 0x525952
      case 0x5255f8:
        R.eax = (R.m.u32(((R.edi + 0x39) | 0) >>> 0)) | 0; // 5255f8: mov eax, dword ptr [edi + 0x39]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5255fb: test eax, eax
        if (R.zf) { pc = 0x52561f; continue; } // 5255fd: je 0x52561f
        pc = 0x5255ff; continue;
      case 0x5255ff:
        R.sub(R.m.u16(((R.eax + 0x80) | 0) >>> 0), 0x1d4c, 16); // 5255ff: cmp word ptr [eax + 0x80], 0x1d4c
        if (R.cL) { pc = 0x52561f; continue; } // 525608: jl 0x52561f
        pc = 0x52560a; continue;
      case 0x52560a:
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 52560a: test bl, bl
        if (!R.zf) { pc = 0x525623; continue; } // 52560c: jne 0x525623
        pc = 0x52560e; continue;
      case 0x52560e:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 52560e: mov eax, dword ptr [edi]
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 525610: mov ecx, dword ptr [esp + 0x10]
        R.m.w32(((R.ecx + R.eax * 4) | 0) >>> 0, (R.ebp >>> 0)); // 525614: mov dword ptr [ecx + eax*4], ebp
        R.ebp = (R.add((R.ebp >>> 0), 0x6e, 32)) | 0; // 525617: add ebp, 0x6e
        pc = 0x525952; continue; // 52561a: jmp 0x525952
      case 0x52561f:
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 52561f: test bl, bl
        if (R.zf) { pc = 0x525661; continue; } // 525621: je 0x525661
        pc = 0x525623; continue;
      case 0x525623:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 525623: test eax, eax
        if (R.zf) { pc = 0x525661; continue; } // 525625: je 0x525661
        pc = 0x525627; continue;
      case 0x525627:
        R.ecx = (R.m.u32(((R.eax + 0x53) | 0) >>> 0)) | 0; // 525627: mov ecx, dword ptr [eax + 0x53]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 52562a: test ecx, ecx
        if (R.zf) { pc = 0x525661; continue; } // 52562c: je 0x525661
        pc = 0x52562e; continue;
      case 0x52562e:
        R.sub(R.m.u8(((R.ecx + 0x85) | 0) >>> 0), 0xa, 8); // 52562e: cmp byte ptr [ecx + 0x85], 0xa
        if (R.cLE) { pc = 0x525661; continue; } // 525635: jle 0x525661
        pc = 0x525637; continue;
      case 0x525637:
        R.sub(R.m.u16(((R.eax + 0x80) | 0) >>> 0), 0x1d4c, 16); // 525637: cmp word ptr [eax + 0x80], 0x1d4c
        if (R.cL) { pc = 0x525661; continue; } // 525640: jl 0x525661
        pc = 0x525642; continue;
      case 0x525642:
        R.push(0x3); // 525642: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 525644: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 525649: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 52564c: test eax, eax
        if (!R.zf) { pc = 0x525661; continue; } // 52564e: jne 0x525661
        pc = 0x525650; continue;
      case 0x525650:
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 525650: mov edx, dword ptr [edi]
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 525652: mov eax, dword ptr [esp + 0x10]
        R.m.w32(((R.eax + R.edx * 4) | 0) >>> 0, (R.ebp >>> 0)); // 525656: mov dword ptr [eax + edx*4], ebp
        R.ebp = (R.add((R.ebp >>> 0), 0x6e, 32)) | 0; // 525659: add ebp, 0x6e
        pc = 0x525952; continue; // 52565c: jmp 0x525952
      case 0x525661:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x22) | 0) >>> 0)) & 0xff) << 0)) | 0; // 525661: mov al, byte ptr [edi + 0x22]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 525664: test al, al
        if (R.cBE) { pc = 0x52567d; continue; } // 525666: jbe 0x52567d
        pc = 0x525668; continue;
      case 0x525668:
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 525668: test bl, bl
        if (!R.zf) { pc = 0x525681; continue; } // 52566a: jne 0x525681
        pc = 0x52566c; continue;
      case 0x52566c:
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 52566c: mov ecx, dword ptr [edi]
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 52566e: mov edx, dword ptr [esp + 0x10]
        R.m.w32(((R.edx + R.ecx * 4) | 0) >>> 0, (R.ebp >>> 0)); // 525672: mov dword ptr [edx + ecx*4], ebp
        R.ebp = (R.add((R.ebp >>> 0), 0x6e, 32)) | 0; // 525675: add ebp, 0x6e
        pc = 0x525952; continue; // 525678: jmp 0x525952
      case 0x52567d:
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 52567d: test bl, bl
        if (R.zf) { pc = 0x5256b8; continue; } // 52567f: je 0x5256b8
        pc = 0x525681; continue;
      case 0x525681:
        R.eax = (R.m.u32(((R.edi + 0x39) | 0) >>> 0)) | 0; // 525681: mov eax, dword ptr [edi + 0x39]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 525684: test eax, eax
        if (R.zf) { pc = 0x5256b0; continue; } // 525686: je 0x5256b0
        pc = 0x525688; continue;
      case 0x525688:
        R.eax = (R.m.u32(((R.eax + 0x53) | 0) >>> 0)) | 0; // 525688: mov eax, dword ptr [eax + 0x53]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 52568b: test eax, eax
        if (R.zf) { pc = 0x5256b0; continue; } // 52568d: je 0x5256b0
        pc = 0x52568f; continue;
      case 0x52568f:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x11c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 52568f: mov cl, byte ptr [eax + 0x11c]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 525695: test cl, cl
        if (R.zf) { pc = 0x5256b0; continue; } // 525697: je 0x5256b0
        pc = 0x525699; continue;
      case 0x525699:
        R.sub(R.m.u8(((R.edi + 0x5f) | 0) >>> 0), 0x1, 8); // 525699: cmp byte ptr [edi + 0x5f], 1
        if (!R.zf) { pc = 0x5256b0; continue; } // 52569d: jne 0x5256b0
        pc = 0x52569f; continue;
      case 0x52569f:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 52569f: mov eax, dword ptr [edi]
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5256a1: mov ecx, dword ptr [esp + 0x10]
        R.m.w32(((R.ecx + R.eax * 4) | 0) >>> 0, (R.ebp >>> 0)); // 5256a5: mov dword ptr [ecx + eax*4], ebp
        R.ebp = (R.add((R.ebp >>> 0), 0x6e, 32)) | 0; // 5256a8: add ebp, 0x6e
        pc = 0x525952; continue; // 5256ab: jmp 0x525952
      case 0x5256b0:
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 5256b0: test bl, bl
        if (!R.zf) { pc = 0x52576e; continue; } // 5256b2: jne 0x52576e
        pc = 0x5256b8; continue;
      case 0x5256b8:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x5f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5256b8: mov cl, byte ptr [edi + 0x5f]
        R.sub(((R.ecx >>> 0) & 0xff), 0x1, 8); // 5256bb: cmp cl, 1
        if (R.zf) { pc = 0x5256c5; continue; } // 5256be: je 0x5256c5
        pc = 0x5256c0; continue;
      case 0x5256c0:
        R.sub(((R.ecx >>> 0) & 0xff), 0x3, 8); // 5256c0: cmp cl, 3
        if (!R.zf) { pc = 0x5256e3; continue; } // 5256c3: jne 0x5256e3
        pc = 0x5256c5; continue;
      case 0x5256c5:
        R.eax = (R.m.u32(((R.edi + 0x69) | 0) >>> 0)) | 0; // 5256c5: mov eax, dword ptr [edi + 0x69]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5256c8: test eax, eax
        if (R.zf) { pc = 0x5256e3; continue; } // 5256ca: je 0x5256e3
        pc = 0x5256cc; continue;
      case 0x5256cc:
        R.sub(R.m.u16(((R.eax + 0x4) | 0) >>> 0), ((R.esi >>> 0) & 0xffff), 16); // 5256cc: cmp word ptr [eax + 4], si
        if (R.cL) { pc = 0x5256e3; continue; } // 5256d0: jl 0x5256e3
        pc = 0x5256d2; continue;
      case 0x5256d2:
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 5256d2: mov edx, dword ptr [edi]
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5256d4: mov eax, dword ptr [esp + 0x10]
        R.m.w32(((R.eax + R.edx * 4) | 0) >>> 0, (R.ebp >>> 0)); // 5256d8: mov dword ptr [eax + edx*4], ebp
        R.ebp = (R.add((R.ebp >>> 0), 0x6e, 32)) | 0; // 5256db: add ebp, 0x6e
        pc = 0x525952; continue; // 5256de: jmp 0x525952
      case 0x5256e3:
        R.sub(((R.ecx >>> 0) & 0xff), 0x1, 8); // 5256e3: cmp cl, 1
        if (R.zf) { pc = 0x5256ed; continue; } // 5256e6: je 0x5256ed
        pc = 0x5256e8; continue;
      case 0x5256e8:
        R.sub(((R.ecx >>> 0) & 0xff), 0x3, 8); // 5256e8: cmp cl, 3
        if (!R.zf) { pc = 0x52571a; continue; } // 5256eb: jne 0x52571a
        pc = 0x5256ed; continue;
      case 0x5256ed:
        R.eax = (R.m.u32(((R.edi + 0x69) | 0) >>> 0)) | 0; // 5256ed: mov eax, dword ptr [edi + 0x69]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5256f0: test eax, eax
        if (R.zf) { pc = 0x52571a; continue; } // 5256f2: je 0x52571a
        pc = 0x5256f4; continue;
      case 0x5256f4:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.eax + 0x6) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5256f4: mov ax, word ptr [eax + 6]
        R.sub(((R.eax >>> 0) & 0xffff), ((R.esi >>> 0) & 0xffff), 16); // 5256f8: cmp ax, si
        if (!R.cL) { pc = 0x525709; continue; } // 5256fb: jge 0x525709
        pc = 0x5256fd; continue;
      case 0x5256fd:
        R.sub(((R.eax >>> 0) & 0xffff), 0xffff, 16); // 5256fd: cmp ax, 0xffff
        if (R.zf) { pc = 0x525709; continue; } // 525701: je 0x525709
        pc = 0x525703; continue;
      case 0x525703:
        R.sub(((R.eax >>> 0) & 0xffff), 0xfffe, 16); // 525703: cmp ax, 0xfffe
        if (!R.zf) { pc = 0x52571a; continue; } // 525707: jne 0x52571a
        pc = 0x525709; continue;
      case 0x525709:
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 525709: mov ecx, dword ptr [edi]
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 52570b: mov edx, dword ptr [esp + 0x10]
        R.m.w32(((R.edx + R.ecx * 4) | 0) >>> 0, (R.ebp >>> 0)); // 52570f: mov dword ptr [edx + ecx*4], ebp
        R.ebp = (R.add((R.ebp >>> 0), 0x6e, 32)) | 0; // 525712: add ebp, 0x6e
        pc = 0x525952; continue; // 525715: jmp 0x525952
      case 0x52571a:
        R.sub(((R.ecx >>> 0) & 0xff), 0x1, 8); // 52571a: cmp cl, 1
        if (R.zf) { pc = 0x525724; continue; } // 52571d: je 0x525724
        pc = 0x52571f; continue;
      case 0x52571f:
        R.sub(((R.ecx >>> 0) & 0xff), 0x3, 8); // 52571f: cmp cl, 3
        if (!R.zf) { pc = 0x525744; continue; } // 525722: jne 0x525744
        pc = 0x525724; continue;
      case 0x525724:
        R.eax = (R.m.u32(((R.edi + 0x69) | 0) >>> 0)) | 0; // 525724: mov eax, dword ptr [edi + 0x69]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 525727: test eax, eax
        if (R.zf) { pc = 0x525744; continue; } // 525729: je 0x525744
        pc = 0x52572b; continue;
      case 0x52572b:
        R.sub(R.m.u16(((R.eax + 0x8) | 0) >>> 0), 0xa0, 16); // 52572b: cmp word ptr [eax + 8], 0xa0
        if (R.cL) { pc = 0x525744; continue; } // 525731: jl 0x525744
        pc = 0x525733; continue;
      case 0x525733:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 525733: mov eax, dword ptr [edi]
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 525735: mov ecx, dword ptr [esp + 0x10]
        R.m.w32(((R.ecx + R.eax * 4) | 0) >>> 0, (R.ebp >>> 0)); // 525739: mov dword ptr [ecx + eax*4], ebp
        R.ebp = (R.add((R.ebp >>> 0), 0x6e, 32)) | 0; // 52573c: add ebp, 0x6e
        pc = 0x525952; continue; // 52573f: jmp 0x525952
      case 0x525744:
        R.sub(((R.ecx >>> 0) & 0xff), 0x1, 8); // 525744: cmp cl, 1
        if (R.zf) { pc = 0x52574e; continue; } // 525747: je 0x52574e
        pc = 0x525749; continue;
      case 0x525749:
        R.sub(((R.ecx >>> 0) & 0xff), 0x3, 8); // 525749: cmp cl, 3
        if (!R.zf) { pc = 0x52576e; continue; } // 52574c: jne 0x52576e
        pc = 0x52574e; continue;
      case 0x52574e:
        R.eax = (R.m.u32(((R.edi + 0x69) | 0) >>> 0)) | 0; // 52574e: mov eax, dword ptr [edi + 0x69]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 525751: test eax, eax
        if (R.zf) { pc = 0x52576e; continue; } // 525753: je 0x52576e
        pc = 0x525755; continue;
      case 0x525755:
        R.sub(R.m.u16(((R.eax + 0xa) | 0) >>> 0), 0x9b, 16); // 525755: cmp word ptr [eax + 0xa], 0x9b
        if (R.cL) { pc = 0x52576e; continue; } // 52575b: jl 0x52576e
        pc = 0x52575d; continue;
      case 0x52575d:
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 52575d: mov edx, dword ptr [edi]
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 52575f: mov eax, dword ptr [esp + 0x10]
        R.m.w32(((R.eax + R.edx * 4) | 0) >>> 0, (R.ebp >>> 0)); // 525763: mov dword ptr [eax + edx*4], ebp
        R.ebp = (R.add((R.ebp >>> 0), 0x6e, 32)) | 0; // 525766: add ebp, 0x6e
        pc = 0x525952; continue; // 525769: jmp 0x525952
      case 0x52576e:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x5f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 52576e: mov al, byte ptr [edi + 0x5f]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 525771: cmp al, 1
        if (R.zf) { pc = 0x525779; continue; } // 525773: je 0x525779
        pc = 0x525775; continue;
      case 0x525775:
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 525775: cmp al, 3
        if (!R.zf) { pc = 0x525797; continue; } // 525777: jne 0x525797
        pc = 0x525779; continue;
      case 0x525779:
        R.ecx = (R.m.u32(((R.edi + 0x69) | 0) >>> 0)) | 0; // 525779: mov ecx, dword ptr [edi + 0x69]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 52577c: test ecx, ecx
        if (R.zf) { pc = 0x525797; continue; } // 52577e: je 0x525797
        pc = 0x525780; continue;
      case 0x525780:
        R.sub(R.m.u16(((R.ecx + 0xc) | 0) >>> 0), ((R.esi >>> 0) & 0xffff), 16); // 525780: cmp word ptr [ecx + 0xc], si
        if (R.cL) { pc = 0x525797; continue; } // 525784: jl 0x525797
        pc = 0x525786; continue;
      case 0x525786:
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 525786: mov ecx, dword ptr [edi]
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 525788: mov edx, dword ptr [esp + 0x10]
        R.m.w32(((R.edx + R.ecx * 4) | 0) >>> 0, (R.ebp >>> 0)); // 52578c: mov dword ptr [edx + ecx*4], ebp
        R.ebp = (R.add((R.ebp >>> 0), 0x6e, 32)) | 0; // 52578f: add ebp, 0x6e
        pc = 0x525952; continue; // 525792: jmp 0x525952
      case 0x525797:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 525797: cmp al, 2
        if (R.zf) { pc = 0x52579f; continue; } // 525799: je 0x52579f
        pc = 0x52579b; continue;
      case 0x52579b:
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 52579b: cmp al, 3
        if (!R.zf) { pc = 0x5257bd; continue; } // 52579d: jne 0x5257bd
        pc = 0x52579f; continue;
      case 0x52579f:
        R.ecx = (R.m.u32(((R.edi + 0x61) | 0) >>> 0)) | 0; // 52579f: mov ecx, dword ptr [edi + 0x61]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 5257a2: test ecx, ecx
        if (R.zf) { pc = 0x5257bd; continue; } // 5257a4: je 0x5257bd
        pc = 0x5257a6; continue;
      case 0x5257a6:
        R.sub(R.m.u16(((R.ecx + 0x5) | 0) >>> 0), ((R.esi >>> 0) & 0xffff), 16); // 5257a6: cmp word ptr [ecx + 5], si
        if (R.cL) { pc = 0x5257bd; continue; } // 5257aa: jl 0x5257bd
        pc = 0x5257ac; continue;
      case 0x5257ac:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 5257ac: mov eax, dword ptr [edi]
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5257ae: mov ecx, dword ptr [esp + 0x10]
        R.m.w32(((R.ecx + R.eax * 4) | 0) >>> 0, (R.ebp >>> 0)); // 5257b2: mov dword ptr [ecx + eax*4], ebp
        R.ebp = (R.add((R.ebp >>> 0), 0x6e, 32)) | 0; // 5257b5: add ebp, 0x6e
        pc = 0x525952; continue; // 5257b8: jmp 0x525952
      case 0x5257bd:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x680) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5257bd: mov bl, byte ptr [esp + 0x680]
        R.sub(((R.ebx >>> 0) & 0xff), 0x2, 8); // 5257c4: cmp bl, 2
        if (R.zf) { pc = 0x525852; continue; } // 5257c7: je 0x525852
        pc = 0x5257cd; continue;
      case 0x5257cd:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 5257cd: cmp al, 2
        if (R.zf) { pc = 0x5257d5; continue; } // 5257cf: je 0x5257d5
        pc = 0x5257d1; continue;
      case 0x5257d1:
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 5257d1: cmp al, 3
        if (!R.zf) { pc = 0x525802; continue; } // 5257d3: jne 0x525802
        pc = 0x5257d5; continue;
      case 0x5257d5:
        R.ecx = (R.m.u32(((R.edi + 0x61) | 0) >>> 0)) | 0; // 5257d5: mov ecx, dword ptr [edi + 0x61]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 5257d8: test ecx, ecx
        if (R.zf) { pc = 0x525802; continue; } // 5257da: je 0x525802
        pc = 0x5257dc; continue;
      case 0x5257dc:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.ecx + 0x7) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5257dc: mov cx, word ptr [ecx + 7]
        R.sub(((R.ecx >>> 0) & 0xffff), ((R.esi >>> 0) & 0xffff), 16); // 5257e0: cmp cx, si
        if (!R.cL) { pc = 0x5257f1; continue; } // 5257e3: jge 0x5257f1
        pc = 0x5257e5; continue;
      case 0x5257e5:
        R.sub(((R.ecx >>> 0) & 0xffff), 0xffff, 16); // 5257e5: cmp cx, -1
        if (R.zf) { pc = 0x5257f1; continue; } // 5257e9: je 0x5257f1
        pc = 0x5257eb; continue;
      case 0x5257eb:
        R.sub(((R.ecx >>> 0) & 0xffff), 0xfffe, 16); // 5257eb: cmp cx, -2
        if (!R.zf) { pc = 0x525802; continue; } // 5257ef: jne 0x525802
        pc = 0x5257f1; continue;
      case 0x5257f1:
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 5257f1: mov edx, dword ptr [edi]
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5257f3: mov eax, dword ptr [esp + 0x10]
        R.m.w32(((R.eax + R.edx * 4) | 0) >>> 0, (R.ebp >>> 0)); // 5257f7: mov dword ptr [eax + edx*4], ebp
        R.ebp = (R.add((R.ebp >>> 0), 0x6e, 32)) | 0; // 5257fa: add ebp, 0x6e
        pc = 0x525952; continue; // 5257fd: jmp 0x525952
      case 0x525802:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 525802: cmp al, 2
        if (R.zf) { pc = 0x52580a; continue; } // 525804: je 0x52580a
        pc = 0x525806; continue;
      case 0x525806:
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 525806: cmp al, 3
        if (!R.zf) { pc = 0x52582a; continue; } // 525808: jne 0x52582a
        pc = 0x52580a; continue;
      case 0x52580a:
        R.ecx = (R.m.u32(((R.edi + 0x61) | 0) >>> 0)) | 0; // 52580a: mov ecx, dword ptr [edi + 0x61]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 52580d: test ecx, ecx
        if (R.zf) { pc = 0x52582a; continue; } // 52580f: je 0x52582a
        pc = 0x525811; continue;
      case 0x525811:
        R.sub(R.m.u16(((R.ecx + 0x9) | 0) >>> 0), 0xa0, 16); // 525811: cmp word ptr [ecx + 9], 0xa0
        if (R.cL) { pc = 0x52582a; continue; } // 525817: jl 0x52582a
        pc = 0x525819; continue;
      case 0x525819:
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 525819: mov ecx, dword ptr [edi]
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 52581b: mov edx, dword ptr [esp + 0x10]
        R.m.w32(((R.edx + R.ecx * 4) | 0) >>> 0, (R.ebp >>> 0)); // 52581f: mov dword ptr [edx + ecx*4], ebp
        R.ebp = (R.add((R.ebp >>> 0), 0x6e, 32)) | 0; // 525822: add ebp, 0x6e
        pc = 0x525952; continue; // 525825: jmp 0x525952
      case 0x52582a:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 52582a: cmp al, 2
        if (R.zf) { pc = 0x525832; continue; } // 52582c: je 0x525832
        pc = 0x52582e; continue;
      case 0x52582e:
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 52582e: cmp al, 3
        if (!R.zf) { pc = 0x525852; continue; } // 525830: jne 0x525852
        pc = 0x525832; continue;
      case 0x525832:
        R.ecx = (R.m.u32(((R.edi + 0x61) | 0) >>> 0)) | 0; // 525832: mov ecx, dword ptr [edi + 0x61]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 525835: test ecx, ecx
        if (R.zf) { pc = 0x525852; continue; } // 525837: je 0x525852
        pc = 0x525839; continue;
      case 0x525839:
        R.sub(R.m.u16(((R.ecx + 0xb) | 0) >>> 0), 0x9b, 16); // 525839: cmp word ptr [ecx + 0xb], 0x9b
        if (R.cL) { pc = 0x525852; continue; } // 52583f: jl 0x525852
        pc = 0x525841; continue;
      case 0x525841:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 525841: mov eax, dword ptr [edi]
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 525843: mov ecx, dword ptr [esp + 0x10]
        R.m.w32(((R.ecx + R.eax * 4) | 0) >>> 0, (R.ebp >>> 0)); // 525847: mov dword ptr [ecx + eax*4], ebp
        R.ebp = (R.add((R.ebp >>> 0), 0x6e, 32)) | 0; // 52584a: add ebp, 0x6e
        pc = 0x525952; continue; // 52584d: jmp 0x525952
      case 0x525852:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 525852: cmp al, 2
        if (R.zf) { pc = 0x52585a; continue; } // 525854: je 0x52585a
        pc = 0x525856; continue;
      case 0x525856:
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 525856: cmp al, 3
        if (!R.zf) { pc = 0x525878; continue; } // 525858: jne 0x525878
        pc = 0x52585a; continue;
      case 0x52585a:
        R.eax = (R.m.u32(((R.edi + 0x61) | 0) >>> 0)) | 0; // 52585a: mov eax, dword ptr [edi + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 52585d: test eax, eax
        if (R.zf) { pc = 0x525878; continue; } // 52585f: je 0x525878
        pc = 0x525861; continue;
      case 0x525861:
        R.sub(R.m.u16(((R.eax + 0xd) | 0) >>> 0), ((R.esi >>> 0) & 0xffff), 16); // 525861: cmp word ptr [eax + 0xd], si
        if (R.cL) { pc = 0x525878; continue; } // 525865: jl 0x525878
        pc = 0x525867; continue;
      case 0x525867:
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 525867: mov edx, dword ptr [edi]
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 525869: mov eax, dword ptr [esp + 0x10]
        R.m.w32(((R.eax + R.edx * 4) | 0) >>> 0, (R.ebp >>> 0)); // 52586d: mov dword ptr [eax + edx*4], ebp
        R.ebp = (R.add((R.ebp >>> 0), 0x6e, 32)) | 0; // 525870: add ebp, 0x6e
        pc = 0x525952; continue; // 525873: jmp 0x525952
      case 0x525878:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x17) | 0) >>> 0)) & 0xff) << 0)) | 0; // 525878: mov al, byte ptr [esp + 0x17]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 52587c: test al, al
        if (R.zf) { pc = 0x5258a2; continue; } // 52587e: je 0x5258a2
        pc = 0x525880; continue;
      case 0x525880:
        R.eax = (R.m.u32(((R.ebp + 0x1a) | 0) >>> 0)) | 0; // 525880: mov eax, dword ptr [ebp + 0x1a]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 525883: test eax, eax
        if (R.zf) { pc = 0x5258a2; continue; } // 525885: je 0x5258a2
        pc = 0x525887; continue;
      case 0x525887:
        R.sub(R.m.u8(((R.eax + 0x85) | 0) >>> 0), 0x6, 8); // 525887: cmp byte ptr [eax + 0x85], 6
        if (!R.cL) { pc = 0x5258a2; continue; } // 52588e: jge 0x5258a2
        pc = 0x525890; continue;
      case 0x525890:
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 525890: mov ecx, dword ptr [edi]
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 525892: mov edx, dword ptr [esp + 0x10]
        R.m.w32(((R.edx + R.ecx * 4) | 0) >>> 0, 0x0); // 525896: mov dword ptr [edx + ecx*4], 0
        pc = 0x525952; continue; // 52589d: jmp 0x525952
      case 0x5258a2:
        R.sub(((R.ebx >>> 0) & 0xff), 0x2, 8); // 5258a2: cmp bl, 2
        if (R.zf) { pc = 0x5258ac; continue; } // 5258a5: je 0x5258ac
        pc = 0x5258a7; continue;
      case 0x5258a7:
        R.sub(((R.ebx >>> 0) & 0xff), 0x1, 8); // 5258a7: cmp bl, 1
        if (!R.zf) { pc = 0x525914; continue; } // 5258aa: jne 0x525914
        pc = 0x5258ac; continue;
      case 0x5258ac:
        R.eax = (R.m.u32(((R.edi + 0x1a) | 0) >>> 0)) | 0; // 5258ac: mov eax, dword ptr [edi + 0x1a]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5258af: test eax, eax
        if (R.zf) { pc = 0x525914; continue; } // 5258b1: je 0x525914
        pc = 0x5258b3; continue;
      case 0x5258b3:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5258b3: mov eax, dword ptr [eax]
        R.ecx = (R.m.u32(((0x9cf298) | 0) >>> 0)) | 0; // 5258b5: mov ecx, dword ptr [0x9cf298]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 5258bb: cmp eax, ecx
        if (R.zf) { pc = 0x5258f7; continue; } // 5258bd: je 0x5258f7
        pc = 0x5258bf; continue;
      case 0x5258bf:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf3d0) | 0) >>> 0), 32); // 5258bf: cmp eax, dword ptr [0x9cf3d0]
        if (R.zf) { pc = 0x5258f7; continue; } // 5258c5: je 0x5258f7
        pc = 0x5258c7; continue;
      case 0x5258c7:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf2b8) | 0) >>> 0), 32); // 5258c7: cmp eax, dword ptr [0x9cf2b8]
        if (R.zf) { pc = 0x5258f7; continue; } // 5258cd: je 0x5258f7
        pc = 0x5258cf; continue;
      case 0x5258cf:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf480) | 0) >>> 0), 32); // 5258cf: cmp eax, dword ptr [0x9cf480]
        if (R.zf) { pc = 0x5258f7; continue; } // 5258d5: je 0x5258f7
        pc = 0x5258d7; continue;
      case 0x5258d7:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf484) | 0) >>> 0), 32); // 5258d7: cmp eax, dword ptr [0x9cf484]
        if (R.zf) { pc = 0x5258f7; continue; } // 5258dd: je 0x5258f7
        pc = 0x5258df; continue;
      case 0x5258df:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf51c) | 0) >>> 0), 32); // 5258df: cmp eax, dword ptr [0x9cf51c]
        if (R.zf) { pc = 0x5258f7; continue; } // 5258e5: je 0x5258f7
        pc = 0x5258e7; continue;
      case 0x5258e7:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf228) | 0) >>> 0), 32); // 5258e7: cmp eax, dword ptr [0x9cf228]
        if (R.zf) { pc = 0x5258f7; continue; } // 5258ed: je 0x5258f7
        pc = 0x5258ef; continue;
      case 0x5258ef:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf4ac) | 0) >>> 0), 32); // 5258ef: cmp eax, dword ptr [0x9cf4ac]
        if (!R.zf) { pc = 0x525914; continue; } // 5258f5: jne 0x525914
        pc = 0x5258f7; continue;
      case 0x5258f7:
        R.push(0x14); // 5258f7: push 0x14
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5258f9: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5258fe: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 525901: test eax, eax
        if (R.zf) { pc = 0x525914; continue; } // 525903: je 0x525914
        pc = 0x525905; continue;
      case 0x525905:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 525905: mov eax, dword ptr [edi]
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 525907: mov ecx, dword ptr [esp + 0x10]
        R.m.w32(((R.ecx + R.eax * 4) | 0) >>> 0, 0x0); // 52590b: mov dword ptr [ecx + eax*4], 0
        pc = 0x525952; continue; // 525912: jmp 0x525952
      case 0x525914:
        R.sub(((R.ebx >>> 0) & 0xff), 0x2, 8); // 525914: cmp bl, 2
        if (!R.zf) { pc = 0x525970; continue; } // 525917: jne 0x525970
        pc = 0x525919; continue;
      case 0x525919:
        R.eax = (R.m.u32(((R.ebp + 0x1a) | 0) >>> 0)) | 0; // 525919: mov eax, dword ptr [ebp + 0x1a]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 52591c: test eax, eax
        if (R.zf) { pc = 0x525975; continue; } // 52591e: je 0x525975
        pc = 0x525920; continue;
      case 0x525920:
        R.sub(R.m.u8(((R.eax + 0x85) | 0) >>> 0), 0xa, 8); // 525920: cmp byte ptr [eax + 0x85], 0xa
        if (!R.cL) { pc = 0x525975; continue; } // 525927: jge 0x525975
        pc = 0x525929; continue;
      case 0x525929:
        R.eax = (R.m.u32(((R.edi + 0x61) | 0) >>> 0)) | 0; // 525929: mov eax, dword ptr [edi + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 52592c: test eax, eax
        if (R.zf) { pc = 0x525975; continue; } // 52592e: je 0x525975
        pc = 0x525930; continue;
      case 0x525930:
        R.sub(R.m.u16(((R.eax + 0x7) | 0) >>> 0), 0x28, 16); // 525930: cmp word ptr [eax + 7], 0x28
        if (R.cL) { pc = 0x525945; continue; } // 525935: jl 0x525945
        pc = 0x525937; continue;
      case 0x525937:
        R.push(0xf); // 525937: push 0xf
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 525939: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 52593e: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 525941: test eax, eax
        if (R.zf) { pc = 0x525975; continue; } // 525943: je 0x525975
        pc = 0x525945; continue;
      case 0x525945:
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 525945: mov edx, dword ptr [edi]
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 525947: mov eax, dword ptr [esp + 0x10]
        R.m.w32(((R.eax + R.edx * 4) | 0) >>> 0, 0x0); // 52594b: mov dword ptr [eax + edx*4], 0
        pc = 0x525952; continue;
      case 0x525952:
        R.eax = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 525952: mov eax, dword ptr [esp + 0x38]
        R.edi = (R.add((R.edi >>> 0), 0x6e, 32)) | 0; // 525956: add edi, 0x6e
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 525959: cmp edi, eax
        if (R.cBE) { pc = 0x52532b; continue; } // 52595b: jbe 0x52532b
        pc = 0x525961; continue;
      case 0x525961:
        R.ecx = (R.m.u32(((R.esp + 0x60) | 0) >>> 0)) | 0; // 525961: mov ecx, dword ptr [esp + 0x60]
        R.push((R.ecx >>> 0)); // 525965: push ecx
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 525966: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 52596b: add esp, 4
        pc = 0x5259e6; continue; // 52596e: jmp 0x5259e6
      case 0x525970:
        R.sub(((R.ebx >>> 0) & 0xff), 0x1, 8); // 525970: cmp bl, 1
        if (!R.zf) { pc = 0x5259a0; continue; } // 525973: jne 0x5259a0
        pc = 0x525975; continue;
      case 0x525975:
        R.eax = (R.m.u32(((R.ebp + 0x61) | 0) >>> 0)) | 0; // 525975: mov eax, dword ptr [ebp + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 525978: test eax, eax
        if (R.zf) { pc = 0x5259a0; continue; } // 52597a: je 0x5259a0
        pc = 0x52597c; continue;
      case 0x52597c:
        R.sub(R.m.u16(((R.eax + 0x7) | 0) >>> 0), 0x50, 16); // 52597c: cmp word ptr [eax + 7], 0x50
        if (!R.cL) { pc = 0x5259a0; continue; } // 525981: jge 0x5259a0
        pc = 0x525983; continue;
      case 0x525983:
        R.push(0xc); // 525983: push 0xc
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 525985: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 52598a: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 52598d: test eax, eax
        if (R.zf) { pc = 0x5259a0; continue; } // 52598f: je 0x5259a0
        pc = 0x525991; continue;
      case 0x525991:
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 525991: mov ecx, dword ptr [edi]
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 525993: mov edx, dword ptr [esp + 0x10]
        R.m.w32(((R.edx + R.ecx * 4) | 0) >>> 0, 0x0); // 525997: mov dword ptr [edx + ecx*4], 0
        pc = 0x525952; continue; // 52599e: jmp 0x525952
      case 0x5259a0:
        R.sub(((R.ebx >>> 0) & 0xff), 0x4, 8); // 5259a0: cmp bl, 4
        if (!R.zf) { pc = 0x5259b5; continue; } // 5259a3: jne 0x5259b5
        pc = 0x5259a5; continue;
      case 0x5259a5:
        R.push(0x1e); // 5259a5: push 0x1e
        pc = 0x5259a7; continue;
      case 0x5259a7:
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5259a7: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5259ac: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5259af: test eax, eax
        if (R.zf) { pc = 0x5259d5; continue; } // 5259b1: je 0x5259d5
        pc = 0x5259b3; continue;
      case 0x5259b3:
        pc = 0x525945; continue; // 5259b3: jmp 0x525945
      case 0x5259b5:
        R.sub(((R.ebx >>> 0) & 0xff), 0x1, 8); // 5259b5: cmp bl, 1
        if (!R.zf) { pc = 0x5259be; continue; } // 5259b8: jne 0x5259be
        pc = 0x5259ba; continue;
      case 0x5259ba:
        R.push(0x4b); // 5259ba: push 0x4b
        pc = 0x5259a7; continue; // 5259bc: jmp 0x5259a7
      case 0x5259be:
        R.sub(((R.ebx >>> 0) & 0xff), 0x2, 8); // 5259be: cmp bl, 2
        if (!R.zf) { pc = 0x525945; continue; } // 5259c1: jne 0x525945
        pc = 0x5259c3; continue;
      case 0x5259c3:
        R.push(0x64); // 5259c3: push 0x64
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5259c5: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5259ca: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5259cd: test eax, eax
        if (!R.zf) { pc = 0x525945; continue; } // 5259cf: jne 0x525945
        pc = 0x5259d5; continue;
      case 0x5259d5:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 5259d5: mov eax, dword ptr [edi]
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5259d7: mov ecx, dword ptr [esp + 0x10]
        R.m.w32(((R.ecx + R.eax * 4) | 0) >>> 0, (R.ebp >>> 0)); // 5259db: mov dword ptr [ecx + eax*4], ebp
        R.ebp = (R.add((R.ebp >>> 0), 0x6e, 32)) | 0; // 5259de: add ebp, 0x6e
        pc = 0x525952; continue; // 5259e1: jmp 0x525952
      case 0x5259e6:
        R.eax = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 5259e6: mov eax, dword ptr [0xae235c]
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 5259eb: xor ebp, ebp
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5259ed: test eax, eax
        if (R.cLE) { pc = 0x525c20; continue; } // 5259ef: jle 0x525c20
        pc = 0x5259f5; continue;
      case 0x5259f5:
        R.ebx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5259f5: mov ebx, dword ptr [esp + 0x10]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5259f9: xor eax, eax
        pc = 0x5259fb; continue;
      case 0x5259fb:
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 5259fb: mov edx, dword ptr [0xae23b4]
        R.ecx = (R.m.u32(((R.eax + R.edx + 0x9b) | 0) >>> 0)) | 0; // 525a01: mov ecx, dword ptr [eax + edx + 0x9b]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 525a08: test ecx, ecx
        if (R.zf) { pc = 0x525a13; continue; } // 525a0a: je 0x525a13
        pc = 0x525a0c; continue;
      case 0x525a0c:
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 525a0c: mov ecx, dword ptr [ecx]
        R.ecx = (R.m.u32(((R.ebx + R.ecx * 4) | 0) >>> 0)) | 0; // 525a0e: mov ecx, dword ptr [ebx + ecx*4]
        pc = 0x525a15; continue; // 525a11: jmp 0x525a15
      case 0x525a13:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 525a13: xor ecx, ecx
        pc = 0x525a15; continue;
      case 0x525a15:
        R.m.w32(((R.eax + R.edx + 0x9b) | 0) >>> 0, (R.ecx >>> 0)); // 525a15: mov dword ptr [eax + edx + 0x9b], ecx
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 525a1c: mov edx, dword ptr [0xae23b4]
        R.ecx = (R.m.u32(((R.eax + R.edx + 0x9f) | 0) >>> 0)) | 0; // 525a22: mov ecx, dword ptr [eax + edx + 0x9f]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 525a29: test ecx, ecx
        if (R.zf) { pc = 0x525a34; continue; } // 525a2b: je 0x525a34
        pc = 0x525a2d; continue;
      case 0x525a2d:
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 525a2d: mov ecx, dword ptr [ecx]
        R.ecx = (R.m.u32(((R.ebx + R.ecx * 4) | 0) >>> 0)) | 0; // 525a2f: mov ecx, dword ptr [ebx + ecx*4]
        pc = 0x525a36; continue; // 525a32: jmp 0x525a36
      case 0x525a34:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 525a34: xor ecx, ecx
        pc = 0x525a36; continue;
      case 0x525a36:
        R.m.w32(((R.eax + R.edx + 0x9f) | 0) >>> 0, (R.ecx >>> 0)); // 525a36: mov dword ptr [eax + edx + 0x9f], ecx
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 525a3d: mov edx, dword ptr [0xae23b4]
        R.ecx = (R.m.u32(((R.eax + R.edx + 0xa3) | 0) >>> 0)) | 0; // 525a43: mov ecx, dword ptr [eax + edx + 0xa3]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 525a4a: test ecx, ecx
        if (R.zf) { pc = 0x525a55; continue; } // 525a4c: je 0x525a55
        pc = 0x525a4e; continue;
      case 0x525a4e:
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 525a4e: mov ecx, dword ptr [ecx]
        R.ecx = (R.m.u32(((R.ebx + R.ecx * 4) | 0) >>> 0)) | 0; // 525a50: mov ecx, dword ptr [ebx + ecx*4]
        pc = 0x525a57; continue; // 525a53: jmp 0x525a57
      case 0x525a55:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 525a55: xor ecx, ecx
        pc = 0x525a57; continue;
      case 0x525a57:
        R.m.w32(((R.eax + R.edx + 0xa3) | 0) >>> 0, (R.ecx >>> 0)); // 525a57: mov dword ptr [eax + edx + 0xa3], ecx
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 525a5e: mov edx, dword ptr [0xae23b4]
        R.ecx = (R.m.u32(((R.eax + R.edx + 0xa7) | 0) >>> 0)) | 0; // 525a64: mov ecx, dword ptr [eax + edx + 0xa7]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 525a6b: test ecx, ecx
        if (R.zf) { pc = 0x525a76; continue; } // 525a6d: je 0x525a76
        pc = 0x525a6f; continue;
      case 0x525a6f:
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 525a6f: mov ecx, dword ptr [ecx]
        R.ecx = (R.m.u32(((R.ebx + R.ecx * 4) | 0) >>> 0)) | 0; // 525a71: mov ecx, dword ptr [ebx + ecx*4]
        pc = 0x525a78; continue; // 525a74: jmp 0x525a78
      case 0x525a76:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 525a76: xor ecx, ecx
        pc = 0x525a78; continue;
      case 0x525a78:
        R.m.w32(((R.eax + R.edx + 0xa7) | 0) >>> 0, (R.ecx >>> 0)); // 525a78: mov dword ptr [eax + edx + 0xa7], ecx
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 525a7f: mov edx, dword ptr [0xae23b4]
        R.ecx = (R.m.u32(((R.eax + R.edx + 0xab) | 0) >>> 0)) | 0; // 525a85: mov ecx, dword ptr [eax + edx + 0xab]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 525a8c: test ecx, ecx
        if (R.zf) { pc = 0x525a97; continue; } // 525a8e: je 0x525a97
        pc = 0x525a90; continue;
      case 0x525a90:
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 525a90: mov ecx, dword ptr [ecx]
        R.ecx = (R.m.u32(((R.ebx + R.ecx * 4) | 0) >>> 0)) | 0; // 525a92: mov ecx, dword ptr [ebx + ecx*4]
        pc = 0x525a99; continue; // 525a95: jmp 0x525a99
      case 0x525a97:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 525a97: xor ecx, ecx
        pc = 0x525a99; continue;
      case 0x525a99:
        R.m.w32(((R.eax + R.edx + 0xab) | 0) >>> 0, (R.ecx >>> 0)); // 525a99: mov dword ptr [eax + edx + 0xab], ecx
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 525aa0: mov edx, dword ptr [0xae23b4]
        R.ecx = (R.m.u32(((R.eax + R.edx + 0xaf) | 0) >>> 0)) | 0; // 525aa6: mov ecx, dword ptr [eax + edx + 0xaf]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 525aad: test ecx, ecx
        if (R.zf) { pc = 0x525ab8; continue; } // 525aaf: je 0x525ab8
        pc = 0x525ab1; continue;
      case 0x525ab1:
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 525ab1: mov ecx, dword ptr [ecx]
        R.ecx = (R.m.u32(((R.ebx + R.ecx * 4) | 0) >>> 0)) | 0; // 525ab3: mov ecx, dword ptr [ebx + ecx*4]
        pc = 0x525aba; continue; // 525ab6: jmp 0x525aba
      case 0x525ab8:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 525ab8: xor ecx, ecx
        pc = 0x525aba; continue;
      case 0x525aba:
        R.m.w32(((R.eax + R.edx + 0xaf) | 0) >>> 0, (R.ecx >>> 0)); // 525aba: mov dword ptr [eax + edx + 0xaf], ecx
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 525ac1: mov edx, dword ptr [0xae23b4]
        R.ecx = (R.m.u32(((R.eax + R.edx + 0xbf) | 0) >>> 0)) | 0; // 525ac7: mov ecx, dword ptr [eax + edx + 0xbf]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 525ace: test ecx, ecx
        if (R.zf) { pc = 0x525ad9; continue; } // 525ad0: je 0x525ad9
        pc = 0x525ad2; continue;
      case 0x525ad2:
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 525ad2: mov ecx, dword ptr [ecx]
        R.ecx = (R.m.u32(((R.ebx + R.ecx * 4) | 0) >>> 0)) | 0; // 525ad4: mov ecx, dword ptr [ebx + ecx*4]
        pc = 0x525adb; continue; // 525ad7: jmp 0x525adb
      case 0x525ad9:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 525ad9: xor ecx, ecx
        pc = 0x525adb; continue;
      case 0x525adb:
        R.m.w32(((R.eax + R.edx + 0xbf) | 0) >>> 0, (R.ecx >>> 0)); // 525adb: mov dword ptr [eax + edx + 0xbf], ecx
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 525ae2: mov edx, dword ptr [0xae23b4]
        R.ecx = (R.m.u32(((R.eax + R.edx + 0xcf) | 0) >>> 0)) | 0; // 525ae8: mov ecx, dword ptr [eax + edx + 0xcf]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 525aef: test ecx, ecx
        if (R.zf) { pc = 0x525afa; continue; } // 525af1: je 0x525afa
        pc = 0x525af3; continue;
      case 0x525af3:
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 525af3: mov ecx, dword ptr [ecx]
        R.ecx = (R.m.u32(((R.ebx + R.ecx * 4) | 0) >>> 0)) | 0; // 525af5: mov ecx, dword ptr [ebx + ecx*4]
        pc = 0x525afc; continue; // 525af8: jmp 0x525afc
      case 0x525afa:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 525afa: xor ecx, ecx
        pc = 0x525afc; continue;
      case 0x525afc:
        R.m.w32(((R.eax + R.edx + 0xcf) | 0) >>> 0, (R.ecx >>> 0)); // 525afc: mov dword ptr [eax + edx + 0xcf], ecx
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 525b03: mov edx, dword ptr [0xae23b4]
        R.ecx = (R.m.u32(((R.eax + R.edx + 0xd3) | 0) >>> 0)) | 0; // 525b09: mov ecx, dword ptr [eax + edx + 0xd3]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 525b10: test ecx, ecx
        if (R.zf) { pc = 0x525b1b; continue; } // 525b12: je 0x525b1b
        pc = 0x525b14; continue;
      case 0x525b14:
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 525b14: mov ecx, dword ptr [ecx]
        R.ecx = (R.m.u32(((R.ebx + R.ecx * 4) | 0) >>> 0)) | 0; // 525b16: mov ecx, dword ptr [ebx + ecx*4]
        pc = 0x525b1d; continue; // 525b19: jmp 0x525b1d
      case 0x525b1b:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 525b1b: xor ecx, ecx
        pc = 0x525b1d; continue;
      case 0x525b1d:
        R.m.w32(((R.eax + R.edx + 0xd3) | 0) >>> 0, (R.ecx >>> 0)); // 525b1d: mov dword ptr [eax + edx + 0xd3], ecx
        R.ecx = ((R.eax >>> 0)) | 0; // 525b24: mov ecx, eax
        R.edi = (0x3) | 0; // 525b26: mov edi, 3
        pc = 0x525b2b; continue;
      case 0x525b2b:
        R.esi = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 525b2b: mov esi, dword ptr [0xae23b4]
        R.edx = (R.m.u32(((R.ecx + R.esi + 0xc3) | 0) >>> 0)) | 0; // 525b31: mov edx, dword ptr [ecx + esi + 0xc3]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 525b38: test edx, edx
        if (R.zf) { pc = 0x525b43; continue; } // 525b3a: je 0x525b43
        pc = 0x525b3c; continue;
      case 0x525b3c:
        R.edx = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 525b3c: mov edx, dword ptr [edx]
        R.edx = (R.m.u32(((R.ebx + R.edx * 4) | 0) >>> 0)) | 0; // 525b3e: mov edx, dword ptr [ebx + edx*4]
        pc = 0x525b45; continue; // 525b41: jmp 0x525b45
      case 0x525b43:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 525b43: xor edx, edx
        pc = 0x525b45; continue;
      case 0x525b45:
        R.m.w32(((R.ecx + R.esi + 0xc3) | 0) >>> 0, (R.edx >>> 0)); // 525b45: mov dword ptr [ecx + esi + 0xc3], edx
        R.ecx = (R.add((R.ecx >>> 0), 0x4, 32)) | 0; // 525b4c: add ecx, 4
        R.edi = (R.incdec((R.edi >>> 0), -1, 32)) | 0; // 525b4f: dec edi
        if (!R.zf) { pc = 0x525b2b; continue; } // 525b50: jne 0x525b2b
        pc = 0x525b52; continue;
      case 0x525b52:
        R.ecx = ((R.eax >>> 0)) | 0; // 525b52: mov ecx, eax
        R.edi = (0x32) | 0; // 525b54: mov edi, 0x32
        pc = 0x525b59; continue;
      case 0x525b59:
        R.esi = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 525b59: mov esi, dword ptr [0xae23b4]
        R.edx = (R.m.u32(((R.ecx + R.esi + 0xd7) | 0) >>> 0)) | 0; // 525b5f: mov edx, dword ptr [ecx + esi + 0xd7]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 525b66: test edx, edx
        if (R.zf) { pc = 0x525b71; continue; } // 525b68: je 0x525b71
        pc = 0x525b6a; continue;
      case 0x525b6a:
        R.edx = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 525b6a: mov edx, dword ptr [edx]
        R.edx = (R.m.u32(((R.ebx + R.edx * 4) | 0) >>> 0)) | 0; // 525b6c: mov edx, dword ptr [ebx + edx*4]
        pc = 0x525b73; continue; // 525b6f: jmp 0x525b73
      case 0x525b71:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 525b71: xor edx, edx
        pc = 0x525b73; continue;
      case 0x525b73:
        R.m.w32(((R.ecx + R.esi + 0xd7) | 0) >>> 0, (R.edx >>> 0)); // 525b73: mov dword ptr [ecx + esi + 0xd7], edx
        R.ecx = (R.add((R.ecx >>> 0), 0x4, 32)) | 0; // 525b7a: add ecx, 4
        R.edi = (R.incdec((R.edi >>> 0), -1, 32)) | 0; // 525b7d: dec edi
        if (!R.zf) { pc = 0x525b59; continue; } // 525b7e: jne 0x525b59
        pc = 0x525b80; continue;
      case 0x525b80:
        R.ecx = ((R.eax >>> 0)) | 0; // 525b80: mov ecx, eax
        R.edi = (0x5) | 0; // 525b82: mov edi, 5
        pc = 0x525b87; continue;
      case 0x525b87:
        R.esi = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 525b87: mov esi, dword ptr [0xae23b4]
        R.edx = (R.m.u32(((R.ecx + R.esi + 0x19f) | 0) >>> 0)) | 0; // 525b8d: mov edx, dword ptr [ecx + esi + 0x19f]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 525b94: test edx, edx
        if (R.zf) { pc = 0x525b9f; continue; } // 525b96: je 0x525b9f
        pc = 0x525b98; continue;
      case 0x525b98:
        R.edx = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 525b98: mov edx, dword ptr [edx]
        R.edx = (R.m.u32(((R.ebx + R.edx * 4) | 0) >>> 0)) | 0; // 525b9a: mov edx, dword ptr [ebx + edx*4]
        pc = 0x525ba1; continue; // 525b9d: jmp 0x525ba1
      case 0x525b9f:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 525b9f: xor edx, edx
        pc = 0x525ba1; continue;
      case 0x525ba1:
        R.m.w32(((R.ecx + R.esi + 0x19f) | 0) >>> 0, (R.edx >>> 0)); // 525ba1: mov dword ptr [ecx + esi + 0x19f], edx
        R.ecx = (R.add((R.ecx >>> 0), 0x4, 32)) | 0; // 525ba8: add ecx, 4
        R.edi = (R.incdec((R.edi >>> 0), -1, 32)) | 0; // 525bab: dec edi
        if (!R.zf) { pc = 0x525b87; continue; } // 525bac: jne 0x525b87
        pc = 0x525bae; continue;
      case 0x525bae:
        R.ecx = ((R.eax >>> 0)) | 0; // 525bae: mov ecx, eax
        R.edi = (0x7) | 0; // 525bb0: mov edi, 7
        pc = 0x525bb5; continue;
      case 0x525bb5:
        R.esi = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 525bb5: mov esi, dword ptr [0xae23b4]
        R.edx = (R.m.u32(((R.ecx + R.esi + 0x1b3) | 0) >>> 0)) | 0; // 525bbb: mov edx, dword ptr [ecx + esi + 0x1b3]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 525bc2: test edx, edx
        if (R.zf) { pc = 0x525bcd; continue; } // 525bc4: je 0x525bcd
        pc = 0x525bc6; continue;
      case 0x525bc6:
        R.edx = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 525bc6: mov edx, dword ptr [edx]
        R.edx = (R.m.u32(((R.ebx + R.edx * 4) | 0) >>> 0)) | 0; // 525bc8: mov edx, dword ptr [ebx + edx*4]
        pc = 0x525bcf; continue; // 525bcb: jmp 0x525bcf
      case 0x525bcd:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 525bcd: xor edx, edx
        pc = 0x525bcf; continue;
      case 0x525bcf:
        R.m.w32(((R.ecx + R.esi + 0x1b3) | 0) >>> 0, (R.edx >>> 0)); // 525bcf: mov dword ptr [ecx + esi + 0x1b3], edx
        R.ecx = (R.add((R.ecx >>> 0), 0x4, 32)) | 0; // 525bd6: add ecx, 4
        R.edi = (R.incdec((R.edi >>> 0), -1, 32)) | 0; // 525bd9: dec edi
        if (!R.zf) { pc = 0x525bb5; continue; } // 525bda: jne 0x525bb5
        pc = 0x525bdc; continue;
      case 0x525bdc:
        R.ecx = ((R.eax >>> 0)) | 0; // 525bdc: mov ecx, eax
        R.edi = (0x3) | 0; // 525bde: mov edi, 3
        pc = 0x525be3; continue;
      case 0x525be3:
        R.esi = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 525be3: mov esi, dword ptr [0xae23b4]
        R.edx = (R.m.u32(((R.ecx + R.esi + 0x1cf) | 0) >>> 0)) | 0; // 525be9: mov edx, dword ptr [ecx + esi + 0x1cf]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 525bf0: test edx, edx
        if (R.zf) { pc = 0x525bfb; continue; } // 525bf2: je 0x525bfb
        pc = 0x525bf4; continue;
      case 0x525bf4:
        R.edx = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 525bf4: mov edx, dword ptr [edx]
        R.edx = (R.m.u32(((R.ebx + R.edx * 4) | 0) >>> 0)) | 0; // 525bf6: mov edx, dword ptr [ebx + edx*4]
        pc = 0x525bfd; continue; // 525bf9: jmp 0x525bfd
      case 0x525bfb:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 525bfb: xor edx, edx
        pc = 0x525bfd; continue;
      case 0x525bfd:
        R.m.w32(((R.ecx + R.esi + 0x1cf) | 0) >>> 0, (R.edx >>> 0)); // 525bfd: mov dword ptr [ecx + esi + 0x1cf], edx
        R.ecx = (R.add((R.ecx >>> 0), 0x4, 32)) | 0; // 525c04: add ecx, 4
        R.edi = (R.incdec((R.edi >>> 0), -1, 32)) | 0; // 525c07: dec edi
        if (!R.zf) { pc = 0x525be3; continue; } // 525c08: jne 0x525be3
        pc = 0x525c0a; continue;
      case 0x525c0a:
        R.ecx = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 525c0a: mov ecx, dword ptr [0xae235c]
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 525c10: inc ebp
        R.eax = (R.add((R.eax >>> 0), 0x245, 32)) | 0; // 525c11: add eax, 0x245
        R.sub((R.ebp >>> 0), (R.ecx >>> 0), 32); // 525c16: cmp ebp, ecx
        if (R.cL) { pc = 0x5259fb; continue; } // 525c18: jl 0x5259fb
        pc = 0x525c1e; continue;
      case 0x525c1e:
        pc = 0x525c24; continue; // 525c1e: jmp 0x525c24
      case 0x525c20:
        R.ebx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 525c20: mov ebx, dword ptr [esp + 0x10]
        pc = 0x525c24; continue;
      case 0x525c24:
        R.eax = (R.m.u32(((0xae2368) | 0) >>> 0)) | 0; // 525c24: mov eax, dword ptr [0xae2368]
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 525c29: xor esi, esi
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 525c2b: test eax, eax
        if (R.cLE) { pc = 0x525d1f; continue; } // 525c2d: jle 0x525d1f
        pc = 0x525c33; continue;
      case 0x525c33:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 525c33: xor eax, eax
        pc = 0x525c35; continue;
      case 0x525c35:
        R.edx = (R.m.u32(((0xae23c0) | 0) >>> 0)) | 0; // 525c35: mov edx, dword ptr [0xae23c0]
        R.ecx = (R.m.u32(((R.eax + R.edx + 0x23) | 0) >>> 0)) | 0; // 525c3b: mov ecx, dword ptr [eax + edx + 0x23]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 525c3f: test ecx, ecx
        if (R.zf) { pc = 0x525c4a; continue; } // 525c41: je 0x525c4a
        pc = 0x525c43; continue;
      case 0x525c43:
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 525c43: mov ecx, dword ptr [ecx]
        R.ecx = (R.m.u32(((R.ebx + R.ecx * 4) | 0) >>> 0)) | 0; // 525c45: mov ecx, dword ptr [ebx + ecx*4]
        pc = 0x525c4c; continue; // 525c48: jmp 0x525c4c
      case 0x525c4a:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 525c4a: xor ecx, ecx
        pc = 0x525c4c; continue;
      case 0x525c4c:
        R.m.w32(((R.eax + R.edx + 0x23) | 0) >>> 0, (R.ecx >>> 0)); // 525c4c: mov dword ptr [eax + edx + 0x23], ecx
        R.edx = (R.m.u32(((0xae23c0) | 0) >>> 0)) | 0; // 525c50: mov edx, dword ptr [0xae23c0]
        R.ecx = (R.m.u32(((R.eax + R.edx + 0x27) | 0) >>> 0)) | 0; // 525c56: mov ecx, dword ptr [eax + edx + 0x27]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 525c5a: test ecx, ecx
        if (R.zf) { pc = 0x525c65; continue; } // 525c5c: je 0x525c65
        pc = 0x525c5e; continue;
      case 0x525c5e:
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 525c5e: mov ecx, dword ptr [ecx]
        R.ecx = (R.m.u32(((R.ebx + R.ecx * 4) | 0) >>> 0)) | 0; // 525c60: mov ecx, dword ptr [ebx + ecx*4]
        pc = 0x525c67; continue; // 525c63: jmp 0x525c67
      case 0x525c65:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 525c65: xor ecx, ecx
        pc = 0x525c67; continue;
      case 0x525c67:
        R.m.w32(((R.eax + R.edx + 0x27) | 0) >>> 0, (R.ecx >>> 0)); // 525c67: mov dword ptr [eax + edx + 0x27], ecx
        R.edx = (R.m.u32(((0xae23c0) | 0) >>> 0)) | 0; // 525c6b: mov edx, dword ptr [0xae23c0]
        R.ecx = (R.m.u32(((R.eax + R.edx + 0x2b) | 0) >>> 0)) | 0; // 525c71: mov ecx, dword ptr [eax + edx + 0x2b]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 525c75: test ecx, ecx
        if (R.zf) { pc = 0x525c80; continue; } // 525c77: je 0x525c80
        pc = 0x525c79; continue;
      case 0x525c79:
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 525c79: mov ecx, dword ptr [ecx]
        R.ecx = (R.m.u32(((R.ebx + R.ecx * 4) | 0) >>> 0)) | 0; // 525c7b: mov ecx, dword ptr [ebx + ecx*4]
        pc = 0x525c82; continue; // 525c7e: jmp 0x525c82
      case 0x525c80:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 525c80: xor ecx, ecx
        pc = 0x525c82; continue;
      case 0x525c82:
        R.m.w32(((R.eax + R.edx + 0x2b) | 0) >>> 0, (R.ecx >>> 0)); // 525c82: mov dword ptr [eax + edx + 0x2b], ecx
        R.edx = (R.m.u32(((0xae23c0) | 0) >>> 0)) | 0; // 525c86: mov edx, dword ptr [0xae23c0]
        R.ecx = (R.m.u32(((R.eax + R.edx + 0x2f) | 0) >>> 0)) | 0; // 525c8c: mov ecx, dword ptr [eax + edx + 0x2f]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 525c90: test ecx, ecx
        if (R.zf) { pc = 0x525c9b; continue; } // 525c92: je 0x525c9b
        pc = 0x525c94; continue;
      case 0x525c94:
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 525c94: mov ecx, dword ptr [ecx]
        R.ecx = (R.m.u32(((R.ebx + R.ecx * 4) | 0) >>> 0)) | 0; // 525c96: mov ecx, dword ptr [ebx + ecx*4]
        pc = 0x525c9d; continue; // 525c99: jmp 0x525c9d
      case 0x525c9b:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 525c9b: xor ecx, ecx
        pc = 0x525c9d; continue;
      case 0x525c9d:
        R.m.w32(((R.eax + R.edx + 0x2f) | 0) >>> 0, (R.ecx >>> 0)); // 525c9d: mov dword ptr [eax + edx + 0x2f], ecx
        R.edx = (R.m.u32(((0xae23c0) | 0) >>> 0)) | 0; // 525ca1: mov edx, dword ptr [0xae23c0]
        R.ecx = (R.m.u32(((R.eax + R.edx + 0x33) | 0) >>> 0)) | 0; // 525ca7: mov ecx, dword ptr [eax + edx + 0x33]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 525cab: test ecx, ecx
        if (R.zf) { pc = 0x525cb6; continue; } // 525cad: je 0x525cb6
        pc = 0x525caf; continue;
      case 0x525caf:
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 525caf: mov ecx, dword ptr [ecx]
        R.ecx = (R.m.u32(((R.ebx + R.ecx * 4) | 0) >>> 0)) | 0; // 525cb1: mov ecx, dword ptr [ebx + ecx*4]
        pc = 0x525cb8; continue; // 525cb4: jmp 0x525cb8
      case 0x525cb6:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 525cb6: xor ecx, ecx
        pc = 0x525cb8; continue;
      case 0x525cb8:
        R.m.w32(((R.eax + R.edx + 0x33) | 0) >>> 0, (R.ecx >>> 0)); // 525cb8: mov dword ptr [eax + edx + 0x33], ecx
        R.edx = (R.m.u32(((0xae23c0) | 0) >>> 0)) | 0; // 525cbc: mov edx, dword ptr [0xae23c0]
        R.ecx = (R.m.u32(((R.eax + R.edx + 0x37) | 0) >>> 0)) | 0; // 525cc2: mov ecx, dword ptr [eax + edx + 0x37]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 525cc6: test ecx, ecx
        if (R.zf) { pc = 0x525cd1; continue; } // 525cc8: je 0x525cd1
        pc = 0x525cca; continue;
      case 0x525cca:
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 525cca: mov ecx, dword ptr [ecx]
        R.ecx = (R.m.u32(((R.ebx + R.ecx * 4) | 0) >>> 0)) | 0; // 525ccc: mov ecx, dword ptr [ebx + ecx*4]
        pc = 0x525cd3; continue; // 525ccf: jmp 0x525cd3
      case 0x525cd1:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 525cd1: xor ecx, ecx
        pc = 0x525cd3; continue;
      case 0x525cd3:
        R.m.w32(((R.eax + R.edx + 0x37) | 0) >>> 0, (R.ecx >>> 0)); // 525cd3: mov dword ptr [eax + edx + 0x37], ecx
        R.edx = (R.m.u32(((0xae23c0) | 0) >>> 0)) | 0; // 525cd7: mov edx, dword ptr [0xae23c0]
        R.ecx = (R.m.u32(((R.eax + R.edx + 0x3b) | 0) >>> 0)) | 0; // 525cdd: mov ecx, dword ptr [eax + edx + 0x3b]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 525ce1: test ecx, ecx
        if (R.zf) { pc = 0x525cec; continue; } // 525ce3: je 0x525cec
        pc = 0x525ce5; continue;
      case 0x525ce5:
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 525ce5: mov ecx, dword ptr [ecx]
        R.ecx = (R.m.u32(((R.ebx + R.ecx * 4) | 0) >>> 0)) | 0; // 525ce7: mov ecx, dword ptr [ebx + ecx*4]
        pc = 0x525cee; continue; // 525cea: jmp 0x525cee
      case 0x525cec:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 525cec: xor ecx, ecx
        pc = 0x525cee; continue;
      case 0x525cee:
        R.m.w32(((R.eax + R.edx + 0x3b) | 0) >>> 0, (R.ecx >>> 0)); // 525cee: mov dword ptr [eax + edx + 0x3b], ecx
        R.edx = (R.m.u32(((0xae23c0) | 0) >>> 0)) | 0; // 525cf2: mov edx, dword ptr [0xae23c0]
        R.ecx = (R.m.u32(((R.eax + R.edx + 0x3f) | 0) >>> 0)) | 0; // 525cf8: mov ecx, dword ptr [eax + edx + 0x3f]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 525cfc: test ecx, ecx
        if (R.zf) { pc = 0x525d07; continue; } // 525cfe: je 0x525d07
        pc = 0x525d00; continue;
      case 0x525d00:
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 525d00: mov ecx, dword ptr [ecx]
        R.ecx = (R.m.u32(((R.ebx + R.ecx * 4) | 0) >>> 0)) | 0; // 525d02: mov ecx, dword ptr [ebx + ecx*4]
        pc = 0x525d09; continue; // 525d05: jmp 0x525d09
      case 0x525d07:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 525d07: xor ecx, ecx
        pc = 0x525d09; continue;
      case 0x525d09:
        R.m.w32(((R.eax + R.edx + 0x3f) | 0) >>> 0, (R.ecx >>> 0)); // 525d09: mov dword ptr [eax + edx + 0x3f], ecx
        R.ecx = (R.m.u32(((0xae2368) | 0) >>> 0)) | 0; // 525d0d: mov ecx, dword ptr [0xae2368]
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 525d13: inc esi
        R.eax = (R.add((R.eax >>> 0), 0x44, 32)) | 0; // 525d14: add eax, 0x44
        R.sub((R.esi >>> 0), (R.ecx >>> 0), 32); // 525d17: cmp esi, ecx
        if (R.cL) { pc = 0x525c35; continue; } // 525d19: jl 0x525c35
        pc = 0x525d1f; continue;
      case 0x525d1f:
        R.eax = (R.m.u32(((0xae2370) | 0) >>> 0)) | 0; // 525d1f: mov eax, dword ptr [0xae2370]
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 525d24: xor esi, esi
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 525d26: test eax, eax
        if (R.cLE) { pc = 0x525de4; continue; } // 525d28: jle 0x525de4
        pc = 0x525d2e; continue;
      case 0x525d2e:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 525d2e: xor eax, eax
        pc = 0x525d30; continue;
      case 0x525d30:
        R.edx = (R.m.u32(((0xae23c8) | 0) >>> 0)) | 0; // 525d30: mov edx, dword ptr [0xae23c8]
        R.ecx = (R.m.u32(((R.eax + R.edx + 0x1c) | 0) >>> 0)) | 0; // 525d36: mov ecx, dword ptr [eax + edx + 0x1c]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 525d3a: test ecx, ecx
        if (R.zf) { pc = 0x525d45; continue; } // 525d3c: je 0x525d45
        pc = 0x525d3e; continue;
      case 0x525d3e:
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 525d3e: mov ecx, dword ptr [ecx]
        R.ecx = (R.m.u32(((R.ebx + R.ecx * 4) | 0) >>> 0)) | 0; // 525d40: mov ecx, dword ptr [ebx + ecx*4]
        pc = 0x525d47; continue; // 525d43: jmp 0x525d47
      case 0x525d45:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 525d45: xor ecx, ecx
        pc = 0x525d47; continue;
      case 0x525d47:
        R.m.w32(((R.eax + R.edx + 0x1c) | 0) >>> 0, (R.ecx >>> 0)); // 525d47: mov dword ptr [eax + edx + 0x1c], ecx
        R.edx = (R.m.u32(((0xae23c8) | 0) >>> 0)) | 0; // 525d4b: mov edx, dword ptr [0xae23c8]
        R.ecx = (R.m.u32(((R.eax + R.edx + 0x20) | 0) >>> 0)) | 0; // 525d51: mov ecx, dword ptr [eax + edx + 0x20]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 525d55: test ecx, ecx
        if (R.zf) { pc = 0x525d60; continue; } // 525d57: je 0x525d60
        pc = 0x525d59; continue;
      case 0x525d59:
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 525d59: mov ecx, dword ptr [ecx]
        R.ecx = (R.m.u32(((R.ebx + R.ecx * 4) | 0) >>> 0)) | 0; // 525d5b: mov ecx, dword ptr [ebx + ecx*4]
        pc = 0x525d62; continue; // 525d5e: jmp 0x525d62
      case 0x525d60:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 525d60: xor ecx, ecx
        pc = 0x525d62; continue;
      case 0x525d62:
        R.m.w32(((R.eax + R.edx + 0x20) | 0) >>> 0, (R.ecx >>> 0)); // 525d62: mov dword ptr [eax + edx + 0x20], ecx
        R.edx = (R.m.u32(((0xae23c8) | 0) >>> 0)) | 0; // 525d66: mov edx, dword ptr [0xae23c8]
        R.ecx = (R.m.u32(((R.eax + R.edx + 0x24) | 0) >>> 0)) | 0; // 525d6c: mov ecx, dword ptr [eax + edx + 0x24]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 525d70: test ecx, ecx
        if (R.zf) { pc = 0x525d7b; continue; } // 525d72: je 0x525d7b
        pc = 0x525d74; continue;
      case 0x525d74:
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 525d74: mov ecx, dword ptr [ecx]
        R.ecx = (R.m.u32(((R.ebx + R.ecx * 4) | 0) >>> 0)) | 0; // 525d76: mov ecx, dword ptr [ebx + ecx*4]
        pc = 0x525d7d; continue; // 525d79: jmp 0x525d7d
      case 0x525d7b:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 525d7b: xor ecx, ecx
        pc = 0x525d7d; continue;
      case 0x525d7d:
        R.m.w32(((R.eax + R.edx + 0x24) | 0) >>> 0, (R.ecx >>> 0)); // 525d7d: mov dword ptr [eax + edx + 0x24], ecx
        R.edx = (R.m.u32(((0xae23c8) | 0) >>> 0)) | 0; // 525d81: mov edx, dword ptr [0xae23c8]
        R.ecx = (R.m.u32(((R.eax + R.edx + 0x28) | 0) >>> 0)) | 0; // 525d87: mov ecx, dword ptr [eax + edx + 0x28]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 525d8b: test ecx, ecx
        if (R.zf) { pc = 0x525d96; continue; } // 525d8d: je 0x525d96
        pc = 0x525d8f; continue;
      case 0x525d8f:
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 525d8f: mov ecx, dword ptr [ecx]
        R.ecx = (R.m.u32(((R.ebx + R.ecx * 4) | 0) >>> 0)) | 0; // 525d91: mov ecx, dword ptr [ebx + ecx*4]
        pc = 0x525d98; continue; // 525d94: jmp 0x525d98
      case 0x525d96:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 525d96: xor ecx, ecx
        pc = 0x525d98; continue;
      case 0x525d98:
        R.m.w32(((R.eax + R.edx + 0x28) | 0) >>> 0, (R.ecx >>> 0)); // 525d98: mov dword ptr [eax + edx + 0x28], ecx
        R.edx = (R.m.u32(((0xae23c8) | 0) >>> 0)) | 0; // 525d9c: mov edx, dword ptr [0xae23c8]
        R.ecx = (R.m.u32(((R.eax + R.edx + 0x2c) | 0) >>> 0)) | 0; // 525da2: mov ecx, dword ptr [eax + edx + 0x2c]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 525da6: test ecx, ecx
        if (R.zf) { pc = 0x525db1; continue; } // 525da8: je 0x525db1
        pc = 0x525daa; continue;
      case 0x525daa:
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 525daa: mov ecx, dword ptr [ecx]
        R.ecx = (R.m.u32(((R.ebx + R.ecx * 4) | 0) >>> 0)) | 0; // 525dac: mov ecx, dword ptr [ebx + ecx*4]
        pc = 0x525db3; continue; // 525daf: jmp 0x525db3
      case 0x525db1:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 525db1: xor ecx, ecx
        pc = 0x525db3; continue;
      case 0x525db3:
        R.m.w32(((R.eax + R.edx + 0x2c) | 0) >>> 0, (R.ecx >>> 0)); // 525db3: mov dword ptr [eax + edx + 0x2c], ecx
        R.edx = (R.m.u32(((0xae23c8) | 0) >>> 0)) | 0; // 525db7: mov edx, dword ptr [0xae23c8]
        R.ecx = (R.m.u32(((R.eax + R.edx + 0x30) | 0) >>> 0)) | 0; // 525dbd: mov ecx, dword ptr [eax + edx + 0x30]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 525dc1: test ecx, ecx
        if (R.zf) { pc = 0x525dcc; continue; } // 525dc3: je 0x525dcc
        pc = 0x525dc5; continue;
      case 0x525dc5:
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 525dc5: mov ecx, dword ptr [ecx]
        R.ecx = (R.m.u32(((R.ebx + R.ecx * 4) | 0) >>> 0)) | 0; // 525dc7: mov ecx, dword ptr [ebx + ecx*4]
        pc = 0x525dce; continue; // 525dca: jmp 0x525dce
      case 0x525dcc:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 525dcc: xor ecx, ecx
        pc = 0x525dce; continue;
      case 0x525dce:
        R.m.w32(((R.eax + R.edx + 0x30) | 0) >>> 0, (R.ecx >>> 0)); // 525dce: mov dword ptr [eax + edx + 0x30], ecx
        R.ecx = (R.m.u32(((0xae2370) | 0) >>> 0)) | 0; // 525dd2: mov ecx, dword ptr [0xae2370]
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 525dd8: inc esi
        R.eax = (R.add((R.eax >>> 0), 0x34, 32)) | 0; // 525dd9: add eax, 0x34
        R.sub((R.esi >>> 0), (R.ecx >>> 0), 32); // 525ddc: cmp esi, ecx
        if (R.cL) { pc = 0x525d30; continue; } // 525dde: jl 0x525d30
        pc = 0x525de4; continue;
      case 0x525de4:
        R.eax = (R.m.u32(((0xae2374) | 0) >>> 0)) | 0; // 525de4: mov eax, dword ptr [0xae2374]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 525de9: xor edx, edx
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 525deb: test eax, eax
        if (R.cLE) { pc = 0x525e1a; continue; } // 525ded: jle 0x525e1a
        pc = 0x525def; continue;
      case 0x525def:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 525def: xor eax, eax
        pc = 0x525df1; continue;
      case 0x525df1:
        R.esi = (R.m.u32(((0xae23cc) | 0) >>> 0)) | 0; // 525df1: mov esi, dword ptr [0xae23cc]
        R.ecx = (R.m.u32(((R.esi + R.eax + 0x4) | 0) >>> 0)) | 0; // 525df7: mov ecx, dword ptr [esi + eax + 4]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 525dfb: test ecx, ecx
        if (R.zf) { pc = 0x525e06; continue; } // 525dfd: je 0x525e06
        pc = 0x525dff; continue;
      case 0x525dff:
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 525dff: mov ecx, dword ptr [ecx]
        R.ecx = (R.m.u32(((R.ebx + R.ecx * 4) | 0) >>> 0)) | 0; // 525e01: mov ecx, dword ptr [ebx + ecx*4]
        pc = 0x525e08; continue; // 525e04: jmp 0x525e08
      case 0x525e06:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 525e06: xor ecx, ecx
        pc = 0x525e08; continue;
      case 0x525e08:
        R.m.w32(((R.esi + R.eax + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 525e08: mov dword ptr [esi + eax + 4], ecx
        R.ecx = (R.m.u32(((0xae2374) | 0) >>> 0)) | 0; // 525e0c: mov ecx, dword ptr [0xae2374]
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 525e12: inc edx
        R.eax = (R.add((R.eax >>> 0), 0x11, 32)) | 0; // 525e13: add eax, 0x11
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 525e16: cmp edx, ecx
        if (R.cL) { pc = 0x525df1; continue; } // 525e18: jl 0x525df1
        pc = 0x525e1a; continue;
      case 0x525e1a:
        R.eax = (R.m.u32(((0xae238c) | 0) >>> 0)) | 0; // 525e1a: mov eax, dword ptr [0xae238c]
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 525e1f: xor esi, esi
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 525e21: test eax, eax
        if (R.cLE) { pc = 0x525e95; continue; } // 525e23: jle 0x525e95
        pc = 0x525e25; continue;
      case 0x525e25:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 525e25: xor eax, eax
        pc = 0x525e27; continue;
      case 0x525e27:
        R.edx = (R.m.u32(((0xae23e4) | 0) >>> 0)) | 0; // 525e27: mov edx, dword ptr [0xae23e4]
        R.ecx = (R.m.u32(((R.eax + R.edx + 0x12) | 0) >>> 0)) | 0; // 525e2d: mov ecx, dword ptr [eax + edx + 0x12]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 525e31: test ecx, ecx
        if (R.cL) { pc = 0x525e40; continue; } // 525e33: jl 0x525e40
        pc = 0x525e35; continue;
      case 0x525e35:
        R.ecx = (R.m.u32(((R.ebx + R.ecx * 4) | 0) >>> 0)) | 0; // 525e35: mov ecx, dword ptr [ebx + ecx*4]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 525e38: test ecx, ecx
        if (R.zf) { pc = 0x525e40; continue; } // 525e3a: je 0x525e40
        pc = 0x525e3c; continue;
      case 0x525e3c:
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 525e3c: mov ecx, dword ptr [ecx]
        pc = 0x525e43; continue; // 525e3e: jmp 0x525e43
      case 0x525e40:
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 525e40: or ecx, 0xffffffff
        pc = 0x525e43; continue;
      case 0x525e43:
        R.m.w32(((R.eax + R.edx + 0x12) | 0) >>> 0, (R.ecx >>> 0)); // 525e43: mov dword ptr [eax + edx + 0x12], ecx
        R.edx = (R.m.u32(((0xae23e4) | 0) >>> 0)) | 0; // 525e47: mov edx, dword ptr [0xae23e4]
        R.ecx = (R.m.u32(((R.eax + R.edx + 0x22) | 0) >>> 0)) | 0; // 525e4d: mov ecx, dword ptr [eax + edx + 0x22]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 525e51: test ecx, ecx
        if (R.cL) { pc = 0x525e60; continue; } // 525e53: jl 0x525e60
        pc = 0x525e55; continue;
      case 0x525e55:
        R.ecx = (R.m.u32(((R.ebx + R.ecx * 4) | 0) >>> 0)) | 0; // 525e55: mov ecx, dword ptr [ebx + ecx*4]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 525e58: test ecx, ecx
        if (R.zf) { pc = 0x525e60; continue; } // 525e5a: je 0x525e60
        pc = 0x525e5c; continue;
      case 0x525e5c:
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 525e5c: mov ecx, dword ptr [ecx]
        pc = 0x525e63; continue; // 525e5e: jmp 0x525e63
      case 0x525e60:
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 525e60: or ecx, 0xffffffff
        pc = 0x525e63; continue;
      case 0x525e63:
        R.m.w32(((R.eax + R.edx + 0x22) | 0) >>> 0, (R.ecx >>> 0)); // 525e63: mov dword ptr [eax + edx + 0x22], ecx
        R.edx = (R.m.u32(((0xae23e4) | 0) >>> 0)) | 0; // 525e67: mov edx, dword ptr [0xae23e4]
        R.ecx = (R.m.u32(((R.eax + R.edx + 0x32) | 0) >>> 0)) | 0; // 525e6d: mov ecx, dword ptr [eax + edx + 0x32]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 525e71: test ecx, ecx
        if (R.cL) { pc = 0x525e80; continue; } // 525e73: jl 0x525e80
        pc = 0x525e75; continue;
      case 0x525e75:
        R.ecx = (R.m.u32(((R.ebx + R.ecx * 4) | 0) >>> 0)) | 0; // 525e75: mov ecx, dword ptr [ebx + ecx*4]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 525e78: test ecx, ecx
        if (R.zf) { pc = 0x525e80; continue; } // 525e7a: je 0x525e80
        pc = 0x525e7c; continue;
      case 0x525e7c:
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 525e7c: mov ecx, dword ptr [ecx]
        pc = 0x525e83; continue; // 525e7e: jmp 0x525e83
      case 0x525e80:
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 525e80: or ecx, 0xffffffff
        pc = 0x525e83; continue;
      case 0x525e83:
        R.m.w32(((R.eax + R.edx + 0x32) | 0) >>> 0, (R.ecx >>> 0)); // 525e83: mov dword ptr [eax + edx + 0x32], ecx
        R.ecx = (R.m.u32(((0xae238c) | 0) >>> 0)) | 0; // 525e87: mov ecx, dword ptr [0xae238c]
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 525e8d: inc esi
        R.eax = (R.add((R.eax >>> 0), 0x3a, 32)) | 0; // 525e8e: add eax, 0x3a
        R.sub((R.esi >>> 0), (R.ecx >>> 0), 32); // 525e91: cmp esi, ecx
        if (R.cL) { pc = 0x525e27; continue; } // 525e93: jl 0x525e27
        pc = 0x525e95; continue;
      case 0x525e95:
        R.esi = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 525e95: mov esi, dword ptr [0xae2364]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, 0x0); // 525e9b: mov dword ptr [esp + 0x1c], 0
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 525ea3: test esi, esi
        if (R.cLE) { pc = 0x5260eb; continue; } // 525ea5: jle 0x5260eb
        pc = 0x525eab; continue;
      case 0x525eab:
        R.ebp = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 525eab: mov ebp, dword ptr [esp + 0x30]
        R.eax = ((R.ebx >>> 0)) | 0; // 525eaf: mov eax, ebx
        R.ebx = (R.m.u32(((R.esp + 0x50) | 0) >>> 0)) | 0; // 525eb1: mov ebx, dword ptr [esp + 0x50]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 525eb5: xor edx, edx
        pc = 0x525eb7; continue;
      case 0x525eb7:
        R.edi = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 525eb7: mov edi, dword ptr [eax]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 525eb9: test edi, edi
        if (R.zf) { pc = 0x525f5f; continue; } // 525ebb: je 0x525f5f
        pc = 0x525ec1; continue;
      case 0x525ec1:
        R.ecx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 525ec1: mov ecx, dword ptr [0xae23bc]
        R.esi = (((R.edx + R.ecx) | 0)) | 0; // 525ec7: lea esi, [edx + ecx]
        R.ecx = (0x1b) | 0; // 525eca: mov ecx, 0x1b
        R.str('rep movsd'); // 525ecf: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 525ed1: mov ecx, dword ptr [esp + 0x20]
        R.str('movsw'); // 525ed5: movsw word ptr es:[edi], word ptr [esi]
        R.esi = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 525ed7: mov esi, dword ptr [eax]
        R.m.w32(((R.esi) | 0) >>> 0, (R.ecx >>> 0)); // 525ed9: mov dword ptr [esi], ecx
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 525edb: inc ecx
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.ecx >>> 0)); // 525edc: mov dword ptr [esp + 0x20], ecx
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 525ee0: mov ecx, dword ptr [eax]
        R.esi = (R.m.u32(((R.ecx + 0x61) | 0) >>> 0)) | 0; // 525ee2: mov esi, dword ptr [ecx + 0x61]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 525ee5: test esi, esi
        if (R.zf) { pc = 0x525f11; continue; } // 525ee7: je 0x525f11
        pc = 0x525ee9; continue;
      case 0x525ee9:
        R.edi = (R.m.u32(((R.esp + 0x48) | 0) >>> 0)) | 0; // 525ee9: mov edi, dword ptr [esp + 0x48]
        R.ecx = (0x11) | 0; // 525eed: mov ecx, 0x11
        R.str('rep movsd'); // 525ef2: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = (R.m.u32(((R.esp + 0x48) | 0) >>> 0)) | 0; // 525ef4: mov ecx, dword ptr [esp + 0x48]
        R.str('movsw'); // 525ef8: movsw word ptr es:[edi], word ptr [esi]
        R.esi = (R.m.u32(((R.esp + 0x58) | 0) >>> 0)) | 0; // 525efa: mov esi, dword ptr [esp + 0x58]
        R.m.w32(((R.ecx) | 0) >>> 0, (R.esi >>> 0)); // 525efe: mov dword ptr [ecx], esi
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 525f00: inc esi
        R.m.w32(((R.esp + 0x58) | 0) >>> 0, (R.esi >>> 0)); // 525f01: mov dword ptr [esp + 0x58], esi
        R.esi = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 525f05: mov esi, dword ptr [eax]
        R.m.w32(((R.esi + 0x61) | 0) >>> 0, (R.ecx >>> 0)); // 525f07: mov dword ptr [esi + 0x61], ecx
        R.ecx = (R.add((R.ecx >>> 0), 0x46, 32)) | 0; // 525f0a: add ecx, 0x46
        R.m.w32(((R.esp + 0x48) | 0) >>> 0, (R.ecx >>> 0)); // 525f0d: mov dword ptr [esp + 0x48], ecx
        pc = 0x525f11; continue;
      case 0x525f11:
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 525f11: mov ecx, dword ptr [eax]
        R.esi = (R.m.u32(((R.ecx + 0x69) | 0) >>> 0)) | 0; // 525f13: mov esi, dword ptr [ecx + 0x69]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 525f16: test esi, esi
        if (R.zf) { pc = 0x525f38; continue; } // 525f18: je 0x525f38
        pc = 0x525f1a; continue;
      case 0x525f1a:
        R.edi = (R.m.u32(((R.esp + 0x68) | 0) >>> 0)) | 0; // 525f1a: mov edi, dword ptr [esp + 0x68]
        R.ecx = (0x11) | 0; // 525f1e: mov ecx, 0x11
        R.str('rep movsd'); // 525f23: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = (R.m.u32(((R.esp + 0x68) | 0) >>> 0)) | 0; // 525f25: mov ecx, dword ptr [esp + 0x68]
        R.m.w32(((R.ecx) | 0) >>> 0, (R.ebp >>> 0)); // 525f29: mov dword ptr [ecx], ebp
        R.esi = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 525f2b: mov esi, dword ptr [eax]
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 525f2d: inc ebp
        R.m.w32(((R.esi + 0x69) | 0) >>> 0, (R.ecx >>> 0)); // 525f2e: mov dword ptr [esi + 0x69], ecx
        R.ecx = (R.add((R.ecx >>> 0), 0x44, 32)) | 0; // 525f31: add ecx, 0x44
        R.m.w32(((R.esp + 0x68) | 0) >>> 0, (R.ecx >>> 0)); // 525f34: mov dword ptr [esp + 0x68], ecx
        pc = 0x525f38; continue;
      case 0x525f38:
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 525f38: mov ecx, dword ptr [eax]
        R.esi = (R.m.u32(((R.ecx + 0x65) | 0) >>> 0)) | 0; // 525f3a: mov esi, dword ptr [ecx + 0x65]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 525f3d: test esi, esi
        if (R.zf) { pc = 0x525f5f; continue; } // 525f3f: je 0x525f5f
        pc = 0x525f41; continue;
      case 0x525f41:
        R.edi = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 525f41: mov edi, dword ptr [esp + 0x40]
        R.ecx = (0xd) | 0; // 525f45: mov ecx, 0xd
        R.str('rep movsd'); // 525f4a: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 525f4c: mov ecx, dword ptr [esp + 0x40]
        R.m.w32(((R.ecx) | 0) >>> 0, (R.ebx >>> 0)); // 525f50: mov dword ptr [ecx], ebx
        R.esi = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 525f52: mov esi, dword ptr [eax]
        R.ebx = (R.incdec((R.ebx >>> 0), 1, 32)) | 0; // 525f54: inc ebx
        R.m.w32(((R.esi + 0x65) | 0) >>> 0, (R.ecx >>> 0)); // 525f55: mov dword ptr [esi + 0x65], ecx
        R.ecx = (R.add((R.ecx >>> 0), 0x34, 32)) | 0; // 525f58: add ecx, 0x34
        R.m.w32(((R.esp + 0x40) | 0) >>> 0, (R.ecx >>> 0)); // 525f5b: mov dword ptr [esp + 0x40], ecx
        pc = 0x525f5f; continue;
      case 0x525f5f:
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 525f5f: mov ecx, dword ptr [esp + 0x1c]
        R.esi = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 525f63: mov esi, dword ptr [0xae2364]
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 525f69: inc ecx
        R.edx = (R.add((R.edx >>> 0), 0x6e, 32)) | 0; // 525f6a: add edx, 0x6e
        R.eax = (R.add((R.eax >>> 0), 0x4, 32)) | 0; // 525f6d: add eax, 4
        R.sub((R.ecx >>> 0), (R.esi >>> 0), 32); // 525f70: cmp ecx, esi
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ecx >>> 0)); // 525f72: mov dword ptr [esp + 0x1c], ecx
        if (R.cL) { pc = 0x525eb7; continue; } // 525f76: jl 0x525eb7
        pc = 0x525f7c; continue;
      case 0x525f7c:
        R.m.w32(((R.esp + 0x50) | 0) >>> 0, (R.ebx >>> 0)); // 525f7c: mov dword ptr [esp + 0x50], ebx
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.ebp >>> 0)); // 525f80: mov dword ptr [esp + 0x30], ebp
        pc = 0x525f84; continue;
      case 0x525f84:
        R.fpush(R.m.s32(((R.esp + 0x20) | 0) >>> 0)); // 525f84: fild dword ptr [esp + 0x20]
        R.st[0] = R.st[0] * R.f64(((R.esp + 0x28) | 0)); // 525f88: fmul qword ptr [esp + 0x28]
        R.ftol(); // 525f8c: call 0x945640
        R.ebx = ((R.eax >>> 0)) | 0; // 525f91: mov ebx, eax
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 525f93: mov eax, dword ptr [esp + 0x20]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ebx >>> 0)); // 525f97: mov dword ptr [esp + 0x18], ebx
        R.edx = (((R.ebx + R.eax + 0x52d) | 0)) | 0; // 525f9b: lea edx, [ebx + eax + 0x52d]
        R.sub((R.edx >>> 0), (R.esi >>> 0), 32); // 525fa2: cmp edx, esi
        if (R.cLE) { pc = 0x525fbb; continue; } // 525fa4: jle 0x525fbb
        pc = 0x525fa6; continue;
      case 0x525fa6:
        R.ebx = (((R.esi + R.eax + 0x52d) | 0)) | 0; // 525fa6: lea ebx, [esi + eax + 0x52d]
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 525fad: test ebx, ebx
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ebx >>> 0)); // 525faf: mov dword ptr [esp + 0x18], ebx
        if (!R.cL) { pc = 0x525fbb; continue; } // 525fb3: jge 0x525fbb
        pc = 0x525fb5; continue;
      case 0x525fb5:
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 525fb5: xor ebx, ebx
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ebx >>> 0)); // 525fb7: mov dword ptr [esp + 0x18], ebx
        pc = 0x525fbb; continue;
      case 0x525fbb:
        R.ecx = (R.m.u32(((R.esp + 0x58) | 0) >>> 0)) | 0; // 525fbb: mov ecx, dword ptr [esp + 0x58]
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 525fbf: mov eax, dword ptr [esp + 0x20]
        R.eax = (R.add((R.eax >>> 0), (R.ebx >>> 0), 32)) | 0; // 525fc3: add eax, ebx
        R.ebp = (R.add((R.ebp >>> 0), 0xa, 32)) | 0; // 525fc5: add ebp, 0xa
        R.edx = (((R.ebx + R.ecx) | 0)) | 0; // 525fc8: lea edx, [ebx + ecx]
        R.ecx = (R.m.u32(((R.esp + 0x50) | 0) >>> 0)) | 0; // 525fcb: mov ecx, dword ptr [esp + 0x50]
        R.m.w32(((0xae236c) | 0) >>> 0, (R.edx >>> 0)); // 525fcf: mov dword ptr [0xae236c], edx
        R.m.w32(((0xae2364) | 0) >>> 0, (R.eax >>> 0)); // 525fd5: mov dword ptr [0xae2364], eax
        R.edx = (((R.ebx + R.ecx) | 0)) | 0; // 525fda: lea edx, [ebx + ecx]
        R.ecx = (((R.eax + R.eax * 4 + 0x19e1) | 0)) | 0; // 525fdd: lea ecx, [eax + eax*4 + 0x19e1]
        R.m.w32(((0xae2370) | 0) >>> 0, (R.edx >>> 0)); // 525fe4: mov dword ptr [0xae2370], edx
        R.m.w32(((0xae2368) | 0) >>> 0, (R.ebp >>> 0)); // 525fea: mov dword ptr [0xae2368], ebp
        R.eax = (((R.eax + R.ecx * 2 + 0x52d) | 0)) | 0; // 525ff0: lea eax, [eax + ecx*2 + 0x52d]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 525ff7: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 525ffa: mov eax, dword ptr [0xae23bc]
        R.edx = (R.shl((R.edx >>> 0), 0x1, 32)) | 0; // 525fff: shl edx, 1
        R.push((R.edx >>> 0)); // 526001: push edx
        R.push((R.eax >>> 0)); // 526002: push eax
        R.call(0x945667, { n: 0, thisEcx: true, calleeClean: false }); // 526003: call 0x945667
        R.ecx = (R.m.u32(((0xae236c) | 0) >>> 0)) | 0; // 526008: mov ecx, dword ptr [0xae236c]
        R.esi = ((R.eax >>> 0)) | 0; // 52600e: mov esi, eax
        R.ecx = (R.add((R.ecx >>> 0), 0x52d, 32)) | 0; // 526010: add ecx, 0x52d
        R.eax = (((R.ecx * 8) | 0)) | 0; // 526016: lea eax, [ecx*8]
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 52601d: sub eax, ecx
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 52601f: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23c4) | 0) >>> 0)) | 0; // 526022: mov eax, dword ptr [0xae23c4]
        R.edx = (R.shl((R.edx >>> 0), 0x1, 32)) | 0; // 526027: shl edx, 1
        R.push((R.edx >>> 0)); // 526029: push edx
        R.push((R.eax >>> 0)); // 52602a: push eax
        R.call(0x945667, { n: 0, thisEcx: true, calleeClean: false }); // 52602b: call 0x945667
        R.edi = ((R.eax >>> 0)) | 0; // 526030: mov edi, eax
        R.eax = (R.m.u32(((0xae2368) | 0) >>> 0)) | 0; // 526032: mov eax, dword ptr [0xae2368]
        R.edx = (R.m.u32(((0xae23c0) | 0) >>> 0)) | 0; // 526037: mov edx, dword ptr [0xae23c0]
        R.ecx = ((R.eax >>> 0)) | 0; // 52603d: mov ecx, eax
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 52603f: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 526042: add ecx, eax
        R.ecx = (R.shl((R.ecx >>> 0), 0x2, 32)) | 0; // 526044: shl ecx, 2
        R.push((R.ecx >>> 0)); // 526047: push ecx
        R.push((R.edx >>> 0)); // 526048: push edx
        R.call(0x945667, { n: 0, thisEcx: true, calleeClean: false }); // 526049: call 0x945667
        R.ebp = ((R.eax >>> 0)) | 0; // 52604e: mov ebp, eax
        R.eax = (R.m.u32(((0xae2370) | 0) >>> 0)) | 0; // 526050: mov eax, dword ptr [0xae2370]
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 526055: lea ecx, [eax + eax*2]
        R.edx = (((R.eax + R.ecx * 4) | 0)) | 0; // 526058: lea edx, [eax + ecx*4]
        R.eax = (R.m.u32(((0xae23c8) | 0) >>> 0)) | 0; // 52605b: mov eax, dword ptr [0xae23c8]
        R.edx = (R.shl((R.edx >>> 0), 0x2, 32)) | 0; // 526060: shl edx, 2
        R.push((R.edx >>> 0)); // 526063: push edx
        R.push((R.eax >>> 0)); // 526064: push eax
        R.call(0x945667, { n: 8, thisEcx: true, calleeClean: false }); // 526065: call 0x945667
        R.ecx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 52606a: mov ecx, dword ptr [0xae23bc]
        R.esp = (R.add((R.esp >>> 0), 0x20, 32)) | 0; // 526070: add esp, 0x20
        R.sub((R.esi >>> 0), (R.ecx >>> 0), 32); // 526073: cmp esi, ecx
        if (R.zf) { pc = 0x5260f4; continue; } // 526075: je 0x5260f4
        pc = 0x526077; continue;
      case 0x526077:
        R.ecx = (((R.esp + 0x70) | 0)) | 0; // 526077: lea ecx, [esp + 0x70]
        R.edx = (((R.esp + 0x170) | 0)) | 0; // 52607b: lea edx, [esp + 0x170]
        R.push((R.ecx >>> 0)); // 526082: push ecx
        R.push((R.edx >>> 0)); // 526083: push edx
        R.push(0x0); // 526084: push 0
        R.push(0x0); // 526086: push 0
        R.push(0x9b5ac8); // 526088: push 0x9b5ac8
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 52608d: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 526092: add esp, 0x14
        R.eax = (((R.esp + 0x70) | 0)) | 0; // 526095: lea eax, [esp + 0x70]
        R.ecx = (((R.esp + 0x170) | 0)) | 0; // 526099: lea ecx, [esp + 0x170]
        R.push(0x18e); // 5260a0: push 0x18e
        R.push((R.eax >>> 0)); // 5260a5: push eax
        R.push((R.ecx >>> 0)); // 5260a6: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5260a7: call 0x90d130
        R.push((R.eax >>> 0)); // 5260ac: push eax
        R.push(0x9870e8); // 5260ad: push 0x9870e8
        R.push(0xae24d0); // 5260b2: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5260b7: call 0x944c9f
        R.push(0x0); // 5260bc: push 0
        R.push(0xae24d0); // 5260be: push 0xae24d0
        R.push(0x9870e0); // 5260c3: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 5260c8: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5260cd: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 5260d0: mov dword ptr [0xb67a34], 0
        R.call(0x5cc7d0, { n: 0, thisEcx: false, calleeClean: false }); // 5260da: call 0x5cc7d0
        R.call(0x5a8f60, { n: 0, thisEcx: false, calleeClean: false }); // 5260df: call 0x5a8f60
        R.push(0xffffffff); // 5260e4: push -1
        throw new Error('C++-undtagelse (0x945934)'); // 5260e6: call 0x945934
        pc = 0x5260eb; continue;
      case 0x5260eb:
        R.ebp = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 5260eb: mov ebp, dword ptr [esp + 0x30]
        pc = 0x525f84; continue; // 5260ef: jmp 0x525f84
      case 0x5260f4:
        R.sub((R.edi >>> 0), R.m.u32(((0xae23c4) | 0) >>> 0), 32); // 5260f4: cmp edi, dword ptr [0xae23c4]
        if (R.zf) { pc = 0x526170; continue; } // 5260fa: je 0x526170
        pc = 0x5260fc; continue;
      case 0x5260fc:
        R.edx = (((R.esp + 0x70) | 0)) | 0; // 5260fc: lea edx, [esp + 0x70]
        R.eax = (((R.esp + 0x170) | 0)) | 0; // 526100: lea eax, [esp + 0x170]
        R.push((R.edx >>> 0)); // 526107: push edx
        R.push((R.eax >>> 0)); // 526108: push eax
        R.push(0x0); // 526109: push 0
        R.push(0x0); // 52610b: push 0
        R.push(0x9b5ac8); // 52610d: push 0x9b5ac8
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 526112: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 526117: add esp, 0x14
        R.ecx = (((R.esp + 0x70) | 0)) | 0; // 52611a: lea ecx, [esp + 0x70]
        R.edx = (((R.esp + 0x170) | 0)) | 0; // 52611e: lea edx, [esp + 0x170]
        R.push(0x18f); // 526125: push 0x18f
        R.push((R.ecx >>> 0)); // 52612a: push ecx
        R.push((R.edx >>> 0)); // 52612b: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 52612c: call 0x90d130
        R.push((R.eax >>> 0)); // 526131: push eax
        R.push(0x9870e8); // 526132: push 0x9870e8
        R.push(0xae24d0); // 526137: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 52613c: call 0x944c9f
        R.push(0x0); // 526141: push 0
        R.push(0xae24d0); // 526143: push 0xae24d0
        R.push(0x9870e0); // 526148: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 52614d: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 526152: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 526155: mov dword ptr [0xb67a34], 0
        R.call(0x5cc7d0, { n: 0, thisEcx: false, calleeClean: false }); // 52615f: call 0x5cc7d0
        R.call(0x5a8f60, { n: 0, thisEcx: false, calleeClean: false }); // 526164: call 0x5a8f60
        R.push(0xffffffff); // 526169: push -1
        throw new Error('C++-undtagelse (0x945934)'); // 52616b: call 0x945934
        pc = 0x526170; continue;
      case 0x526170:
        R.sub((R.ebp >>> 0), R.m.u32(((0xae23c0) | 0) >>> 0), 32); // 526170: cmp ebp, dword ptr [0xae23c0]
        if (R.zf) { pc = 0x5261ec; continue; } // 526176: je 0x5261ec
        pc = 0x526178; continue;
      case 0x526178:
        R.eax = (((R.esp + 0x70) | 0)) | 0; // 526178: lea eax, [esp + 0x70]
        R.ecx = (((R.esp + 0x170) | 0)) | 0; // 52617c: lea ecx, [esp + 0x170]
        R.push((R.eax >>> 0)); // 526183: push eax
        R.push((R.ecx >>> 0)); // 526184: push ecx
        R.push(0x0); // 526185: push 0
        R.push(0x0); // 526187: push 0
        R.push(0x9b5ac8); // 526189: push 0x9b5ac8
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 52618e: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 526193: add esp, 0x14
        R.edx = (((R.esp + 0x70) | 0)) | 0; // 526196: lea edx, [esp + 0x70]
        R.eax = (((R.esp + 0x170) | 0)) | 0; // 52619a: lea eax, [esp + 0x170]
        R.push(0x190); // 5261a1: push 0x190
        R.push((R.edx >>> 0)); // 5261a6: push edx
        R.push((R.eax >>> 0)); // 5261a7: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5261a8: call 0x90d130
        R.push((R.eax >>> 0)); // 5261ad: push eax
        R.push(0x9870e8); // 5261ae: push 0x9870e8
        R.push(0xae24d0); // 5261b3: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5261b8: call 0x944c9f
        R.push(0x0); // 5261bd: push 0
        R.push(0xae24d0); // 5261bf: push 0xae24d0
        R.push(0x9870e0); // 5261c4: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 5261c9: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5261ce: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 5261d1: mov dword ptr [0xb67a34], 0
        R.call(0x5cc7d0, { n: 0, thisEcx: false, calleeClean: false }); // 5261db: call 0x5cc7d0
        R.call(0x5a8f60, { n: 0, thisEcx: false, calleeClean: false }); // 5261e0: call 0x5a8f60
        R.push(0xffffffff); // 5261e5: push -1
        throw new Error('C++-undtagelse (0x945934)'); // 5261e7: call 0x945934
        pc = 0x5261ec; continue;
      case 0x5261ec:
        R.sub((R.eax >>> 0), R.m.u32(((0xae23c8) | 0) >>> 0), 32); // 5261ec: cmp eax, dword ptr [0xae23c8]
        if (R.zf) { pc = 0x526268; continue; } // 5261f2: je 0x526268
        pc = 0x5261f4; continue;
      case 0x5261f4:
        R.ecx = (((R.esp + 0x70) | 0)) | 0; // 5261f4: lea ecx, [esp + 0x70]
        R.edx = (((R.esp + 0x170) | 0)) | 0; // 5261f8: lea edx, [esp + 0x170]
        R.push((R.ecx >>> 0)); // 5261ff: push ecx
        R.push((R.edx >>> 0)); // 526200: push edx
        R.push(0x0); // 526201: push 0
        R.push(0x0); // 526203: push 0
        R.push(0x9b5ac8); // 526205: push 0x9b5ac8
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 52620a: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 52620f: add esp, 0x14
        R.eax = (((R.esp + 0x70) | 0)) | 0; // 526212: lea eax, [esp + 0x70]
        R.ecx = (((R.esp + 0x170) | 0)) | 0; // 526216: lea ecx, [esp + 0x170]
        R.push(0x191); // 52621d: push 0x191
        R.push((R.eax >>> 0)); // 526222: push eax
        R.push((R.ecx >>> 0)); // 526223: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 526224: call 0x90d130
        R.push((R.eax >>> 0)); // 526229: push eax
        R.push(0x9870e8); // 52622a: push 0x9870e8
        R.push(0xae24d0); // 52622f: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 526234: call 0x944c9f
        R.push(0x0); // 526239: push 0
        R.push(0xae24d0); // 52623b: push 0xae24d0
        R.push(0x9870e0); // 526240: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 526245: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 52624a: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 52624d: mov dword ptr [0xb67a34], 0
        R.call(0x5cc7d0, { n: 0, thisEcx: false, calleeClean: false }); // 526257: call 0x5cc7d0
        R.call(0x5a8f60, { n: 0, thisEcx: false, calleeClean: false }); // 52625c: call 0x5a8f60
        R.push(0xffffffff); // 526261: push -1
        throw new Error('C++-undtagelse (0x945934)'); // 526263: call 0x945934
        pc = 0x526268; continue;
      case 0x526268:
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 526268: xor ebp, ebp
        pc = 0x52626a; continue;
      case 0x52626a:
        R.edx = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 52626a: mov edx, dword ptr [esp + 0x30]
        R.push((R.edx >>> 0)); // 52626e: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 52626f: call 0x90cfc0
        R.ecx = (R.m.u32(((0xae23c0) | 0) >>> 0)) | 0; // 526274: mov ecx, dword ptr [0xae23c0]
        R.edx = ((R.eax >>> 0)) | 0; // 52627a: mov edx, eax
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 52627c: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 52627f: add edx, eax
        R.eax = (R.m.u32(((0xae2368) | 0) >>> 0)) | 0; // 526281: mov eax, dword ptr [0xae2368]
        R.eax = (R.sub((R.eax >>> 0), (R.ebp >>> 0), 32)) | 0; // 526286: sub eax, ebp
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 526288: add esp, 4
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 52628b: dec eax
        R.esi = (((R.ecx + R.edx * 4) | 0)) | 0; // 52628c: lea esi, [ecx + edx*4]
        R.edx = ((R.eax >>> 0)) | 0; // 52628f: mov edx, eax
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 526291: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 526294: add edx, eax
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 526296: inc ebp
        R.sub((R.ebp >>> 0), 0xa, 32); // 526297: cmp ebp, 0xa
        R.edi = (((R.ecx + R.edx * 4) | 0)) | 0; // 52629a: lea edi, [ecx + edx*4]
        R.ecx = (0x11) | 0; // 52629d: mov ecx, 0x11
        R.str('rep movsd'); // 5262a2: rep movsd dword ptr es:[edi], dword ptr [esi]
        if (R.cL) { pc = 0x52626a; continue; } // 5262a4: jl 0x52626a
        pc = 0x5262a6; continue;
      case 0x5262a6:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5262a6: mov eax, dword ptr [esp + 0x10]
        R.push((R.eax >>> 0)); // 5262aa: push eax
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 5262ab: call 0x944c94
        R.edx = (R.m.u32(((0xae2350) | 0) >>> 0)) | 0; // 5262b0: mov edx, dword ptr [0xae2350]
        R.ecx = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 5262b6: mov ecx, dword ptr [0xae23a8]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5262bc: add esp, 4
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5262bf: xor eax, eax
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 5262c1: test edx, edx
        if (R.cLE) { pc = 0x5262e2; continue; } // 5262c3: jle 0x5262e2
        pc = 0x5262c5; continue;
      case 0x5262c5:
        R.ecx = (R.add((R.ecx >>> 0), 0x88, 32)) | 0; // 5262c5: add ecx, 0x88
        pc = 0x5262cb; continue;
      case 0x5262cb:
        R.m.w32(((R.ecx) | 0) >>> 0, 0x0); // 5262cb: mov dword ptr [ecx], 0
        R.edx = (R.m.u32(((0xae2350) | 0) >>> 0)) | 0; // 5262d1: mov edx, dword ptr [0xae2350]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 5262d7: inc eax
        R.ecx = (R.add((R.ecx >>> 0), 0x122, 32)) | 0; // 5262d8: add ecx, 0x122
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 5262de: cmp eax, edx
        if (R.cL) { pc = 0x5262cb; continue; } // 5262e0: jl 0x5262cb
        pc = 0x5262e2; continue;
      case 0x5262e2:
        R.eax = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 5262e2: mov eax, dword ptr [0xae2364]
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 5262e7: xor esi, esi
        R.ecx = ((R.eax >>> 0)) | 0; // 5262e9: mov ecx, eax
        R.ecx = (R.sub((R.ecx >>> 0), (R.ebx >>> 0), 32)) | 0; // 5262eb: sub ecx, ebx
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 5262ed: test ecx, ecx
        if (R.cLE) { pc = 0x526325; continue; } // 5262ef: jle 0x526325
        pc = 0x5262f1; continue;
      case 0x5262f1:
        R.edx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 5262f1: mov edx, dword ptr [0xae23bc]
        R.edx = (R.add((R.edx >>> 0), 0x1a, 32)) | 0; // 5262f7: add edx, 0x1a
        pc = 0x5262fa; continue;
      case 0x5262fa:
        R.ecx = (R.m.u32(((R.edx + 0x47) | 0) >>> 0)) | 0; // 5262fa: mov ecx, dword ptr [edx + 0x47]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 5262fd: test ecx, ecx
        if (R.zf) { pc = 0x526319; continue; } // 5262ff: je 0x526319
        pc = 0x526301; continue;
      case 0x526301:
        R.ecx = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 526301: mov ecx, dword ptr [edx]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 526303: test ecx, ecx
        if (R.zf) { pc = 0x526319; continue; } // 526305: je 0x526319
        pc = 0x526307; continue;
      case 0x526307:
        R.eax = (R.m.u32(((R.ecx + 0x88) | 0) >>> 0)) | 0; // 526307: mov eax, dword ptr [ecx + 0x88]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 52630d: inc eax
        R.m.w32(((R.ecx + 0x88) | 0) >>> 0, (R.eax >>> 0)); // 52630e: mov dword ptr [ecx + 0x88], eax
        R.eax = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 526314: mov eax, dword ptr [0xae2364]
        pc = 0x526319; continue;
      case 0x526319:
        R.ecx = ((R.eax >>> 0)) | 0; // 526319: mov ecx, eax
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 52631b: inc esi
        R.ecx = (R.sub((R.ecx >>> 0), (R.ebx >>> 0), 32)) | 0; // 52631c: sub ecx, ebx
        R.edx = (R.add((R.edx >>> 0), 0x6e, 32)) | 0; // 52631e: add edx, 0x6e
        R.sub((R.esi >>> 0), (R.ecx >>> 0), 32); // 526321: cmp esi, ecx
        if (R.cL) { pc = 0x5262fa; continue; } // 526323: jl 0x5262fa
        pc = 0x526325; continue;
      case 0x526325:
        R.ebp = (((R.eax + -0x10) | 0)) | 0; // 526325: lea ebp, [eax - 0x10]
        R.sub((R.ebp >>> 0), (R.eax >>> 0), 32); // 526328: cmp ebp, eax
        if (!R.cL) { pc = 0x526377; continue; } // 52632a: jge 0x526377
        pc = 0x52632c; continue;
      case 0x52632c:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 52632c: mov eax, dword ptr [esp + 0x18]
        R.edx = (((R.ebp + R.ebp * 4) | 0)) | 0; // 526330: lea edx, [ebp + ebp*4]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 526334: lea ecx, [eax + eax*4]
        R.edx = (((R.ebp + R.edx * 2) | 0)) | 0; // 526337: lea edx, [ebp + edx*2]
        R.ebx = (((R.eax + R.ecx * 2) | 0)) | 0; // 52633b: lea ebx, [eax + ecx*2]
        R.edx = (((R.edx + R.edx * 4) | 0)) | 0; // 52633e: lea edx, [edx + edx*4]
        R.edx = (R.shl((R.edx >>> 0), 0x1, 32)) | 0; // 526341: shl edx, 1
        R.ebx = (((R.ebx + R.ebx * 4) | 0)) | 0; // 526343: lea ebx, [ebx + ebx*4]
        R.ebx = (R.shl((R.ebx >>> 0), 0x1, 32)) | 0; // 526346: shl ebx, 1
        pc = 0x526348; continue;
      case 0x526348:
        R.ecx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 526348: mov ecx, dword ptr [0xae23bc]
        R.eax = ((R.edx >>> 0)) | 0; // 52634e: mov eax, edx
        R.eax = (R.sub((R.eax >>> 0), (R.ebx >>> 0), 32)) | 0; // 526350: sub eax, ebx
        R.edi = (((R.edx + R.ecx) | 0)) | 0; // 526352: lea edi, [edx + ecx]
        R.edx = (R.add((R.edx >>> 0), 0x6e, 32)) | 0; // 526355: add edx, 0x6e
        R.esi = (((R.eax + R.ecx) | 0)) | 0; // 526358: lea esi, [eax + ecx]
        R.ecx = (0x1b) | 0; // 52635b: mov ecx, 0x1b
        R.str('rep movsd'); // 526360: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.str('movsw'); // 526362: movsw word ptr es:[edi], word ptr [esi]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 526364: mov eax, dword ptr [0xae23bc]
        R.m.w32(((R.edx + R.eax + -0x6e) | 0) >>> 0, (R.ebp >>> 0)); // 526369: mov dword ptr [edx + eax - 0x6e], ebp
        R.eax = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 52636d: mov eax, dword ptr [0xae2364]
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 526372: inc ebp
        R.sub((R.ebp >>> 0), (R.eax >>> 0), 32); // 526373: cmp ebp, eax
        if (R.cL) { pc = 0x526348; continue; } // 526375: jl 0x526348
        pc = 0x526377; continue;
      case 0x526377:
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 526377: mov ecx, dword ptr [esp + 0x18]
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 52637b: xor edi, edi
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 52637d: test ecx, ecx
        if (R.cLE) { pc = 0x526771; continue; } // 52637f: jle 0x526771
        pc = 0x526385; continue;
      case 0x526385:
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 526385: xor ebx, ebx
        R.ebp = (R.logic((R.ebp >>> 0) | 0xffffffff, 32)) | 0; // 526387: or ebp, 0xffffffff
        pc = 0x52638a; continue;
      case 0x52638a:
        R.eax = (R.sub((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 52638a: sub eax, edi
        R.push(0x7be); // 52638c: push 0x7be
        R.eax = (R.add((R.eax >>> 0), 0xffffffef, 32)) | 0; // 526391: add eax, -0x11
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 526394: lea ecx, [eax + eax*4]
        R.ecx = (((R.eax + R.ecx * 2) | 0)) | 0; // 526397: lea ecx, [eax + ecx*2]
        R.edx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 52639a: lea edx, [ecx + ecx*4]
        R.ecx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 52639d: mov ecx, dword ptr [0xae23bc]
        R.esi = (((R.ecx + R.edx * 2) | 0)) | 0; // 5263a3: lea esi, [ecx + edx*2]
        R.m.w32(((R.esi) | 0) >>> 0, (R.eax >>> 0)); // 5263a6: mov dword ptr [esi], eax
        R.eax = (0xfffffffe) | 0; // 5263a8: mov eax, 0xfffffffe
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 5263ad: mov dword ptr [esi + 4], eax
        R.m.w32(((R.esi + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 5263b0: mov dword ptr [esi + 8], eax
        R.m.w32(((R.esi + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 5263b3: mov dword ptr [esi + 0xc], eax
        R.m.w16(((R.esi + 0x18) | 0) >>> 0, 0x7be); // 5263b6: mov word ptr [esi + 0x18], 0x7be
        R.call(0x946a04, { n: 0, thisEcx: false, calleeClean: false }); // 5263bc: call 0x946a04
        R.edx = R.eax < 0 ? -1 : 0; // 5263c1: cdq 
        R.push((R.ebx >>> 0)); // 5263c2: push ebx
        R.push(0x16d); // 5263c3: push 0x16d
        R.push((R.edx >>> 0)); // 5263c8: push edx
        R.push((R.eax >>> 0)); // 5263c9: push eax
        R.call(0x945e40, { n: 4, thisEcx: false, calleeClean: true }); // 5263ca: call 0x945e40
        R.push((R.ebx >>> 0)); // 5263cf: push ebx
        R.push(0x8000); // 5263d0: push 0x8000
        R.push((R.edx >>> 0)); // 5263d5: push edx
        R.push((R.eax >>> 0)); // 5263d6: push eax
        R.call(0x945e80, { n: 4, thisEcx: false, calleeClean: true }); // 5263d7: call 0x945e80
        R.push((R.eax >>> 0)); // 5263dc: push eax
        R.ecx = (((R.esp + 0x30) | 0)) | 0; // 5263dd: lea ecx, [esp + 0x30]
        R.call(0x549ef0, { n: 2, thisEcx: true, calleeClean: true }); // 5263e1: call 0x549ef0
        R.edx = (((R.esp + 0x50) | 0)) | 0; // 5263e6: lea edx, [esp + 0x50]
        R.push((R.eax >>> 0)); // 5263ea: push eax
        R.push((R.edx >>> 0)); // 5263eb: push edx
        R.ecx = (((R.esi + 0x10) | 0)) | 0; // 5263ec: lea ecx, [esi + 0x10]
        R.m.w32(((R.esp + 0x680) | 0) >>> 0, (R.ebx >>> 0)); // 5263ef: mov dword ptr [esp + 0x680], ebx
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 5263f6: call 0x417c10
        R.m.w32(((R.esp + 0x678) | 0) >>> 0, (R.ebp >>> 0)); // 5263fb: mov dword ptr [esp + 0x678], ebp
        pc = 0x526402; continue;
      case 0x526402:
        R.eax = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 526402: mov eax, dword ptr [0xae2364]
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 526407: mov ecx, dword ptr [esp + 0x18]
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 52640b: sub eax, ecx
        R.eax = (R.sub((R.eax >>> 0), 0x10, 32)) | 0; // 52640d: sub eax, 0x10
        R.push((R.eax >>> 0)); // 526410: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 526411: call 0x90cfc0
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 526416: lea ecx, [eax + eax*4]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 526419: add esp, 4
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 52641c: lea eax, [eax + ecx*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 52641f: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 526422: mov eax, dword ptr [0xae23bc]
        R.eax = (R.m.u32(((R.eax + R.edx * 2 + 0x1a) | 0) >>> 0)) | 0; // 526427: mov eax, dword ptr [eax + edx*2 + 0x1a]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 52642b: cmp eax, ebx
        R.m.w32(((R.esi + 0x1a) | 0) >>> 0, (R.eax >>> 0)); // 52642d: mov dword ptr [esi + 0x1a], eax
        if (R.zf) { pc = 0x526402; continue; } // 526430: je 0x526402
        pc = 0x526432; continue;
      case 0x526432:
        R.edx = (R.m.u32(((R.eax + 0x88) | 0) >>> 0)) | 0; // 526432: mov edx, dword ptr [eax + 0x88]
        R.ecx = (((R.esp + 0x58) | 0)) | 0; // 526438: lea ecx, [esp + 0x58]
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 52643c: inc edx
        R.m.w32(((R.eax + 0x88) | 0) >>> 0, (R.edx >>> 0)); // 52643d: mov dword ptr [eax + 0x88], edx
        R.m.w32(((R.esi + 0x1e) | 0) >>> 0, (R.ebx >>> 0)); // 526443: mov dword ptr [esi + 0x1e], ebx
        R.m.w8(((R.esi + 0x22) | 0) >>> 0, 0x0); // 526446: mov byte ptr [esi + 0x22], 0
        R.m.w8(((R.esi + 0x23) | 0) >>> 0, 0x0); // 52644a: mov byte ptr [esi + 0x23], 0
        R.m.w32(((R.esi + 0x24) | 0) >>> 0, (R.ebx >>> 0)); // 52644e: mov dword ptr [esi + 0x24], ebx
        R.m.w8(((R.esi + 0x28) | 0) >>> 0, 0x0); // 526451: mov byte ptr [esi + 0x28], 0
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 526455: call 0x54a110
        R.ecx = (((R.esp + 0x40) | 0)) | 0; // 52645a: lea ecx, [esp + 0x40]
        R.push((R.eax >>> 0)); // 52645e: push eax
        R.push((R.ecx >>> 0)); // 52645f: push ecx
        R.ecx = (((R.esi + 0x29) | 0)) | 0; // 526460: lea ecx, [esi + 0x29]
        R.m.w32(((R.esp + 0x680) | 0) >>> 0, 0x1); // 526463: mov dword ptr [esp + 0x680], 1
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 52646e: call 0x417c10
        R.ecx = (((R.esp + 0x68) | 0)) | 0; // 526473: lea ecx, [esp + 0x68]
        R.m.w32(((R.esp + 0x678) | 0) >>> 0, (R.ebp >>> 0)); // 526477: mov dword ptr [esp + 0x678], ebp
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 52647e: call 0x54a110
        R.edx = (((R.esp + 0x48) | 0)) | 0; // 526483: lea edx, [esp + 0x48]
        R.push((R.eax >>> 0)); // 526487: push eax
        R.push((R.edx >>> 0)); // 526488: push edx
        R.ecx = (((R.esi + 0x31) | 0)) | 0; // 526489: lea ecx, [esi + 0x31]
        R.m.w32(((R.esp + 0x680) | 0) >>> 0, 0x2); // 52648c: mov dword ptr [esp + 0x680], 2
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 526497: call 0x417c10
        R.ecx = (((R.esp + 0x60) | 0)) | 0; // 52649c: lea ecx, [esp + 0x60]
        R.m.w32(((R.esp + 0x678) | 0) >>> 0, (R.ebp >>> 0)); // 5264a0: mov dword ptr [esp + 0x678], ebp
        R.m.w32(((R.esi + 0x39) | 0) >>> 0, (R.ebx >>> 0)); // 5264a7: mov dword ptr [esi + 0x39], ebx
        R.m.w8(((R.esi + 0x3d) | 0) >>> 0, 0xb); // 5264aa: mov byte ptr [esi + 0x3d], 0xb
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 5264ae: call 0x54a110
        R.push((R.eax >>> 0)); // 5264b3: push eax
        R.eax = (((R.esp + 0x34) | 0)) | 0; // 5264b4: lea eax, [esp + 0x34]
        R.push((R.eax >>> 0)); // 5264b8: push eax
        R.ecx = (((R.esi + 0x3e) | 0)) | 0; // 5264b9: lea ecx, [esi + 0x3e]
        R.m.w32(((R.esp + 0x680) | 0) >>> 0, 0x3); // 5264bc: mov dword ptr [esp + 0x680], 3
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 5264c7: call 0x417c10
        R.ecx = (((R.esp + 0x38) | 0)) | 0; // 5264cc: lea ecx, [esp + 0x38]
        R.m.w32(((R.esp + 0x678) | 0) >>> 0, (R.ebp >>> 0)); // 5264d0: mov dword ptr [esp + 0x678], ebp
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 5264d7: call 0x54a110
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 5264dc: lea ecx, [esp + 0x20]
        R.push((R.eax >>> 0)); // 5264e0: push eax
        R.push((R.ecx >>> 0)); // 5264e1: push ecx
        R.ecx = (((R.esi + 0x46) | 0)) | 0; // 5264e2: lea ecx, [esi + 0x46]
        R.m.w32(((R.esp + 0x680) | 0) >>> 0, 0x4); // 5264e5: mov dword ptr [esp + 0x680], 4
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 5264f0: call 0x417c10
        R.m.w32(((R.esi + 0x4e) | 0) >>> 0, (R.ebx >>> 0)); // 5264f5: mov dword ptr [esi + 0x4e], ebx
        R.m.w32(((R.esi + 0x52) | 0) >>> 0, (R.ebx >>> 0)); // 5264f8: mov dword ptr [esi + 0x52], ebx
        R.m.w8(((R.esi + 0x56) | 0) >>> 0, 0x0); // 5264fb: mov byte ptr [esi + 0x56], 0
        R.m.w8(((R.esi + 0x57) | 0) >>> 0, 0x0); // 5264ff: mov byte ptr [esi + 0x57], 0
        R.m.w8(((R.esi + 0x58) | 0) >>> 0, 0x0); // 526503: mov byte ptr [esi + 0x58], 0
        R.m.w8(((R.esi + 0x59) | 0) >>> 0, 0x0); // 526507: mov byte ptr [esi + 0x59], 0
        R.m.w8(((R.esi + 0x5a) | 0) >>> 0, 0x0); // 52650b: mov byte ptr [esi + 0x5a], 0
        R.m.w8(((R.esi + 0x5b) | 0) >>> 0, 0x0); // 52650f: mov byte ptr [esi + 0x5b], 0
        R.m.w8(((R.esi + 0x5c) | 0) >>> 0, 0x0); // 526513: mov byte ptr [esi + 0x5c], 0
        R.m.w8(((R.esi + 0x5d) | 0) >>> 0, 0x0); // 526517: mov byte ptr [esi + 0x5d], 0
        R.m.w8(((R.esi + 0x5e) | 0) >>> 0, 0x2); // 52651b: mov byte ptr [esi + 0x5e], 2
        R.m.w8(((R.esi + 0x5f) | 0) >>> 0, 0x2); // 52651f: mov byte ptr [esi + 0x5f], 2
        R.m.w8(((R.esi + 0x60) | 0) >>> 0, 0x0); // 526523: mov byte ptr [esi + 0x60], 0
        R.eax = (R.m.u32(((0xae236c) | 0) >>> 0)) | 0; // 526527: mov eax, dword ptr [0xae236c]
        R.eax = (R.sub((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 52652c: sub eax, edi
        R.m.w32(((R.esp + 0x678) | 0) >>> 0, (R.ebp >>> 0)); // 52652e: mov dword ptr [esp + 0x678], ebp
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 526535: dec eax
        R.ecx = (((R.eax * 8) | 0)) | 0; // 526536: lea ecx, [eax*8]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 52653d: sub ecx, eax
        R.eax = (R.m.u32(((0xae23c4) | 0) >>> 0)) | 0; // 52653f: mov eax, dword ptr [0xae23c4]
        R.edx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 526544: lea edx, [ecx + ecx*4]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 526547: lea ecx, [eax + edx*2]
        R.m.w32(((R.esi + 0x61) | 0) >>> 0, (R.ecx >>> 0)); // 52654a: mov dword ptr [esi + 0x61], ecx
        R.eax = (R.m.u32(((0xae2370) | 0) >>> 0)) | 0; // 52654d: mov eax, dword ptr [0xae2370]
        R.eax = (R.sub((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 526552: sub eax, edi
        R.ecx = (R.m.u32(((0xae23c8) | 0) >>> 0)) | 0; // 526554: mov ecx, dword ptr [0xae23c8]
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 52655a: dec eax
        R.m.w32(((R.esi + 0x69) | 0) >>> 0, (R.ebx >>> 0)); // 52655b: mov dword ptr [esi + 0x69], ebx
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 52655e: lea edx, [eax + eax*2]
        R.eax = (((R.eax + R.edx * 4) | 0)) | 0; // 526561: lea eax, [eax + edx*4]
        R.edx = (((R.ecx + R.eax * 4) | 0)) | 0; // 526564: lea edx, [ecx + eax*4]
        R.m.w32(((R.esi + 0x65) | 0) >>> 0, (R.edx >>> 0)); // 526567: mov dword ptr [esi + 0x65], edx
        R.m.w8(((R.esi + 0x6d) | 0) >>> 0, 0x0); // 52656a: mov byte ptr [esi + 0x6d], 0
        R.eax = (R.m.u32(((0xae2370) | 0) >>> 0)) | 0; // 52656e: mov eax, dword ptr [0xae2370]
        R.eax = (R.sub((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 526573: sub eax, edi
        R.ecx = ((R.edx >>> 0)) | 0; // 526575: mov ecx, edx
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 526577: dec eax
        R.push(0xa); // 526578: push 0xa
        R.m.w32(((R.ecx) | 0) >>> 0, (R.eax >>> 0)); // 52657a: mov dword ptr [ecx], eax
        R.edx = (R.m.u32(((R.esi + 0x65) | 0) >>> 0)) | 0; // 52657c: mov edx, dword ptr [esi + 0x65]
        R.m.w32(((R.edx + 0x4) | 0) >>> 0, (R.ebx >>> 0)); // 52657f: mov dword ptr [edx + 4], ebx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 526582: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 526587: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 52658a: test eax, eax
        if (!R.zf) { pc = 0x5265f5; continue; } // 52658c: jne 0x5265f5
        pc = 0x52658e; continue;
      case 0x52658e:
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 52658e: xor ebp, ebp
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, 0x32); // 526590: mov dword ptr [esp + 0x1c], 0x32
        pc = 0x526598; continue;
      case 0x526598:
        R.eax = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 526598: mov eax, dword ptr [0xae235c]
        R.push((R.eax >>> 0)); // 52659d: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 52659e: call 0x90cfc0
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 5265a3: mov edx, dword ptr [0xae23b4]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 5265a9: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 5265ac: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 5265af: add ecx, eax
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 5265b1: add edx, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5265b3: add esp, 4
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 5265b6: lea eax, [edx + ecx*4]
        R.edx = (R.m.u32(((R.esi + 0x1a) | 0) >>> 0)) | 0; // 5265b9: mov edx, dword ptr [esi + 0x1a]
        R.ecx = (R.m.u32(((R.eax + 0x53) | 0) >>> 0)) | 0; // 5265bc: mov ecx, dword ptr [eax + 0x53]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 5265bf: cmp ecx, edx
        if (!R.zf) { pc = 0x5265e1; continue; } // 5265c1: jne 0x5265e1
        pc = 0x5265c3; continue;
      case 0x5265c3:
        R.sub((R.ebp >>> 0), (R.ebx >>> 0), 32); // 5265c3: cmp ebp, ebx
        if (R.zf) { pc = 0x5265df; continue; } // 5265c5: je 0x5265df
        pc = 0x5265c7; continue;
      case 0x5265c7:
        R.edx = (((R.m.u16(((R.eax + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 5265c7: movsx edx, word ptr [eax + 0x80]
        R.edx = (R.add((R.edx >>> 0), R.m.u32(((R.eax + 0x73) | 0) >>> 0), 32)) | 0; // 5265ce: add edx, dword ptr [eax + 0x73]
        R.ecx = (((R.m.u16(((R.ebp + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 5265d1: movsx ecx, word ptr [ebp + 0x80]
        R.ecx = (R.add((R.ecx >>> 0), R.m.u32(((R.ebp + 0x73) | 0) >>> 0), 32)) | 0; // 5265d8: add ecx, dword ptr [ebp + 0x73]
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 5265db: cmp edx, ecx
        if (R.cLE) { pc = 0x5265e1; continue; } // 5265dd: jle 0x5265e1
        pc = 0x5265df; continue;
      case 0x5265df:
        R.ebp = ((R.eax >>> 0)) | 0; // 5265df: mov ebp, eax
        pc = 0x5265e1; continue;
      case 0x5265e1:
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 5265e1: mov eax, dword ptr [esp + 0x1c]
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 5265e5: dec eax
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 5265e6: mov dword ptr [esp + 0x1c], eax
        if (!R.zf) { pc = 0x526598; continue; } // 5265ea: jne 0x526598
        pc = 0x5265ec; continue;
      case 0x5265ec:
        R.edx = (R.m.u32(((R.esi + 0x65) | 0) >>> 0)) | 0; // 5265ec: mov edx, dword ptr [esi + 0x65]
        R.m.w32(((R.edx + 0x4) | 0) >>> 0, (R.ebp >>> 0)); // 5265ef: mov dword ptr [edx + 4], ebp
        R.ebp = (R.logic((R.ebp >>> 0) | 0xffffffff, 32)) | 0; // 5265f2: or ebp, 0xffffffff
        pc = 0x5265f5; continue;
      case 0x5265f5:
        R.eax = (R.m.u32(((R.esi + 0x65) | 0) >>> 0)) | 0; // 5265f5: mov eax, dword ptr [esi + 0x65]
        R.push(0x64); // 5265f8: push 0x64
        R.m.w32(((R.eax + 0x8) | 0) >>> 0, (R.ebx >>> 0)); // 5265fa: mov dword ptr [eax + 8], ebx
        R.ecx = (R.m.u32(((R.esi + 0x65) | 0) >>> 0)) | 0; // 5265fd: mov ecx, dword ptr [esi + 0x65]
        R.m.w32(((R.ecx + 0xc) | 0) >>> 0, (R.ebx >>> 0)); // 526600: mov dword ptr [ecx + 0xc], ebx
        R.edx = (R.m.u32(((R.esi + 0x65) | 0) >>> 0)) | 0; // 526603: mov edx, dword ptr [esi + 0x65]
        R.m.w32(((R.edx + 0x10) | 0) >>> 0, (R.ebx >>> 0)); // 526606: mov dword ptr [edx + 0x10], ebx
        R.eax = (R.m.u32(((R.esi + 0x65) | 0) >>> 0)) | 0; // 526609: mov eax, dword ptr [esi + 0x65]
        R.m.w32(((R.eax + 0x14) | 0) >>> 0, (R.ebx >>> 0)); // 52660c: mov dword ptr [eax + 0x14], ebx
        R.ecx = (R.m.u32(((R.esi + 0x65) | 0) >>> 0)) | 0; // 52660f: mov ecx, dword ptr [esi + 0x65]
        R.m.w32(((R.ecx + 0x18) | 0) >>> 0, (R.ebx >>> 0)); // 526612: mov dword ptr [ecx + 0x18], ebx
        R.edx = (R.m.u32(((R.esi + 0x65) | 0) >>> 0)) | 0; // 526615: mov edx, dword ptr [esi + 0x65]
        R.m.w32(((R.edx + 0x1c) | 0) >>> 0, (R.ebx >>> 0)); // 526618: mov dword ptr [edx + 0x1c], ebx
        R.eax = (R.m.u32(((R.esi + 0x65) | 0) >>> 0)) | 0; // 52661b: mov eax, dword ptr [esi + 0x65]
        R.m.w32(((R.eax + 0x20) | 0) >>> 0, (R.ebx >>> 0)); // 52661e: mov dword ptr [eax + 0x20], ebx
        R.ecx = (R.m.u32(((R.esi + 0x65) | 0) >>> 0)) | 0; // 526621: mov ecx, dword ptr [esi + 0x65]
        R.m.w32(((R.ecx + 0x24) | 0) >>> 0, (R.ebx >>> 0)); // 526624: mov dword ptr [ecx + 0x24], ebx
        R.edx = (R.m.u32(((R.esi + 0x65) | 0) >>> 0)) | 0; // 526627: mov edx, dword ptr [esi + 0x65]
        R.m.w32(((R.edx + 0x28) | 0) >>> 0, (R.ebx >>> 0)); // 52662a: mov dword ptr [edx + 0x28], ebx
        R.eax = (R.m.u32(((R.esi + 0x65) | 0) >>> 0)) | 0; // 52662d: mov eax, dword ptr [esi + 0x65]
        R.m.w32(((R.eax + 0x2c) | 0) >>> 0, (R.ebx >>> 0)); // 526630: mov dword ptr [eax + 0x2c], ebx
        R.ecx = (R.m.u32(((R.esi + 0x65) | 0) >>> 0)) | 0; // 526633: mov ecx, dword ptr [esi + 0x65]
        R.m.w32(((R.ecx + 0x30) | 0) >>> 0, (R.ebx >>> 0)); // 526636: mov dword ptr [ecx + 0x30], ebx
        R.edx = (R.m.u32(((0xae236c) | 0) >>> 0)) | 0; // 526639: mov edx, dword ptr [0xae236c]
        R.esi = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 52663f: mov esi, dword ptr [esi + 0x61]
        R.edx = (R.sub((R.edx >>> 0), (R.edi >>> 0), 32)) | 0; // 526642: sub edx, edi
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 526644: dec edx
        R.m.w32(((R.esi) | 0) >>> 0, (R.edx >>> 0)); // 526645: mov dword ptr [esi], edx
        R.m.w8(((R.esi + 0x4) | 0) >>> 0, 0x0); // 526647: mov byte ptr [esi + 4], 0
        R.m.w16(((R.esi + 0x5) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 52664b: mov word ptr [esi + 5], bx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 52664f: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 526654: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 526657: test eax, eax
        if (!R.zf) { pc = 0x526663; continue; } // 526659: jne 0x526663
        pc = 0x52665b; continue;
      case 0x52665b:
        R.m.w16(((R.esi + 0x7) | 0) >>> 0, 0xfffe); // 52665b: mov word ptr [esi + 7], 0xfffe
        pc = 0x52667b; continue; // 526661: jmp 0x52667b
      case 0x526663:
        R.push(0x32); // 526663: push 0x32
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 526665: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 52666a: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 52666d: test eax, eax
        if (!R.zf) { pc = 0x526677; continue; } // 52666f: jne 0x526677
        pc = 0x526671; continue;
      case 0x526671:
        R.m.w16(((R.esi + 0x7) | 0) >>> 0, ((R.ebp >>> 0) & 0xffff)); // 526671: mov word ptr [esi + 7], bp
        pc = 0x52667b; continue; // 526675: jmp 0x52667b
      case 0x526677:
        R.m.w16(((R.esi + 0x7) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 526677: mov word ptr [esi + 7], bx
        pc = 0x52667b; continue;
      case 0x52667b:
        R.m.w16(((R.esi + 0x9) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 52667b: mov word ptr [esi + 9], bx
        R.m.w16(((R.esi + 0xb) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 52667f: mov word ptr [esi + 0xb], bx
        R.m.w16(((R.esi + 0xd) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 526683: mov word ptr [esi + 0xd], bx
        R.m.w8(((R.esi + 0xf) | 0) >>> 0, 0x0); // 526687: mov byte ptr [esi + 0xf], 0
        R.m.w8(((R.esi + 0x10) | 0) >>> 0, 0x0); // 52668b: mov byte ptr [esi + 0x10], 0
        R.m.w8(((R.esi + 0x11) | 0) >>> 0, 0x0); // 52668f: mov byte ptr [esi + 0x11], 0
        R.m.w8(((R.esi + 0x12) | 0) >>> 0, 0x0); // 526693: mov byte ptr [esi + 0x12], 0
        R.m.w8(((R.esi + 0x13) | 0) >>> 0, 0x0); // 526697: mov byte ptr [esi + 0x13], 0
        R.m.w8(((R.esi + 0x14) | 0) >>> 0, 0x0); // 52669b: mov byte ptr [esi + 0x14], 0
        R.m.w8(((R.esi + 0x15) | 0) >>> 0, 0x0); // 52669f: mov byte ptr [esi + 0x15], 0
        R.m.w8(((R.esi + 0x16) | 0) >>> 0, 0x0); // 5266a3: mov byte ptr [esi + 0x16], 0
        R.m.w8(((R.esi + 0x17) | 0) >>> 0, 0x0); // 5266a7: mov byte ptr [esi + 0x17], 0
        R.m.w8(((R.esi + 0x18) | 0) >>> 0, 0x0); // 5266ab: mov byte ptr [esi + 0x18], 0
        R.m.w8(((R.esi + 0x19) | 0) >>> 0, 0x0); // 5266af: mov byte ptr [esi + 0x19], 0
        R.m.w8(((R.esi + 0x1a) | 0) >>> 0, 0x0); // 5266b3: mov byte ptr [esi + 0x1a], 0
        R.m.w8(((R.esi + 0x1b) | 0) >>> 0, 0x0); // 5266b7: mov byte ptr [esi + 0x1b], 0
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 5266bb: mov eax, dword ptr [esp + 0x18]
        R.m.w8(((R.esi + 0x1c) | 0) >>> 0, 0x0); // 5266bf: mov byte ptr [esi + 0x1c], 0
        R.m.w8(((R.esi + 0x1d) | 0) >>> 0, 0x0); // 5266c3: mov byte ptr [esi + 0x1d], 0
        R.m.w8(((R.esi + 0x1e) | 0) >>> 0, 0x0); // 5266c7: mov byte ptr [esi + 0x1e], 0
        R.m.w8(((R.esi + 0x1f) | 0) >>> 0, 0x0); // 5266cb: mov byte ptr [esi + 0x1f], 0
        R.m.w8(((R.esi + 0x20) | 0) >>> 0, 0x0); // 5266cf: mov byte ptr [esi + 0x20], 0
        R.m.w8(((R.esi + 0x21) | 0) >>> 0, 0x0); // 5266d3: mov byte ptr [esi + 0x21], 0
        R.m.w8(((R.esi + 0x22) | 0) >>> 0, 0x0); // 5266d7: mov byte ptr [esi + 0x22], 0
        R.m.w8(((R.esi + 0x23) | 0) >>> 0, 0x0); // 5266db: mov byte ptr [esi + 0x23], 0
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 5266df: inc edi
        R.m.w8(((R.esi + 0x24) | 0) >>> 0, 0x0); // 5266e0: mov byte ptr [esi + 0x24], 0
        R.m.w8(((R.esi + 0x25) | 0) >>> 0, 0x0); // 5266e4: mov byte ptr [esi + 0x25], 0
        R.m.w8(((R.esi + 0x26) | 0) >>> 0, 0x0); // 5266e8: mov byte ptr [esi + 0x26], 0
        R.m.w8(((R.esi + 0x27) | 0) >>> 0, 0x0); // 5266ec: mov byte ptr [esi + 0x27], 0
        R.m.w8(((R.esi + 0x28) | 0) >>> 0, 0x0); // 5266f0: mov byte ptr [esi + 0x28], 0
        R.m.w8(((R.esi + 0x29) | 0) >>> 0, 0x0); // 5266f4: mov byte ptr [esi + 0x29], 0
        R.m.w8(((R.esi + 0x2a) | 0) >>> 0, 0x0); // 5266f8: mov byte ptr [esi + 0x2a], 0
        R.m.w8(((R.esi + 0x2b) | 0) >>> 0, 0x0); // 5266fc: mov byte ptr [esi + 0x2b], 0
        R.m.w8(((R.esi + 0x2c) | 0) >>> 0, 0x0); // 526700: mov byte ptr [esi + 0x2c], 0
        R.m.w8(((R.esi + 0x2d) | 0) >>> 0, 0x0); // 526704: mov byte ptr [esi + 0x2d], 0
        R.m.w8(((R.esi + 0x2e) | 0) >>> 0, 0x0); // 526708: mov byte ptr [esi + 0x2e], 0
        R.m.w8(((R.esi + 0x2f) | 0) >>> 0, 0x0); // 52670c: mov byte ptr [esi + 0x2f], 0
        R.m.w8(((R.esi + 0x30) | 0) >>> 0, 0x0); // 526710: mov byte ptr [esi + 0x30], 0
        R.m.w8(((R.esi + 0x31) | 0) >>> 0, 0x0); // 526714: mov byte ptr [esi + 0x31], 0
        R.m.w8(((R.esi + 0x32) | 0) >>> 0, 0x0); // 526718: mov byte ptr [esi + 0x32], 0
        R.m.w8(((R.esi + 0x33) | 0) >>> 0, 0x0); // 52671c: mov byte ptr [esi + 0x33], 0
        R.m.w8(((R.esi + 0x34) | 0) >>> 0, 0x0); // 526720: mov byte ptr [esi + 0x34], 0
        R.m.w8(((R.esi + 0x35) | 0) >>> 0, 0x0); // 526724: mov byte ptr [esi + 0x35], 0
        R.m.w8(((R.esi + 0x36) | 0) >>> 0, 0x0); // 526728: mov byte ptr [esi + 0x36], 0
        R.m.w8(((R.esi + 0x37) | 0) >>> 0, 0x0); // 52672c: mov byte ptr [esi + 0x37], 0
        R.m.w8(((R.esi + 0x38) | 0) >>> 0, 0x0); // 526730: mov byte ptr [esi + 0x38], 0
        R.m.w8(((R.esi + 0x39) | 0) >>> 0, 0x0); // 526734: mov byte ptr [esi + 0x39], 0
        R.m.w8(((R.esi + 0x3a) | 0) >>> 0, 0x0); // 526738: mov byte ptr [esi + 0x3a], 0
        R.m.w8(((R.esi + 0x3b) | 0) >>> 0, 0x0); // 52673c: mov byte ptr [esi + 0x3b], 0
        R.m.w8(((R.esi + 0x3c) | 0) >>> 0, 0x0); // 526740: mov byte ptr [esi + 0x3c], 0
        R.m.w8(((R.esi + 0x3d) | 0) >>> 0, 0x0); // 526744: mov byte ptr [esi + 0x3d], 0
        R.m.w8(((R.esi + 0x3e) | 0) >>> 0, 0x0); // 526748: mov byte ptr [esi + 0x3e], 0
        R.m.w8(((R.esi + 0x3f) | 0) >>> 0, 0x0); // 52674c: mov byte ptr [esi + 0x3f], 0
        R.m.w8(((R.esi + 0x40) | 0) >>> 0, 0x0); // 526750: mov byte ptr [esi + 0x40], 0
        R.m.w8(((R.esi + 0x41) | 0) >>> 0, 0x0); // 526754: mov byte ptr [esi + 0x41], 0
        R.m.w8(((R.esi + 0x42) | 0) >>> 0, 0x0); // 526758: mov byte ptr [esi + 0x42], 0
        R.m.w8(((R.esi + 0x43) | 0) >>> 0, 0x0); // 52675c: mov byte ptr [esi + 0x43], 0
        R.m.w8(((R.esi + 0x44) | 0) >>> 0, 0x0); // 526760: mov byte ptr [esi + 0x44], 0
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 526764: cmp edi, eax
        R.eax = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 526766: mov eax, dword ptr [0xae2364]
        if (R.cL) { pc = 0x52638a; continue; } // 52676b: jl 0x52638a
        pc = 0x526771; continue;
      case 0x526771:
        R.push(0x52d); // 526771: push 0x52d
        R.push((R.eax >>> 0)); // 526776: push eax
        R.push(0x9b5a7c); // 526777: push 0x9b5a7c
        R.push(0xde1f64); // 52677c: push 0xde1f64
        R.call(0x944c9f, { n: 4, thisEcx: false, calleeClean: false }); // 526781: call 0x944c9f
        R.eax = (R.m.u32(((0xae236c) | 0) >>> 0)) | 0; // 526786: mov eax, dword ptr [0xae236c]
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 52678b: add esp, 0x10
        R.push((R.eax >>> 0)); // 52678e: push eax
        R.push(0x9b5a60); // 52678f: push 0x9b5a60
        R.push(0xde1f64); // 526794: push 0xde1f64
        R.call(0x944c9f, { n: 3, thisEcx: false, calleeClean: false }); // 526799: call 0x944c9f
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 52679e: add esp, 0xc
        pc = 0x5267a1; continue;
      case 0x5267a1:
        R.ecx = (R.m.u32(((R.esp + 0x670) | 0) >>> 0)) | 0; // 5267a1: mov ecx, dword ptr [esp + 0x670]
        R.edi = (R.pop()) | 0; // 5267a8: pop edi
        R.esi = (R.pop()) | 0; // 5267a9: pop esi
        R.ebp = (R.pop()) | 0; // 5267aa: pop ebp
        R.ebx = (R.pop()) | 0; // 5267ab: pop ebx
        /* fs */ // 5267ac: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x66c, 32)) | 0; // 5267b3: add esp, 0x66c
        return R.ret(0); // 5267b9: ret 
      default: throw new Error(`f_524d70: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
