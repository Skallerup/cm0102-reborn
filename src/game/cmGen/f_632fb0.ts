// 0x632fb0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 49ee70=1tc, 518640=0t, 518790=0t, 51fc00=1tc, 5223a0=133t, 5e8290=9, 6336c0=0t, 9035a0=1tc, 90d130=0, 944c9f=0, 944cf1=1, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_632fb0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x632fb0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x632fb0:
        R.push(0xffffffff); // 632fb0: push -1
        R.push(0x95b2e9); // 632fb2: push 0x95b2e9
        R.eax = (0) | 0; // 632fb7: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 632fbd: push eax
        /* fs */ // 632fbe: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x208, 32)) | 0; // 632fc5: sub esp, 0x208
        R.push((R.ebx >>> 0)); // 632fcb: push ebx
        R.push((R.esi >>> 0)); // 632fcc: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 632fcd: mov esi, ecx
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.esi >>> 0)); // 632fcf: mov dword ptr [esp + 0xc], esi
        R.call(0x518640, { n: 0, thisEcx: true, calleeClean: false }); // 632fd3: call 0x518640
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x220) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 632fd8: mov ax, word ptr [esp + 0x220]
        R.ecx = (R.m.u32(((R.esp + 0x224) | 0) >>> 0)) | 0; // 632fe0: mov ecx, dword ptr [esp + 0x224]
        R.m.w16(((R.esi + 0x40) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 632fe7: mov word ptr [esi + 0x40], ax
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 632feb: xor ebx, ebx
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 632fed: mov dword ptr [esi + 4], ecx
        R.eax = ((R.eax & 0xffffff00) | (((0x3) & 0xff) << 0)) | 0; // 632ff0: mov al, 3
        R.push(0x1); // 632ff2: push 1
        R.ecx = ((R.esi >>> 0)) | 0; // 632ff4: mov ecx, esi
        R.m.w32(((R.esp + 0x21c) | 0) >>> 0, (R.ebx >>> 0)); // 632ff6: mov dword ptr [esp + 0x21c], ebx
        R.m.w32(((R.esi) | 0) >>> 0, 0x96bb8c); // 632ffd: mov dword ptr [esi], 0x96bb8c
        R.m.w8(((R.esi + 0xab) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 633003: mov byte ptr [esi + 0xab], bl
        R.m.w8(((R.esi + 0x44) | 0) >>> 0, 0xff); // 633009: mov byte ptr [esi + 0x44], 0xff
        R.m.w32(((R.esi + 0x30) | 0) >>> 0, 0xffffffff); // 63300d: mov dword ptr [esi + 0x30], 0xffffffff
        R.m.w32(((R.esi + 0x2c) | 0) >>> 0, (R.ebx >>> 0)); // 633014: mov dword ptr [esi + 0x2c], ebx
        R.m.w8(((R.esi + 0x42) | 0) >>> 0, 0x2); // 633017: mov byte ptr [esi + 0x42], 2
        R.m.w8(((R.esi + 0x52) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 63301b: mov byte ptr [esi + 0x52], al
        R.m.w8(((R.esi + 0x49) | 0) >>> 0, 0x7); // 63301e: mov byte ptr [esi + 0x49], 7
        R.m.w8(((R.esi + 0x4a) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 633022: mov byte ptr [esi + 0x4a], al
        R.m.w32(((R.esi + 0xb2) | 0) >>> 0, (R.ebx >>> 0)); // 633025: mov dword ptr [esi + 0xb2], ebx
        R.m.w8(((R.esi + 0x50) | 0) >>> 0, 0x1); // 63302b: mov byte ptr [esi + 0x50], 1
        R.m.w8(((R.esi + 0xb1) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 63302f: mov byte ptr [esi + 0xb1], bl
        R.call(0x51fc00, { n: 1, thisEcx: true, calleeClean: true }); // 633035: call 0x51fc00
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 63303a: test eax, eax
        if (!R.zf) { pc = 0x633176; continue; } // 63303c: jne 0x633176
        pc = 0x633042; continue;
      case 0x633042:
        R.ecx = (R.m.u32(((0xde1f58) | 0) >>> 0)) | 0; // 633042: mov ecx, dword ptr [0xde1f58]
        R.sub((R.ecx >>> 0), (R.ebx >>> 0), 32); // 633048: cmp ecx, ebx
        if (R.zf) { pc = 0x633052; continue; } // 63304a: je 0x633052
        pc = 0x63304c; continue;
      case 0x63304c:
        R.push((R.ebx >>> 0)); // 63304c: push ebx
        R.call(0x9035a0, { n: 1, thisEcx: true, calleeClean: true }); // 63304d: call 0x9035a0
        pc = 0x633052; continue;
      case 0x633052:
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 633052: mov edx, dword ptr [esi]
        R.eax = (((R.esi + 0x3a) | 0)) | 0; // 633054: lea eax, [esi + 0x3a]
        R.push((R.ebx >>> 0)); // 633057: push ebx
        R.ecx = (((R.esi + 0x3c) | 0)) | 0; // 633058: lea ecx, [esi + 0x3c]
        R.push((R.eax >>> 0)); // 63305b: push eax
        R.push((R.ecx >>> 0)); // 63305c: push ecx
        R.push(0xffffffff); // 63305d: push -1
        R.ecx = ((R.esi >>> 0)) | 0; // 63305f: mov ecx, esi
        R.callInd(R.m.u32(((R.edx + 0x3c) | 0) >>> 0)); // 633061: call dword ptr [edx + 0x3c]
        R.ecx = ((R.esi >>> 0)) | 0; // 633064: mov ecx, esi
        R.m.w32(((R.esi + 0xa3) | 0) >>> 0, (R.eax >>> 0)); // 633066: mov dword ptr [esi + 0xa3], eax
        R.call(0x6336c0, { n: 0, thisEcx: true, calleeClean: false }); // 63306c: call 0x6336c0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 633071: test eax, eax
        if (!R.zf) { pc = 0x6330a5; continue; } // 633073: jne 0x6330a5
        pc = 0x633075; continue;
      case 0x633075:
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 633075: lea edx, [esp + 0x10]
        R.eax = (((R.esp + 0x110) | 0)) | 0; // 633079: lea eax, [esp + 0x110]
        R.push((R.edx >>> 0)); // 633080: push edx
        R.push((R.eax >>> 0)); // 633081: push eax
        R.push((R.ebx >>> 0)); // 633082: push ebx
        R.push((R.ebx >>> 0)); // 633083: push ebx
        R.push(0x9e9e14); // 633084: push 0x9e9e14
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 633089: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 63308e: add esp, 0x14
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 633091: lea ecx, [esp + 0x10]
        R.edx = (((R.esp + 0x110) | 0)) | 0; // 633095: lea edx, [esp + 0x110]
        R.push(0x60); // 63309c: push 0x60
        R.push((R.ecx >>> 0)); // 63309e: push ecx
        R.push((R.edx >>> 0)); // 63309f: push edx
        pc = 0x63313f; continue; // 6330a0: jmp 0x63313f
      case 0x6330a5:
        R.ecx = ((R.esi >>> 0)) | 0; // 6330a5: mov ecx, esi
        R.call(0x518790, { n: 0, thisEcx: true, calleeClean: false }); // 6330a7: call 0x518790
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6330ac: test eax, eax
        if (!R.zf) { pc = 0x6330dd; continue; } // 6330ae: jne 0x6330dd
        pc = 0x6330b0; continue;
      case 0x6330b0:
        R.eax = (((R.esp + 0x110) | 0)) | 0; // 6330b0: lea eax, [esp + 0x110]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 6330b7: lea ecx, [esp + 0x10]
        R.push((R.eax >>> 0)); // 6330bb: push eax
        R.push((R.ecx >>> 0)); // 6330bc: push ecx
        R.push((R.ebx >>> 0)); // 6330bd: push ebx
        R.push((R.ebx >>> 0)); // 6330be: push ebx
        R.push(0x9e9e14); // 6330bf: push 0x9e9e14
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 6330c4: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 6330c9: add esp, 0x14
        R.edx = (((R.esp + 0x110) | 0)) | 0; // 6330cc: lea edx, [esp + 0x110]
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 6330d3: lea eax, [esp + 0x10]
        R.push(0x67); // 6330d7: push 0x67
        R.push((R.edx >>> 0)); // 6330d9: push edx
        R.push((R.eax >>> 0)); // 6330da: push eax
        pc = 0x63313f; continue; // 6330db: jmp 0x63313f
      case 0x6330dd:
        R.push(0x5ce); // 6330dd: push 0x5ce
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 6330e2: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6330e7: add esp, 4
        R.m.w32(((R.esp + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 6330ea: mov dword ptr [esp + 8], eax
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 6330ee: cmp eax, ebx
        R.m.w8(((R.esp + 0x218) | 0) >>> 0, 0x1); // 6330f0: mov byte ptr [esp + 0x218], 1
        if (R.zf) { pc = 0x633104; continue; } // 6330f8: je 0x633104
        pc = 0x6330fa; continue;
      case 0x6330fa:
        R.push((R.esi >>> 0)); // 6330fa: push esi
        R.ecx = ((R.eax >>> 0)) | 0; // 6330fb: mov ecx, eax
        R.call(0x49ee70, { n: 1, thisEcx: true, calleeClean: true }); // 6330fd: call 0x49ee70
        pc = 0x633106; continue; // 633102: jmp 0x633106
      case 0x633104:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 633104: xor eax, eax
        pc = 0x633106; continue;
      case 0x633106:
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 633106: cmp eax, ebx
        R.m.w8(((R.esp + 0x218) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 633108: mov byte ptr [esp + 0x218], bl
        R.m.w32(((R.esi + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 63310f: mov dword ptr [esi + 8], eax
        if (!R.zf) { pc = 0x63316f; continue; } // 633112: jne 0x63316f
        pc = 0x633114; continue;
      case 0x633114:
        R.ecx = (((R.esp + 0x110) | 0)) | 0; // 633114: lea ecx, [esp + 0x110]
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 63311b: lea edx, [esp + 0x10]
        R.push((R.ecx >>> 0)); // 63311f: push ecx
        R.push((R.edx >>> 0)); // 633120: push edx
        R.push((R.ebx >>> 0)); // 633121: push ebx
        R.push((R.ebx >>> 0)); // 633122: push ebx
        R.push(0x9e9e14); // 633123: push 0x9e9e14
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 633128: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 63312d: add esp, 0x14
        R.eax = (((R.esp + 0x110) | 0)) | 0; // 633130: lea eax, [esp + 0x110]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 633137: lea ecx, [esp + 0x10]
        R.push(0x6e); // 63313b: push 0x6e
        R.push((R.eax >>> 0)); // 63313d: push eax
        R.push((R.ecx >>> 0)); // 63313e: push ecx
        pc = 0x63313f; continue;
      case 0x63313f:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 63313f: call 0x90d130
        R.push((R.eax >>> 0)); // 633144: push eax
        R.push(0x9870e8); // 633145: push 0x9870e8
        R.push(0xae24d0); // 63314a: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 63314f: call 0x944c9f
        R.push((R.ebx >>> 0)); // 633154: push ebx
        R.push(0xae24d0); // 633155: push 0xae24d0
        R.push(0x9870e0); // 63315a: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 63315f: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 633164: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 633167: mov dword ptr [0xb67a34], ebx
        pc = 0x633176; continue; // 63316d: jmp 0x633176
      case 0x63316f:
        R.ecx = ((R.esi >>> 0)) | 0; // 63316f: mov ecx, esi
        R.call(0x5223a0, { n: 133, thisEcx: true, calleeClean: false }); // 633171: call 0x5223a0
        pc = 0x633176; continue;
      case 0x633176:
        R.ecx = (R.m.u32(((R.esp + 0x210) | 0) >>> 0)) | 0; // 633176: mov ecx, dword ptr [esp + 0x210]
        R.eax = ((R.esi >>> 0)) | 0; // 63317d: mov eax, esi
        R.esi = (R.pop()) | 0; // 63317f: pop esi
        R.ebx = (R.pop()) | 0; // 633180: pop ebx
        /* fs */ // 633181: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x214, 32)) | 0; // 633188: add esp, 0x214
        return R.ret(2); // 63318e: ret 8
      default: throw new Error(`f_632fb0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
