// 0x5c5570 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 68d020=0t, 68d0d0=2tc, 77bbe0=2tc, 785790=2tc, 7861e0=2c, 7875e0=1c, 90d130=0, 944c9f=0, 944cf1=1, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5c5570(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5c5570;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x5c5570:
        R.eax = (0) | 0; // 5c5570: mov eax, dword ptr fs:[0]
        R.push(0xffffffff); // 5c5576: push -1
        R.push(0x95a059); // 5c5578: push 0x95a059
        R.push((R.eax >>> 0)); // 5c557d: push eax
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5c557e: mov eax, dword ptr [esp + 0x10]
        /* fs */ // 5c5582: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x2e4, 32)) | 0; // 5c5589: sub esp, 0x2e4
        R.edx = (R.m.u32(((R.eax + 0xc) | 0) >>> 0)) | 0; // 5c558f: mov edx, dword ptr [eax + 0xc]
        R.push((R.esi >>> 0)); // 5c5592: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 5c5593: mov esi, ecx
        R.ecx = (R.m.u32(((R.eax + 0x10) | 0) >>> 0)) | 0; // 5c5595: mov ecx, dword ptr [eax + 0x10]
        R.push((R.edi >>> 0)); // 5c5598: push edi
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 5c5599: cmp edx, ecx
        if (!R.zf) { pc = 0x5c55a2; continue; } // 5c559b: jne 0x5c55a2
        pc = 0x5c559d; continue;
      case 0x5c559d:
        R.edi = (R.m.u32(((R.eax + 0x14) | 0) >>> 0)) | 0; // 5c559d: mov edi, dword ptr [eax + 0x14]
        pc = 0x5c55a4; continue; // 5c55a0: jmp 0x5c55a4
      case 0x5c55a2:
        R.edi = ((R.ecx >>> 0)) | 0; // 5c55a2: mov edi, ecx
        pc = 0x5c55a4; continue;
      case 0x5c55a4:
        R.eax = (R.m.u32(((R.esi + 0x34d4) | 0) >>> 0)) | 0; // 5c55a4: mov eax, dword ptr [esi + 0x34d4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c55aa: test eax, eax
        if (!R.zf) { pc = 0x5c565d; continue; } // 5c55ac: jne 0x5c565d
        pc = 0x5c55b2; continue;
      case 0x5c55b2:
        R.push(0xe); // 5c55b2: push 0xe
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 5c55b4: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5c55b9: add esp, 4
        R.m.w32(((R.esp + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 5c55bc: mov dword ptr [esp + 8], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c55c0: test eax, eax
        R.m.w32(((R.esp + 0x2f4) | 0) >>> 0, 0x0); // 5c55c2: mov dword ptr [esp + 0x2f4], 0
        if (R.zf) { pc = 0x5c55d8; continue; } // 5c55cd: je 0x5c55d8
        pc = 0x5c55cf; continue;
      case 0x5c55cf:
        R.ecx = ((R.eax >>> 0)) | 0; // 5c55cf: mov ecx, eax
        R.call(0x68d020, { n: 0, thisEcx: true, calleeClean: false }); // 5c55d1: call 0x68d020
        pc = 0x5c55da; continue; // 5c55d6: jmp 0x5c55da
      case 0x5c55d8:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5c55d8: xor eax, eax
        pc = 0x5c55da; continue;
      case 0x5c55da:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c55da: test eax, eax
        R.m.w32(((R.esp + 0x2f4) | 0) >>> 0, 0xffffffff); // 5c55dc: mov dword ptr [esp + 0x2f4], 0xffffffff
        R.m.w32(((R.esi + 0x34d4) | 0) >>> 0, (R.eax >>> 0)); // 5c55e7: mov dword ptr [esi + 0x34d4], eax
        if (!R.zf) { pc = 0x5c565d; continue; } // 5c55ed: jne 0x5c565d
        pc = 0x5c55ef; continue;
      case 0x5c55ef:
        R.eax = (((R.esp + 0xec) | 0)) | 0; // 5c55ef: lea eax, [esp + 0xec]
        R.ecx = (((R.esp + 0x1ec) | 0)) | 0; // 5c55f6: lea ecx, [esp + 0x1ec]
        R.push((R.eax >>> 0)); // 5c55fd: push eax
        R.push((R.ecx >>> 0)); // 5c55fe: push ecx
        R.push(0x0); // 5c55ff: push 0
        R.push(0x0); // 5c5601: push 0
        R.push(0x9cd0a0); // 5c5603: push 0x9cd0a0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5c5608: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5c560d: add esp, 0x14
        R.edx = (((R.esp + 0xec) | 0)) | 0; // 5c5610: lea edx, [esp + 0xec]
        R.eax = (((R.esp + 0x1ec) | 0)) | 0; // 5c5617: lea eax, [esp + 0x1ec]
        R.push(0x982); // 5c561e: push 0x982
        R.push((R.edx >>> 0)); // 5c5623: push edx
        R.push((R.eax >>> 0)); // 5c5624: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5c5625: call 0x90d130
        R.push((R.eax >>> 0)); // 5c562a: push eax
        R.push(0x9870e8); // 5c562b: push 0x9870e8
        R.push(0xae24d0); // 5c5630: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5c5635: call 0x944c9f
        R.push(0x0); // 5c563a: push 0
        R.push(0xae24d0); // 5c563c: push 0xae24d0
        R.push(0x9870e0); // 5c5641: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 5c5646: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5c564b: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 5c564e: mov dword ptr [0xb67a34], 0
        pc = 0x5c57ab; continue; // 5c5658: jmp 0x5c57ab
      case 0x5c565d:
        R.ecx = (((R.esp + 0x2fc) | 0)) | 0; // 5c565d: lea ecx, [esp + 0x2fc]
        R.push(0x4); // 5c5664: push 4
        R.push((R.ecx >>> 0)); // 5c5666: push ecx
        R.ecx = (R.m.u32(((R.esi + 0x34d4) | 0) >>> 0)) | 0; // 5c5667: mov ecx, dword ptr [esi + 0x34d4]
        R.call(0x68d0d0, { n: 2, thisEcx: true, calleeClean: true }); // 5c566d: call 0x68d0d0
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 5c5672: test edi, edi
        if (R.zf) { pc = 0x5c57ab; continue; } // 5c5674: je 0x5c57ab
        pc = 0x5c567a; continue;
      case 0x5c567a:
        R.edx = (R.m.u32(((R.esp + 0x2fc) | 0) >>> 0)) | 0; // 5c567a: mov edx, dword ptr [esp + 0x2fc]
        R.sub(R.m.u8(((R.edx + 0x18) | 0) >>> 0), 0x1, 8); // 5c5681: cmp byte ptr [edx + 0x18], 1
        if (!R.zf) { pc = 0x5c57ab; continue; } // 5c5685: jne 0x5c57ab
        pc = 0x5c568b; continue;
      case 0x5c568b:
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 5c568b: mov ecx, dword ptr [0xb7431c]
        R.push((R.edi >>> 0)); // 5c5691: push edi
        R.call(0x7875e0, { n: 1, thisEcx: false, calleeClean: true }); // 5c5692: call 0x7875e0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c5697: test eax, eax
        if (R.zf) { pc = 0x5c57ab; continue; } // 5c5699: je 0x5c57ab
        pc = 0x5c569f; continue;
      case 0x5c569f:
        R.eax = (R.m.u32(((R.esp + 0x2fc) | 0) >>> 0)) | 0; // 5c569f: mov eax, dword ptr [esp + 0x2fc]
        R.m.w8(((R.eax + 0x18) | 0) >>> 0, 0x2); // 5c56a6: mov byte ptr [eax + 0x18], 2
        R.ecx = (R.m.u32(((R.esp + 0x2fc) | 0) >>> 0)) | 0; // 5c56aa: mov ecx, dword ptr [esp + 0x2fc]
        R.edx = (R.m.u32(((R.ecx + 0x10) | 0) >>> 0)) | 0; // 5c56b1: mov edx, dword ptr [ecx + 0x10]
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 5c56b4: mov ecx, dword ptr [0xb7431c]
        R.push((R.edx >>> 0)); // 5c56ba: push edx
        R.call(0x7875e0, { n: 1, thisEcx: false, calleeClean: true }); // 5c56bb: call 0x7875e0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c56c0: test eax, eax
        if (!R.zf) { pc = 0x5c56e2; continue; } // 5c56c2: jne 0x5c56e2
        pc = 0x5c56c4; continue;
      case 0x5c56c4:
        R.eax = (R.m.u32(((R.esp + 0x2fc) | 0) >>> 0)) | 0; // 5c56c4: mov eax, dword ptr [esp + 0x2fc]
        R.ecx = (R.m.u32(((R.eax + 0x14) | 0) >>> 0)) | 0; // 5c56cb: mov ecx, dword ptr [eax + 0x14]
        R.push((R.ecx >>> 0)); // 5c56ce: push ecx
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 5c56cf: mov ecx, dword ptr [0xb7431c]
        R.call(0x7875e0, { n: 1, thisEcx: false, calleeClean: true }); // 5c56d5: call 0x7875e0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c56da: test eax, eax
        if (R.zf) { pc = 0x5c57ab; continue; } // 5c56dc: je 0x5c57ab
        pc = 0x5c56e2; continue;
      case 0x5c56e2:
        R.push(0x0); // 5c56e2: push 0
        R.push(0x6); // 5c56e4: push 6
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 5c56e6: lea ecx, [esp + 0x14]
        R.call(0x77bbe0, { n: 2, thisEcx: true, calleeClean: true }); // 5c56ea: call 0x77bbe0
        R.edx = (R.m.u32(((R.esp + 0x2fc) | 0) >>> 0)) | 0; // 5c56ef: mov edx, dword ptr [esp + 0x2fc]
        R.m.w32(((R.esp + 0x2f4) | 0) >>> 0, 0x1); // 5c56f6: mov dword ptr [esp + 0x2f4], 1
        R.eax = (R.m.u32(((R.edx + 0x10) | 0) >>> 0)) | 0; // 5c5701: mov eax, dword ptr [edx + 0x10]
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5c5704: mov ecx, dword ptr [eax]
        R.push((R.ecx >>> 0)); // 5c5706: push ecx
        R.push(0x0); // 5c5707: push 0
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 5c5709: lea ecx, [esp + 0x14]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 5c570d: call 0x785790
        R.edx = (R.m.u32(((R.esp + 0x2fc) | 0) >>> 0)) | 0; // 5c5712: mov edx, dword ptr [esp + 0x2fc]
        R.eax = (R.m.u32(((R.edx + 0x14) | 0) >>> 0)) | 0; // 5c5719: mov eax, dword ptr [edx + 0x14]
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5c571c: mov ecx, dword ptr [eax]
        R.push((R.ecx >>> 0)); // 5c571e: push ecx
        R.push(0x1); // 5c571f: push 1
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 5c5721: lea ecx, [esp + 0x14]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 5c5725: call 0x785790
        R.edx = (R.m.u32(((R.esp + 0x2fc) | 0) >>> 0)) | 0; // 5c572a: mov edx, dword ptr [esp + 0x2fc]
        R.eax = (R.m.u32(((R.edx + 0xc) | 0) >>> 0)) | 0; // 5c5731: mov eax, dword ptr [edx + 0xc]
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5c5734: mov ecx, dword ptr [eax]
        R.push((R.ecx >>> 0)); // 5c5736: push ecx
        R.push(0x2); // 5c5737: push 2
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 5c5739: lea ecx, [esp + 0x14]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 5c573d: call 0x785790
        R.edx = (R.m.u32(((R.esp + 0x2fc) | 0) >>> 0)) | 0; // 5c5742: mov edx, dword ptr [esp + 0x2fc]
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 5c5749: lea ecx, [esp + 0xc]
        R.eax = (((R.m.u16(((R.edx) | 0) >>> 0)) << 16 >> 16)) | 0; // 5c574d: movsx eax, word ptr [edx]
        R.push((R.eax >>> 0)); // 5c5750: push eax
        R.push(0x3); // 5c5751: push 3
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 5c5753: call 0x785790
        R.edx = (R.m.u32(((R.esp + 0x2fc) | 0) >>> 0)) | 0; // 5c5758: mov edx, dword ptr [esp + 0x2fc]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 5c575f: xor ecx, ecx
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edx + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5c5761: mov cx, word ptr [edx + 2]
        R.push((R.ecx >>> 0)); // 5c5765: push ecx
        R.push(0x4); // 5c5766: push 4
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 5c5768: lea ecx, [esp + 0x14]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 5c576c: call 0x785790
        R.push(0x2); // 5c5771: push 2
        R.push(0x5); // 5c5773: push 5
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 5c5775: lea ecx, [esp + 0x14]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 5c5779: call 0x785790
        R.eax = (R.m.u32(((R.esp + 0x2fc) | 0) >>> 0)) | 0; // 5c577e: mov eax, dword ptr [esp + 0x2fc]
        R.ecx = (R.m.u32(((R.eax + 0x10) | 0) >>> 0)) | 0; // 5c5785: mov ecx, dword ptr [eax + 0x10]
        R.edx = (R.m.u32(((R.eax + 0xc) | 0) >>> 0)) | 0; // 5c5788: mov edx, dword ptr [eax + 0xc]
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 5c578b: cmp edx, ecx
        if (!R.zf) { pc = 0x5c579a; continue; } // 5c578d: jne 0x5c579a
        pc = 0x5c578f; continue;
      case 0x5c578f:
        R.eax = (R.m.u32(((R.eax + 0x14) | 0) >>> 0)) | 0; // 5c578f: mov eax, dword ptr [eax + 0x14]
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 5c5792: lea ecx, [esp + 0xc]
        R.push((R.eax >>> 0)); // 5c5796: push eax
        R.push((R.ecx >>> 0)); // 5c5797: push ecx
        pc = 0x5c57a0; continue; // 5c5798: jmp 0x5c57a0
      case 0x5c579a:
        R.edx = (((R.esp + 0xc) | 0)) | 0; // 5c579a: lea edx, [esp + 0xc]
        R.push((R.ecx >>> 0)); // 5c579e: push ecx
        R.push((R.edx >>> 0)); // 5c579f: push edx
        pc = 0x5c57a0; continue;
      case 0x5c57a0:
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 5c57a0: mov ecx, dword ptr [0xb7431c]
        R.call(0x7861e0, { n: 2, thisEcx: false, calleeClean: true }); // 5c57a6: call 0x7861e0
        pc = 0x5c57ab; continue;
      case 0x5c57ab:
        R.ecx = (R.m.u32(((R.esp + 0x2ec) | 0) >>> 0)) | 0; // 5c57ab: mov ecx, dword ptr [esp + 0x2ec]
        R.edi = (R.pop()) | 0; // 5c57b2: pop edi
        R.esi = (R.pop()) | 0; // 5c57b3: pop esi
        /* fs */ // 5c57b4: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x2f0, 32)) | 0; // 5c57bb: add esp, 0x2f0
        return R.ret(1); // 5c57c1: ret 4
      default: throw new Error(`f_5c5570: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
