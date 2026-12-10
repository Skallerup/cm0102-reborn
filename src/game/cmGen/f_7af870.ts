// 0x7af870 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5a8f60=0, 5cc7d0=0, 5e8290=9, 795750=2tc, 7af580=1tc, 90d130=0, 944c9f=0, 944cff=5t, 945333=4, 945667=2t, 946464=5
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7af870(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7af870;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x7af870:
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 7af870: sub esp, 0x200
        R.push((R.ebx >>> 0)); // 7af876: push ebx
        R.push((R.esi >>> 0)); // 7af877: push esi
        R.push((R.edi >>> 0)); // 7af878: push edi
        R.edi = (R.m.u32(((R.esp + 0x210) | 0) >>> 0)) | 0; // 7af879: mov edi, dword ptr [esp + 0x210]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 7af880: xor ebx, ebx
        R.esi = ((R.ecx >>> 0)) | 0; // 7af882: mov esi, ecx
        R.sub((R.edi >>> 0), (R.ebx >>> 0), 32); // 7af884: cmp edi, ebx
        if (!R.zf) { pc = 0x7af8f2; continue; } // 7af886: jne 0x7af8f2
        pc = 0x7af888; continue;
      case 0x7af888:
        R.eax = (((R.esp + 0xc) | 0)) | 0; // 7af888: lea eax, [esp + 0xc]
        R.ecx = (((R.esp + 0x10c) | 0)) | 0; // 7af88c: lea ecx, [esp + 0x10c]
        R.push((R.eax >>> 0)); // 7af893: push eax
        R.push((R.ecx >>> 0)); // 7af894: push ecx
        R.push((R.ebx >>> 0)); // 7af895: push ebx
        R.push((R.ebx >>> 0)); // 7af896: push ebx
        R.push(0xa701b0); // 7af897: push 0xa701b0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 7af89c: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7af8a1: add esp, 0x14
        R.edx = (((R.esp + 0xc) | 0)) | 0; // 7af8a4: lea edx, [esp + 0xc]
        R.eax = (((R.esp + 0x10c) | 0)) | 0; // 7af8a8: lea eax, [esp + 0x10c]
        R.push(0x394); // 7af8af: push 0x394
        R.push((R.edx >>> 0)); // 7af8b4: push edx
        R.push((R.eax >>> 0)); // 7af8b5: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 7af8b6: call 0x90d130
        R.push((R.eax >>> 0)); // 7af8bb: push eax
        R.push(0x9870e8); // 7af8bc: push 0x9870e8
        R.push(0xae24d0); // 7af8c1: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 7af8c6: call 0x944c9f
        R.push((R.ebx >>> 0)); // 7af8cb: push ebx
        R.push(0xae24d0); // 7af8cc: push 0xae24d0
        R.push(0x9870e0); // 7af8d1: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 7af8d6: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 7af8db: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 7af8de: mov dword ptr [0xb67a34], ebx
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 7af8e4: xor eax, eax
        R.edi = (R.pop()) | 0; // 7af8e6: pop edi
        R.esi = (R.pop()) | 0; // 7af8e7: pop esi
        R.ebx = (R.pop()) | 0; // 7af8e8: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 7af8e9: add esp, 0x200
        return R.ret(1); // 7af8ef: ret 4
      case 0x7af8f2:
        R.eax = (R.m.u32(((R.esi + 0x1f6) | 0) >>> 0)) | 0; // 7af8f2: mov eax, dword ptr [esi + 0x1f6]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 7af8f8: cmp eax, ebx
        if (R.zf) { pc = 0x7af925; continue; } // 7af8fa: je 0x7af925
        pc = 0x7af8fc; continue;
      case 0x7af8fc:
        R.ecx = (R.m.u32(((R.esi + 0x1ee) | 0) >>> 0)) | 0; // 7af8fc: mov ecx, dword ptr [esi + 0x1ee]
        R.push(0x7bce50); // 7af902: push 0x7bce50
        R.push(0x2d); // 7af907: push 0x2d
        R.push((R.eax >>> 0)); // 7af909: push eax
        R.push((R.ecx >>> 0)); // 7af90a: push ecx
        R.push((R.edi >>> 0)); // 7af90b: push edi
        R.call(0x946464, { n: 5, thisEcx: false, calleeClean: false }); // 7af90c: call 0x946464
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7af911: add esp, 0x14
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 7af914: cmp eax, ebx
        if (R.zf) { pc = 0x7af925; continue; } // 7af916: je 0x7af925
        pc = 0x7af918; continue;
      case 0x7af918:
        R.push((R.edi >>> 0)); // 7af918: push edi
        R.ecx = ((R.eax >>> 0)) | 0; // 7af919: mov ecx, eax
        R.call(0x7af580, { n: 1, thisEcx: true, calleeClean: true }); // 7af91b: call 0x7af580
        pc = 0x7afa4b; continue; // 7af920: jmp 0x7afa4b
      case 0x7af925:
        R.eax = (R.m.u32(((R.esi + 0x1f2) | 0) >>> 0)) | 0; // 7af925: mov eax, dword ptr [esi + 0x1f2]
        R.ecx = (R.m.u32(((R.esi + 0x1f6) | 0) >>> 0)) | 0; // 7af92b: mov ecx, dword ptr [esi + 0x1f6]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 7af931: cmp ecx, eax
        if (!R.zf) { pc = 0x7af9d1; continue; } // 7af933: jne 0x7af9d1
        pc = 0x7af939; continue;
      case 0x7af939:
        R.eax = (R.add((R.eax >>> 0), 0xfa, 32)) | 0; // 7af939: add eax, 0xfa
        R.m.w32(((R.esi + 0x1f2) | 0) >>> 0, (R.eax >>> 0)); // 7af93e: mov dword ptr [esi + 0x1f2], eax
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 7af944: lea eax, [eax + eax*4]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 7af947: lea edx, [eax + eax*8]
        R.eax = (R.m.u32(((R.esi + 0x1ee) | 0) >>> 0)) | 0; // 7af94a: mov eax, dword ptr [esi + 0x1ee]
        R.push((R.edx >>> 0)); // 7af950: push edx
        R.push((R.eax >>> 0)); // 7af951: push eax
        R.call(0x945667, { n: 2, thisEcx: true, calleeClean: false }); // 7af952: call 0x945667
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 7af957: add esp, 8
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 7af95a: cmp eax, ebx
        R.m.w32(((R.esi + 0x1ee) | 0) >>> 0, (R.eax >>> 0)); // 7af95c: mov dword ptr [esi + 0x1ee], eax
        if (!R.zf) { pc = 0x7af9d1; continue; } // 7af962: jne 0x7af9d1
        pc = 0x7af964; continue;
      case 0x7af964:
        R.ecx = (((R.esp + 0x10c) | 0)) | 0; // 7af964: lea ecx, [esp + 0x10c]
        R.edx = (((R.esp + 0xc) | 0)) | 0; // 7af96b: lea edx, [esp + 0xc]
        R.push((R.ecx >>> 0)); // 7af96f: push ecx
        R.push((R.edx >>> 0)); // 7af970: push edx
        R.push((R.ebx >>> 0)); // 7af971: push ebx
        R.push((R.ebx >>> 0)); // 7af972: push ebx
        R.push(0xa701b0); // 7af973: push 0xa701b0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 7af978: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7af97d: add esp, 0x14
        R.eax = (((R.esp + 0x10c) | 0)) | 0; // 7af980: lea eax, [esp + 0x10c]
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 7af987: lea ecx, [esp + 0xc]
        R.push(0x3b5); // 7af98b: push 0x3b5
        R.push((R.eax >>> 0)); // 7af990: push eax
        R.push((R.ecx >>> 0)); // 7af991: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 7af992: call 0x90d130
        R.push((R.eax >>> 0)); // 7af997: push eax
        R.push(0x9870e8); // 7af998: push 0x9870e8
        R.push(0xae24d0); // 7af99d: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 7af9a2: call 0x944c9f
        R.push((R.ebx >>> 0)); // 7af9a7: push ebx
        R.push(0xae24d0); // 7af9a8: push 0xae24d0
        R.push(0x9870e0); // 7af9ad: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 7af9b2: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 7af9b7: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 7af9ba: mov dword ptr [0xb67a34], ebx
        R.call(0x5cc7d0, { n: 0, thisEcx: false, calleeClean: false }); // 7af9c0: call 0x5cc7d0
        R.call(0x5a8f60, { n: 0, thisEcx: false, calleeClean: false }); // 7af9c5: call 0x5a8f60
        R.push(0xffffffff); // 7af9ca: push -1
        throw new Error('C++-undtagelse (0x945934)'); // 7af9cc: call 0x945934
        pc = 0x7af9d1; continue;
      case 0x7af9d1:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 7af9d1: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 7af9d3: mov ecx, dword ptr [0xae23bc]
        R.push((R.ebp >>> 0)); // 7af9d9: push ebp
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 7af9da: lea edx, [eax + eax*4]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 7af9dd: lea eax, [eax + edx*2]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 7af9e0: lea eax, [eax + eax*4]
        R.edx = (((R.ecx + R.eax * 2) | 0)) | 0; // 7af9e3: lea edx, [ecx + eax*2]
        R.eax = (R.m.u32(((R.edi + 0xc) | 0) >>> 0)) | 0; // 7af9e6: mov eax, dword ptr [edi + 0xc]
        R.ebp = (((R.eax + R.eax * 4) | 0)) | 0; // 7af9e9: lea ebp, [eax + eax*4]
        R.eax = (((R.eax + R.ebp * 2) | 0)) | 0; // 7af9ec: lea eax, [eax + ebp*2]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 7af9ef: lea eax, [eax + eax*4]
        R.eax = (((R.ecx + R.eax * 2) | 0)) | 0; // 7af9f2: lea eax, [ecx + eax*2]
        R.ecx = (R.m.u32(((0xb7433c) | 0) >>> 0)) | 0; // 7af9f5: mov ecx, dword ptr [0xb7433c]
        R.push((R.eax >>> 0)); // 7af9fb: push eax
        R.push((R.edx >>> 0)); // 7af9fc: push edx
        R.call(0x795750, { n: 2, thisEcx: true, calleeClean: true }); // 7af9fd: call 0x795750
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7afa02: test eax, eax
        R.ebp = (R.pop()) | 0; // 7afa04: pop ebp
        if (!R.zf) { pc = 0x7afa0b; continue; } // 7afa05: jne 0x7afa0b
        pc = 0x7afa07; continue;
      case 0x7afa07:
        R.m.w8(((R.edi + 0x2c) | 0) >>> 0, 0xff); // 7afa07: mov byte ptr [edi + 0x2c], 0xff
        pc = 0x7afa0b; continue;
      case 0x7afa0b:
        R.eax = (R.m.u32(((R.esi + 0x1f6) | 0) >>> 0)) | 0; // 7afa0b: mov eax, dword ptr [esi + 0x1f6]
        R.push((R.edi >>> 0)); // 7afa11: push edi
        R.edi = (R.m.u32(((R.esi + 0x1ee) | 0) >>> 0)) | 0; // 7afa12: mov edi, dword ptr [esi + 0x1ee]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 7afa18: lea eax, [eax + eax*4]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 7afa1b: lea ecx, [eax + eax*8]
        R.ecx = (R.add((R.ecx >>> 0), (R.edi >>> 0), 32)) | 0; // 7afa1e: add ecx, edi
        R.call(0x7af580, { n: 1, thisEcx: true, calleeClean: true }); // 7afa20: call 0x7af580
        R.edx = (R.m.u32(((R.esi + 0x1f6) | 0) >>> 0)) | 0; // 7afa25: mov edx, dword ptr [esi + 0x1f6]
        R.ecx = (R.m.u32(((R.esi + 0x1ee) | 0) >>> 0)) | 0; // 7afa2b: mov ecx, dword ptr [esi + 0x1ee]
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 7afa31: inc edx
        R.push(0x7bce50); // 7afa32: push 0x7bce50
        R.eax = ((R.edx >>> 0)) | 0; // 7afa37: mov eax, edx
        R.push(0x2d); // 7afa39: push 0x2d
        R.push((R.eax >>> 0)); // 7afa3b: push eax
        R.push((R.ecx >>> 0)); // 7afa3c: push ecx
        R.m.w32(((R.esi + 0x1f6) | 0) >>> 0, (R.edx >>> 0)); // 7afa3d: mov dword ptr [esi + 0x1f6], edx
        R.call(0x945333, { n: 4, thisEcx: false, calleeClean: false }); // 7afa43: call 0x945333
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 7afa48: add esp, 0x10
        pc = 0x7afa4b; continue;
      case 0x7afa4b:
        R.m.w32(((R.esi + 0x2a4) | 0) >>> 0, (R.ebx >>> 0)); // 7afa4b: mov dword ptr [esi + 0x2a4], ebx
        R.edi = (R.pop()) | 0; // 7afa51: pop edi
        R.esi = (R.pop()) | 0; // 7afa52: pop esi
        R.eax = (0x1) | 0; // 7afa53: mov eax, 1
        R.ebx = (R.pop()) | 0; // 7afa58: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 7afa59: add esp, 0x200
        return R.ret(1); // 7afa5f: ret 4
      default: throw new Error(`f_7af870: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
