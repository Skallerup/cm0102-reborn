// 0x768940 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 86fab0=2tc, 90d130=0, 9302f0=2tc, 944c9f=0, 944cff=5t, 9452ca=1t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_768940(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x768940;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x768940:
        R.eax = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 768940: mov eax, dword ptr [esp + 0xc]
        R.ecx = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 768944: mov ecx, dword ptr [0xadadfc]
        R.esp = (R.sub((R.esp >>> 0), 0x254, 32)) | 0; // 76894a: sub esp, 0x254
        R.ecx = (R.m.u32(((R.ecx + R.eax * 4) | 0) >>> 0)) | 0; // 768950: mov ecx, dword ptr [ecx + eax*4]
        R.push((R.esi >>> 0)); // 768953: push esi
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 768954: xor esi, esi
        R.sub((R.ecx >>> 0), (R.esi >>> 0), 32); // 768956: cmp ecx, esi
        if (!R.zf) { pc = 0x76898a; continue; } // 768958: jne 0x76898a
        pc = 0x76895a; continue;
      case 0x76895a:
        R.edx = (((R.esp + 0x58) | 0)) | 0; // 76895a: lea edx, [esp + 0x58]
        R.eax = (((R.esp + 0x158) | 0)) | 0; // 76895e: lea eax, [esp + 0x158]
        R.push((R.edx >>> 0)); // 768965: push edx
        R.push((R.eax >>> 0)); // 768966: push eax
        R.push((R.esi >>> 0)); // 768967: push esi
        R.push((R.esi >>> 0)); // 768968: push esi
        R.push(0xa5b26c); // 768969: push 0xa5b26c
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 76896e: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 768973: add esp, 0x14
        R.ecx = (((R.esp + 0x58) | 0)) | 0; // 768976: lea ecx, [esp + 0x58]
        R.edx = (((R.esp + 0x158) | 0)) | 0; // 76897a: lea edx, [esp + 0x158]
        R.push(0x1d4); // 768981: push 0x1d4
        R.push((R.ecx >>> 0)); // 768986: push ecx
        R.push((R.edx >>> 0)); // 768987: push edx
        pc = 0x7689be; continue; // 768988: jmp 0x7689be
      case 0x76898a:
        R.sub(R.m.u8(((R.ecx + 0x43) | 0) >>> 0), 0x2, 8); // 76898a: cmp byte ptr [ecx + 0x43], 2
        if (R.zf) { pc = 0x7689f6; continue; } // 76898e: je 0x7689f6
        pc = 0x768990; continue;
      case 0x768990:
        R.eax = (((R.esp + 0x158) | 0)) | 0; // 768990: lea eax, [esp + 0x158]
        R.ecx = (((R.esp + 0x58) | 0)) | 0; // 768997: lea ecx, [esp + 0x58]
        R.push((R.eax >>> 0)); // 76899b: push eax
        R.push((R.ecx >>> 0)); // 76899c: push ecx
        R.push((R.esi >>> 0)); // 76899d: push esi
        R.push((R.esi >>> 0)); // 76899e: push esi
        R.push(0xa5b26c); // 76899f: push 0xa5b26c
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 7689a4: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7689a9: add esp, 0x14
        R.edx = (((R.esp + 0x158) | 0)) | 0; // 7689ac: lea edx, [esp + 0x158]
        R.eax = (((R.esp + 0x58) | 0)) | 0; // 7689b3: lea eax, [esp + 0x58]
        R.push(0x1db); // 7689b7: push 0x1db
        R.push((R.edx >>> 0)); // 7689bc: push edx
        R.push((R.eax >>> 0)); // 7689bd: push eax
        pc = 0x7689be; continue;
      case 0x7689be:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 7689be: call 0x90d130
        R.push((R.eax >>> 0)); // 7689c3: push eax
        R.push(0x9870e8); // 7689c4: push 0x9870e8
        R.push(0xae24d0); // 7689c9: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 7689ce: call 0x944c9f
        R.push((R.esi >>> 0)); // 7689d3: push esi
        R.push(0xae24d0); // 7689d4: push 0xae24d0
        R.push(0x9870e0); // 7689d9: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 7689de: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 7689e3: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.esi >>> 0)); // 7689e6: mov dword ptr [0xb67a34], esi
        R.esi = (R.pop()) | 0; // 7689ec: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x254, 32)) | 0; // 7689ed: add esp, 0x254
        return R.ret(3); // 7689f3: ret 0xc
      case 0x7689f6:
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 7689f6: mov edx, dword ptr [ecx]
        R.eax = (((R.esp + 0x8) | 0)) | 0; // 7689f8: lea eax, [esp + 8]
        R.push((R.eax >>> 0)); // 7689fc: push eax
        R.eax = (((R.esp + 0x8) | 0)) | 0; // 7689fd: lea eax, [esp + 8]
        R.push((R.eax >>> 0)); // 768a01: push eax
        R.callInd(R.m.u32(((R.edx + 0xa0) | 0) >>> 0)); // 768a02: call dword ptr [edx + 0xa0]
        R.ecx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 768a08: mov ecx, dword ptr [esp + 8]
        R.edx = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 768a0c: mov edx, dword ptr [esp + 4]
        R.push((R.ecx >>> 0)); // 768a10: push ecx
        R.ecx = (R.m.u32(((0xdd7f00) | 0) >>> 0)) | 0; // 768a11: mov ecx, dword ptr [0xdd7f00]
        R.push((R.edx >>> 0)); // 768a17: push edx
        R.call(0x86fab0, { n: 2, thisEcx: true, calleeClean: true }); // 768a18: call 0x86fab0
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 768a1d: cmp al, 3
        if (R.zf) { pc = 0x768a38; continue; } // 768a1f: je 0x768a38
        pc = 0x768a21; continue;
      case 0x768a21:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 768a21: mov eax, dword ptr [esp + 4]
        R.push((R.eax >>> 0)); // 768a25: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 768a26: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 768a2b: add esp, 4
        R.esi = (R.pop()) | 0; // 768a2e: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x254, 32)) | 0; // 768a2f: add esp, 0x254
        return R.ret(3); // 768a35: ret 0xc
      case 0x768a38:
        R.ecx = (R.m.u32(((R.esp + 0x25c) | 0) >>> 0)) | 0; // 768a38: mov ecx, dword ptr [esp + 0x25c]
        R.push((R.ebx >>> 0)); // 768a3f: push ebx
        R.push((R.ebp >>> 0)); // 768a40: push ebp
        R.push((R.edi >>> 0)); // 768a41: push edi
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.ecx + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 768a42: mov dx, word ptr [ecx + 2]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 768a46: xor bl, bl
        R.m.w16(((R.esp + 0x18) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 768a48: mov word ptr [esp + 0x18], dx
        pc = 0x768a4d; continue;
      case 0x768a4d:
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 768a4d: mov ecx, dword ptr [esp + 0x10]
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 768a51: movsx eax, bl
        R.edx = (R.m.u32(((R.ecx + R.eax * 4) | 0) >>> 0)) | 0; // 768a54: mov edx, dword ptr [ecx + eax*4]
        R.eax = (R.m.u32(((R.edx + 0xcf) | 0) >>> 0)) | 0; // 768a57: mov eax, dword ptr [edx + 0xcf]
        R.ecx = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 768a5d: mov ecx, dword ptr [eax + 4]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 768a60: test ecx, ecx
        if (R.zf) { pc = 0x768a69; continue; } // 768a62: je 0x768a69
        pc = 0x768a64; continue;
      case 0x768a64:
        R.ebp = (R.m.u32(((R.ecx + 0x33) | 0) >>> 0)) | 0; // 768a64: mov ebp, dword ptr [ecx + 0x33]
        pc = 0x768a6c; continue; // 768a67: jmp 0x768a6c
      case 0x768a69:
        R.ebp = (R.logic((R.ebp >>> 0) | 0xffffffff, 32)) | 0; // 768a69: or ebp, 0xffffffff
        pc = 0x768a6c; continue;
      case 0x768a6c:
        R.ecx = (R.m.u32(((R.eax + 0x8) | 0) >>> 0)) | 0; // 768a6c: mov ecx, dword ptr [eax + 8]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 768a6f: test ecx, ecx
        if (R.zf) { pc = 0x768a78; continue; } // 768a71: je 0x768a78
        pc = 0x768a73; continue;
      case 0x768a73:
        R.edi = (R.m.u32(((R.ecx + 0x33) | 0) >>> 0)) | 0; // 768a73: mov edi, dword ptr [ecx + 0x33]
        pc = 0x768a7b; continue; // 768a76: jmp 0x768a7b
      case 0x768a78:
        R.edi = (R.logic((R.edi >>> 0) | 0xffffffff, 32)) | 0; // 768a78: or edi, 0xffffffff
        pc = 0x768a7b; continue;
      case 0x768a7b:
        R.ecx = (R.m.u32(((R.eax + 0xc) | 0) >>> 0)) | 0; // 768a7b: mov ecx, dword ptr [eax + 0xc]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 768a7e: test ecx, ecx
        if (R.zf) { pc = 0x768a87; continue; } // 768a80: je 0x768a87
        pc = 0x768a82; continue;
      case 0x768a82:
        R.esi = (R.m.u32(((R.ecx + 0x33) | 0) >>> 0)) | 0; // 768a82: mov esi, dword ptr [ecx + 0x33]
        pc = 0x768a8a; continue; // 768a85: jmp 0x768a8a
      case 0x768a87:
        R.esi = (R.logic((R.esi >>> 0) | 0xffffffff, 32)) | 0; // 768a87: or esi, 0xffffffff
        pc = 0x768a8a; continue;
      case 0x768a8a:
        R.ecx = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 768a8a: mov ecx, dword ptr [edx]
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 768a8c: test bl, bl
        if (!R.zf) { pc = 0x768aa8; continue; } // 768a8e: jne 0x768aa8
        pc = 0x768a90; continue;
      case 0x768a90:
        R.m.w32(((R.esp + 0x1a) | 0) >>> 0, (R.ebp >>> 0)); // 768a90: mov dword ptr [esp + 0x1a], ebp
        R.m.w32(((R.esp + 0x1e) | 0) >>> 0, (R.edi >>> 0)); // 768a94: mov dword ptr [esp + 0x1e], edi
        R.m.w32(((R.esp + 0x22) | 0) >>> 0, (R.esi >>> 0)); // 768a98: mov dword ptr [esp + 0x22], esi
        R.m.w32(((R.esp + 0x2e) | 0) >>> 0, (R.ecx >>> 0)); // 768a9c: mov dword ptr [esp + 0x2e], ecx
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 768aa0: mov edx, dword ptr [eax]
        R.m.w32(((R.esp + 0x26) | 0) >>> 0, (R.edx >>> 0)); // 768aa2: mov dword ptr [esp + 0x26], edx
        pc = 0x768adb; continue; // 768aa6: jmp 0x768adb
      case 0x768aa8:
        R.sub(((R.ebx >>> 0) & 0xff), 0x1, 8); // 768aa8: cmp bl, 1
        if (!R.zf) { pc = 0x768ac5; continue; } // 768aab: jne 0x768ac5
        pc = 0x768aad; continue;
      case 0x768aad:
        R.m.w32(((R.esp + 0x32) | 0) >>> 0, (R.ebp >>> 0)); // 768aad: mov dword ptr [esp + 0x32], ebp
        R.m.w32(((R.esp + 0x36) | 0) >>> 0, (R.edi >>> 0)); // 768ab1: mov dword ptr [esp + 0x36], edi
        R.m.w32(((R.esp + 0x3a) | 0) >>> 0, (R.esi >>> 0)); // 768ab5: mov dword ptr [esp + 0x3a], esi
        R.m.w32(((R.esp + 0x46) | 0) >>> 0, (R.ecx >>> 0)); // 768ab9: mov dword ptr [esp + 0x46], ecx
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 768abd: mov eax, dword ptr [eax]
        R.m.w32(((R.esp + 0x3e) | 0) >>> 0, (R.eax >>> 0)); // 768abf: mov dword ptr [esp + 0x3e], eax
        pc = 0x768adb; continue; // 768ac3: jmp 0x768adb
      case 0x768ac5:
        R.m.w32(((R.esp + 0x4a) | 0) >>> 0, (R.ebp >>> 0)); // 768ac5: mov dword ptr [esp + 0x4a], ebp
        R.m.w32(((R.esp + 0x4e) | 0) >>> 0, (R.edi >>> 0)); // 768ac9: mov dword ptr [esp + 0x4e], edi
        R.m.w32(((R.esp + 0x52) | 0) >>> 0, (R.esi >>> 0)); // 768acd: mov dword ptr [esp + 0x52], esi
        R.m.w32(((R.esp + 0x5e) | 0) >>> 0, (R.ecx >>> 0)); // 768ad1: mov dword ptr [esp + 0x5e], ecx
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 768ad5: mov ecx, dword ptr [eax]
        R.m.w32(((R.esp + 0x56) | 0) >>> 0, (R.ecx >>> 0)); // 768ad7: mov dword ptr [esp + 0x56], ecx
        pc = 0x768adb; continue;
      case 0x768adb:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 768adb: inc bl
        R.sub(((R.ebx >>> 0) & 0xff), 0x3, 8); // 768add: cmp bl, 3
        if (R.cL) { pc = 0x768a4d; continue; } // 768ae0: jl 0x768a4d
        pc = 0x768ae6; continue;
      case 0x768ae6:
        R.ecx = (R.m.u32(((R.esp + 0x26c) | 0) >>> 0)) | 0; // 768ae6: mov ecx, dword ptr [esp + 0x26c]
        R.edx = (((R.esp + 0x18) | 0)) | 0; // 768aed: lea edx, [esp + 0x18]
        R.push(0x1); // 768af1: push 1
        R.push((R.edx >>> 0)); // 768af3: push edx
        R.call(0x9302f0, { n: 2, thisEcx: true, calleeClean: true }); // 768af4: call 0x9302f0
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 768af9: mov eax, dword ptr [esp + 0x10]
        R.push((R.eax >>> 0)); // 768afd: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 768afe: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 768b03: add esp, 4
        R.edi = (R.pop()) | 0; // 768b06: pop edi
        R.ebp = (R.pop()) | 0; // 768b07: pop ebp
        R.ebx = (R.pop()) | 0; // 768b08: pop ebx
        R.esi = (R.pop()) | 0; // 768b09: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x254, 32)) | 0; // 768b0a: add esp, 0x254
        return R.ret(3); // 768b10: ret 0xc
      default: throw new Error(`f_768940: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
