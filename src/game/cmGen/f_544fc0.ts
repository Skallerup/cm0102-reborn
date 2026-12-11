// 0x544fc0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 90bde0=2, 90c140=0, 90d130=0, 944c9f=0, 944cff=6t, 944e46=1, 945a09=0, 945b00=2, 945bfe=4t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_544fc0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x544fc0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x544fc0:
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 544fc0: sub esp, 0x200
        R.push((R.ebx >>> 0)); // 544fc6: push ebx
        R.push((R.esi >>> 0)); // 544fc7: push esi
        R.push((R.edi >>> 0)); // 544fc8: push edi
        R.push(0x98f928); // 544fc9: push 0x98f928
        R.push(0x9b632c); // 544fce: push 0x9b632c
        R.esi = ((R.ecx >>> 0)) | 0; // 544fd3: mov esi, ecx
        R.push(0x987da0); // 544fd5: push 0x987da0
        R.call(0x90bde0, { n: 2, thisEcx: false, calleeClean: false }); // 544fda: call 0x90bde0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 544fdf: add esp, 8
        R.push((R.eax >>> 0)); // 544fe2: push eax
        R.call(0x945b00, { n: 2, thisEcx: false, calleeClean: false }); // 544fe3: call 0x945b00
        R.edi = ((R.eax >>> 0)) | 0; // 544fe8: mov edi, eax
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 544fea: add esp, 8
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 544fed: test edi, edi
        if (!R.zf) { pc = 0x545024; continue; } // 544fef: jne 0x545024
        pc = 0x544ff1; continue;
      case 0x544ff1:
        R.eax = (((R.esp + 0xc) | 0)) | 0; // 544ff1: lea eax, [esp + 0xc]
        R.ecx = (((R.esp + 0x10c) | 0)) | 0; // 544ff5: lea ecx, [esp + 0x10c]
        R.push((R.eax >>> 0)); // 544ffc: push eax
        R.push((R.ecx >>> 0)); // 544ffd: push ecx
        R.push((R.edi >>> 0)); // 544ffe: push edi
        R.push((R.edi >>> 0)); // 544fff: push edi
        R.push(0x9b5ac8); // 545000: push 0x9b5ac8
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 545005: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 54500a: add esp, 0x14
        R.edx = (((R.esp + 0xc) | 0)) | 0; // 54500d: lea edx, [esp + 0xc]
        R.eax = (((R.esp + 0x10c) | 0)) | 0; // 545011: lea eax, [esp + 0x10c]
        R.push(0x4dd2); // 545018: push 0x4dd2
        R.push((R.edx >>> 0)); // 54501d: push edx
        R.push((R.eax >>> 0)); // 54501e: push eax
        pc = 0x5453ab; continue; // 54501f: jmp 0x5453ab
      case 0x545024:
        R.push((R.edi >>> 0)); // 545024: push edi
        R.call(0x90c140, { n: 0, thisEcx: false, calleeClean: false }); // 545025: call 0x90c140
        R.push((R.edi >>> 0)); // 54502a: push edi
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 54502b: xor ebx, ebx
        R.push(0x1); // 54502d: push 1
        R.sub((R.eax >>> 0), 0xf1fffff1, 32); // 54502f: cmp eax, 0xf1fffff1
        R.push(0x20); // 545034: push 0x20
        R.push((R.esi >>> 0)); // 545036: push esi
        R.ebx = ((R.ebx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 545037: sete bl
        R.call(0x945bfe, { n: 5, thisEcx: true, calleeClean: false }); // 54503a: call 0x945bfe
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 54503f: add esp, 0x14
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 545042: test ebx, ebx
        if (R.zf) { pc = 0x545190; continue; } // 545044: je 0x545190
        pc = 0x54504a; continue;
      case 0x54504a:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 54504a: mov eax, dword ptr [esi]
        R.ecx = ((R.eax >>> 0)) | 0; // 54504c: mov ecx, eax
        R.edx = ((R.eax >>> 0)) | 0; // 54504e: mov edx, eax
        R.edx = (R.shr((R.edx >>> 0), 0x10, 32)) | 0; // 545050: shr edx, 0x10
        R.ecx = (R.logic((R.ecx >>> 0) & 0xff0000, 32)) | 0; // 545053: and ecx, 0xff0000
        R.ecx = (R.logic((R.ecx >>> 0) | (R.edx >>> 0), 32)) | 0; // 545059: or ecx, edx
        R.edx = ((R.eax >>> 0)) | 0; // 54505b: mov edx, eax
        R.edx = (R.shl((R.edx >>> 0), 0x10, 32)) | 0; // 54505d: shl edx, 0x10
        R.eax = (R.logic((R.eax >>> 0) & 0xff00, 32)) | 0; // 545060: and eax, 0xff00
        R.edx = (R.logic((R.edx >>> 0) | (R.eax >>> 0), 32)) | 0; // 545065: or edx, eax
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 545067: mov eax, dword ptr [esi + 4]
        R.ecx = (R.shr((R.ecx >>> 0), 0x8, 32)) | 0; // 54506a: shr ecx, 8
        R.edx = (R.shl((R.edx >>> 0), 0x8, 32)) | 0; // 54506d: shl edx, 8
        R.ecx = (R.logic((R.ecx >>> 0) | (R.edx >>> 0), 32)) | 0; // 545070: or ecx, edx
        R.edx = ((R.eax >>> 0)) | 0; // 545072: mov edx, eax
        R.m.w32(((R.esi) | 0) >>> 0, (R.ecx >>> 0)); // 545074: mov dword ptr [esi], ecx
        R.ecx = ((R.eax >>> 0)) | 0; // 545076: mov ecx, eax
        R.ecx = (R.logic((R.ecx >>> 0) & 0xff0000, 32)) | 0; // 545078: and ecx, 0xff0000
        R.edx = (R.shr((R.edx >>> 0), 0x10, 32)) | 0; // 54507e: shr edx, 0x10
        R.ecx = (R.logic((R.ecx >>> 0) | (R.edx >>> 0), 32)) | 0; // 545081: or ecx, edx
        R.edx = ((R.eax >>> 0)) | 0; // 545083: mov edx, eax
        R.edx = (R.shl((R.edx >>> 0), 0x10, 32)) | 0; // 545085: shl edx, 0x10
        R.eax = (R.logic((R.eax >>> 0) & 0xff00, 32)) | 0; // 545088: and eax, 0xff00
        R.edx = (R.logic((R.edx >>> 0) | (R.eax >>> 0), 32)) | 0; // 54508d: or edx, eax
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 54508f: mov eax, dword ptr [esi + 8]
        R.ecx = (R.shr((R.ecx >>> 0), 0x8, 32)) | 0; // 545092: shr ecx, 8
        R.edx = (R.shl((R.edx >>> 0), 0x8, 32)) | 0; // 545095: shl edx, 8
        R.ecx = (R.logic((R.ecx >>> 0) | (R.edx >>> 0), 32)) | 0; // 545098: or ecx, edx
        R.edx = ((R.eax >>> 0)) | 0; // 54509a: mov edx, eax
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 54509c: mov dword ptr [esi + 4], ecx
        R.ecx = ((R.eax >>> 0)) | 0; // 54509f: mov ecx, eax
        R.ecx = (R.logic((R.ecx >>> 0) & 0xff0000, 32)) | 0; // 5450a1: and ecx, 0xff0000
        R.edx = (R.shr((R.edx >>> 0), 0x10, 32)) | 0; // 5450a7: shr edx, 0x10
        R.ecx = (R.logic((R.ecx >>> 0) | (R.edx >>> 0), 32)) | 0; // 5450aa: or ecx, edx
        R.edx = ((R.eax >>> 0)) | 0; // 5450ac: mov edx, eax
        R.edx = (R.shl((R.edx >>> 0), 0x10, 32)) | 0; // 5450ae: shl edx, 0x10
        R.eax = (R.logic((R.eax >>> 0) & 0xff00, 32)) | 0; // 5450b1: and eax, 0xff00
        R.edx = (R.logic((R.edx >>> 0) | (R.eax >>> 0), 32)) | 0; // 5450b6: or edx, eax
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 5450b8: mov eax, dword ptr [esi + 0xc]
        R.ecx = (R.shr((R.ecx >>> 0), 0x8, 32)) | 0; // 5450bb: shr ecx, 8
        R.edx = (R.shl((R.edx >>> 0), 0x8, 32)) | 0; // 5450be: shl edx, 8
        R.ecx = (R.logic((R.ecx >>> 0) | (R.edx >>> 0), 32)) | 0; // 5450c1: or ecx, edx
        R.edx = ((R.eax >>> 0)) | 0; // 5450c3: mov edx, eax
        R.m.w32(((R.esi + 0x8) | 0) >>> 0, (R.ecx >>> 0)); // 5450c5: mov dword ptr [esi + 8], ecx
        R.ecx = ((R.eax >>> 0)) | 0; // 5450c8: mov ecx, eax
        R.ecx = (R.logic((R.ecx >>> 0) & 0xff0000, 32)) | 0; // 5450ca: and ecx, 0xff0000
        R.edx = (R.shr((R.edx >>> 0), 0x10, 32)) | 0; // 5450d0: shr edx, 0x10
        R.ecx = (R.logic((R.ecx >>> 0) | (R.edx >>> 0), 32)) | 0; // 5450d3: or ecx, edx
        R.edx = ((R.eax >>> 0)) | 0; // 5450d5: mov edx, eax
        R.edx = (R.shl((R.edx >>> 0), 0x10, 32)) | 0; // 5450d7: shl edx, 0x10
        R.eax = (R.logic((R.eax >>> 0) & 0xff00, 32)) | 0; // 5450da: and eax, 0xff00
        R.edx = (R.logic((R.edx >>> 0) | (R.eax >>> 0), 32)) | 0; // 5450df: or edx, eax
        R.eax = (R.m.u32(((R.esi + 0x10) | 0) >>> 0)) | 0; // 5450e1: mov eax, dword ptr [esi + 0x10]
        R.ecx = (R.shr((R.ecx >>> 0), 0x8, 32)) | 0; // 5450e4: shr ecx, 8
        R.edx = (R.shl((R.edx >>> 0), 0x8, 32)) | 0; // 5450e7: shl edx, 8
        R.ecx = (R.logic((R.ecx >>> 0) | (R.edx >>> 0), 32)) | 0; // 5450ea: or ecx, edx
        R.edx = ((R.eax >>> 0)) | 0; // 5450ec: mov edx, eax
        R.m.w32(((R.esi + 0xc) | 0) >>> 0, (R.ecx >>> 0)); // 5450ee: mov dword ptr [esi + 0xc], ecx
        R.ecx = ((R.eax >>> 0)) | 0; // 5450f1: mov ecx, eax
        R.ecx = (R.logic((R.ecx >>> 0) & 0xff0000, 32)) | 0; // 5450f3: and ecx, 0xff0000
        R.edx = (R.shr((R.edx >>> 0), 0x10, 32)) | 0; // 5450f9: shr edx, 0x10
        R.ecx = (R.logic((R.ecx >>> 0) | (R.edx >>> 0), 32)) | 0; // 5450fc: or ecx, edx
        R.edx = ((R.eax >>> 0)) | 0; // 5450fe: mov edx, eax
        R.edx = (R.shl((R.edx >>> 0), 0x10, 32)) | 0; // 545100: shl edx, 0x10
        R.eax = (R.logic((R.eax >>> 0) & 0xff00, 32)) | 0; // 545103: and eax, 0xff00
        R.edx = (R.logic((R.edx >>> 0) | (R.eax >>> 0), 32)) | 0; // 545108: or edx, eax
        R.eax = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 54510a: mov eax, dword ptr [esi + 0x14]
        R.ecx = (R.shr((R.ecx >>> 0), 0x8, 32)) | 0; // 54510d: shr ecx, 8
        R.edx = (R.shl((R.edx >>> 0), 0x8, 32)) | 0; // 545110: shl edx, 8
        R.ecx = (R.logic((R.ecx >>> 0) | (R.edx >>> 0), 32)) | 0; // 545113: or ecx, edx
        R.edx = ((R.eax >>> 0)) | 0; // 545115: mov edx, eax
        R.m.w32(((R.esi + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 545117: mov dword ptr [esi + 0x10], ecx
        R.ecx = ((R.eax >>> 0)) | 0; // 54511a: mov ecx, eax
        R.ecx = (R.logic((R.ecx >>> 0) & 0xff0000, 32)) | 0; // 54511c: and ecx, 0xff0000
        R.edx = (R.shr((R.edx >>> 0), 0x10, 32)) | 0; // 545122: shr edx, 0x10
        R.ecx = (R.logic((R.ecx >>> 0) | (R.edx >>> 0), 32)) | 0; // 545125: or ecx, edx
        R.edx = ((R.eax >>> 0)) | 0; // 545127: mov edx, eax
        R.edx = (R.shl((R.edx >>> 0), 0x10, 32)) | 0; // 545129: shl edx, 0x10
        R.eax = (R.logic((R.eax >>> 0) & 0xff00, 32)) | 0; // 54512c: and eax, 0xff00
        R.ecx = (R.shr((R.ecx >>> 0), 0x8, 32)) | 0; // 545131: shr ecx, 8
        R.edx = (R.logic((R.edx >>> 0) | (R.eax >>> 0), 32)) | 0; // 545134: or edx, eax
        R.eax = (R.m.u32(((R.esi + 0x18) | 0) >>> 0)) | 0; // 545136: mov eax, dword ptr [esi + 0x18]
        R.edx = (R.shl((R.edx >>> 0), 0x8, 32)) | 0; // 545139: shl edx, 8
        R.ecx = (R.logic((R.ecx >>> 0) | (R.edx >>> 0), 32)) | 0; // 54513c: or ecx, edx
        R.edx = ((R.eax >>> 0)) | 0; // 54513e: mov edx, eax
        R.m.w32(((R.esi + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 545140: mov dword ptr [esi + 0x14], ecx
        R.ecx = ((R.eax >>> 0)) | 0; // 545143: mov ecx, eax
        R.ecx = (R.logic((R.ecx >>> 0) & 0xff0000, 32)) | 0; // 545145: and ecx, 0xff0000
        R.edx = (R.shr((R.edx >>> 0), 0x10, 32)) | 0; // 54514b: shr edx, 0x10
        R.ecx = (R.logic((R.ecx >>> 0) | (R.edx >>> 0), 32)) | 0; // 54514e: or ecx, edx
        R.edx = ((R.eax >>> 0)) | 0; // 545150: mov edx, eax
        R.edx = (R.shl((R.edx >>> 0), 0x10, 32)) | 0; // 545152: shl edx, 0x10
        R.eax = (R.logic((R.eax >>> 0) & 0xff00, 32)) | 0; // 545155: and eax, 0xff00
        R.edx = (R.logic((R.edx >>> 0) | (R.eax >>> 0), 32)) | 0; // 54515a: or edx, eax
        R.eax = (R.m.u32(((R.esi + 0x1c) | 0) >>> 0)) | 0; // 54515c: mov eax, dword ptr [esi + 0x1c]
        R.ecx = (R.shr((R.ecx >>> 0), 0x8, 32)) | 0; // 54515f: shr ecx, 8
        R.edx = (R.shl((R.edx >>> 0), 0x8, 32)) | 0; // 545162: shl edx, 8
        R.ecx = (R.logic((R.ecx >>> 0) | (R.edx >>> 0), 32)) | 0; // 545165: or ecx, edx
        R.edx = ((R.eax >>> 0)) | 0; // 545167: mov edx, eax
        R.m.w32(((R.esi + 0x18) | 0) >>> 0, (R.ecx >>> 0)); // 545169: mov dword ptr [esi + 0x18], ecx
        R.ecx = ((R.eax >>> 0)) | 0; // 54516c: mov ecx, eax
        R.ecx = (R.logic((R.ecx >>> 0) & 0xff0000, 32)) | 0; // 54516e: and ecx, 0xff0000
        R.edx = (R.shr((R.edx >>> 0), 0x10, 32)) | 0; // 545174: shr edx, 0x10
        R.ecx = (R.logic((R.ecx >>> 0) | (R.edx >>> 0), 32)) | 0; // 545177: or ecx, edx
        R.edx = ((R.eax >>> 0)) | 0; // 545179: mov edx, eax
        R.edx = (R.shl((R.edx >>> 0), 0x10, 32)) | 0; // 54517b: shl edx, 0x10
        R.eax = (R.logic((R.eax >>> 0) & 0xff00, 32)) | 0; // 54517e: and eax, 0xff00
        R.edx = (R.logic((R.edx >>> 0) | (R.eax >>> 0), 32)) | 0; // 545183: or edx, eax
        R.ecx = (R.shr((R.ecx >>> 0), 0x8, 32)) | 0; // 545185: shr ecx, 8
        R.edx = (R.shl((R.edx >>> 0), 0x8, 32)) | 0; // 545188: shl edx, 8
        R.ecx = (R.logic((R.ecx >>> 0) | (R.edx >>> 0), 32)) | 0; // 54518b: or ecx, edx
        R.m.w32(((R.esi + 0x1c) | 0) >>> 0, (R.ecx >>> 0)); // 54518d: mov dword ptr [esi + 0x1c], ecx
        pc = 0x545190; continue;
      case 0x545190:
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 545190: mov eax, dword ptr [esi + 4]
        R.ecx = (R.m.u32(((0xae234c) | 0) >>> 0)) | 0; // 545193: mov ecx, dword ptr [0xae234c]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 545199: cmp eax, ecx
        if (!R.zf) { pc = 0x545375; continue; } // 54519b: jne 0x545375
        pc = 0x5451a1; continue;
      case 0x5451a1:
        R.ecx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 5451a1: mov ecx, dword ptr [esi + 0xc]
        R.eax = (R.m.u32(((0xae2350) | 0) >>> 0)) | 0; // 5451a4: mov eax, dword ptr [0xae2350]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 5451a9: cmp ecx, eax
        if (!R.zf) { pc = 0x545375; continue; } // 5451ab: jne 0x545375
        pc = 0x5451b1; continue;
      case 0x5451b1:
        R.edx = (R.m.u32(((R.esi + 0x10) | 0) >>> 0)) | 0; // 5451b1: mov edx, dword ptr [esi + 0x10]
        R.eax = (R.m.u32(((0xae2354) | 0) >>> 0)) | 0; // 5451b4: mov eax, dword ptr [0xae2354]
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 5451b9: cmp edx, eax
        if (!R.zf) { pc = 0x545375; continue; } // 5451bb: jne 0x545375
        pc = 0x5451c1; continue;
      case 0x5451c1:
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 5451c1: mov eax, dword ptr [esi + 8]
        R.ebx = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 5451c4: mov ebx, dword ptr [esi + 0x14]
        R.ecx = (R.m.u32(((0xae2378) | 0) >>> 0)) | 0; // 5451c7: mov ecx, dword ptr [0xae2378]
        R.eax = (R.add((R.eax >>> 0), (R.ebx >>> 0), 32)) | 0; // 5451cd: add eax, ebx
        R.ecx = (R.add((R.ecx >>> 0), 0xffffff81, 32)) | 0; // 5451cf: add ecx, -0x7f
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 5451d2: cmp eax, ecx
        if (!R.zf) { pc = 0x545375; continue; } // 5451d4: jne 0x545375
        pc = 0x5451da; continue;
      case 0x5451da:
        R.edx = (R.m.u32(((R.esi + 0x18) | 0) >>> 0)) | 0; // 5451da: mov edx, dword ptr [esi + 0x18]
        R.eax = (R.m.u32(((0xae2358) | 0) >>> 0)) | 0; // 5451dd: mov eax, dword ptr [0xae2358]
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 5451e2: cmp edx, eax
        if (!R.zf) { pc = 0x545375; continue; } // 5451e4: jne 0x545375
        pc = 0x5451ea; continue;
      case 0x5451ea:
        R.eax = (R.m.u32(((R.esi + 0x1c) | 0) >>> 0)) | 0; // 5451ea: mov eax, dword ptr [esi + 0x1c]
        R.ecx = (R.m.u32(((0xae2388) | 0) >>> 0)) | 0; // 5451ed: mov ecx, dword ptr [0xae2388]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 5451f3: cmp eax, ecx
        if (!R.zf) { pc = 0x545375; continue; } // 5451f5: jne 0x545375
        pc = 0x5451fb; continue;
      case 0x5451fb:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5451fb: mov eax, dword ptr [esi]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 5451fd: lea ecx, [eax + eax*4]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 545200: shl ecx, 4
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 545203: sub ecx, eax
        R.push((R.ecx >>> 0)); // 545205: push ecx
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 545206: call 0x944e46
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 54520b: add esp, 4
        R.m.w32(((R.esi + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 54520e: mov dword ptr [esi + 0x20], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 545211: test eax, eax
        if (R.zf) { pc = 0x545224; continue; } // 545213: je 0x545224
        pc = 0x545215; continue;
      case 0x545215:
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 545215: mov edx, dword ptr [esi]
        R.push((R.edi >>> 0)); // 545217: push edi
        R.push((R.edx >>> 0)); // 545218: push edx
        R.push(0x4f); // 545219: push 0x4f
        R.push((R.eax >>> 0)); // 54521b: push eax
        R.call(0x945bfe, { n: 4, thisEcx: true, calleeClean: false }); // 54521c: call 0x945bfe
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 545221: add esp, 0x10
        pc = 0x545224; continue;
      case 0x545224:
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 545224: mov ecx, dword ptr [esi + 4]
        R.eax = ((R.ecx >>> 0)) | 0; // 545227: mov eax, ecx
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 545229: shl eax, 5
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 54522c: sub eax, ecx
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 54522e: lea eax, [eax + eax*2]
        R.eax = (R.shl((R.eax >>> 0), 0x1, 32)) | 0; // 545231: shl eax, 1
        R.push((R.eax >>> 0)); // 545233: push eax
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 545234: call 0x944e46
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 545239: add esp, 4
        R.m.w32(((R.esi + 0x24) | 0) >>> 0, (R.eax >>> 0)); // 54523c: mov dword ptr [esi + 0x24], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 54523f: test eax, eax
        if (R.zf) { pc = 0x545256; continue; } // 545241: je 0x545256
        pc = 0x545243; continue;
      case 0x545243:
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 545243: mov ecx, dword ptr [esi + 4]
        R.push((R.edi >>> 0)); // 545246: push edi
        R.push((R.ecx >>> 0)); // 545247: push ecx
        R.push(0xba); // 545248: push 0xba
        R.push((R.eax >>> 0)); // 54524d: push eax
        R.call(0x945bfe, { n: 4, thisEcx: true, calleeClean: false }); // 54524e: call 0x945bfe
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 545253: add esp, 0x10
        pc = 0x545256; continue;
      case 0x545256:
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 545256: mov eax, dword ptr [esi + 8]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 545259: lea edx, [eax + eax*4]
        R.ecx = (((R.eax + R.edx * 8) | 0)) | 0; // 54525c: lea ecx, [eax + edx*8]
        R.edx = (((R.eax + R.ecx * 2) | 0)) | 0; // 54525f: lea edx, [eax + ecx*2]
        R.push((R.edx >>> 0)); // 545262: push edx
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 545263: call 0x944e46
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 545268: add esp, 4
        R.m.w32(((R.esi + 0x28) | 0) >>> 0, (R.eax >>> 0)); // 54526b: mov dword ptr [esi + 0x28], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 54526e: test eax, eax
        if (R.zf) { pc = 0x545282; continue; } // 545270: je 0x545282
        pc = 0x545272; continue;
      case 0x545272:
        R.ecx = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 545272: mov ecx, dword ptr [esi + 8]
        R.push((R.edi >>> 0)); // 545275: push edi
        R.push((R.ecx >>> 0)); // 545276: push ecx
        R.push(0x53); // 545277: push 0x53
        R.push((R.eax >>> 0)); // 545279: push eax
        R.call(0x945bfe, { n: 4, thisEcx: true, calleeClean: false }); // 54527a: call 0x945bfe
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 54527f: add esp, 0x10
        pc = 0x545282; continue;
      case 0x545282:
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 545282: mov eax, dword ptr [esi + 0xc]
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 545285: lea ecx, [eax + eax*2]
        R.edx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 545288: lea edx, [ecx + ecx*8]
        R.eax = (((R.eax + R.edx * 4) | 0)) | 0; // 54528b: lea eax, [eax + edx*4]
        R.push((R.eax >>> 0)); // 54528e: push eax
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 54528f: call 0x944e46
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 545294: add esp, 4
        R.m.w32(((R.esi + 0x2c) | 0) >>> 0, (R.eax >>> 0)); // 545297: mov dword ptr [esi + 0x2c], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 54529a: test eax, eax
        if (R.zf) { pc = 0x5452ae; continue; } // 54529c: je 0x5452ae
        pc = 0x54529e; continue;
      case 0x54529e:
        R.ecx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 54529e: mov ecx, dword ptr [esi + 0xc]
        R.push((R.edi >>> 0)); // 5452a1: push edi
        R.push((R.ecx >>> 0)); // 5452a2: push ecx
        R.push(0x6d); // 5452a3: push 0x6d
        R.push((R.eax >>> 0)); // 5452a5: push eax
        R.call(0x945bfe, { n: 4, thisEcx: true, calleeClean: false }); // 5452a6: call 0x945bfe
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 5452ab: add esp, 0x10
        pc = 0x5452ae; continue;
      case 0x5452ae:
        R.eax = (R.m.u32(((R.esi + 0x18) | 0) >>> 0)) | 0; // 5452ae: mov eax, dword ptr [esi + 0x18]
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 5452b1: lea edx, [eax + eax*2]
        R.eax = (((R.eax + R.edx * 4) | 0)) | 0; // 5452b4: lea eax, [eax + edx*4]
        R.eax = (R.shl((R.eax >>> 0), 0x2, 32)) | 0; // 5452b7: shl eax, 2
        R.push((R.eax >>> 0)); // 5452ba: push eax
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 5452bb: call 0x944e46
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5452c0: add esp, 4
        R.m.w32(((R.esi + 0x34) | 0) >>> 0, (R.eax >>> 0)); // 5452c3: mov dword ptr [esi + 0x34], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5452c6: test eax, eax
        if (R.zf) { pc = 0x5452da; continue; } // 5452c8: je 0x5452da
        pc = 0x5452ca; continue;
      case 0x5452ca:
        R.ecx = (R.m.u32(((R.esi + 0x18) | 0) >>> 0)) | 0; // 5452ca: mov ecx, dword ptr [esi + 0x18]
        R.push((R.edi >>> 0)); // 5452cd: push edi
        R.push((R.ecx >>> 0)); // 5452ce: push ecx
        R.push(0x34); // 5452cf: push 0x34
        R.push((R.eax >>> 0)); // 5452d1: push eax
        R.call(0x945bfe, { n: 4, thisEcx: true, calleeClean: false }); // 5452d2: call 0x945bfe
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 5452d7: add esp, 0x10
        pc = 0x5452da; continue;
      case 0x5452da:
        R.eax = (R.m.u32(((R.esi + 0x10) | 0) >>> 0)) | 0; // 5452da: mov eax, dword ptr [esi + 0x10]
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 5452dd: lea edx, [eax + eax*2]
        R.eax = (((R.eax + R.edx * 4) | 0)) | 0; // 5452e0: lea eax, [eax + edx*4]
        R.eax = (R.shl((R.eax >>> 0), 0x2, 32)) | 0; // 5452e3: shl eax, 2
        R.push((R.eax >>> 0)); // 5452e6: push eax
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 5452e7: call 0x944e46
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5452ec: add esp, 4
        R.m.w32(((R.esi + 0x30) | 0) >>> 0, (R.eax >>> 0)); // 5452ef: mov dword ptr [esi + 0x30], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5452f2: test eax, eax
        if (R.zf) { pc = 0x545306; continue; } // 5452f4: je 0x545306
        pc = 0x5452f6; continue;
      case 0x5452f6:
        R.ecx = (R.m.u32(((R.esi + 0x10) | 0) >>> 0)) | 0; // 5452f6: mov ecx, dword ptr [esi + 0x10]
        R.push((R.edi >>> 0)); // 5452f9: push edi
        R.push((R.ecx >>> 0)); // 5452fa: push ecx
        R.push(0x34); // 5452fb: push 0x34
        R.push((R.eax >>> 0)); // 5452fd: push eax
        R.call(0x945bfe, { n: 4, thisEcx: true, calleeClean: false }); // 5452fe: call 0x945bfe
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 545303: add esp, 0x10
        pc = 0x545306; continue;
      case 0x545306:
        R.eax = (R.m.u32(((R.esi + 0x1c) | 0) >>> 0)) | 0; // 545306: mov eax, dword ptr [esi + 0x1c]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 545309: lea edx, [eax + eax*4]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 54530c: shl edx, 4
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 54530f: sub edx, eax
        R.push((R.edx >>> 0)); // 545311: push edx
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 545312: call 0x944e46
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 545317: add esp, 4
        R.m.w32(((R.esi + 0x3c) | 0) >>> 0, (R.eax >>> 0)); // 54531a: mov dword ptr [esi + 0x3c], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 54531d: test eax, eax
        if (R.zf) { pc = 0x545331; continue; } // 54531f: je 0x545331
        pc = 0x545321; continue;
      case 0x545321:
        R.ecx = (R.m.u32(((R.esi + 0x1c) | 0) >>> 0)) | 0; // 545321: mov ecx, dword ptr [esi + 0x1c]
        R.push((R.edi >>> 0)); // 545324: push edi
        R.push((R.ecx >>> 0)); // 545325: push ecx
        R.push(0x4f); // 545326: push 0x4f
        R.push((R.eax >>> 0)); // 545328: push eax
        R.call(0x945bfe, { n: 4, thisEcx: true, calleeClean: false }); // 545329: call 0x945bfe
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 54532e: add esp, 0x10
        pc = 0x545331; continue;
      case 0x545331:
        R.eax = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 545331: mov eax, dword ptr [esi + 0x14]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 545334: lea edx, [eax + eax*4]
        R.ecx = (((R.eax + R.edx * 8) | 0)) | 0; // 545337: lea ecx, [eax + edx*8]
        R.edx = (((R.eax + R.ecx * 2) | 0)) | 0; // 54533a: lea edx, [eax + ecx*2]
        R.push((R.edx >>> 0)); // 54533d: push edx
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 54533e: call 0x944e46
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 545343: add esp, 4
        R.m.w32(((R.esi + 0x38) | 0) >>> 0, (R.eax >>> 0)); // 545346: mov dword ptr [esi + 0x38], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 545349: test eax, eax
        if (R.zf) { pc = 0x54535d; continue; } // 54534b: je 0x54535d
        pc = 0x54534d; continue;
      case 0x54534d:
        R.ecx = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 54534d: mov ecx, dword ptr [esi + 0x14]
        R.push((R.edi >>> 0)); // 545350: push edi
        R.push((R.ecx >>> 0)); // 545351: push ecx
        R.push(0x53); // 545352: push 0x53
        R.push((R.eax >>> 0)); // 545354: push eax
        R.call(0x945bfe, { n: 4, thisEcx: true, calleeClean: false }); // 545355: call 0x945bfe
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 54535a: add esp, 0x10
        pc = 0x54535d; continue;
      case 0x54535d:
        R.push((R.edi >>> 0)); // 54535d: push edi
        R.call(0x945a09, { n: 1, thisEcx: false, calleeClean: false }); // 54535e: call 0x945a09
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 545363: add esp, 4
        R.eax = (0x1) | 0; // 545366: mov eax, 1
        R.edi = (R.pop()) | 0; // 54536b: pop edi
        R.esi = (R.pop()) | 0; // 54536c: pop esi
        R.ebx = (R.pop()) | 0; // 54536d: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 54536e: add esp, 0x200
        return R.ret(0); // 545374: ret 
      case 0x545375:
        R.push((R.edi >>> 0)); // 545375: push edi
        R.call(0x945a09, { n: 0, thisEcx: false, calleeClean: false }); // 545376: call 0x945a09
        R.edx = (((R.esp + 0x110) | 0)) | 0; // 54537b: lea edx, [esp + 0x110]
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 545382: lea eax, [esp + 0x10]
        R.push((R.edx >>> 0)); // 545386: push edx
        R.push((R.eax >>> 0)); // 545387: push eax
        R.push(0x0); // 545388: push 0
        R.push(0x0); // 54538a: push 0
        R.push(0x9b5ac8); // 54538c: push 0x9b5ac8
        R.call(0x944cff, { n: 6, thisEcx: true, calleeClean: false }); // 545391: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 545396: add esp, 0x18
        R.ecx = (((R.esp + 0x10c) | 0)) | 0; // 545399: lea ecx, [esp + 0x10c]
        R.edx = (((R.esp + 0xc) | 0)) | 0; // 5453a0: lea edx, [esp + 0xc]
        R.push(0x4df1); // 5453a4: push 0x4df1
        R.push((R.ecx >>> 0)); // 5453a9: push ecx
        R.push((R.edx >>> 0)); // 5453aa: push edx
        pc = 0x5453ab; continue;
      case 0x5453ab:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5453ab: call 0x90d130
        R.push((R.eax >>> 0)); // 5453b0: push eax
        R.push(0x9870e8); // 5453b1: push 0x9870e8
        R.push(0xae24d0); // 5453b6: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5453bb: call 0x944c9f
        R.push(0x0); // 5453c0: push 0
        R.push(0xae24d0); // 5453c2: push 0xae24d0
        R.push(0x9870e0); // 5453c7: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 5453cc: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5453d1: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 5453d4: mov dword ptr [0xb67a34], 0
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5453de: xor eax, eax
        R.edi = (R.pop()) | 0; // 5453e0: pop edi
        R.esi = (R.pop()) | 0; // 5453e1: pop esi
        R.ebx = (R.pop()) | 0; // 5453e2: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 5453e3: add esp, 0x200
        return R.ret(0); // 5453e9: ret 
      default: throw new Error(`f_544fc0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
