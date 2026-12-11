// 0x6f5b80 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 6f09f0=5tc, 6f46b0=2tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6f5b80(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6f5b80;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6f5b80:
        R.push((R.ecx >>> 0)); // 6f5b80: push ecx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f5b81: mov dl, byte ptr [ecx + 0x27]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f5b84: mov al, byte ptr [ecx + 0x103]
        R.sub(((R.edx >>> 0) & 0xff), 0x1, 8); // 6f5b8a: cmp dl, 1
        R.m.w8(((R.esp) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6f5b8d: mov byte ptr [esp], al
        if (!R.zf) { pc = 0x6f5bdf; continue; } // 6f5b91: jne 0x6f5bdf
        pc = 0x6f5b93; continue;
      case 0x6f5b93:
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 6f5b93: cmp al, 0xb
        if (!R.cL) { pc = 0x6f5b9d; continue; } // 6f5b95: jge 0x6f5b9d
        pc = 0x6f5b97; continue;
      case 0x6f5b97:
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6f5b97: inc al
        R.m.w8(((R.esp) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6f5b99: mov byte ptr [esp], al
        pc = 0x6f5b9d; continue;
      case 0x6f5b9d:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f5b9d: mov al, byte ptr [esp + 8]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f5ba1: test al, al
        if (R.zf) { pc = 0x6f5bc4; continue; } // 6f5ba3: je 0x6f5bc4
        pc = 0x6f5ba5; continue;
      case 0x6f5ba5:
        R.eax = (R.m.u32(((R.ecx + 0x19e) | 0) >>> 0)) | 0; // 6f5ba5: mov eax, dword ptr [ecx + 0x19e]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x8eb0) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f5bab: mov dl, byte ptr [eax + 0x8eb0]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f5bb1: mov al, byte ptr [ecx + 0x102]
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6f5bb7: inc dl
        R.push((R.edx >>> 0)); // 6f5bb9: push edx
        R.push((R.eax >>> 0)); // 6f5bba: push eax
        R.call(0x6f46b0, { n: 2, thisEcx: true, calleeClean: true }); // 6f5bbb: call 0x6f46b0
        R.ecx = (R.pop()) | 0; // 6f5bc0: pop ecx
        return R.ret(1); // 6f5bc1: ret 4
      case 0x6f5bc4:
        R.edx = (R.m.u32(((R.esp) | 0) >>> 0)) | 0; // 6f5bc4: mov edx, dword ptr [esp]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f5bc8: mov al, byte ptr [ecx + 0x102]
        R.push(0x0); // 6f5bce: push 0
        R.push(0x0); // 6f5bd0: push 0
        R.push(0xffffffff); // 6f5bd2: push -1
        R.push((R.edx >>> 0)); // 6f5bd4: push edx
        R.push((R.eax >>> 0)); // 6f5bd5: push eax
        R.call(0x6f09f0, { n: 5, thisEcx: true, calleeClean: true }); // 6f5bd6: call 0x6f09f0
        R.ecx = (R.pop()) | 0; // 6f5bdb: pop ecx
        return R.ret(1); // 6f5bdc: ret 4
      case 0x6f5bdf:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f5bdf: test al, al
        if (R.cLE) { pc = 0x6f5be9; continue; } // 6f5be1: jle 0x6f5be9
        pc = 0x6f5be3; continue;
      case 0x6f5be3:
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), -1, 8)) & 0xff) << 0)) | 0; // 6f5be3: dec al
        R.m.w8(((R.esp) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6f5be5: mov byte ptr [esp], al
        pc = 0x6f5be9; continue;
      case 0x6f5be9:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f5be9: mov al, byte ptr [esp + 8]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6f5bed: test al, al
        if (R.zf) { pc = 0x6f5c10; continue; } // 6f5bef: je 0x6f5c10
        pc = 0x6f5bf1; continue;
      case 0x6f5bf1:
        R.edx = (R.m.u32(((R.ecx + 0x19e) | 0) >>> 0)) | 0; // 6f5bf1: mov edx, dword ptr [ecx + 0x19e]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edx + 0x8eaf) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f5bf7: mov al, byte ptr [edx + 0x8eaf]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f5bfd: mov dl, byte ptr [ecx + 0x102]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), -1, 8)) & 0xff) << 0)) | 0; // 6f5c03: dec al
        R.push((R.eax >>> 0)); // 6f5c05: push eax
        R.push((R.edx >>> 0)); // 6f5c06: push edx
        R.call(0x6f46b0, { n: 2, thisEcx: true, calleeClean: true }); // 6f5c07: call 0x6f46b0
        R.ecx = (R.pop()) | 0; // 6f5c0c: pop ecx
        return R.ret(1); // 6f5c0d: ret 4
      case 0x6f5c10:
        R.eax = (R.m.u32(((R.esp) | 0) >>> 0)) | 0; // 6f5c10: mov eax, dword ptr [esp]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6f5c14: mov dl, byte ptr [ecx + 0x102]
        R.push(0x0); // 6f5c1a: push 0
        R.push(0x0); // 6f5c1c: push 0
        R.push(0xffffffff); // 6f5c1e: push -1
        R.push((R.eax >>> 0)); // 6f5c20: push eax
        R.push((R.edx >>> 0)); // 6f5c21: push edx
        R.call(0x6f09f0, { n: 5, thisEcx: true, calleeClean: true }); // 6f5c22: call 0x6f09f0
        R.ecx = (R.pop()) | 0; // 6f5c27: pop ecx
        return R.ret(1); // 6f5c28: ret 4
      default: throw new Error(`f_6f5b80: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
