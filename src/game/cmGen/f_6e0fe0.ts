// 0x6e0fe0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 717410=0t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6e0fe0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6e0fe0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6e0fe0:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 6e0fe0: mov eax, dword ptr [esp + 4]
        R.ecx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 6e0fe4: mov ecx, dword ptr [esp + 8]
        R.push((R.esi >>> 0)); // 6e0fe8: push esi
        R.push((R.edi >>> 0)); // 6e0fe9: push edi
        R.esi = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 6e0fea: mov esi, dword ptr [eax]
        R.edi = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 6e0fec: mov edi, dword ptr [ecx]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 6e0fee: test esi, esi
        if (R.zf) { pc = 0x6e1081; continue; } // 6e0ff0: je 0x6e1081
        pc = 0x6e0ff6; continue;
      case 0x6e0ff6:
        R.eax = (R.m.u32(((R.esi + 0x6d) | 0) >>> 0)) | 0; // 6e0ff6: mov eax, dword ptr [esi + 0x6d]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6e0ff9: test eax, eax
        if (R.zf) { pc = 0x6e1081; continue; } // 6e0ffb: je 0x6e1081
        pc = 0x6e1001; continue;
      case 0x6e1001:
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 6e1001: test edi, edi
        if (R.zf) { pc = 0x6e1036; continue; } // 6e1003: je 0x6e1036
        pc = 0x6e1005; continue;
      case 0x6e1005:
        R.eax = (R.m.u32(((R.edi + 0x6d) | 0) >>> 0)) | 0; // 6e1005: mov eax, dword ptr [edi + 0x6d]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6e1008: test eax, eax
        if (R.zf) { pc = 0x6e1036; continue; } // 6e100a: je 0x6e1036
        pc = 0x6e100c; continue;
      case 0x6e100c:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e100c: mov cl, byte ptr [esi + 0x19]
        R.eax = ((R.eax & 0xffffff00) | (((0xfe) & 0xff) << 0)) | 0; // 6e100f: mov al, 0xfe
        R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 6e1011: cmp cl, al
        if (!R.zf) { pc = 0x6e101b; continue; } // 6e1013: jne 0x6e101b
        pc = 0x6e1015; continue;
      case 0x6e1015:
        R.edi = (R.pop()) | 0; // 6e1015: pop edi
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 6e1016: or eax, 0xffffffff
        R.esi = (R.pop()) | 0; // 6e1019: pop esi
        return R.ret(0); // 6e101a: ret 
      case 0x6e101b:
        R.sub(R.m.u8(((R.edi + 0x19) | 0) >>> 0), ((R.eax >>> 0) & 0xff), 8); // 6e101b: cmp byte ptr [edi + 0x19], al
        if (R.zf) { pc = 0x6e1081; continue; } // 6e101e: je 0x6e1081
        pc = 0x6e1020; continue;
      case 0x6e1020:
        R.ecx = ((R.esi >>> 0)) | 0; // 6e1020: mov ecx, esi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6e1022: call 0x717410
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 6e1027: cmp ax, 1
        if (!R.zf) { pc = 0x6e103c; continue; } // 6e102b: jne 0x6e103c
        pc = 0x6e102d; continue;
      case 0x6e102d:
        R.edx = (R.m.u32(((R.esi + 0x6d) | 0) >>> 0)) | 0; // 6e102d: mov edx, dword ptr [esi + 0x6d]
        R.sub(R.m.u8(((R.edx + 0xf) | 0) >>> 0), 0x14, 8); // 6e1030: cmp byte ptr [edx + 0xf], 0x14
        if (!R.cL) { pc = 0x6e103c; continue; } // 6e1034: jge 0x6e103c
        pc = 0x6e1036; continue;
      case 0x6e1036:
        R.edi = (R.pop()) | 0; // 6e1036: pop edi
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 6e1037: or eax, 0xffffffff
        R.esi = (R.pop()) | 0; // 6e103a: pop esi
        return R.ret(0); // 6e103b: ret 
      case 0x6e103c:
        R.ecx = ((R.edi >>> 0)) | 0; // 6e103c: mov ecx, edi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6e103e: call 0x717410
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 6e1043: cmp ax, 1
        if (!R.zf) { pc = 0x6e1052; continue; } // 6e1047: jne 0x6e1052
        pc = 0x6e1049; continue;
      case 0x6e1049:
        R.eax = (R.m.u32(((R.edi + 0x6d) | 0) >>> 0)) | 0; // 6e1049: mov eax, dword ptr [edi + 0x6d]
        R.sub(R.m.u8(((R.eax + 0xf) | 0) >>> 0), 0x14, 8); // 6e104c: cmp byte ptr [eax + 0xf], 0x14
        if (R.cL) { pc = 0x6e1081; continue; } // 6e1050: jl 0x6e1081
        pc = 0x6e1052; continue;
      case 0x6e1052:
        R.ecx = (((R.m.u16(((R.edi + 0x35) | 0) >>> 0)) << 16 >> 16)) | 0; // 6e1052: movsx ecx, word ptr [edi + 0x35]
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.ecx >>> 0)); // 6e1056: mov dword ptr [esp + 0xc], ecx
        R.fpush(R.m.s32(((R.esp + 0xc) | 0) >>> 0)); // 6e105a: fild dword ptr [esp + 0xc]
        R.st[0] = R.st[0] + R.f32(((R.edi + 0x4d) | 0)); // 6e105e: fadd dword ptr [edi + 0x4d]
        R.ftol(); // 6e1061: call 0x945640
        R.edx = (((R.m.u16(((R.esi + 0x35) | 0) >>> 0)) << 16 >> 16)) | 0; // 6e1066: movsx edx, word ptr [esi + 0x35]
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.edx >>> 0)); // 6e106a: mov dword ptr [esp + 0xc], edx
        R.edi = ((R.eax >>> 0)) | 0; // 6e106e: mov edi, eax
        R.fpush(R.m.s32(((R.esp + 0xc) | 0) >>> 0)); // 6e1070: fild dword ptr [esp + 0xc]
        R.st[0] = R.st[0] + R.f32(((R.esi + 0x4d) | 0)); // 6e1074: fadd dword ptr [esi + 0x4d]
        R.ftol(); // 6e1077: call 0x945640
        R.eax = (R.sub((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 6e107c: sub eax, edi
        R.edi = (R.pop()) | 0; // 6e107e: pop edi
        R.esi = (R.pop()) | 0; // 6e107f: pop esi
        return R.ret(0); // 6e1080: ret 
      case 0x6e1081:
        R.edi = (R.pop()) | 0; // 6e1081: pop edi
        R.eax = (0x1) | 0; // 6e1082: mov eax, 1
        R.esi = (R.pop()) | 0; // 6e1087: pop esi
        return R.ret(0); // 6e1088: ret 
      default: throw new Error(`f_6e0fe0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
