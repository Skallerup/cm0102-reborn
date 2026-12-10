// 0x804590 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 7af720=1tc, 7b7690=1tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_804590(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x804590;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x804590:
        R.esp = (R.sub((R.esp >>> 0), 0xc, 32)) | 0; // 804590: sub esp, 0xc
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) ^ ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 804593: xor dl, dl
        R.push((R.esi >>> 0)); // 804595: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 804596: mov esi, ecx
        R.m.w8(((R.esp + 0x7) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 804598: mov byte ptr [esp + 7], dl
        pc = 0x80459c; continue;
      case 0x80459c:
        R.ecx = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 80459c: movsx ecx, dl
        R.eax = (((R.ecx * 8) | 0)) | 0; // 80459f: lea eax, [ecx*8]
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 8045a6: sub eax, ecx
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 8045a8: lea eax, [eax + eax*2]
        R.ecx = (((R.ecx + R.eax * 2) | 0)) | 0; // 8045ab: lea ecx, [ecx + eax*2]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 8045ae: shl ecx, 4
        R.eax = (((R.ecx + R.esi + 0x1) | 0)) | 0; // 8045b1: lea eax, [ecx + esi + 1]
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 8045b5: mov dword ptr [esp + 0xc], eax
        R.sub(R.m.u8(((R.eax + 0xa) | 0) >>> 0), 0x1, 8); // 8045b9: cmp byte ptr [eax + 0xa], 1
        if (R.zf) { pc = 0x8045d3; continue; } // 8045bd: je 0x8045d3
        pc = 0x8045bf; continue;
      case 0x8045bf:
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 8045bf: inc dl
        R.sub(((R.edx >>> 0) & 0xff), 0xa, 8); // 8045c1: cmp dl, 0xa
        if (R.cL) { pc = 0x80459c; continue; } // 8045c4: jl 0x80459c
        pc = 0x8045c6; continue;
      case 0x8045c6:
        R.m.w8(((R.esp + 0x7) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 8045c6: mov byte ptr [esp + 7], dl
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8045ca: xor eax, eax
        R.esi = (R.pop()) | 0; // 8045cc: pop esi
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 8045cd: add esp, 0xc
        return R.ret(1); // 8045d0: ret 4
      case 0x8045d3:
        R.push((R.ebx >>> 0)); // 8045d3: push ebx
        R.m.w8(((R.esp + 0xb) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 8045d4: mov byte ptr [esp + 0xb], dl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8045d8: mov dl, byte ptr [esi]
        R.eax = (((R.esi + 0x1b0d) | 0)) | 0; // 8045da: lea eax, [esi + 0x1b0d]
        R.push((R.ebp >>> 0)); // 8045e0: push ebp
        R.ebx = ((R.esi >>> 0)) | 0; // 8045e1: mov ebx, esi
        R.push((R.edi >>> 0)); // 8045e3: push edi
        R.m.w8(((R.eax) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 8045e4: mov byte ptr [eax], dl
        R.ebp = (((R.eax + 0x1ae1) | 0)) | 0; // 8045e6: lea ebp, [eax + 0x1ae1]
        R.edi = (((R.eax + 0x1) | 0)) | 0; // 8045ec: lea edi, [eax + 1]
        R.ebx = (R.sub((R.ebx >>> 0), (R.eax >>> 0), 32)) | 0; // 8045ef: sub ebx, eax
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, 0xa); // 8045f1: mov dword ptr [esp + 0x14], 0xa
        pc = 0x8045f9; continue;
      case 0x8045f9:
        R.eax = (((R.ebx + R.edi) | 0)) | 0; // 8045f9: lea eax, [ebx + edi]
        R.ecx = ((R.edi >>> 0)) | 0; // 8045fc: mov ecx, edi
        R.push((R.eax >>> 0)); // 8045fe: push eax
        R.call(0x7b7690, { n: 1, thisEcx: true, calleeClean: true }); // 8045ff: call 0x7b7690
        R.ecx = (R.m.u32(((R.ebx + R.ebp) | 0) >>> 0)) | 0; // 804604: mov ecx, dword ptr [ebx + ebp]
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 804607: mov eax, dword ptr [esp + 0x14]
        R.m.w32(((R.ebp) | 0) >>> 0, (R.ecx >>> 0)); // 80460b: mov dword ptr [ebp], ecx
        R.edi = (R.add((R.edi >>> 0), 0x2b0, 32)) | 0; // 80460e: add edi, 0x2b0
        R.ebp = (R.add((R.ebp >>> 0), 0x4, 32)) | 0; // 804614: add ebp, 4
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 804617: dec eax
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 804618: mov dword ptr [esp + 0x14], eax
        if (!R.zf) { pc = 0x8045f9; continue; } // 80461c: jne 0x8045f9
        pc = 0x80461e; continue;
      case 0x80461e:
        R.edx = (R.m.u32(((R.esi + 0x1b09) | 0) >>> 0)) | 0; // 80461e: mov edx, dword ptr [esi + 0x1b09]
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 804624: mov eax, dword ptr [esp + 0x20]
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 804628: mov ecx, dword ptr [esp + 0x18]
        R.edi = (0x1) | 0; // 80462c: mov edi, 1
        R.m.w32(((R.esi + 0x3616) | 0) >>> 0, (R.edx >>> 0)); // 804631: mov dword ptr [esi + 0x3616], edx
        R.push((R.eax >>> 0)); // 804637: push eax
        R.m.w32(((R.esi + 0x361a) | 0) >>> 0, (R.edi >>> 0)); // 804638: mov dword ptr [esi + 0x361a], edi
        R.call(0x7af720, { n: 1, thisEcx: true, calleeClean: true }); // 80463e: call 0x7af720
        R.ecx = (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) << 24 >> 24)) | 0; // 804643: movsx ecx, byte ptr [esp + 0x13]
        R.eax = ((R.edi >>> 0)) | 0; // 804648: mov eax, edi
        R.m.w32(((R.esi + R.ecx * 4 + 0x1ae1) | 0) >>> 0, (R.edi >>> 0)); // 80464a: mov dword ptr [esi + ecx*4 + 0x1ae1], edi
        R.m.w32(((R.esi + 0x1b09) | 0) >>> 0, (R.edi >>> 0)); // 804651: mov dword ptr [esi + 0x1b09], edi
        R.edi = (R.pop()) | 0; // 804657: pop edi
        R.ebp = (R.pop()) | 0; // 804658: pop ebp
        R.m.w32(((R.esi + 0x3634) | 0) >>> 0, 0x0); // 804659: mov dword ptr [esi + 0x3634], 0
        R.ebx = (R.pop()) | 0; // 804663: pop ebx
        R.esi = (R.pop()) | 0; // 804664: pop esi
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 804665: add esp, 0xc
        return R.ret(1); // 804668: ret 4
      default: throw new Error(`f_804590: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
