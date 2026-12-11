// 0x91df90 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 49ee70=1tc, 5e8290=9, 682200=0t, 687b10=1tc, 90d130=0, 91ec00=0t, 91ecf0=0t, 91fa80=0t, 91ff30=0t, 944c9f=0, 944cf1=1, 944cff=5t, 944e46=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_91df90(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x91df90;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x91df90:
        R.push(0xffffffff); // 91df90: push -1
        R.push(0x965ab9); // 91df92: push 0x965ab9
        R.eax = (0) | 0; // 91df97: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 91df9d: push eax
        /* fs */ // 91df9e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x208, 32)) | 0; // 91dfa5: sub esp, 0x208
        R.push((R.ebx >>> 0)); // 91dfab: push ebx
        R.push((R.esi >>> 0)); // 91dfac: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 91dfad: mov esi, ecx
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.esi >>> 0)); // 91dfaf: mov dword ptr [esp + 0xc], esi
        R.call(0x682200, { n: 0, thisEcx: true, calleeClean: false }); // 91dfb3: call 0x682200
        R.eax = (R.m.u32(((R.esp + 0x220) | 0) >>> 0)) | 0; // 91dfb8: mov eax, dword ptr [esp + 0x220]
        R.ecx = (R.m.u32(((R.esp + 0x224) | 0) >>> 0)) | 0; // 91dfbf: mov ecx, dword ptr [esp + 0x224]
        R.m.w32(((R.esi) | 0) >>> 0, 0x970d78); // 91dfc6: mov dword ptr [esi], 0x970d78
        R.m.w16(((R.esi + 0x40) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 91dfcc: mov word ptr [esi + 0x40], ax
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 91dfd0: mov dword ptr [esi + 4], ecx
        R.m.w8(((R.esi + 0x42) | 0) >>> 0, 0x4); // 91dfd3: mov byte ptr [esi + 0x42], 4
        R.edx = (R.m.u32(((0x9cf774) | 0) >>> 0)) | 0; // 91dfd7: mov edx, dword ptr [0x9cf774]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 91dfdd: xor ebx, ebx
        R.m.w32(((R.esi + 0x1c) | 0) >>> 0, (R.edx >>> 0)); // 91dfdf: mov dword ptr [esi + 0x1c], edx
        R.ecx = (R.m.u32(((0x9cf778) | 0) >>> 0)) | 0; // 91dfe2: mov ecx, dword ptr [0x9cf778]
        R.edx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 91dfe8: movsx edx, ax
        R.edx = (R.sub((R.edx >>> 0), 0x7d0, 32)) | 0; // 91dfeb: sub edx, 0x7d0
        R.m.w32(((R.esp + 0x218) | 0) >>> 0, (R.ebx >>> 0)); // 91dff1: mov dword ptr [esp + 0x218], ebx
        R.edx = (R.logic((R.edx >>> 0) & 0x80000003, 32)) | 0; // 91dff8: and edx, 0x80000003
        R.m.w32(((R.esi + 0x20) | 0) >>> 0, (R.ecx >>> 0)); // 91dffe: mov dword ptr [esi + 0x20], ecx
        R.m.w8(((R.esi + 0x50) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 91e001: mov byte ptr [esi + 0x50], bl
        if (!R.sf) { pc = 0x91e00b; continue; } // 91e004: jns 0x91e00b
        pc = 0x91e006; continue;
      case 0x91e006:
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 91e006: dec edx
        R.edx = (R.logic((R.edx >>> 0) | 0xfffffffc, 32)) | 0; // 91e007: or edx, 0xfffffffc
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 91e00a: inc edx
        pc = 0x91e00b; continue;
      case 0x91e00b:
        R.sub((R.edx >>> 0), 0x1, 32); // 91e00b: cmp edx, 1
        if (!R.zf) { pc = 0x91e015; continue; } // 91e00e: jne 0x91e015
        pc = 0x91e010; continue;
      case 0x91e010:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 91e010: dec eax
        R.m.w16(((R.esi + 0x40) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 91e011: mov word ptr [esi + 0x40], ax
        pc = 0x91e015; continue;
      case 0x91e015:
        R.eax = (((R.m.u16(((R.esi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 91e015: movsx eax, word ptr [esi + 0x40]
        R.eax = (R.sub((R.eax >>> 0), 0x7d0, 32)) | 0; // 91e019: sub eax, 0x7d0
        R.eax = (R.logic((R.eax >>> 0) & 0x80000003, 32)) | 0; // 91e01e: and eax, 0x80000003
        if (!R.sf) { pc = 0x91e02a; continue; } // 91e023: jns 0x91e02a
        pc = 0x91e025; continue;
      case 0x91e025:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 91e025: dec eax
        R.eax = (R.logic((R.eax >>> 0) | 0xfffffffc, 32)) | 0; // 91e026: or eax, 0xfffffffc
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 91e029: inc eax
        pc = 0x91e02a; continue;
      case 0x91e02a:
        if (R.zf) { pc = 0x91e049; continue; } // 91e02a: je 0x91e049
        pc = 0x91e02c; continue;
      case 0x91e02c:
        R.m.w16(((R.esi + 0x40) | 0) >>> 0, R.incdec(R.m.u16(((R.esi + 0x40) | 0) >>> 0), 1, 16)); // 91e02c: inc word ptr [esi + 0x40]
        R.ecx = (((R.m.u16(((R.esi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 91e030: movsx ecx, word ptr [esi + 0x40]
        R.ecx = (R.sub((R.ecx >>> 0), 0x7d0, 32)) | 0; // 91e034: sub ecx, 0x7d0
        R.ecx = (R.logic((R.ecx >>> 0) & 0x80000003, 32)) | 0; // 91e03a: and ecx, 0x80000003
        if (!R.sf) { pc = 0x91e047; continue; } // 91e040: jns 0x91e047
        pc = 0x91e042; continue;
      case 0x91e042:
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 91e042: dec ecx
        R.ecx = (R.logic((R.ecx >>> 0) | 0xfffffffc, 32)) | 0; // 91e043: or ecx, 0xfffffffc
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 91e046: inc ecx
        pc = 0x91e047; continue;
      case 0x91e047:
        if (!R.zf) { pc = 0x91e02c; continue; } // 91e047: jne 0x91e02c
        pc = 0x91e049; continue;
      case 0x91e049:
        R.push(0x1); // 91e049: push 1
        R.ecx = ((R.esi >>> 0)) | 0; // 91e04b: mov ecx, esi
        R.m.w32(((R.esi + 0x45) | 0) >>> 0, (R.ebx >>> 0)); // 91e04d: mov dword ptr [esi + 0x45], ebx
        R.m.w8(((R.esi + 0x51) | 0) >>> 0, 0xa); // 91e050: mov byte ptr [esi + 0x51], 0xa
        R.call(0x687b10, { n: 1, thisEcx: true, calleeClean: true }); // 91e054: call 0x687b10
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 91e059: test eax, eax
        if (!R.zf) { pc = 0x91e1a5; continue; } // 91e05b: jne 0x91e1a5
        pc = 0x91e061; continue;
      case 0x91e061:
        R.ecx = ((R.esi >>> 0)) | 0; // 91e061: mov ecx, esi
        R.m.w16(((R.esi + 0xd9) | 0) >>> 0, 0x28); // 91e063: mov word ptr [esi + 0xd9], 0x28
        R.call(0x91fa80, { n: 0, thisEcx: true, calleeClean: false }); // 91e06c: call 0x91fa80
        R.push(0x5ce); // 91e071: push 0x5ce
        R.m.w32(((R.esi + 0x2c) | 0) >>> 0, 0x3); // 91e076: mov dword ptr [esi + 0x2c], 3
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 91e07d: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 91e082: add esp, 4
        R.m.w32(((R.esp + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 91e085: mov dword ptr [esp + 8], eax
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 91e089: cmp eax, ebx
        R.m.w8(((R.esp + 0x218) | 0) >>> 0, 0x1); // 91e08b: mov byte ptr [esp + 0x218], 1
        if (R.zf) { pc = 0x91e09f; continue; } // 91e093: je 0x91e09f
        pc = 0x91e095; continue;
      case 0x91e095:
        R.push((R.esi >>> 0)); // 91e095: push esi
        R.ecx = ((R.eax >>> 0)) | 0; // 91e096: mov ecx, eax
        R.call(0x49ee70, { n: 1, thisEcx: true, calleeClean: true }); // 91e098: call 0x49ee70
        pc = 0x91e0a1; continue; // 91e09d: jmp 0x91e0a1
      case 0x91e09f:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 91e09f: xor eax, eax
        pc = 0x91e0a1; continue;
      case 0x91e0a1:
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 91e0a1: cmp eax, ebx
        R.m.w8(((R.esp + 0x218) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 91e0a3: mov byte ptr [esp + 0x218], bl
        R.m.w32(((R.esi + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 91e0aa: mov dword ptr [esi + 8], eax
        if (!R.zf) { pc = 0x91e0de; continue; } // 91e0ad: jne 0x91e0de
        pc = 0x91e0af; continue;
      case 0x91e0af:
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 91e0af: lea edx, [esp + 0x10]
        R.eax = (((R.esp + 0x110) | 0)) | 0; // 91e0b3: lea eax, [esp + 0x110]
        R.push((R.edx >>> 0)); // 91e0ba: push edx
        R.push((R.eax >>> 0)); // 91e0bb: push eax
        R.push((R.ebx >>> 0)); // 91e0bc: push ebx
        R.push((R.ebx >>> 0)); // 91e0bd: push ebx
        R.push(0xad4afc); // 91e0be: push 0xad4afc
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 91e0c3: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 91e0c8: add esp, 0x14
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 91e0cb: lea ecx, [esp + 0x10]
        R.edx = (((R.esp + 0x110) | 0)) | 0; // 91e0cf: lea edx, [esp + 0x110]
        R.push(0x63); // 91e0d6: push 0x63
        R.push((R.ecx >>> 0)); // 91e0d8: push ecx
        pc = 0x91e176; continue; // 91e0d9: jmp 0x91e176
      case 0x91e0de:
        R.ecx = ((R.esi >>> 0)) | 0; // 91e0de: mov ecx, esi
        R.call(0x91ff30, { n: 0, thisEcx: true, calleeClean: false }); // 91e0e0: call 0x91ff30
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 91e0e5: or eax, 0xffffffff
        R.m.w8(((R.esi + 0x44) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 91e0e8: mov byte ptr [esi + 0x44], al
        R.m.w32(((R.esi + 0x30) | 0) >>> 0, (R.eax >>> 0)); // 91e0eb: mov dword ptr [esi + 0x30], eax
        R.eax = (R.m.u32(((R.esi + 0x2c) | 0) >>> 0)) | 0; // 91e0ee: mov eax, dword ptr [esi + 0x2c]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 91e0f1: cmp eax, ebx
        if (R.cLE) { pc = 0x91e106; continue; } // 91e0f3: jle 0x91e106
        pc = 0x91e0f5; continue;
      case 0x91e0f5:
        R.eax = (R.shl((R.eax >>> 0), 0x2, 32)) | 0; // 91e0f5: shl eax, 2
        R.push((R.eax >>> 0)); // 91e0f8: push eax
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 91e0f9: call 0x944e46
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 91e0fe: add esp, 4
        R.m.w32(((R.esi + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 91e101: mov dword ptr [esi + 0xc], eax
        pc = 0x91e109; continue; // 91e104: jmp 0x91e109
      case 0x91e106:
        R.m.w32(((R.esi + 0xc) | 0) >>> 0, (R.ebx >>> 0)); // 91e106: mov dword ptr [esi + 0xc], ebx
        pc = 0x91e109; continue;
      case 0x91e109:
        R.ecx = ((R.esi >>> 0)) | 0; // 91e109: mov ecx, esi
        R.call(0x91ecf0, { n: 0, thisEcx: true, calleeClean: false }); // 91e10b: call 0x91ecf0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 91e110: test eax, eax
        if (!R.zf) { pc = 0x91e141; continue; } // 91e112: jne 0x91e141
        pc = 0x91e114; continue;
      case 0x91e114:
        R.ecx = (((R.esp + 0x110) | 0)) | 0; // 91e114: lea ecx, [esp + 0x110]
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 91e11b: lea edx, [esp + 0x10]
        R.push((R.ecx >>> 0)); // 91e11f: push ecx
        R.push((R.edx >>> 0)); // 91e120: push edx
        R.push((R.ebx >>> 0)); // 91e121: push ebx
        R.push((R.ebx >>> 0)); // 91e122: push ebx
        R.push(0xad4afc); // 91e123: push 0xad4afc
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 91e128: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 91e12d: add esp, 0x14
        R.eax = (((R.esp + 0x110) | 0)) | 0; // 91e130: lea eax, [esp + 0x110]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 91e137: lea ecx, [esp + 0x10]
        R.push(0x75); // 91e13b: push 0x75
        R.push((R.eax >>> 0)); // 91e13d: push eax
        R.push((R.ecx >>> 0)); // 91e13e: push ecx
        pc = 0x91e177; continue; // 91e13f: jmp 0x91e177
      case 0x91e141:
        R.ecx = ((R.esi >>> 0)) | 0; // 91e141: mov ecx, esi
        R.call(0x91ec00, { n: 0, thisEcx: true, calleeClean: false }); // 91e143: call 0x91ec00
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 91e148: test eax, eax
        if (!R.zf) { pc = 0x91e1a5; continue; } // 91e14a: jne 0x91e1a5
        pc = 0x91e14c; continue;
      case 0x91e14c:
        R.edx = (((R.esp + 0x110) | 0)) | 0; // 91e14c: lea edx, [esp + 0x110]
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 91e153: lea eax, [esp + 0x10]
        R.push((R.edx >>> 0)); // 91e157: push edx
        R.push((R.eax >>> 0)); // 91e158: push eax
        R.push((R.ebx >>> 0)); // 91e159: push ebx
        R.push((R.ebx >>> 0)); // 91e15a: push ebx
        R.push(0xad4afc); // 91e15b: push 0xad4afc
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 91e160: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 91e165: add esp, 0x14
        R.ecx = (((R.esp + 0x110) | 0)) | 0; // 91e168: lea ecx, [esp + 0x110]
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 91e16f: lea edx, [esp + 0x10]
        R.push(0x7c); // 91e173: push 0x7c
        R.push((R.ecx >>> 0)); // 91e175: push ecx
        pc = 0x91e176; continue;
      case 0x91e176:
        R.push((R.edx >>> 0)); // 91e176: push edx
        pc = 0x91e177; continue;
      case 0x91e177:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 91e177: call 0x90d130
        R.push((R.eax >>> 0)); // 91e17c: push eax
        R.push(0x9870e8); // 91e17d: push 0x9870e8
        R.push(0xae24d0); // 91e182: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 91e187: call 0x944c9f
        R.push((R.ebx >>> 0)); // 91e18c: push ebx
        R.push(0xae24d0); // 91e18d: push 0xae24d0
        R.push(0x9870e0); // 91e192: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 91e197: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 91e19c: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 91e19f: mov dword ptr [0xb67a34], ebx
        pc = 0x91e1a5; continue;
      case 0x91e1a5:
        R.ecx = (R.m.u32(((R.esp + 0x210) | 0) >>> 0)) | 0; // 91e1a5: mov ecx, dword ptr [esp + 0x210]
        R.eax = ((R.esi >>> 0)) | 0; // 91e1ac: mov eax, esi
        R.esi = (R.pop()) | 0; // 91e1ae: pop esi
        R.ebx = (R.pop()) | 0; // 91e1af: pop ebx
        /* fs */ // 91e1b0: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x214, 32)) | 0; // 91e1b7: add esp, 0x214
        return R.ret(2); // 91e1bd: ret 8
      default: throw new Error(`f_91df90: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
