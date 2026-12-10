// 0x786520 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 785d40=3tc, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_786520(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x786520;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x786520:
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 786520: sub esp, 0x200
        R.push((R.ebp >>> 0)); // 786526: push ebp
        R.push((R.esi >>> 0)); // 786527: push esi
        R.push((R.edi >>> 0)); // 786528: push edi
        R.edi = (R.m.u32(((R.esp + 0x210) | 0) >>> 0)) | 0; // 786529: mov edi, dword ptr [esp + 0x210]
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 786530: xor esi, esi
        R.ebp = ((R.ecx >>> 0)) | 0; // 786532: mov ebp, ecx
        R.sub((R.edi >>> 0), (R.esi >>> 0), 32); // 786534: cmp edi, esi
        if (!R.zf) { pc = 0x7865a2; continue; } // 786536: jne 0x7865a2
        pc = 0x786538; continue;
      case 0x786538:
        R.eax = (((R.esp + 0xc) | 0)) | 0; // 786538: lea eax, [esp + 0xc]
        R.ecx = (((R.esp + 0x10c) | 0)) | 0; // 78653c: lea ecx, [esp + 0x10c]
        R.push((R.eax >>> 0)); // 786543: push eax
        R.push((R.ecx >>> 0)); // 786544: push ecx
        R.push((R.esi >>> 0)); // 786545: push esi
        R.push((R.esi >>> 0)); // 786546: push esi
        R.push(0xa693ec); // 786547: push 0xa693ec
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 78654c: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 786551: add esp, 0x14
        R.edx = (((R.esp + 0xc) | 0)) | 0; // 786554: lea edx, [esp + 0xc]
        R.eax = (((R.esp + 0x10c) | 0)) | 0; // 786558: lea eax, [esp + 0x10c]
        R.push(0x20e2); // 78655f: push 0x20e2
        R.push((R.edx >>> 0)); // 786564: push edx
        R.push((R.eax >>> 0)); // 786565: push eax
        pc = 0x786566; continue;
      case 0x786566:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 786566: call 0x90d130
        R.push((R.eax >>> 0)); // 78656b: push eax
        R.push(0x9870e8); // 78656c: push 0x9870e8
        R.push(0xae24d0); // 786571: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 786576: call 0x944c9f
        R.push((R.esi >>> 0)); // 78657b: push esi
        R.push(0xae24d0); // 78657c: push 0xae24d0
        R.push(0x9870e0); // 786581: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 786586: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 78658b: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.esi >>> 0)); // 78658e: mov dword ptr [0xb67a34], esi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 786594: xor eax, eax
        R.edi = (R.pop()) | 0; // 786596: pop edi
        R.esi = (R.pop()) | 0; // 786597: pop esi
        R.ebp = (R.pop()) | 0; // 786598: pop ebp
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 786599: add esp, 0x200
        return R.ret(2); // 78659f: ret 8
      case 0x7865a2:
        R.sub(R.m.u32(((R.esp + 0x214) | 0) >>> 0), (R.esi >>> 0), 32); // 7865a2: cmp dword ptr [esp + 0x214], esi
        if (!R.zf) { pc = 0x7865db; continue; } // 7865a9: jne 0x7865db
        pc = 0x7865ab; continue;
      case 0x7865ab:
        R.ecx = (((R.esp + 0x10c) | 0)) | 0; // 7865ab: lea ecx, [esp + 0x10c]
        R.edx = (((R.esp + 0xc) | 0)) | 0; // 7865b2: lea edx, [esp + 0xc]
        R.push((R.ecx >>> 0)); // 7865b6: push ecx
        R.push((R.edx >>> 0)); // 7865b7: push edx
        R.push((R.esi >>> 0)); // 7865b8: push esi
        R.push((R.esi >>> 0)); // 7865b9: push esi
        R.push(0xa693ec); // 7865ba: push 0xa693ec
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 7865bf: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7865c4: add esp, 0x14
        R.eax = (((R.esp + 0x10c) | 0)) | 0; // 7865c7: lea eax, [esp + 0x10c]
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 7865ce: lea ecx, [esp + 0xc]
        R.push(0x20ea); // 7865d2: push 0x20ea
        R.push((R.eax >>> 0)); // 7865d7: push eax
        R.push((R.ecx >>> 0)); // 7865d8: push ecx
        pc = 0x786566; continue; // 7865d9: jmp 0x786566
      case 0x7865db:
        R.m.w8(((R.edi + 0xde) | 0) >>> 0, 0x2); // 7865db: mov byte ptr [edi + 0xde], 2
        pc = 0x7865e2; continue;
      case 0x7865e2:
        R.edx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 7865e2: mov edx, dword ptr [0xae2364]
        R.eax = (((R.edx + R.esi + -0x10) | 0)) | 0; // 7865e8: lea eax, [edx + esi - 0x10]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 7865ec: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 7865ef: lea eax, [eax + ecx*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 7865f2: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 7865f5: mov eax, dword ptr [0xae23bc]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + R.edx * 2 + 0x5f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7865fa: mov cl, byte ptr [eax + edx*2 + 0x5f]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 7865fe: lea eax, [eax + edx*2]
        R.sub(((R.ecx >>> 0) & 0xff), 0x1, 8); // 786601: cmp cl, 1
        if (!R.zf) { pc = 0x786628; continue; } // 786604: jne 0x786628
        pc = 0x786606; continue;
      case 0x786606:
        R.ecx = (R.m.u32(((R.eax + 0x39) | 0) >>> 0)) | 0; // 786606: mov ecx, dword ptr [eax + 0x39]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 786609: test ecx, ecx
        if (R.zf) { pc = 0x786628; continue; } // 78660b: je 0x786628
        pc = 0x78660d; continue;
      case 0x78660d:
        R.edx = (R.m.u32(((R.esp + 0x214) | 0) >>> 0)) | 0; // 78660d: mov edx, dword ptr [esp + 0x214]
        R.sub(R.m.u32(((R.ecx + 0x53) | 0) >>> 0), (R.edx >>> 0), 32); // 786614: cmp dword ptr [ecx + 0x53], edx
        if (!R.zf) { pc = 0x786628; continue; } // 786617: jne 0x786628
        pc = 0x786619; continue;
      case 0x786619:
        R.push(0x0); // 786619: push 0
        R.push((R.eax >>> 0)); // 78661b: push eax
        R.push((R.edi >>> 0)); // 78661c: push edi
        R.ecx = ((R.ebp >>> 0)) | 0; // 78661d: mov ecx, ebp
        R.call(0x785d40, { n: 3, thisEcx: true, calleeClean: true }); // 78661f: call 0x785d40
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 786624: test eax, eax
        if (R.zf) { pc = 0x78662e; continue; } // 786626: je 0x78662e
        pc = 0x786628; continue;
      case 0x786628:
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 786628: inc esi
        R.sub((R.esi >>> 0), 0x10, 32); // 786629: cmp esi, 0x10
        if (R.cL) { pc = 0x7865e2; continue; } // 78662c: jl 0x7865e2
        pc = 0x78662e; continue;
      case 0x78662e:
        R.edi = (R.pop()) | 0; // 78662e: pop edi
        R.esi = (R.pop()) | 0; // 78662f: pop esi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 786630: xor eax, eax
        R.ebp = (R.pop()) | 0; // 786632: pop ebp
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 786633: add esp, 0x200
        return R.ret(2); // 786639: ret 8
      default: throw new Error(`f_786520: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
