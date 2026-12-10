// 0x8420e0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 68d0d0=2tc, 946464=5
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_8420e0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x8420e0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x8420e0:
        R.esp = (R.sub((R.esp >>> 0), 0x8, 32)) | 0; // 8420e0: sub esp, 8
        R.push((R.ebx >>> 0)); // 8420e3: push ebx
        R.ebx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 8420e4: mov ebx, dword ptr [esp + 0x10]
        R.push((R.ebp >>> 0)); // 8420e8: push ebp
        R.push((R.esi >>> 0)); // 8420e9: push esi
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 8420ea: mov eax, dword ptr [ebx]
        R.push((R.edi >>> 0)); // 8420ec: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 8420ed: mov edi, ecx
        R.push(0x844740); // 8420ef: push 0x844740
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 8420f4: mov dword ptr [esp + 0x18], eax
        R.push(0x8); // 8420f8: push 8
        R.ecx = (R.m.u32(((R.edi + 0x14) | 0) >>> 0)) | 0; // 8420fa: mov ecx, dword ptr [edi + 0x14]
        R.edx = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 8420fd: mov edx, dword ptr [edi + 4]
        R.push((R.ecx >>> 0)); // 842100: push ecx
        R.eax = (((R.esp + 0x1c) | 0)) | 0; // 842101: lea eax, [esp + 0x1c]
        R.push((R.edx >>> 0)); // 842105: push edx
        R.push((R.eax >>> 0)); // 842106: push eax
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, 0xffffffff); // 842107: mov dword ptr [esp + 0x24], 0xffffffff
        R.call(0x946464, { n: 5, thisEcx: false, calleeClean: false }); // 84210f: call 0x946464
        R.esi = ((R.eax >>> 0)) | 0; // 842114: mov esi, eax
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 842116: add esp, 0x14
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 842119: test esi, esi
        if (R.zf) { pc = 0x842167; continue; } // 84211b: je 0x842167
        pc = 0x84211d; continue;
      case 0x84211d:
        R.eax = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 84211d: mov eax, dword ptr [edi + 4]
        R.ecx = (R.m.u32(((R.edi + 0x14) | 0) >>> 0)) | 0; // 842120: mov ecx, dword ptr [edi + 0x14]
        R.sub((R.esi >>> 0), (R.eax >>> 0), 32); // 842123: cmp esi, eax
        R.ebp = (((R.eax + R.ecx * 8 + -0x8) | 0)) | 0; // 842125: lea ebp, [eax + ecx*8 - 8]
        if (R.cBE) { pc = 0x842140; continue; } // 842129: jbe 0x842140
        pc = 0x84212b; continue;
      case 0x84212b:
        R.ecx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 84212b: mov ecx, dword ptr [ebx]
        pc = 0x84212d; continue;
      case 0x84212d:
        R.edx = (R.m.u32(((R.esi + -0x4) | 0) >>> 0)) | 0; // 84212d: mov edx, dword ptr [esi - 4]
        R.esi = (R.sub((R.esi >>> 0), 0x8, 32)) | 0; // 842130: sub esi, 8
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 842133: cmp edx, ecx
        if (!R.zf) { pc = 0x84213d; continue; } // 842135: jne 0x84213d
        pc = 0x842137; continue;
      case 0x842137:
        R.sub((R.esi >>> 0), (R.eax >>> 0), 32); // 842137: cmp esi, eax
        if (!R.cBE) { pc = 0x84212d; continue; } // 842139: ja 0x84212d
        pc = 0x84213b; continue;
      case 0x84213b:
        pc = 0x842140; continue; // 84213b: jmp 0x842140
      case 0x84213d:
        R.esi = (R.add((R.esi >>> 0), 0x8, 32)) | 0; // 84213d: add esi, 8
        pc = 0x842140; continue;
      case 0x842140:
        R.edx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 842140: mov edx, dword ptr [esi + 4]
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 842143: mov eax, dword ptr [ebx]
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 842145: cmp edx, eax
        if (!R.zf) { pc = 0x842167; continue; } // 842147: jne 0x842167
        pc = 0x842149; continue;
      case 0x842149:
        R.edi = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 842149: mov edi, dword ptr [esp + 0x20]
        pc = 0x84214d; continue;
      case 0x84214d:
        R.push(0x8); // 84214d: push 8
        R.push((R.esi >>> 0)); // 84214f: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 842150: mov ecx, edi
        R.call(0x68d0d0, { n: 2, thisEcx: true, calleeClean: true }); // 842152: call 0x68d0d0
        R.sub((R.esi >>> 0), (R.ebp >>> 0), 32); // 842157: cmp esi, ebp
        if (R.zf) { pc = 0x842167; continue; } // 842159: je 0x842167
        pc = 0x84215b; continue;
      case 0x84215b:
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 84215b: mov eax, dword ptr [esi + 0xc]
        R.ecx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 84215e: mov ecx, dword ptr [ebx]
        R.esi = (R.add((R.esi >>> 0), 0x8, 32)) | 0; // 842160: add esi, 8
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 842163: cmp eax, ecx
        if (R.zf) { pc = 0x84214d; continue; } // 842165: je 0x84214d
        pc = 0x842167; continue;
      case 0x842167:
        R.edi = (R.pop()) | 0; // 842167: pop edi
        R.esi = (R.pop()) | 0; // 842168: pop esi
        R.ebp = (R.pop()) | 0; // 842169: pop ebp
        R.ebx = (R.pop()) | 0; // 84216a: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 84216b: add esp, 8
        return R.ret(2); // 84216e: ret 8
      default: throw new Error(`f_8420e0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
