// 0x8cf7e0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 8cf6b0=3tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_8cf7e0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x8cf7e0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x8cf7e0:
        R.esp = (R.sub((R.esp >>> 0), 0x2c, 32)) | 0; // 8cf7e0: sub esp, 0x2c
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8cf7e3: xor eax, eax
        R.push((R.esi >>> 0)); // 8cf7e5: push esi
        R.esi = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 8cf7e6: mov esi, dword ptr [esp + 0x38]
        R.edx = ((R.esi >>> 0)) | 0; // 8cf7ea: mov edx, esi
        R.push(0x1); // 8cf7ec: push 1
        R.m.w32(((R.edx) | 0) >>> 0, (R.eax >>> 0)); // 8cf7ee: mov dword ptr [edx], eax
        R.m.w16(((R.edx + 0x4) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 8cf7f0: mov word ptr [edx + 4], ax
        R.edx = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 8cf7f4: mov edx, dword ptr [esp + 0x38]
        R.eax = (((R.esp + 0x8) | 0)) | 0; // 8cf7f8: lea eax, [esp + 8]
        R.push((R.eax >>> 0)); // 8cf7fc: push eax
        R.push((R.edx >>> 0)); // 8cf7fd: push edx
        R.call(0x8cf6b0, { n: 3, thisEcx: true, calleeClean: true }); // 8cf7fe: call 0x8cf6b0
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x9) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8cf803: mov al, byte ptr [esp + 9]
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 8cf807: cmp al, 0xff
        if (R.zf) { pc = 0x8cf818; continue; } // 8cf809: je 0x8cf818
        pc = 0x8cf80b; continue;
      case 0x8cf80b:
        R.m.w8(((R.esi) | 0) >>> 0, 0x1); // 8cf80b: mov byte ptr [esi], 1
        R.m.w8(((R.esi + 0x5) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 8cf80e: mov byte ptr [esi + 5], al
        R.esi = (R.pop()) | 0; // 8cf811: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x2c, 32)) | 0; // 8cf812: add esp, 0x2c
        return R.ret(2); // 8cf815: ret 8
      case 0x8cf818:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8cf818: mov al, byte ptr [esp + 7]
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 8cf81c: cmp al, 0xff
        if (R.zf) { pc = 0x8cf82d; continue; } // 8cf81e: je 0x8cf82d
        pc = 0x8cf820; continue;
      case 0x8cf820:
        R.m.w8(((R.esi) | 0) >>> 0, 0x1); // 8cf820: mov byte ptr [esi], 1
        R.m.w8(((R.esi + 0x5) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 8cf823: mov byte ptr [esi + 5], al
        R.esi = (R.pop()) | 0; // 8cf826: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x2c, 32)) | 0; // 8cf827: add esp, 0x2c
        return R.ret(2); // 8cf82a: ret 8
      case 0x8cf82d:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x6) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8cf82d: mov al, byte ptr [esp + 6]
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 8cf831: cmp al, 0xff
        if (R.zf) { pc = 0x8cf842; continue; } // 8cf833: je 0x8cf842
        pc = 0x8cf835; continue;
      case 0x8cf835:
        R.m.w8(((R.esi) | 0) >>> 0, 0x2); // 8cf835: mov byte ptr [esi], 2
        R.m.w8(((R.esi + 0x5) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 8cf838: mov byte ptr [esi + 5], al
        R.esi = (R.pop()) | 0; // 8cf83b: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x2c, 32)) | 0; // 8cf83c: add esp, 0x2c
        return R.ret(2); // 8cf83f: ret 8
      case 0x8cf842:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8cf842: mov al, byte ptr [esp + 4]
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 8cf846: cmp al, 0xff
        if (R.zf) { pc = 0x8cf857; continue; } // 8cf848: je 0x8cf857
        pc = 0x8cf84a; continue;
      case 0x8cf84a:
        R.m.w8(((R.esi) | 0) >>> 0, 0x2); // 8cf84a: mov byte ptr [esi], 2
        R.m.w8(((R.esi + 0x5) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 8cf84d: mov byte ptr [esi + 5], al
        R.esi = (R.pop()) | 0; // 8cf850: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x2c, 32)) | 0; // 8cf851: add esp, 0x2c
        return R.ret(2); // 8cf854: ret 8
      case 0x8cf857:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x1a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8cf857: mov al, byte ptr [esp + 0x1a]
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 8cf85b: cmp al, 0xff
        if (R.zf) { pc = 0x8cf86c; continue; } // 8cf85d: je 0x8cf86c
        pc = 0x8cf85f; continue;
      case 0x8cf85f:
        R.m.w8(((R.esi + 0x1) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 8cf85f: mov byte ptr [esi + 1], al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x1b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8cf862: mov al, byte ptr [esp + 0x1b]
        R.m.w8(((R.esi) | 0) >>> 0, 0x3); // 8cf866: mov byte ptr [esi], 3
        R.m.w8(((R.esi + 0x5) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 8cf869: mov byte ptr [esi + 5], al
        pc = 0x8cf86c; continue;
      case 0x8cf86c:
        R.esi = (R.pop()) | 0; // 8cf86c: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x2c, 32)) | 0; // 8cf86d: add esp, 0x2c
        return R.ret(2); // 8cf870: ret 8
      default: throw new Error(`f_8cf7e0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
