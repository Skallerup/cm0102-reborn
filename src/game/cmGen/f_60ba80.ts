// 0x60ba80 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_60ba80(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x60ba80;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x60ba80:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 60ba80: mov eax, dword ptr [esp + 4]
        R.ecx = (R.m.u32(((0x9d00a4) | 0) >>> 0)) | 0; // 60ba84: mov ecx, dword ptr [0x9d00a4]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 60ba8a: cmp eax, ecx
        if (!R.zf) { pc = 0x60ba9d; continue; } // 60ba8c: jne 0x60ba9d
        pc = 0x60ba8e; continue;
      case 0x60ba8e:
        R.eax = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60ba8e: mov eax, dword ptr [esp + 8]
        R.m.w32(((0x9d00a4) | 0) >>> 0, (R.eax >>> 0)); // 60ba92: mov dword ptr [0x9d00a4], eax
        R.eax = (0x1) | 0; // 60ba97: mov eax, 1
        return R.ret(0); // 60ba9c: ret 
      case 0x60ba9d:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d00a8) | 0) >>> 0), 32); // 60ba9d: cmp eax, dword ptr [0x9d00a8]
        if (!R.zf) { pc = 0x60bab5; continue; } // 60baa3: jne 0x60bab5
        pc = 0x60baa5; continue;
      case 0x60baa5:
        R.ecx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60baa5: mov ecx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60baa9: mov eax, 1
        R.m.w32(((0x9d00a8) | 0) >>> 0, (R.ecx >>> 0)); // 60baae: mov dword ptr [0x9d00a8], ecx
        return R.ret(0); // 60bab4: ret 
      case 0x60bab5:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d00ac) | 0) >>> 0), 32); // 60bab5: cmp eax, dword ptr [0x9d00ac]
        if (!R.zf) { pc = 0x60bacd; continue; } // 60babb: jne 0x60bacd
        pc = 0x60babd; continue;
      case 0x60babd:
        R.edx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60babd: mov edx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60bac1: mov eax, 1
        R.m.w32(((0x9d00ac) | 0) >>> 0, (R.edx >>> 0)); // 60bac6: mov dword ptr [0x9d00ac], edx
        return R.ret(0); // 60bacc: ret 
      case 0x60bacd:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d00b0) | 0) >>> 0), 32); // 60bacd: cmp eax, dword ptr [0x9d00b0]
        if (!R.zf) { pc = 0x60bae4; continue; } // 60bad3: jne 0x60bae4
        pc = 0x60bad5; continue;
      case 0x60bad5:
        R.eax = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60bad5: mov eax, dword ptr [esp + 8]
        R.m.w32(((0x9d00b0) | 0) >>> 0, (R.eax >>> 0)); // 60bad9: mov dword ptr [0x9d00b0], eax
        R.eax = (0x1) | 0; // 60bade: mov eax, 1
        return R.ret(0); // 60bae3: ret 
      case 0x60bae4:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d00b4) | 0) >>> 0), 32); // 60bae4: cmp eax, dword ptr [0x9d00b4]
        if (!R.zf) { pc = 0x60bafc; continue; } // 60baea: jne 0x60bafc
        pc = 0x60baec; continue;
      case 0x60baec:
        R.ecx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60baec: mov ecx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60baf0: mov eax, 1
        R.m.w32(((0x9d00b4) | 0) >>> 0, (R.ecx >>> 0)); // 60baf5: mov dword ptr [0x9d00b4], ecx
        return R.ret(0); // 60bafb: ret 
      case 0x60bafc:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d00b8) | 0) >>> 0), 32); // 60bafc: cmp eax, dword ptr [0x9d00b8]
        if (!R.zf) { pc = 0x60bb14; continue; } // 60bb02: jne 0x60bb14
        pc = 0x60bb04; continue;
      case 0x60bb04:
        R.edx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60bb04: mov edx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60bb08: mov eax, 1
        R.m.w32(((0x9d00b8) | 0) >>> 0, (R.edx >>> 0)); // 60bb0d: mov dword ptr [0x9d00b8], edx
        return R.ret(0); // 60bb13: ret 
      case 0x60bb14:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d00bc) | 0) >>> 0), 32); // 60bb14: cmp eax, dword ptr [0x9d00bc]
        if (!R.zf) { pc = 0x60bb2b; continue; } // 60bb1a: jne 0x60bb2b
        pc = 0x60bb1c; continue;
      case 0x60bb1c:
        R.eax = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60bb1c: mov eax, dword ptr [esp + 8]
        R.m.w32(((0x9d00bc) | 0) >>> 0, (R.eax >>> 0)); // 60bb20: mov dword ptr [0x9d00bc], eax
        R.eax = (0x1) | 0; // 60bb25: mov eax, 1
        return R.ret(0); // 60bb2a: ret 
      case 0x60bb2b:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d00c0) | 0) >>> 0), 32); // 60bb2b: cmp eax, dword ptr [0x9d00c0]
        if (!R.zf) { pc = 0x60bb43; continue; } // 60bb31: jne 0x60bb43
        pc = 0x60bb33; continue;
      case 0x60bb33:
        R.ecx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60bb33: mov ecx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60bb37: mov eax, 1
        R.m.w32(((0x9d00c0) | 0) >>> 0, (R.ecx >>> 0)); // 60bb3c: mov dword ptr [0x9d00c0], ecx
        return R.ret(0); // 60bb42: ret 
      case 0x60bb43:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d00c4) | 0) >>> 0), 32); // 60bb43: cmp eax, dword ptr [0x9d00c4]
        if (!R.zf) { pc = 0x60bb5b; continue; } // 60bb49: jne 0x60bb5b
        pc = 0x60bb4b; continue;
      case 0x60bb4b:
        R.edx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60bb4b: mov edx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60bb4f: mov eax, 1
        R.m.w32(((0x9d00c4) | 0) >>> 0, (R.edx >>> 0)); // 60bb54: mov dword ptr [0x9d00c4], edx
        return R.ret(0); // 60bb5a: ret 
      case 0x60bb5b:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d00c8) | 0) >>> 0), 32); // 60bb5b: cmp eax, dword ptr [0x9d00c8]
        if (!R.zf) { pc = 0x60bb72; continue; } // 60bb61: jne 0x60bb72
        pc = 0x60bb63; continue;
      case 0x60bb63:
        R.eax = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60bb63: mov eax, dword ptr [esp + 8]
        R.m.w32(((0x9d00c8) | 0) >>> 0, (R.eax >>> 0)); // 60bb67: mov dword ptr [0x9d00c8], eax
        R.eax = (0x1) | 0; // 60bb6c: mov eax, 1
        return R.ret(0); // 60bb71: ret 
      case 0x60bb72:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d00cc) | 0) >>> 0), 32); // 60bb72: cmp eax, dword ptr [0x9d00cc]
        if (!R.zf) { pc = 0x60bb8a; continue; } // 60bb78: jne 0x60bb8a
        pc = 0x60bb7a; continue;
      case 0x60bb7a:
        R.ecx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60bb7a: mov ecx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60bb7e: mov eax, 1
        R.m.w32(((0x9d00cc) | 0) >>> 0, (R.ecx >>> 0)); // 60bb83: mov dword ptr [0x9d00cc], ecx
        return R.ret(0); // 60bb89: ret 
      case 0x60bb8a:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d00d0) | 0) >>> 0), 32); // 60bb8a: cmp eax, dword ptr [0x9d00d0]
        if (!R.zf) { pc = 0x60bba2; continue; } // 60bb90: jne 0x60bba2
        pc = 0x60bb92; continue;
      case 0x60bb92:
        R.edx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60bb92: mov edx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60bb96: mov eax, 1
        R.m.w32(((0x9d00d0) | 0) >>> 0, (R.edx >>> 0)); // 60bb9b: mov dword ptr [0x9d00d0], edx
        return R.ret(0); // 60bba1: ret 
      case 0x60bba2:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d00d4) | 0) >>> 0), 32); // 60bba2: cmp eax, dword ptr [0x9d00d4]
        if (!R.zf) { pc = 0x60bbb9; continue; } // 60bba8: jne 0x60bbb9
        pc = 0x60bbaa; continue;
      case 0x60bbaa:
        R.eax = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60bbaa: mov eax, dword ptr [esp + 8]
        R.m.w32(((0x9d00d4) | 0) >>> 0, (R.eax >>> 0)); // 60bbae: mov dword ptr [0x9d00d4], eax
        R.eax = (0x1) | 0; // 60bbb3: mov eax, 1
        return R.ret(0); // 60bbb8: ret 
      case 0x60bbb9:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d00d8) | 0) >>> 0), 32); // 60bbb9: cmp eax, dword ptr [0x9d00d8]
        if (!R.zf) { pc = 0x60bbd1; continue; } // 60bbbf: jne 0x60bbd1
        pc = 0x60bbc1; continue;
      case 0x60bbc1:
        R.ecx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60bbc1: mov ecx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60bbc5: mov eax, 1
        R.m.w32(((0x9d00d8) | 0) >>> 0, (R.ecx >>> 0)); // 60bbca: mov dword ptr [0x9d00d8], ecx
        return R.ret(0); // 60bbd0: ret 
      case 0x60bbd1:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d00dc) | 0) >>> 0), 32); // 60bbd1: cmp eax, dword ptr [0x9d00dc]
        if (!R.zf) { pc = 0x60bbe9; continue; } // 60bbd7: jne 0x60bbe9
        pc = 0x60bbd9; continue;
      case 0x60bbd9:
        R.edx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60bbd9: mov edx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60bbdd: mov eax, 1
        R.m.w32(((0x9d00dc) | 0) >>> 0, (R.edx >>> 0)); // 60bbe2: mov dword ptr [0x9d00dc], edx
        return R.ret(0); // 60bbe8: ret 
      case 0x60bbe9:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d00e0) | 0) >>> 0), 32); // 60bbe9: cmp eax, dword ptr [0x9d00e0]
        if (!R.zf) { pc = 0x60bc00; continue; } // 60bbef: jne 0x60bc00
        pc = 0x60bbf1; continue;
      case 0x60bbf1:
        R.eax = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60bbf1: mov eax, dword ptr [esp + 8]
        R.m.w32(((0x9d00e0) | 0) >>> 0, (R.eax >>> 0)); // 60bbf5: mov dword ptr [0x9d00e0], eax
        R.eax = (0x1) | 0; // 60bbfa: mov eax, 1
        return R.ret(0); // 60bbff: ret 
      case 0x60bc00:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d00e4) | 0) >>> 0), 32); // 60bc00: cmp eax, dword ptr [0x9d00e4]
        if (!R.zf) { pc = 0x60bc18; continue; } // 60bc06: jne 0x60bc18
        pc = 0x60bc08; continue;
      case 0x60bc08:
        R.ecx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60bc08: mov ecx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60bc0c: mov eax, 1
        R.m.w32(((0x9d00e4) | 0) >>> 0, (R.ecx >>> 0)); // 60bc11: mov dword ptr [0x9d00e4], ecx
        return R.ret(0); // 60bc17: ret 
      case 0x60bc18:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d00e8) | 0) >>> 0), 32); // 60bc18: cmp eax, dword ptr [0x9d00e8]
        if (!R.zf) { pc = 0x60bc30; continue; } // 60bc1e: jne 0x60bc30
        pc = 0x60bc20; continue;
      case 0x60bc20:
        R.edx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60bc20: mov edx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60bc24: mov eax, 1
        R.m.w32(((0x9d00e8) | 0) >>> 0, (R.edx >>> 0)); // 60bc29: mov dword ptr [0x9d00e8], edx
        return R.ret(0); // 60bc2f: ret 
      case 0x60bc30:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d00ec) | 0) >>> 0), 32); // 60bc30: cmp eax, dword ptr [0x9d00ec]
        if (!R.zf) { pc = 0x60bc47; continue; } // 60bc36: jne 0x60bc47
        pc = 0x60bc38; continue;
      case 0x60bc38:
        R.eax = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60bc38: mov eax, dword ptr [esp + 8]
        R.m.w32(((0x9d00ec) | 0) >>> 0, (R.eax >>> 0)); // 60bc3c: mov dword ptr [0x9d00ec], eax
        R.eax = (0x1) | 0; // 60bc41: mov eax, 1
        return R.ret(0); // 60bc46: ret 
      case 0x60bc47:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d00f0) | 0) >>> 0), 32); // 60bc47: cmp eax, dword ptr [0x9d00f0]
        if (!R.zf) { pc = 0x60bc5f; continue; } // 60bc4d: jne 0x60bc5f
        pc = 0x60bc4f; continue;
      case 0x60bc4f:
        R.ecx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60bc4f: mov ecx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60bc53: mov eax, 1
        R.m.w32(((0x9d00f0) | 0) >>> 0, (R.ecx >>> 0)); // 60bc58: mov dword ptr [0x9d00f0], ecx
        return R.ret(0); // 60bc5e: ret 
      case 0x60bc5f:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d00f4) | 0) >>> 0), 32); // 60bc5f: cmp eax, dword ptr [0x9d00f4]
        if (!R.zf) { pc = 0x60bc77; continue; } // 60bc65: jne 0x60bc77
        pc = 0x60bc67; continue;
      case 0x60bc67:
        R.edx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60bc67: mov edx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60bc6b: mov eax, 1
        R.m.w32(((0x9d00f4) | 0) >>> 0, (R.edx >>> 0)); // 60bc70: mov dword ptr [0x9d00f4], edx
        return R.ret(0); // 60bc76: ret 
      case 0x60bc77:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d00f8) | 0) >>> 0), 32); // 60bc77: cmp eax, dword ptr [0x9d00f8]
        if (!R.zf) { pc = 0x60bc8e; continue; } // 60bc7d: jne 0x60bc8e
        pc = 0x60bc7f; continue;
      case 0x60bc7f:
        R.eax = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60bc7f: mov eax, dword ptr [esp + 8]
        R.m.w32(((0x9d00f8) | 0) >>> 0, (R.eax >>> 0)); // 60bc83: mov dword ptr [0x9d00f8], eax
        R.eax = (0x1) | 0; // 60bc88: mov eax, 1
        return R.ret(0); // 60bc8d: ret 
      case 0x60bc8e:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d00fc) | 0) >>> 0), 32); // 60bc8e: cmp eax, dword ptr [0x9d00fc]
        if (!R.zf) { pc = 0x60bca6; continue; } // 60bc94: jne 0x60bca6
        pc = 0x60bc96; continue;
      case 0x60bc96:
        R.ecx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60bc96: mov ecx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60bc9a: mov eax, 1
        R.m.w32(((0x9d00fc) | 0) >>> 0, (R.ecx >>> 0)); // 60bc9f: mov dword ptr [0x9d00fc], ecx
        return R.ret(0); // 60bca5: ret 
      case 0x60bca6:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0100) | 0) >>> 0), 32); // 60bca6: cmp eax, dword ptr [0x9d0100]
        if (!R.zf) { pc = 0x60bcbe; continue; } // 60bcac: jne 0x60bcbe
        pc = 0x60bcae; continue;
      case 0x60bcae:
        R.edx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60bcae: mov edx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60bcb2: mov eax, 1
        R.m.w32(((0x9d0100) | 0) >>> 0, (R.edx >>> 0)); // 60bcb7: mov dword ptr [0x9d0100], edx
        return R.ret(0); // 60bcbd: ret 
      case 0x60bcbe:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0104) | 0) >>> 0), 32); // 60bcbe: cmp eax, dword ptr [0x9d0104]
        if (!R.zf) { pc = 0x60bcd5; continue; } // 60bcc4: jne 0x60bcd5
        pc = 0x60bcc6; continue;
      case 0x60bcc6:
        R.eax = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60bcc6: mov eax, dword ptr [esp + 8]
        R.m.w32(((0x9d0104) | 0) >>> 0, (R.eax >>> 0)); // 60bcca: mov dword ptr [0x9d0104], eax
        R.eax = (0x1) | 0; // 60bccf: mov eax, 1
        return R.ret(0); // 60bcd4: ret 
      case 0x60bcd5:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0108) | 0) >>> 0), 32); // 60bcd5: cmp eax, dword ptr [0x9d0108]
        if (!R.zf) { pc = 0x60bced; continue; } // 60bcdb: jne 0x60bced
        pc = 0x60bcdd; continue;
      case 0x60bcdd:
        R.ecx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60bcdd: mov ecx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60bce1: mov eax, 1
        R.m.w32(((0x9d0108) | 0) >>> 0, (R.ecx >>> 0)); // 60bce6: mov dword ptr [0x9d0108], ecx
        return R.ret(0); // 60bcec: ret 
      case 0x60bced:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d010c) | 0) >>> 0), 32); // 60bced: cmp eax, dword ptr [0x9d010c]
        if (!R.zf) { pc = 0x60bd05; continue; } // 60bcf3: jne 0x60bd05
        pc = 0x60bcf5; continue;
      case 0x60bcf5:
        R.edx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60bcf5: mov edx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60bcf9: mov eax, 1
        R.m.w32(((0x9d010c) | 0) >>> 0, (R.edx >>> 0)); // 60bcfe: mov dword ptr [0x9d010c], edx
        return R.ret(0); // 60bd04: ret 
      case 0x60bd05:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0110) | 0) >>> 0), 32); // 60bd05: cmp eax, dword ptr [0x9d0110]
        if (!R.zf) { pc = 0x60bd1c; continue; } // 60bd0b: jne 0x60bd1c
        pc = 0x60bd0d; continue;
      case 0x60bd0d:
        R.eax = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60bd0d: mov eax, dword ptr [esp + 8]
        R.m.w32(((0x9d0110) | 0) >>> 0, (R.eax >>> 0)); // 60bd11: mov dword ptr [0x9d0110], eax
        R.eax = (0x1) | 0; // 60bd16: mov eax, 1
        return R.ret(0); // 60bd1b: ret 
      case 0x60bd1c:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0114) | 0) >>> 0), 32); // 60bd1c: cmp eax, dword ptr [0x9d0114]
        if (!R.zf) { pc = 0x60bd34; continue; } // 60bd22: jne 0x60bd34
        pc = 0x60bd24; continue;
      case 0x60bd24:
        R.ecx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60bd24: mov ecx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60bd28: mov eax, 1
        R.m.w32(((0x9d0114) | 0) >>> 0, (R.ecx >>> 0)); // 60bd2d: mov dword ptr [0x9d0114], ecx
        return R.ret(0); // 60bd33: ret 
      case 0x60bd34:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0118) | 0) >>> 0), 32); // 60bd34: cmp eax, dword ptr [0x9d0118]
        if (!R.zf) { pc = 0x60bd4c; continue; } // 60bd3a: jne 0x60bd4c
        pc = 0x60bd3c; continue;
      case 0x60bd3c:
        R.edx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60bd3c: mov edx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60bd40: mov eax, 1
        R.m.w32(((0x9d0118) | 0) >>> 0, (R.edx >>> 0)); // 60bd45: mov dword ptr [0x9d0118], edx
        return R.ret(0); // 60bd4b: ret 
      case 0x60bd4c:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d011c) | 0) >>> 0), 32); // 60bd4c: cmp eax, dword ptr [0x9d011c]
        if (!R.zf) { pc = 0x60bd63; continue; } // 60bd52: jne 0x60bd63
        pc = 0x60bd54; continue;
      case 0x60bd54:
        R.eax = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60bd54: mov eax, dword ptr [esp + 8]
        R.m.w32(((0x9d011c) | 0) >>> 0, (R.eax >>> 0)); // 60bd58: mov dword ptr [0x9d011c], eax
        R.eax = (0x1) | 0; // 60bd5d: mov eax, 1
        return R.ret(0); // 60bd62: ret 
      case 0x60bd63:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0120) | 0) >>> 0), 32); // 60bd63: cmp eax, dword ptr [0x9d0120]
        if (!R.zf) { pc = 0x60bd7b; continue; } // 60bd69: jne 0x60bd7b
        pc = 0x60bd6b; continue;
      case 0x60bd6b:
        R.ecx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60bd6b: mov ecx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60bd6f: mov eax, 1
        R.m.w32(((0x9d0120) | 0) >>> 0, (R.ecx >>> 0)); // 60bd74: mov dword ptr [0x9d0120], ecx
        return R.ret(0); // 60bd7a: ret 
      case 0x60bd7b:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0124) | 0) >>> 0), 32); // 60bd7b: cmp eax, dword ptr [0x9d0124]
        if (!R.zf) { pc = 0x60bd93; continue; } // 60bd81: jne 0x60bd93
        pc = 0x60bd83; continue;
      case 0x60bd83:
        R.edx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60bd83: mov edx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60bd87: mov eax, 1
        R.m.w32(((0x9d0124) | 0) >>> 0, (R.edx >>> 0)); // 60bd8c: mov dword ptr [0x9d0124], edx
        return R.ret(0); // 60bd92: ret 
      case 0x60bd93:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0128) | 0) >>> 0), 32); // 60bd93: cmp eax, dword ptr [0x9d0128]
        if (!R.zf) { pc = 0x60bdaa; continue; } // 60bd99: jne 0x60bdaa
        pc = 0x60bd9b; continue;
      case 0x60bd9b:
        R.eax = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60bd9b: mov eax, dword ptr [esp + 8]
        R.m.w32(((0x9d0128) | 0) >>> 0, (R.eax >>> 0)); // 60bd9f: mov dword ptr [0x9d0128], eax
        R.eax = (0x1) | 0; // 60bda4: mov eax, 1
        return R.ret(0); // 60bda9: ret 
      case 0x60bdaa:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d012c) | 0) >>> 0), 32); // 60bdaa: cmp eax, dword ptr [0x9d012c]
        if (!R.zf) { pc = 0x60bdc2; continue; } // 60bdb0: jne 0x60bdc2
        pc = 0x60bdb2; continue;
      case 0x60bdb2:
        R.ecx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60bdb2: mov ecx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60bdb6: mov eax, 1
        R.m.w32(((0x9d012c) | 0) >>> 0, (R.ecx >>> 0)); // 60bdbb: mov dword ptr [0x9d012c], ecx
        return R.ret(0); // 60bdc1: ret 
      case 0x60bdc2:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0130) | 0) >>> 0), 32); // 60bdc2: cmp eax, dword ptr [0x9d0130]
        if (!R.zf) { pc = 0x60bdda; continue; } // 60bdc8: jne 0x60bdda
        pc = 0x60bdca; continue;
      case 0x60bdca:
        R.edx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60bdca: mov edx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60bdce: mov eax, 1
        R.m.w32(((0x9d0130) | 0) >>> 0, (R.edx >>> 0)); // 60bdd3: mov dword ptr [0x9d0130], edx
        return R.ret(0); // 60bdd9: ret 
      case 0x60bdda:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0134) | 0) >>> 0), 32); // 60bdda: cmp eax, dword ptr [0x9d0134]
        if (!R.zf) { pc = 0x60bdf1; continue; } // 60bde0: jne 0x60bdf1
        pc = 0x60bde2; continue;
      case 0x60bde2:
        R.eax = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60bde2: mov eax, dword ptr [esp + 8]
        R.m.w32(((0x9d0134) | 0) >>> 0, (R.eax >>> 0)); // 60bde6: mov dword ptr [0x9d0134], eax
        R.eax = (0x1) | 0; // 60bdeb: mov eax, 1
        return R.ret(0); // 60bdf0: ret 
      case 0x60bdf1:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0138) | 0) >>> 0), 32); // 60bdf1: cmp eax, dword ptr [0x9d0138]
        if (!R.zf) { pc = 0x60be09; continue; } // 60bdf7: jne 0x60be09
        pc = 0x60bdf9; continue;
      case 0x60bdf9:
        R.ecx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60bdf9: mov ecx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60bdfd: mov eax, 1
        R.m.w32(((0x9d0138) | 0) >>> 0, (R.ecx >>> 0)); // 60be02: mov dword ptr [0x9d0138], ecx
        return R.ret(0); // 60be08: ret 
      case 0x60be09:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d013c) | 0) >>> 0), 32); // 60be09: cmp eax, dword ptr [0x9d013c]
        if (!R.zf) { pc = 0x60be21; continue; } // 60be0f: jne 0x60be21
        pc = 0x60be11; continue;
      case 0x60be11:
        R.edx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60be11: mov edx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60be15: mov eax, 1
        R.m.w32(((0x9d013c) | 0) >>> 0, (R.edx >>> 0)); // 60be1a: mov dword ptr [0x9d013c], edx
        return R.ret(0); // 60be20: ret 
      case 0x60be21:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0140) | 0) >>> 0), 32); // 60be21: cmp eax, dword ptr [0x9d0140]
        if (!R.zf) { pc = 0x60be38; continue; } // 60be27: jne 0x60be38
        pc = 0x60be29; continue;
      case 0x60be29:
        R.eax = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60be29: mov eax, dword ptr [esp + 8]
        R.m.w32(((0x9d0140) | 0) >>> 0, (R.eax >>> 0)); // 60be2d: mov dword ptr [0x9d0140], eax
        R.eax = (0x1) | 0; // 60be32: mov eax, 1
        return R.ret(0); // 60be37: ret 
      case 0x60be38:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0144) | 0) >>> 0), 32); // 60be38: cmp eax, dword ptr [0x9d0144]
        if (!R.zf) { pc = 0x60be50; continue; } // 60be3e: jne 0x60be50
        pc = 0x60be40; continue;
      case 0x60be40:
        R.ecx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60be40: mov ecx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60be44: mov eax, 1
        R.m.w32(((0x9d0144) | 0) >>> 0, (R.ecx >>> 0)); // 60be49: mov dword ptr [0x9d0144], ecx
        return R.ret(0); // 60be4f: ret 
      case 0x60be50:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0148) | 0) >>> 0), 32); // 60be50: cmp eax, dword ptr [0x9d0148]
        if (!R.zf) { pc = 0x60be68; continue; } // 60be56: jne 0x60be68
        pc = 0x60be58; continue;
      case 0x60be58:
        R.edx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60be58: mov edx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60be5c: mov eax, 1
        R.m.w32(((0x9d0148) | 0) >>> 0, (R.edx >>> 0)); // 60be61: mov dword ptr [0x9d0148], edx
        return R.ret(0); // 60be67: ret 
      case 0x60be68:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d014c) | 0) >>> 0), 32); // 60be68: cmp eax, dword ptr [0x9d014c]
        if (!R.zf) { pc = 0x60be7f; continue; } // 60be6e: jne 0x60be7f
        pc = 0x60be70; continue;
      case 0x60be70:
        R.eax = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60be70: mov eax, dword ptr [esp + 8]
        R.m.w32(((0x9d014c) | 0) >>> 0, (R.eax >>> 0)); // 60be74: mov dword ptr [0x9d014c], eax
        R.eax = (0x1) | 0; // 60be79: mov eax, 1
        return R.ret(0); // 60be7e: ret 
      case 0x60be7f:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0150) | 0) >>> 0), 32); // 60be7f: cmp eax, dword ptr [0x9d0150]
        if (!R.zf) { pc = 0x60be97; continue; } // 60be85: jne 0x60be97
        pc = 0x60be87; continue;
      case 0x60be87:
        R.ecx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60be87: mov ecx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60be8b: mov eax, 1
        R.m.w32(((0x9d0150) | 0) >>> 0, (R.ecx >>> 0)); // 60be90: mov dword ptr [0x9d0150], ecx
        return R.ret(0); // 60be96: ret 
      case 0x60be97:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0154) | 0) >>> 0), 32); // 60be97: cmp eax, dword ptr [0x9d0154]
        if (!R.zf) { pc = 0x60beaf; continue; } // 60be9d: jne 0x60beaf
        pc = 0x60be9f; continue;
      case 0x60be9f:
        R.edx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60be9f: mov edx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60bea3: mov eax, 1
        R.m.w32(((0x9d0154) | 0) >>> 0, (R.edx >>> 0)); // 60bea8: mov dword ptr [0x9d0154], edx
        return R.ret(0); // 60beae: ret 
      case 0x60beaf:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0158) | 0) >>> 0), 32); // 60beaf: cmp eax, dword ptr [0x9d0158]
        if (!R.zf) { pc = 0x60bec6; continue; } // 60beb5: jne 0x60bec6
        pc = 0x60beb7; continue;
      case 0x60beb7:
        R.eax = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60beb7: mov eax, dword ptr [esp + 8]
        R.m.w32(((0x9d0158) | 0) >>> 0, (R.eax >>> 0)); // 60bebb: mov dword ptr [0x9d0158], eax
        R.eax = (0x1) | 0; // 60bec0: mov eax, 1
        return R.ret(0); // 60bec5: ret 
      case 0x60bec6:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d015c) | 0) >>> 0), 32); // 60bec6: cmp eax, dword ptr [0x9d015c]
        if (!R.zf) { pc = 0x60bede; continue; } // 60becc: jne 0x60bede
        pc = 0x60bece; continue;
      case 0x60bece:
        R.ecx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60bece: mov ecx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60bed2: mov eax, 1
        R.m.w32(((0x9d015c) | 0) >>> 0, (R.ecx >>> 0)); // 60bed7: mov dword ptr [0x9d015c], ecx
        return R.ret(0); // 60bedd: ret 
      case 0x60bede:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0160) | 0) >>> 0), 32); // 60bede: cmp eax, dword ptr [0x9d0160]
        if (!R.zf) { pc = 0x60bef6; continue; } // 60bee4: jne 0x60bef6
        pc = 0x60bee6; continue;
      case 0x60bee6:
        R.edx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60bee6: mov edx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60beea: mov eax, 1
        R.m.w32(((0x9d0160) | 0) >>> 0, (R.edx >>> 0)); // 60beef: mov dword ptr [0x9d0160], edx
        return R.ret(0); // 60bef5: ret 
      case 0x60bef6:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0164) | 0) >>> 0), 32); // 60bef6: cmp eax, dword ptr [0x9d0164]
        if (!R.zf) { pc = 0x60bf0d; continue; } // 60befc: jne 0x60bf0d
        pc = 0x60befe; continue;
      case 0x60befe:
        R.eax = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60befe: mov eax, dword ptr [esp + 8]
        R.m.w32(((0x9d0164) | 0) >>> 0, (R.eax >>> 0)); // 60bf02: mov dword ptr [0x9d0164], eax
        R.eax = (0x1) | 0; // 60bf07: mov eax, 1
        return R.ret(0); // 60bf0c: ret 
      case 0x60bf0d:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0168) | 0) >>> 0), 32); // 60bf0d: cmp eax, dword ptr [0x9d0168]
        if (!R.zf) { pc = 0x60bf25; continue; } // 60bf13: jne 0x60bf25
        pc = 0x60bf15; continue;
      case 0x60bf15:
        R.ecx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60bf15: mov ecx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60bf19: mov eax, 1
        R.m.w32(((0x9d0168) | 0) >>> 0, (R.ecx >>> 0)); // 60bf1e: mov dword ptr [0x9d0168], ecx
        return R.ret(0); // 60bf24: ret 
      case 0x60bf25:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d016c) | 0) >>> 0), 32); // 60bf25: cmp eax, dword ptr [0x9d016c]
        if (!R.zf) { pc = 0x60bf3d; continue; } // 60bf2b: jne 0x60bf3d
        pc = 0x60bf2d; continue;
      case 0x60bf2d:
        R.edx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60bf2d: mov edx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60bf31: mov eax, 1
        R.m.w32(((0x9d016c) | 0) >>> 0, (R.edx >>> 0)); // 60bf36: mov dword ptr [0x9d016c], edx
        return R.ret(0); // 60bf3c: ret 
      case 0x60bf3d:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0170) | 0) >>> 0), 32); // 60bf3d: cmp eax, dword ptr [0x9d0170]
        if (!R.zf) { pc = 0x60bf54; continue; } // 60bf43: jne 0x60bf54
        pc = 0x60bf45; continue;
      case 0x60bf45:
        R.eax = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60bf45: mov eax, dword ptr [esp + 8]
        R.m.w32(((0x9d0170) | 0) >>> 0, (R.eax >>> 0)); // 60bf49: mov dword ptr [0x9d0170], eax
        R.eax = (0x1) | 0; // 60bf4e: mov eax, 1
        return R.ret(0); // 60bf53: ret 
      case 0x60bf54:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0174) | 0) >>> 0), 32); // 60bf54: cmp eax, dword ptr [0x9d0174]
        if (!R.zf) { pc = 0x60bf6c; continue; } // 60bf5a: jne 0x60bf6c
        pc = 0x60bf5c; continue;
      case 0x60bf5c:
        R.ecx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60bf5c: mov ecx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60bf60: mov eax, 1
        R.m.w32(((0x9d0174) | 0) >>> 0, (R.ecx >>> 0)); // 60bf65: mov dword ptr [0x9d0174], ecx
        return R.ret(0); // 60bf6b: ret 
      case 0x60bf6c:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0178) | 0) >>> 0), 32); // 60bf6c: cmp eax, dword ptr [0x9d0178]
        if (!R.zf) { pc = 0x60bf84; continue; } // 60bf72: jne 0x60bf84
        pc = 0x60bf74; continue;
      case 0x60bf74:
        R.edx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60bf74: mov edx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60bf78: mov eax, 1
        R.m.w32(((0x9d0178) | 0) >>> 0, (R.edx >>> 0)); // 60bf7d: mov dword ptr [0x9d0178], edx
        return R.ret(0); // 60bf83: ret 
      case 0x60bf84:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d017c) | 0) >>> 0), 32); // 60bf84: cmp eax, dword ptr [0x9d017c]
        if (!R.zf) { pc = 0x60bf9b; continue; } // 60bf8a: jne 0x60bf9b
        pc = 0x60bf8c; continue;
      case 0x60bf8c:
        R.eax = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60bf8c: mov eax, dword ptr [esp + 8]
        R.m.w32(((0x9d017c) | 0) >>> 0, (R.eax >>> 0)); // 60bf90: mov dword ptr [0x9d017c], eax
        R.eax = (0x1) | 0; // 60bf95: mov eax, 1
        return R.ret(0); // 60bf9a: ret 
      case 0x60bf9b:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0180) | 0) >>> 0), 32); // 60bf9b: cmp eax, dword ptr [0x9d0180]
        if (!R.zf) { pc = 0x60bfb3; continue; } // 60bfa1: jne 0x60bfb3
        pc = 0x60bfa3; continue;
      case 0x60bfa3:
        R.ecx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60bfa3: mov ecx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60bfa7: mov eax, 1
        R.m.w32(((0x9d0180) | 0) >>> 0, (R.ecx >>> 0)); // 60bfac: mov dword ptr [0x9d0180], ecx
        return R.ret(0); // 60bfb2: ret 
      case 0x60bfb3:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0184) | 0) >>> 0), 32); // 60bfb3: cmp eax, dword ptr [0x9d0184]
        if (!R.zf) { pc = 0x60bfcb; continue; } // 60bfb9: jne 0x60bfcb
        pc = 0x60bfbb; continue;
      case 0x60bfbb:
        R.edx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60bfbb: mov edx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60bfbf: mov eax, 1
        R.m.w32(((0x9d0184) | 0) >>> 0, (R.edx >>> 0)); // 60bfc4: mov dword ptr [0x9d0184], edx
        return R.ret(0); // 60bfca: ret 
      case 0x60bfcb:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0188) | 0) >>> 0), 32); // 60bfcb: cmp eax, dword ptr [0x9d0188]
        if (!R.zf) { pc = 0x60bfe2; continue; } // 60bfd1: jne 0x60bfe2
        pc = 0x60bfd3; continue;
      case 0x60bfd3:
        R.eax = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60bfd3: mov eax, dword ptr [esp + 8]
        R.m.w32(((0x9d0188) | 0) >>> 0, (R.eax >>> 0)); // 60bfd7: mov dword ptr [0x9d0188], eax
        R.eax = (0x1) | 0; // 60bfdc: mov eax, 1
        return R.ret(0); // 60bfe1: ret 
      case 0x60bfe2:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d018c) | 0) >>> 0), 32); // 60bfe2: cmp eax, dword ptr [0x9d018c]
        if (!R.zf) { pc = 0x60bffa; continue; } // 60bfe8: jne 0x60bffa
        pc = 0x60bfea; continue;
      case 0x60bfea:
        R.ecx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60bfea: mov ecx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60bfee: mov eax, 1
        R.m.w32(((0x9d018c) | 0) >>> 0, (R.ecx >>> 0)); // 60bff3: mov dword ptr [0x9d018c], ecx
        return R.ret(0); // 60bff9: ret 
      case 0x60bffa:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0190) | 0) >>> 0), 32); // 60bffa: cmp eax, dword ptr [0x9d0190]
        if (!R.zf) { pc = 0x60c012; continue; } // 60c000: jne 0x60c012
        pc = 0x60c002; continue;
      case 0x60c002:
        R.edx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60c002: mov edx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60c006: mov eax, 1
        R.m.w32(((0x9d0190) | 0) >>> 0, (R.edx >>> 0)); // 60c00b: mov dword ptr [0x9d0190], edx
        return R.ret(0); // 60c011: ret 
      case 0x60c012:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0194) | 0) >>> 0), 32); // 60c012: cmp eax, dword ptr [0x9d0194]
        if (!R.zf) { pc = 0x60c029; continue; } // 60c018: jne 0x60c029
        pc = 0x60c01a; continue;
      case 0x60c01a:
        R.eax = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60c01a: mov eax, dword ptr [esp + 8]
        R.m.w32(((0x9d0194) | 0) >>> 0, (R.eax >>> 0)); // 60c01e: mov dword ptr [0x9d0194], eax
        R.eax = (0x1) | 0; // 60c023: mov eax, 1
        return R.ret(0); // 60c028: ret 
      case 0x60c029:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0198) | 0) >>> 0), 32); // 60c029: cmp eax, dword ptr [0x9d0198]
        if (!R.zf) { pc = 0x60c041; continue; } // 60c02f: jne 0x60c041
        pc = 0x60c031; continue;
      case 0x60c031:
        R.ecx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60c031: mov ecx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60c035: mov eax, 1
        R.m.w32(((0x9d0198) | 0) >>> 0, (R.ecx >>> 0)); // 60c03a: mov dword ptr [0x9d0198], ecx
        return R.ret(0); // 60c040: ret 
      case 0x60c041:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d019c) | 0) >>> 0), 32); // 60c041: cmp eax, dword ptr [0x9d019c]
        if (!R.zf) { pc = 0x60c059; continue; } // 60c047: jne 0x60c059
        pc = 0x60c049; continue;
      case 0x60c049:
        R.edx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60c049: mov edx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60c04d: mov eax, 1
        R.m.w32(((0x9d019c) | 0) >>> 0, (R.edx >>> 0)); // 60c052: mov dword ptr [0x9d019c], edx
        return R.ret(0); // 60c058: ret 
      case 0x60c059:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d01a0) | 0) >>> 0), 32); // 60c059: cmp eax, dword ptr [0x9d01a0]
        if (!R.zf) { pc = 0x60c070; continue; } // 60c05f: jne 0x60c070
        pc = 0x60c061; continue;
      case 0x60c061:
        R.eax = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60c061: mov eax, dword ptr [esp + 8]
        R.m.w32(((0x9d01a0) | 0) >>> 0, (R.eax >>> 0)); // 60c065: mov dword ptr [0x9d01a0], eax
        R.eax = (0x1) | 0; // 60c06a: mov eax, 1
        return R.ret(0); // 60c06f: ret 
      case 0x60c070:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d01a4) | 0) >>> 0), 32); // 60c070: cmp eax, dword ptr [0x9d01a4]
        if (!R.zf) { pc = 0x60c088; continue; } // 60c076: jne 0x60c088
        pc = 0x60c078; continue;
      case 0x60c078:
        R.ecx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60c078: mov ecx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60c07c: mov eax, 1
        R.m.w32(((0x9d01a4) | 0) >>> 0, (R.ecx >>> 0)); // 60c081: mov dword ptr [0x9d01a4], ecx
        return R.ret(0); // 60c087: ret 
      case 0x60c088:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d01a8) | 0) >>> 0), 32); // 60c088: cmp eax, dword ptr [0x9d01a8]
        if (!R.zf) { pc = 0x60c0a0; continue; } // 60c08e: jne 0x60c0a0
        pc = 0x60c090; continue;
      case 0x60c090:
        R.edx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60c090: mov edx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60c094: mov eax, 1
        R.m.w32(((0x9d01a8) | 0) >>> 0, (R.edx >>> 0)); // 60c099: mov dword ptr [0x9d01a8], edx
        return R.ret(0); // 60c09f: ret 
      case 0x60c0a0:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d01ac) | 0) >>> 0), 32); // 60c0a0: cmp eax, dword ptr [0x9d01ac]
        if (!R.zf) { pc = 0x60c0b7; continue; } // 60c0a6: jne 0x60c0b7
        pc = 0x60c0a8; continue;
      case 0x60c0a8:
        R.eax = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60c0a8: mov eax, dword ptr [esp + 8]
        R.m.w32(((0x9d01ac) | 0) >>> 0, (R.eax >>> 0)); // 60c0ac: mov dword ptr [0x9d01ac], eax
        R.eax = (0x1) | 0; // 60c0b1: mov eax, 1
        return R.ret(0); // 60c0b6: ret 
      case 0x60c0b7:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d01b0) | 0) >>> 0), 32); // 60c0b7: cmp eax, dword ptr [0x9d01b0]
        if (!R.zf) { pc = 0x60c0cf; continue; } // 60c0bd: jne 0x60c0cf
        pc = 0x60c0bf; continue;
      case 0x60c0bf:
        R.ecx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60c0bf: mov ecx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60c0c3: mov eax, 1
        R.m.w32(((0x9d01b0) | 0) >>> 0, (R.ecx >>> 0)); // 60c0c8: mov dword ptr [0x9d01b0], ecx
        return R.ret(0); // 60c0ce: ret 
      case 0x60c0cf:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d01b4) | 0) >>> 0), 32); // 60c0cf: cmp eax, dword ptr [0x9d01b4]
        if (!R.zf) { pc = 0x60c0e7; continue; } // 60c0d5: jne 0x60c0e7
        pc = 0x60c0d7; continue;
      case 0x60c0d7:
        R.edx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60c0d7: mov edx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60c0db: mov eax, 1
        R.m.w32(((0x9d01b4) | 0) >>> 0, (R.edx >>> 0)); // 60c0e0: mov dword ptr [0x9d01b4], edx
        return R.ret(0); // 60c0e6: ret 
      case 0x60c0e7:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d01b8) | 0) >>> 0), 32); // 60c0e7: cmp eax, dword ptr [0x9d01b8]
        if (!R.zf) { pc = 0x60c0fe; continue; } // 60c0ed: jne 0x60c0fe
        pc = 0x60c0ef; continue;
      case 0x60c0ef:
        R.eax = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60c0ef: mov eax, dword ptr [esp + 8]
        R.m.w32(((0x9d01b8) | 0) >>> 0, (R.eax >>> 0)); // 60c0f3: mov dword ptr [0x9d01b8], eax
        R.eax = (0x1) | 0; // 60c0f8: mov eax, 1
        return R.ret(0); // 60c0fd: ret 
      case 0x60c0fe:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d01bc) | 0) >>> 0), 32); // 60c0fe: cmp eax, dword ptr [0x9d01bc]
        if (!R.zf) { pc = 0x60c116; continue; } // 60c104: jne 0x60c116
        pc = 0x60c106; continue;
      case 0x60c106:
        R.ecx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60c106: mov ecx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60c10a: mov eax, 1
        R.m.w32(((0x9d01bc) | 0) >>> 0, (R.ecx >>> 0)); // 60c10f: mov dword ptr [0x9d01bc], ecx
        return R.ret(0); // 60c115: ret 
      case 0x60c116:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d01c0) | 0) >>> 0), 32); // 60c116: cmp eax, dword ptr [0x9d01c0]
        if (!R.zf) { pc = 0x60c12e; continue; } // 60c11c: jne 0x60c12e
        pc = 0x60c11e; continue;
      case 0x60c11e:
        R.edx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60c11e: mov edx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60c122: mov eax, 1
        R.m.w32(((0x9d01c0) | 0) >>> 0, (R.edx >>> 0)); // 60c127: mov dword ptr [0x9d01c0], edx
        return R.ret(0); // 60c12d: ret 
      case 0x60c12e:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d01c4) | 0) >>> 0), 32); // 60c12e: cmp eax, dword ptr [0x9d01c4]
        if (!R.zf) { pc = 0x60c145; continue; } // 60c134: jne 0x60c145
        pc = 0x60c136; continue;
      case 0x60c136:
        R.eax = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60c136: mov eax, dword ptr [esp + 8]
        R.m.w32(((0x9d01c4) | 0) >>> 0, (R.eax >>> 0)); // 60c13a: mov dword ptr [0x9d01c4], eax
        R.eax = (0x1) | 0; // 60c13f: mov eax, 1
        return R.ret(0); // 60c144: ret 
      case 0x60c145:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d01c8) | 0) >>> 0), 32); // 60c145: cmp eax, dword ptr [0x9d01c8]
        if (!R.zf) { pc = 0x60c15d; continue; } // 60c14b: jne 0x60c15d
        pc = 0x60c14d; continue;
      case 0x60c14d:
        R.ecx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60c14d: mov ecx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60c151: mov eax, 1
        R.m.w32(((0x9d01c8) | 0) >>> 0, (R.ecx >>> 0)); // 60c156: mov dword ptr [0x9d01c8], ecx
        return R.ret(0); // 60c15c: ret 
      case 0x60c15d:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d01cc) | 0) >>> 0), 32); // 60c15d: cmp eax, dword ptr [0x9d01cc]
        if (!R.zf) { pc = 0x60c175; continue; } // 60c163: jne 0x60c175
        pc = 0x60c165; continue;
      case 0x60c165:
        R.edx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60c165: mov edx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60c169: mov eax, 1
        R.m.w32(((0x9d01cc) | 0) >>> 0, (R.edx >>> 0)); // 60c16e: mov dword ptr [0x9d01cc], edx
        return R.ret(0); // 60c174: ret 
      case 0x60c175:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d01d0) | 0) >>> 0), 32); // 60c175: cmp eax, dword ptr [0x9d01d0]
        if (!R.zf) { pc = 0x60c18c; continue; } // 60c17b: jne 0x60c18c
        pc = 0x60c17d; continue;
      case 0x60c17d:
        R.eax = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60c17d: mov eax, dword ptr [esp + 8]
        R.m.w32(((0x9d01d0) | 0) >>> 0, (R.eax >>> 0)); // 60c181: mov dword ptr [0x9d01d0], eax
        R.eax = (0x1) | 0; // 60c186: mov eax, 1
        return R.ret(0); // 60c18b: ret 
      case 0x60c18c:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d01d4) | 0) >>> 0), 32); // 60c18c: cmp eax, dword ptr [0x9d01d4]
        if (!R.zf) { pc = 0x60c1a4; continue; } // 60c192: jne 0x60c1a4
        pc = 0x60c194; continue;
      case 0x60c194:
        R.ecx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60c194: mov ecx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60c198: mov eax, 1
        R.m.w32(((0x9d01d4) | 0) >>> 0, (R.ecx >>> 0)); // 60c19d: mov dword ptr [0x9d01d4], ecx
        return R.ret(0); // 60c1a3: ret 
      case 0x60c1a4:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d01d8) | 0) >>> 0), 32); // 60c1a4: cmp eax, dword ptr [0x9d01d8]
        if (!R.zf) { pc = 0x60c1bc; continue; } // 60c1aa: jne 0x60c1bc
        pc = 0x60c1ac; continue;
      case 0x60c1ac:
        R.edx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60c1ac: mov edx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60c1b0: mov eax, 1
        R.m.w32(((0x9d01d8) | 0) >>> 0, (R.edx >>> 0)); // 60c1b5: mov dword ptr [0x9d01d8], edx
        return R.ret(0); // 60c1bb: ret 
      case 0x60c1bc:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d01dc) | 0) >>> 0), 32); // 60c1bc: cmp eax, dword ptr [0x9d01dc]
        if (!R.zf) { pc = 0x60c1d3; continue; } // 60c1c2: jne 0x60c1d3
        pc = 0x60c1c4; continue;
      case 0x60c1c4:
        R.eax = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60c1c4: mov eax, dword ptr [esp + 8]
        R.m.w32(((0x9d01dc) | 0) >>> 0, (R.eax >>> 0)); // 60c1c8: mov dword ptr [0x9d01dc], eax
        R.eax = (0x1) | 0; // 60c1cd: mov eax, 1
        return R.ret(0); // 60c1d2: ret 
      case 0x60c1d3:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d01e0) | 0) >>> 0), 32); // 60c1d3: cmp eax, dword ptr [0x9d01e0]
        if (!R.zf) { pc = 0x60c1eb; continue; } // 60c1d9: jne 0x60c1eb
        pc = 0x60c1db; continue;
      case 0x60c1db:
        R.ecx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60c1db: mov ecx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60c1df: mov eax, 1
        R.m.w32(((0x9d01e0) | 0) >>> 0, (R.ecx >>> 0)); // 60c1e4: mov dword ptr [0x9d01e0], ecx
        return R.ret(0); // 60c1ea: ret 
      case 0x60c1eb:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d01e4) | 0) >>> 0), 32); // 60c1eb: cmp eax, dword ptr [0x9d01e4]
        if (!R.zf) { pc = 0x60c203; continue; } // 60c1f1: jne 0x60c203
        pc = 0x60c1f3; continue;
      case 0x60c1f3:
        R.edx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60c1f3: mov edx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60c1f7: mov eax, 1
        R.m.w32(((0x9d01e4) | 0) >>> 0, (R.edx >>> 0)); // 60c1fc: mov dword ptr [0x9d01e4], edx
        return R.ret(0); // 60c202: ret 
      case 0x60c203:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d01e8) | 0) >>> 0), 32); // 60c203: cmp eax, dword ptr [0x9d01e8]
        if (!R.zf) { pc = 0x60c21a; continue; } // 60c209: jne 0x60c21a
        pc = 0x60c20b; continue;
      case 0x60c20b:
        R.eax = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60c20b: mov eax, dword ptr [esp + 8]
        R.m.w32(((0x9d01e8) | 0) >>> 0, (R.eax >>> 0)); // 60c20f: mov dword ptr [0x9d01e8], eax
        R.eax = (0x1) | 0; // 60c214: mov eax, 1
        return R.ret(0); // 60c219: ret 
      case 0x60c21a:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d01ec) | 0) >>> 0), 32); // 60c21a: cmp eax, dword ptr [0x9d01ec]
        if (!R.zf) { pc = 0x60c232; continue; } // 60c220: jne 0x60c232
        pc = 0x60c222; continue;
      case 0x60c222:
        R.ecx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60c222: mov ecx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60c226: mov eax, 1
        R.m.w32(((0x9d01ec) | 0) >>> 0, (R.ecx >>> 0)); // 60c22b: mov dword ptr [0x9d01ec], ecx
        return R.ret(0); // 60c231: ret 
      case 0x60c232:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d01f0) | 0) >>> 0), 32); // 60c232: cmp eax, dword ptr [0x9d01f0]
        if (!R.zf) { pc = 0x60c24a; continue; } // 60c238: jne 0x60c24a
        pc = 0x60c23a; continue;
      case 0x60c23a:
        R.edx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60c23a: mov edx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60c23e: mov eax, 1
        R.m.w32(((0x9d01f0) | 0) >>> 0, (R.edx >>> 0)); // 60c243: mov dword ptr [0x9d01f0], edx
        return R.ret(0); // 60c249: ret 
      case 0x60c24a:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d01f4) | 0) >>> 0), 32); // 60c24a: cmp eax, dword ptr [0x9d01f4]
        if (!R.zf) { pc = 0x60c261; continue; } // 60c250: jne 0x60c261
        pc = 0x60c252; continue;
      case 0x60c252:
        R.eax = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60c252: mov eax, dword ptr [esp + 8]
        R.m.w32(((0x9d01f4) | 0) >>> 0, (R.eax >>> 0)); // 60c256: mov dword ptr [0x9d01f4], eax
        R.eax = (0x1) | 0; // 60c25b: mov eax, 1
        return R.ret(0); // 60c260: ret 
      case 0x60c261:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d01f8) | 0) >>> 0), 32); // 60c261: cmp eax, dword ptr [0x9d01f8]
        if (!R.zf) { pc = 0x60c279; continue; } // 60c267: jne 0x60c279
        pc = 0x60c269; continue;
      case 0x60c269:
        R.ecx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60c269: mov ecx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60c26d: mov eax, 1
        R.m.w32(((0x9d01f8) | 0) >>> 0, (R.ecx >>> 0)); // 60c272: mov dword ptr [0x9d01f8], ecx
        return R.ret(0); // 60c278: ret 
      case 0x60c279:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d01fc) | 0) >>> 0), 32); // 60c279: cmp eax, dword ptr [0x9d01fc]
        if (!R.zf) { pc = 0x60c291; continue; } // 60c27f: jne 0x60c291
        pc = 0x60c281; continue;
      case 0x60c281:
        R.edx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60c281: mov edx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60c285: mov eax, 1
        R.m.w32(((0x9d01fc) | 0) >>> 0, (R.edx >>> 0)); // 60c28a: mov dword ptr [0x9d01fc], edx
        return R.ret(0); // 60c290: ret 
      case 0x60c291:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0200) | 0) >>> 0), 32); // 60c291: cmp eax, dword ptr [0x9d0200]
        if (!R.zf) { pc = 0x60c2a8; continue; } // 60c297: jne 0x60c2a8
        pc = 0x60c299; continue;
      case 0x60c299:
        R.eax = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60c299: mov eax, dword ptr [esp + 8]
        R.m.w32(((0x9d0200) | 0) >>> 0, (R.eax >>> 0)); // 60c29d: mov dword ptr [0x9d0200], eax
        R.eax = (0x1) | 0; // 60c2a2: mov eax, 1
        return R.ret(0); // 60c2a7: ret 
      case 0x60c2a8:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0204) | 0) >>> 0), 32); // 60c2a8: cmp eax, dword ptr [0x9d0204]
        if (!R.zf) { pc = 0x60c2c0; continue; } // 60c2ae: jne 0x60c2c0
        pc = 0x60c2b0; continue;
      case 0x60c2b0:
        R.ecx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60c2b0: mov ecx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60c2b4: mov eax, 1
        R.m.w32(((0x9d0204) | 0) >>> 0, (R.ecx >>> 0)); // 60c2b9: mov dword ptr [0x9d0204], ecx
        return R.ret(0); // 60c2bf: ret 
      case 0x60c2c0:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0208) | 0) >>> 0), 32); // 60c2c0: cmp eax, dword ptr [0x9d0208]
        if (!R.zf) { pc = 0x60c2d8; continue; } // 60c2c6: jne 0x60c2d8
        pc = 0x60c2c8; continue;
      case 0x60c2c8:
        R.edx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60c2c8: mov edx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60c2cc: mov eax, 1
        R.m.w32(((0x9d0208) | 0) >>> 0, (R.edx >>> 0)); // 60c2d1: mov dword ptr [0x9d0208], edx
        return R.ret(0); // 60c2d7: ret 
      case 0x60c2d8:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d020c) | 0) >>> 0), 32); // 60c2d8: cmp eax, dword ptr [0x9d020c]
        if (!R.zf) { pc = 0x60c2ef; continue; } // 60c2de: jne 0x60c2ef
        pc = 0x60c2e0; continue;
      case 0x60c2e0:
        R.eax = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60c2e0: mov eax, dword ptr [esp + 8]
        R.m.w32(((0x9d020c) | 0) >>> 0, (R.eax >>> 0)); // 60c2e4: mov dword ptr [0x9d020c], eax
        R.eax = (0x1) | 0; // 60c2e9: mov eax, 1
        return R.ret(0); // 60c2ee: ret 
      case 0x60c2ef:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0210) | 0) >>> 0), 32); // 60c2ef: cmp eax, dword ptr [0x9d0210]
        if (!R.zf) { pc = 0x60c307; continue; } // 60c2f5: jne 0x60c307
        pc = 0x60c2f7; continue;
      case 0x60c2f7:
        R.ecx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60c2f7: mov ecx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60c2fb: mov eax, 1
        R.m.w32(((0x9d0210) | 0) >>> 0, (R.ecx >>> 0)); // 60c300: mov dword ptr [0x9d0210], ecx
        return R.ret(0); // 60c306: ret 
      case 0x60c307:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0214) | 0) >>> 0), 32); // 60c307: cmp eax, dword ptr [0x9d0214]
        if (!R.zf) { pc = 0x60c31f; continue; } // 60c30d: jne 0x60c31f
        pc = 0x60c30f; continue;
      case 0x60c30f:
        R.edx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60c30f: mov edx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60c313: mov eax, 1
        R.m.w32(((0x9d0214) | 0) >>> 0, (R.edx >>> 0)); // 60c318: mov dword ptr [0x9d0214], edx
        return R.ret(0); // 60c31e: ret 
      case 0x60c31f:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0218) | 0) >>> 0), 32); // 60c31f: cmp eax, dword ptr [0x9d0218]
        if (!R.zf) { pc = 0x60c336; continue; } // 60c325: jne 0x60c336
        pc = 0x60c327; continue;
      case 0x60c327:
        R.eax = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60c327: mov eax, dword ptr [esp + 8]
        R.m.w32(((0x9d0218) | 0) >>> 0, (R.eax >>> 0)); // 60c32b: mov dword ptr [0x9d0218], eax
        R.eax = (0x1) | 0; // 60c330: mov eax, 1
        return R.ret(0); // 60c335: ret 
      case 0x60c336:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d021c) | 0) >>> 0), 32); // 60c336: cmp eax, dword ptr [0x9d021c]
        if (!R.zf) { pc = 0x60c34e; continue; } // 60c33c: jne 0x60c34e
        pc = 0x60c33e; continue;
      case 0x60c33e:
        R.ecx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60c33e: mov ecx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60c342: mov eax, 1
        R.m.w32(((0x9d021c) | 0) >>> 0, (R.ecx >>> 0)); // 60c347: mov dword ptr [0x9d021c], ecx
        return R.ret(0); // 60c34d: ret 
      case 0x60c34e:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0220) | 0) >>> 0), 32); // 60c34e: cmp eax, dword ptr [0x9d0220]
        if (!R.zf) { pc = 0x60c366; continue; } // 60c354: jne 0x60c366
        pc = 0x60c356; continue;
      case 0x60c356:
        R.edx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60c356: mov edx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60c35a: mov eax, 1
        R.m.w32(((0x9d0220) | 0) >>> 0, (R.edx >>> 0)); // 60c35f: mov dword ptr [0x9d0220], edx
        return R.ret(0); // 60c365: ret 
      case 0x60c366:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0224) | 0) >>> 0), 32); // 60c366: cmp eax, dword ptr [0x9d0224]
        if (!R.zf) { pc = 0x60c37d; continue; } // 60c36c: jne 0x60c37d
        pc = 0x60c36e; continue;
      case 0x60c36e:
        R.eax = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60c36e: mov eax, dword ptr [esp + 8]
        R.m.w32(((0x9d0224) | 0) >>> 0, (R.eax >>> 0)); // 60c372: mov dword ptr [0x9d0224], eax
        R.eax = (0x1) | 0; // 60c377: mov eax, 1
        return R.ret(0); // 60c37c: ret 
      case 0x60c37d:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0228) | 0) >>> 0), 32); // 60c37d: cmp eax, dword ptr [0x9d0228]
        if (!R.zf) { pc = 0x60c395; continue; } // 60c383: jne 0x60c395
        pc = 0x60c385; continue;
      case 0x60c385:
        R.ecx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60c385: mov ecx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60c389: mov eax, 1
        R.m.w32(((0x9d0228) | 0) >>> 0, (R.ecx >>> 0)); // 60c38e: mov dword ptr [0x9d0228], ecx
        return R.ret(0); // 60c394: ret 
      case 0x60c395:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d022c) | 0) >>> 0), 32); // 60c395: cmp eax, dword ptr [0x9d022c]
        if (!R.zf) { pc = 0x60c3ad; continue; } // 60c39b: jne 0x60c3ad
        pc = 0x60c39d; continue;
      case 0x60c39d:
        R.edx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60c39d: mov edx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60c3a1: mov eax, 1
        R.m.w32(((0x9d022c) | 0) >>> 0, (R.edx >>> 0)); // 60c3a6: mov dword ptr [0x9d022c], edx
        return R.ret(0); // 60c3ac: ret 
      case 0x60c3ad:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0230) | 0) >>> 0), 32); // 60c3ad: cmp eax, dword ptr [0x9d0230]
        if (!R.zf) { pc = 0x60c3c4; continue; } // 60c3b3: jne 0x60c3c4
        pc = 0x60c3b5; continue;
      case 0x60c3b5:
        R.eax = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60c3b5: mov eax, dword ptr [esp + 8]
        R.m.w32(((0x9d0230) | 0) >>> 0, (R.eax >>> 0)); // 60c3b9: mov dword ptr [0x9d0230], eax
        R.eax = (0x1) | 0; // 60c3be: mov eax, 1
        return R.ret(0); // 60c3c3: ret 
      case 0x60c3c4:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0234) | 0) >>> 0), 32); // 60c3c4: cmp eax, dword ptr [0x9d0234]
        if (!R.zf) { pc = 0x60c3dc; continue; } // 60c3ca: jne 0x60c3dc
        pc = 0x60c3cc; continue;
      case 0x60c3cc:
        R.ecx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60c3cc: mov ecx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60c3d0: mov eax, 1
        R.m.w32(((0x9d0234) | 0) >>> 0, (R.ecx >>> 0)); // 60c3d5: mov dword ptr [0x9d0234], ecx
        return R.ret(0); // 60c3db: ret 
      case 0x60c3dc:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0238) | 0) >>> 0), 32); // 60c3dc: cmp eax, dword ptr [0x9d0238]
        if (!R.zf) { pc = 0x60c3f4; continue; } // 60c3e2: jne 0x60c3f4
        pc = 0x60c3e4; continue;
      case 0x60c3e4:
        R.edx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60c3e4: mov edx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60c3e8: mov eax, 1
        R.m.w32(((0x9d0238) | 0) >>> 0, (R.edx >>> 0)); // 60c3ed: mov dword ptr [0x9d0238], edx
        return R.ret(0); // 60c3f3: ret 
      case 0x60c3f4:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d023c) | 0) >>> 0), 32); // 60c3f4: cmp eax, dword ptr [0x9d023c]
        if (!R.zf) { pc = 0x60c40b; continue; } // 60c3fa: jne 0x60c40b
        pc = 0x60c3fc; continue;
      case 0x60c3fc:
        R.eax = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60c3fc: mov eax, dword ptr [esp + 8]
        R.m.w32(((0x9d023c) | 0) >>> 0, (R.eax >>> 0)); // 60c400: mov dword ptr [0x9d023c], eax
        R.eax = (0x1) | 0; // 60c405: mov eax, 1
        return R.ret(0); // 60c40a: ret 
      case 0x60c40b:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0240) | 0) >>> 0), 32); // 60c40b: cmp eax, dword ptr [0x9d0240]
        if (!R.zf) { pc = 0x60c423; continue; } // 60c411: jne 0x60c423
        pc = 0x60c413; continue;
      case 0x60c413:
        R.ecx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60c413: mov ecx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60c417: mov eax, 1
        R.m.w32(((0x9d0240) | 0) >>> 0, (R.ecx >>> 0)); // 60c41c: mov dword ptr [0x9d0240], ecx
        return R.ret(0); // 60c422: ret 
      case 0x60c423:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0244) | 0) >>> 0), 32); // 60c423: cmp eax, dword ptr [0x9d0244]
        if (!R.zf) { pc = 0x60c43b; continue; } // 60c429: jne 0x60c43b
        pc = 0x60c42b; continue;
      case 0x60c42b:
        R.edx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60c42b: mov edx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60c42f: mov eax, 1
        R.m.w32(((0x9d0244) | 0) >>> 0, (R.edx >>> 0)); // 60c434: mov dword ptr [0x9d0244], edx
        return R.ret(0); // 60c43a: ret 
      case 0x60c43b:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0248) | 0) >>> 0), 32); // 60c43b: cmp eax, dword ptr [0x9d0248]
        if (!R.zf) { pc = 0x60c452; continue; } // 60c441: jne 0x60c452
        pc = 0x60c443; continue;
      case 0x60c443:
        R.eax = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60c443: mov eax, dword ptr [esp + 8]
        R.m.w32(((0x9d0248) | 0) >>> 0, (R.eax >>> 0)); // 60c447: mov dword ptr [0x9d0248], eax
        R.eax = (0x1) | 0; // 60c44c: mov eax, 1
        return R.ret(0); // 60c451: ret 
      case 0x60c452:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d024c) | 0) >>> 0), 32); // 60c452: cmp eax, dword ptr [0x9d024c]
        if (!R.zf) { pc = 0x60c46a; continue; } // 60c458: jne 0x60c46a
        pc = 0x60c45a; continue;
      case 0x60c45a:
        R.ecx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60c45a: mov ecx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60c45e: mov eax, 1
        R.m.w32(((0x9d024c) | 0) >>> 0, (R.ecx >>> 0)); // 60c463: mov dword ptr [0x9d024c], ecx
        return R.ret(0); // 60c469: ret 
      case 0x60c46a:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0250) | 0) >>> 0), 32); // 60c46a: cmp eax, dword ptr [0x9d0250]
        if (!R.zf) { pc = 0x60c482; continue; } // 60c470: jne 0x60c482
        pc = 0x60c472; continue;
      case 0x60c472:
        R.edx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60c472: mov edx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60c476: mov eax, 1
        R.m.w32(((0x9d0250) | 0) >>> 0, (R.edx >>> 0)); // 60c47b: mov dword ptr [0x9d0250], edx
        return R.ret(0); // 60c481: ret 
      case 0x60c482:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0254) | 0) >>> 0), 32); // 60c482: cmp eax, dword ptr [0x9d0254]
        if (!R.zf) { pc = 0x60c499; continue; } // 60c488: jne 0x60c499
        pc = 0x60c48a; continue;
      case 0x60c48a:
        R.eax = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60c48a: mov eax, dword ptr [esp + 8]
        R.m.w32(((0x9d0254) | 0) >>> 0, (R.eax >>> 0)); // 60c48e: mov dword ptr [0x9d0254], eax
        R.eax = (0x1) | 0; // 60c493: mov eax, 1
        return R.ret(0); // 60c498: ret 
      case 0x60c499:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0258) | 0) >>> 0), 32); // 60c499: cmp eax, dword ptr [0x9d0258]
        if (!R.zf) { pc = 0x60c4b1; continue; } // 60c49f: jne 0x60c4b1
        pc = 0x60c4a1; continue;
      case 0x60c4a1:
        R.ecx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60c4a1: mov ecx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60c4a5: mov eax, 1
        R.m.w32(((0x9d0258) | 0) >>> 0, (R.ecx >>> 0)); // 60c4aa: mov dword ptr [0x9d0258], ecx
        return R.ret(0); // 60c4b0: ret 
      case 0x60c4b1:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d025c) | 0) >>> 0), 32); // 60c4b1: cmp eax, dword ptr [0x9d025c]
        if (!R.zf) { pc = 0x60c4c9; continue; } // 60c4b7: jne 0x60c4c9
        pc = 0x60c4b9; continue;
      case 0x60c4b9:
        R.edx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60c4b9: mov edx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60c4bd: mov eax, 1
        R.m.w32(((0x9d025c) | 0) >>> 0, (R.edx >>> 0)); // 60c4c2: mov dword ptr [0x9d025c], edx
        return R.ret(0); // 60c4c8: ret 
      case 0x60c4c9:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0260) | 0) >>> 0), 32); // 60c4c9: cmp eax, dword ptr [0x9d0260]
        if (!R.zf) { pc = 0x60c4e0; continue; } // 60c4cf: jne 0x60c4e0
        pc = 0x60c4d1; continue;
      case 0x60c4d1:
        R.eax = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60c4d1: mov eax, dword ptr [esp + 8]
        R.m.w32(((0x9d0260) | 0) >>> 0, (R.eax >>> 0)); // 60c4d5: mov dword ptr [0x9d0260], eax
        R.eax = (0x1) | 0; // 60c4da: mov eax, 1
        return R.ret(0); // 60c4df: ret 
      case 0x60c4e0:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0264) | 0) >>> 0), 32); // 60c4e0: cmp eax, dword ptr [0x9d0264]
        if (!R.zf) { pc = 0x60c4f8; continue; } // 60c4e6: jne 0x60c4f8
        pc = 0x60c4e8; continue;
      case 0x60c4e8:
        R.ecx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60c4e8: mov ecx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60c4ec: mov eax, 1
        R.m.w32(((0x9d0264) | 0) >>> 0, (R.ecx >>> 0)); // 60c4f1: mov dword ptr [0x9d0264], ecx
        return R.ret(0); // 60c4f7: ret 
      case 0x60c4f8:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0268) | 0) >>> 0), 32); // 60c4f8: cmp eax, dword ptr [0x9d0268]
        if (!R.zf) { pc = 0x60c510; continue; } // 60c4fe: jne 0x60c510
        pc = 0x60c500; continue;
      case 0x60c500:
        R.edx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60c500: mov edx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60c504: mov eax, 1
        R.m.w32(((0x9d0268) | 0) >>> 0, (R.edx >>> 0)); // 60c509: mov dword ptr [0x9d0268], edx
        return R.ret(0); // 60c50f: ret 
      case 0x60c510:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d026c) | 0) >>> 0), 32); // 60c510: cmp eax, dword ptr [0x9d026c]
        if (!R.zf) { pc = 0x60c527; continue; } // 60c516: jne 0x60c527
        pc = 0x60c518; continue;
      case 0x60c518:
        R.eax = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60c518: mov eax, dword ptr [esp + 8]
        R.m.w32(((0x9d026c) | 0) >>> 0, (R.eax >>> 0)); // 60c51c: mov dword ptr [0x9d026c], eax
        R.eax = (0x1) | 0; // 60c521: mov eax, 1
        return R.ret(0); // 60c526: ret 
      case 0x60c527:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0270) | 0) >>> 0), 32); // 60c527: cmp eax, dword ptr [0x9d0270]
        if (!R.zf) { pc = 0x60c53f; continue; } // 60c52d: jne 0x60c53f
        pc = 0x60c52f; continue;
      case 0x60c52f:
        R.ecx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60c52f: mov ecx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60c533: mov eax, 1
        R.m.w32(((0x9d0270) | 0) >>> 0, (R.ecx >>> 0)); // 60c538: mov dword ptr [0x9d0270], ecx
        return R.ret(0); // 60c53e: ret 
      case 0x60c53f:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0274) | 0) >>> 0), 32); // 60c53f: cmp eax, dword ptr [0x9d0274]
        if (!R.zf) { pc = 0x60c557; continue; } // 60c545: jne 0x60c557
        pc = 0x60c547; continue;
      case 0x60c547:
        R.edx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60c547: mov edx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60c54b: mov eax, 1
        R.m.w32(((0x9d0274) | 0) >>> 0, (R.edx >>> 0)); // 60c550: mov dword ptr [0x9d0274], edx
        return R.ret(0); // 60c556: ret 
      case 0x60c557:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0278) | 0) >>> 0), 32); // 60c557: cmp eax, dword ptr [0x9d0278]
        if (!R.zf) { pc = 0x60c56e; continue; } // 60c55d: jne 0x60c56e
        pc = 0x60c55f; continue;
      case 0x60c55f:
        R.eax = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60c55f: mov eax, dword ptr [esp + 8]
        R.m.w32(((0x9d0278) | 0) >>> 0, (R.eax >>> 0)); // 60c563: mov dword ptr [0x9d0278], eax
        R.eax = (0x1) | 0; // 60c568: mov eax, 1
        return R.ret(0); // 60c56d: ret 
      case 0x60c56e:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d027c) | 0) >>> 0), 32); // 60c56e: cmp eax, dword ptr [0x9d027c]
        if (!R.zf) { pc = 0x60c586; continue; } // 60c574: jne 0x60c586
        pc = 0x60c576; continue;
      case 0x60c576:
        R.ecx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60c576: mov ecx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60c57a: mov eax, 1
        R.m.w32(((0x9d027c) | 0) >>> 0, (R.ecx >>> 0)); // 60c57f: mov dword ptr [0x9d027c], ecx
        return R.ret(0); // 60c585: ret 
      case 0x60c586:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0354) | 0) >>> 0), 32); // 60c586: cmp eax, dword ptr [0x9d0354]
        if (!R.zf) { pc = 0x60c59e; continue; } // 60c58c: jne 0x60c59e
        pc = 0x60c58e; continue;
      case 0x60c58e:
        R.edx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60c58e: mov edx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60c592: mov eax, 1
        R.m.w32(((0x9d0354) | 0) >>> 0, (R.edx >>> 0)); // 60c597: mov dword ptr [0x9d0354], edx
        return R.ret(0); // 60c59d: ret 
      case 0x60c59e:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0280) | 0) >>> 0), 32); // 60c59e: cmp eax, dword ptr [0x9d0280]
        if (!R.zf) { pc = 0x60c5b5; continue; } // 60c5a4: jne 0x60c5b5
        pc = 0x60c5a6; continue;
      case 0x60c5a6:
        R.eax = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60c5a6: mov eax, dword ptr [esp + 8]
        R.m.w32(((0x9d0280) | 0) >>> 0, (R.eax >>> 0)); // 60c5aa: mov dword ptr [0x9d0280], eax
        R.eax = (0x1) | 0; // 60c5af: mov eax, 1
        return R.ret(0); // 60c5b4: ret 
      case 0x60c5b5:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0284) | 0) >>> 0), 32); // 60c5b5: cmp eax, dword ptr [0x9d0284]
        if (!R.zf) { pc = 0x60c5cd; continue; } // 60c5bb: jne 0x60c5cd
        pc = 0x60c5bd; continue;
      case 0x60c5bd:
        R.ecx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60c5bd: mov ecx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60c5c1: mov eax, 1
        R.m.w32(((0x9d0284) | 0) >>> 0, (R.ecx >>> 0)); // 60c5c6: mov dword ptr [0x9d0284], ecx
        return R.ret(0); // 60c5cc: ret 
      case 0x60c5cd:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0288) | 0) >>> 0), 32); // 60c5cd: cmp eax, dword ptr [0x9d0288]
        if (!R.zf) { pc = 0x60c5e5; continue; } // 60c5d3: jne 0x60c5e5
        pc = 0x60c5d5; continue;
      case 0x60c5d5:
        R.edx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60c5d5: mov edx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60c5d9: mov eax, 1
        R.m.w32(((0x9d0288) | 0) >>> 0, (R.edx >>> 0)); // 60c5de: mov dword ptr [0x9d0288], edx
        return R.ret(0); // 60c5e4: ret 
      case 0x60c5e5:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d028c) | 0) >>> 0), 32); // 60c5e5: cmp eax, dword ptr [0x9d028c]
        if (!R.zf) { pc = 0x60c5fc; continue; } // 60c5eb: jne 0x60c5fc
        pc = 0x60c5ed; continue;
      case 0x60c5ed:
        R.eax = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60c5ed: mov eax, dword ptr [esp + 8]
        R.m.w32(((0x9d028c) | 0) >>> 0, (R.eax >>> 0)); // 60c5f1: mov dword ptr [0x9d028c], eax
        R.eax = (0x1) | 0; // 60c5f6: mov eax, 1
        return R.ret(0); // 60c5fb: ret 
      case 0x60c5fc:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0290) | 0) >>> 0), 32); // 60c5fc: cmp eax, dword ptr [0x9d0290]
        if (!R.zf) { pc = 0x60c614; continue; } // 60c602: jne 0x60c614
        pc = 0x60c604; continue;
      case 0x60c604:
        R.ecx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60c604: mov ecx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60c608: mov eax, 1
        R.m.w32(((0x9d0290) | 0) >>> 0, (R.ecx >>> 0)); // 60c60d: mov dword ptr [0x9d0290], ecx
        return R.ret(0); // 60c613: ret 
      case 0x60c614:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0294) | 0) >>> 0), 32); // 60c614: cmp eax, dword ptr [0x9d0294]
        if (!R.zf) { pc = 0x60c62c; continue; } // 60c61a: jne 0x60c62c
        pc = 0x60c61c; continue;
      case 0x60c61c:
        R.edx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60c61c: mov edx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60c620: mov eax, 1
        R.m.w32(((0x9d0294) | 0) >>> 0, (R.edx >>> 0)); // 60c625: mov dword ptr [0x9d0294], edx
        return R.ret(0); // 60c62b: ret 
      case 0x60c62c:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0298) | 0) >>> 0), 32); // 60c62c: cmp eax, dword ptr [0x9d0298]
        if (!R.zf) { pc = 0x60c643; continue; } // 60c632: jne 0x60c643
        pc = 0x60c634; continue;
      case 0x60c634:
        R.eax = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60c634: mov eax, dword ptr [esp + 8]
        R.m.w32(((0x9d0298) | 0) >>> 0, (R.eax >>> 0)); // 60c638: mov dword ptr [0x9d0298], eax
        R.eax = (0x1) | 0; // 60c63d: mov eax, 1
        return R.ret(0); // 60c642: ret 
      case 0x60c643:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d029c) | 0) >>> 0), 32); // 60c643: cmp eax, dword ptr [0x9d029c]
        if (!R.zf) { pc = 0x60c65b; continue; } // 60c649: jne 0x60c65b
        pc = 0x60c64b; continue;
      case 0x60c64b:
        R.ecx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60c64b: mov ecx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60c64f: mov eax, 1
        R.m.w32(((0x9d029c) | 0) >>> 0, (R.ecx >>> 0)); // 60c654: mov dword ptr [0x9d029c], ecx
        return R.ret(0); // 60c65a: ret 
      case 0x60c65b:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d02a0) | 0) >>> 0), 32); // 60c65b: cmp eax, dword ptr [0x9d02a0]
        if (!R.zf) { pc = 0x60c673; continue; } // 60c661: jne 0x60c673
        pc = 0x60c663; continue;
      case 0x60c663:
        R.edx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60c663: mov edx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60c667: mov eax, 1
        R.m.w32(((0x9d02a0) | 0) >>> 0, (R.edx >>> 0)); // 60c66c: mov dword ptr [0x9d02a0], edx
        return R.ret(0); // 60c672: ret 
      case 0x60c673:
        R.sub((R.eax >>> 0), R.m.u32(((0xb63cdc) | 0) >>> 0), 32); // 60c673: cmp eax, dword ptr [0xb63cdc]
        if (!R.zf) { pc = 0x60c68a; continue; } // 60c679: jne 0x60c68a
        pc = 0x60c67b; continue;
      case 0x60c67b:
        R.eax = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60c67b: mov eax, dword ptr [esp + 8]
        R.m.w32(((0xb63cdc) | 0) >>> 0, (R.eax >>> 0)); // 60c67f: mov dword ptr [0xb63cdc], eax
        R.eax = (0x1) | 0; // 60c684: mov eax, 1
        return R.ret(0); // 60c689: ret 
      case 0x60c68a:
        R.sub((R.eax >>> 0), R.m.u32(((0xb63c9c) | 0) >>> 0), 32); // 60c68a: cmp eax, dword ptr [0xb63c9c]
        if (!R.zf) { pc = 0x60c6a2; continue; } // 60c690: jne 0x60c6a2
        pc = 0x60c692; continue;
      case 0x60c692:
        R.ecx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60c692: mov ecx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60c696: mov eax, 1
        R.m.w32(((0xb63c9c) | 0) >>> 0, (R.ecx >>> 0)); // 60c69b: mov dword ptr [0xb63c9c], ecx
        return R.ret(0); // 60c6a1: ret 
      case 0x60c6a2:
        R.sub((R.eax >>> 0), R.m.u32(((0xb63cbc) | 0) >>> 0), 32); // 60c6a2: cmp eax, dword ptr [0xb63cbc]
        if (!R.zf) { pc = 0x60c6ba; continue; } // 60c6a8: jne 0x60c6ba
        pc = 0x60c6aa; continue;
      case 0x60c6aa:
        R.edx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60c6aa: mov edx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60c6ae: mov eax, 1
        R.m.w32(((0xb63cbc) | 0) >>> 0, (R.edx >>> 0)); // 60c6b3: mov dword ptr [0xb63cbc], edx
        return R.ret(0); // 60c6b9: ret 
      case 0x60c6ba:
        R.sub((R.eax >>> 0), R.m.u32(((0xb63ca0) | 0) >>> 0), 32); // 60c6ba: cmp eax, dword ptr [0xb63ca0]
        if (!R.zf) { pc = 0x60c6d1; continue; } // 60c6c0: jne 0x60c6d1
        pc = 0x60c6c2; continue;
      case 0x60c6c2:
        R.eax = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60c6c2: mov eax, dword ptr [esp + 8]
        R.m.w32(((0xb63ca0) | 0) >>> 0, (R.eax >>> 0)); // 60c6c6: mov dword ptr [0xb63ca0], eax
        R.eax = (0x1) | 0; // 60c6cb: mov eax, 1
        return R.ret(0); // 60c6d0: ret 
      case 0x60c6d1:
        R.sub((R.eax >>> 0), R.m.u32(((0xb63ce8) | 0) >>> 0), 32); // 60c6d1: cmp eax, dword ptr [0xb63ce8]
        if (!R.zf) { pc = 0x60c6e9; continue; } // 60c6d7: jne 0x60c6e9
        pc = 0x60c6d9; continue;
      case 0x60c6d9:
        R.ecx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60c6d9: mov ecx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60c6dd: mov eax, 1
        R.m.w32(((0xb63ce8) | 0) >>> 0, (R.ecx >>> 0)); // 60c6e2: mov dword ptr [0xb63ce8], ecx
        return R.ret(0); // 60c6e8: ret 
      case 0x60c6e9:
        R.sub((R.eax >>> 0), R.m.u32(((0xb63cac) | 0) >>> 0), 32); // 60c6e9: cmp eax, dword ptr [0xb63cac]
        if (!R.zf) { pc = 0x60c701; continue; } // 60c6ef: jne 0x60c701
        pc = 0x60c6f1; continue;
      case 0x60c6f1:
        R.edx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60c6f1: mov edx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60c6f5: mov eax, 1
        R.m.w32(((0xb63cac) | 0) >>> 0, (R.edx >>> 0)); // 60c6fa: mov dword ptr [0xb63cac], edx
        return R.ret(0); // 60c700: ret 
      case 0x60c701:
        R.sub((R.eax >>> 0), R.m.u32(((0xb63cd8) | 0) >>> 0), 32); // 60c701: cmp eax, dword ptr [0xb63cd8]
        if (!R.zf) { pc = 0x60c718; continue; } // 60c707: jne 0x60c718
        pc = 0x60c709; continue;
      case 0x60c709:
        R.eax = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60c709: mov eax, dword ptr [esp + 8]
        R.m.w32(((0xb63cd8) | 0) >>> 0, (R.eax >>> 0)); // 60c70d: mov dword ptr [0xb63cd8], eax
        R.eax = (0x1) | 0; // 60c712: mov eax, 1
        return R.ret(0); // 60c717: ret 
      case 0x60c718:
        R.sub((R.eax >>> 0), R.m.u32(((0xb63cd0) | 0) >>> 0), 32); // 60c718: cmp eax, dword ptr [0xb63cd0]
        if (!R.zf) { pc = 0x60c730; continue; } // 60c71e: jne 0x60c730
        pc = 0x60c720; continue;
      case 0x60c720:
        R.ecx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60c720: mov ecx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60c724: mov eax, 1
        R.m.w32(((0xb63cd0) | 0) >>> 0, (R.ecx >>> 0)); // 60c729: mov dword ptr [0xb63cd0], ecx
        return R.ret(0); // 60c72f: ret 
      case 0x60c730:
        R.sub((R.eax >>> 0), R.m.u32(((0xb63cb4) | 0) >>> 0), 32); // 60c730: cmp eax, dword ptr [0xb63cb4]
        if (!R.zf) { pc = 0x60c748; continue; } // 60c736: jne 0x60c748
        pc = 0x60c738; continue;
      case 0x60c738:
        R.edx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60c738: mov edx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60c73c: mov eax, 1
        R.m.w32(((0xb63cb4) | 0) >>> 0, (R.edx >>> 0)); // 60c741: mov dword ptr [0xb63cb4], edx
        return R.ret(0); // 60c747: ret 
      case 0x60c748:
        R.sub((R.eax >>> 0), R.m.u32(((0xb63cb0) | 0) >>> 0), 32); // 60c748: cmp eax, dword ptr [0xb63cb0]
        if (!R.zf) { pc = 0x60c75f; continue; } // 60c74e: jne 0x60c75f
        pc = 0x60c750; continue;
      case 0x60c750:
        R.eax = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60c750: mov eax, dword ptr [esp + 8]
        R.m.w32(((0xb63cb0) | 0) >>> 0, (R.eax >>> 0)); // 60c754: mov dword ptr [0xb63cb0], eax
        R.eax = (0x1) | 0; // 60c759: mov eax, 1
        return R.ret(0); // 60c75e: ret 
      case 0x60c75f:
        R.sub((R.eax >>> 0), R.m.u32(((0xb63cd4) | 0) >>> 0), 32); // 60c75f: cmp eax, dword ptr [0xb63cd4]
        if (!R.zf) { pc = 0x60c777; continue; } // 60c765: jne 0x60c777
        pc = 0x60c767; continue;
      case 0x60c767:
        R.ecx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60c767: mov ecx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60c76b: mov eax, 1
        R.m.w32(((0xb63cd4) | 0) >>> 0, (R.ecx >>> 0)); // 60c770: mov dword ptr [0xb63cd4], ecx
        return R.ret(0); // 60c776: ret 
      case 0x60c777:
        R.sub((R.eax >>> 0), R.m.u32(((0xb63ca8) | 0) >>> 0), 32); // 60c777: cmp eax, dword ptr [0xb63ca8]
        if (!R.zf) { pc = 0x60c78f; continue; } // 60c77d: jne 0x60c78f
        pc = 0x60c77f; continue;
      case 0x60c77f:
        R.edx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60c77f: mov edx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60c783: mov eax, 1
        R.m.w32(((0xb63ca8) | 0) >>> 0, (R.edx >>> 0)); // 60c788: mov dword ptr [0xb63ca8], edx
        return R.ret(0); // 60c78e: ret 
      case 0x60c78f:
        R.sub((R.eax >>> 0), R.m.u32(((0xb63ce4) | 0) >>> 0), 32); // 60c78f: cmp eax, dword ptr [0xb63ce4]
        if (!R.zf) { pc = 0x60c7a6; continue; } // 60c795: jne 0x60c7a6
        pc = 0x60c797; continue;
      case 0x60c797:
        R.eax = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60c797: mov eax, dword ptr [esp + 8]
        R.m.w32(((0xb63ce4) | 0) >>> 0, (R.eax >>> 0)); // 60c79b: mov dword ptr [0xb63ce4], eax
        R.eax = (0x1) | 0; // 60c7a0: mov eax, 1
        return R.ret(0); // 60c7a5: ret 
      case 0x60c7a6:
        R.sub((R.eax >>> 0), R.m.u32(((0xb63cec) | 0) >>> 0), 32); // 60c7a6: cmp eax, dword ptr [0xb63cec]
        if (!R.zf) { pc = 0x60c7be; continue; } // 60c7ac: jne 0x60c7be
        pc = 0x60c7ae; continue;
      case 0x60c7ae:
        R.ecx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60c7ae: mov ecx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60c7b2: mov eax, 1
        R.m.w32(((0xb63cec) | 0) >>> 0, (R.ecx >>> 0)); // 60c7b7: mov dword ptr [0xb63cec], ecx
        return R.ret(0); // 60c7bd: ret 
      case 0x60c7be:
        R.sub((R.eax >>> 0), R.m.u32(((0xb63cf0) | 0) >>> 0), 32); // 60c7be: cmp eax, dword ptr [0xb63cf0]
        if (!R.zf) { pc = 0x60c7d6; continue; } // 60c7c4: jne 0x60c7d6
        pc = 0x60c7c6; continue;
      case 0x60c7c6:
        R.edx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60c7c6: mov edx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60c7ca: mov eax, 1
        R.m.w32(((0xb63cf0) | 0) >>> 0, (R.edx >>> 0)); // 60c7cf: mov dword ptr [0xb63cf0], edx
        return R.ret(0); // 60c7d5: ret 
      case 0x60c7d6:
        R.sub((R.eax >>> 0), R.m.u32(((0xb63cf8) | 0) >>> 0), 32); // 60c7d6: cmp eax, dword ptr [0xb63cf8]
        if (!R.zf) { pc = 0x60c7ed; continue; } // 60c7dc: jne 0x60c7ed
        pc = 0x60c7de; continue;
      case 0x60c7de:
        R.eax = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60c7de: mov eax, dword ptr [esp + 8]
        R.m.w32(((0xb63cf8) | 0) >>> 0, (R.eax >>> 0)); // 60c7e2: mov dword ptr [0xb63cf8], eax
        R.eax = (0x1) | 0; // 60c7e7: mov eax, 1
        return R.ret(0); // 60c7ec: ret 
      case 0x60c7ed:
        R.sub((R.eax >>> 0), R.m.u32(((0xb63cc0) | 0) >>> 0), 32); // 60c7ed: cmp eax, dword ptr [0xb63cc0]
        if (!R.zf) { pc = 0x60c805; continue; } // 60c7f3: jne 0x60c805
        pc = 0x60c7f5; continue;
      case 0x60c7f5:
        R.ecx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60c7f5: mov ecx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60c7f9: mov eax, 1
        R.m.w32(((0xb63cc0) | 0) >>> 0, (R.ecx >>> 0)); // 60c7fe: mov dword ptr [0xb63cc0], ecx
        return R.ret(0); // 60c804: ret 
      case 0x60c805:
        R.sub((R.eax >>> 0), R.m.u32(((0xb63d00) | 0) >>> 0), 32); // 60c805: cmp eax, dword ptr [0xb63d00]
        if (!R.zf) { pc = 0x60c81d; continue; } // 60c80b: jne 0x60c81d
        pc = 0x60c80d; continue;
      case 0x60c80d:
        R.edx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60c80d: mov edx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60c811: mov eax, 1
        R.m.w32(((0xb63d00) | 0) >>> 0, (R.edx >>> 0)); // 60c816: mov dword ptr [0xb63d00], edx
        return R.ret(0); // 60c81c: ret 
      case 0x60c81d:
        R.sub((R.eax >>> 0), R.m.u32(((0xb63cc8) | 0) >>> 0), 32); // 60c81d: cmp eax, dword ptr [0xb63cc8]
        if (!R.zf) { pc = 0x60c834; continue; } // 60c823: jne 0x60c834
        pc = 0x60c825; continue;
      case 0x60c825:
        R.eax = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60c825: mov eax, dword ptr [esp + 8]
        R.m.w32(((0xb63cc8) | 0) >>> 0, (R.eax >>> 0)); // 60c829: mov dword ptr [0xb63cc8], eax
        R.eax = (0x1) | 0; // 60c82e: mov eax, 1
        return R.ret(0); // 60c833: ret 
      case 0x60c834:
        R.sub((R.eax >>> 0), R.m.u32(((0xb63ccc) | 0) >>> 0), 32); // 60c834: cmp eax, dword ptr [0xb63ccc]
        if (!R.zf) { pc = 0x60c84c; continue; } // 60c83a: jne 0x60c84c
        pc = 0x60c83c; continue;
      case 0x60c83c:
        R.ecx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60c83c: mov ecx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60c840: mov eax, 1
        R.m.w32(((0xb63ccc) | 0) >>> 0, (R.ecx >>> 0)); // 60c845: mov dword ptr [0xb63ccc], ecx
        return R.ret(0); // 60c84b: ret 
      case 0x60c84c:
        R.sub((R.eax >>> 0), R.m.u32(((0xb63ce0) | 0) >>> 0), 32); // 60c84c: cmp eax, dword ptr [0xb63ce0]
        if (!R.zf) { pc = 0x60c864; continue; } // 60c852: jne 0x60c864
        pc = 0x60c854; continue;
      case 0x60c854:
        R.edx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60c854: mov edx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60c858: mov eax, 1
        R.m.w32(((0xb63ce0) | 0) >>> 0, (R.edx >>> 0)); // 60c85d: mov dword ptr [0xb63ce0], edx
        return R.ret(0); // 60c863: ret 
      case 0x60c864:
        R.sub((R.eax >>> 0), R.m.u32(((0xb63cb8) | 0) >>> 0), 32); // 60c864: cmp eax, dword ptr [0xb63cb8]
        if (!R.zf) { pc = 0x60c87b; continue; } // 60c86a: jne 0x60c87b
        pc = 0x60c86c; continue;
      case 0x60c86c:
        R.eax = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60c86c: mov eax, dword ptr [esp + 8]
        R.m.w32(((0xb63cb8) | 0) >>> 0, (R.eax >>> 0)); // 60c870: mov dword ptr [0xb63cb8], eax
        R.eax = (0x1) | 0; // 60c875: mov eax, 1
        return R.ret(0); // 60c87a: ret 
      case 0x60c87b:
        R.sub((R.eax >>> 0), R.m.u32(((0xb63cc4) | 0) >>> 0), 32); // 60c87b: cmp eax, dword ptr [0xb63cc4]
        if (!R.zf) { pc = 0x60c893; continue; } // 60c881: jne 0x60c893
        pc = 0x60c883; continue;
      case 0x60c883:
        R.ecx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60c883: mov ecx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60c887: mov eax, 1
        R.m.w32(((0xb63cc4) | 0) >>> 0, (R.ecx >>> 0)); // 60c88c: mov dword ptr [0xb63cc4], ecx
        return R.ret(0); // 60c892: ret 
      case 0x60c893:
        R.sub((R.eax >>> 0), R.m.u32(((0xb63cf4) | 0) >>> 0), 32); // 60c893: cmp eax, dword ptr [0xb63cf4]
        if (!R.zf) { pc = 0x60c8ab; continue; } // 60c899: jne 0x60c8ab
        pc = 0x60c89b; continue;
      case 0x60c89b:
        R.edx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60c89b: mov edx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60c89f: mov eax, 1
        R.m.w32(((0xb63cf4) | 0) >>> 0, (R.edx >>> 0)); // 60c8a4: mov dword ptr [0xb63cf4], edx
        return R.ret(0); // 60c8aa: ret 
      case 0x60c8ab:
        R.sub((R.eax >>> 0), R.m.u32(((0xb63cfc) | 0) >>> 0), 32); // 60c8ab: cmp eax, dword ptr [0xb63cfc]
        if (!R.zf) { pc = 0x60c8c2; continue; } // 60c8b1: jne 0x60c8c2
        pc = 0x60c8b3; continue;
      case 0x60c8b3:
        R.eax = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60c8b3: mov eax, dword ptr [esp + 8]
        R.m.w32(((0xb63cfc) | 0) >>> 0, (R.eax >>> 0)); // 60c8b7: mov dword ptr [0xb63cfc], eax
        R.eax = (0x1) | 0; // 60c8bc: mov eax, 1
        return R.ret(0); // 60c8c1: ret 
      case 0x60c8c2:
        R.sub((R.eax >>> 0), R.m.u32(((0xb63ca4) | 0) >>> 0), 32); // 60c8c2: cmp eax, dword ptr [0xb63ca4]
        if (!R.zf) { pc = 0x60c8da; continue; } // 60c8c8: jne 0x60c8da
        pc = 0x60c8ca; continue;
      case 0x60c8ca:
        R.ecx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60c8ca: mov ecx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60c8ce: mov eax, 1
        R.m.w32(((0xb63ca4) | 0) >>> 0, (R.ecx >>> 0)); // 60c8d3: mov dword ptr [0xb63ca4], ecx
        return R.ret(0); // 60c8d9: ret 
      case 0x60c8da:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d02a4) | 0) >>> 0), 32); // 60c8da: cmp eax, dword ptr [0x9d02a4]
        if (!R.zf) { pc = 0x60c8f2; continue; } // 60c8e0: jne 0x60c8f2
        pc = 0x60c8e2; continue;
      case 0x60c8e2:
        R.edx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60c8e2: mov edx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60c8e6: mov eax, 1
        R.m.w32(((0x9d02a4) | 0) >>> 0, (R.edx >>> 0)); // 60c8eb: mov dword ptr [0x9d02a4], edx
        return R.ret(0); // 60c8f1: ret 
      case 0x60c8f2:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d02a8) | 0) >>> 0), 32); // 60c8f2: cmp eax, dword ptr [0x9d02a8]
        if (!R.zf) { pc = 0x60c909; continue; } // 60c8f8: jne 0x60c909
        pc = 0x60c8fa; continue;
      case 0x60c8fa:
        R.eax = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60c8fa: mov eax, dword ptr [esp + 8]
        R.m.w32(((0x9d02a8) | 0) >>> 0, (R.eax >>> 0)); // 60c8fe: mov dword ptr [0x9d02a8], eax
        R.eax = (0x1) | 0; // 60c903: mov eax, 1
        return R.ret(0); // 60c908: ret 
      case 0x60c909:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d02ac) | 0) >>> 0), 32); // 60c909: cmp eax, dword ptr [0x9d02ac]
        if (!R.zf) { pc = 0x60c921; continue; } // 60c90f: jne 0x60c921
        pc = 0x60c911; continue;
      case 0x60c911:
        R.ecx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60c911: mov ecx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60c915: mov eax, 1
        R.m.w32(((0x9d02ac) | 0) >>> 0, (R.ecx >>> 0)); // 60c91a: mov dword ptr [0x9d02ac], ecx
        return R.ret(0); // 60c920: ret 
      case 0x60c921:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d02b0) | 0) >>> 0), 32); // 60c921: cmp eax, dword ptr [0x9d02b0]
        if (!R.zf) { pc = 0x60c939; continue; } // 60c927: jne 0x60c939
        pc = 0x60c929; continue;
      case 0x60c929:
        R.edx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60c929: mov edx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60c92d: mov eax, 1
        R.m.w32(((0x9d02b0) | 0) >>> 0, (R.edx >>> 0)); // 60c932: mov dword ptr [0x9d02b0], edx
        return R.ret(0); // 60c938: ret 
      case 0x60c939:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d02b4) | 0) >>> 0), 32); // 60c939: cmp eax, dword ptr [0x9d02b4]
        if (!R.zf) { pc = 0x60c950; continue; } // 60c93f: jne 0x60c950
        pc = 0x60c941; continue;
      case 0x60c941:
        R.eax = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60c941: mov eax, dword ptr [esp + 8]
        R.m.w32(((0x9d02b4) | 0) >>> 0, (R.eax >>> 0)); // 60c945: mov dword ptr [0x9d02b4], eax
        R.eax = (0x1) | 0; // 60c94a: mov eax, 1
        return R.ret(0); // 60c94f: ret 
      case 0x60c950:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d02b8) | 0) >>> 0), 32); // 60c950: cmp eax, dword ptr [0x9d02b8]
        if (!R.zf) { pc = 0x60c968; continue; } // 60c956: jne 0x60c968
        pc = 0x60c958; continue;
      case 0x60c958:
        R.ecx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60c958: mov ecx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60c95c: mov eax, 1
        R.m.w32(((0x9d02b8) | 0) >>> 0, (R.ecx >>> 0)); // 60c961: mov dword ptr [0x9d02b8], ecx
        return R.ret(0); // 60c967: ret 
      case 0x60c968:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d02bc) | 0) >>> 0), 32); // 60c968: cmp eax, dword ptr [0x9d02bc]
        if (!R.zf) { pc = 0x60c980; continue; } // 60c96e: jne 0x60c980
        pc = 0x60c970; continue;
      case 0x60c970:
        R.edx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60c970: mov edx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60c974: mov eax, 1
        R.m.w32(((0x9d02bc) | 0) >>> 0, (R.edx >>> 0)); // 60c979: mov dword ptr [0x9d02bc], edx
        return R.ret(0); // 60c97f: ret 
      case 0x60c980:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d02c0) | 0) >>> 0), 32); // 60c980: cmp eax, dword ptr [0x9d02c0]
        if (!R.zf) { pc = 0x60c997; continue; } // 60c986: jne 0x60c997
        pc = 0x60c988; continue;
      case 0x60c988:
        R.eax = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60c988: mov eax, dword ptr [esp + 8]
        R.m.w32(((0x9d02c0) | 0) >>> 0, (R.eax >>> 0)); // 60c98c: mov dword ptr [0x9d02c0], eax
        R.eax = (0x1) | 0; // 60c991: mov eax, 1
        return R.ret(0); // 60c996: ret 
      case 0x60c997:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d02c4) | 0) >>> 0), 32); // 60c997: cmp eax, dword ptr [0x9d02c4]
        if (!R.zf) { pc = 0x60c9af; continue; } // 60c99d: jne 0x60c9af
        pc = 0x60c99f; continue;
      case 0x60c99f:
        R.ecx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60c99f: mov ecx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60c9a3: mov eax, 1
        R.m.w32(((0x9d02c4) | 0) >>> 0, (R.ecx >>> 0)); // 60c9a8: mov dword ptr [0x9d02c4], ecx
        return R.ret(0); // 60c9ae: ret 
      case 0x60c9af:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d02c8) | 0) >>> 0), 32); // 60c9af: cmp eax, dword ptr [0x9d02c8]
        if (!R.zf) { pc = 0x60c9c7; continue; } // 60c9b5: jne 0x60c9c7
        pc = 0x60c9b7; continue;
      case 0x60c9b7:
        R.edx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60c9b7: mov edx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60c9bb: mov eax, 1
        R.m.w32(((0x9d02c8) | 0) >>> 0, (R.edx >>> 0)); // 60c9c0: mov dword ptr [0x9d02c8], edx
        return R.ret(0); // 60c9c6: ret 
      case 0x60c9c7:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d02cc) | 0) >>> 0), 32); // 60c9c7: cmp eax, dword ptr [0x9d02cc]
        if (!R.zf) { pc = 0x60c9de; continue; } // 60c9cd: jne 0x60c9de
        pc = 0x60c9cf; continue;
      case 0x60c9cf:
        R.eax = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60c9cf: mov eax, dword ptr [esp + 8]
        R.m.w32(((0x9d02cc) | 0) >>> 0, (R.eax >>> 0)); // 60c9d3: mov dword ptr [0x9d02cc], eax
        R.eax = (0x1) | 0; // 60c9d8: mov eax, 1
        return R.ret(0); // 60c9dd: ret 
      case 0x60c9de:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d02d0) | 0) >>> 0), 32); // 60c9de: cmp eax, dword ptr [0x9d02d0]
        if (!R.zf) { pc = 0x60c9f6; continue; } // 60c9e4: jne 0x60c9f6
        pc = 0x60c9e6; continue;
      case 0x60c9e6:
        R.ecx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60c9e6: mov ecx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60c9ea: mov eax, 1
        R.m.w32(((0x9d02d0) | 0) >>> 0, (R.ecx >>> 0)); // 60c9ef: mov dword ptr [0x9d02d0], ecx
        return R.ret(0); // 60c9f5: ret 
      case 0x60c9f6:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d02d4) | 0) >>> 0), 32); // 60c9f6: cmp eax, dword ptr [0x9d02d4]
        if (!R.zf) { pc = 0x60ca0e; continue; } // 60c9fc: jne 0x60ca0e
        pc = 0x60c9fe; continue;
      case 0x60c9fe:
        R.edx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60c9fe: mov edx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60ca02: mov eax, 1
        R.m.w32(((0x9d02d4) | 0) >>> 0, (R.edx >>> 0)); // 60ca07: mov dword ptr [0x9d02d4], edx
        return R.ret(0); // 60ca0d: ret 
      case 0x60ca0e:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d02d8) | 0) >>> 0), 32); // 60ca0e: cmp eax, dword ptr [0x9d02d8]
        if (!R.zf) { pc = 0x60ca25; continue; } // 60ca14: jne 0x60ca25
        pc = 0x60ca16; continue;
      case 0x60ca16:
        R.eax = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60ca16: mov eax, dword ptr [esp + 8]
        R.m.w32(((0x9d02d8) | 0) >>> 0, (R.eax >>> 0)); // 60ca1a: mov dword ptr [0x9d02d8], eax
        R.eax = (0x1) | 0; // 60ca1f: mov eax, 1
        return R.ret(0); // 60ca24: ret 
      case 0x60ca25:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d02dc) | 0) >>> 0), 32); // 60ca25: cmp eax, dword ptr [0x9d02dc]
        if (!R.zf) { pc = 0x60ca3d; continue; } // 60ca2b: jne 0x60ca3d
        pc = 0x60ca2d; continue;
      case 0x60ca2d:
        R.ecx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60ca2d: mov ecx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60ca31: mov eax, 1
        R.m.w32(((0x9d02dc) | 0) >>> 0, (R.ecx >>> 0)); // 60ca36: mov dword ptr [0x9d02dc], ecx
        return R.ret(0); // 60ca3c: ret 
      case 0x60ca3d:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d02e0) | 0) >>> 0), 32); // 60ca3d: cmp eax, dword ptr [0x9d02e0]
        if (!R.zf) { pc = 0x60ca55; continue; } // 60ca43: jne 0x60ca55
        pc = 0x60ca45; continue;
      case 0x60ca45:
        R.edx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60ca45: mov edx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60ca49: mov eax, 1
        R.m.w32(((0x9d02e0) | 0) >>> 0, (R.edx >>> 0)); // 60ca4e: mov dword ptr [0x9d02e0], edx
        return R.ret(0); // 60ca54: ret 
      case 0x60ca55:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d02e4) | 0) >>> 0), 32); // 60ca55: cmp eax, dword ptr [0x9d02e4]
        if (!R.zf) { pc = 0x60ca6c; continue; } // 60ca5b: jne 0x60ca6c
        pc = 0x60ca5d; continue;
      case 0x60ca5d:
        R.eax = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60ca5d: mov eax, dword ptr [esp + 8]
        R.m.w32(((0x9d02e4) | 0) >>> 0, (R.eax >>> 0)); // 60ca61: mov dword ptr [0x9d02e4], eax
        R.eax = (0x1) | 0; // 60ca66: mov eax, 1
        return R.ret(0); // 60ca6b: ret 
      case 0x60ca6c:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d02e8) | 0) >>> 0), 32); // 60ca6c: cmp eax, dword ptr [0x9d02e8]
        if (!R.zf) { pc = 0x60ca84; continue; } // 60ca72: jne 0x60ca84
        pc = 0x60ca74; continue;
      case 0x60ca74:
        R.ecx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60ca74: mov ecx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60ca78: mov eax, 1
        R.m.w32(((0x9d02e8) | 0) >>> 0, (R.ecx >>> 0)); // 60ca7d: mov dword ptr [0x9d02e8], ecx
        return R.ret(0); // 60ca83: ret 
      case 0x60ca84:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d02ec) | 0) >>> 0), 32); // 60ca84: cmp eax, dword ptr [0x9d02ec]
        if (!R.zf) { pc = 0x60ca9c; continue; } // 60ca8a: jne 0x60ca9c
        pc = 0x60ca8c; continue;
      case 0x60ca8c:
        R.edx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60ca8c: mov edx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60ca90: mov eax, 1
        R.m.w32(((0x9d02ec) | 0) >>> 0, (R.edx >>> 0)); // 60ca95: mov dword ptr [0x9d02ec], edx
        return R.ret(0); // 60ca9b: ret 
      case 0x60ca9c:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d02f0) | 0) >>> 0), 32); // 60ca9c: cmp eax, dword ptr [0x9d02f0]
        if (!R.zf) { pc = 0x60cab3; continue; } // 60caa2: jne 0x60cab3
        pc = 0x60caa4; continue;
      case 0x60caa4:
        R.eax = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60caa4: mov eax, dword ptr [esp + 8]
        R.m.w32(((0x9d02f0) | 0) >>> 0, (R.eax >>> 0)); // 60caa8: mov dword ptr [0x9d02f0], eax
        R.eax = (0x1) | 0; // 60caad: mov eax, 1
        return R.ret(0); // 60cab2: ret 
      case 0x60cab3:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d02f4) | 0) >>> 0), 32); // 60cab3: cmp eax, dword ptr [0x9d02f4]
        if (!R.zf) { pc = 0x60cacb; continue; } // 60cab9: jne 0x60cacb
        pc = 0x60cabb; continue;
      case 0x60cabb:
        R.ecx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60cabb: mov ecx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60cabf: mov eax, 1
        R.m.w32(((0x9d02f4) | 0) >>> 0, (R.ecx >>> 0)); // 60cac4: mov dword ptr [0x9d02f4], ecx
        return R.ret(0); // 60caca: ret 
      case 0x60cacb:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d02f8) | 0) >>> 0), 32); // 60cacb: cmp eax, dword ptr [0x9d02f8]
        if (!R.zf) { pc = 0x60cae3; continue; } // 60cad1: jne 0x60cae3
        pc = 0x60cad3; continue;
      case 0x60cad3:
        R.edx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60cad3: mov edx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60cad7: mov eax, 1
        R.m.w32(((0x9d02f8) | 0) >>> 0, (R.edx >>> 0)); // 60cadc: mov dword ptr [0x9d02f8], edx
        return R.ret(0); // 60cae2: ret 
      case 0x60cae3:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d02fc) | 0) >>> 0), 32); // 60cae3: cmp eax, dword ptr [0x9d02fc]
        if (!R.zf) { pc = 0x60cafa; continue; } // 60cae9: jne 0x60cafa
        pc = 0x60caeb; continue;
      case 0x60caeb:
        R.eax = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60caeb: mov eax, dword ptr [esp + 8]
        R.m.w32(((0x9d02fc) | 0) >>> 0, (R.eax >>> 0)); // 60caef: mov dword ptr [0x9d02fc], eax
        R.eax = (0x1) | 0; // 60caf4: mov eax, 1
        return R.ret(0); // 60caf9: ret 
      case 0x60cafa:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0304) | 0) >>> 0), 32); // 60cafa: cmp eax, dword ptr [0x9d0304]
        if (!R.zf) { pc = 0x60cb12; continue; } // 60cb00: jne 0x60cb12
        pc = 0x60cb02; continue;
      case 0x60cb02:
        R.ecx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60cb02: mov ecx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60cb06: mov eax, 1
        R.m.w32(((0x9d0304) | 0) >>> 0, (R.ecx >>> 0)); // 60cb0b: mov dword ptr [0x9d0304], ecx
        return R.ret(0); // 60cb11: ret 
      case 0x60cb12:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0308) | 0) >>> 0), 32); // 60cb12: cmp eax, dword ptr [0x9d0308]
        if (!R.zf) { pc = 0x60cb2a; continue; } // 60cb18: jne 0x60cb2a
        pc = 0x60cb1a; continue;
      case 0x60cb1a:
        R.edx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60cb1a: mov edx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60cb1e: mov eax, 1
        R.m.w32(((0x9d0308) | 0) >>> 0, (R.edx >>> 0)); // 60cb23: mov dword ptr [0x9d0308], edx
        return R.ret(0); // 60cb29: ret 
      case 0x60cb2a:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d030c) | 0) >>> 0), 32); // 60cb2a: cmp eax, dword ptr [0x9d030c]
        if (!R.zf) { pc = 0x60cb41; continue; } // 60cb30: jne 0x60cb41
        pc = 0x60cb32; continue;
      case 0x60cb32:
        R.eax = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60cb32: mov eax, dword ptr [esp + 8]
        R.m.w32(((0x9d030c) | 0) >>> 0, (R.eax >>> 0)); // 60cb36: mov dword ptr [0x9d030c], eax
        R.eax = (0x1) | 0; // 60cb3b: mov eax, 1
        return R.ret(0); // 60cb40: ret 
      case 0x60cb41:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0310) | 0) >>> 0), 32); // 60cb41: cmp eax, dword ptr [0x9d0310]
        if (!R.zf) { pc = 0x60cb59; continue; } // 60cb47: jne 0x60cb59
        pc = 0x60cb49; continue;
      case 0x60cb49:
        R.ecx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60cb49: mov ecx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60cb4d: mov eax, 1
        R.m.w32(((0x9d0310) | 0) >>> 0, (R.ecx >>> 0)); // 60cb52: mov dword ptr [0x9d0310], ecx
        return R.ret(0); // 60cb58: ret 
      case 0x60cb59:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0314) | 0) >>> 0), 32); // 60cb59: cmp eax, dword ptr [0x9d0314]
        if (!R.zf) { pc = 0x60cb71; continue; } // 60cb5f: jne 0x60cb71
        pc = 0x60cb61; continue;
      case 0x60cb61:
        R.edx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60cb61: mov edx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60cb65: mov eax, 1
        R.m.w32(((0x9d0314) | 0) >>> 0, (R.edx >>> 0)); // 60cb6a: mov dword ptr [0x9d0314], edx
        return R.ret(0); // 60cb70: ret 
      case 0x60cb71:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0318) | 0) >>> 0), 32); // 60cb71: cmp eax, dword ptr [0x9d0318]
        if (!R.zf) { pc = 0x60cb88; continue; } // 60cb77: jne 0x60cb88
        pc = 0x60cb79; continue;
      case 0x60cb79:
        R.eax = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60cb79: mov eax, dword ptr [esp + 8]
        R.m.w32(((0x9d0318) | 0) >>> 0, (R.eax >>> 0)); // 60cb7d: mov dword ptr [0x9d0318], eax
        R.eax = (0x1) | 0; // 60cb82: mov eax, 1
        return R.ret(0); // 60cb87: ret 
      case 0x60cb88:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d031c) | 0) >>> 0), 32); // 60cb88: cmp eax, dword ptr [0x9d031c]
        if (!R.zf) { pc = 0x60cba0; continue; } // 60cb8e: jne 0x60cba0
        pc = 0x60cb90; continue;
      case 0x60cb90:
        R.ecx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60cb90: mov ecx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60cb94: mov eax, 1
        R.m.w32(((0x9d031c) | 0) >>> 0, (R.ecx >>> 0)); // 60cb99: mov dword ptr [0x9d031c], ecx
        return R.ret(0); // 60cb9f: ret 
      case 0x60cba0:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0320) | 0) >>> 0), 32); // 60cba0: cmp eax, dword ptr [0x9d0320]
        if (!R.zf) { pc = 0x60cbb8; continue; } // 60cba6: jne 0x60cbb8
        pc = 0x60cba8; continue;
      case 0x60cba8:
        R.edx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60cba8: mov edx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60cbac: mov eax, 1
        R.m.w32(((0x9d0320) | 0) >>> 0, (R.edx >>> 0)); // 60cbb1: mov dword ptr [0x9d0320], edx
        return R.ret(0); // 60cbb7: ret 
      case 0x60cbb8:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0324) | 0) >>> 0), 32); // 60cbb8: cmp eax, dword ptr [0x9d0324]
        if (!R.zf) { pc = 0x60cbcf; continue; } // 60cbbe: jne 0x60cbcf
        pc = 0x60cbc0; continue;
      case 0x60cbc0:
        R.eax = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60cbc0: mov eax, dword ptr [esp + 8]
        R.m.w32(((0x9d0324) | 0) >>> 0, (R.eax >>> 0)); // 60cbc4: mov dword ptr [0x9d0324], eax
        R.eax = (0x1) | 0; // 60cbc9: mov eax, 1
        return R.ret(0); // 60cbce: ret 
      case 0x60cbcf:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0328) | 0) >>> 0), 32); // 60cbcf: cmp eax, dword ptr [0x9d0328]
        if (!R.zf) { pc = 0x60cbe7; continue; } // 60cbd5: jne 0x60cbe7
        pc = 0x60cbd7; continue;
      case 0x60cbd7:
        R.ecx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60cbd7: mov ecx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60cbdb: mov eax, 1
        R.m.w32(((0x9d0328) | 0) >>> 0, (R.ecx >>> 0)); // 60cbe0: mov dword ptr [0x9d0328], ecx
        return R.ret(0); // 60cbe6: ret 
      case 0x60cbe7:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d032c) | 0) >>> 0), 32); // 60cbe7: cmp eax, dword ptr [0x9d032c]
        if (!R.zf) { pc = 0x60cbff; continue; } // 60cbed: jne 0x60cbff
        pc = 0x60cbef; continue;
      case 0x60cbef:
        R.edx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60cbef: mov edx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60cbf3: mov eax, 1
        R.m.w32(((0x9d032c) | 0) >>> 0, (R.edx >>> 0)); // 60cbf8: mov dword ptr [0x9d032c], edx
        return R.ret(0); // 60cbfe: ret 
      case 0x60cbff:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0330) | 0) >>> 0), 32); // 60cbff: cmp eax, dword ptr [0x9d0330]
        if (!R.zf) { pc = 0x60cc16; continue; } // 60cc05: jne 0x60cc16
        pc = 0x60cc07; continue;
      case 0x60cc07:
        R.eax = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60cc07: mov eax, dword ptr [esp + 8]
        R.m.w32(((0x9d0330) | 0) >>> 0, (R.eax >>> 0)); // 60cc0b: mov dword ptr [0x9d0330], eax
        R.eax = (0x1) | 0; // 60cc10: mov eax, 1
        return R.ret(0); // 60cc15: ret 
      case 0x60cc16:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0334) | 0) >>> 0), 32); // 60cc16: cmp eax, dword ptr [0x9d0334]
        if (!R.zf) { pc = 0x60cc2e; continue; } // 60cc1c: jne 0x60cc2e
        pc = 0x60cc1e; continue;
      case 0x60cc1e:
        R.ecx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60cc1e: mov ecx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60cc22: mov eax, 1
        R.m.w32(((0x9d0334) | 0) >>> 0, (R.ecx >>> 0)); // 60cc27: mov dword ptr [0x9d0334], ecx
        return R.ret(0); // 60cc2d: ret 
      case 0x60cc2e:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0338) | 0) >>> 0), 32); // 60cc2e: cmp eax, dword ptr [0x9d0338]
        if (!R.zf) { pc = 0x60cc46; continue; } // 60cc34: jne 0x60cc46
        pc = 0x60cc36; continue;
      case 0x60cc36:
        R.edx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60cc36: mov edx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60cc3a: mov eax, 1
        R.m.w32(((0x9d0338) | 0) >>> 0, (R.edx >>> 0)); // 60cc3f: mov dword ptr [0x9d0338], edx
        return R.ret(0); // 60cc45: ret 
      case 0x60cc46:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d033c) | 0) >>> 0), 32); // 60cc46: cmp eax, dword ptr [0x9d033c]
        if (!R.zf) { pc = 0x60cc5d; continue; } // 60cc4c: jne 0x60cc5d
        pc = 0x60cc4e; continue;
      case 0x60cc4e:
        R.eax = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60cc4e: mov eax, dword ptr [esp + 8]
        R.m.w32(((0x9d033c) | 0) >>> 0, (R.eax >>> 0)); // 60cc52: mov dword ptr [0x9d033c], eax
        R.eax = (0x1) | 0; // 60cc57: mov eax, 1
        return R.ret(0); // 60cc5c: ret 
      case 0x60cc5d:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0340) | 0) >>> 0), 32); // 60cc5d: cmp eax, dword ptr [0x9d0340]
        if (!R.zf) { pc = 0x60cc75; continue; } // 60cc63: jne 0x60cc75
        pc = 0x60cc65; continue;
      case 0x60cc65:
        R.ecx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60cc65: mov ecx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60cc69: mov eax, 1
        R.m.w32(((0x9d0340) | 0) >>> 0, (R.ecx >>> 0)); // 60cc6e: mov dword ptr [0x9d0340], ecx
        return R.ret(0); // 60cc74: ret 
      case 0x60cc75:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0344) | 0) >>> 0), 32); // 60cc75: cmp eax, dword ptr [0x9d0344]
        if (!R.zf) { pc = 0x60cc8d; continue; } // 60cc7b: jne 0x60cc8d
        pc = 0x60cc7d; continue;
      case 0x60cc7d:
        R.edx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60cc7d: mov edx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60cc81: mov eax, 1
        R.m.w32(((0x9d0344) | 0) >>> 0, (R.edx >>> 0)); // 60cc86: mov dword ptr [0x9d0344], edx
        return R.ret(0); // 60cc8c: ret 
      case 0x60cc8d:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0348) | 0) >>> 0), 32); // 60cc8d: cmp eax, dword ptr [0x9d0348]
        if (!R.zf) { pc = 0x60cca4; continue; } // 60cc93: jne 0x60cca4
        pc = 0x60cc95; continue;
      case 0x60cc95:
        R.eax = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60cc95: mov eax, dword ptr [esp + 8]
        R.m.w32(((0x9d0348) | 0) >>> 0, (R.eax >>> 0)); // 60cc99: mov dword ptr [0x9d0348], eax
        R.eax = (0x1) | 0; // 60cc9e: mov eax, 1
        return R.ret(0); // 60cca3: ret 
      case 0x60cca4:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0350) | 0) >>> 0), 32); // 60cca4: cmp eax, dword ptr [0x9d0350]
        if (!R.zf) { pc = 0x60ccbc; continue; } // 60ccaa: jne 0x60ccbc
        pc = 0x60ccac; continue;
      case 0x60ccac:
        R.ecx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60ccac: mov ecx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60ccb0: mov eax, 1
        R.m.w32(((0x9d0350) | 0) >>> 0, (R.ecx >>> 0)); // 60ccb5: mov dword ptr [0x9d0350], ecx
        return R.ret(0); // 60ccbb: ret 
      case 0x60ccbc:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0358) | 0) >>> 0), 32); // 60ccbc: cmp eax, dword ptr [0x9d0358]
        if (!R.zf) { pc = 0x60ccd4; continue; } // 60ccc2: jne 0x60ccd4
        pc = 0x60ccc4; continue;
      case 0x60ccc4:
        R.edx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60ccc4: mov edx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60ccc8: mov eax, 1
        R.m.w32(((0x9d0358) | 0) >>> 0, (R.edx >>> 0)); // 60cccd: mov dword ptr [0x9d0358], edx
        return R.ret(0); // 60ccd3: ret 
      case 0x60ccd4:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d035c) | 0) >>> 0), 32); // 60ccd4: cmp eax, dword ptr [0x9d035c]
        if (!R.zf) { pc = 0x60cceb; continue; } // 60ccda: jne 0x60cceb
        pc = 0x60ccdc; continue;
      case 0x60ccdc:
        R.eax = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60ccdc: mov eax, dword ptr [esp + 8]
        R.m.w32(((0x9d035c) | 0) >>> 0, (R.eax >>> 0)); // 60cce0: mov dword ptr [0x9d035c], eax
        R.eax = (0x1) | 0; // 60cce5: mov eax, 1
        return R.ret(0); // 60ccea: ret 
      case 0x60cceb:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0360) | 0) >>> 0), 32); // 60cceb: cmp eax, dword ptr [0x9d0360]
        if (!R.zf) { pc = 0x60cd03; continue; } // 60ccf1: jne 0x60cd03
        pc = 0x60ccf3; continue;
      case 0x60ccf3:
        R.ecx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60ccf3: mov ecx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60ccf7: mov eax, 1
        R.m.w32(((0x9d0360) | 0) >>> 0, (R.ecx >>> 0)); // 60ccfc: mov dword ptr [0x9d0360], ecx
        return R.ret(0); // 60cd02: ret 
      case 0x60cd03:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0364) | 0) >>> 0), 32); // 60cd03: cmp eax, dword ptr [0x9d0364]
        if (!R.zf) { pc = 0x60cd1b; continue; } // 60cd09: jne 0x60cd1b
        pc = 0x60cd0b; continue;
      case 0x60cd0b:
        R.edx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60cd0b: mov edx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60cd0f: mov eax, 1
        R.m.w32(((0x9d0364) | 0) >>> 0, (R.edx >>> 0)); // 60cd14: mov dword ptr [0x9d0364], edx
        return R.ret(0); // 60cd1a: ret 
      case 0x60cd1b:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0368) | 0) >>> 0), 32); // 60cd1b: cmp eax, dword ptr [0x9d0368]
        if (!R.zf) { pc = 0x60cd32; continue; } // 60cd21: jne 0x60cd32
        pc = 0x60cd23; continue;
      case 0x60cd23:
        R.eax = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60cd23: mov eax, dword ptr [esp + 8]
        R.m.w32(((0x9d0368) | 0) >>> 0, (R.eax >>> 0)); // 60cd27: mov dword ptr [0x9d0368], eax
        R.eax = (0x1) | 0; // 60cd2c: mov eax, 1
        return R.ret(0); // 60cd31: ret 
      case 0x60cd32:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d036c) | 0) >>> 0), 32); // 60cd32: cmp eax, dword ptr [0x9d036c]
        if (!R.zf) { pc = 0x60cd4a; continue; } // 60cd38: jne 0x60cd4a
        pc = 0x60cd3a; continue;
      case 0x60cd3a:
        R.ecx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60cd3a: mov ecx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60cd3e: mov eax, 1
        R.m.w32(((0x9d036c) | 0) >>> 0, (R.ecx >>> 0)); // 60cd43: mov dword ptr [0x9d036c], ecx
        return R.ret(0); // 60cd49: ret 
      case 0x60cd4a:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0370) | 0) >>> 0), 32); // 60cd4a: cmp eax, dword ptr [0x9d0370]
        if (!R.zf) { pc = 0x60cd62; continue; } // 60cd50: jne 0x60cd62
        pc = 0x60cd52; continue;
      case 0x60cd52:
        R.edx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60cd52: mov edx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60cd56: mov eax, 1
        R.m.w32(((0x9d0370) | 0) >>> 0, (R.edx >>> 0)); // 60cd5b: mov dword ptr [0x9d0370], edx
        return R.ret(0); // 60cd61: ret 
      case 0x60cd62:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0374) | 0) >>> 0), 32); // 60cd62: cmp eax, dword ptr [0x9d0374]
        if (!R.zf) { pc = 0x60cd79; continue; } // 60cd68: jne 0x60cd79
        pc = 0x60cd6a; continue;
      case 0x60cd6a:
        R.eax = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60cd6a: mov eax, dword ptr [esp + 8]
        R.m.w32(((0x9d0374) | 0) >>> 0, (R.eax >>> 0)); // 60cd6e: mov dword ptr [0x9d0374], eax
        R.eax = (0x1) | 0; // 60cd73: mov eax, 1
        return R.ret(0); // 60cd78: ret 
      case 0x60cd79:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0378) | 0) >>> 0), 32); // 60cd79: cmp eax, dword ptr [0x9d0378]
        if (!R.zf) { pc = 0x60cd91; continue; } // 60cd7f: jne 0x60cd91
        pc = 0x60cd81; continue;
      case 0x60cd81:
        R.ecx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60cd81: mov ecx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60cd85: mov eax, 1
        R.m.w32(((0x9d0378) | 0) >>> 0, (R.ecx >>> 0)); // 60cd8a: mov dword ptr [0x9d0378], ecx
        return R.ret(0); // 60cd90: ret 
      case 0x60cd91:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d037c) | 0) >>> 0), 32); // 60cd91: cmp eax, dword ptr [0x9d037c]
        if (!R.zf) { pc = 0x60cda9; continue; } // 60cd97: jne 0x60cda9
        pc = 0x60cd99; continue;
      case 0x60cd99:
        R.edx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60cd99: mov edx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60cd9d: mov eax, 1
        R.m.w32(((0x9d037c) | 0) >>> 0, (R.edx >>> 0)); // 60cda2: mov dword ptr [0x9d037c], edx
        return R.ret(0); // 60cda8: ret 
      case 0x60cda9:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0380) | 0) >>> 0), 32); // 60cda9: cmp eax, dword ptr [0x9d0380]
        if (!R.zf) { pc = 0x60cdc0; continue; } // 60cdaf: jne 0x60cdc0
        pc = 0x60cdb1; continue;
      case 0x60cdb1:
        R.eax = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60cdb1: mov eax, dword ptr [esp + 8]
        R.m.w32(((0x9d0380) | 0) >>> 0, (R.eax >>> 0)); // 60cdb5: mov dword ptr [0x9d0380], eax
        R.eax = (0x1) | 0; // 60cdba: mov eax, 1
        return R.ret(0); // 60cdbf: ret 
      case 0x60cdc0:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0384) | 0) >>> 0), 32); // 60cdc0: cmp eax, dword ptr [0x9d0384]
        if (!R.zf) { pc = 0x60cdd8; continue; } // 60cdc6: jne 0x60cdd8
        pc = 0x60cdc8; continue;
      case 0x60cdc8:
        R.ecx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60cdc8: mov ecx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60cdcc: mov eax, 1
        R.m.w32(((0x9d0384) | 0) >>> 0, (R.ecx >>> 0)); // 60cdd1: mov dword ptr [0x9d0384], ecx
        return R.ret(0); // 60cdd7: ret 
      case 0x60cdd8:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0388) | 0) >>> 0), 32); // 60cdd8: cmp eax, dword ptr [0x9d0388]
        if (!R.zf) { pc = 0x60cdf0; continue; } // 60cdde: jne 0x60cdf0
        pc = 0x60cde0; continue;
      case 0x60cde0:
        R.edx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60cde0: mov edx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60cde4: mov eax, 1
        R.m.w32(((0x9d0388) | 0) >>> 0, (R.edx >>> 0)); // 60cde9: mov dword ptr [0x9d0388], edx
        return R.ret(0); // 60cdef: ret 
      case 0x60cdf0:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d038c) | 0) >>> 0), 32); // 60cdf0: cmp eax, dword ptr [0x9d038c]
        if (!R.zf) { pc = 0x60ce07; continue; } // 60cdf6: jne 0x60ce07
        pc = 0x60cdf8; continue;
      case 0x60cdf8:
        R.eax = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60cdf8: mov eax, dword ptr [esp + 8]
        R.m.w32(((0x9d038c) | 0) >>> 0, (R.eax >>> 0)); // 60cdfc: mov dword ptr [0x9d038c], eax
        R.eax = (0x1) | 0; // 60ce01: mov eax, 1
        return R.ret(0); // 60ce06: ret 
      case 0x60ce07:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0390) | 0) >>> 0), 32); // 60ce07: cmp eax, dword ptr [0x9d0390]
        if (!R.zf) { pc = 0x60ce1f; continue; } // 60ce0d: jne 0x60ce1f
        pc = 0x60ce0f; continue;
      case 0x60ce0f:
        R.ecx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60ce0f: mov ecx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60ce13: mov eax, 1
        R.m.w32(((0x9d0390) | 0) >>> 0, (R.ecx >>> 0)); // 60ce18: mov dword ptr [0x9d0390], ecx
        return R.ret(0); // 60ce1e: ret 
      case 0x60ce1f:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0394) | 0) >>> 0), 32); // 60ce1f: cmp eax, dword ptr [0x9d0394]
        if (!R.zf) { pc = 0x60ce37; continue; } // 60ce25: jne 0x60ce37
        pc = 0x60ce27; continue;
      case 0x60ce27:
        R.edx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60ce27: mov edx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60ce2b: mov eax, 1
        R.m.w32(((0x9d0394) | 0) >>> 0, (R.edx >>> 0)); // 60ce30: mov dword ptr [0x9d0394], edx
        return R.ret(0); // 60ce36: ret 
      case 0x60ce37:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0398) | 0) >>> 0), 32); // 60ce37: cmp eax, dword ptr [0x9d0398]
        if (!R.zf) { pc = 0x60ce4e; continue; } // 60ce3d: jne 0x60ce4e
        pc = 0x60ce3f; continue;
      case 0x60ce3f:
        R.eax = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60ce3f: mov eax, dword ptr [esp + 8]
        R.m.w32(((0x9d0398) | 0) >>> 0, (R.eax >>> 0)); // 60ce43: mov dword ptr [0x9d0398], eax
        R.eax = (0x1) | 0; // 60ce48: mov eax, 1
        return R.ret(0); // 60ce4d: ret 
      case 0x60ce4e:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d039c) | 0) >>> 0), 32); // 60ce4e: cmp eax, dword ptr [0x9d039c]
        if (!R.zf) { pc = 0x60ce66; continue; } // 60ce54: jne 0x60ce66
        pc = 0x60ce56; continue;
      case 0x60ce56:
        R.ecx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60ce56: mov ecx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60ce5a: mov eax, 1
        R.m.w32(((0x9d039c) | 0) >>> 0, (R.ecx >>> 0)); // 60ce5f: mov dword ptr [0x9d039c], ecx
        return R.ret(0); // 60ce65: ret 
      case 0x60ce66:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d03a0) | 0) >>> 0), 32); // 60ce66: cmp eax, dword ptr [0x9d03a0]
        if (!R.zf) { pc = 0x60ce7e; continue; } // 60ce6c: jne 0x60ce7e
        pc = 0x60ce6e; continue;
      case 0x60ce6e:
        R.edx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60ce6e: mov edx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60ce72: mov eax, 1
        R.m.w32(((0x9d03a0) | 0) >>> 0, (R.edx >>> 0)); // 60ce77: mov dword ptr [0x9d03a0], edx
        return R.ret(0); // 60ce7d: ret 
      case 0x60ce7e:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d03a4) | 0) >>> 0), 32); // 60ce7e: cmp eax, dword ptr [0x9d03a4]
        if (!R.zf) { pc = 0x60ce95; continue; } // 60ce84: jne 0x60ce95
        pc = 0x60ce86; continue;
      case 0x60ce86:
        R.eax = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60ce86: mov eax, dword ptr [esp + 8]
        R.m.w32(((0x9d03a4) | 0) >>> 0, (R.eax >>> 0)); // 60ce8a: mov dword ptr [0x9d03a4], eax
        R.eax = (0x1) | 0; // 60ce8f: mov eax, 1
        return R.ret(0); // 60ce94: ret 
      case 0x60ce95:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d03a8) | 0) >>> 0), 32); // 60ce95: cmp eax, dword ptr [0x9d03a8]
        if (!R.zf) { pc = 0x60cead; continue; } // 60ce9b: jne 0x60cead
        pc = 0x60ce9d; continue;
      case 0x60ce9d:
        R.ecx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60ce9d: mov ecx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60cea1: mov eax, 1
        R.m.w32(((0x9d03a8) | 0) >>> 0, (R.ecx >>> 0)); // 60cea6: mov dword ptr [0x9d03a8], ecx
        return R.ret(0); // 60ceac: ret 
      case 0x60cead:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d03ac) | 0) >>> 0), 32); // 60cead: cmp eax, dword ptr [0x9d03ac]
        if (!R.zf) { pc = 0x60cec5; continue; } // 60ceb3: jne 0x60cec5
        pc = 0x60ceb5; continue;
      case 0x60ceb5:
        R.edx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60ceb5: mov edx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60ceb9: mov eax, 1
        R.m.w32(((0x9d03ac) | 0) >>> 0, (R.edx >>> 0)); // 60cebe: mov dword ptr [0x9d03ac], edx
        return R.ret(0); // 60cec4: ret 
      case 0x60cec5:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d03b0) | 0) >>> 0), 32); // 60cec5: cmp eax, dword ptr [0x9d03b0]
        if (!R.zf) { pc = 0x60cedc; continue; } // 60cecb: jne 0x60cedc
        pc = 0x60cecd; continue;
      case 0x60cecd:
        R.eax = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60cecd: mov eax, dword ptr [esp + 8]
        R.m.w32(((0x9d03b0) | 0) >>> 0, (R.eax >>> 0)); // 60ced1: mov dword ptr [0x9d03b0], eax
        R.eax = (0x1) | 0; // 60ced6: mov eax, 1
        return R.ret(0); // 60cedb: ret 
      case 0x60cedc:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d03b4) | 0) >>> 0), 32); // 60cedc: cmp eax, dword ptr [0x9d03b4]
        if (!R.zf) { pc = 0x60cef4; continue; } // 60cee2: jne 0x60cef4
        pc = 0x60cee4; continue;
      case 0x60cee4:
        R.ecx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60cee4: mov ecx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60cee8: mov eax, 1
        R.m.w32(((0x9d03b4) | 0) >>> 0, (R.ecx >>> 0)); // 60ceed: mov dword ptr [0x9d03b4], ecx
        return R.ret(0); // 60cef3: ret 
      case 0x60cef4:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d03b8) | 0) >>> 0), 32); // 60cef4: cmp eax, dword ptr [0x9d03b8]
        if (!R.zf) { pc = 0x60cf0c; continue; } // 60cefa: jne 0x60cf0c
        pc = 0x60cefc; continue;
      case 0x60cefc:
        R.edx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60cefc: mov edx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60cf00: mov eax, 1
        R.m.w32(((0x9d03b8) | 0) >>> 0, (R.edx >>> 0)); // 60cf05: mov dword ptr [0x9d03b8], edx
        return R.ret(0); // 60cf0b: ret 
      case 0x60cf0c:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d03bc) | 0) >>> 0), 32); // 60cf0c: cmp eax, dword ptr [0x9d03bc]
        if (!R.zf) { pc = 0x60cf23; continue; } // 60cf12: jne 0x60cf23
        pc = 0x60cf14; continue;
      case 0x60cf14:
        R.eax = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60cf14: mov eax, dword ptr [esp + 8]
        R.m.w32(((0x9d03bc) | 0) >>> 0, (R.eax >>> 0)); // 60cf18: mov dword ptr [0x9d03bc], eax
        R.eax = (0x1) | 0; // 60cf1d: mov eax, 1
        return R.ret(0); // 60cf22: ret 
      case 0x60cf23:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d03c0) | 0) >>> 0), 32); // 60cf23: cmp eax, dword ptr [0x9d03c0]
        if (!R.zf) { pc = 0x60cf3b; continue; } // 60cf29: jne 0x60cf3b
        pc = 0x60cf2b; continue;
      case 0x60cf2b:
        R.ecx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60cf2b: mov ecx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60cf2f: mov eax, 1
        R.m.w32(((0x9d03c0) | 0) >>> 0, (R.ecx >>> 0)); // 60cf34: mov dword ptr [0x9d03c0], ecx
        return R.ret(0); // 60cf3a: ret 
      case 0x60cf3b:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d03c4) | 0) >>> 0), 32); // 60cf3b: cmp eax, dword ptr [0x9d03c4]
        if (!R.zf) { pc = 0x60cf53; continue; } // 60cf41: jne 0x60cf53
        pc = 0x60cf43; continue;
      case 0x60cf43:
        R.edx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60cf43: mov edx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60cf47: mov eax, 1
        R.m.w32(((0x9d03c4) | 0) >>> 0, (R.edx >>> 0)); // 60cf4c: mov dword ptr [0x9d03c4], edx
        return R.ret(0); // 60cf52: ret 
      case 0x60cf53:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d03c8) | 0) >>> 0), 32); // 60cf53: cmp eax, dword ptr [0x9d03c8]
        if (!R.zf) { pc = 0x60cf6a; continue; } // 60cf59: jne 0x60cf6a
        pc = 0x60cf5b; continue;
      case 0x60cf5b:
        R.eax = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60cf5b: mov eax, dword ptr [esp + 8]
        R.m.w32(((0x9d03c8) | 0) >>> 0, (R.eax >>> 0)); // 60cf5f: mov dword ptr [0x9d03c8], eax
        R.eax = (0x1) | 0; // 60cf64: mov eax, 1
        return R.ret(0); // 60cf69: ret 
      case 0x60cf6a:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d03cc) | 0) >>> 0), 32); // 60cf6a: cmp eax, dword ptr [0x9d03cc]
        if (!R.zf) { pc = 0x60cf82; continue; } // 60cf70: jne 0x60cf82
        pc = 0x60cf72; continue;
      case 0x60cf72:
        R.ecx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60cf72: mov ecx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60cf76: mov eax, 1
        R.m.w32(((0x9d03cc) | 0) >>> 0, (R.ecx >>> 0)); // 60cf7b: mov dword ptr [0x9d03cc], ecx
        return R.ret(0); // 60cf81: ret 
      case 0x60cf82:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d03d0) | 0) >>> 0), 32); // 60cf82: cmp eax, dword ptr [0x9d03d0]
        if (!R.zf) { pc = 0x60cf9a; continue; } // 60cf88: jne 0x60cf9a
        pc = 0x60cf8a; continue;
      case 0x60cf8a:
        R.edx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60cf8a: mov edx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60cf8e: mov eax, 1
        R.m.w32(((0x9d03d0) | 0) >>> 0, (R.edx >>> 0)); // 60cf93: mov dword ptr [0x9d03d0], edx
        return R.ret(0); // 60cf99: ret 
      case 0x60cf9a:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d03d4) | 0) >>> 0), 32); // 60cf9a: cmp eax, dword ptr [0x9d03d4]
        if (!R.zf) { pc = 0x60cfb1; continue; } // 60cfa0: jne 0x60cfb1
        pc = 0x60cfa2; continue;
      case 0x60cfa2:
        R.eax = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60cfa2: mov eax, dword ptr [esp + 8]
        R.m.w32(((0x9d03d4) | 0) >>> 0, (R.eax >>> 0)); // 60cfa6: mov dword ptr [0x9d03d4], eax
        R.eax = (0x1) | 0; // 60cfab: mov eax, 1
        return R.ret(0); // 60cfb0: ret 
      case 0x60cfb1:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d03d8) | 0) >>> 0), 32); // 60cfb1: cmp eax, dword ptr [0x9d03d8]
        if (!R.zf) { pc = 0x60cfc9; continue; } // 60cfb7: jne 0x60cfc9
        pc = 0x60cfb9; continue;
      case 0x60cfb9:
        R.ecx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60cfb9: mov ecx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60cfbd: mov eax, 1
        R.m.w32(((0x9d03d8) | 0) >>> 0, (R.ecx >>> 0)); // 60cfc2: mov dword ptr [0x9d03d8], ecx
        return R.ret(0); // 60cfc8: ret 
      case 0x60cfc9:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d03dc) | 0) >>> 0), 32); // 60cfc9: cmp eax, dword ptr [0x9d03dc]
        if (!R.zf) { pc = 0x60cfe1; continue; } // 60cfcf: jne 0x60cfe1
        pc = 0x60cfd1; continue;
      case 0x60cfd1:
        R.edx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60cfd1: mov edx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60cfd5: mov eax, 1
        R.m.w32(((0x9d03dc) | 0) >>> 0, (R.edx >>> 0)); // 60cfda: mov dword ptr [0x9d03dc], edx
        return R.ret(0); // 60cfe0: ret 
      case 0x60cfe1:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d03e0) | 0) >>> 0), 32); // 60cfe1: cmp eax, dword ptr [0x9d03e0]
        if (!R.zf) { pc = 0x60cff8; continue; } // 60cfe7: jne 0x60cff8
        pc = 0x60cfe9; continue;
      case 0x60cfe9:
        R.eax = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60cfe9: mov eax, dword ptr [esp + 8]
        R.m.w32(((0x9d03e0) | 0) >>> 0, (R.eax >>> 0)); // 60cfed: mov dword ptr [0x9d03e0], eax
        R.eax = (0x1) | 0; // 60cff2: mov eax, 1
        return R.ret(0); // 60cff7: ret 
      case 0x60cff8:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d03e4) | 0) >>> 0), 32); // 60cff8: cmp eax, dword ptr [0x9d03e4]
        if (!R.zf) { pc = 0x60d010; continue; } // 60cffe: jne 0x60d010
        pc = 0x60d000; continue;
      case 0x60d000:
        R.ecx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60d000: mov ecx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60d004: mov eax, 1
        R.m.w32(((0x9d03e4) | 0) >>> 0, (R.ecx >>> 0)); // 60d009: mov dword ptr [0x9d03e4], ecx
        return R.ret(0); // 60d00f: ret 
      case 0x60d010:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d03e8) | 0) >>> 0), 32); // 60d010: cmp eax, dword ptr [0x9d03e8]
        if (!R.zf) { pc = 0x60d028; continue; } // 60d016: jne 0x60d028
        pc = 0x60d018; continue;
      case 0x60d018:
        R.edx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60d018: mov edx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60d01c: mov eax, 1
        R.m.w32(((0x9d03e8) | 0) >>> 0, (R.edx >>> 0)); // 60d021: mov dword ptr [0x9d03e8], edx
        return R.ret(0); // 60d027: ret 
      case 0x60d028:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d03ec) | 0) >>> 0), 32); // 60d028: cmp eax, dword ptr [0x9d03ec]
        if (!R.zf) { pc = 0x60d03f; continue; } // 60d02e: jne 0x60d03f
        pc = 0x60d030; continue;
      case 0x60d030:
        R.eax = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60d030: mov eax, dword ptr [esp + 8]
        R.m.w32(((0x9d03ec) | 0) >>> 0, (R.eax >>> 0)); // 60d034: mov dword ptr [0x9d03ec], eax
        R.eax = (0x1) | 0; // 60d039: mov eax, 1
        return R.ret(0); // 60d03e: ret 
      case 0x60d03f:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d03f0) | 0) >>> 0), 32); // 60d03f: cmp eax, dword ptr [0x9d03f0]
        if (!R.zf) { pc = 0x60d057; continue; } // 60d045: jne 0x60d057
        pc = 0x60d047; continue;
      case 0x60d047:
        R.ecx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60d047: mov ecx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60d04b: mov eax, 1
        R.m.w32(((0x9d03f0) | 0) >>> 0, (R.ecx >>> 0)); // 60d050: mov dword ptr [0x9d03f0], ecx
        return R.ret(0); // 60d056: ret 
      case 0x60d057:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d03f4) | 0) >>> 0), 32); // 60d057: cmp eax, dword ptr [0x9d03f4]
        if (!R.zf) { pc = 0x60d06f; continue; } // 60d05d: jne 0x60d06f
        pc = 0x60d05f; continue;
      case 0x60d05f:
        R.edx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60d05f: mov edx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60d063: mov eax, 1
        R.m.w32(((0x9d03f4) | 0) >>> 0, (R.edx >>> 0)); // 60d068: mov dword ptr [0x9d03f4], edx
        return R.ret(0); // 60d06e: ret 
      case 0x60d06f:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d03f8) | 0) >>> 0), 32); // 60d06f: cmp eax, dword ptr [0x9d03f8]
        if (!R.zf) { pc = 0x60d086; continue; } // 60d075: jne 0x60d086
        pc = 0x60d077; continue;
      case 0x60d077:
        R.eax = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60d077: mov eax, dword ptr [esp + 8]
        R.m.w32(((0x9d03f8) | 0) >>> 0, (R.eax >>> 0)); // 60d07b: mov dword ptr [0x9d03f8], eax
        R.eax = (0x1) | 0; // 60d080: mov eax, 1
        return R.ret(0); // 60d085: ret 
      case 0x60d086:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d03fc) | 0) >>> 0), 32); // 60d086: cmp eax, dword ptr [0x9d03fc]
        if (!R.zf) { pc = 0x60d09e; continue; } // 60d08c: jne 0x60d09e
        pc = 0x60d08e; continue;
      case 0x60d08e:
        R.ecx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60d08e: mov ecx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60d092: mov eax, 1
        R.m.w32(((0x9d03fc) | 0) >>> 0, (R.ecx >>> 0)); // 60d097: mov dword ptr [0x9d03fc], ecx
        return R.ret(0); // 60d09d: ret 
      case 0x60d09e:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0400) | 0) >>> 0), 32); // 60d09e: cmp eax, dword ptr [0x9d0400]
        if (!R.zf) { pc = 0x60d0b6; continue; } // 60d0a4: jne 0x60d0b6
        pc = 0x60d0a6; continue;
      case 0x60d0a6:
        R.edx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60d0a6: mov edx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60d0aa: mov eax, 1
        R.m.w32(((0x9d0400) | 0) >>> 0, (R.edx >>> 0)); // 60d0af: mov dword ptr [0x9d0400], edx
        return R.ret(0); // 60d0b5: ret 
      case 0x60d0b6:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0404) | 0) >>> 0), 32); // 60d0b6: cmp eax, dword ptr [0x9d0404]
        if (!R.zf) { pc = 0x60d0cd; continue; } // 60d0bc: jne 0x60d0cd
        pc = 0x60d0be; continue;
      case 0x60d0be:
        R.eax = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60d0be: mov eax, dword ptr [esp + 8]
        R.m.w32(((0x9d0404) | 0) >>> 0, (R.eax >>> 0)); // 60d0c2: mov dword ptr [0x9d0404], eax
        R.eax = (0x1) | 0; // 60d0c7: mov eax, 1
        return R.ret(0); // 60d0cc: ret 
      case 0x60d0cd:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0408) | 0) >>> 0), 32); // 60d0cd: cmp eax, dword ptr [0x9d0408]
        if (!R.zf) { pc = 0x60d0e5; continue; } // 60d0d3: jne 0x60d0e5
        pc = 0x60d0d5; continue;
      case 0x60d0d5:
        R.ecx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60d0d5: mov ecx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60d0d9: mov eax, 1
        R.m.w32(((0x9d0408) | 0) >>> 0, (R.ecx >>> 0)); // 60d0de: mov dword ptr [0x9d0408], ecx
        return R.ret(0); // 60d0e4: ret 
      case 0x60d0e5:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d040c) | 0) >>> 0), 32); // 60d0e5: cmp eax, dword ptr [0x9d040c]
        if (!R.zf) { pc = 0x60d0fd; continue; } // 60d0eb: jne 0x60d0fd
        pc = 0x60d0ed; continue;
      case 0x60d0ed:
        R.edx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60d0ed: mov edx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60d0f1: mov eax, 1
        R.m.w32(((0x9d040c) | 0) >>> 0, (R.edx >>> 0)); // 60d0f6: mov dword ptr [0x9d040c], edx
        return R.ret(0); // 60d0fc: ret 
      case 0x60d0fd:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0410) | 0) >>> 0), 32); // 60d0fd: cmp eax, dword ptr [0x9d0410]
        if (!R.zf) { pc = 0x60d114; continue; } // 60d103: jne 0x60d114
        pc = 0x60d105; continue;
      case 0x60d105:
        R.eax = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60d105: mov eax, dword ptr [esp + 8]
        R.m.w32(((0x9d0410) | 0) >>> 0, (R.eax >>> 0)); // 60d109: mov dword ptr [0x9d0410], eax
        R.eax = (0x1) | 0; // 60d10e: mov eax, 1
        return R.ret(0); // 60d113: ret 
      case 0x60d114:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0414) | 0) >>> 0), 32); // 60d114: cmp eax, dword ptr [0x9d0414]
        if (!R.zf) { pc = 0x60d12c; continue; } // 60d11a: jne 0x60d12c
        pc = 0x60d11c; continue;
      case 0x60d11c:
        R.ecx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60d11c: mov ecx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60d120: mov eax, 1
        R.m.w32(((0x9d0414) | 0) >>> 0, (R.ecx >>> 0)); // 60d125: mov dword ptr [0x9d0414], ecx
        return R.ret(0); // 60d12b: ret 
      case 0x60d12c:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0418) | 0) >>> 0), 32); // 60d12c: cmp eax, dword ptr [0x9d0418]
        if (!R.zf) { pc = 0x60d144; continue; } // 60d132: jne 0x60d144
        pc = 0x60d134; continue;
      case 0x60d134:
        R.edx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60d134: mov edx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60d138: mov eax, 1
        R.m.w32(((0x9d0418) | 0) >>> 0, (R.edx >>> 0)); // 60d13d: mov dword ptr [0x9d0418], edx
        return R.ret(0); // 60d143: ret 
      case 0x60d144:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d041c) | 0) >>> 0), 32); // 60d144: cmp eax, dword ptr [0x9d041c]
        if (!R.zf) { pc = 0x60d15b; continue; } // 60d14a: jne 0x60d15b
        pc = 0x60d14c; continue;
      case 0x60d14c:
        R.eax = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60d14c: mov eax, dword ptr [esp + 8]
        R.m.w32(((0x9d041c) | 0) >>> 0, (R.eax >>> 0)); // 60d150: mov dword ptr [0x9d041c], eax
        R.eax = (0x1) | 0; // 60d155: mov eax, 1
        return R.ret(0); // 60d15a: ret 
      case 0x60d15b:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0420) | 0) >>> 0), 32); // 60d15b: cmp eax, dword ptr [0x9d0420]
        if (!R.zf) { pc = 0x60d173; continue; } // 60d161: jne 0x60d173
        pc = 0x60d163; continue;
      case 0x60d163:
        R.ecx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60d163: mov ecx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60d167: mov eax, 1
        R.m.w32(((0x9d0420) | 0) >>> 0, (R.ecx >>> 0)); // 60d16c: mov dword ptr [0x9d0420], ecx
        return R.ret(0); // 60d172: ret 
      case 0x60d173:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0424) | 0) >>> 0), 32); // 60d173: cmp eax, dword ptr [0x9d0424]
        if (!R.zf) { pc = 0x60d18b; continue; } // 60d179: jne 0x60d18b
        pc = 0x60d17b; continue;
      case 0x60d17b:
        R.edx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60d17b: mov edx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60d17f: mov eax, 1
        R.m.w32(((0x9d0424) | 0) >>> 0, (R.edx >>> 0)); // 60d184: mov dword ptr [0x9d0424], edx
        return R.ret(0); // 60d18a: ret 
      case 0x60d18b:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0428) | 0) >>> 0), 32); // 60d18b: cmp eax, dword ptr [0x9d0428]
        if (!R.zf) { pc = 0x60d1a2; continue; } // 60d191: jne 0x60d1a2
        pc = 0x60d193; continue;
      case 0x60d193:
        R.eax = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60d193: mov eax, dword ptr [esp + 8]
        R.m.w32(((0x9d0428) | 0) >>> 0, (R.eax >>> 0)); // 60d197: mov dword ptr [0x9d0428], eax
        R.eax = (0x1) | 0; // 60d19c: mov eax, 1
        return R.ret(0); // 60d1a1: ret 
      case 0x60d1a2:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d042c) | 0) >>> 0), 32); // 60d1a2: cmp eax, dword ptr [0x9d042c]
        if (!R.zf) { pc = 0x60d1ba; continue; } // 60d1a8: jne 0x60d1ba
        pc = 0x60d1aa; continue;
      case 0x60d1aa:
        R.ecx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60d1aa: mov ecx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60d1ae: mov eax, 1
        R.m.w32(((0x9d042c) | 0) >>> 0, (R.ecx >>> 0)); // 60d1b3: mov dword ptr [0x9d042c], ecx
        return R.ret(0); // 60d1b9: ret 
      case 0x60d1ba:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0430) | 0) >>> 0), 32); // 60d1ba: cmp eax, dword ptr [0x9d0430]
        if (!R.zf) { pc = 0x60d1d2; continue; } // 60d1c0: jne 0x60d1d2
        pc = 0x60d1c2; continue;
      case 0x60d1c2:
        R.edx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60d1c2: mov edx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60d1c6: mov eax, 1
        R.m.w32(((0x9d0430) | 0) >>> 0, (R.edx >>> 0)); // 60d1cb: mov dword ptr [0x9d0430], edx
        return R.ret(0); // 60d1d1: ret 
      case 0x60d1d2:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0434) | 0) >>> 0), 32); // 60d1d2: cmp eax, dword ptr [0x9d0434]
        if (!R.zf) { pc = 0x60d1e9; continue; } // 60d1d8: jne 0x60d1e9
        pc = 0x60d1da; continue;
      case 0x60d1da:
        R.eax = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60d1da: mov eax, dword ptr [esp + 8]
        R.m.w32(((0x9d0434) | 0) >>> 0, (R.eax >>> 0)); // 60d1de: mov dword ptr [0x9d0434], eax
        R.eax = (0x1) | 0; // 60d1e3: mov eax, 1
        return R.ret(0); // 60d1e8: ret 
      case 0x60d1e9:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0438) | 0) >>> 0), 32); // 60d1e9: cmp eax, dword ptr [0x9d0438]
        if (!R.zf) { pc = 0x60d201; continue; } // 60d1ef: jne 0x60d201
        pc = 0x60d1f1; continue;
      case 0x60d1f1:
        R.ecx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60d1f1: mov ecx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60d1f5: mov eax, 1
        R.m.w32(((0x9d0438) | 0) >>> 0, (R.ecx >>> 0)); // 60d1fa: mov dword ptr [0x9d0438], ecx
        return R.ret(0); // 60d200: ret 
      case 0x60d201:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d043c) | 0) >>> 0), 32); // 60d201: cmp eax, dword ptr [0x9d043c]
        if (!R.zf) { pc = 0x60d219; continue; } // 60d207: jne 0x60d219
        pc = 0x60d209; continue;
      case 0x60d209:
        R.edx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60d209: mov edx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60d20d: mov eax, 1
        R.m.w32(((0x9d043c) | 0) >>> 0, (R.edx >>> 0)); // 60d212: mov dword ptr [0x9d043c], edx
        return R.ret(0); // 60d218: ret 
      case 0x60d219:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0440) | 0) >>> 0), 32); // 60d219: cmp eax, dword ptr [0x9d0440]
        if (!R.zf) { pc = 0x60d230; continue; } // 60d21f: jne 0x60d230
        pc = 0x60d221; continue;
      case 0x60d221:
        R.eax = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60d221: mov eax, dword ptr [esp + 8]
        R.m.w32(((0x9d0440) | 0) >>> 0, (R.eax >>> 0)); // 60d225: mov dword ptr [0x9d0440], eax
        R.eax = (0x1) | 0; // 60d22a: mov eax, 1
        return R.ret(0); // 60d22f: ret 
      case 0x60d230:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0444) | 0) >>> 0), 32); // 60d230: cmp eax, dword ptr [0x9d0444]
        if (!R.zf) { pc = 0x60d248; continue; } // 60d236: jne 0x60d248
        pc = 0x60d238; continue;
      case 0x60d238:
        R.ecx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60d238: mov ecx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60d23c: mov eax, 1
        R.m.w32(((0x9d0444) | 0) >>> 0, (R.ecx >>> 0)); // 60d241: mov dword ptr [0x9d0444], ecx
        return R.ret(0); // 60d247: ret 
      case 0x60d248:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0448) | 0) >>> 0), 32); // 60d248: cmp eax, dword ptr [0x9d0448]
        if (!R.zf) { pc = 0x60d260; continue; } // 60d24e: jne 0x60d260
        pc = 0x60d250; continue;
      case 0x60d250:
        R.edx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60d250: mov edx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60d254: mov eax, 1
        R.m.w32(((0x9d0448) | 0) >>> 0, (R.edx >>> 0)); // 60d259: mov dword ptr [0x9d0448], edx
        return R.ret(0); // 60d25f: ret 
      case 0x60d260:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d044c) | 0) >>> 0), 32); // 60d260: cmp eax, dword ptr [0x9d044c]
        if (!R.zf) { pc = 0x60d277; continue; } // 60d266: jne 0x60d277
        pc = 0x60d268; continue;
      case 0x60d268:
        R.eax = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60d268: mov eax, dword ptr [esp + 8]
        R.m.w32(((0x9d044c) | 0) >>> 0, (R.eax >>> 0)); // 60d26c: mov dword ptr [0x9d044c], eax
        R.eax = (0x1) | 0; // 60d271: mov eax, 1
        return R.ret(0); // 60d276: ret 
      case 0x60d277:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0450) | 0) >>> 0), 32); // 60d277: cmp eax, dword ptr [0x9d0450]
        if (!R.zf) { pc = 0x60d28f; continue; } // 60d27d: jne 0x60d28f
        pc = 0x60d27f; continue;
      case 0x60d27f:
        R.ecx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60d27f: mov ecx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60d283: mov eax, 1
        R.m.w32(((0x9d0450) | 0) >>> 0, (R.ecx >>> 0)); // 60d288: mov dword ptr [0x9d0450], ecx
        return R.ret(0); // 60d28e: ret 
      case 0x60d28f:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0454) | 0) >>> 0), 32); // 60d28f: cmp eax, dword ptr [0x9d0454]
        if (!R.zf) { pc = 0x60d2a7; continue; } // 60d295: jne 0x60d2a7
        pc = 0x60d297; continue;
      case 0x60d297:
        R.edx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60d297: mov edx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60d29b: mov eax, 1
        R.m.w32(((0x9d0454) | 0) >>> 0, (R.edx >>> 0)); // 60d2a0: mov dword ptr [0x9d0454], edx
        return R.ret(0); // 60d2a6: ret 
      case 0x60d2a7:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0458) | 0) >>> 0), 32); // 60d2a7: cmp eax, dword ptr [0x9d0458]
        if (!R.zf) { pc = 0x60d2be; continue; } // 60d2ad: jne 0x60d2be
        pc = 0x60d2af; continue;
      case 0x60d2af:
        R.eax = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60d2af: mov eax, dword ptr [esp + 8]
        R.m.w32(((0x9d0458) | 0) >>> 0, (R.eax >>> 0)); // 60d2b3: mov dword ptr [0x9d0458], eax
        R.eax = (0x1) | 0; // 60d2b8: mov eax, 1
        return R.ret(0); // 60d2bd: ret 
      case 0x60d2be:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d045c) | 0) >>> 0), 32); // 60d2be: cmp eax, dword ptr [0x9d045c]
        if (!R.zf) { pc = 0x60d2d6; continue; } // 60d2c4: jne 0x60d2d6
        pc = 0x60d2c6; continue;
      case 0x60d2c6:
        R.ecx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60d2c6: mov ecx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60d2ca: mov eax, 1
        R.m.w32(((0x9d045c) | 0) >>> 0, (R.ecx >>> 0)); // 60d2cf: mov dword ptr [0x9d045c], ecx
        return R.ret(0); // 60d2d5: ret 
      case 0x60d2d6:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0460) | 0) >>> 0), 32); // 60d2d6: cmp eax, dword ptr [0x9d0460]
        if (!R.zf) { pc = 0x60d2ee; continue; } // 60d2dc: jne 0x60d2ee
        pc = 0x60d2de; continue;
      case 0x60d2de:
        R.edx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60d2de: mov edx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60d2e2: mov eax, 1
        R.m.w32(((0x9d0460) | 0) >>> 0, (R.edx >>> 0)); // 60d2e7: mov dword ptr [0x9d0460], edx
        return R.ret(0); // 60d2ed: ret 
      case 0x60d2ee:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0464) | 0) >>> 0), 32); // 60d2ee: cmp eax, dword ptr [0x9d0464]
        if (!R.zf) { pc = 0x60d305; continue; } // 60d2f4: jne 0x60d305
        pc = 0x60d2f6; continue;
      case 0x60d2f6:
        R.eax = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60d2f6: mov eax, dword ptr [esp + 8]
        R.m.w32(((0x9d0464) | 0) >>> 0, (R.eax >>> 0)); // 60d2fa: mov dword ptr [0x9d0464], eax
        R.eax = (0x1) | 0; // 60d2ff: mov eax, 1
        return R.ret(0); // 60d304: ret 
      case 0x60d305:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0468) | 0) >>> 0), 32); // 60d305: cmp eax, dword ptr [0x9d0468]
        if (!R.zf) { pc = 0x60d31d; continue; } // 60d30b: jne 0x60d31d
        pc = 0x60d30d; continue;
      case 0x60d30d:
        R.ecx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60d30d: mov ecx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60d311: mov eax, 1
        R.m.w32(((0x9d0468) | 0) >>> 0, (R.ecx >>> 0)); // 60d316: mov dword ptr [0x9d0468], ecx
        return R.ret(0); // 60d31c: ret 
      case 0x60d31d:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d046c) | 0) >>> 0), 32); // 60d31d: cmp eax, dword ptr [0x9d046c]
        if (!R.zf) { pc = 0x60d335; continue; } // 60d323: jne 0x60d335
        pc = 0x60d325; continue;
      case 0x60d325:
        R.edx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60d325: mov edx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60d329: mov eax, 1
        R.m.w32(((0x9d046c) | 0) >>> 0, (R.edx >>> 0)); // 60d32e: mov dword ptr [0x9d046c], edx
        return R.ret(0); // 60d334: ret 
      case 0x60d335:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0470) | 0) >>> 0), 32); // 60d335: cmp eax, dword ptr [0x9d0470]
        if (!R.zf) { pc = 0x60d34c; continue; } // 60d33b: jne 0x60d34c
        pc = 0x60d33d; continue;
      case 0x60d33d:
        R.eax = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60d33d: mov eax, dword ptr [esp + 8]
        R.m.w32(((0x9d0470) | 0) >>> 0, (R.eax >>> 0)); // 60d341: mov dword ptr [0x9d0470], eax
        R.eax = (0x1) | 0; // 60d346: mov eax, 1
        return R.ret(0); // 60d34b: ret 
      case 0x60d34c:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0474) | 0) >>> 0), 32); // 60d34c: cmp eax, dword ptr [0x9d0474]
        if (!R.zf) { pc = 0x60d364; continue; } // 60d352: jne 0x60d364
        pc = 0x60d354; continue;
      case 0x60d354:
        R.ecx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60d354: mov ecx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60d358: mov eax, 1
        R.m.w32(((0x9d0474) | 0) >>> 0, (R.ecx >>> 0)); // 60d35d: mov dword ptr [0x9d0474], ecx
        return R.ret(0); // 60d363: ret 
      case 0x60d364:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0478) | 0) >>> 0), 32); // 60d364: cmp eax, dword ptr [0x9d0478]
        if (!R.zf) { pc = 0x60d37c; continue; } // 60d36a: jne 0x60d37c
        pc = 0x60d36c; continue;
      case 0x60d36c:
        R.edx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60d36c: mov edx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60d370: mov eax, 1
        R.m.w32(((0x9d0478) | 0) >>> 0, (R.edx >>> 0)); // 60d375: mov dword ptr [0x9d0478], edx
        return R.ret(0); // 60d37b: ret 
      case 0x60d37c:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d047c) | 0) >>> 0), 32); // 60d37c: cmp eax, dword ptr [0x9d047c]
        if (!R.zf) { pc = 0x60d393; continue; } // 60d382: jne 0x60d393
        pc = 0x60d384; continue;
      case 0x60d384:
        R.eax = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60d384: mov eax, dword ptr [esp + 8]
        R.m.w32(((0x9d047c) | 0) >>> 0, (R.eax >>> 0)); // 60d388: mov dword ptr [0x9d047c], eax
        R.eax = (0x1) | 0; // 60d38d: mov eax, 1
        return R.ret(0); // 60d392: ret 
      case 0x60d393:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0480) | 0) >>> 0), 32); // 60d393: cmp eax, dword ptr [0x9d0480]
        if (!R.zf) { pc = 0x60d3ab; continue; } // 60d399: jne 0x60d3ab
        pc = 0x60d39b; continue;
      case 0x60d39b:
        R.ecx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60d39b: mov ecx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60d39f: mov eax, 1
        R.m.w32(((0x9d0480) | 0) >>> 0, (R.ecx >>> 0)); // 60d3a4: mov dword ptr [0x9d0480], ecx
        return R.ret(0); // 60d3aa: ret 
      case 0x60d3ab:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0484) | 0) >>> 0), 32); // 60d3ab: cmp eax, dword ptr [0x9d0484]
        if (!R.zf) { pc = 0x60d3c3; continue; } // 60d3b1: jne 0x60d3c3
        pc = 0x60d3b3; continue;
      case 0x60d3b3:
        R.edx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60d3b3: mov edx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60d3b7: mov eax, 1
        R.m.w32(((0x9d0484) | 0) >>> 0, (R.edx >>> 0)); // 60d3bc: mov dword ptr [0x9d0484], edx
        return R.ret(0); // 60d3c2: ret 
      case 0x60d3c3:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0488) | 0) >>> 0), 32); // 60d3c3: cmp eax, dword ptr [0x9d0488]
        if (!R.zf) { pc = 0x60d3da; continue; } // 60d3c9: jne 0x60d3da
        pc = 0x60d3cb; continue;
      case 0x60d3cb:
        R.eax = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60d3cb: mov eax, dword ptr [esp + 8]
        R.m.w32(((0x9d0488) | 0) >>> 0, (R.eax >>> 0)); // 60d3cf: mov dword ptr [0x9d0488], eax
        R.eax = (0x1) | 0; // 60d3d4: mov eax, 1
        return R.ret(0); // 60d3d9: ret 
      case 0x60d3da:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d048c) | 0) >>> 0), 32); // 60d3da: cmp eax, dword ptr [0x9d048c]
        if (!R.zf) { pc = 0x60d3f2; continue; } // 60d3e0: jne 0x60d3f2
        pc = 0x60d3e2; continue;
      case 0x60d3e2:
        R.ecx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60d3e2: mov ecx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60d3e6: mov eax, 1
        R.m.w32(((0x9d048c) | 0) >>> 0, (R.ecx >>> 0)); // 60d3eb: mov dword ptr [0x9d048c], ecx
        return R.ret(0); // 60d3f1: ret 
      case 0x60d3f2:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0490) | 0) >>> 0), 32); // 60d3f2: cmp eax, dword ptr [0x9d0490]
        if (!R.zf) { pc = 0x60d40a; continue; } // 60d3f8: jne 0x60d40a
        pc = 0x60d3fa; continue;
      case 0x60d3fa:
        R.edx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60d3fa: mov edx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60d3fe: mov eax, 1
        R.m.w32(((0x9d0490) | 0) >>> 0, (R.edx >>> 0)); // 60d403: mov dword ptr [0x9d0490], edx
        return R.ret(0); // 60d409: ret 
      case 0x60d40a:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0494) | 0) >>> 0), 32); // 60d40a: cmp eax, dword ptr [0x9d0494]
        if (!R.zf) { pc = 0x60d421; continue; } // 60d410: jne 0x60d421
        pc = 0x60d412; continue;
      case 0x60d412:
        R.eax = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60d412: mov eax, dword ptr [esp + 8]
        R.m.w32(((0x9d0494) | 0) >>> 0, (R.eax >>> 0)); // 60d416: mov dword ptr [0x9d0494], eax
        R.eax = (0x1) | 0; // 60d41b: mov eax, 1
        return R.ret(0); // 60d420: ret 
      case 0x60d421:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0498) | 0) >>> 0), 32); // 60d421: cmp eax, dword ptr [0x9d0498]
        if (!R.zf) { pc = 0x60d439; continue; } // 60d427: jne 0x60d439
        pc = 0x60d429; continue;
      case 0x60d429:
        R.ecx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60d429: mov ecx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60d42d: mov eax, 1
        R.m.w32(((0x9d0498) | 0) >>> 0, (R.ecx >>> 0)); // 60d432: mov dword ptr [0x9d0498], ecx
        return R.ret(0); // 60d438: ret 
      case 0x60d439:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d049c) | 0) >>> 0), 32); // 60d439: cmp eax, dword ptr [0x9d049c]
        if (!R.zf) { pc = 0x60d451; continue; } // 60d43f: jne 0x60d451
        pc = 0x60d441; continue;
      case 0x60d441:
        R.edx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60d441: mov edx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60d445: mov eax, 1
        R.m.w32(((0x9d049c) | 0) >>> 0, (R.edx >>> 0)); // 60d44a: mov dword ptr [0x9d049c], edx
        return R.ret(0); // 60d450: ret 
      case 0x60d451:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d04a0) | 0) >>> 0), 32); // 60d451: cmp eax, dword ptr [0x9d04a0]
        if (!R.zf) { pc = 0x60d468; continue; } // 60d457: jne 0x60d468
        pc = 0x60d459; continue;
      case 0x60d459:
        R.eax = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60d459: mov eax, dword ptr [esp + 8]
        R.m.w32(((0x9d04a0) | 0) >>> 0, (R.eax >>> 0)); // 60d45d: mov dword ptr [0x9d04a0], eax
        R.eax = (0x1) | 0; // 60d462: mov eax, 1
        return R.ret(0); // 60d467: ret 
      case 0x60d468:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d04a4) | 0) >>> 0), 32); // 60d468: cmp eax, dword ptr [0x9d04a4]
        if (!R.zf) { pc = 0x60d480; continue; } // 60d46e: jne 0x60d480
        pc = 0x60d470; continue;
      case 0x60d470:
        R.ecx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60d470: mov ecx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60d474: mov eax, 1
        R.m.w32(((0x9d04a4) | 0) >>> 0, (R.ecx >>> 0)); // 60d479: mov dword ptr [0x9d04a4], ecx
        return R.ret(0); // 60d47f: ret 
      case 0x60d480:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d04a8) | 0) >>> 0), 32); // 60d480: cmp eax, dword ptr [0x9d04a8]
        if (!R.zf) { pc = 0x60d498; continue; } // 60d486: jne 0x60d498
        pc = 0x60d488; continue;
      case 0x60d488:
        R.edx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60d488: mov edx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60d48c: mov eax, 1
        R.m.w32(((0x9d04a8) | 0) >>> 0, (R.edx >>> 0)); // 60d491: mov dword ptr [0x9d04a8], edx
        return R.ret(0); // 60d497: ret 
      case 0x60d498:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d04ac) | 0) >>> 0), 32); // 60d498: cmp eax, dword ptr [0x9d04ac]
        if (!R.zf) { pc = 0x60d4af; continue; } // 60d49e: jne 0x60d4af
        pc = 0x60d4a0; continue;
      case 0x60d4a0:
        R.eax = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60d4a0: mov eax, dword ptr [esp + 8]
        R.m.w32(((0x9d04ac) | 0) >>> 0, (R.eax >>> 0)); // 60d4a4: mov dword ptr [0x9d04ac], eax
        R.eax = (0x1) | 0; // 60d4a9: mov eax, 1
        return R.ret(0); // 60d4ae: ret 
      case 0x60d4af:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d04b0) | 0) >>> 0), 32); // 60d4af: cmp eax, dword ptr [0x9d04b0]
        if (!R.zf) { pc = 0x60d4c7; continue; } // 60d4b5: jne 0x60d4c7
        pc = 0x60d4b7; continue;
      case 0x60d4b7:
        R.ecx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60d4b7: mov ecx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60d4bb: mov eax, 1
        R.m.w32(((0x9d04b0) | 0) >>> 0, (R.ecx >>> 0)); // 60d4c0: mov dword ptr [0x9d04b0], ecx
        return R.ret(0); // 60d4c6: ret 
      case 0x60d4c7:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d04b4) | 0) >>> 0), 32); // 60d4c7: cmp eax, dword ptr [0x9d04b4]
        if (!R.zf) { pc = 0x60d4df; continue; } // 60d4cd: jne 0x60d4df
        pc = 0x60d4cf; continue;
      case 0x60d4cf:
        R.edx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60d4cf: mov edx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60d4d3: mov eax, 1
        R.m.w32(((0x9d04b4) | 0) >>> 0, (R.edx >>> 0)); // 60d4d8: mov dword ptr [0x9d04b4], edx
        return R.ret(0); // 60d4de: ret 
      case 0x60d4df:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d04b8) | 0) >>> 0), 32); // 60d4df: cmp eax, dword ptr [0x9d04b8]
        if (!R.zf) { pc = 0x60d4f6; continue; } // 60d4e5: jne 0x60d4f6
        pc = 0x60d4e7; continue;
      case 0x60d4e7:
        R.eax = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60d4e7: mov eax, dword ptr [esp + 8]
        R.m.w32(((0x9d04b8) | 0) >>> 0, (R.eax >>> 0)); // 60d4eb: mov dword ptr [0x9d04b8], eax
        R.eax = (0x1) | 0; // 60d4f0: mov eax, 1
        return R.ret(0); // 60d4f5: ret 
      case 0x60d4f6:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d04bc) | 0) >>> 0), 32); // 60d4f6: cmp eax, dword ptr [0x9d04bc]
        if (!R.zf) { pc = 0x60d50e; continue; } // 60d4fc: jne 0x60d50e
        pc = 0x60d4fe; continue;
      case 0x60d4fe:
        R.ecx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60d4fe: mov ecx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60d502: mov eax, 1
        R.m.w32(((0x9d04bc) | 0) >>> 0, (R.ecx >>> 0)); // 60d507: mov dword ptr [0x9d04bc], ecx
        return R.ret(0); // 60d50d: ret 
      case 0x60d50e:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d04c0) | 0) >>> 0), 32); // 60d50e: cmp eax, dword ptr [0x9d04c0]
        if (!R.zf) { pc = 0x60d526; continue; } // 60d514: jne 0x60d526
        pc = 0x60d516; continue;
      case 0x60d516:
        R.edx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60d516: mov edx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60d51a: mov eax, 1
        R.m.w32(((0x9d04c0) | 0) >>> 0, (R.edx >>> 0)); // 60d51f: mov dword ptr [0x9d04c0], edx
        return R.ret(0); // 60d525: ret 
      case 0x60d526:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d04c4) | 0) >>> 0), 32); // 60d526: cmp eax, dword ptr [0x9d04c4]
        if (!R.zf) { pc = 0x60d53d; continue; } // 60d52c: jne 0x60d53d
        pc = 0x60d52e; continue;
      case 0x60d52e:
        R.eax = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60d52e: mov eax, dword ptr [esp + 8]
        R.m.w32(((0x9d04c4) | 0) >>> 0, (R.eax >>> 0)); // 60d532: mov dword ptr [0x9d04c4], eax
        R.eax = (0x1) | 0; // 60d537: mov eax, 1
        return R.ret(0); // 60d53c: ret 
      case 0x60d53d:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d04c8) | 0) >>> 0), 32); // 60d53d: cmp eax, dword ptr [0x9d04c8]
        if (!R.zf) { pc = 0x60d555; continue; } // 60d543: jne 0x60d555
        pc = 0x60d545; continue;
      case 0x60d545:
        R.ecx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60d545: mov ecx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60d549: mov eax, 1
        R.m.w32(((0x9d04c8) | 0) >>> 0, (R.ecx >>> 0)); // 60d54e: mov dword ptr [0x9d04c8], ecx
        return R.ret(0); // 60d554: ret 
      case 0x60d555:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d04cc) | 0) >>> 0), 32); // 60d555: cmp eax, dword ptr [0x9d04cc]
        if (!R.zf) { pc = 0x60d56d; continue; } // 60d55b: jne 0x60d56d
        pc = 0x60d55d; continue;
      case 0x60d55d:
        R.edx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60d55d: mov edx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60d561: mov eax, 1
        R.m.w32(((0x9d04cc) | 0) >>> 0, (R.edx >>> 0)); // 60d566: mov dword ptr [0x9d04cc], edx
        return R.ret(0); // 60d56c: ret 
      case 0x60d56d:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d04d0) | 0) >>> 0), 32); // 60d56d: cmp eax, dword ptr [0x9d04d0]
        if (!R.zf) { pc = 0x60d584; continue; } // 60d573: jne 0x60d584
        pc = 0x60d575; continue;
      case 0x60d575:
        R.eax = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60d575: mov eax, dword ptr [esp + 8]
        R.m.w32(((0x9d04d0) | 0) >>> 0, (R.eax >>> 0)); // 60d579: mov dword ptr [0x9d04d0], eax
        R.eax = (0x1) | 0; // 60d57e: mov eax, 1
        return R.ret(0); // 60d583: ret 
      case 0x60d584:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d04d4) | 0) >>> 0), 32); // 60d584: cmp eax, dword ptr [0x9d04d4]
        if (!R.zf) { pc = 0x60d59c; continue; } // 60d58a: jne 0x60d59c
        pc = 0x60d58c; continue;
      case 0x60d58c:
        R.ecx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60d58c: mov ecx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60d590: mov eax, 1
        R.m.w32(((0x9d04d4) | 0) >>> 0, (R.ecx >>> 0)); // 60d595: mov dword ptr [0x9d04d4], ecx
        return R.ret(0); // 60d59b: ret 
      case 0x60d59c:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d04d8) | 0) >>> 0), 32); // 60d59c: cmp eax, dword ptr [0x9d04d8]
        if (!R.zf) { pc = 0x60d5b4; continue; } // 60d5a2: jne 0x60d5b4
        pc = 0x60d5a4; continue;
      case 0x60d5a4:
        R.edx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60d5a4: mov edx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60d5a8: mov eax, 1
        R.m.w32(((0x9d04d8) | 0) >>> 0, (R.edx >>> 0)); // 60d5ad: mov dword ptr [0x9d04d8], edx
        return R.ret(0); // 60d5b3: ret 
      case 0x60d5b4:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d04dc) | 0) >>> 0), 32); // 60d5b4: cmp eax, dword ptr [0x9d04dc]
        if (!R.zf) { pc = 0x60d5cb; continue; } // 60d5ba: jne 0x60d5cb
        pc = 0x60d5bc; continue;
      case 0x60d5bc:
        R.eax = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60d5bc: mov eax, dword ptr [esp + 8]
        R.m.w32(((0x9d04dc) | 0) >>> 0, (R.eax >>> 0)); // 60d5c0: mov dword ptr [0x9d04dc], eax
        R.eax = (0x1) | 0; // 60d5c5: mov eax, 1
        return R.ret(0); // 60d5ca: ret 
      case 0x60d5cb:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d04e0) | 0) >>> 0), 32); // 60d5cb: cmp eax, dword ptr [0x9d04e0]
        if (!R.zf) { pc = 0x60d5e3; continue; } // 60d5d1: jne 0x60d5e3
        pc = 0x60d5d3; continue;
      case 0x60d5d3:
        R.ecx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60d5d3: mov ecx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60d5d7: mov eax, 1
        R.m.w32(((0x9d04e0) | 0) >>> 0, (R.ecx >>> 0)); // 60d5dc: mov dword ptr [0x9d04e0], ecx
        return R.ret(0); // 60d5e2: ret 
      case 0x60d5e3:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d04e4) | 0) >>> 0), 32); // 60d5e3: cmp eax, dword ptr [0x9d04e4]
        if (!R.zf) { pc = 0x60d5fb; continue; } // 60d5e9: jne 0x60d5fb
        pc = 0x60d5eb; continue;
      case 0x60d5eb:
        R.edx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60d5eb: mov edx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60d5ef: mov eax, 1
        R.m.w32(((0x9d04e4) | 0) >>> 0, (R.edx >>> 0)); // 60d5f4: mov dword ptr [0x9d04e4], edx
        return R.ret(0); // 60d5fa: ret 
      case 0x60d5fb:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d04e8) | 0) >>> 0), 32); // 60d5fb: cmp eax, dword ptr [0x9d04e8]
        if (!R.zf) { pc = 0x60d612; continue; } // 60d601: jne 0x60d612
        pc = 0x60d603; continue;
      case 0x60d603:
        R.eax = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60d603: mov eax, dword ptr [esp + 8]
        R.m.w32(((0x9d04e8) | 0) >>> 0, (R.eax >>> 0)); // 60d607: mov dword ptr [0x9d04e8], eax
        R.eax = (0x1) | 0; // 60d60c: mov eax, 1
        return R.ret(0); // 60d611: ret 
      case 0x60d612:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d04ec) | 0) >>> 0), 32); // 60d612: cmp eax, dword ptr [0x9d04ec]
        if (!R.zf) { pc = 0x60d62a; continue; } // 60d618: jne 0x60d62a
        pc = 0x60d61a; continue;
      case 0x60d61a:
        R.ecx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60d61a: mov ecx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60d61e: mov eax, 1
        R.m.w32(((0x9d04ec) | 0) >>> 0, (R.ecx >>> 0)); // 60d623: mov dword ptr [0x9d04ec], ecx
        return R.ret(0); // 60d629: ret 
      case 0x60d62a:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d04f0) | 0) >>> 0), 32); // 60d62a: cmp eax, dword ptr [0x9d04f0]
        if (!R.zf) { pc = 0x60d642; continue; } // 60d630: jne 0x60d642
        pc = 0x60d632; continue;
      case 0x60d632:
        R.edx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60d632: mov edx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60d636: mov eax, 1
        R.m.w32(((0x9d04f0) | 0) >>> 0, (R.edx >>> 0)); // 60d63b: mov dword ptr [0x9d04f0], edx
        return R.ret(0); // 60d641: ret 
      case 0x60d642:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d04f4) | 0) >>> 0), 32); // 60d642: cmp eax, dword ptr [0x9d04f4]
        if (!R.zf) { pc = 0x60d659; continue; } // 60d648: jne 0x60d659
        pc = 0x60d64a; continue;
      case 0x60d64a:
        R.eax = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60d64a: mov eax, dword ptr [esp + 8]
        R.m.w32(((0x9d04f4) | 0) >>> 0, (R.eax >>> 0)); // 60d64e: mov dword ptr [0x9d04f4], eax
        R.eax = (0x1) | 0; // 60d653: mov eax, 1
        return R.ret(0); // 60d658: ret 
      case 0x60d659:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d04f8) | 0) >>> 0), 32); // 60d659: cmp eax, dword ptr [0x9d04f8]
        if (!R.zf) { pc = 0x60d671; continue; } // 60d65f: jne 0x60d671
        pc = 0x60d661; continue;
      case 0x60d661:
        R.ecx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60d661: mov ecx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60d665: mov eax, 1
        R.m.w32(((0x9d04f8) | 0) >>> 0, (R.ecx >>> 0)); // 60d66a: mov dword ptr [0x9d04f8], ecx
        return R.ret(0); // 60d670: ret 
      case 0x60d671:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d04fc) | 0) >>> 0), 32); // 60d671: cmp eax, dword ptr [0x9d04fc]
        if (!R.zf) { pc = 0x60d689; continue; } // 60d677: jne 0x60d689
        pc = 0x60d679; continue;
      case 0x60d679:
        R.edx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60d679: mov edx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60d67d: mov eax, 1
        R.m.w32(((0x9d04fc) | 0) >>> 0, (R.edx >>> 0)); // 60d682: mov dword ptr [0x9d04fc], edx
        return R.ret(0); // 60d688: ret 
      case 0x60d689:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0500) | 0) >>> 0), 32); // 60d689: cmp eax, dword ptr [0x9d0500]
        if (!R.zf) { pc = 0x60d6a0; continue; } // 60d68f: jne 0x60d6a0
        pc = 0x60d691; continue;
      case 0x60d691:
        R.eax = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60d691: mov eax, dword ptr [esp + 8]
        R.m.w32(((0x9d0500) | 0) >>> 0, (R.eax >>> 0)); // 60d695: mov dword ptr [0x9d0500], eax
        R.eax = (0x1) | 0; // 60d69a: mov eax, 1
        return R.ret(0); // 60d69f: ret 
      case 0x60d6a0:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0504) | 0) >>> 0), 32); // 60d6a0: cmp eax, dword ptr [0x9d0504]
        if (!R.zf) { pc = 0x60d6b8; continue; } // 60d6a6: jne 0x60d6b8
        pc = 0x60d6a8; continue;
      case 0x60d6a8:
        R.ecx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60d6a8: mov ecx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60d6ac: mov eax, 1
        R.m.w32(((0x9d0504) | 0) >>> 0, (R.ecx >>> 0)); // 60d6b1: mov dword ptr [0x9d0504], ecx
        return R.ret(0); // 60d6b7: ret 
      case 0x60d6b8:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0508) | 0) >>> 0), 32); // 60d6b8: cmp eax, dword ptr [0x9d0508]
        if (!R.zf) { pc = 0x60d6d0; continue; } // 60d6be: jne 0x60d6d0
        pc = 0x60d6c0; continue;
      case 0x60d6c0:
        R.edx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60d6c0: mov edx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60d6c4: mov eax, 1
        R.m.w32(((0x9d0508) | 0) >>> 0, (R.edx >>> 0)); // 60d6c9: mov dword ptr [0x9d0508], edx
        return R.ret(0); // 60d6cf: ret 
      case 0x60d6d0:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d050c) | 0) >>> 0), 32); // 60d6d0: cmp eax, dword ptr [0x9d050c]
        if (!R.zf) { pc = 0x60d6e7; continue; } // 60d6d6: jne 0x60d6e7
        pc = 0x60d6d8; continue;
      case 0x60d6d8:
        R.eax = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60d6d8: mov eax, dword ptr [esp + 8]
        R.m.w32(((0x9d050c) | 0) >>> 0, (R.eax >>> 0)); // 60d6dc: mov dword ptr [0x9d050c], eax
        R.eax = (0x1) | 0; // 60d6e1: mov eax, 1
        return R.ret(0); // 60d6e6: ret 
      case 0x60d6e7:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0510) | 0) >>> 0), 32); // 60d6e7: cmp eax, dword ptr [0x9d0510]
        if (!R.zf) { pc = 0x60d6ff; continue; } // 60d6ed: jne 0x60d6ff
        pc = 0x60d6ef; continue;
      case 0x60d6ef:
        R.ecx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60d6ef: mov ecx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60d6f3: mov eax, 1
        R.m.w32(((0x9d0510) | 0) >>> 0, (R.ecx >>> 0)); // 60d6f8: mov dword ptr [0x9d0510], ecx
        return R.ret(0); // 60d6fe: ret 
      case 0x60d6ff:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0514) | 0) >>> 0), 32); // 60d6ff: cmp eax, dword ptr [0x9d0514]
        if (!R.zf) { pc = 0x60d717; continue; } // 60d705: jne 0x60d717
        pc = 0x60d707; continue;
      case 0x60d707:
        R.edx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60d707: mov edx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60d70b: mov eax, 1
        R.m.w32(((0x9d0514) | 0) >>> 0, (R.edx >>> 0)); // 60d710: mov dword ptr [0x9d0514], edx
        return R.ret(0); // 60d716: ret 
      case 0x60d717:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0518) | 0) >>> 0), 32); // 60d717: cmp eax, dword ptr [0x9d0518]
        if (!R.zf) { pc = 0x60d72e; continue; } // 60d71d: jne 0x60d72e
        pc = 0x60d71f; continue;
      case 0x60d71f:
        R.eax = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60d71f: mov eax, dword ptr [esp + 8]
        R.m.w32(((0x9d0518) | 0) >>> 0, (R.eax >>> 0)); // 60d723: mov dword ptr [0x9d0518], eax
        R.eax = (0x1) | 0; // 60d728: mov eax, 1
        return R.ret(0); // 60d72d: ret 
      case 0x60d72e:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d051c) | 0) >>> 0), 32); // 60d72e: cmp eax, dword ptr [0x9d051c]
        if (!R.zf) { pc = 0x60d746; continue; } // 60d734: jne 0x60d746
        pc = 0x60d736; continue;
      case 0x60d736:
        R.ecx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60d736: mov ecx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60d73a: mov eax, 1
        R.m.w32(((0x9d051c) | 0) >>> 0, (R.ecx >>> 0)); // 60d73f: mov dword ptr [0x9d051c], ecx
        return R.ret(0); // 60d745: ret 
      case 0x60d746:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0520) | 0) >>> 0), 32); // 60d746: cmp eax, dword ptr [0x9d0520]
        if (!R.zf) { pc = 0x60d75e; continue; } // 60d74c: jne 0x60d75e
        pc = 0x60d74e; continue;
      case 0x60d74e:
        R.edx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60d74e: mov edx, dword ptr [esp + 8]
        R.eax = (0x1) | 0; // 60d752: mov eax, 1
        R.m.w32(((0x9d0520) | 0) >>> 0, (R.edx >>> 0)); // 60d757: mov dword ptr [0x9d0520], edx
        return R.ret(0); // 60d75d: ret 
      case 0x60d75e:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0524) | 0) >>> 0), 32); // 60d75e: cmp eax, dword ptr [0x9d0524]
        if (!R.zf) { pc = 0x60d775; continue; } // 60d764: jne 0x60d775
        pc = 0x60d766; continue;
      case 0x60d766:
        R.eax = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 60d766: mov eax, dword ptr [esp + 8]
        R.m.w32(((0x9d0524) | 0) >>> 0, (R.eax >>> 0)); // 60d76a: mov dword ptr [0x9d0524], eax
        R.eax = (0x1) | 0; // 60d76f: mov eax, 1
        return R.ret(0); // 60d774: ret 
      case 0x60d775:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 60d775: xor eax, eax
        return R.ret(0); // 60d777: ret 
      default: throw new Error(`f_60ba80: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
