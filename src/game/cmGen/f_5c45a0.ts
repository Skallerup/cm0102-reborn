// 0x5c45a0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 54c5b0=2tc, 54c8e0=2tc, 68d1b0=0t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5c45a0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5c45a0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x5c45a0:
        R.push(0xffffffff); // 5c45a0: push -1
        R.push(0x95a000); // 5c45a2: push 0x95a000
        R.eax = (0) | 0; // 5c45a7: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 5c45ad: push eax
        /* fs */ // 5c45ae: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x18, 32)) | 0; // 5c45b5: sub esp, 0x18
        R.push((R.esi >>> 0)); // 5c45b8: push esi
        R.esi = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 5c45b9: mov esi, dword ptr [esp + 0x30]
        R.push((R.edi >>> 0)); // 5c45bd: push edi
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 5c45be: lea eax, [esp + 0x10]
        R.push(0x1); // 5c45c2: push 1
        R.push((R.eax >>> 0)); // 5c45c4: push eax
        R.ecx = ((R.esi >>> 0)) | 0; // 5c45c5: mov ecx, esi
        R.call(0x54c8e0, { n: 2, thisEcx: true, calleeClean: true }); // 5c45c7: call 0x54c8e0
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 5c45cc: lea ecx, [esp + 0x18]
        R.push(0x1); // 5c45d0: push 1
        R.push((R.ecx >>> 0)); // 5c45d2: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 5c45d3: mov ecx, esi
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, 0x0); // 5c45d5: mov dword ptr [esp + 0x30], 0
        R.call(0x54c5b0, { n: 2, thisEcx: true, calleeClean: true }); // 5c45dd: call 0x54c5b0
        R.edi = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 5c45e2: mov edi, dword ptr [esp + 0x30]
        R.m.w8(((R.esp + 0x28) | 0) >>> 0, 0x1); // 5c45e6: mov byte ptr [esp + 0x28], 1
        R.eax = (R.m.u32(((R.edi + 0x12) | 0) >>> 0)) | 0; // 5c45eb: mov eax, dword ptr [edi + 0x12]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c45ee: test eax, eax
        if (R.zf) { pc = 0x5c4669; continue; } // 5c45f0: je 0x5c4669
        pc = 0x5c45f2; continue;
      case 0x5c45f2:
        R.edx = (R.m.u32(((R.eax + 0x2) | 0) >>> 0)) | 0; // 5c45f2: mov edx, dword ptr [eax + 2]
        R.m.w32(((R.eax + 0xa) | 0) >>> 0, (R.edx >>> 0)); // 5c45f5: mov dword ptr [eax + 0xa], edx
        R.ecx = (R.m.u32(((R.edi + 0x12) | 0) >>> 0)) | 0; // 5c45f8: mov ecx, dword ptr [edi + 0x12]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 5c45fb: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c4600: test eax, eax
        if (R.zf) { pc = 0x5c4669; continue; } // 5c4602: je 0x5c4669
        pc = 0x5c4604; continue;
      case 0x5c4604:
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 5c4604: mov ecx, dword ptr [esi + 4]
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5c4607: mov edx, dword ptr [esi]
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.ecx >>> 0)); // 5c4609: mov dword ptr [esp + 0xc], ecx
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5c460d: mov cx, word ptr [eax + 2]
        R.m.w32(((R.esp + 0x8) | 0) >>> 0, (R.edx >>> 0)); // 5c4611: mov dword ptr [esp + 8], edx
        R.sub(R.m.u16(((R.esp + 0xa) | 0) >>> 0), ((R.ecx >>> 0) & 0xffff), 16); // 5c4615: cmp word ptr [esp + 0xa], cx
        if (!R.zf) { pc = 0x5c4621; continue; } // 5c461a: jne 0x5c4621
        pc = 0x5c461c; continue;
      case 0x5c461c:
        R.sub(((R.edx >>> 0) & 0xffff), R.m.u16(((R.eax) | 0) >>> 0), 16); // 5c461c: cmp dx, word ptr [eax]
        if (R.zf) { pc = 0x5c4651; continue; } // 5c461f: je 0x5c4651
        pc = 0x5c4621; continue;
      case 0x5c4621:
        R.sub(R.m.u16(((R.esp + 0x12) | 0) >>> 0), ((R.ecx >>> 0) & 0xffff), 16); // 5c4621: cmp word ptr [esp + 0x12], cx
        if (!R.zf) { pc = 0x5c4632; continue; } // 5c4626: jne 0x5c4632
        pc = 0x5c4628; continue;
      case 0x5c4628:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x10) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5c4628: mov dx, word ptr [esp + 0x10]
        R.sub(((R.edx >>> 0) & 0xffff), R.m.u16(((R.eax) | 0) >>> 0), 16); // 5c462d: cmp dx, word ptr [eax]
        if (R.zf) { pc = 0x5c4651; continue; } // 5c4630: je 0x5c4651
        pc = 0x5c4632; continue;
      case 0x5c4632:
        R.sub(R.m.u16(((R.esp + 0x1a) | 0) >>> 0), ((R.ecx >>> 0) & 0xffff), 16); // 5c4632: cmp word ptr [esp + 0x1a], cx
        if (!R.zf) { pc = 0x5c4643; continue; } // 5c4637: jne 0x5c4643
        pc = 0x5c4639; continue;
      case 0x5c4639:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x18) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5c4639: mov cx, word ptr [esp + 0x18]
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.eax) | 0) >>> 0), 16); // 5c463e: cmp cx, word ptr [eax]
        if (R.zf) { pc = 0x5c4651; continue; } // 5c4641: je 0x5c4651
        pc = 0x5c4643; continue;
      case 0x5c4643:
        R.ecx = (R.m.u32(((R.edi + 0x12) | 0) >>> 0)) | 0; // 5c4643: mov ecx, dword ptr [edi + 0x12]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 5c4646: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c464b: test eax, eax
        if (R.zf) { pc = 0x5c4669; continue; } // 5c464d: je 0x5c4669
        pc = 0x5c464f; continue;
      case 0x5c464f:
        pc = 0x5c4604; continue; // 5c464f: jmp 0x5c4604
      case 0x5c4651:
        R.edi = (R.pop()) | 0; // 5c4651: pop edi
        R.eax = (0x1) | 0; // 5c4652: mov eax, 1
        R.esi = (R.pop()) | 0; // 5c4657: pop esi
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 5c4658: mov ecx, dword ptr [esp + 0x18]
        /* fs */ // 5c465c: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5c4663: add esp, 0x24
        return R.ret(2); // 5c4666: ret 8
      case 0x5c4669:
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 5c4669: mov ecx, dword ptr [esp + 0x20]
        R.edi = (R.pop()) | 0; // 5c466d: pop edi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5c466e: xor eax, eax
        R.esi = (R.pop()) | 0; // 5c4670: pop esi
        /* fs */ // 5c4671: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5c4678: add esp, 0x24
        return R.ret(2); // 5c467b: ret 8
      default: throw new Error(`f_5c45a0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
