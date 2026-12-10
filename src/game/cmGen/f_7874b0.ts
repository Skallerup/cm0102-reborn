// 0x7874b0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 784100=2tc, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7874b0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7874b0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x7874b0:
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 7874b0: sub esp, 0x200
        R.push((R.ebx >>> 0)); // 7874b6: push ebx
        R.ebx = (R.m.u32(((R.esp + 0x208) | 0) >>> 0)) | 0; // 7874b7: mov ebx, dword ptr [esp + 0x208]
        R.push((R.ebp >>> 0)); // 7874be: push ebp
        R.push((R.esi >>> 0)); // 7874bf: push esi
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 7874c0: xor esi, esi
        R.push((R.edi >>> 0)); // 7874c2: push edi
        R.sub((R.ebx >>> 0), (R.esi >>> 0), 32); // 7874c3: cmp ebx, esi
        R.ebp = ((R.ecx >>> 0)) | 0; // 7874c5: mov ebp, ecx
        if (!R.zf) { pc = 0x7874f9; continue; } // 7874c7: jne 0x7874f9
        pc = 0x7874c9; continue;
      case 0x7874c9:
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 7874c9: lea eax, [esp + 0x10]
        R.ecx = (((R.esp + 0x110) | 0)) | 0; // 7874cd: lea ecx, [esp + 0x110]
        R.push((R.eax >>> 0)); // 7874d4: push eax
        R.push((R.ecx >>> 0)); // 7874d5: push ecx
        R.push((R.esi >>> 0)); // 7874d6: push esi
        R.push((R.esi >>> 0)); // 7874d7: push esi
        R.push(0xa693ec); // 7874d8: push 0xa693ec
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 7874dd: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7874e2: add esp, 0x14
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 7874e5: lea edx, [esp + 0x10]
        R.eax = (((R.esp + 0x110) | 0)) | 0; // 7874e9: lea eax, [esp + 0x110]
        R.push(0x2460); // 7874f0: push 0x2460
        R.push((R.edx >>> 0)); // 7874f5: push edx
        R.push((R.eax >>> 0)); // 7874f6: push eax
        pc = 0x787536; continue; // 7874f7: jmp 0x787536
      case 0x7874f9:
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 7874f9: mov eax, dword ptr [ebx]
        R.edx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 7874fb: mov edx, dword ptr [0xae2364]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 787501: sub eax, edx
        R.eax = (R.add((R.eax >>> 0), 0x10, 32)) | 0; // 787503: add eax, 0x10
        if (!R.sf) { pc = 0x787573; continue; } // 787506: jns 0x787573
        pc = 0x787508; continue;
      case 0x787508:
        R.ecx = (((R.esp + 0x110) | 0)) | 0; // 787508: lea ecx, [esp + 0x110]
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 78750f: lea edx, [esp + 0x10]
        R.push((R.ecx >>> 0)); // 787513: push ecx
        R.push((R.edx >>> 0)); // 787514: push edx
        R.push((R.esi >>> 0)); // 787515: push esi
        R.push((R.esi >>> 0)); // 787516: push esi
        R.push(0xa693ec); // 787517: push 0xa693ec
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 78751c: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 787521: add esp, 0x14
        R.eax = (((R.esp + 0x110) | 0)) | 0; // 787524: lea eax, [esp + 0x110]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 78752b: lea ecx, [esp + 0x10]
        R.push(0x246b); // 78752f: push 0x246b
        R.push((R.eax >>> 0)); // 787534: push eax
        R.push((R.ecx >>> 0)); // 787535: push ecx
        pc = 0x787536; continue;
      case 0x787536:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 787536: call 0x90d130
        R.push((R.eax >>> 0)); // 78753b: push eax
        R.push(0x9870e8); // 78753c: push 0x9870e8
        R.push(0xae24d0); // 787541: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 787546: call 0x944c9f
        R.push((R.esi >>> 0)); // 78754b: push esi
        R.push(0xae24d0); // 78754c: push 0xae24d0
        R.push(0x9870e0); // 787551: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 787556: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 78755b: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.esi >>> 0)); // 78755e: mov dword ptr [0xb67a34], esi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 787564: xor eax, eax
        R.edi = (R.pop()) | 0; // 787566: pop edi
        R.esi = (R.pop()) | 0; // 787567: pop esi
        R.ebp = (R.pop()) | 0; // 787568: pop ebp
        R.ebx = (R.pop()) | 0; // 787569: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 78756a: add esp, 0x200
        return R.ret(2); // 787570: ret 8
      case 0x787573:
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 787573: lea edx, [eax + eax*2]
        R.eax = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 787576: mov eax, dword ptr [ebp + 8]
        R.edi = (((R.eax + R.edx * 4) | 0)) | 0; // 787579: lea edi, [eax + edx*4]
        R.eax = (R.m.u32(((R.eax + R.edx * 4) | 0) >>> 0)) | 0; // 78757c: mov eax, dword ptr [eax + edx*4]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 78757f: cmp eax, -1
        if (R.zf) { pc = 0x7875c5; continue; } // 787582: je 0x7875c5
        pc = 0x787584; continue;
      case 0x787584:
        R.esi = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 787584: mov esi, dword ptr [edi + 4]
        R.esi = (R.incdec((R.esi >>> 0), -1, 32)) | 0; // 787587: dec esi
        pc = 0x787588; continue;
      case 0x787588:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 787588: mov eax, dword ptr [edi]
        R.sub((R.esi >>> 0), (R.eax >>> 0), 32); // 78758a: cmp esi, eax
        if (!R.cL) { pc = 0x787591; continue; } // 78758c: jge 0x787591
        pc = 0x78758e; continue;
      case 0x78758e:
        R.esi = (((R.eax + 0x63) | 0)) | 0; // 78758e: lea esi, [eax + 0x63]
        pc = 0x787591; continue;
      case 0x787591:
        R.edx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 787591: mov edx, dword ptr [ebp]
        R.ecx = (((R.esi * 8) | 0)) | 0; // 787594: lea ecx, [esi*8]
        R.ecx = (R.sub((R.ecx >>> 0), (R.esi >>> 0), 32)) | 0; // 78759b: sub ecx, esi
        R.ecx = (R.shl((R.ecx >>> 0), 0x5, 32)) | 0; // 78759d: shl ecx, 5
        R.ecx = (R.sub((R.ecx >>> 0), (R.esi >>> 0), 32)) | 0; // 7875a0: sub ecx, esi
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 7875a2: add ecx, edx
        R.eax = (R.m.u32(((R.ecx + 0xd6) | 0) >>> 0)) | 0; // 7875a4: mov eax, dword ptr [ecx + 0xd6]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7875aa: test eax, eax
        if (R.zf) { pc = 0x7875c5; continue; } // 7875ac: je 0x7875c5
        pc = 0x7875ae; continue;
      case 0x7875ae:
        R.eax = (R.m.u32(((R.esp + 0x218) | 0) >>> 0)) | 0; // 7875ae: mov eax, dword ptr [esp + 0x218]
        R.push((R.eax >>> 0)); // 7875b5: push eax
        R.push((R.ebx >>> 0)); // 7875b6: push ebx
        R.call(0x784100, { n: 2, thisEcx: true, calleeClean: true }); // 7875b7: call 0x784100
        R.ecx = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 7875bc: mov ecx, dword ptr [edi + 4]
        R.esi = (R.incdec((R.esi >>> 0), -1, 32)) | 0; // 7875bf: dec esi
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 7875c0: dec ecx
        R.sub((R.esi >>> 0), (R.ecx >>> 0), 32); // 7875c1: cmp esi, ecx
        if (!R.zf) { pc = 0x787588; continue; } // 7875c3: jne 0x787588
        pc = 0x7875c5; continue;
      case 0x7875c5:
        R.edi = (R.pop()) | 0; // 7875c5: pop edi
        R.esi = (R.pop()) | 0; // 7875c6: pop esi
        R.ebp = (R.pop()) | 0; // 7875c7: pop ebp
        R.eax = (0x1) | 0; // 7875c8: mov eax, 1
        R.ebx = (R.pop()) | 0; // 7875cd: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 7875ce: add esp, 0x200
        return R.ret(2); // 7875d4: ret 8
      default: throw new Error(`f_7874b0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
