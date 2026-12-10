// 0x5e2eb0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e3680=5t, 5e7f60=4
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5e2eb0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5e2eb0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x5e2eb0:
        R.eax = (R.m.u32(((0xaebe0c) | 0) >>> 0)) | 0; // 5e2eb0: mov eax, dword ptr [0xaebe0c]
        R.esp = (R.sub((R.esp >>> 0), 0x20, 32)) | 0; // 5e2eb5: sub esp, 0x20
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5e2eb8: test eax, eax
        R.push((R.ebx >>> 0)); // 5e2eba: push ebx
        R.push((R.ebp >>> 0)); // 5e2ebb: push ebp
        R.push((R.esi >>> 0)); // 5e2ebc: push esi
        R.push((R.edi >>> 0)); // 5e2ebd: push edi
        if (!R.zf) { pc = 0x5e30c9; continue; } // 5e2ebe: jne 0x5e30c9
        pc = 0x5e2ec4; continue;
      case 0x5e2ec4:
        R.ecx = (R.m.u32(((0xae31a4) | 0) >>> 0)) | 0; // 5e2ec4: mov ecx, dword ptr [0xae31a4]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 5e2eca: test ecx, ecx
        if (R.zf) { pc = 0x5e30c9; continue; } // 5e2ecc: je 0x5e30c9
        pc = 0x5e2ed2; continue;
      case 0x5e2ed2:
        R.eax = (R.m.u32(((0xaebde4) | 0) >>> 0)) | 0; // 5e2ed2: mov eax, dword ptr [0xaebde4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5e2ed7: test eax, eax
        if (R.zf) { pc = 0x5e30c9; continue; } // 5e2ed9: je 0x5e30c9
        pc = 0x5e2edf; continue;
      case 0x5e2edf:
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 5e2edf: cmp ecx, eax
        if (R.zf) { pc = 0x5e30c9; continue; } // 5e2ee1: je 0x5e30c9
        pc = 0x5e2ee7; continue;
      case 0x5e2ee7:
        R.edi = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 5e2ee7: mov edi, dword ptr [esp + 0x40]
        R.ebp = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 5e2eeb: mov ebp, dword ptr [esp + 0x3c]
        R.esi = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 5e2eef: mov esi, dword ptr [esp + 0x38]
        R.ebx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 5e2ef3: mov ebx, dword ptr [esp + 0x34]
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 5e2ef7: lea eax, [esp + 0x10]
        R.push((R.eax >>> 0)); // 5e2efb: push eax
        R.push((R.edi >>> 0)); // 5e2efc: push edi
        R.push((R.ebp >>> 0)); // 5e2efd: push ebp
        R.push((R.esi >>> 0)); // 5e2efe: push esi
        R.push((R.ebx >>> 0)); // 5e2eff: push ebx
        R.call(0x5e3680, { n: 5, thisEcx: true, calleeClean: false }); // 5e2f00: call 0x5e3680
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5e2f05: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5e2f08: test eax, eax
        if (R.zf) { pc = 0x5e30c9; continue; } // 5e2f0a: je 0x5e30c9
        pc = 0x5e2f10; continue;
      case 0x5e2f10:
        R.eax = (R.m.u32(((0xaebe28) | 0) >>> 0)) | 0; // 5e2f10: mov eax, dword ptr [0xaebe28]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5e2f15: test eax, eax
        if (R.zf) { pc = 0x5e2f25; continue; } // 5e2f17: je 0x5e2f25
        pc = 0x5e2f19; continue;
      case 0x5e2f19:
        R.push((R.edi >>> 0)); // 5e2f19: push edi
        R.push((R.ebp >>> 0)); // 5e2f1a: push ebp
        R.push((R.esi >>> 0)); // 5e2f1b: push esi
        R.push((R.ebx >>> 0)); // 5e2f1c: push ebx
        R.call(0x5e7f60, { n: 4, thisEcx: false, calleeClean: false }); // 5e2f1d: call 0x5e7f60
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 5e2f22: add esp, 0x10
        pc = 0x5e2f25; continue;
      case 0x5e2f25:
        R.eax = (R.m.u32(((0xaebe14) | 0) >>> 0)) | 0; // 5e2f25: mov eax, dword ptr [0xaebe14]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5e2f2a: test eax, eax
        if (R.zf) { pc = 0x5e2f8d; continue; } // 5e2f2c: je 0x5e2f8d
        pc = 0x5e2f2e; continue;
      case 0x5e2f2e:
        R.edx = (R.m.u32(((0xb67a14) | 0) >>> 0)) | 0; // 5e2f2e: mov edx, dword ptr [0xb67a14]
        R.esi = (R.m.u32(((0xb67a20) | 0) >>> 0)) | 0; // 5e2f34: mov esi, dword ptr [0xb67a20]
        R.eax = (((R.edx + 0xf) | 0)) | 0; // 5e2f3a: lea eax, [edx + 0xf]
        R.ecx = (((R.esi + 0xf) | 0)) | 0; // 5e2f3d: lea ecx, [esi + 0xf]
        R.edx = (R.add((R.edx >>> 0), 0xfffffffb, 32)) | 0; // 5e2f40: add edx, -5
        R.esi = (R.add((R.esi >>> 0), 0xfffffffb, 32)) | 0; // 5e2f43: add esi, -5
        R.sub((R.ecx >>> 0), (R.ebp >>> 0), 32); // 5e2f46: cmp ecx, ebp
        if (R.cL) { pc = 0x5e2f4c; continue; } // 5e2f48: jl 0x5e2f4c
        pc = 0x5e2f4a; continue;
      case 0x5e2f4a:
        R.ecx = ((R.ebp >>> 0)) | 0; // 5e2f4a: mov ecx, ebp
        pc = 0x5e2f4c; continue;
      case 0x5e2f4c:
        R.ebx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 5e2f4c: mov ebx, dword ptr [esp + 0x34]
        R.sub((R.esi >>> 0), (R.ebx >>> 0), 32); // 5e2f50: cmp esi, ebx
        if (!R.cLE) { pc = 0x5e2f56; continue; } // 5e2f52: jg 0x5e2f56
        pc = 0x5e2f54; continue;
      case 0x5e2f54:
        R.esi = ((R.ebx >>> 0)) | 0; // 5e2f54: mov esi, ebx
        pc = 0x5e2f56; continue;
      case 0x5e2f56:
        R.ecx = (R.sub((R.ecx >>> 0), (R.esi >>> 0), 32)) | 0; // 5e2f56: sub ecx, esi
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 5e2f58: cmp eax, edi
        if (R.cL) { pc = 0x5e2f5e; continue; } // 5e2f5a: jl 0x5e2f5e
        pc = 0x5e2f5c; continue;
      case 0x5e2f5c:
        R.eax = ((R.edi >>> 0)) | 0; // 5e2f5c: mov eax, edi
        pc = 0x5e2f5e; continue;
      case 0x5e2f5e:
        R.esi = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 5e2f5e: mov esi, dword ptr [esp + 0x38]
        R.sub((R.edx >>> 0), (R.esi >>> 0), 32); // 5e2f62: cmp edx, esi
        if (!R.cLE) { pc = 0x5e2f68; continue; } // 5e2f64: jg 0x5e2f68
        pc = 0x5e2f66; continue;
      case 0x5e2f66:
        R.edx = ((R.esi >>> 0)) | 0; // 5e2f66: mov edx, esi
        pc = 0x5e2f68; continue;
      case 0x5e2f68:
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 5e2f68: sub eax, edx
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 5e2f6a: xor edx, edx
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5e2f6c: test eax, eax
        R.edx = ((R.edx & 0xffffff00) | (((R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 5e2f6e: setle dl
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 5e2f71: dec edx
        R.edx = (R.logic((R.edx >>> 0) & (R.eax >>> 0), 32)) | 0; // 5e2f72: and edx, eax
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5e2f74: xor eax, eax
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 5e2f76: test ecx, ecx
        R.eax = ((R.eax & 0xffffff00) | (((R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 5e2f78: setle al
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 5e2f7b: dec eax
        R.eax = (R.logic((R.eax >>> 0) & (R.ecx >>> 0), 32)) | 0; // 5e2f7c: and eax, ecx
        { const p = BigInt((((R.eax >>> 0)) | 0)) * BigInt((((R.edx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.edx = (Number(BigInt.asIntN(32, p))) | 0; } // 5e2f7e: imul edx, eax
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 5e2f81: test edx, edx
        if (R.zf) { pc = 0x5e2f8d; continue; } // 5e2f83: je 0x5e2f8d
        pc = 0x5e2f85; continue;
      case 0x5e2f85:
        R.push(0x0); // 5e2f85: push 0
        R.api('user32.dll!ShowCursor'); // 5e2f87: call dword ptr [0x9671c0]
        pc = 0x5e2f8d; continue;
      case 0x5e2f8d:
        R.eax = (R.m.u32(((0xae319c) | 0) >>> 0)) | 0; // 5e2f8d: mov eax, dword ptr [0xae319c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5e2f92: test eax, eax
        if (R.zf) { pc = 0x5e2fd0; continue; } // 5e2f94: je 0x5e2fd0
        pc = 0x5e2f96; continue;
      case 0x5e2f96:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 5e2f96: mov eax, dword ptr [esp + 0x18]
        R.esi = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 5e2f9a: mov esi, dword ptr [esp + 0x1c]
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 5e2f9e: lea edx, [esp + 0x10]
        R.push(0x10); // 5e2fa2: push 0x10
        R.push((R.edx >>> 0)); // 5e2fa4: push edx
        R.edx = (R.m.u32(((0xaebde4) | 0) >>> 0)) | 0; // 5e2fa5: mov edx, dword ptr [0xaebde4]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 5e2fab: inc eax
        R.push((R.edx >>> 0)); // 5e2fac: push edx
        R.edx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 5e2fad: mov edx, dword ptr [esp + 0x20]
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.eax >>> 0)); // 5e2fb1: mov dword ptr [esp + 0x24], eax
        R.eax = (R.m.u32(((0xae31a4) | 0) >>> 0)) | 0; // 5e2fb5: mov eax, dword ptr [0xae31a4]
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 5e2fba: inc esi
        R.push((R.edx >>> 0)); // 5e2fbb: push edx
        R.edx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 5e2fbc: mov edx, dword ptr [esp + 0x20]
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.esi >>> 0)); // 5e2fc0: mov dword ptr [esp + 0x2c], esi
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5e2fc4: mov ecx, dword ptr [eax]
        R.push((R.edx >>> 0)); // 5e2fc6: push edx
        R.push((R.eax >>> 0)); // 5e2fc7: push eax
        R.callInd(R.m.u32(((R.ecx + 0x1c) | 0) >>> 0)); // 5e2fc8: call dword ptr [ecx + 0x1c]
        pc = 0x5e305b; continue; // 5e2fcb: jmp 0x5e305b
      case 0x5e2fd0:
        R.ecx = (R.m.u32(((0xb67a2c) | 0) >>> 0)) | 0; // 5e2fd0: mov ecx, dword ptr [0xb67a2c]
        R.eax = (((R.esp + 0x20) | 0)) | 0; // 5e2fd6: lea eax, [esp + 0x20]
        R.push((R.eax >>> 0)); // 5e2fda: push eax
        R.push((R.ecx >>> 0)); // 5e2fdb: push ecx
        R.api('user32.dll!GetWindowRect'); // 5e2fdc: call dword ptr [0x9671a8]
        R.ecx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 5e2fe2: mov ecx, dword ptr [esp + 0x24]
        R.edx = (R.m.u32(((0xae3144) | 0) >>> 0)) | 0; // 5e2fe6: mov edx, dword ptr [0xae3144]
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 5e2fec: mov eax, dword ptr [esp + 0x20]
        R.esi = (R.m.u32(((0xae3180) | 0) >>> 0)) | 0; // 5e2ff0: mov esi, dword ptr [0xae3180]
        R.ebx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 5e2ff6: mov ebx, dword ptr [esp + 0x14]
        R.edi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5e2ffa: mov edi, dword ptr [esp + 0x10]
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 5e2ffe: add ecx, edx
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 5e3000: mov edx, dword ptr [esp + 0x18]
        R.eax = (R.add((R.eax >>> 0), (R.esi >>> 0), 32)) | 0; // 5e3004: add eax, esi
        R.esi = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 5e3006: mov esi, dword ptr [esp + 0x1c]
        R.ecx = (R.add((R.ecx >>> 0), (R.ebx >>> 0), 32)) | 0; // 5e300a: add ecx, ebx
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 5e300c: inc edx
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.ecx >>> 0)); // 5e300d: mov dword ptr [esp + 0x24], ecx
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 5e3011: inc esi
        R.ecx = (R.sub((R.ecx >>> 0), (R.ebx >>> 0), 32)) | 0; // 5e3012: sub ecx, ebx
        R.eax = (R.add((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 5e3014: add eax, edi
        R.ecx = (R.add((R.ecx >>> 0), (R.esi >>> 0), 32)) | 0; // 5e3016: add ecx, esi
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 5e3018: mov dword ptr [esp + 0x20], eax
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.ecx >>> 0)); // 5e301c: mov dword ptr [esp + 0x2c], ecx
        R.eax = (R.sub((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 5e3020: sub eax, edi
        R.push(0x0); // 5e3022: push 0
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 5e3024: lea ecx, [esp + 0x14]
        R.push(0x1000000); // 5e3028: push 0x1000000
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 5e302d: add eax, edx
        R.push((R.ecx >>> 0)); // 5e302f: push ecx
        R.ecx = (R.m.u32(((0xaebde4) | 0) >>> 0)) | 0; // 5e3030: mov ecx, dword ptr [0xaebde4]
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.eax >>> 0)); // 5e3036: mov dword ptr [esp + 0x34], eax
        R.eax = (R.m.u32(((0xae31a4) | 0) >>> 0)) | 0; // 5e303a: mov eax, dword ptr [0xae31a4]
        R.push((R.ecx >>> 0)); // 5e303f: push ecx
        R.ecx = (((R.esp + 0x30) | 0)) | 0; // 5e3040: lea ecx, [esp + 0x30]
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.edx >>> 0)); // 5e3044: mov dword ptr [esp + 0x28], edx
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.esi >>> 0)); // 5e3048: mov dword ptr [esp + 0x2c], esi
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5e304c: mov edx, dword ptr [eax]
        R.push((R.ecx >>> 0)); // 5e304e: push ecx
        R.push((R.eax >>> 0)); // 5e304f: push eax
        R.callInd(R.m.u32(((R.edx + 0x14) | 0) >>> 0)); // 5e3050: call dword ptr [edx + 0x14]
        R.edi = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 5e3053: mov edi, dword ptr [esp + 0x40]
        R.ebx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 5e3057: mov ebx, dword ptr [esp + 0x34]
        pc = 0x5e305b; continue;
      case 0x5e305b:
        R.eax = (R.m.u32(((0xaebe14) | 0) >>> 0)) | 0; // 5e305b: mov eax, dword ptr [0xaebe14]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5e3060: test eax, eax
        if (R.zf) { pc = 0x5e30bf; continue; } // 5e3062: je 0x5e30bf
        pc = 0x5e3064; continue;
      case 0x5e3064:
        R.edx = (R.m.u32(((0xb67a14) | 0) >>> 0)) | 0; // 5e3064: mov edx, dword ptr [0xb67a14]
        R.esi = (R.m.u32(((0xb67a20) | 0) >>> 0)) | 0; // 5e306a: mov esi, dword ptr [0xb67a20]
        R.eax = (((R.edx + 0xf) | 0)) | 0; // 5e3070: lea eax, [edx + 0xf]
        R.ecx = (((R.esi + 0xf) | 0)) | 0; // 5e3073: lea ecx, [esi + 0xf]
        R.edx = (R.add((R.edx >>> 0), 0xfffffffb, 32)) | 0; // 5e3076: add edx, -5
        R.esi = (R.add((R.esi >>> 0), 0xfffffffb, 32)) | 0; // 5e3079: add esi, -5
        R.sub((R.ecx >>> 0), (R.ebp >>> 0), 32); // 5e307c: cmp ecx, ebp
        if (R.cL) { pc = 0x5e3082; continue; } // 5e307e: jl 0x5e3082
        pc = 0x5e3080; continue;
      case 0x5e3080:
        R.ecx = ((R.ebp >>> 0)) | 0; // 5e3080: mov ecx, ebp
        pc = 0x5e3082; continue;
      case 0x5e3082:
        R.sub((R.esi >>> 0), (R.ebx >>> 0), 32); // 5e3082: cmp esi, ebx
        if (!R.cLE) { pc = 0x5e3088; continue; } // 5e3084: jg 0x5e3088
        pc = 0x5e3086; continue;
      case 0x5e3086:
        R.esi = ((R.ebx >>> 0)) | 0; // 5e3086: mov esi, ebx
        pc = 0x5e3088; continue;
      case 0x5e3088:
        R.ecx = (R.sub((R.ecx >>> 0), (R.esi >>> 0), 32)) | 0; // 5e3088: sub ecx, esi
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 5e308a: cmp eax, edi
        if (R.cL) { pc = 0x5e3090; continue; } // 5e308c: jl 0x5e3090
        pc = 0x5e308e; continue;
      case 0x5e308e:
        R.eax = ((R.edi >>> 0)) | 0; // 5e308e: mov eax, edi
        pc = 0x5e3090; continue;
      case 0x5e3090:
        R.esi = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 5e3090: mov esi, dword ptr [esp + 0x38]
        R.sub((R.edx >>> 0), (R.esi >>> 0), 32); // 5e3094: cmp edx, esi
        if (!R.cLE) { pc = 0x5e309a; continue; } // 5e3096: jg 0x5e309a
        pc = 0x5e3098; continue;
      case 0x5e3098:
        R.edx = ((R.esi >>> 0)) | 0; // 5e3098: mov edx, esi
        pc = 0x5e309a; continue;
      case 0x5e309a:
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 5e309a: sub eax, edx
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 5e309c: xor edx, edx
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5e309e: test eax, eax
        R.edx = ((R.edx & 0xffffff00) | (((R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 5e30a0: setle dl
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 5e30a3: dec edx
        R.edx = (R.logic((R.edx >>> 0) & (R.eax >>> 0), 32)) | 0; // 5e30a4: and edx, eax
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5e30a6: xor eax, eax
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 5e30a8: test ecx, ecx
        R.eax = ((R.eax & 0xffffff00) | (((R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 5e30aa: setle al
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 5e30ad: dec eax
        R.eax = (R.logic((R.eax >>> 0) & (R.ecx >>> 0), 32)) | 0; // 5e30ae: and eax, ecx
        { const p = BigInt((((R.eax >>> 0)) | 0)) * BigInt((((R.edx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.edx = (Number(BigInt.asIntN(32, p))) | 0; } // 5e30b0: imul edx, eax
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 5e30b3: test edx, edx
        if (R.zf) { pc = 0x5e30bf; continue; } // 5e30b5: je 0x5e30bf
        pc = 0x5e30b7; continue;
      case 0x5e30b7:
        R.push(0x1); // 5e30b7: push 1
        R.api('user32.dll!ShowCursor'); // 5e30b9: call dword ptr [0x9671c0]
        pc = 0x5e30bf; continue;
      case 0x5e30bf:
        R.m.w32(((0xaebe10) | 0) >>> 0, 0x1); // 5e30bf: mov dword ptr [0xaebe10], 1
        pc = 0x5e30c9; continue;
      case 0x5e30c9:
        R.edi = (R.pop()) | 0; // 5e30c9: pop edi
        R.esi = (R.pop()) | 0; // 5e30ca: pop esi
        R.ebp = (R.pop()) | 0; // 5e30cb: pop ebp
        R.ebx = (R.pop()) | 0; // 5e30cc: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x20, 32)) | 0; // 5e30cd: add esp, 0x20
        return R.ret(0); // 5e30d0: ret 
      default: throw new Error(`f_5e2eb0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
