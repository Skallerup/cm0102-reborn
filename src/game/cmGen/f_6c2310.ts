// 0x6c2310 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 7165b0=1tc, 717410=0t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6c2310(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6c2310;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6c2310:
        R.esp = (R.sub((R.esp >>> 0), 0xc, 32)) | 0; // 6c2310: sub esp, 0xc
        R.edx = (((R.m.u8(((R.esp + 0x10) | 0) >>> 0)) << 24 >> 24)) | 0; // 6c2313: movsx edx, byte ptr [esp + 0x10]
        R.push((R.ebx >>> 0)); // 6c2318: push ebx
        R.push((R.esi >>> 0)); // 6c2319: push esi
        R.eax = (((R.edx * 8) | 0)) | 0; // 6c231a: lea eax, [edx*8]
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, 0x0); // 6c2321: mov dword ptr [esp + 0xc], 0
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6c2329: sub eax, edx
        R.m.w8(((R.esp + 0xb) | 0) >>> 0, 0xff); // 6c232b: mov byte ptr [esp + 0xb], 0xff
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 6c2330: shl eax, 5
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6c2333: sub eax, edx
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6c2335: xor bl, bl
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6c2337: lea eax, [eax + eax*4]
        R.esi = (((R.ecx + R.eax * 8 + 0x4796) | 0)) | 0; // 6c233a: lea esi, [ecx + eax*8 + 0x4796]
        pc = 0x6c2341; continue;
      case 0x6c2341:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c2341: mov al, byte ptr [esi + 0x19]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c2344: test al, al
        if (R.cL) { pc = 0x6c23cf; continue; } // 6c2346: jl 0x6c23cf
        pc = 0x6c234c; continue;
      case 0x6c234c:
        R.ecx = ((R.esi >>> 0)) | 0; // 6c234c: mov ecx, esi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6c234e: call 0x717410
        R.logic(((R.eax >>> 0) & 0xff) & 0x1, 8); // 6c2353: test al, 1
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, 0x3e4ccccd); // 6c2355: mov dword ptr [esp + 0x18], 0x3e4ccccd
        if (!R.zf) { pc = 0x6c2367; continue; } // 6c235d: jne 0x6c2367
        pc = 0x6c235f; continue;
      case 0x6c235f:
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, 0x3f800000); // 6c235f: mov dword ptr [esp + 0x18], 0x3f800000
        pc = 0x6c2367; continue;
      case 0x6c2367:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x1c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c2367: mov al, byte ptr [esp + 0x1c]
        R.push(0x0); // 6c236b: push 0
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 6c236d: cmp al, 2
        R.ecx = ((R.esi >>> 0)) | 0; // 6c236f: mov ecx, esi
        if (!R.zf) { pc = 0x6c2391; continue; } // 6c2371: jne 0x6c2391
        pc = 0x6c2373; continue;
      case 0x6c2373:
        R.call(0x7165b0, { n: 1, thisEcx: true, calleeClean: true }); // 6c2373: call 0x7165b0
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6c2378: movsx ecx, al
        R.ecx = (R.add((R.ecx >>> 0), 0x19, 32)) | 0; // 6c237b: add ecx, 0x19
        R.push((R.ecx >>> 0)); // 6c237e: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6c237f: call 0x90cfc0
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 6c2384: mov dword ptr [esp + 0x14], eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6c2388: add esp, 4
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 6c238b: fild dword ptr [esp + 0x10]
        pc = 0x6c23ad; continue; // 6c238f: jmp 0x6c23ad
      case 0x6c2391:
        R.call(0x7165b0, { n: 1, thisEcx: true, calleeClean: true }); // 6c2391: call 0x7165b0
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6c2396: movsx edx, al
        R.edx = (R.add((R.edx >>> 0), 0x5, 32)) | 0; // 6c2399: add edx, 5
        R.push((R.edx >>> 0)); // 6c239c: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6c239d: call 0x90cfc0
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 6c23a2: mov dword ptr [esp + 0x14], eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6c23a6: add esp, 4
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 6c23a9: fild dword ptr [esp + 0x10]
        pc = 0x6c23ad; continue;
      case 0x6c23ad:
        R.st[0] = R.st[0] * R.f32(((R.esp + 0x18) | 0)); // 6c23ad: fmul dword ptr [esp + 0x18]
        R.sub(R.m.u8(((R.esp + 0xb) | 0) >>> 0), 0xff, 8); // 6c23b1: cmp byte ptr [esp + 0xb], 0xff
        if (R.zf) { pc = 0x6c23c3; continue; } // 6c23b6: je 0x6c23c3
        pc = 0x6c23b8; continue;
      case 0x6c23b8:
        R.fcom(R.st[0], R.f32(((R.esp + 0xc) | 0))); // 6c23b8: fcom dword ptr [esp + 0xc]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6c23bc: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6c23be: test ah, 0x41
        if (!R.zf) { pc = 0x6c23cd; continue; } // 6c23c1: jne 0x6c23cd
        pc = 0x6c23c3; continue;
      case 0x6c23c3:
        R.m.wf32(((R.esp + 0xc) | 0) >>> 0, R.st[0]); R.fpop(); // 6c23c3: fstp dword ptr [esp + 0xc]
        R.m.w8(((R.esp + 0xb) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6c23c7: mov byte ptr [esp + 0xb], bl
        pc = 0x6c23cf; continue; // 6c23cb: jmp 0x6c23cf
      case 0x6c23cd:
        R.fpop(); // 6c23cd: fstp st(0)
        pc = 0x6c23cf; continue;
      case 0x6c23cf:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6c23cf: inc bl
        R.esi = (R.add((R.esi >>> 0), 0x1be, 32)) | 0; // 6c23d1: add esi, 0x1be
        R.sub(((R.ebx >>> 0) & 0xff), 0x14, 8); // 6c23d7: cmp bl, 0x14
        if (R.cL) { pc = 0x6c2341; continue; } // 6c23da: jl 0x6c2341
        pc = 0x6c23e0; continue;
      case 0x6c23e0:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0xb) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c23e0: mov al, byte ptr [esp + 0xb]
        R.esi = (R.pop()) | 0; // 6c23e4: pop esi
        R.ebx = (R.pop()) | 0; // 6c23e5: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 6c23e6: add esp, 0xc
        return R.ret(2); // 6c23e9: ret 8
      default: throw new Error(`f_6c2310: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
