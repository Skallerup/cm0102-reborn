// 0x933fa0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_933fa0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x933fa0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x933fa0:
        R.edx = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 933fa0: mov edx, dword ptr [esp + 4]
        R.eax = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 933fa4: mov eax, dword ptr [esp + 8]
        R.push((R.ebx >>> 0)); // 933fa8: push ebx
        R.push((R.ebp >>> 0)); // 933fa9: push ebp
        R.edx = (R.m.u32(((R.edx + 0x3c8) | 0) >>> 0)) | 0; // 933faa: mov edx, dword ptr [edx + 0x3c8]
        R.ecx = (R.m.u32(((R.eax + 0x18) | 0) >>> 0)) | 0; // 933fb0: mov ecx, dword ptr [eax + 0x18]
        R.ebp = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 933fb3: mov ebp, dword ptr [esp + 0x20]
        R.push((R.esi >>> 0)); // 933fb7: push esi
        R.esi = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 933fb8: mov esi, dword ptr [esp + 0x1c]
        R.push((R.edi >>> 0)); // 933fbc: push edi
        R.edi = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 933fbd: mov edi, dword ptr [esp + 0x1c]
        R.eax = (R.m.u32(((R.ecx + R.ebp * 4) | 0) >>> 0)) | 0; // 933fc1: mov eax, dword ptr [ecx + ebp*4]
        R.esi = (R.m.u32(((R.edx + R.esi * 4) | 0) >>> 0)) | 0; // 933fc4: mov esi, dword ptr [edx + esi*4]
        R.eax = (R.add((R.eax >>> 0), 0x20, 32)) | 0; // 933fc7: add eax, 0x20
        R.ebx = (R.m.u32(((R.ecx + R.edi * 4) | 0) >>> 0)) | 0; // 933fca: mov ebx, dword ptr [ecx + edi*4]
        R.esi = (R.sub((R.esi >>> 0), R.m.u32(((R.edx + R.edi * 4) | 0) >>> 0), 32)) | 0; // 933fcd: sub esi, dword ptr [edx + edi*4]
        R.edi = (R.m.u32(((R.edx + R.ebp * 4) | 0) >>> 0)) | 0; // 933fd0: mov edi, dword ptr [edx + ebp*4]
        R.ebp = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 933fd3: mov ebp, dword ptr [esp + 0x24]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xc0, 8)) & 0xff) << 0)) | 0; // 933fd7: and al, 0xc0
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.esi >>> 0)); // 933fd9: mov dword ptr [esp + 0x18], esi
        R.edi = (R.sub((R.edi >>> 0), R.m.u32(((R.edx + R.ebp * 4) | 0) >>> 0), 32)) | 0; // 933fdd: sub edi, dword ptr [edx + ebp*4]
        R.edx = ((R.eax >>> 0)) | 0; // 933fe0: mov edx, eax
        R.edx = (R.sub((R.edx >>> 0), (R.ebx >>> 0), 32)) | 0; // 933fe2: sub edx, ebx
        R.sub((R.edx >>> 0), 0xc0, 32); // 933fe4: cmp edx, 0xc0
        if (R.cL) { pc = 0x93408c; continue; } // 933fea: jl 0x93408c
        pc = 0x933ff0; continue;
      case 0x933ff0:
        R.sub((R.esi >>> 0), 0xfffffff8, 32); // 933ff0: cmp esi, -8
        if (R.cLE) { pc = 0x93408c; continue; } // 933ff3: jle 0x93408c
        pc = 0x933ff9; continue;
      case 0x933ff9:
        R.sub((R.edi >>> 0), 0xfffffff8, 32); // 933ff9: cmp edi, -8
        if (R.cLE) { pc = 0x93408c; continue; } // 933ffc: jle 0x93408c
        pc = 0x934002; continue;
      case 0x934002:
        R.edx = (((R.edi + R.esi) | 0)) | 0; // 934002: lea edx, [edi + esi]
        R.esi = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 934005: mov esi, dword ptr [esp + 0x20]
        R.ebp = (R.m.u32(((R.ecx + R.esi * 4) | 0) >>> 0)) | 0; // 934009: mov ebp, dword ptr [ecx + esi*4]
        R.esi = ((R.eax >>> 0)) | 0; // 93400c: mov esi, eax
        R.ebp = (R.sub((R.ebp >>> 0), (R.ebx >>> 0), 32)) | 0; // 93400e: sub ebp, ebx
        R.ebx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 934010: mov ebx, dword ptr [esp + 0x24]
        R.esi = (R.sub((R.esi >>> 0), R.m.u32(((R.ecx + R.ebx * 4) | 0) >>> 0), 32)) | 0; // 934014: sub esi, dword ptr [ecx + ebx*4]
        R.ebx = (((R.esi + R.ebp) | 0)) | 0; // 934017: lea ebx, [esi + ebp]
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.ebx >>> 0)); // 93401a: mov dword ptr [esp + 0x20], ebx
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 93401e: xor ebx, ebx
        R.sub((R.esi >>> 0), 0x20, 32); // 934020: cmp esi, 0x20
        R.ebx = ((R.ebx & 0xffffff00) | (((!R.cL ? 1 : 0) & 0xff) << 0)) | 0; // 934023: setge bl
        R.ebx = (R.incdec((R.ebx >>> 0), -1, 32)) | 0; // 934026: dec ebx
        R.ebx = (R.logic((R.ebx >>> 0) & 0x19, 32)) | 0; // 934027: and ebx, 0x19
        R.ebx = (((R.ebx + R.edx + -0x20) | 0)) | 0; // 93402a: lea ebx, [ebx + edx - 0x20]
        R.edx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 93402e: mov edx, dword ptr [esp + 0x20]
        R.sub((R.edx >>> 0), (R.ebx >>> 0), 32); // 934032: cmp edx, ebx
        if (R.cL) { pc = 0x934089; continue; } // 934034: jl 0x934089
        pc = 0x934036; continue;
      case 0x934036:
        R.ebx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 934036: mov ebx, dword ptr [esp + 0x18]
        R.ebx = (R.add((R.ebx >>> 0), (R.edi >>> 0), 32)) | 0; // 93403a: add ebx, edi
        R.ebx = (R.add((R.ebx >>> 0), 0x39, 32)) | 0; // 93403c: add ebx, 0x39
        R.sub((R.edx >>> 0), (R.ebx >>> 0), 32); // 93403f: cmp edx, ebx
        if (R.cLE) { pc = 0x93405c; continue; } // 934041: jle 0x93405c
        pc = 0x934043; continue;
      case 0x934043:
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 934043: mov edx, dword ptr [esp + 0x1c]
        R.edi = (R.pop()) | 0; // 934047: pop edi
        R.esi = (R.m.u32(((R.ecx + R.edx * 4) | 0) >>> 0)) | 0; // 934048: mov esi, dword ptr [ecx + edx*4]
        R.esi = (R.add((R.esi >>> 0), 0x40, 32)) | 0; // 93404b: add esi, 0x40
        R.m.w32(((R.ecx + R.edx * 4) | 0) >>> 0, (R.esi >>> 0)); // 93404e: mov dword ptr [ecx + edx*4], esi
        R.edx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 934051: mov edx, dword ptr [esp + 0x24]
        R.esi = (R.pop()) | 0; // 934055: pop esi
        R.ebp = (R.pop()) | 0; // 934056: pop ebp
        R.m.w32(((R.ecx + R.edx * 4) | 0) >>> 0, (R.eax >>> 0)); // 934057: mov dword ptr [ecx + edx*4], eax
        R.ebx = (R.pop()) | 0; // 93405a: pop ebx
        return R.ret(0); // 93405b: ret 
      case 0x93405c:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 93405c: xor edx, edx
        R.sub((R.esi >>> 0), 0x20, 32); // 93405e: cmp esi, 0x20
        R.edx = ((R.edx & 0xffffff00) | (((!R.cL ? 1 : 0) & 0xff) << 0)) | 0; // 934061: setge dl
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 934064: dec edx
        R.edx = (R.logic((R.edx >>> 0) & 0xffffffe7, 32)) | 0; // 934065: and edx, 0xffffffe7
        R.edx = (R.add((R.edx >>> 0), 0x19, 32)) | 0; // 934068: add edx, 0x19
        R.edi = (R.sub((R.edi >>> 0), (R.edx >>> 0), 32)) | 0; // 93406b: sub edi, edx
        R.sub((R.esi >>> 0), (R.edi >>> 0), 32); // 93406d: cmp esi, edi
        if (!R.cLE) { pc = 0x93408c; continue; } // 93406f: jg 0x93408c
        pc = 0x934071; continue;
      case 0x934071:
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 934071: mov edx, dword ptr [esp + 0x18]
        R.edx = (R.add((R.edx >>> 0), 0x19, 32)) | 0; // 934075: add edx, 0x19
        R.sub((R.ebp >>> 0), (R.edx >>> 0), 32); // 934078: cmp ebp, edx
        if (R.cLE) { pc = 0x93408c; continue; } // 93407a: jle 0x93408c
        pc = 0x93407c; continue;
      case 0x93407c:
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 93407c: mov edx, dword ptr [esp + 0x1c]
        R.esi = (R.m.u32(((R.ecx + R.edx * 4) | 0) >>> 0)) | 0; // 934080: mov esi, dword ptr [ecx + edx*4]
        R.esi = (R.add((R.esi >>> 0), 0x40, 32)) | 0; // 934083: add esi, 0x40
        R.m.w32(((R.ecx + R.edx * 4) | 0) >>> 0, (R.esi >>> 0)); // 934086: mov dword ptr [ecx + edx*4], esi
        pc = 0x934089; continue;
      case 0x934089:
        R.eax = (R.add((R.eax >>> 0), 0x40, 32)) | 0; // 934089: add eax, 0x40
        pc = 0x93408c; continue;
      case 0x93408c:
        R.edx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 93408c: mov edx, dword ptr [esp + 0x28]
        R.edi = (R.pop()) | 0; // 934090: pop edi
        R.esi = (R.pop()) | 0; // 934091: pop esi
        R.ebp = (R.pop()) | 0; // 934092: pop ebp
        R.m.w32(((R.ecx + R.edx * 4) | 0) >>> 0, (R.eax >>> 0)); // 934093: mov dword ptr [ecx + edx*4], eax
        R.ebx = (R.pop()) | 0; // 934096: pop ebx
        return R.ret(0); // 934097: ret 
      default: throw new Error(`f_933fa0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
