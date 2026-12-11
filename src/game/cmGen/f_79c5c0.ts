// 0x79c5c0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 539b90=0t, 53a0e0=0t, 5a8f60=0, 5cc7d0=0, 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t, 945333=4, 945667=2t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_79c5c0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x79c5c0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x79c5c0:
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 79c5c0: sub esp, 0x200
        R.push((R.ebx >>> 0)); // 79c5c6: push ebx
        R.push((R.edi >>> 0)); // 79c5c7: push edi
        R.edi = (R.m.u32(((R.esp + 0x210) | 0) >>> 0)) | 0; // 79c5c8: mov edi, dword ptr [esp + 0x210]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 79c5cf: test edi, edi
        if (R.zf) { pc = 0x79c5de; continue; } // 79c5d1: je 0x79c5de
        pc = 0x79c5d3; continue;
      case 0x79c5d3:
        R.eax = (R.m.u32(((R.edi + 0x71) | 0) >>> 0)) | 0; // 79c5d3: mov eax, dword ptr [edi + 0x71]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 79c5d6: test eax, eax
        if (R.zf) { pc = 0x79c7a4; continue; } // 79c5d8: je 0x79c7a4
        pc = 0x79c5de; continue;
      case 0x79c5de:
        R.eax = (R.m.u32(((0xae2390) | 0) >>> 0)) | 0; // 79c5de: mov eax, dword ptr [0xae2390]
        R.ebx = (R.m.u32(((R.esp + 0x20c) | 0) >>> 0)) | 0; // 79c5e3: mov ebx, dword ptr [esp + 0x20c]
        R.ecx = (((R.eax + R.ebx) | 0)) | 0; // 79c5ea: lea ecx, [eax + ebx]
        R.eax = (((R.ecx * 8) | 0)) | 0; // 79c5ed: lea eax, [ecx*8]
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 79c5f4: sub eax, ecx
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 79c5f6: lea edx, [eax + eax*2]
        R.eax = (((R.ecx + R.edx * 2) | 0)) | 0; // 79c5f9: lea eax, [ecx + edx*2]
        R.push((R.eax >>> 0)); // 79c5fc: push eax
        R.eax = (R.m.u32(((0xae23e8) | 0) >>> 0)) | 0; // 79c5fd: mov eax, dword ptr [0xae23e8]
        R.push((R.eax >>> 0)); // 79c602: push eax
        R.call(0x945667, { n: 2, thisEcx: true, calleeClean: false }); // 79c603: call 0x945667
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 79c608: add esp, 8
        R.m.w32(((0xae23e8) | 0) >>> 0, (R.eax >>> 0)); // 79c60b: mov dword ptr [0xae23e8], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 79c610: test eax, eax
        if (!R.zf) { pc = 0x79c686; continue; } // 79c612: jne 0x79c686
        pc = 0x79c614; continue;
      case 0x79c614:
        R.ecx = (((R.esp + 0x8) | 0)) | 0; // 79c614: lea ecx, [esp + 8]
        R.edx = (((R.esp + 0x108) | 0)) | 0; // 79c618: lea edx, [esp + 0x108]
        R.push((R.ecx >>> 0)); // 79c61f: push ecx
        R.push((R.edx >>> 0)); // 79c620: push edx
        R.push((R.eax >>> 0)); // 79c621: push eax
        R.push((R.eax >>> 0)); // 79c622: push eax
        R.push(0xa6a22c); // 79c623: push 0xa6a22c
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 79c628: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 79c62d: add esp, 0x14
        R.eax = (((R.esp + 0x8) | 0)) | 0; // 79c630: lea eax, [esp + 8]
        R.ecx = (((R.esp + 0x108) | 0)) | 0; // 79c634: lea ecx, [esp + 0x108]
        R.push(0x342); // 79c63b: push 0x342
        R.push((R.eax >>> 0)); // 79c640: push eax
        R.push((R.ecx >>> 0)); // 79c641: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 79c642: call 0x90d130
        R.push((R.eax >>> 0)); // 79c647: push eax
        R.push(0x9870e8); // 79c648: push 0x9870e8
        R.push(0xae24d0); // 79c64d: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 79c652: call 0x944c9f
        R.push(0x0); // 79c657: push 0
        R.push(0xae24d0); // 79c659: push 0xae24d0
        R.push(0x9870e0); // 79c65e: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 79c663: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 79c668: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 79c66b: mov dword ptr [0xb67a34], 0
        R.call(0x5cc7d0, { n: 0, thisEcx: false, calleeClean: false }); // 79c675: call 0x5cc7d0
        R.call(0x5a8f60, { n: 0, thisEcx: false, calleeClean: false }); // 79c67a: call 0x5a8f60
        R.push(0xffffffff); // 79c67f: push -1
        throw new Error('C++-undtagelse (0x945934)'); // 79c681: call 0x945934
        pc = 0x79c686; continue;
      case 0x79c686:
        R.edx = (R.m.u32(((0xae2390) | 0) >>> 0)) | 0; // 79c686: mov edx, dword ptr [0xae2390]
        R.push((R.esi >>> 0)); // 79c68c: push esi
        R.ecx = (((R.edx * 8) | 0)) | 0; // 79c68d: lea ecx, [edx*8]
        R.esi = (((R.eax + R.edx) | 0)) | 0; // 79c694: lea esi, [eax + edx]
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 79c697: sub ecx, edx
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 79c699: test ebx, ebx
        R.ecx = (((R.ecx + R.ecx * 2) | 0)) | 0; // 79c69b: lea ecx, [ecx + ecx*2]
        R.ecx = (((R.esi + R.ecx * 2) | 0)) | 0; // 79c69e: lea ecx, [esi + ecx*2]
        if (R.cLE) { pc = 0x79c78a; continue; } // 79c6a1: jle 0x79c78a
        pc = 0x79c6a7; continue;
      case 0x79c6a7:
        R.esi = (((R.ecx + 0x8) | 0)) | 0; // 79c6a7: lea esi, [ecx + 8]
        pc = 0x79c6aa; continue;
      case 0x79c6aa:
        { const r_ = (R.esi - 8) >>> 0; for (let k = 0; k < 0x2b; k++) R.m.w8((r_ + k) >>> 0, 0); R.m.w32(r_, Math.floor(((r_ - R.m.u32(0xae23e8)) >>> 0) / 0x2b) >>> 0); } R.push((R.edi >>> 0)); // 79c6aa: push edi
        R.call(0x539b90, { n: 0, thisEcx: true, calleeClean: false }); // 79c6ab: call 0x539b90
        R.push((R.edi >>> 0)); // 79c6b0: push edi
        R.m.w32(((R.esi + -0x4) | 0) >>> 0, (R.eax >>> 0)); // 79c6b1: mov dword ptr [esi - 4], eax
        R.call(0x53a0e0, { n: 0, thisEcx: true, calleeClean: false }); // 79c6b4: call 0x53a0e0
        R.push(0x50); // 79c6b9: push 0x50
        R.m.w32(((R.esi) | 0) >>> 0, (R.eax >>> 0)); // 79c6bb: mov dword ptr [esi], eax
        R.m.w32(((R.esi + 0xe) | 0) >>> 0, (R.edi >>> 0)); // 79c6bd: mov dword ptr [esi + 0xe], edi
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 79c6c0: call 0x90cfc0
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 79c6c5: inc al
        R.push(0x50); // 79c6c7: push 0x50
        R.edx = ((R.edx & 0xffff0000) | (((((((R.eax >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 79c6c9: movsx dx, al
        R.m.w16(((R.esi + 0x1a) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 79c6cd: mov word ptr [esi + 0x1a], dx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 79c6d1: call 0x90cfc0
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0x28, 8)) & 0xff) << 0)) | 0; // 79c6d6: add al, 0x28
        R.push(0x50); // 79c6d8: push 0x50
        R.eax = ((R.eax & 0xffff0000) | (((((((R.eax >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 79c6da: movsx ax, al
        R.m.w16(((R.esi + 0x16) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 79c6de: mov word ptr [esi + 0x16], ax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 79c6e2: call 0x90cfc0
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0x28, 8)) & 0xff) << 0)) | 0; // 79c6e7: add al, 0x28
        R.push(0xa); // 79c6e9: push 0xa
        R.ecx = ((R.ecx & 0xffff0000) | (((((((R.eax >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 79c6eb: movsx cx, al
        R.m.w16(((R.esi + 0x18) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 79c6ef: mov word ptr [esi + 0x18], cx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 79c6f3: call 0x90cfc0
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0x5, 8)) & 0xff) << 0)) | 0; // 79c6f8: add al, 5
        R.push(0xa); // 79c6fa: push 0xa
        R.m.w8(((R.esi + 0x1c) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 79c6fc: mov byte ptr [esi + 0x1c], al
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 79c6ff: call 0x90cfc0
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0x5, 8)) & 0xff) << 0)) | 0; // 79c704: add al, 5
        R.push(0xa); // 79c706: push 0xa
        R.m.w8(((R.esi + 0x1d) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 79c708: mov byte ptr [esi + 0x1d], al
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 79c70b: call 0x90cfc0
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0x5, 8)) & 0xff) << 0)) | 0; // 79c710: add al, 5
        R.push(0xa); // 79c712: push 0xa
        R.m.w8(((R.esi + 0x1e) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 79c714: mov byte ptr [esi + 0x1e], al
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 79c717: call 0x90cfc0
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0x7, 8)) & 0xff) << 0)) | 0; // 79c71c: add al, 7
        R.push(0xa); // 79c71e: push 0xa
        R.m.w8(((R.esi + 0x1f) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 79c720: mov byte ptr [esi + 0x1f], al
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 79c723: call 0x90cfc0
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0x7, 8)) & 0xff) << 0)) | 0; // 79c728: add al, 7
        R.push(0xa); // 79c72a: push 0xa
        R.m.w8(((R.esi + 0x20) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 79c72c: mov byte ptr [esi + 0x20], al
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 79c72f: call 0x90cfc0
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0x7, 8)) & 0xff) << 0)) | 0; // 79c734: add al, 7
        R.push(0xa); // 79c736: push 0xa
        R.m.w8(((R.esi + 0x21) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 79c738: mov byte ptr [esi + 0x21], al
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 79c73b: call 0x90cfc0
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0x7, 8)) & 0xff) << 0)) | 0; // 79c740: add al, 7
        R.push(0xa); // 79c742: push 0xa
        R.m.w8(((R.esi + 0x22) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 79c744: mov byte ptr [esi + 0x22], al
        R.m.w32(((R.esi + 0x12) | 0) >>> 0, 0x0); // 79c747: mov dword ptr [esi + 0x12], 0
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 79c74e: call 0x90cfc0
        R.eax = (R.add((R.eax >>> 0), 0x7a8, 32)) | 0; // 79c753: add eax, 0x7a8
        R.push(0x12c); // 79c758: push 0x12c
        R.m.w16(((R.esi + 0x6) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 79c75d: mov word ptr [esi + 6], ax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 79c761: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x38, 32)) | 0; // 79c766: add esp, 0x38
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 79c769: inc eax
        { const y_ = R.m.u16(((R.esi + 6) | 0) >>> 0); R.m.w32(((R.esi + 8) | 0) >>> 0, (y_ % 4 === 0 && (y_ % 100 !== 0 || y_ % 400 === 0)) ? 1 : 0); } R.m.w16(((R.esi + 0x4) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 79c76a: mov word ptr [esi + 4], ax
        R.esi = (R.add((R.esi >>> 0), 0x2b, 32)) | 0; // 79c76e: add esi, 0x2b
        R.ebx = (R.incdec((R.ebx >>> 0), -1, 32)) | 0; // 79c771: dec ebx
        if (!R.zf) { pc = 0x79c6aa; continue; } // 79c772: jne 0x79c6aa
        pc = 0x79c778; continue;
      case 0x79c778:
        R.edx = (R.m.u32(((0xae2390) | 0) >>> 0)) | 0; // 79c778: mov edx, dword ptr [0xae2390]
        R.eax = (R.m.u32(((0xae23e8) | 0) >>> 0)) | 0; // 79c77e: mov eax, dword ptr [0xae23e8]
        R.ebx = (R.m.u32(((R.esp + 0x210) | 0) >>> 0)) | 0; // 79c783: mov ebx, dword ptr [esp + 0x210]
        pc = 0x79c78a; continue;
      case 0x79c78a:
        R.edx = (R.add((R.edx >>> 0), (R.ebx >>> 0), 32)) | 0; // 79c78a: add edx, ebx
        R.push(0x79d480); // 79c78c: push 0x79d480
        R.push(0x2b); // 79c791: push 0x2b
        R.push((R.edx >>> 0)); // 79c793: push edx
        R.push((R.eax >>> 0)); // 79c794: push eax
        R.m.w32(((0xae2390) | 0) >>> 0, (R.edx >>> 0)); // 79c795: mov dword ptr [0xae2390], edx
        R.call(0x945333, { n: 4, thisEcx: false, calleeClean: false }); // 79c79b: call 0x945333
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 79c7a0: add esp, 0x10
        R.esi = (R.pop()) | 0; // 79c7a3: pop esi
        pc = 0x79c7a4; continue;
      case 0x79c7a4:
        R.edi = (R.pop()) | 0; // 79c7a4: pop edi
        R.ebx = (R.pop()) | 0; // 79c7a5: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 79c7a6: add esp, 0x200
        return R.ret(2); // 79c7ac: ret 8
      default: throw new Error(`f_79c5c0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
