// 0x84b940 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4c0aa0=16, 4c0c10=1, 5a8f60=0, 5cc7d0=0, 5e8290=9, 66f4e0=0, 775790=1c, 84c510=1tc, 90d130=0, 944c9f=0, 944cff=5t, 944e46=1, 9452ca=1t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_84b940(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x84b940;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x84b940:
        R.esp = (R.sub((R.esp >>> 0), 0x4fc, 32)) | 0; // 84b940: sub esp, 0x4fc
        R.eax = (R.m.u32(((0xdd7118) | 0) >>> 0)) | 0; // 84b946: mov eax, dword ptr [0xdd7118]
        R.push((R.ebx >>> 0)); // 84b94b: push ebx
        R.push((R.ebp >>> 0)); // 84b94c: push ebp
        R.push((R.esi >>> 0)); // 84b94d: push esi
        R.push((R.edi >>> 0)); // 84b94e: push edi
        R.ebp = ((R.ecx >>> 0)) | 0; // 84b94f: mov ebp, ecx
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 84b951: xor edi, edi
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ebp >>> 0)); // 84b953: mov dword ptr [esp + 0x14], ebp
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 84b957: test eax, eax
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edi >>> 0)); // 84b959: mov dword ptr [esp + 0x1c], edi
        if (!R.zf) { pc = 0x84ba4f; continue; } // 84b95d: jne 0x84ba4f
        pc = 0x84b963; continue;
      case 0x84b963:
        R.eax = (((R.esp + 0x22c) | 0)) | 0; // 84b963: lea eax, [esp + 0x22c]
        R.push((R.eax >>> 0)); // 84b96a: push eax
        R.push(0xc8); // 84b96b: push 0xc8
        R.api('kernel32.dll!GetLogicalDriveStringsA'); // 84b970: call dword ptr [0x9670f8]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 84b976: test eax, eax
        if (R.zf) { pc = 0x84ba0f; continue; } // 84b978: je 0x84ba0f
        pc = 0x84b97e; continue;
      case 0x84b97e:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x22c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 84b97e: mov al, byte ptr [esp + 0x22c]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 84b985: xor bl, bl
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 84b987: test al, al
        if (R.zf) { pc = 0x84ba0f; continue; } // 84b989: je 0x84ba0f
        pc = 0x84b98f; continue;
      case 0x84b98f:
        R.esi = (((R.esp + 0x22c) | 0)) | 0; // 84b98f: lea esi, [esp + 0x22c]
        pc = 0x84b996; continue;
      case 0x84b996:
        R.push((R.esi >>> 0)); // 84b996: push esi
        R.api('kernel32.dll!GetDriveTypeA'); // 84b997: call dword ptr [0x967100]
        R.sub((R.eax >>> 0), 0x5, 32); // 84b99d: cmp eax, 5
        if (!R.zf) { pc = 0x84b9f7; continue; } // 84b9a0: jne 0x84b9f7
        pc = 0x84b9a2; continue;
      case 0x84b9a2:
        R.push(0x65); // 84b9a2: push 0x65
        R.push(0x78); // 84b9a4: push 0x78
        R.push(0x65); // 84b9a6: push 0x65
        R.push(0x2e); // 84b9a8: push 0x2e
        R.push(0x32); // 84b9aa: push 0x32
        R.push(0x30); // 84b9ac: push 0x30
        R.push(0x31); // 84b9ae: push 0x31
        R.push(0x30); // 84b9b0: push 0x30
        R.push(0x6d); // 84b9b2: push 0x6d
        R.push(0x63); // 84b9b4: push 0x63
        R.push((R.esi >>> 0)); // 84b9b6: push esi
        R.ecx = (((R.esp + 0x320) | 0)) | 0; // 84b9b7: lea ecx, [esp + 0x320]
        R.push(0x987e00); // 84b9be: push 0x987e00
        R.push((R.ecx >>> 0)); // 84b9c3: push ecx
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 84b9c4: call 0x944c9f
        R.edx = (((R.esp + 0x42c) | 0)) | 0; // 84b9c9: lea edx, [esp + 0x42c]
        R.push(0x0); // 84b9d0: push 0
        R.eax = (((R.esp + 0x32c) | 0)) | 0; // 84b9d2: lea eax, [esp + 0x32c]
        R.push((R.edx >>> 0)); // 84b9d9: push edx
        R.push((R.eax >>> 0)); // 84b9da: push eax
        R.call(0x4c0aa0, { n: 16, thisEcx: false, calleeClean: false }); // 84b9db: call 0x4c0aa0
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 84b9e0: add esp, 0x40
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 84b9e3: test eax, eax
        if (R.zf) { pc = 0x84ba4f; continue; } // 84b9e5: je 0x84ba4f
        pc = 0x84b9e7; continue;
      case 0x84b9e7:
        R.ecx = (((R.esp + 0x3f8) | 0)) | 0; // 84b9e7: lea ecx, [esp + 0x3f8]
        R.push((R.ecx >>> 0)); // 84b9ee: push ecx
        R.call(0x4c0c10, { n: 1, thisEcx: false, calleeClean: false }); // 84b9ef: call 0x4c0c10
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 84b9f4: add esp, 4
        pc = 0x84b9f7; continue;
      case 0x84b9f7:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), 0x4, 8)) & 0xff) << 0)) | 0; // 84b9f7: add bl, 4
        R.edx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 84b9fa: movsx edx, bl
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + R.edx + 0x22c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 84b9fd: mov al, byte ptr [esp + edx + 0x22c]
        R.esi = (((R.esp + R.edx + 0x22c) | 0)) | 0; // 84ba04: lea esi, [esp + edx + 0x22c]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 84ba0b: test al, al
        if (!R.zf) { pc = 0x84b996; continue; } // 84ba0d: jne 0x84b996
        pc = 0x84ba0f; continue;
      case 0x84ba0f:
        R.eax = (((R.esp + 0x12c) | 0)) | 0; // 84ba0f: lea eax, [esp + 0x12c]
        R.push(0x987df4); // 84ba16: push 0x987df4
        R.push((R.eax >>> 0)); // 84ba1b: push eax
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 84ba1c: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 84ba21: add esp, 8
        R.ecx = (((R.esp + 0x2c) | 0)) | 0; // 84ba24: lea ecx, [esp + 0x2c]
        R.push(0x987dc4); // 84ba28: push 0x987dc4
        R.push((R.ecx >>> 0)); // 84ba2d: push ecx
        R.call(0x66f4e0, { n: 0, thisEcx: false, calleeClean: false }); // 84ba2e: call 0x66f4e0
        R.edx = (((R.esp + 0x34) | 0)) | 0; // 84ba33: lea edx, [esp + 0x34]
        R.push(0x1); // 84ba37: push 1
        R.eax = (((R.esp + 0x138) | 0)) | 0; // 84ba39: lea eax, [esp + 0x138]
        R.push((R.edx >>> 0)); // 84ba40: push edx
        R.push((R.eax >>> 0)); // 84ba41: push eax
        R.call(0x5e8290, { n: 5, thisEcx: false, calleeClean: false }); // 84ba42: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 84ba47: add esp, 0x14
        pc = 0x84b963; continue; // 84ba4a: jmp 0x84b963
      case 0x84ba4f:
        R.eax = (R.m.u32(((R.esp + 0x510) | 0) >>> 0)) | 0; // 84ba4f: mov eax, dword ptr [esp + 0x510]
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 84ba56: xor esi, esi
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 84ba58: cmp eax, esi
        if (R.zf) { pc = 0x84ba73; continue; } // 84ba5a: je 0x84ba73
        pc = 0x84ba5c; continue;
      case 0x84ba5c:
        R.push((R.eax >>> 0)); // 84ba5c: push eax
        R.ecx = ((R.ebp >>> 0)) | 0; // 84ba5d: mov ecx, ebp
        R.call(0x84c510, { n: 1, thisEcx: true, calleeClean: true }); // 84ba5f: call 0x84c510
        R.edi = (R.pop()) | 0; // 84ba64: pop edi
        R.eax = ((R.ebp >>> 0)) | 0; // 84ba65: mov eax, ebp
        R.esi = (R.pop()) | 0; // 84ba67: pop esi
        R.ebp = (R.pop()) | 0; // 84ba68: pop ebp
        R.ebx = (R.pop()) | 0; // 84ba69: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x4fc, 32)) | 0; // 84ba6a: add esp, 0x4fc
        return R.ret(1); // 84ba70: ret 4
      case 0x84ba73:
        R.ecx = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 84ba73: mov ecx, dword ptr [0xae235c]
        R.edx = (((R.ecx * 4) | 0)) | 0; // 84ba79: lea edx, [ecx*4]
        R.push((R.edx >>> 0)); // 84ba80: push edx
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 84ba81: call 0x944e46
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 84ba86: add esp, 4
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 84ba89: cmp eax, esi
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 84ba8b: mov dword ptr [esp + 0x20], eax
        if (!R.zf) { pc = 0x84bafb; continue; } // 84ba8f: jne 0x84bafb
        pc = 0x84ba91; continue;
      case 0x84ba91:
        R.eax = (((R.esp + 0x12c) | 0)) | 0; // 84ba91: lea eax, [esp + 0x12c]
        R.ecx = (((R.esp + 0x2c) | 0)) | 0; // 84ba98: lea ecx, [esp + 0x2c]
        R.push((R.eax >>> 0)); // 84ba9c: push eax
        R.push((R.ecx >>> 0)); // 84ba9d: push ecx
        R.push((R.esi >>> 0)); // 84ba9e: push esi
        R.push((R.esi >>> 0)); // 84ba9f: push esi
        R.push(0xa8278c); // 84baa0: push 0xa8278c
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 84baa5: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 84baaa: add esp, 0x14
        R.edx = (((R.esp + 0x12c) | 0)) | 0; // 84baad: lea edx, [esp + 0x12c]
        R.eax = (((R.esp + 0x2c) | 0)) | 0; // 84bab4: lea eax, [esp + 0x2c]
        R.push(0x49); // 84bab8: push 0x49
        R.push((R.edx >>> 0)); // 84baba: push edx
        R.push((R.eax >>> 0)); // 84babb: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 84babc: call 0x90d130
        R.push((R.eax >>> 0)); // 84bac1: push eax
        R.push(0x9870e8); // 84bac2: push 0x9870e8
        R.push(0xae24d0); // 84bac7: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 84bacc: call 0x944c9f
        R.push((R.esi >>> 0)); // 84bad1: push esi
        R.push(0xae24d0); // 84bad2: push 0xae24d0
        R.push(0x9870e0); // 84bad7: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 84badc: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 84bae1: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.esi >>> 0)); // 84bae4: mov dword ptr [0xb67a34], esi
        R.call(0x5cc7d0, { n: 0, thisEcx: false, calleeClean: false }); // 84baea: call 0x5cc7d0
        R.call(0x5a8f60, { n: 0, thisEcx: false, calleeClean: false }); // 84baef: call 0x5a8f60
        R.push(0xffffffff); // 84baf4: push -1
        throw new Error('C++-undtagelse (0x945934)'); // 84baf6: call 0x945934
        pc = 0x84bafb; continue;
      case 0x84bafb:
        R.ecx = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 84bafb: mov ecx, dword ptr [0xae235c]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.esi >>> 0)); // 84bb01: mov dword ptr [esp + 0x10], esi
        R.sub((R.ecx >>> 0), (R.esi >>> 0), 32); // 84bb05: cmp ecx, esi
        if (R.cLE) { pc = 0x84bb8f; continue; } // 84bb07: jle 0x84bb8f
        pc = 0x84bb0d; continue;
      case 0x84bb0d:
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 84bb0d: mov ecx, dword ptr [0xae23b4]
        R.ebp = ((R.eax >>> 0)) | 0; // 84bb13: mov ebp, eax
        R.ebx = (((R.ecx + 0x60) | 0)) | 0; // 84bb15: lea ebx, [ecx + 0x60]
        pc = 0x84bb18; continue;
      case 0x84bb18:
        R.eax = (R.m.u32(((R.ebx + -0x9) | 0) >>> 0)) | 0; // 84bb18: mov eax, dword ptr [ebx - 9]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 84bb1b: test eax, eax
        if (R.zf) { pc = 0x84bb2c; continue; } // 84bb1d: je 0x84bb2c
        pc = 0x84bb1f; continue;
      case 0x84bb1f:
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 84bb1f: mov edx, dword ptr [eax]
        R.eax = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 84bb21: mov eax, dword ptr [0xadadfc]
        R.sub(R.m.u32(((R.eax + R.edx * 4) | 0) >>> 0), 0x0, 32); // 84bb26: cmp dword ptr [eax + edx*4], 0
        if (!R.zf) { pc = 0x84bb68; continue; } // 84bb2a: jne 0x84bb68
        pc = 0x84bb2c; continue;
      case 0x84bb2c:
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 84bb2c: mov eax, dword ptr [ebx]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 84bb2e: test eax, eax
        if (R.zf) { pc = 0x84bb40; continue; } // 84bb30: je 0x84bb40
        pc = 0x84bb32; continue;
      case 0x84bb32:
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 84bb32: mov ecx, dword ptr [eax]
        R.edx = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 84bb34: mov edx, dword ptr [0xadadfc]
        R.sub(R.m.u32(((R.edx + R.ecx * 4) | 0) >>> 0), 0x0, 32); // 84bb3a: cmp dword ptr [edx + ecx*4], 0
        if (!R.zf) { pc = 0x84bb68; continue; } // 84bb3e: jne 0x84bb68
        pc = 0x84bb40; continue;
      case 0x84bb40:
        R.eax = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 84bb40: mov eax, dword ptr [0xae23b4]
        R.ecx = (((R.esi + R.eax) | 0)) | 0; // 84bb45: lea ecx, [esi + eax]
        R.push((R.ecx >>> 0)); // 84bb48: push ecx
        R.ecx = (R.m.u32(((0xb74318) | 0) >>> 0)) | 0; // 84bb49: mov ecx, dword ptr [0xb74318]
        R.call(0x775790, { n: 1, thisEcx: false, calleeClean: true }); // 84bb4f: call 0x775790
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 84bb54: test eax, eax
        if (!R.zf) { pc = 0x84bb68; continue; } // 84bb56: jne 0x84bb68
        pc = 0x84bb58; continue;
      case 0x84bb58:
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 84bb58: mov edx, dword ptr [0xae23b4]
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 84bb5e: inc edi
        R.ebp = (R.add((R.ebp >>> 0), 0x4, 32)) | 0; // 84bb5f: add ebp, 4
        R.eax = (R.m.u32(((R.esi + R.edx) | 0) >>> 0)) | 0; // 84bb62: mov eax, dword ptr [esi + edx]
        R.m.w32(((R.ebp + -0x4) | 0) >>> 0, (R.eax >>> 0)); // 84bb65: mov dword ptr [ebp - 4], eax
        pc = 0x84bb68; continue;
      case 0x84bb68:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 84bb68: mov eax, dword ptr [esp + 0x10]
        R.ecx = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 84bb6c: mov ecx, dword ptr [0xae235c]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 84bb72: inc eax
        R.esi = (R.add((R.esi >>> 0), 0x245, 32)) | 0; // 84bb73: add esi, 0x245
        R.ebx = (R.add((R.ebx >>> 0), 0x245, 32)) | 0; // 84bb79: add ebx, 0x245
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 84bb7f: cmp eax, ecx
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 84bb81: mov dword ptr [esp + 0x10], eax
        if (R.cL) { pc = 0x84bb18; continue; } // 84bb85: jl 0x84bb18
        pc = 0x84bb87; continue;
      case 0x84bb87:
        R.ebp = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 84bb87: mov ebp, dword ptr [esp + 0x14]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edi >>> 0)); // 84bb8b: mov dword ptr [esp + 0x1c], edi
        pc = 0x84bb8f; continue;
      case 0x84bb8f:
        R.eax = ((R.edi >>> 0)) | 0; // 84bb8f: mov eax, edi
        R.ecx = ((R.edi >>> 0)) | 0; // 84bb91: mov ecx, edi
        R.edx = R.eax < 0 ? -1 : 0; // 84bb93: cdq 
        R.edx = (R.logic((R.edx >>> 0) & 0xf, 32)) | 0; // 84bb94: and edx, 0xf
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 84bb97: add eax, edx
        R.eax = (R.sar((R.eax >>> 0), 0x4, 32)) | 0; // 84bb99: sar eax, 4
        R.ecx = (R.logic((R.ecx >>> 0) & 0x8000000f, 32)) | 0; // 84bb9c: and ecx, 0x8000000f
        R.m.w32(((R.ebp) | 0) >>> 0, (R.eax >>> 0)); // 84bba2: mov dword ptr [ebp], eax
        if (!R.sf) { pc = 0x84bbac; continue; } // 84bba5: jns 0x84bbac
        pc = 0x84bba7; continue;
      case 0x84bba7:
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 84bba7: dec ecx
        R.ecx = (R.logic((R.ecx >>> 0) | 0xfffffff0, 32)) | 0; // 84bba8: or ecx, 0xfffffff0
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 84bbab: inc ecx
        pc = 0x84bbac; continue;
      case 0x84bbac:
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.ecx >>> 0)); // 84bbac: mov dword ptr [esp + 0x28], ecx
        if (R.zf) { pc = 0x84bbb6; continue; } // 84bbb0: je 0x84bbb6
        pc = 0x84bbb2; continue;
      case 0x84bbb2:
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 84bbb2: inc eax
        R.m.w32(((R.ebp) | 0) >>> 0, (R.eax >>> 0)); // 84bbb3: mov dword ptr [ebp], eax
        pc = 0x84bbb6; continue;
      case 0x84bbb6:
        R.eax = (((R.edi + -0x1) | 0)) | 0; // 84bbb6: lea eax, [edi - 1]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 84bbb9: test eax, eax
        if (R.cLE) { pc = 0x84bc4a; continue; } // 84bbbb: jle 0x84bc4a
        pc = 0x84bbc1; continue;
      case 0x84bbc1:
        R.esi = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 84bbc1: mov esi, dword ptr [esp + 0x20]
        R.eax = (0x1) | 0; // 84bbc5: mov eax, 1
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.eax >>> 0)); // 84bbca: mov dword ptr [esp + 0x24], eax
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.esi >>> 0)); // 84bbce: mov dword ptr [esp + 0x18], esi
        pc = 0x84bbd2; continue;
      case 0x84bbd2:
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 84bbd2: cmp eax, edi
        if (!R.cL) { pc = 0x84bc34; continue; } // 84bbd4: jge 0x84bc34
        pc = 0x84bbd6; continue;
      case 0x84bbd6:
        R.ecx = ((R.edi >>> 0)) | 0; // 84bbd6: mov ecx, edi
        R.edx = (((R.esi + 0x4) | 0)) | 0; // 84bbd8: lea edx, [esi + 4]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 84bbdb: sub ecx, eax
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 84bbdd: mov dword ptr [esp + 0x10], ecx
        pc = 0x84bbe1; continue;
      case 0x84bbe1:
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 84bbe1: mov ecx, dword ptr [esi]
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 84bbe3: mov eax, dword ptr [edx]
        R.esi = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 84bbe5: mov esi, dword ptr [0xae23b4]
        R.edi = (((R.ecx + R.ecx * 8) | 0)) | 0; // 84bbeb: lea edi, [ecx + ecx*8]
        R.ebp = (((R.eax + R.eax * 8) | 0)) | 0; // 84bbee: lea ebp, [eax + eax*8]
        R.edi = (R.shl((R.edi >>> 0), 0x4, 32)) | 0; // 84bbf1: shl edi, 4
        R.edi = (R.add((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 84bbf4: add edi, ecx
        R.ebx = (((R.esi + R.ecx) | 0)) | 0; // 84bbf6: lea ebx, [esi + ecx]
        R.ebp = (R.shl((R.ebp >>> 0), 0x4, 32)) | 0; // 84bbf9: shl ebp, 4
        R.edi = ((R.edi & 0xffff0000) | (((R.m.u16(((R.ebx + R.edi * 4 + 0x80) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 84bbfc: mov di, word ptr [ebx + edi*4 + 0x80]
        R.ebp = (R.add((R.ebp >>> 0), (R.eax >>> 0), 32)) | 0; // 84bc04: add ebp, eax
        R.esi = (R.add((R.esi >>> 0), (R.eax >>> 0), 32)) | 0; // 84bc06: add esi, eax
        R.sub(((R.edi >>> 0) & 0xffff), R.m.u16(((R.esi + R.ebp * 4 + 0x80) | 0) >>> 0), 16); // 84bc08: cmp di, word ptr [esi + ebp*4 + 0x80]
        R.esi = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 84bc10: mov esi, dword ptr [esp + 0x18]
        if (!R.cL) { pc = 0x84bc1a; continue; } // 84bc14: jge 0x84bc1a
        pc = 0x84bc16; continue;
      case 0x84bc16:
        R.m.w32(((R.esi) | 0) >>> 0, (R.eax >>> 0)); // 84bc16: mov dword ptr [esi], eax
        R.m.w32(((R.edx) | 0) >>> 0, (R.ecx >>> 0)); // 84bc18: mov dword ptr [edx], ecx
        pc = 0x84bc1a; continue;
      case 0x84bc1a:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 84bc1a: mov eax, dword ptr [esp + 0x10]
        R.edx = (R.add((R.edx >>> 0), 0x4, 32)) | 0; // 84bc1e: add edx, 4
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 84bc21: dec eax
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 84bc22: mov dword ptr [esp + 0x10], eax
        if (!R.zf) { pc = 0x84bbe1; continue; } // 84bc26: jne 0x84bbe1
        pc = 0x84bc28; continue;
      case 0x84bc28:
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 84bc28: mov eax, dword ptr [esp + 0x24]
        R.edi = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 84bc2c: mov edi, dword ptr [esp + 0x1c]
        R.ebp = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 84bc30: mov ebp, dword ptr [esp + 0x14]
        pc = 0x84bc34; continue;
      case 0x84bc34:
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 84bc34: inc eax
        R.ecx = (((R.edi + -0x1) | 0)) | 0; // 84bc35: lea ecx, [edi - 1]
        R.esi = (R.add((R.esi >>> 0), 0x4, 32)) | 0; // 84bc38: add esi, 4
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.eax >>> 0)); // 84bc3b: mov dword ptr [esp + 0x24], eax
        R.edx = (((R.eax + -0x1) | 0)) | 0; // 84bc3f: lea edx, [eax - 1]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.esi >>> 0)); // 84bc42: mov dword ptr [esp + 0x18], esi
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 84bc46: cmp edx, ecx
        if (R.cL) { pc = 0x84bbd2; continue; } // 84bc48: jl 0x84bbd2
        pc = 0x84bc4a; continue;
      case 0x84bc4a:
        R.eax = ((R.edi >>> 0)) | 0; // 84bc4a: mov eax, edi
        R.edx = R.eax < 0 ? -1 : 0; // 84bc4c: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 84bc4d: sub eax, edx
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 84bc4f: sar eax, 1
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 84bc51: test eax, eax
        if (R.cLE) { pc = 0x84bcc0; continue; } // 84bc53: jle 0x84bcc0
        pc = 0x84bc55; continue;
      case 0x84bc55:
        R.push((R.edi >>> 0)); // 84bc55: push edi
        R.ebx = ((R.eax >>> 0)) | 0; // 84bc56: mov ebx, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 84bc58: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 84bc5d: add esp, 4
        R.ebp = ((R.eax >>> 0)) | 0; // 84bc60: mov ebp, eax
        pc = 0x84bc79; continue; // 84bc62: jmp 0x84bc79
      case 0x84bc64:
        R.edi = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 84bc64: mov edi, dword ptr [esp + 0x1c]
        R.push((R.edi >>> 0)); // 84bc68: push edi
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 84bc69: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 84bc6e: add esp, 4
        R.ebp = ((R.eax >>> 0)) | 0; // 84bc71: mov ebp, eax
        pc = 0x84bc79; continue; // 84bc73: jmp 0x84bc79
      case 0x84bc75:
        R.edi = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 84bc75: mov edi, dword ptr [esp + 0x1c]
        pc = 0x84bc79; continue;
      case 0x84bc79:
        R.eax = (0x1b4e81b5) | 0; // 84bc79: mov eax, 0x1b4e81b5
        { const p = BigInt(R.eax | 0) * BigInt((((R.edi >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 84bc7e: imul edi
        R.edx = (R.sar((R.edx >>> 0), 0x4, 32)) | 0; // 84bc80: sar edx, 4
        R.eax = ((R.edx >>> 0)) | 0; // 84bc83: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 84bc85: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 84bc88: add edx, eax
        R.edi = ((R.edx >>> 0)) | 0; // 84bc8a: mov edi, edx
        R.push((R.edi >>> 0)); // 84bc8c: push edi
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 84bc8d: call 0x90cfc0
        R.esi = ((R.ebp >>> 0)) | 0; // 84bc92: mov esi, ebp
        R.push((R.edi >>> 0)); // 84bc94: push edi
        R.esi = (R.sub((R.esi >>> 0), (R.eax >>> 0), 32)) | 0; // 84bc95: sub esi, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 84bc97: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 84bc9c: add esp, 8
        R.esi = (R.add((R.esi >>> 0), (R.eax >>> 0), 32)) | 0; // 84bc9f: add esi, eax
        if (R.sf) { pc = 0x84bc75; continue; } // 84bca1: js 0x84bc75
        pc = 0x84bca3; continue;
      case 0x84bca3:
        R.sub((R.esi >>> 0), R.m.u32(((R.esp + 0x1c) | 0) >>> 0), 32); // 84bca3: cmp esi, dword ptr [esp + 0x1c]
        if (!R.cL) { pc = 0x84bc75; continue; } // 84bca7: jge 0x84bc75
        pc = 0x84bca9; continue;
      case 0x84bca9:
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 84bca9: mov ecx, dword ptr [esp + 0x20]
        R.ebx = (R.incdec((R.ebx >>> 0), -1, 32)) | 0; // 84bcad: dec ebx
        R.edx = (R.m.u32(((R.ecx + R.esi * 4) | 0) >>> 0)) | 0; // 84bcae: mov edx, dword ptr [ecx + esi*4]
        R.eax = (R.m.u32(((R.ecx + R.ebp * 4) | 0) >>> 0)) | 0; // 84bcb1: mov eax, dword ptr [ecx + ebp*4]
        R.m.w32(((R.ecx + R.ebp * 4) | 0) >>> 0, (R.edx >>> 0)); // 84bcb4: mov dword ptr [ecx + ebp*4], edx
        R.m.w32(((R.ecx + R.esi * 4) | 0) >>> 0, (R.eax >>> 0)); // 84bcb7: mov dword ptr [ecx + esi*4], eax
        if (!R.zf) { pc = 0x84bc64; continue; } // 84bcba: jne 0x84bc64
        pc = 0x84bcbc; continue;
      case 0x84bcbc:
        R.ebp = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 84bcbc: mov ebp, dword ptr [esp + 0x14]
        pc = 0x84bcc0; continue;
      case 0x84bcc0:
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 84bcc0: mov eax, dword ptr [ebp]
        R.ecx = ((R.eax >>> 0)) | 0; // 84bcc3: mov ecx, eax
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 84bcc5: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 84bcc8: add ecx, eax
        R.ecx = (R.shl((R.ecx >>> 0), 0x2, 32)) | 0; // 84bcca: shl ecx, 2
        R.push((R.ecx >>> 0)); // 84bccd: push ecx
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 84bcce: call 0x944e46
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 84bcd3: mov edx, dword ptr [esp + 0x18]
        R.m.w32(((R.ebp + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 84bcd7: mov dword ptr [ebp + 4], eax
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 84bcda: xor esi, esi
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 84bcdc: add esp, 4
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 84bcdf: mov eax, dword ptr [edx]
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 84bce1: xor ebp, ebp
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 84bce3: cmp eax, esi
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.esi >>> 0)); // 84bce5: mov dword ptr [esp + 0x10], esi
        if (R.cLE) { pc = 0x84bde9; continue; } // 84bce9: jle 0x84bde9
        pc = 0x84bcef; continue;
      case 0x84bcef:
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 84bcef: xor ebx, ebx
        pc = 0x84bcf1; continue;
      case 0x84bcf1:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 84bcf1: mov eax, dword ptr [esp + 0x14]
        R.edx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 84bcf5: mov edx, dword ptr [esp + 0x20]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, 0x0); // 84bcf9: mov dword ptr [esp + 0x18], 0
        R.ecx = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 84bd01: mov ecx, dword ptr [eax + 4]
        R.edi = (((R.edx + R.ebp * 4) | 0)) | 0; // 84bd04: lea edi, [edx + ebp*4]
        R.m.w32(((R.esi + R.ecx) | 0) >>> 0, 0x0); // 84bd07: mov dword ptr [esi + ecx], 0
        pc = 0x84bd0e; continue;
      case 0x84bd0e:
        R.sub((R.ebp >>> 0), R.m.u32(((R.esp + 0x1c) | 0) >>> 0), 32); // 84bd0e: cmp ebp, dword ptr [esp + 0x1c]
        if (!R.zf) { pc = 0x84bd77; continue; } // 84bd12: jne 0x84bd77
        pc = 0x84bd14; continue;
      case 0x84bd14:
        R.eax = (((R.esp + 0x12c) | 0)) | 0; // 84bd14: lea eax, [esp + 0x12c]
        R.ecx = (((R.esp + 0x2c) | 0)) | 0; // 84bd1b: lea ecx, [esp + 0x2c]
        R.push((R.eax >>> 0)); // 84bd1f: push eax
        R.push((R.ecx >>> 0)); // 84bd20: push ecx
        R.push(0x0); // 84bd21: push 0
        R.push(0x0); // 84bd23: push 0
        R.push(0xa8278c); // 84bd25: push 0xa8278c
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 84bd2a: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 84bd2f: add esp, 0x14
        R.edx = (((R.esp + 0x12c) | 0)) | 0; // 84bd32: lea edx, [esp + 0x12c]
        R.eax = (((R.esp + 0x2c) | 0)) | 0; // 84bd39: lea eax, [esp + 0x2c]
        R.push(0x95); // 84bd3d: push 0x95
        R.push((R.edx >>> 0)); // 84bd42: push edx
        R.push((R.eax >>> 0)); // 84bd43: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 84bd44: call 0x90d130
        R.push((R.eax >>> 0)); // 84bd49: push eax
        R.push(0x9870e8); // 84bd4a: push 0x9870e8
        R.push(0xae24d0); // 84bd4f: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 84bd54: call 0x944c9f
        R.push(0x0); // 84bd59: push 0
        R.push(0xae24d0); // 84bd5b: push 0xae24d0
        R.push(0x9870e0); // 84bd60: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 84bd65: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 84bd6a: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 84bd6d: mov dword ptr [0xb67a34], 0
        pc = 0x84bd77; continue;
      case 0x84bd77:
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 84bd77: mov ecx, dword ptr [esp + 0x14]
        R.edi = (R.add((R.edi >>> 0), 0x4, 32)) | 0; // 84bd7b: add edi, 4
        R.eax = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 84bd7e: mov eax, dword ptr [ecx + 4]
        R.ecx = (R.m.u32(((R.edi + -0x4) | 0) >>> 0)) | 0; // 84bd81: mov ecx, dword ptr [edi - 4]
        R.edx = (R.m.u32(((R.esi + R.eax) | 0) >>> 0)) | 0; // 84bd84: mov edx, dword ptr [esi + eax]
        R.edx = (R.add((R.edx >>> 0), (R.ebx >>> 0), 32)) | 0; // 84bd87: add edx, ebx
        R.m.w32(((R.eax + R.edx * 4 + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 84bd89: mov dword ptr [eax + edx*4 + 4], ecx
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 84bd8d: mov edx, dword ptr [esp + 0x14]
        R.eax = (R.m.u32(((R.edx + 0x4) | 0) >>> 0)) | 0; // 84bd91: mov eax, dword ptr [edx + 4]
        R.eax = (R.add((R.eax >>> 0), (R.esi >>> 0), 32)) | 0; // 84bd94: add eax, esi
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 84bd96: mov ecx, dword ptr [eax]
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 84bd98: inc ecx
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 84bd99: inc ebp
        R.m.w32(((R.eax) | 0) >>> 0, (R.ecx >>> 0)); // 84bd9a: mov dword ptr [eax], ecx
        R.eax = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 84bd9c: mov eax, dword ptr [esp + 0x28]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 84bda0: test eax, eax
        if (R.zf) { pc = 0x84bdba; continue; } // 84bda2: je 0x84bdba
        pc = 0x84bda4; continue;
      case 0x84bda4:
        R.ecx = (0x10) | 0; // 84bda4: mov ecx, 0x10
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 84bda9: sub ecx, eax
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 84bdab: mov eax, dword ptr [esp + 0x10]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 84bdaf: cmp eax, ecx
        if (!R.cL) { pc = 0x84bdba; continue; } // 84bdb1: jge 0x84bdba
        pc = 0x84bdb3; continue;
      case 0x84bdb3:
        R.sub(R.m.u32(((R.esp + 0x18) | 0) >>> 0), 0xe, 32); // 84bdb3: cmp dword ptr [esp + 0x18], 0xe
        if (R.zf) { pc = 0x84bdcc; continue; } // 84bdb8: je 0x84bdcc
        pc = 0x84bdba; continue;
      case 0x84bdba:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 84bdba: mov eax, dword ptr [esp + 0x18]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 84bdbe: inc eax
        R.sub((R.eax >>> 0), 0x10, 32); // 84bdbf: cmp eax, 0x10
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 84bdc2: mov dword ptr [esp + 0x18], eax
        if (R.cL) { pc = 0x84bd0e; continue; } // 84bdc6: jl 0x84bd0e
        pc = 0x84bdcc; continue;
      case 0x84bdcc:
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 84bdcc: mov edx, dword ptr [esp + 0x14]
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 84bdd0: mov eax, dword ptr [esp + 0x10]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 84bdd4: inc eax
        R.ebx = (R.add((R.ebx >>> 0), 0x11, 32)) | 0; // 84bdd5: add ebx, 0x11
        R.ecx = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 84bdd8: mov ecx, dword ptr [edx]
        R.esi = (R.add((R.esi >>> 0), 0x44, 32)) | 0; // 84bdda: add esi, 0x44
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 84bddd: cmp eax, ecx
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 84bddf: mov dword ptr [esp + 0x10], eax
        if (R.cL) { pc = 0x84bcf1; continue; } // 84bde3: jl 0x84bcf1
        pc = 0x84bde9; continue;
      case 0x84bde9:
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 84bde9: mov eax, dword ptr [esp + 0x20]
        R.push((R.eax >>> 0)); // 84bded: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 84bdee: call 0x9452ca
        R.ebp = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 84bdf3: mov ebp, dword ptr [esp + 0x18]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 84bdf7: add esp, 4
        R.eax = ((R.ebp >>> 0)) | 0; // 84bdfa: mov eax, ebp
        R.edi = (R.pop()) | 0; // 84bdfc: pop edi
        R.esi = (R.pop()) | 0; // 84bdfd: pop esi
        R.ebp = (R.pop()) | 0; // 84bdfe: pop ebp
        R.ebx = (R.pop()) | 0; // 84bdff: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x4fc, 32)) | 0; // 84be00: add esp, 0x4fc
        return R.ret(1); // 84be06: ret 4
      default: throw new Error(`f_84b940: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
