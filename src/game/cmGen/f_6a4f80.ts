// 0x6a4f80 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 53b900=1, 598800=5tc, 5a0590=1tc, 6a3770=2tc, 77bbe0=2tc, 785790=2tc, 785d40=3tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6a4f80(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6a4f80;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6a4f80:
        R.push(0xffffffff); // 6a4f80: push -1
        R.push(0x95ce8b); // 6a4f82: push 0x95ce8b
        R.eax = (0) | 0; // 6a4f87: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 6a4f8d: push eax
        /* fs */ // 6a4f8e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0xe0, 32)) | 0; // 6a4f95: sub esp, 0xe0
        R.push((R.ebx >>> 0)); // 6a4f9b: push ebx
        R.push((R.esi >>> 0)); // 6a4f9c: push esi
        R.push((R.edi >>> 0)); // 6a4f9d: push edi
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 6a4f9e: xor ebx, ebx
        R.edi = ((R.ecx >>> 0)) | 0; // 6a4fa0: mov edi, ecx
        R.push((R.ebx >>> 0)); // 6a4fa2: push ebx
        R.push(0x1774); // 6a4fa3: push 0x1774
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 6a4fa8: lea ecx, [esp + 0x14]
        R.call(0x77bbe0, { n: 2, thisEcx: true, calleeClean: true }); // 6a4fac: call 0x77bbe0
        R.esi = (R.m.u32(((R.esp + 0xfc) | 0) >>> 0)) | 0; // 6a4fb1: mov esi, dword ptr [esp + 0xfc]
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 6a4fb8: lea ecx, [esp + 0xc]
        R.m.w32(((R.esp + 0xf4) | 0) >>> 0, (R.ebx >>> 0)); // 6a4fbc: mov dword ptr [esp + 0xf4], ebx
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 6a4fc3: mov eax, dword ptr [esi]
        R.push((R.eax >>> 0)); // 6a4fc5: push eax
        R.push((R.ebx >>> 0)); // 6a4fc6: push ebx
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 6a4fc7: call 0x785790
        R.push((R.ebx >>> 0)); // 6a4fcc: push ebx
        R.push(0x1); // 6a4fcd: push 1
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 6a4fcf: lea ecx, [esp + 0x14]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 6a4fd3: call 0x785790
        R.sub(R.m.u32(((R.esi + 0xcf) | 0) >>> 0), (R.ebx >>> 0), 32); // 6a4fd8: cmp dword ptr [esi + 0xcf], ebx
        if (!R.zf) { pc = 0x6a5101; continue; } // 6a4fde: jne 0x6a5101
        pc = 0x6a4fe4; continue;
      case 0x6a4fe4:
        R.push((R.esi >>> 0)); // 6a4fe4: push esi
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 6a4fe5: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6a4fea: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6a4fed: test eax, eax
        if (!R.zf) { pc = 0x6a50c2; continue; } // 6a4fef: jne 0x6a50c2
        pc = 0x6a4ff5; continue;
      case 0x6a4ff5:
        R.ecx = (R.m.u32(((0xae2a38) | 0) >>> 0)) | 0; // 6a4ff5: mov ecx, dword ptr [0xae2a38]
        R.push((R.ebp >>> 0)); // 6a4ffb: push ebp
        R.push((R.esi >>> 0)); // 6a4ffc: push esi
        R.call(0x5a0590, { n: 1, thisEcx: true, calleeClean: true }); // 6a4ffd: call 0x5a0590
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 6a5002: mov edx, dword ptr [esi]
        R.push((R.ebx >>> 0)); // 6a5004: push ebx
        R.push(0x1); // 6a5005: push 1
        R.push((R.ebx >>> 0)); // 6a5007: push ebx
        R.ecx = (((R.edx + R.edx * 8) | 0)) | 0; // 6a5008: lea ecx, [edx + edx*8]
        R.push((R.ebx >>> 0)); // 6a500b: push ebx
        R.push((R.ebx >>> 0)); // 6a500c: push ebx
        R.edx = (((R.edx + R.ecx * 8) | 0)) | 0; // 6a500d: lea edx, [edx + ecx*8]
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 6a5010: mov ecx, dword ptr [edi]
        R.m.w32(((R.edx + R.ecx + 0x38) | 0) >>> 0, (R.ebx >>> 0)); // 6a5012: mov dword ptr [edx + ecx + 0x38], ebx
        R.m.w32(((R.edx + R.ecx + 0x3c) | 0) >>> 0, (R.ebx >>> 0)); // 6a5016: mov dword ptr [edx + ecx + 0x3c], ebx
        R.ecx = ((R.eax >>> 0)) | 0; // 6a501a: mov ecx, eax
        R.call(0x598800, { n: 5, thisEcx: true, calleeClean: true }); // 6a501c: call 0x598800
        R.push((R.eax >>> 0)); // 6a5021: push eax
        R.push(0x2); // 6a5022: push 2
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 6a5024: lea ecx, [esp + 0x18]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 6a5028: call 0x785790
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 6a502d: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 6a502f: mov ecx, dword ptr [edi]
        R.ebp = (R.m.u32(((R.esi + 0xcf) | 0) >>> 0)) | 0; // 6a5031: mov ebp, dword ptr [esi + 0xcf]
        R.push(0x0); // 6a5037: push 0
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 6a5039: lea edx, [eax + eax*8]
        R.push((R.esi >>> 0)); // 6a503c: push esi
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 6a503d: lea eax, [eax + edx*8]
        R.edx = (R.m.u32(((R.esp + 0x10c) | 0) >>> 0)) | 0; // 6a5040: mov edx, dword ptr [esp + 0x10c]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.eax + R.ecx + 0x2) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6a5047: mov bl, byte ptr [eax + ecx + 2]
        R.m.w32(((R.esi + 0xcf) | 0) >>> 0, (R.edx >>> 0)); // 6a504b: mov dword ptr [esi + 0xcf], edx
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 6a5051: mov ecx, dword ptr [edi]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.shl(((R.ebx >>> 0) & 0xff), 0x7, 8)) & 0xff) << 0)) | 0; // 6a5053: shl bl, 7
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + R.ecx + 0x2) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6a5056: mov dl, byte ptr [eax + ecx + 2]
        R.eax = (((R.eax + R.ecx + 0x2) | 0)) | 0; // 6a505a: lea eax, [eax + ecx + 2]
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) | 0x1, 8)) & 0xff) << 0)) | 0; // 6a505e: or dl, 1
        R.ecx = ((R.edi >>> 0)) | 0; // 6a5061: mov ecx, edi
        R.ebx = ((R.ebx & 0xffffff00) | (((R.sar(((R.ebx >>> 0) & 0xff), 0x7, 8)) & 0xff) << 0)) | 0; // 6a5063: sar bl, 7
        R.m.w8(((R.eax) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6a5066: mov byte ptr [eax], dl
        R.call(0x6a3770, { n: 2, thisEcx: true, calleeClean: true }); // 6a5068: call 0x6a3770
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 6a506d: mov eax, dword ptr [esi]
        R.m.w32(((R.esi + 0xcf) | 0) >>> 0, (R.ebp >>> 0)); // 6a506f: mov dword ptr [esi + 0xcf], ebp
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 6a5075: mov ecx, dword ptr [edi]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 6a5077: lea edx, [eax + eax*8]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 6a507a: lea eax, [eax + edx*8]
        R.eax = (((R.eax + R.ecx + 0x2) | 0)) | 0; // 6a507d: lea eax, [eax + ecx + 2]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6a5081: mov cl, byte ptr [eax]
        R.edx = ((R.edx & 0xffffff00) | (((((R.ecx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6a5083: mov dl, cl
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6a5085: xor dl, bl
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) & 0x1, 8)) & 0xff) << 0)) | 0; // 6a5087: and dl, 1
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) ^ ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6a508a: xor dl, cl
        R.m.w8(((R.eax) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6a508c: mov byte ptr [eax], dl
        R.esi = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 6a508e: mov esi, dword ptr [esi]
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 6a5090: mov edx, dword ptr [edi]
        R.eax = (((R.esi + R.esi * 8) | 0)) | 0; // 6a5092: lea eax, [esi + esi*8]
        R.ecx = (((R.esi + R.eax * 8) | 0)) | 0; // 6a5095: lea ecx, [esi + eax*8]
        R.eax = (((R.m.u16(((R.ecx + R.edx + 0xe) | 0) >>> 0)) << 16 >> 16)) | 0; // 6a5098: movsx eax, word ptr [ecx + edx + 0xe]
        R.push((R.eax >>> 0)); // 6a509d: push eax
        R.push(0x3); // 6a509e: push 3
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 6a50a0: lea ecx, [esp + 0x18]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 6a50a4: call 0x785790
        R.push(0x2); // 6a50a9: push 2
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6a50ab: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6a50b0: add esp, 4
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 6a50b3: lea ecx, [esp + 0x10]
        R.push((R.eax >>> 0)); // 6a50b7: push eax
        R.push(0x4); // 6a50b8: push 4
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 6a50ba: call 0x785790
        R.ebp = (R.pop()) | 0; // 6a50bf: pop ebp
        pc = 0x6a50e7; continue; // 6a50c0: jmp 0x6a50e7
      case 0x6a50c2:
        R.push((R.ebx >>> 0)); // 6a50c2: push ebx
        R.push(0x2); // 6a50c3: push 2
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 6a50c5: lea ecx, [esp + 0x14]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 6a50c9: call 0x785790
        R.push(0xffffffff); // 6a50ce: push -1
        R.push(0x3); // 6a50d0: push 3
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 6a50d2: lea ecx, [esp + 0x14]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 6a50d6: call 0x785790
        R.push((R.ebx >>> 0)); // 6a50db: push ebx
        R.push(0x4); // 6a50dc: push 4
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 6a50de: lea ecx, [esp + 0x14]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 6a50e2: call 0x785790
        pc = 0x6a50e7; continue;
      case 0x6a50e7:
        R.ecx = (R.m.u32(((R.esp + 0x100) | 0) >>> 0)) | 0; // 6a50e7: mov ecx, dword ptr [esp + 0x100]
        R.push(0x1); // 6a50ee: push 1
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 6a50f0: lea edx, [esp + 0x10]
        R.push((R.ecx >>> 0)); // 6a50f4: push ecx
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 6a50f5: mov ecx, dword ptr [0xb7431c]
        R.push((R.edx >>> 0)); // 6a50fb: push edx
        R.call(0x785d40, { n: 3, thisEcx: true, calleeClean: true }); // 6a50fc: call 0x785d40
        pc = 0x6a5101; continue;
      case 0x6a5101:
        R.ecx = (R.m.u32(((R.esp + 0xec) | 0) >>> 0)) | 0; // 6a5101: mov ecx, dword ptr [esp + 0xec]
        R.edi = (R.pop()) | 0; // 6a5108: pop edi
        R.esi = (R.pop()) | 0; // 6a5109: pop esi
        R.ebx = (R.pop()) | 0; // 6a510a: pop ebx
        /* fs */ // 6a510b: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0xec, 32)) | 0; // 6a5112: add esp, 0xec
        return R.ret(2); // 6a5118: ret 8
      default: throw new Error(`f_6a4f80: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
