// 0x6f44a0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6f44a0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6f44a0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6f44a0:
        R.push((R.esi >>> 0)); // 6f44a0: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 6f44a1: mov esi, ecx
        R.push((R.edi >>> 0)); // 6f44a3: push edi
        R.fpush(R.f32(((R.esi + 0x4d) | 0))); // 6f44a4: fld dword ptr [esi + 0x4d]
        R.st[0] = R.st[0] * 0.0024999999441206455; // 6f44a7: fmul dword ptr [0x96d758]
        R.ftol(); // 6f44ad: call 0x945640
        R.ecx = (((R.m.u8(((R.esi + 0x10e) | 0) >>> 0)) << 24 >> 24)) | 0; // 6f44b2: movsx ecx, byte ptr [esi + 0x10e]
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6f44b9: movsx eax, ax
        R.edx = (((R.eax + R.ecx + -0x19) | 0)) | 0; // 6f44bc: lea edx, [eax + ecx - 0x19]
        R.push((R.edx >>> 0)); // 6f44c0: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f44c1: call 0x90cfc0
        R.fpush(R.f32(((R.esi + 0x4d) | 0))); // 6f44c6: fld dword ptr [esi + 0x4d]
        R.st[0] = R.st[0] * 0.0024999999441206455; // 6f44c9: fmul dword ptr [0x96d758]
        R.edi = ((R.eax >>> 0)) | 0; // 6f44cf: mov edi, eax
        R.ftol(); // 6f44d1: call 0x945640
        R.ecx = (((R.m.u8(((R.esi + 0x10e) | 0) >>> 0)) << 24 >> 24)) | 0; // 6f44d6: movsx ecx, byte ptr [esi + 0x10e]
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6f44dd: movsx eax, ax
        R.edx = (((R.eax + R.ecx + -0x19) | 0)) | 0; // 6f44e0: lea edx, [eax + ecx - 0x19]
        R.push((R.edx >>> 0)); // 6f44e4: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f44e5: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6f44ea: add esp, 8
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 6f44ed: cmp eax, edi
        if (!R.cLE) { pc = 0x6f44f3; continue; } // 6f44ef: jg 0x6f44f3
        pc = 0x6f44f1; continue;
      case 0x6f44f1:
        R.eax = ((R.edi >>> 0)) | 0; // 6f44f1: mov eax, edi
        pc = 0x6f44f3; continue;
      case 0x6f44f3:
        R.m.w8(((R.esi + 0x104) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6f44f3: mov byte ptr [esi + 0x104], al
        R.eax = (((R.m.u8(((R.esi + 0x110) | 0) >>> 0)) << 24 >> 24)) | 0; // 6f44f9: movsx eax, byte ptr [esi + 0x110]
        R.push((R.eax >>> 0)); // 6f4500: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f4501: call 0x90cfc0
        R.ecx = (((R.m.u8(((R.esi + 0x110) | 0) >>> 0)) << 24 >> 24)) | 0; // 6f4506: movsx ecx, byte ptr [esi + 0x110]
        R.push((R.ecx >>> 0)); // 6f450d: push ecx
        R.edi = ((R.eax >>> 0)) | 0; // 6f450e: mov edi, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f4510: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6f4515: add esp, 8
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 6f4518: cmp eax, edi
        if (!R.cLE) { pc = 0x6f451e; continue; } // 6f451a: jg 0x6f451e
        pc = 0x6f451c; continue;
      case 0x6f451c:
        R.eax = ((R.edi >>> 0)) | 0; // 6f451c: mov eax, edi
        pc = 0x6f451e; continue;
      case 0x6f451e:
        R.edx = (((R.m.u8(((R.esi + 0x111) | 0) >>> 0)) << 24 >> 24)) | 0; // 6f451e: movsx edx, byte ptr [esi + 0x111]
        R.push((R.edx >>> 0)); // 6f4525: push edx
        R.m.w8(((R.esi + 0x10a) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6f4526: mov byte ptr [esi + 0x10a], al
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f452c: call 0x90cfc0
        R.m.w8(((R.esi + 0x107) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6f4531: mov byte ptr [esi + 0x107], al
        R.eax = (((R.m.u8(((R.esi + 0x112) | 0) >>> 0)) << 24 >> 24)) | 0; // 6f4537: movsx eax, byte ptr [esi + 0x112]
        R.push((R.eax >>> 0)); // 6f453e: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f453f: call 0x90cfc0
        R.ecx = (((R.m.u8(((R.esi + 0x113) | 0) >>> 0)) << 24 >> 24)) | 0; // 6f4544: movsx ecx, byte ptr [esi + 0x113]
        R.push((R.ecx >>> 0)); // 6f454b: push ecx
        R.m.w8(((R.esi + 0x108) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6f454c: mov byte ptr [esi + 0x108], al
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f4552: call 0x90cfc0
        R.edx = (((R.m.u8(((R.esi + 0x114) | 0) >>> 0)) << 24 >> 24)) | 0; // 6f4557: movsx edx, byte ptr [esi + 0x114]
        R.push((R.edx >>> 0)); // 6f455e: push edx
        R.m.w8(((R.esi + 0x109) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6f455f: mov byte ptr [esi + 0x109], al
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f4565: call 0x90cfc0
        R.edi = ((R.eax >>> 0)) | 0; // 6f456a: mov edi, eax
        R.eax = (((R.m.u8(((R.esi + 0x114) | 0) >>> 0)) << 24 >> 24)) | 0; // 6f456c: movsx eax, byte ptr [esi + 0x114]
        R.push((R.eax >>> 0)); // 6f4573: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f4574: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 6f4579: add esp, 0x14
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 6f457c: cmp eax, edi
        if (!R.cLE) { pc = 0x6f4582; continue; } // 6f457e: jg 0x6f4582
        pc = 0x6f4580; continue;
      case 0x6f4580:
        R.eax = ((R.edi >>> 0)) | 0; // 6f4580: mov eax, edi
        pc = 0x6f4582; continue;
      case 0x6f4582:
        R.ecx = (((R.m.u8(((R.esi + 0x10f) | 0) >>> 0)) << 24 >> 24)) | 0; // 6f4582: movsx ecx, byte ptr [esi + 0x10f]
        R.push((R.ecx >>> 0)); // 6f4589: push ecx
        R.m.w8(((R.esi + 0x10b) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6f458a: mov byte ptr [esi + 0x10b], al
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f4590: call 0x90cfc0
        R.edx = (((R.m.u8(((R.esi + 0x10f) | 0) >>> 0)) << 24 >> 24)) | 0; // 6f4595: movsx edx, byte ptr [esi + 0x10f]
        R.push((R.edx >>> 0)); // 6f459c: push edx
        R.edi = ((R.eax >>> 0)) | 0; // 6f459d: mov edi, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f459f: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6f45a4: add esp, 8
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 6f45a7: cmp eax, edi
        if (!R.cLE) { pc = 0x6f45ad; continue; } // 6f45a9: jg 0x6f45ad
        pc = 0x6f45ab; continue;
      case 0x6f45ab:
        R.eax = ((R.edi >>> 0)) | 0; // 6f45ab: mov eax, edi
        pc = 0x6f45ad; continue;
      case 0x6f45ad:
        R.m.w8(((R.esi + 0x106) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6f45ad: mov byte ptr [esi + 0x106], al
        R.eax = (((R.m.u8(((R.esi + 0x115) | 0) >>> 0)) << 24 >> 24)) | 0; // 6f45b3: movsx eax, byte ptr [esi + 0x115]
        R.push((R.eax >>> 0)); // 6f45ba: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f45bb: call 0x90cfc0
        R.ecx = (((R.m.u8(((R.esi + 0x116) | 0) >>> 0)) << 24 >> 24)) | 0; // 6f45c0: movsx ecx, byte ptr [esi + 0x116]
        R.push((R.ecx >>> 0)); // 6f45c7: push ecx
        R.m.w8(((R.esi + 0x105) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6f45c8: mov byte ptr [esi + 0x105], al
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f45ce: call 0x90cfc0
        R.edx = (((R.m.u8(((R.esi + 0x117) | 0) >>> 0)) << 24 >> 24)) | 0; // 6f45d3: movsx edx, byte ptr [esi + 0x117]
        R.push((R.edx >>> 0)); // 6f45da: push edx
        R.m.w8(((R.esi + 0x10d) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6f45db: mov byte ptr [esi + 0x10d], al
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6f45e1: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 6f45e6: add esp, 0xc
        R.m.w8(((R.esi + 0x10c) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6f45e9: mov byte ptr [esi + 0x10c], al
        R.edi = (R.pop()) | 0; // 6f45ef: pop edi
        R.esi = (R.pop()) | 0; // 6f45f0: pop esi
        return R.ret(0); // 6f45f1: ret 
      default: throw new Error(`f_6f44a0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
