// 0x9058e0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 549f70=4tc, 85a9b0=1tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_9058e0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x9058e0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x9058e0:
        R.push(0xffffffff); // 9058e0: push -1
        R.push(0x965268); // 9058e2: push 0x965268
        R.eax = (0) | 0; // 9058e7: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 9058ed: push eax
        /* fs */ // 9058ee: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x20, 32)) | 0; // 9058f5: sub esp, 0x20
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((0xae2c92) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 9058f8: mov ax, word ptr [0xae2c92]
        R.push(0x4); // 9058fe: push 4
        R.push((R.eax >>> 0)); // 905900: push eax
        R.push(0x7); // 905901: push 7
        R.push(0x4); // 905903: push 4
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 905905: lea ecx, [esp + 0x18]
        R.call(0x549f70, { n: 4, thisEcx: true, calleeClean: true }); // 905909: call 0x549f70
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((0xae2c92) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 90590e: mov cx, word ptr [0xae2c92]
        R.push(0x4); // 905915: push 4
        R.push((R.ecx >>> 0)); // 905917: push ecx
        R.push(0x8); // 905918: push 8
        R.push(0x1); // 90591a: push 1
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 90591c: lea ecx, [esp + 0x20]
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, 0x0); // 905920: mov dword ptr [esp + 0x38], 0
        R.call(0x549f70, { n: 4, thisEcx: true, calleeClean: true }); // 905928: call 0x549f70
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xae2c92) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 90592d: mov dx, word ptr [0xae2c92]
        R.push(0x1); // 905934: push 1
        R.push((R.edx >>> 0)); // 905936: push edx
        R.push(0x1); // 905937: push 1
        R.push(0x2); // 905939: push 2
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 90593b: lea ecx, [esp + 0x28]
        R.m.w8(((R.esp + 0x38) | 0) >>> 0, 0x1); // 90593f: mov byte ptr [esp + 0x38], 1
        R.call(0x549f70, { n: 4, thisEcx: true, calleeClean: true }); // 905944: call 0x549f70
        R.eax = (R.m.u32(((0xae2c90) | 0) >>> 0)) | 0; // 905949: mov eax, dword ptr [0xae2c90]
        R.ecx = (R.m.u32(((0xae2c94) | 0) >>> 0)) | 0; // 90594e: mov ecx, dword ptr [0xae2c94]
        R.m.w32(((R.esp) | 0) >>> 0, (R.eax >>> 0)); // 905954: mov dword ptr [esp], eax
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 905958: mov dx, word ptr [esp + 2]
        R.sub(((R.edx >>> 0) & 0xffff), R.m.u16(((R.esp + 0xa) | 0) >>> 0), 16); // 90595d: cmp dx, word ptr [esp + 0xa]
        R.m.w8(((R.esp + 0x28) | 0) >>> 0, 0x2); // 905962: mov byte ptr [esp + 0x28], 2
        R.m.w32(((R.esp + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 905967: mov dword ptr [esp + 4], ecx
        if (!R.zf) { pc = 0x905978; continue; } // 90596b: jne 0x905978
        pc = 0x90596d; continue;
      case 0x90596d:
        R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((R.esp + 0x8) | 0) >>> 0), 16); // 90596d: cmp ax, word ptr [esp + 8]
        if (!R.zf) { pc = 0x905978; continue; } // 905972: jne 0x905978
        pc = 0x905974; continue;
      case 0x905974:
        R.push(0x1); // 905974: push 1
        pc = 0x9059bf; continue; // 905976: jmp 0x9059bf
      case 0x905978:
        R.m.w32(((R.esp) | 0) >>> 0, (R.eax >>> 0)); // 905978: mov dword ptr [esp], eax
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 90597c: mov dx, word ptr [esp + 2]
        R.sub(((R.edx >>> 0) & 0xffff), R.m.u16(((R.esp + 0x12) | 0) >>> 0), 16); // 905981: cmp dx, word ptr [esp + 0x12]
        R.m.w32(((R.esp + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 905986: mov dword ptr [esp + 4], ecx
        if (!R.zf) { pc = 0x905997; continue; } // 90598a: jne 0x905997
        pc = 0x90598c; continue;
      case 0x90598c:
        R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((R.esp + 0x10) | 0) >>> 0), 16); // 90598c: cmp ax, word ptr [esp + 0x10]
        if (!R.zf) { pc = 0x905997; continue; } // 905991: jne 0x905997
        pc = 0x905993; continue;
      case 0x905993:
        R.push(0x2); // 905993: push 2
        pc = 0x9059bf; continue; // 905995: jmp 0x9059bf
      case 0x905997:
        R.m.w32(((R.esp) | 0) >>> 0, (R.eax >>> 0)); // 905997: mov dword ptr [esp], eax
        R.m.w32(((R.esp + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 90599b: mov dword ptr [esp + 4], ecx
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 90599f: mov cx, word ptr [esp + 2]
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.esp + 0x1a) | 0) >>> 0), 16); // 9059a4: cmp cx, word ptr [esp + 0x1a]
        if (!R.zf) { pc = 0x9059ca; continue; } // 9059a9: jne 0x9059ca
        pc = 0x9059ab; continue;
      case 0x9059ab:
        R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((R.esp + 0x18) | 0) >>> 0), 16); // 9059ab: cmp ax, word ptr [esp + 0x18]
        if (!R.zf) { pc = 0x9059ca; continue; } // 9059b0: jne 0x9059ca
        pc = 0x9059b2; continue;
      case 0x9059b2:
        R.sub(R.m.u16(((0xae2c92) | 0) >>> 0), 0x7d1, 16); // 9059b2: cmp word ptr [0xae2c92], 0x7d1
        if (R.zf) { pc = 0x9059ca; continue; } // 9059bb: je 0x9059ca
        pc = 0x9059bd; continue;
      case 0x9059bd:
        R.push(0x3); // 9059bd: push 3
        pc = 0x9059bf; continue;
      case 0x9059bf:
        R.ecx = (R.m.u32(((0xdd7ef0) | 0) >>> 0)) | 0; // 9059bf: mov ecx, dword ptr [0xdd7ef0]
        R.call(0x85a9b0, { n: 1, thisEcx: true, calleeClean: true }); // 9059c5: call 0x85a9b0
        pc = 0x9059ca; continue;
      case 0x9059ca:
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 9059ca: mov ecx, dword ptr [esp + 0x20]
        /* fs */ // 9059ce: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x2c, 32)) | 0; // 9059d5: add esp, 0x2c
        return R.ret(0); // 9059d8: ret 
      default: throw new Error(`f_9058e0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
