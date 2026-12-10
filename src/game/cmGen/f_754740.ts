// 0x754740 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 417c10=2tc, 54a110=0t, 5a8f60=0, 5cc7d0=0, 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t, 944e46=1, 945333=4, 945667=2t, 946464=5
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_754740(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x754740;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x754740:
        R.esp = (R.sub((R.esp >>> 0), 0x224, 32)) | 0; // 754740: sub esp, 0x224
        R.push((R.ebp >>> 0)); // 754746: push ebp
        R.push((R.esi >>> 0)); // 754747: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 754748: mov esi, ecx
        R.push((R.edi >>> 0)); // 75474a: push edi
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 75474b: lea ecx, [esp + 0x14]
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 75474f: call 0x54a110
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 754754: mov eax, dword ptr [esi + 0xc]
        R.edi = (R.m.u32(((R.esp + 0x238) | 0) >>> 0)) | 0; // 754757: mov edi, dword ptr [esp + 0x238]
        R.ebp = (R.m.u32(((R.esp + 0x234) | 0) >>> 0)) | 0; // 75475e: mov ebp, dword ptr [esp + 0x234]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 754765: test eax, eax
        if (R.zf) { pc = 0x7547a5; continue; } // 754767: je 0x7547a5
        pc = 0x754769; continue;
      case 0x754769:
        R.ecx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 754769: mov ecx, dword ptr [ebp]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 75476c: test edi, edi
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.ecx >>> 0)); // 75476e: mov dword ptr [esp + 0xc], ecx
        if (R.zf) { pc = 0x75477c; continue; } // 754772: je 0x75477c
        pc = 0x754774; continue;
      case 0x754774:
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 754774: mov edx, dword ptr [edi]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edx >>> 0)); // 754776: mov dword ptr [esp + 0x10], edx
        pc = 0x754784; continue; // 75477a: jmp 0x754784
      case 0x75477c:
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, 0xffffffff); // 75477c: mov dword ptr [esp + 0x10], 0xffffffff
        pc = 0x754784; continue;
      case 0x754784:
        R.ecx = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 754784: mov ecx, dword ptr [esi + 0x14]
        R.push(0x757ea0); // 754787: push 0x757ea0
        R.push(0x19); // 75478c: push 0x19
        R.push((R.ecx >>> 0)); // 75478e: push ecx
        R.edx = (((R.esp + 0x18) | 0)) | 0; // 75478f: lea edx, [esp + 0x18]
        R.push((R.eax >>> 0)); // 754793: push eax
        R.push((R.edx >>> 0)); // 754794: push edx
        R.call(0x946464, { n: 5, thisEcx: false, calleeClean: false }); // 754795: call 0x946464
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 75479a: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 75479d: test eax, eax
        if (!R.zf) { pc = 0x754996; continue; } // 75479f: jne 0x754996
        pc = 0x7547a5; continue;
      case 0x7547a5:
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 7547a5: mov eax, dword ptr [esi + 0xc]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7547a8: test eax, eax
        if (!R.zf) { pc = 0x75483f; continue; } // 7547aa: jne 0x75483f
        pc = 0x7547b0; continue;
      case 0x7547b0:
        R.push(0x1f4); // 7547b0: push 0x1f4
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 7547b5: call 0x944e46
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7547ba: add esp, 4
        R.m.w32(((R.esi + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 7547bd: mov dword ptr [esi + 0xc], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7547c0: test eax, eax
        if (!R.zf) { pc = 0x754838; continue; } // 7547c2: jne 0x754838
        pc = 0x7547c4; continue;
      case 0x7547c4:
        R.eax = (((R.esp + 0x30) | 0)) | 0; // 7547c4: lea eax, [esp + 0x30]
        R.ecx = (((R.esp + 0x130) | 0)) | 0; // 7547c8: lea ecx, [esp + 0x130]
        R.push((R.eax >>> 0)); // 7547cf: push eax
        R.push((R.ecx >>> 0)); // 7547d0: push ecx
        R.push(0x0); // 7547d1: push 0
        R.push(0x0); // 7547d3: push 0
        R.push(0xa17bec); // 7547d5: push 0xa17bec
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 7547da: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7547df: add esp, 0x14
        R.edx = (((R.esp + 0x30) | 0)) | 0; // 7547e2: lea edx, [esp + 0x30]
        R.eax = (((R.esp + 0x130) | 0)) | 0; // 7547e6: lea eax, [esp + 0x130]
        R.push(0x665d); // 7547ed: push 0x665d
        R.push((R.edx >>> 0)); // 7547f2: push edx
        R.push((R.eax >>> 0)); // 7547f3: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 7547f4: call 0x90d130
        R.push((R.eax >>> 0)); // 7547f9: push eax
        R.push(0x9870e8); // 7547fa: push 0x9870e8
        R.push(0xae24d0); // 7547ff: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 754804: call 0x944c9f
        R.push(0x0); // 754809: push 0
        R.push(0xae24d0); // 75480b: push 0xae24d0
        R.push(0x9870e0); // 754810: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 754815: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 75481a: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 75481d: mov dword ptr [0xb67a34], 0
        R.call(0x5cc7d0, { n: 0, thisEcx: false, calleeClean: false }); // 754827: call 0x5cc7d0
        R.call(0x5a8f60, { n: 0, thisEcx: false, calleeClean: false }); // 75482c: call 0x5a8f60
        R.push(0xffffffff); // 754831: push -1
        throw new Error('C++-undtagelse (0x945934)'); // 754833: call 0x945934
        pc = 0x754838; continue;
      case 0x754838:
        R.m.w32(((R.esi + 0x10) | 0) >>> 0, 0x14); // 754838: mov dword ptr [esi + 0x10], 0x14
        pc = 0x75483f; continue;
      case 0x75483f:
        R.eax = (R.m.u32(((R.esi + 0x10) | 0) >>> 0)) | 0; // 75483f: mov eax, dword ptr [esi + 0x10]
        R.ecx = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 754842: mov ecx, dword ptr [esi + 0x14]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 754845: cmp eax, ecx
        if (!R.zf) { pc = 0x7548e0; continue; } // 754847: jne 0x7548e0
        pc = 0x75484d; continue;
      case 0x75484d:
        R.edx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 75484d: mov edx, dword ptr [esi + 0xc]
        R.eax = (((R.eax + R.eax * 4 + 0x64) | 0)) | 0; // 754850: lea eax, [eax + eax*4 + 0x64]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 754854: lea ecx, [eax + eax*4]
        R.push((R.ecx >>> 0)); // 754857: push ecx
        R.push((R.edx >>> 0)); // 754858: push edx
        R.call(0x945667, { n: 2, thisEcx: true, calleeClean: false }); // 754859: call 0x945667
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 75485e: add esp, 8
        R.m.w32(((R.esi + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 754861: mov dword ptr [esi + 0xc], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 754864: test eax, eax
        if (!R.zf) { pc = 0x7548dc; continue; } // 754866: jne 0x7548dc
        pc = 0x754868; continue;
      case 0x754868:
        R.eax = (((R.esp + 0x130) | 0)) | 0; // 754868: lea eax, [esp + 0x130]
        R.ecx = (((R.esp + 0x30) | 0)) | 0; // 75486f: lea ecx, [esp + 0x30]
        R.push((R.eax >>> 0)); // 754873: push eax
        R.push((R.ecx >>> 0)); // 754874: push ecx
        R.push(0x0); // 754875: push 0
        R.push(0x0); // 754877: push 0
        R.push(0xa17bec); // 754879: push 0xa17bec
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 75487e: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 754883: add esp, 0x14
        R.edx = (((R.esp + 0x130) | 0)) | 0; // 754886: lea edx, [esp + 0x130]
        R.eax = (((R.esp + 0x30) | 0)) | 0; // 75488d: lea eax, [esp + 0x30]
        R.push(0x6668); // 754891: push 0x6668
        R.push((R.edx >>> 0)); // 754896: push edx
        R.push((R.eax >>> 0)); // 754897: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 754898: call 0x90d130
        R.push((R.eax >>> 0)); // 75489d: push eax
        R.push(0x9870e8); // 75489e: push 0x9870e8
        R.push(0xae24d0); // 7548a3: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 7548a8: call 0x944c9f
        R.push(0x0); // 7548ad: push 0
        R.push(0xae24d0); // 7548af: push 0xae24d0
        R.push(0x9870e0); // 7548b4: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 7548b9: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 7548be: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 7548c1: mov dword ptr [0xb67a34], 0
        R.call(0x5cc7d0, { n: 0, thisEcx: false, calleeClean: false }); // 7548cb: call 0x5cc7d0
        R.call(0x5a8f60, { n: 0, thisEcx: false, calleeClean: false }); // 7548d0: call 0x5a8f60
        R.push(0xffffffff); // 7548d5: push -1
        throw new Error('C++-undtagelse (0x945934)'); // 7548d7: call 0x945934
        pc = 0x7548dc; continue;
      case 0x7548dc:
        R.m.w32(((R.esi + 0x10) | 0) >>> 0, R.add(R.m.u32(((R.esi + 0x10) | 0) >>> 0), 0x14, 32)); // 7548dc: add dword ptr [esi + 0x10], 0x14
        pc = 0x7548e0; continue;
      case 0x7548e0:
        R.eax = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 7548e0: mov eax, dword ptr [esi + 0x14]
        R.edx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 7548e3: mov edx, dword ptr [esi + 0xc]
        R.push(0xae2c90); // 7548e6: push 0xae2c90
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 7548eb: lea eax, [eax + eax*4]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 7548ee: lea ecx, [eax + eax*4]
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 7548f1: mov eax, dword ptr [ebp]
        R.m.w32(((R.ecx + R.edx) | 0) >>> 0, (R.eax >>> 0)); // 7548f4: mov dword ptr [ecx + edx], eax
        R.eax = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 7548f7: mov eax, dword ptr [esi + 0x14]
        R.edx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 7548fa: mov edx, dword ptr [esi + 0xc]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 7548fd: lea eax, [eax + eax*4]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 754900: lea ecx, [eax + eax*4]
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 754903: mov eax, dword ptr [edi]
        R.m.w32(((R.ecx + R.edx + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 754905: mov dword ptr [ecx + edx + 4], eax
        R.eax = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 754909: mov eax, dword ptr [esi + 0x14]
        R.ecx = (((R.esp + 0x2c) | 0)) | 0; // 75490c: lea ecx, [esp + 0x2c]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 754910: lea eax, [eax + eax*4]
        R.push((R.ecx >>> 0)); // 754913: push ecx
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 754914: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 754917: mov eax, dword ptr [esi + 0xc]
        R.ecx = (((R.edx + R.eax + 0x8) | 0)) | 0; // 75491a: lea ecx, [edx + eax + 8]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 75491e: call 0x417c10
        R.eax = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 754923: mov eax, dword ptr [esi + 0x14]
        R.edx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 754926: mov edx, dword ptr [esi + 0xc]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 754929: lea eax, [eax + eax*4]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 75492c: lea ecx, [eax + eax*4]
        R.eax = (R.m.u32(((R.esp + 0x23c) | 0) >>> 0)) | 0; // 75492f: mov eax, dword ptr [esp + 0x23c]
        R.sub((R.eax >>> 0), 0x2faf080, 32); // 754936: cmp eax, 0x2faf080
        R.m.w8(((R.ecx + R.edx + 0x10) | 0) >>> 0, 0x0); // 75493b: mov byte ptr [ecx + edx + 0x10], 0
        R.ecx = ((R.eax >>> 0)) | 0; // 754940: mov ecx, eax
        if (R.cL) { pc = 0x754949; continue; } // 754942: jl 0x754949
        pc = 0x754944; continue;
      case 0x754944:
        R.ecx = (0x2faf080) | 0; // 754944: mov ecx, 0x2faf080
        pc = 0x754949; continue;
      case 0x754949:
        R.eax = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 754949: mov eax, dword ptr [esi + 0x14]
        R.edx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 75494c: mov edx, dword ptr [esi + 0xc]
        R.fpush(R.f64(((R.esp + 0x240) | 0))); // 75494f: fld qword ptr [esp + 0x240]
        R.st[0] = R.st[0] * 100.0; // 754956: fmul qword ptr [0x9688a8]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 75495c: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 75495f: lea eax, [eax + eax*4]
        R.m.w32(((R.eax + R.edx + 0x11) | 0) >>> 0, (R.ecx >>> 0)); // 754962: mov dword ptr [eax + edx + 0x11], ecx
        R.ftol(); // 754966: call 0x945640
        R.ecx = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 75496b: mov ecx, dword ptr [esi + 0x14]
        R.edx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 75496e: mov edx, dword ptr [esi + 0xc]
        R.push(0x757ea0); // 754971: push 0x757ea0
        R.push(0x19); // 754976: push 0x19
        R.ecx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 754978: lea ecx, [ecx + ecx*4]
        R.ecx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 75497b: lea ecx, [ecx + ecx*4]
        R.m.w32(((R.ecx + R.edx + 0x15) | 0) >>> 0, (R.eax >>> 0)); // 75497e: mov dword ptr [ecx + edx + 0x15], eax
        R.eax = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 754982: mov eax, dword ptr [esi + 0x14]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 754985: inc eax
        R.m.w32(((R.esi + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 754986: mov dword ptr [esi + 0x14], eax
        R.push((R.eax >>> 0)); // 754989: push eax
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 75498a: mov eax, dword ptr [esi + 0xc]
        R.push((R.eax >>> 0)); // 75498d: push eax
        R.call(0x945333, { n: 4, thisEcx: false, calleeClean: false }); // 75498e: call 0x945333
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 754993: add esp, 0x10
        pc = 0x754996; continue;
      case 0x754996:
        R.edi = (R.pop()) | 0; // 754996: pop edi
        R.esi = (R.pop()) | 0; // 754997: pop esi
        R.ebp = (R.pop()) | 0; // 754998: pop ebp
        R.esp = (R.add((R.esp >>> 0), 0x224, 32)) | 0; // 754999: add esp, 0x224
        return R.ret(5); // 75499f: ret 0x14
      default: throw new Error(`f_754740: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
