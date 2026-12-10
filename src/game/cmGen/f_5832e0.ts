// 0x5832e0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4b0870=1, 8e8a60=2tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5832e0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5832e0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x5832e0:
        R.push((R.ebx >>> 0)); // 5832e0: push ebx
        R.push((R.esi >>> 0)); // 5832e1: push esi
        R.esi = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 5832e2: mov esi, dword ptr [esp + 0xc]
        R.push((R.edi >>> 0)); // 5832e6: push edi
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 5832e7: test esi, esi
        R.ebx = ((R.ecx >>> 0)) | 0; // 5832e9: mov ebx, ecx
        if (R.zf) { pc = 0x5832f9; continue; } // 5832eb: je 0x5832f9
        pc = 0x5832ed; continue;
      case 0x5832ed:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5832ed: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 5832ef: mov ecx, dword ptr [0xae2364]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 5832f5: cmp eax, ecx
        if (!R.cL) { pc = 0x5832ff; continue; } // 5832f7: jge 0x5832ff
        pc = 0x5832f9; continue;
      case 0x5832f9:
        R.sub(R.m.u8(((R.esi + 0x18) | 0) >>> 0), 0x14, 8); // 5832f9: cmp byte ptr [esi + 0x18], 0x14
        if (!R.cL) { pc = 0x583312; continue; } // 5832fd: jge 0x583312
        pc = 0x5832ff; continue;
      case 0x5832ff:
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 5832ff: mov ecx, dword ptr [esp + 0x14]
        R.push((R.ecx >>> 0)); // 583303: push ecx
        R.push((R.esi >>> 0)); // 583304: push esi
        R.ecx = ((R.ebx >>> 0)) | 0; // 583305: mov ecx, ebx
        R.call(0x8e8a60, { n: 2, thisEcx: true, calleeClean: true }); // 583307: call 0x8e8a60
        R.edi = (R.pop()) | 0; // 58330c: pop edi
        R.esi = (R.pop()) | 0; // 58330d: pop esi
        R.ebx = (R.pop()) | 0; // 58330e: pop ebx
        return R.ret(2); // 58330f: ret 8
      case 0x583312:
        R.edi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 583312: mov edi, dword ptr [esp + 0x14]
        R.ecx = (R.m.u32(((0x9cf6f4) | 0) >>> 0)) | 0; // 583316: mov ecx, dword ptr [0x9cf6f4]
        R.edx = (R.m.u32(((R.edi + 0x14) | 0) >>> 0)) | 0; // 58331c: mov edx, dword ptr [edi + 0x14]
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 58331f: mov eax, dword ptr [edx]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 583321: cmp eax, ecx
        if (!R.zf) { pc = 0x583334; continue; } // 583323: jne 0x583334
        pc = 0x583325; continue;
      case 0x583325:
        R.push((R.edi >>> 0)); // 583325: push edi
        R.push((R.esi >>> 0)); // 583326: push esi
        R.ecx = ((R.ebx >>> 0)) | 0; // 583327: mov ecx, ebx
        R.call(0x8e8a60, { n: 2, thisEcx: true, calleeClean: true }); // 583329: call 0x8e8a60
        R.edi = (R.pop()) | 0; // 58332e: pop edi
        R.esi = (R.pop()) | 0; // 58332f: pop esi
        R.ebx = (R.pop()) | 0; // 583330: pop ebx
        return R.ret(2); // 583331: ret 8
      case 0x583334:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf6f8) | 0) >>> 0), 32); // 583334: cmp eax, dword ptr [0x9cf6f8]
        if (R.zf) { pc = 0x583363; continue; } // 58333a: je 0x583363
        pc = 0x58333c; continue;
      case 0x58333c:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf6f0) | 0) >>> 0), 32); // 58333c: cmp eax, dword ptr [0x9cf6f0]
        if (R.zf) { pc = 0x583363; continue; } // 583342: je 0x583363
        pc = 0x583344; continue;
      case 0x583344:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf6e8) | 0) >>> 0), 32); // 583344: cmp eax, dword ptr [0x9cf6e8]
        if (R.zf) { pc = 0x583363; continue; } // 58334a: je 0x583363
        pc = 0x58334c; continue;
      case 0x58334c:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf6ec) | 0) >>> 0), 32); // 58334c: cmp eax, dword ptr [0x9cf6ec]
        if (R.zf) { pc = 0x583363; continue; } // 583352: je 0x583363
        pc = 0x583354; continue;
      case 0x583354:
        R.push((R.edi >>> 0)); // 583354: push edi
        R.push((R.esi >>> 0)); // 583355: push esi
        R.ecx = ((R.ebx >>> 0)) | 0; // 583356: mov ecx, ebx
        R.call(0x8e8a60, { n: 2, thisEcx: true, calleeClean: true }); // 583358: call 0x8e8a60
        R.edi = (R.pop()) | 0; // 58335d: pop edi
        R.esi = (R.pop()) | 0; // 58335e: pop esi
        R.ebx = (R.pop()) | 0; // 58335f: pop ebx
        return R.ret(2); // 583360: ret 8
      case 0x583363:
        R.ecx = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 583363: mov ecx, dword ptr [0xadadfc]
        R.push((R.ebp >>> 0)); // 583369: push ebp
        R.ebp = (R.m.u32(((0xdd7ef0) | 0) >>> 0)) | 0; // 58336a: mov ebp, dword ptr [0xdd7ef0]
        R.edx = (R.m.u32(((R.ecx + R.eax * 4) | 0) >>> 0)) | 0; // 583370: mov edx, dword ptr [ecx + eax*4]
        R.ecx = (((R.m.u16(((R.edx + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 583373: movsx ecx, word ptr [edx + 0x40]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 583377: xor edx, edx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.ebp) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 583379: mov dx, word ptr [ebp]
        R.ebp = (R.pop()) | 0; // 58337d: pop ebp
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 58337e: cmp ecx, edx
        if (R.zf) { pc = 0x583391; continue; } // 583380: je 0x583391
        pc = 0x583382; continue;
      case 0x583382:
        R.push((R.edi >>> 0)); // 583382: push edi
        R.push((R.esi >>> 0)); // 583383: push esi
        R.ecx = ((R.ebx >>> 0)) | 0; // 583384: mov ecx, ebx
        R.call(0x8e8a60, { n: 2, thisEcx: true, calleeClean: true }); // 583386: call 0x8e8a60
        R.edi = (R.pop()) | 0; // 58338b: pop edi
        R.esi = (R.pop()) | 0; // 58338c: pop esi
        R.ebx = (R.pop()) | 0; // 58338d: pop ebx
        return R.ret(2); // 58338e: ret 8
      case 0x583391:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf6f8) | 0) >>> 0), 32); // 583391: cmp eax, dword ptr [0x9cf6f8]
        if (!R.zf) { pc = 0x5833bb; continue; } // 583397: jne 0x5833bb
        pc = 0x583399; continue;
      case 0x583399:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x30) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 583399: mov ax, word ptr [edi + 0x30]
        R.push((R.eax >>> 0)); // 58339d: push eax
        R.call(0x4b0870, { n: 1, thisEcx: false, calleeClean: false }); // 58339e: call 0x4b0870
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5833a3: add esp, 4
        R.sub(((R.eax >>> 0) & 0xffff), 0x96, 16); // 5833a6: cmp ax, 0x96
        if (R.zf) { pc = 0x5833e1; continue; } // 5833aa: je 0x5833e1
        pc = 0x5833ac; continue;
      case 0x5833ac:
        R.push((R.edi >>> 0)); // 5833ac: push edi
        R.push((R.esi >>> 0)); // 5833ad: push esi
        R.ecx = ((R.ebx >>> 0)) | 0; // 5833ae: mov ecx, ebx
        R.call(0x8e8a60, { n: 2, thisEcx: true, calleeClean: true }); // 5833b0: call 0x8e8a60
        R.edi = (R.pop()) | 0; // 5833b5: pop edi
        R.esi = (R.pop()) | 0; // 5833b6: pop esi
        R.ebx = (R.pop()) | 0; // 5833b7: pop ebx
        return R.ret(2); // 5833b8: ret 8
      case 0x5833bb:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x30) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5833bb: mov cx, word ptr [edi + 0x30]
        R.push((R.ecx >>> 0)); // 5833bf: push ecx
        R.call(0x4b0870, { n: 1, thisEcx: false, calleeClean: false }); // 5833c0: call 0x4b0870
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5833c5: add esp, 4
        R.sub(((R.eax >>> 0) & 0xffff), 0xe6, 16); // 5833c8: cmp ax, 0xe6
        if (R.zf) { pc = 0x5833f3; continue; } // 5833cc: je 0x5833f3
        pc = 0x5833ce; continue;
      case 0x5833ce:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x30) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5833ce: mov dx, word ptr [edi + 0x30]
        R.push((R.edx >>> 0)); // 5833d2: push edx
        R.call(0x4b0870, { n: 1, thisEcx: false, calleeClean: false }); // 5833d3: call 0x4b0870
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5833d8: add esp, 4
        R.sub(((R.eax >>> 0) & 0xffff), 0xa0, 16); // 5833db: cmp ax, 0xa0
        if (R.zf) { pc = 0x5833f3; continue; } // 5833df: je 0x5833f3
        pc = 0x5833e1; continue;
      case 0x5833e1:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x6d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5833e1: mov al, byte ptr [esi + 0x6d]
        R.edi = (R.pop()) | 0; // 5833e4: pop edi
        R.eax = ((R.eax & 0xffffff00) | (((R.sub(((R.eax >>> 0) & 0xff), 0x2, 8)) & 0xff) << 0)) | 0; // 5833e5: sub al, 2
        R.esi = (R.pop()) | 0; // 5833e7: pop esi
        R.eax = ((R.eax & 0xffffff00) | (((R.neg(((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 5833e8: neg al
        R.eax = ((R.eax & 0xffffff00) | (((R.sub(((R.eax >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8, R.cf ? 1 : 0)) & 0xff) << 0)) | 0; // 5833ea: sbb al, al
        R.ebx = (R.pop()) | 0; // 5833ec: pop ebx
        R.eax = (R.logic((R.eax >>> 0) & 0x8, 32)) | 0; // 5833ed: and eax, 8
        return R.ret(2); // 5833f0: ret 8
      case 0x5833f3:
        R.edi = (R.pop()) | 0; // 5833f3: pop edi
        R.esi = (R.pop()) | 0; // 5833f4: pop esi
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 5833f5: xor al, al
        R.ebx = (R.pop()) | 0; // 5833f7: pop ebx
        return R.ret(2); // 5833f8: ret 8
      default: throw new Error(`f_5832e0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
