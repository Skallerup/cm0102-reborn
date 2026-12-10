// 0x90e760 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_90e760(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x90e760;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x90e760:
        R.eax = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 90e760: mov eax, dword ptr [esp + 8]
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 90e764: sub esp, 0x200
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 90e76a: test eax, eax
        if (R.zf) { pc = 0x90e8ed; continue; } // 90e76c: je 0x90e8ed
        pc = 0x90e772; continue;
      case 0x90e772:
        R.eax = (R.m.u32(((R.esp + 0x20c) | 0) >>> 0)) | 0; // 90e772: mov eax, dword ptr [esp + 0x20c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 90e779: test eax, eax
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x204) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 90e77b: mov ax, word ptr [esp + 0x204]
        if (R.zf) { pc = 0x90e839; continue; } // 90e783: je 0x90e839
        pc = 0x90e789; continue;
      case 0x90e789:
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 90e789: test ax, ax
        if (R.cL) { pc = 0x90e7c5; continue; } // 90e78c: jl 0x90e7c5
        pc = 0x90e78e; continue;
      case 0x90e78e:
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 90e78e: movsx eax, ax
        R.ecx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 90e791: mov ecx, dword ptr [0xae2364]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 90e797: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 90e79a: lea eax, [eax + eax*4]
        R.eax = (R.shl((R.eax >>> 0), 0x1, 32)) | 0; // 90e79d: shl eax, 1
        R.edx = (((R.eax + R.ecx) | 0)) | 0; // 90e79f: lea edx, [eax + ecx]
        R.ecx = (R.m.u32(((R.esp + 0x210) | 0) >>> 0)) | 0; // 90e7a2: mov ecx, dword ptr [esp + 0x210]
        R.m.w32(((R.ecx) | 0) >>> 0, (R.edx >>> 0)); // 90e7a9: mov dword ptr [ecx], edx
        R.edx = (R.m.u32(((0xae236c) | 0) >>> 0)) | 0; // 90e7ab: mov edx, dword ptr [0xae236c]
        R.ecx = (R.m.u32(((R.esp + 0x214) | 0) >>> 0)) | 0; // 90e7b1: mov ecx, dword ptr [esp + 0x214]
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 90e7b8: add eax, edx
        R.m.w32(((R.ecx) | 0) >>> 0, (R.eax >>> 0)); // 90e7ba: mov dword ptr [ecx], eax
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 90e7bc: add esp, 0x200
        return R.ret(5); // 90e7c2: ret 0x14
      case 0x90e7c5:
        R.sub(((R.eax >>> 0) & 0xffff), 0xfffe, 16); // 90e7c5: cmp ax, 0xfffe
        if (!R.zf) { pc = 0x90e7fe; continue; } // 90e7c9: jne 0x90e7fe
        pc = 0x90e7cb; continue;
      case 0x90e7cb:
        R.edx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 90e7cb: mov edx, dword ptr [0xae2364]
        R.eax = (R.m.u32(((R.esp + 0x210) | 0) >>> 0)) | 0; // 90e7d1: mov eax, dword ptr [esp + 0x210]
        R.edx = (R.add((R.edx >>> 0), 0x320, 32)) | 0; // 90e7d8: add edx, 0x320
        R.m.w32(((R.eax) | 0) >>> 0, (R.edx >>> 0)); // 90e7de: mov dword ptr [eax], edx
        R.ecx = (R.m.u32(((0xae236c) | 0) >>> 0)) | 0; // 90e7e0: mov ecx, dword ptr [0xae236c]
        R.edx = (R.m.u32(((R.esp + 0x214) | 0) >>> 0)) | 0; // 90e7e6: mov edx, dword ptr [esp + 0x214]
        R.ecx = (R.add((R.ecx >>> 0), 0x320, 32)) | 0; // 90e7ed: add ecx, 0x320
        R.m.w32(((R.edx) | 0) >>> 0, (R.ecx >>> 0)); // 90e7f3: mov dword ptr [edx], ecx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 90e7f5: add esp, 0x200
        return R.ret(5); // 90e7fb: ret 0x14
      case 0x90e7fe:
        R.sub(((R.eax >>> 0) & 0xffff), 0xfffd, 16); // 90e7fe: cmp ax, 0xfffd
        if (!R.zf) { pc = 0x90e995; continue; } // 90e802: jne 0x90e995
        pc = 0x90e808; continue;
      case 0x90e808:
        R.eax = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 90e808: mov eax, dword ptr [0xae2364]
        R.ecx = (R.m.u32(((R.esp + 0x210) | 0) >>> 0)) | 0; // 90e80d: mov ecx, dword ptr [esp + 0x210]
        R.eax = (R.add((R.eax >>> 0), 0x352, 32)) | 0; // 90e814: add eax, 0x352
        R.m.w32(((R.ecx) | 0) >>> 0, (R.eax >>> 0)); // 90e819: mov dword ptr [ecx], eax
        R.edx = (R.m.u32(((0xae236c) | 0) >>> 0)) | 0; // 90e81b: mov edx, dword ptr [0xae236c]
        R.eax = (R.m.u32(((R.esp + 0x214) | 0) >>> 0)) | 0; // 90e821: mov eax, dword ptr [esp + 0x214]
        R.edx = (R.add((R.edx >>> 0), 0x352, 32)) | 0; // 90e828: add edx, 0x352
        R.m.w32(((R.eax) | 0) >>> 0, (R.edx >>> 0)); // 90e82e: mov dword ptr [eax], edx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 90e830: add esp, 0x200
        return R.ret(5); // 90e836: ret 0x14
      case 0x90e839:
        R.sub(((R.eax >>> 0) & 0xffff), 0xffff, 16); // 90e839: cmp ax, 0xffff
        if (R.cLE) { pc = 0x90e879; continue; } // 90e83d: jle 0x90e879
        pc = 0x90e83f; continue;
      case 0x90e83f:
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 90e83f: movsx eax, ax
        R.ecx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 90e842: mov ecx, dword ptr [0xae2364]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 90e848: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 90e84b: lea eax, [eax + eax*4]
        R.eax = (R.shl((R.eax >>> 0), 0x1, 32)) | 0; // 90e84e: shl eax, 1
        R.edx = (((R.eax + R.ecx + 0x19) | 0)) | 0; // 90e850: lea edx, [eax + ecx + 0x19]
        R.ecx = (R.m.u32(((R.esp + 0x210) | 0) >>> 0)) | 0; // 90e854: mov ecx, dword ptr [esp + 0x210]
        R.m.w32(((R.ecx) | 0) >>> 0, (R.edx >>> 0)); // 90e85b: mov dword ptr [ecx], edx
        R.edx = (R.m.u32(((0xae236c) | 0) >>> 0)) | 0; // 90e85d: mov edx, dword ptr [0xae236c]
        R.ecx = (R.m.u32(((R.esp + 0x214) | 0) >>> 0)) | 0; // 90e863: mov ecx, dword ptr [esp + 0x214]
        R.eax = (((R.eax + R.edx + 0x19) | 0)) | 0; // 90e86a: lea eax, [eax + edx + 0x19]
        R.m.w32(((R.ecx) | 0) >>> 0, (R.eax >>> 0)); // 90e86e: mov dword ptr [ecx], eax
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 90e870: add esp, 0x200
        return R.ret(5); // 90e876: ret 0x14
      case 0x90e879:
        R.sub(((R.eax >>> 0) & 0xffff), 0xfffe, 16); // 90e879: cmp ax, 0xfffe
        if (!R.zf) { pc = 0x90e8b2; continue; } // 90e87d: jne 0x90e8b2
        pc = 0x90e87f; continue;
      case 0x90e87f:
        R.edx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 90e87f: mov edx, dword ptr [0xae2364]
        R.eax = (R.m.u32(((R.esp + 0x210) | 0) >>> 0)) | 0; // 90e885: mov eax, dword ptr [esp + 0x210]
        R.edx = (R.add((R.edx >>> 0), 0x339, 32)) | 0; // 90e88c: add edx, 0x339
        R.m.w32(((R.eax) | 0) >>> 0, (R.edx >>> 0)); // 90e892: mov dword ptr [eax], edx
        R.ecx = (R.m.u32(((0xae236c) | 0) >>> 0)) | 0; // 90e894: mov ecx, dword ptr [0xae236c]
        R.edx = (R.m.u32(((R.esp + 0x214) | 0) >>> 0)) | 0; // 90e89a: mov edx, dword ptr [esp + 0x214]
        R.ecx = (R.add((R.ecx >>> 0), 0x339, 32)) | 0; // 90e8a1: add ecx, 0x339
        R.m.w32(((R.edx) | 0) >>> 0, (R.ecx >>> 0)); // 90e8a7: mov dword ptr [edx], ecx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 90e8a9: add esp, 0x200
        return R.ret(5); // 90e8af: ret 0x14
      case 0x90e8b2:
        R.sub(((R.eax >>> 0) & 0xffff), 0xfffd, 16); // 90e8b2: cmp ax, 0xfffd
        if (!R.zf) { pc = 0x90e995; continue; } // 90e8b6: jne 0x90e995
        pc = 0x90e8bc; continue;
      case 0x90e8bc:
        R.eax = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 90e8bc: mov eax, dword ptr [0xae2364]
        R.ecx = (R.m.u32(((R.esp + 0x210) | 0) >>> 0)) | 0; // 90e8c1: mov ecx, dword ptr [esp + 0x210]
        R.eax = (R.add((R.eax >>> 0), 0x36b, 32)) | 0; // 90e8c8: add eax, 0x36b
        R.m.w32(((R.ecx) | 0) >>> 0, (R.eax >>> 0)); // 90e8cd: mov dword ptr [ecx], eax
        R.edx = (R.m.u32(((0xae236c) | 0) >>> 0)) | 0; // 90e8cf: mov edx, dword ptr [0xae236c]
        R.eax = (R.m.u32(((R.esp + 0x214) | 0) >>> 0)) | 0; // 90e8d5: mov eax, dword ptr [esp + 0x214]
        R.edx = (R.add((R.edx >>> 0), 0x36b, 32)) | 0; // 90e8dc: add edx, 0x36b
        R.m.w32(((R.eax) | 0) >>> 0, (R.edx >>> 0)); // 90e8e2: mov dword ptr [eax], edx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 90e8e4: add esp, 0x200
        return R.ret(5); // 90e8ea: ret 0x14
      case 0x90e8ed:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x204) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 90e8ed: mov ax, word ptr [esp + 0x204]
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 90e8f5: test ax, ax
        if (!R.cL) { pc = 0x90e966; continue; } // 90e8f8: jge 0x90e966
        pc = 0x90e8fa; continue;
      case 0x90e8fa:
        R.ecx = (((R.esp) | 0)) | 0; // 90e8fa: lea ecx, [esp]
        R.edx = (((R.esp + 0x100) | 0)) | 0; // 90e8fe: lea edx, [esp + 0x100]
        R.push((R.ecx >>> 0)); // 90e905: push ecx
        R.push((R.edx >>> 0)); // 90e906: push edx
        R.push(0x0); // 90e907: push 0
        R.push(0x0); // 90e909: push 0
        R.push(0xad439c); // 90e90b: push 0xad439c
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 90e910: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 90e915: add esp, 0x14
        R.eax = (((R.esp) | 0)) | 0; // 90e918: lea eax, [esp]
        R.ecx = (((R.esp + 0x100) | 0)) | 0; // 90e91c: lea ecx, [esp + 0x100]
        R.push(0x5e6); // 90e923: push 0x5e6
        R.push((R.eax >>> 0)); // 90e928: push eax
        R.push((R.ecx >>> 0)); // 90e929: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 90e92a: call 0x90d130
        R.push((R.eax >>> 0)); // 90e92f: push eax
        R.push(0x9870e8); // 90e930: push 0x9870e8
        R.push(0xae24d0); // 90e935: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 90e93a: call 0x944c9f
        R.push(0x0); // 90e93f: push 0
        R.push(0xae24d0); // 90e941: push 0xae24d0
        R.push(0x9870e0); // 90e946: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 90e94b: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 90e950: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 90e953: mov dword ptr [0xb67a34], 0
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 90e95d: add esp, 0x200
        return R.ret(5); // 90e963: ret 0x14
      case 0x90e966:
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 90e966: movsx eax, ax
        R.edx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 90e969: mov edx, dword ptr [0xae2364]
        R.eax = (R.add((R.eax >>> 0), 0x24, 32)) | 0; // 90e96f: add eax, 0x24
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 90e972: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 90e975: lea eax, [eax + eax*4]
        R.ecx = (((R.eax + R.edx) | 0)) | 0; // 90e978: lea ecx, [eax + edx]
        R.edx = (R.m.u32(((R.esp + 0x210) | 0) >>> 0)) | 0; // 90e97b: mov edx, dword ptr [esp + 0x210]
        R.m.w32(((R.edx) | 0) >>> 0, (R.ecx >>> 0)); // 90e982: mov dword ptr [edx], ecx
        R.ecx = (R.m.u32(((0xae236c) | 0) >>> 0)) | 0; // 90e984: mov ecx, dword ptr [0xae236c]
        R.edx = (R.m.u32(((R.esp + 0x214) | 0) >>> 0)) | 0; // 90e98a: mov edx, dword ptr [esp + 0x214]
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 90e991: add eax, ecx
        R.m.w32(((R.edx) | 0) >>> 0, (R.eax >>> 0)); // 90e993: mov dword ptr [edx], eax
        pc = 0x90e995; continue;
      case 0x90e995:
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 90e995: add esp, 0x200
        return R.ret(5); // 90e99b: ret 0x14
      default: throw new Error(`f_90e760: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
