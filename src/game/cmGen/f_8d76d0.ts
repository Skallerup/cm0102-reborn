// 0x8d76d0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4cf5a0=1tc, 77bbe0=2tc, 785790=2tc, 7861e0=2c, 8d1130=4tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_8d76d0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x8d76d0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x8d76d0:
        R.eax = (0) | 0; // 8d76d0: mov eax, dword ptr fs:[0]
        R.push(0xffffffff); // 8d76d6: push -1
        R.push(0x9643ab); // 8d76d8: push 0x9643ab
        R.push((R.eax >>> 0)); // 8d76dd: push eax
        /* fs */ // 8d76de: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x158, 32)) | 0; // 8d76e5: sub esp, 0x158
        R.push((R.ebx >>> 0)); // 8d76eb: push ebx
        R.push((R.ebp >>> 0)); // 8d76ec: push ebp
        R.push((R.esi >>> 0)); // 8d76ed: push esi
        R.esi = (R.m.u32(((R.esp + 0x174) | 0) >>> 0)) | 0; // 8d76ee: mov esi, dword ptr [esp + 0x174]
        R.ebx = ((R.ecx >>> 0)) | 0; // 8d76f5: mov ebx, ecx
        R.push((R.edi >>> 0)); // 8d76f7: push edi
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 8d76f8: mov eax, dword ptr [esi + 0xc]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 8d76fb: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 8d76fe: lea eax, [eax + ecx*2]
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8d7701: mov ecx, dword ptr [0xae1050]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8d7707: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8d770a: mov eax, dword ptr [0xae23bc]
        R.edi = (((R.eax + R.edx * 2) | 0)) | 0; // 8d770f: lea edi, [eax + edx*2]
        R.push((R.edi >>> 0)); // 8d7712: push edi
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 8d7713: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8d7718: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 8d771a: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x8d7744; continue; } // 8d771f: je 0x8d7744
        pc = 0x8d7721; continue;
      case 0x8d7721:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8d7721: mov cl, byte ptr [eax + 0x35]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) & 0x3f, 8)) & 0xff) << 0)) | 0; // 8d7724: and cl, 0x3f
        R.sub(((R.ecx >>> 0) & 0xff), 0x5, 8); // 8d7727: cmp cl, 5
        if (R.zf) { pc = 0x8d7744; continue; } // 8d772a: je 0x8d7744
        pc = 0x8d772c; continue;
      case 0x8d772c:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 8d772c: mov eax, dword ptr [eax + 4]
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8d772f: mov ecx, dword ptr [0xae23b4]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 8d7735: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 8d7738: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8d773b: add edx, eax
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8d773d: add ecx, eax
        R.ebp = (((R.ecx + R.edx * 4) | 0)) | 0; // 8d773f: lea ebp, [ecx + edx*4]
        pc = 0x8d7746; continue; // 8d7742: jmp 0x8d7746
      case 0x8d7744:
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 8d7744: xor ebp, ebp
        pc = 0x8d7746; continue;
      case 0x8d7746:
        R.edx = (((R.esp + 0xf0) | 0)) | 0; // 8d7746: lea edx, [esp + 0xf0]
        R.push(0x1e); // 8d774d: push 0x1e
        R.push((R.edx >>> 0)); // 8d774f: push edx
        R.push(0x2d); // 8d7750: push 0x2d
        R.push((R.esi >>> 0)); // 8d7752: push esi
        R.ecx = ((R.ebx >>> 0)) | 0; // 8d7753: mov ecx, ebx
        R.call(0x8d1130, { n: 4, thisEcx: true, calleeClean: true }); // 8d7755: call 0x8d1130
        R.push(0x0); // 8d775a: push 0
        R.push(0xfa3); // 8d775c: push 0xfa3
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 8d7761: lea ecx, [esp + 0x18]
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 8d7765: mov bl, al
        R.call(0x77bbe0, { n: 2, thisEcx: true, calleeClean: true }); // 8d7767: call 0x77bbe0
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 8d776c: mov eax, dword ptr [edi]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 8d776e: lea ecx, [esp + 0x10]
        R.push((R.eax >>> 0)); // 8d7772: push eax
        R.push(0x0); // 8d7773: push 0
        R.m.w32(((R.esp + 0x178) | 0) >>> 0, 0x0); // 8d7775: mov dword ptr [esp + 0x178], 0
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8d7780: call 0x785790
        R.ecx = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 8d7785: mov ecx, dword ptr [edi + 4]
        R.edx = (R.m.u32(((R.ecx + 0x33) | 0) >>> 0)) | 0; // 8d7788: mov edx, dword ptr [ecx + 0x33]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 8d778b: lea ecx, [esp + 0x10]
        R.push((R.edx >>> 0)); // 8d778f: push edx
        R.push(0x1); // 8d7790: push 1
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8d7792: call 0x785790
        R.eax = (R.m.u32(((R.edi + 0x8) | 0) >>> 0)) | 0; // 8d7797: mov eax, dword ptr [edi + 8]
        R.ecx = (R.m.u32(((R.eax + 0x33) | 0) >>> 0)) | 0; // 8d779a: mov ecx, dword ptr [eax + 0x33]
        R.push((R.ecx >>> 0)); // 8d779d: push ecx
        R.push(0x2); // 8d779e: push 2
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 8d77a0: lea ecx, [esp + 0x18]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8d77a4: call 0x785790
        R.edx = (R.m.u32(((R.edi + 0xc) | 0) >>> 0)) | 0; // 8d77a9: mov edx, dword ptr [edi + 0xc]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 8d77ac: lea ecx, [esp + 0x10]
        R.eax = (R.m.u32(((R.edx + 0x33) | 0) >>> 0)) | 0; // 8d77b0: mov eax, dword ptr [edx + 0x33]
        R.push((R.eax >>> 0)); // 8d77b3: push eax
        R.push(0x3); // 8d77b4: push 3
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8d77b6: call 0x785790
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 8d77bb: test ebp, ebp
        if (R.zf) { pc = 0x8d77c4; continue; } // 8d77bd: je 0x8d77c4
        pc = 0x8d77bf; continue;
      case 0x8d77bf:
        R.ebp = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 8d77bf: mov ebp, dword ptr [ebp]
        pc = 0x8d77c7; continue; // 8d77c2: jmp 0x8d77c7
      case 0x8d77c4:
        R.ebp = (R.logic((R.ebp >>> 0) | 0xffffffff, 32)) | 0; // 8d77c4: or ebp, 0xffffffff
        pc = 0x8d77c7; continue;
      case 0x8d77c7:
        R.push((R.ebp >>> 0)); // 8d77c7: push ebp
        R.push(0x4); // 8d77c8: push 4
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 8d77ca: lea ecx, [esp + 0x18]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8d77ce: call 0x785790
        R.ecx = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 8d77d3: mov ecx, dword ptr [esi + 8]
        R.push((R.ecx >>> 0)); // 8d77d6: push ecx
        R.push(0x5); // 8d77d7: push 5
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 8d77d9: lea ecx, [esp + 0x18]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8d77dd: call 0x785790
        R.edx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8d77e2: mov edx, dword ptr [esi + 4]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 8d77e5: lea ecx, [esp + 0x10]
        R.push((R.edx >>> 0)); // 8d77e9: push edx
        R.push(0x6); // 8d77ea: push 6
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8d77ec: call 0x785790
        R.eax = (R.m.u32(((R.esi + 0x20) | 0) >>> 0)) | 0; // 8d77f1: mov eax, dword ptr [esi + 0x20]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 8d77f4: lea ecx, [esp + 0x10]
        R.push((R.eax >>> 0)); // 8d77f8: push eax
        R.push(0x7); // 8d77f9: push 7
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8d77fb: call 0x785790
        R.ecx = (R.m.u32(((R.esi + 0x24) | 0) >>> 0)) | 0; // 8d7800: mov ecx, dword ptr [esi + 0x24]
        R.push((R.ecx >>> 0)); // 8d7803: push ecx
        R.push(0x8); // 8d7804: push 8
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 8d7806: lea ecx, [esp + 0x18]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8d780a: call 0x785790
        R.edx = (((R.m.u8(((R.esi + 0x1f) | 0) >>> 0)) << 24 >> 24)) | 0; // 8d780f: movsx edx, byte ptr [esi + 0x1f]
        R.push((R.edx >>> 0)); // 8d7813: push edx
        R.push(0x9); // 8d7814: push 9
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 8d7816: lea ecx, [esp + 0x18]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8d781a: call 0x785790
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 8d781f: test bl, bl
        if (R.cLE) { pc = 0x8d7846; continue; } // 8d7821: jle 0x8d7846
        pc = 0x8d7823; continue;
      case 0x8d7823:
        R.esi = (((R.esp + 0xf0) | 0)) | 0; // 8d7823: lea esi, [esp + 0xf0]
        R.edi = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 8d782a: movsx edi, bl
        pc = 0x8d782d; continue;
      case 0x8d782d:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8d782d: mov eax, dword ptr [esi]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 8d782f: lea ecx, [esp + 0x10]
        R.push((R.eax >>> 0)); // 8d7833: push eax
        R.push((R.ecx >>> 0)); // 8d7834: push ecx
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 8d7835: mov ecx, dword ptr [0xb7431c]
        R.call(0x7861e0, { n: 2, thisEcx: false, calleeClean: true }); // 8d783b: call 0x7861e0
        R.esi = (R.add((R.esi >>> 0), 0x4, 32)) | 0; // 8d7840: add esi, 4
        R.edi = (R.incdec((R.edi >>> 0), -1, 32)) | 0; // 8d7843: dec edi
        if (!R.zf) { pc = 0x8d782d; continue; } // 8d7844: jne 0x8d782d
        pc = 0x8d7846; continue;
      case 0x8d7846:
        R.ecx = (R.m.u32(((R.esp + 0x168) | 0) >>> 0)) | 0; // 8d7846: mov ecx, dword ptr [esp + 0x168]
        R.edi = (R.pop()) | 0; // 8d784d: pop edi
        R.esi = (R.pop()) | 0; // 8d784e: pop esi
        R.ebp = (R.pop()) | 0; // 8d784f: pop ebp
        R.ebx = (R.pop()) | 0; // 8d7850: pop ebx
        /* fs */ // 8d7851: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x164, 32)) | 0; // 8d7858: add esp, 0x164
        return R.ret(1); // 8d785e: ret 4
      default: throw new Error(`f_8d76d0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
