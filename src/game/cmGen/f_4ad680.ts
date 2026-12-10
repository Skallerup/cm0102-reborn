// 0x4ad680 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 90d130=0, 944c94=1, 944c9f=0, 944cf1=5, 944cff=5t, 945333=0
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_4ad680(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x4ad680;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x4ad680:
        R.esp = (R.sub((R.esp >>> 0), 0x208, 32)) | 0; // 4ad680: sub esp, 0x208
        R.edx = (R.m.u32(((0xae23d4) | 0) >>> 0)) | 0; // 4ad686: mov edx, dword ptr [0xae23d4]
        R.push((R.ebx >>> 0)); // 4ad68c: push ebx
        R.push((R.ebp >>> 0)); // 4ad68d: push ebp
        R.push((R.esi >>> 0)); // 4ad68e: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 4ad68f: mov esi, ecx
        R.push(0x540780); // 4ad691: push 0x540780
        R.ecx = (R.m.u32(((0xae237c) | 0) >>> 0)) | 0; // 4ad696: mov ecx, dword ptr [0xae237c]
        R.push(0x1a); // 4ad69c: push 0x1a
        R.eax = (R.m.u32(((R.esi + 0x27) | 0) >>> 0)) | 0; // 4ad69e: mov eax, dword ptr [esi + 0x27]
        R.push((R.ecx >>> 0)); // 4ad6a1: push ecx
        R.push((R.edx >>> 0)); // 4ad6a2: push edx
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 4ad6a3: xor ebp, ebp
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 4ad6a5: mov dword ptr [esp + 0x20], eax
        R.call(0x945333, { n: 0, thisEcx: false, calleeClean: false }); // 4ad6a9: call 0x945333
        R.eax = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 4ad6ae: mov eax, dword ptr [0xae235c]
        R.ecx = (((R.eax + R.eax) | 0)) | 0; // 4ad6b3: lea ecx, [eax + eax]
        R.push((R.ecx >>> 0)); // 4ad6b6: push ecx
        R.call(0x944cf1, { n: 5, thisEcx: false, calleeClean: false }); // 4ad6b7: call 0x944cf1
        R.ebx = ((R.eax >>> 0)) | 0; // 4ad6bc: mov ebx, eax
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 4ad6be: add esp, 0x14
        R.sub((R.ebx >>> 0), (R.ebp >>> 0), 32); // 4ad6c1: cmp ebx, ebp
        if (!R.zf) { pc = 0x4ad72d; continue; } // 4ad6c3: jne 0x4ad72d
        pc = 0x4ad6c5; continue;
      case 0x4ad6c5:
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 4ad6c5: lea edx, [esp + 0x14]
        R.eax = (((R.esp + 0x114) | 0)) | 0; // 4ad6c9: lea eax, [esp + 0x114]
        R.push((R.edx >>> 0)); // 4ad6d0: push edx
        R.push((R.eax >>> 0)); // 4ad6d1: push eax
        R.push((R.ebp >>> 0)); // 4ad6d2: push ebp
        R.push((R.ebp >>> 0)); // 4ad6d3: push ebp
        R.push(0x99ca94); // 4ad6d4: push 0x99ca94
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 4ad6d9: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 4ad6de: add esp, 0x14
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 4ad6e1: lea ecx, [esp + 0x14]
        R.edx = (((R.esp + 0x114) | 0)) | 0; // 4ad6e5: lea edx, [esp + 0x114]
        R.push(0x19db); // 4ad6ec: push 0x19db
        R.push((R.ecx >>> 0)); // 4ad6f1: push ecx
        R.push((R.edx >>> 0)); // 4ad6f2: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 4ad6f3: call 0x90d130
        R.push((R.eax >>> 0)); // 4ad6f8: push eax
        R.push(0x9870e8); // 4ad6f9: push 0x9870e8
        R.push(0xae24d0); // 4ad6fe: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 4ad703: call 0x944c9f
        R.push((R.ebp >>> 0)); // 4ad708: push ebp
        R.push(0xae24d0); // 4ad709: push 0xae24d0
        R.push(0x9870e0); // 4ad70e: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 4ad713: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 4ad718: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebp >>> 0)); // 4ad71b: mov dword ptr [0xb67a34], ebp
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4ad721: xor eax, eax
        R.esi = (R.pop()) | 0; // 4ad723: pop esi
        R.ebp = (R.pop()) | 0; // 4ad724: pop ebp
        R.ebx = (R.pop()) | 0; // 4ad725: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x208, 32)) | 0; // 4ad726: add esp, 0x208
        return R.ret(0); // 4ad72c: ret 
      case 0x4ad72d:
        R.eax = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 4ad72d: mov eax, dword ptr [0xae235c]
        R.push((R.edi >>> 0)); // 4ad732: push edi
        R.edi = ((R.ebx >>> 0)) | 0; // 4ad733: mov edi, ebx
        R.ecx = (((R.eax + R.eax) | 0)) | 0; // 4ad735: lea ecx, [eax + eax]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4ad738: xor eax, eax
        R.edx = ((R.ecx >>> 0)) | 0; // 4ad73a: mov edx, ecx
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 4ad73c: shr ecx, 2
        R.str('rep stosd'); // 4ad73f: rep stosd dword ptr es:[edi], eax
        R.ecx = ((R.edx >>> 0)) | 0; // 4ad741: mov ecx, edx
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 4ad743: and ecx, 3
        R.str('rep stosb'); // 4ad746: rep stosb byte ptr es:[edi], al
        R.ecx = (R.m.u32(((0xae237c) | 0) >>> 0)) | 0; // 4ad748: mov ecx, dword ptr [0xae237c]
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 4ad74e: xor edi, edi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4ad750: xor eax, eax
        R.sub((R.ecx >>> 0), (R.edi >>> 0), 32); // 4ad752: cmp ecx, edi
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edi >>> 0)); // 4ad754: mov dword ptr [esp + 0x10], edi
        if (R.cLE) { pc = 0x4ad7d4; continue; } // 4ad758: jle 0x4ad7d4
        pc = 0x4ad75a; continue;
      case 0x4ad75a:
        R.edx = (R.m.u32(((0xae23d4) | 0) >>> 0)) | 0; // 4ad75a: mov edx, dword ptr [0xae23d4]
        R.ecx = (R.m.u32(((R.esi + 0x502) | 0) >>> 0)) | 0; // 4ad760: mov ecx, dword ptr [esi + 0x502]
        R.edx = (R.m.u32(((R.edi + R.edx + 0x4) | 0) >>> 0)) | 0; // 4ad766: mov edx, dword ptr [edi + edx + 4]
        R.sub((R.edx >>> 0), R.m.u32(((R.ecx + 0x4) | 0) >>> 0), 32); // 4ad76a: cmp edx, dword ptr [ecx + 4]
        if (!R.zf) { pc = 0x4ad7ba; continue; } // 4ad76d: jne 0x4ad7ba
        pc = 0x4ad76f; continue;
      case 0x4ad76f:
        R.eax = (R.m.u32(((0xae23d4) | 0) >>> 0)) | 0; // 4ad76f: mov eax, dword ptr [0xae23d4]
        R.eax = (R.m.u32(((R.edi + R.eax + 0xa) | 0) >>> 0)) | 0; // 4ad774: mov eax, dword ptr [edi + eax + 0xa]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4ad778: test eax, eax
        if (R.zf) { pc = 0x4ad7b3; continue; } // 4ad77a: je 0x4ad7b3
        pc = 0x4ad77c; continue;
      case 0x4ad77c:
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 4ad77c: mov ecx, dword ptr [eax]
        R.m.w16(((R.ebx + R.ecx * 2) | 0) >>> 0, R.incdec(R.m.u16(((R.ebx + R.ecx * 2) | 0) >>> 0), 1, 16)); // 4ad77e: inc word ptr [ebx + ecx*2]
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 4ad782: mov edx, dword ptr [eax]
        R.ecx = (((R.ebx + R.ecx * 2) | 0)) | 0; // 4ad784: lea ecx, [ebx + ecx*2]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.ebx + R.edx * 2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4ad787: mov cx, word ptr [ebx + edx*2]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x26) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4ad78b: mov dl, byte ptr [esi + 0x26]
        R.sub(((R.edx >>> 0) & 0xff), 0xff, 8); // 4ad78e: cmp dl, 0xff
        if (R.zf) { pc = 0x4ad79c; continue; } // 4ad791: je 0x4ad79c
        pc = 0x4ad793; continue;
      case 0x4ad793:
        R.edx = ((R.edx & 0xffff0000) | (((((((R.edx >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 4ad793: movsx dx, dl
        R.sub(((R.ecx >>> 0) & 0xffff), ((R.edx >>> 0) & 0xffff), 16); // 4ad797: cmp cx, dx
        if (R.cLE) { pc = 0x4ad7b3; continue; } // 4ad79a: jle 0x4ad7b3
        pc = 0x4ad79c; continue;
      case 0x4ad79c:
        R.m.w8(((R.esi + 0x26) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 4ad79c: mov byte ptr [esi + 0x26], cl
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 4ad79f: mov ecx, dword ptr [eax]
        R.m.w32(((R.esi + 0x27) | 0) >>> 0, (R.ecx >>> 0)); // 4ad7a1: mov dword ptr [esi + 0x27], ecx
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 4ad7a4: mov ecx, dword ptr [esp + 0x14]
        R.ebp = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 4ad7a8: mov ebp, dword ptr [eax]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 4ad7aa: xor edx, edx
        R.sub((R.ebp >>> 0), (R.ecx >>> 0), 32); // 4ad7ac: cmp ebp, ecx
        R.edx = ((R.edx & 0xffffff00) | (((!R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 4ad7ae: setne dl
        R.ebp = ((R.edx >>> 0)) | 0; // 4ad7b1: mov ebp, edx
        pc = 0x4ad7b3; continue;
      case 0x4ad7b3:
        R.eax = (0x1) | 0; // 4ad7b3: mov eax, 1
        pc = 0x4ad7be; continue; // 4ad7b8: jmp 0x4ad7be
      case 0x4ad7ba:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4ad7ba: test eax, eax
        if (!R.zf) { pc = 0x4ad7d4; continue; } // 4ad7bc: jne 0x4ad7d4
        pc = 0x4ad7be; continue;
      case 0x4ad7be:
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 4ad7be: mov ecx, dword ptr [esp + 0x10]
        R.edx = (R.m.u32(((0xae237c) | 0) >>> 0)) | 0; // 4ad7c2: mov edx, dword ptr [0xae237c]
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 4ad7c8: inc ecx
        R.edi = (R.add((R.edi >>> 0), 0x1a, 32)) | 0; // 4ad7c9: add edi, 0x1a
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 4ad7cc: cmp ecx, edx
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 4ad7ce: mov dword ptr [esp + 0x10], ecx
        if (R.cL) { pc = 0x4ad75a; continue; } // 4ad7d2: jl 0x4ad75a
        pc = 0x4ad7d4; continue;
      case 0x4ad7d4:
        R.push((R.ebx >>> 0)); // 4ad7d4: push ebx
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 4ad7d5: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 4ad7da: add esp, 4
        R.eax = ((R.ebp >>> 0)) | 0; // 4ad7dd: mov eax, ebp
        R.edi = (R.pop()) | 0; // 4ad7df: pop edi
        R.esi = (R.pop()) | 0; // 4ad7e0: pop esi
        R.ebp = (R.pop()) | 0; // 4ad7e1: pop ebp
        R.ebx = (R.pop()) | 0; // 4ad7e2: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x208, 32)) | 0; // 4ad7e3: add esp, 0x208
        return R.ret(0); // 4ad7e9: ret 
      default: throw new Error(`f_4ad680: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
