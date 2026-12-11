// 0x442e80 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 48d200=1tc, 4b0700=1, 58e340=3tc, 5c6710=1tc, 5e8290=9, 6827d0=1tc, 90d130=0, 944c9f=0, 944cff=5t, 9452ca=1t, 945501=2
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_442e80(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x442e80;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x442e80:
        R.esp = (R.sub((R.esp >>> 0), 0x23c, 32)) | 0; // 442e80: sub esp, 0x23c
        R.push((R.ebx >>> 0)); // 442e86: push ebx
        R.push((R.ebp >>> 0)); // 442e87: push ebp
        R.push((R.esi >>> 0)); // 442e88: push esi
        R.push((R.edi >>> 0)); // 442e89: push edi
        R.edi = (R.m.u32(((R.esp + 0x250) | 0) >>> 0)) | 0; // 442e8a: mov edi, dword ptr [esp + 0x250]
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 442e91: xor ebp, ebp
        R.sub((R.edi >>> 0), (R.ebp >>> 0), 32); // 442e93: cmp edi, ebp
        R.ebx = ((R.ecx >>> 0)) | 0; // 442e95: mov ebx, ecx
        if (!R.zf) { pc = 0x442ec9; continue; } // 442e97: jne 0x442ec9
        pc = 0x442e99; continue;
      case 0x442e99:
        R.eax = (((R.esp + 0x4c) | 0)) | 0; // 442e99: lea eax, [esp + 0x4c]
        R.ecx = (((R.esp + 0x14c) | 0)) | 0; // 442e9d: lea ecx, [esp + 0x14c]
        R.push((R.eax >>> 0)); // 442ea4: push eax
        R.push((R.ecx >>> 0)); // 442ea5: push ecx
        R.push((R.ebp >>> 0)); // 442ea6: push ebp
        R.push((R.ebp >>> 0)); // 442ea7: push ebp
        R.push(0x98b644); // 442ea8: push 0x98b644
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 442ead: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 442eb2: add esp, 0x14
        R.edx = (((R.esp + 0x4c) | 0)) | 0; // 442eb5: lea edx, [esp + 0x4c]
        R.eax = (((R.esp + 0x14c) | 0)) | 0; // 442eb9: lea eax, [esp + 0x14c]
        R.push(0xab); // 442ec0: push 0xab
        R.push((R.edx >>> 0)); // 442ec5: push edx
        R.push((R.eax >>> 0)); // 442ec6: push eax
        pc = 0x442efd; continue; // 442ec7: jmp 0x442efd
      case 0x442ec9:
        R.sub(R.m.u8(((R.edi + 0x44) | 0) >>> 0), 0xff, 8); // 442ec9: cmp byte ptr [edi + 0x44], 0xff
        if (R.zf) { pc = 0x442f3a; continue; } // 442ecd: je 0x442f3a
        pc = 0x442ecf; continue;
      case 0x442ecf:
        R.ecx = (((R.esp + 0x14c) | 0)) | 0; // 442ecf: lea ecx, [esp + 0x14c]
        R.edx = (((R.esp + 0x4c) | 0)) | 0; // 442ed6: lea edx, [esp + 0x4c]
        R.push((R.ecx >>> 0)); // 442eda: push ecx
        R.push((R.edx >>> 0)); // 442edb: push edx
        R.push((R.ebp >>> 0)); // 442edc: push ebp
        R.push((R.ebp >>> 0)); // 442edd: push ebp
        R.push(0x98b644); // 442ede: push 0x98b644
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 442ee3: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 442ee8: add esp, 0x14
        R.eax = (((R.esp + 0x14c) | 0)) | 0; // 442eeb: lea eax, [esp + 0x14c]
        R.ecx = (((R.esp + 0x4c) | 0)) | 0; // 442ef2: lea ecx, [esp + 0x4c]
        R.push(0xb3); // 442ef6: push 0xb3
        R.push((R.eax >>> 0)); // 442efb: push eax
        R.push((R.ecx >>> 0)); // 442efc: push ecx
        pc = 0x442efd; continue;
      case 0x442efd:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 442efd: call 0x90d130
        R.push((R.eax >>> 0)); // 442f02: push eax
        R.push(0x9870e8); // 442f03: push 0x9870e8
        R.push(0xae24d0); // 442f08: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 442f0d: call 0x944c9f
        R.push((R.ebp >>> 0)); // 442f12: push ebp
        R.push(0xae24d0); // 442f13: push 0xae24d0
        R.push(0x9870e0); // 442f18: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 442f1d: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 442f22: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebp >>> 0)); // 442f25: mov dword ptr [0xb67a34], ebp
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 442f2b: xor eax, eax
        R.edi = (R.pop()) | 0; // 442f2d: pop edi
        R.esi = (R.pop()) | 0; // 442f2e: pop esi
        R.ebp = (R.pop()) | 0; // 442f2f: pop ebp
        R.ebx = (R.pop()) | 0; // 442f30: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x23c, 32)) | 0; // 442f31: add esp, 0x23c
        return R.ret(1); // 442f37: ret 4
      case 0x442f3a:
        R.edx = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 442f3a: mov edx, dword ptr [edi + 4]
        R.ecx = (R.m.u32(((0xae2c74) | 0) >>> 0)) | 0; // 442f3d: mov ecx, dword ptr [0xae2c74]
        R.push((R.edx >>> 0)); // 442f43: push edx
        R.call(0x5c6710, { n: 1, thisEcx: true, calleeClean: true }); // 442f44: call 0x5c6710
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 442f49: test eax, eax
        if (R.zf) { pc = 0x442f5c; continue; } // 442f4b: je 0x442f5c
        pc = 0x442f4d; continue;
      case 0x442f4d:
        R.edi = (R.pop()) | 0; // 442f4d: pop edi
        R.esi = (R.pop()) | 0; // 442f4e: pop esi
        R.ebp = (R.pop()) | 0; // 442f4f: pop ebp
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 442f50: xor eax, eax
        R.ebx = (R.pop()) | 0; // 442f52: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x23c, 32)) | 0; // 442f53: add esp, 0x23c
        return R.ret(1); // 442f59: ret 4
      case 0x442f5c:
        R.eax = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 442f5c: mov eax, dword ptr [edi + 4]
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 442f5f: mov ecx, dword ptr [eax]
        R.push((R.ecx >>> 0)); // 442f61: push ecx
        R.call(0x4b0700, { n: 1, thisEcx: false, calleeClean: false }); // 442f62: call 0x4b0700
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 442f67: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 442f6a: test eax, eax
        if (R.zf) { pc = 0x443078; continue; } // 442f6c: je 0x443078
        pc = 0x442f72; continue;
      case 0x442f72:
        R.esi = ((R.edi >>> 0)) | 0; // 442f72: mov esi, edi
        pc = 0x442f74; continue;
      case 0x442f74:
        R.sub(R.m.u16(((R.esi + 0xa9) | 0) >>> 0), 0x7, 16); // 442f74: cmp word ptr [esi + 0xa9], 7
        R.eax = (R.m.u32(((0x9cf858) | 0) >>> 0)) | 0; // 442f7c: mov eax, dword ptr [0x9cf858]
        if (R.cLE) { pc = 0x442f8a; continue; } // 442f81: jle 0x442f8a
        pc = 0x442f83; continue;
      case 0x442f83:
        R.edx = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 442f83: mov edx, dword ptr [edi + 4]
        R.sub(R.m.u32(((R.edx) | 0) >>> 0), (R.eax >>> 0), 32); // 442f86: cmp dword ptr [edx], eax
        if (!R.zf) { pc = 0x442f9f; continue; } // 442f88: jne 0x442f9f
        pc = 0x442f8a; continue;
      case 0x442f8a:
        R.ecx = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 442f8a: mov ecx, dword ptr [edi + 4]
        R.sub(R.m.u32(((R.ecx) | 0) >>> 0), (R.eax >>> 0), 32); // 442f8d: cmp dword ptr [ecx], eax
        if (!R.zf) { pc = 0x44304a; continue; } // 442f8f: jne 0x44304a
        pc = 0x442f95; continue;
      case 0x442f95:
        R.sub(R.m.u8(((R.esi + 0x44) | 0) >>> 0), 0x1, 8); // 442f95: cmp byte ptr [esi + 0x44], 1
        if (!R.zf) { pc = 0x44304a; continue; } // 442f99: jne 0x44304a
        pc = 0x442f9f; continue;
      case 0x442f9f:
        R.push((R.ebp >>> 0)); // 442f9f: push ebp
        R.ecx = ((R.esi >>> 0)) | 0; // 442fa0: mov ecx, esi
        R.call(0x6827d0, { n: 1, thisEcx: true, calleeClean: true }); // 442fa2: call 0x6827d0
        R.edx = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 442fa7: mov edx, dword ptr [edi + 4]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 442faa: mov cx, word ptr [edi + 0x40]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ebp >>> 0)); // 442fae: mov dword ptr [esp + 0x18], ebp
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 442fb2: mov eax, dword ptr [edx]
        R.m.w16(((R.esp + 0x38) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 442fb4: mov word ptr [esp + 0x38], cx
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.eax >>> 0)); // 442fb9: mov dword ptr [esp + 0x34], eax
        R.sub(R.m.u16(((R.esi + 0x3e) | 0) >>> 0), ((R.ebp >>> 0) & 0xffff), 16); // 442fbd: cmp word ptr [esi + 0x3e], bp
        if (R.cLE) { pc = 0x44304a; continue; } // 442fc1: jle 0x44304a
        pc = 0x442fc7; continue;
      case 0x442fc7:
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 442fc7: xor edi, edi
        pc = 0x442fc9; continue;
      case 0x442fc9:
        R.edx = (R.m.u32(((R.esi + 0xb1) | 0) >>> 0)) | 0; // 442fc9: mov edx, dword ptr [esi + 0xb1]
        R.ecx = (R.m.u32(((R.ebx + 0x8) | 0) >>> 0)) | 0; // 442fcf: mov ecx, dword ptr [ebx + 8]
        R.eax = (R.m.u32(((R.edi + R.edx) | 0) >>> 0)) | 0; // 442fd2: mov eax, dword ptr [edi + edx]
        R.ebp = (((R.edi + R.edx) | 0)) | 0; // 442fd5: lea ebp, [edi + edx]
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 442fd8: mov eax, dword ptr [eax]
        R.eax = (R.shl((R.eax >>> 0), 0x4, 32)) | 0; // 442fda: shl eax, 4
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 442fdd: add eax, ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 442fdf: mov cl, byte ptr [ebp + 4]
        R.m.w8(((R.esp + 0x3a) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 442fe2: mov byte ptr [esp + 0x3a], cl
        R.edx = (R.m.u32(((R.esi + 0xb1) | 0) >>> 0)) | 0; // 442fe6: mov edx, dword ptr [esi + 0xb1]
        R.ecx = (((R.edi + R.edx + 0xd) | 0)) | 0; // 442fec: lea ecx, [edi + edx + 0xd]
        R.edx = (R.m.u32(((R.edi + R.edx + 0xd) | 0) >>> 0)) | 0; // 442ff0: mov edx, dword ptr [edi + edx + 0xd]
        R.m.w32(((R.esp + 0x3b) | 0) >>> 0, (R.edx >>> 0)); // 442ff4: mov dword ptr [esp + 0x3b], edx
        R.edx = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 442ff8: mov edx, dword ptr [ecx + 4]
        R.m.w32(((R.esp + 0x3f) | 0) >>> 0, (R.edx >>> 0)); // 442ffb: mov dword ptr [esp + 0x3f], edx
        R.edx = (R.m.u32(((R.ecx + 0x8) | 0) >>> 0)) | 0; // 442fff: mov edx, dword ptr [ecx + 8]
        R.m.w32(((R.esp + 0x43) | 0) >>> 0, (R.edx >>> 0)); // 443002: mov dword ptr [esp + 0x43], edx
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.ecx + 0xc) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 443006: mov cx, word ptr [ecx + 0xc]
        R.m.w16(((R.esp + 0x47) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 44300a: mov word ptr [esp + 0x47], cx
        R.edx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 44300f: mov edx, dword ptr [esi + 4]
        R.ecx = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 443012: mov ecx, dword ptr [edx]
        R.edx = (R.m.u32(((0x9cf858) | 0) >>> 0)) | 0; // 443014: mov edx, dword ptr [0x9cf858]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 44301a: cmp ecx, edx
        if (!R.zf) { pc = 0x443023; continue; } // 44301c: jne 0x443023
        pc = 0x44301e; continue;
      case 0x44301e:
        R.m.w8(((R.esp + 0x3f) | 0) >>> 0, R.add(R.m.u8(((R.esp + 0x3f) | 0) >>> 0), 0xe, 8)); // 44301e: add byte ptr [esp + 0x3f], 0xe
        pc = 0x443023; continue;
      case 0x443023:
        R.edx = (((R.esp + 0x34) | 0)) | 0; // 443023: lea edx, [esp + 0x34]
        R.ecx = (((R.eax + 0x4) | 0)) | 0; // 443027: lea ecx, [eax + 4]
        R.push((R.edx >>> 0)); // 44302a: push edx
        R.push((R.ecx >>> 0)); // 44302b: push ecx
        R.ecx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 44302c: mov ecx, dword ptr [ebx]
        R.push((R.eax >>> 0)); // 44302e: push eax
        R.call(0x58e340, { n: 3, thisEcx: true, calleeClean: true }); // 44302f: call 0x58e340
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 443034: mov eax, dword ptr [esp + 0x18]
        R.edi = (R.add((R.edi >>> 0), 0x3b, 32)) | 0; // 443038: add edi, 0x3b
        R.edx = (((R.m.u16(((R.esi + 0x3e) | 0) >>> 0)) << 16 >> 16)) | 0; // 44303b: movsx edx, word ptr [esi + 0x3e]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 44303f: inc eax
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 443040: cmp eax, edx
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 443042: mov dword ptr [esp + 0x18], eax
        if (R.cL) { pc = 0x442fc9; continue; } // 443046: jl 0x442fc9
        pc = 0x443048; continue;
      case 0x443048:
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 443048: xor ebp, ebp
        pc = 0x44304a; continue;
      case 0x44304a:
        R.edi = (R.m.u32(((R.esp + 0x250) | 0) >>> 0)) | 0; // 44304a: mov edi, dword ptr [esp + 0x250]
        R.eax = (((R.m.u8(((R.esi + 0x44) | 0) >>> 0)) << 24 >> 24)) | 0; // 443051: movsx eax, byte ptr [esi + 0x44]
        R.sub((R.eax >>> 0), R.m.u32(((R.edi + 0x30) | 0) >>> 0), 32); // 443055: cmp eax, dword ptr [edi + 0x30]
        if (!R.cL) { pc = 0x443360; continue; } // 443058: jge 0x443360
        pc = 0x44305e; continue;
      case 0x44305e:
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 44305e: inc eax
        R.ecx = ((R.edi >>> 0)) | 0; // 44305f: mov ecx, edi
        R.push((R.eax >>> 0)); // 443061: push eax
        R.call(0x48d200, { n: 1, thisEcx: true, calleeClean: true }); // 443062: call 0x48d200
        R.sub(R.m.u8(((R.eax + 0x43) | 0) >>> 0), 0x2, 8); // 443067: cmp byte ptr [eax + 0x43], 2
        if (!R.zf) { pc = 0x443360; continue; } // 44306b: jne 0x443360
        pc = 0x443071; continue;
      case 0x443071:
        R.esi = ((R.eax >>> 0)) | 0; // 443071: mov esi, eax
        pc = 0x442f74; continue; // 443073: jmp 0x442f74
      case 0x443078:
        R.sub(R.m.u32(((R.edi + 0x45) | 0) >>> 0), (R.ebp >>> 0), 32); // 443078: cmp dword ptr [edi + 0x45], ebp
        if (!R.zf) { pc = 0x44308c; continue; } // 44307b: jne 0x44308c
        pc = 0x44307d; continue;
      case 0x44307d:
        R.edi = (R.pop()) | 0; // 44307d: pop edi
        R.esi = (R.pop()) | 0; // 44307e: pop esi
        R.ebp = (R.pop()) | 0; // 44307f: pop ebp
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 443080: xor eax, eax
        R.ebx = (R.pop()) | 0; // 443082: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x23c, 32)) | 0; // 443083: add esp, 0x23c
        return R.ret(1); // 443089: ret 4
      case 0x44308c:
        R.eax = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 44308c: mov eax, dword ptr [0xae235c]
        R.push(0x4); // 443091: push 4
        R.push((R.eax >>> 0)); // 443093: push eax
        R.call(0x945501, { n: 2, thisEcx: false, calleeClean: false }); // 443094: call 0x945501
        R.ebp = ((R.eax >>> 0)) | 0; // 443099: mov ebp, eax
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 44309b: add esp, 8
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 44309e: test ebp, ebp
        if (!R.zf) { pc = 0x44310d; continue; } // 4430a0: jne 0x44310d
        pc = 0x4430a2; continue;
      case 0x4430a2:
        R.ecx = (((R.esp + 0x14c) | 0)) | 0; // 4430a2: lea ecx, [esp + 0x14c]
        R.edx = (((R.esp + 0x4c) | 0)) | 0; // 4430a9: lea edx, [esp + 0x4c]
        R.push((R.ecx >>> 0)); // 4430ad: push ecx
        R.push((R.edx >>> 0)); // 4430ae: push edx
        R.push((R.eax >>> 0)); // 4430af: push eax
        R.push((R.eax >>> 0)); // 4430b0: push eax
        R.push(0x98b644); // 4430b1: push 0x98b644
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 4430b6: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 4430bb: add esp, 0x14
        R.eax = (((R.esp + 0x14c) | 0)) | 0; // 4430be: lea eax, [esp + 0x14c]
        R.ecx = (((R.esp + 0x4c) | 0)) | 0; // 4430c5: lea ecx, [esp + 0x4c]
        R.push(0xfd); // 4430c9: push 0xfd
        R.push((R.eax >>> 0)); // 4430ce: push eax
        R.push((R.ecx >>> 0)); // 4430cf: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 4430d0: call 0x90d130
        R.push((R.eax >>> 0)); // 4430d5: push eax
        R.push(0x9870e8); // 4430d6: push 0x9870e8
        R.push(0xae24d0); // 4430db: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 4430e0: call 0x944c9f
        R.push((R.ebp >>> 0)); // 4430e5: push ebp
        R.push(0xae24d0); // 4430e6: push 0xae24d0
        R.push(0x9870e0); // 4430eb: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 4430f0: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 4430f5: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebp >>> 0)); // 4430f8: mov dword ptr [0xb67a34], ebp
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4430fe: xor eax, eax
        R.edi = (R.pop()) | 0; // 443100: pop edi
        R.esi = (R.pop()) | 0; // 443101: pop esi
        R.ebp = (R.pop()) | 0; // 443102: pop ebp
        R.ebx = (R.pop()) | 0; // 443103: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x23c, 32)) | 0; // 443104: add esp, 0x23c
        return R.ret(1); // 44310a: ret 4
      case 0x44310d:
        R.edx = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 44310d: mov edx, dword ptr [edi + 4]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 443110: mov cx, word ptr [edi + 0x40]
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 443114: mov eax, dword ptr [edx]
        R.m.w16(((R.esp + 0x20) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 443116: mov word ptr [esp + 0x20], cx
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 44311b: mov dword ptr [esp + 0x1c], eax
        R.eax = (R.m.u32(((R.edi + 0x30) | 0) >>> 0)) | 0; // 44311f: mov eax, dword ptr [edi + 0x30]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 443122: cmp eax, -1
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 443125: mov dword ptr [esp + 0x18], eax
        if (R.cL) { pc = 0x443357; continue; } // 443129: jl 0x443357
        pc = 0x44312f; continue;
      case 0x44312f:
        pc = 0x443138; continue; // 44312f: jmp 0x443138
      case 0x443131:
        R.edi = (R.m.u32(((R.esp + 0x250) | 0) >>> 0)) | 0; // 443131: mov edi, dword ptr [esp + 0x250]
        pc = 0x443138; continue;
      case 0x443138:
        R.push((R.eax >>> 0)); // 443138: push eax
        R.ecx = ((R.edi >>> 0)) | 0; // 443139: mov ecx, edi
        R.call(0x48d200, { n: 1, thisEcx: true, calleeClean: true }); // 44313b: call 0x48d200
        R.esi = ((R.eax >>> 0)) | 0; // 443140: mov esi, eax
        R.sub(R.m.u8(((R.esi + 0x43) | 0) >>> 0), 0x2, 8); // 443142: cmp byte ptr [esi + 0x43], 2
        if (!R.zf) { pc = 0x4431df; continue; } // 443146: jne 0x4431df
        pc = 0x44314c; continue;
      case 0x44314c:
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 44314c: xor edi, edi
        R.sub(R.m.u16(((R.esi + 0x3e) | 0) >>> 0), ((R.edi >>> 0) & 0xffff), 16); // 44314e: cmp word ptr [esi + 0x3e], di
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edi >>> 0)); // 443152: mov dword ptr [esp + 0x14], edi
        if (R.cLE) { pc = 0x443345; continue; } // 443156: jle 0x443345
        pc = 0x44315c; continue;
      case 0x44315c:
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edi >>> 0)); // 44315c: mov dword ptr [esp + 0x10], edi
        pc = 0x443160; continue;
      case 0x443160:
        R.edx = (R.m.u32(((R.esi + 0xb1) | 0) >>> 0)) | 0; // 443160: mov edx, dword ptr [esi + 0xb1]
        R.edi = (R.add((R.edi >>> 0), (R.edx >>> 0), 32)) | 0; // 443166: add edi, edx
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 443168: mov eax, dword ptr [edi]
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 44316a: mov eax, dword ptr [eax]
        R.sub(R.m.u32(((R.ebp + R.eax * 4) | 0) >>> 0), 0x0, 32); // 44316c: cmp dword ptr [ebp + eax*4], 0
        if (!R.zf) { pc = 0x4431be; continue; } // 443171: jne 0x4431be
        pc = 0x443173; continue;
      case 0x443173:
        R.ecx = (R.m.u32(((R.ebx + 0x8) | 0) >>> 0)) | 0; // 443173: mov ecx, dword ptr [ebx + 8]
        R.eax = (R.shl((R.eax >>> 0), 0x4, 32)) | 0; // 443176: shl eax, 4
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 443179: add eax, ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x37) | 0) >>> 0)) & 0xff) << 0)) | 0; // 44317b: mov cl, byte ptr [edi + 0x37]
        R.m.w8(((R.esp + 0x22) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 44317e: mov byte ptr [esp + 0x22], cl
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esi + 0x3a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 443182: mov dx, word ptr [esi + 0x3a]
        R.m.w16(((R.esp + 0x23) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 443186: mov word ptr [esp + 0x23], dx
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 44318b: lea ecx, [esp + 0x1c]
        R.edx = (((R.eax + 0xc) | 0)) | 0; // 44318f: lea edx, [eax + 0xc]
        R.push((R.ecx >>> 0)); // 443192: push ecx
        R.ecx = (R.m.u32(((R.ebx + 0x4) | 0) >>> 0)) | 0; // 443193: mov ecx, dword ptr [ebx + 4]
        R.eax = (R.add((R.eax >>> 0), 0x8, 32)) | 0; // 443196: add eax, 8
        R.push((R.edx >>> 0)); // 443199: push edx
        R.push((R.eax >>> 0)); // 44319a: push eax
        R.m.w16(((R.esp + 0x31) | 0) >>> 0, 0xffff); // 44319b: mov word ptr [esp + 0x31], 0xffff
        R.call(0x58e340, { n: 3, thisEcx: true, calleeClean: true }); // 4431a2: call 0x58e340
        R.eax = (R.m.u32(((R.esi + 0xb1) | 0) >>> 0)) | 0; // 4431a7: mov eax, dword ptr [esi + 0xb1]
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 4431ad: mov ecx, dword ptr [esp + 0x10]
        R.edx = (R.m.u32(((R.ecx + R.eax) | 0) >>> 0)) | 0; // 4431b1: mov edx, dword ptr [ecx + eax]
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 4431b4: mov eax, dword ptr [edx]
        R.m.w32(((R.ebp + R.eax * 4) | 0) >>> 0, 0x1); // 4431b6: mov dword ptr [ebp + eax*4], 1
        pc = 0x4431be; continue;
      case 0x4431be:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 4431be: mov eax, dword ptr [esp + 0x14]
        R.edi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 4431c2: mov edi, dword ptr [esp + 0x10]
        R.ecx = (((R.m.u16(((R.esi + 0x3e) | 0) >>> 0)) << 16 >> 16)) | 0; // 4431c6: movsx ecx, word ptr [esi + 0x3e]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 4431ca: inc eax
        R.edi = (R.add((R.edi >>> 0), 0x3b, 32)) | 0; // 4431cb: add edi, 0x3b
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 4431ce: cmp eax, ecx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 4431d0: mov dword ptr [esp + 0x14], eax
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edi >>> 0)); // 4431d4: mov dword ptr [esp + 0x10], edi
        if (R.cL) { pc = 0x443160; continue; } // 4431d8: jl 0x443160
        pc = 0x4431da; continue;
      case 0x4431da:
        pc = 0x443345; continue; // 4431da: jmp 0x443345
      case 0x4431df:
        R.eax = (((R.m.u16(((R.esi + 0x3c) | 0) >>> 0)) << 16 >> 16)) | 0; // 4431df: movsx eax, word ptr [esi + 0x3c]
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 4431e3: dec eax
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 4431e4: mov dword ptr [esp + 0x14], eax
        if (R.sf) { pc = 0x443345; continue; } // 4431e8: js 0x443345
        pc = 0x4431ee; continue;
      case 0x4431ee:
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 4431ee: lea edx, [eax + eax*2]
        R.edx = (((R.eax + R.edx * 4) | 0)) | 0; // 4431f1: lea edx, [eax + edx*4]
        R.edx = (R.shl((R.edx >>> 0), 0x3, 32)) | 0; // 4431f4: shl edx, 3
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.edx >>> 0)); // 4431f7: mov dword ptr [esp + 0x28], edx
        pc = 0x4431fb; continue;
      case 0x4431fb:
        R.edi = (R.m.u32(((R.esi + 0xa3) | 0) >>> 0)) | 0; // 4431fb: mov edi, dword ptr [esi + 0xa3]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 443201: xor ecx, ecx
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.ecx >>> 0)); // 443203: mov dword ptr [esp + 0x2c], ecx
        R.sub(R.m.u16(((R.edx + R.edi + 0x1a) | 0) >>> 0), ((R.ecx >>> 0) & 0xffff), 16); // 443207: cmp word ptr [edx + edi + 0x1a], cx
        if (R.cLE) { pc = 0x443331; continue; } // 44320c: jle 0x443331
        pc = 0x443212; continue;
      case 0x443212:
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 443212: mov dword ptr [esp + 0x10], ecx
        pc = 0x443216; continue;
      case 0x443216:
        R.ecx = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 443216: mov ecx, dword ptr [esi + 0xad]
        R.eax = (R.m.u32(((R.ecx + R.eax * 4) | 0) >>> 0)) | 0; // 44321c: mov eax, dword ptr [ecx + eax*4]
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 44321f: mov ecx, dword ptr [esp + 0x10]
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 443223: add eax, ecx
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.eax >>> 0)); // 443225: mov dword ptr [esp + 0x30], eax
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 443229: mov cx, word ptr [eax]
        R.sub(((R.ecx >>> 0) & 0xffff), 0xffff, 16); // 44322c: cmp cx, -1
        if (R.zf) { pc = 0x443299; continue; } // 443230: je 0x443299
        pc = 0x443232; continue;
      case 0x443232:
        R.edi = (R.m.u32(((R.esi + 0xa7) | 0) >>> 0)) | 0; // 443232: mov edi, dword ptr [esi + 0xa7]
        R.ecx = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 443238: movsx ecx, cx
        R.ecx = (((R.ecx + R.ecx * 2) | 0)) | 0; // 44323b: lea ecx, [ecx + ecx*2]
        R.ecx = (((R.edi + R.ecx * 2) | 0)) | 0; // 44323e: lea ecx, [edi + ecx*2]
        R.edi = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 443241: mov edi, dword ptr [ecx]
        R.edi = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 443243: mov edi, dword ptr [edi]
        R.sub(R.m.u32(((R.ebp + R.edi * 4) | 0) >>> 0), 0x0, 32); // 443245: cmp dword ptr [ebp + edi*4], 0
        if (!R.zf) { pc = 0x443299; continue; } // 44324a: jne 0x443299
        pc = 0x44324c; continue;
      case 0x44324c:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 44324c: mov cl, byte ptr [ecx + 5]
        R.eax = ((R.edi >>> 0)) | 0; // 44324f: mov eax, edi
        R.m.w8(((R.esp + 0x22) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 443251: mov byte ptr [esp + 0x22], cl
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi + 0x3a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 443255: mov cx, word ptr [esi + 0x3a]
        R.m.w16(((R.esp + 0x23) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 443259: mov word ptr [esp + 0x23], cx
        R.ecx = (R.m.u32(((R.esi + 0xa3) | 0) >>> 0)) | 0; // 44325e: mov ecx, dword ptr [esi + 0xa3]
        R.eax = (R.shl((R.eax >>> 0), 0x4, 32)) | 0; // 443264: shl eax, 4
        R.eax = (R.add((R.eax >>> 0), R.m.u32(((R.ebx + 0x8) | 0) >>> 0), 32)) | 0; // 443267: add eax, dword ptr [ebx + 8]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edx + R.ecx + 0x7) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 44326a: mov dx, word ptr [edx + ecx + 7]
        R.m.w16(((R.esp + 0x25) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 44326f: mov word ptr [esp + 0x25], dx
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 443274: lea ecx, [esp + 0x1c]
        R.push((R.ecx >>> 0)); // 443278: push ecx
        R.ecx = (R.m.u32(((R.ebx + 0x4) | 0) >>> 0)) | 0; // 443279: mov ecx, dword ptr [ebx + 4]
        R.edx = (((R.eax + 0xc) | 0)) | 0; // 44327c: lea edx, [eax + 0xc]
        R.eax = (R.add((R.eax >>> 0), 0x8, 32)) | 0; // 44327f: add eax, 8
        R.push((R.edx >>> 0)); // 443282: push edx
        R.push((R.eax >>> 0)); // 443283: push eax
        R.call(0x58e340, { n: 3, thisEcx: true, calleeClean: true }); // 443284: call 0x58e340
        R.edx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 443289: mov edx, dword ptr [esp + 0x28]
        R.eax = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 44328d: mov eax, dword ptr [esp + 0x30]
        R.m.w32(((R.ebp + R.edi * 4) | 0) >>> 0, 0x1); // 443291: mov dword ptr [ebp + edi*4], 1
        pc = 0x443299; continue;
      case 0x443299:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.eax + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 443299: mov ax, word ptr [eax + 2]
        R.sub(((R.eax >>> 0) & 0xffff), 0xffff, 16); // 44329d: cmp ax, 0xffff
        if (R.zf) { pc = 0x443306; continue; } // 4432a1: je 0x443306
        pc = 0x4432a3; continue;
      case 0x4432a3:
        R.ecx = (R.m.u32(((R.esi + 0xa7) | 0) >>> 0)) | 0; // 4432a3: mov ecx, dword ptr [esi + 0xa7]
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 4432a9: movsx eax, ax
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 4432ac: lea eax, [eax + eax*2]
        R.ecx = (((R.ecx + R.eax * 2) | 0)) | 0; // 4432af: lea ecx, [ecx + eax*2]
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 4432b2: mov eax, dword ptr [ecx]
        R.edi = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 4432b4: mov edi, dword ptr [eax]
        R.sub(R.m.u32(((R.ebp + R.edi * 4) | 0) >>> 0), 0x0, 32); // 4432b6: cmp dword ptr [ebp + edi*4], 0
        if (!R.zf) { pc = 0x443306; continue; } // 4432bb: jne 0x443306
        pc = 0x4432bd; continue;
      case 0x4432bd:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4432bd: mov cl, byte ptr [ecx + 5]
        R.eax = ((R.edi >>> 0)) | 0; // 4432c0: mov eax, edi
        R.m.w8(((R.esp + 0x22) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 4432c2: mov byte ptr [esp + 0x22], cl
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi + 0x3a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4432c6: mov cx, word ptr [esi + 0x3a]
        R.m.w16(((R.esp + 0x23) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 4432ca: mov word ptr [esp + 0x23], cx
        R.ecx = (R.m.u32(((R.esi + 0xa3) | 0) >>> 0)) | 0; // 4432cf: mov ecx, dword ptr [esi + 0xa3]
        R.eax = (R.shl((R.eax >>> 0), 0x4, 32)) | 0; // 4432d5: shl eax, 4
        R.eax = (R.add((R.eax >>> 0), R.m.u32(((R.ebx + 0x8) | 0) >>> 0), 32)) | 0; // 4432d8: add eax, dword ptr [ebx + 8]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edx + R.ecx + 0x7) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4432db: mov dx, word ptr [edx + ecx + 7]
        R.m.w16(((R.esp + 0x25) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 4432e0: mov word ptr [esp + 0x25], dx
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 4432e5: lea ecx, [esp + 0x1c]
        R.push((R.ecx >>> 0)); // 4432e9: push ecx
        R.ecx = (R.m.u32(((R.ebx + 0x4) | 0) >>> 0)) | 0; // 4432ea: mov ecx, dword ptr [ebx + 4]
        R.edx = (((R.eax + 0xc) | 0)) | 0; // 4432ed: lea edx, [eax + 0xc]
        R.eax = (R.add((R.eax >>> 0), 0x8, 32)) | 0; // 4432f0: add eax, 8
        R.push((R.edx >>> 0)); // 4432f3: push edx
        R.push((R.eax >>> 0)); // 4432f4: push eax
        R.call(0x58e340, { n: 3, thisEcx: true, calleeClean: true }); // 4432f5: call 0x58e340
        R.edx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 4432fa: mov edx, dword ptr [esp + 0x28]
        R.m.w32(((R.ebp + R.edi * 4) | 0) >>> 0, 0x1); // 4432fe: mov dword ptr [ebp + edi*4], 1
        pc = 0x443306; continue;
      case 0x443306:
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 443306: mov ecx, dword ptr [esp + 0x10]
        R.eax = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 44330a: mov eax, dword ptr [esp + 0x2c]
        R.ecx = (R.add((R.ecx >>> 0), 0x35, 32)) | 0; // 44330e: add ecx, 0x35
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 443311: inc eax
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 443312: mov dword ptr [esp + 0x10], ecx
        R.ecx = (R.m.u32(((R.esi + 0xa3) | 0) >>> 0)) | 0; // 443316: mov ecx, dword ptr [esi + 0xa3]
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.eax >>> 0)); // 44331c: mov dword ptr [esp + 0x2c], eax
        R.ecx = (((R.m.u16(((R.edx + R.ecx + 0x1a) | 0) >>> 0)) << 16 >> 16)) | 0; // 443320: movsx ecx, word ptr [edx + ecx + 0x1a]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 443325: cmp eax, ecx
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 443327: mov eax, dword ptr [esp + 0x14]
        if (R.cL) { pc = 0x443216; continue; } // 44332b: jl 0x443216
        pc = 0x443331; continue;
      case 0x443331:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 443331: dec eax
        R.edx = (R.sub((R.edx >>> 0), 0x68, 32)) | 0; // 443332: sub edx, 0x68
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 443335: test eax, eax
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 443337: mov dword ptr [esp + 0x14], eax
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.edx >>> 0)); // 44333b: mov dword ptr [esp + 0x28], edx
        if (!R.cL) { pc = 0x4431fb; continue; } // 44333f: jge 0x4431fb
        pc = 0x443345; continue;
      case 0x443345:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 443345: mov eax, dword ptr [esp + 0x18]
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 443349: dec eax
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 44334a: cmp eax, -1
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 44334d: mov dword ptr [esp + 0x18], eax
        if (!R.cL) { pc = 0x443131; continue; } // 443351: jge 0x443131
        pc = 0x443357; continue;
      case 0x443357:
        R.push((R.ebp >>> 0)); // 443357: push ebp
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 443358: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 44335d: add esp, 4
        pc = 0x443360; continue;
      case 0x443360:
        R.edi = (R.pop()) | 0; // 443360: pop edi
        R.esi = (R.pop()) | 0; // 443361: pop esi
        R.ebp = (R.pop()) | 0; // 443362: pop ebp
        R.eax = (0x1) | 0; // 443363: mov eax, 1
        R.ebx = (R.pop()) | 0; // 443368: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x23c, 32)) | 0; // 443369: add esp, 0x23c
        return R.ret(1); // 44336f: ret 4
      default: throw new Error(`f_442e80: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
