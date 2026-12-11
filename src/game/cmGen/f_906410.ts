// 0x906410 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 540080=2
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_906410(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x906410;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x906410:
        R.push((R.ebx >>> 0)); // 906410: push ebx
        R.ebx = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 906411: mov ebx, dword ptr [esp + 0xc]
        R.push((R.esi >>> 0)); // 906415: push esi
        R.push((R.edi >>> 0)); // 906416: push edi
        R.edi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 906417: mov edi, dword ptr [esp + 0x10]
        R.esi = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 90641b: mov esi, dword ptr [ebx]
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 90641d: mov edx, dword ptr [edi]
        R.ecx = (R.m.u32(((R.esi + 0x53) | 0) >>> 0)) | 0; // 90641f: mov ecx, dword ptr [esi + 0x53]
        R.eax = (R.m.u32(((R.edx + 0x53) | 0) >>> 0)) | 0; // 906422: mov eax, dword ptr [edx + 0x53]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 906425: cmp eax, ecx
        if (R.zf) { pc = 0x906433; continue; } // 906427: je 0x906433
        pc = 0x906429; continue;
      case 0x906429:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 906429: mov eax, dword ptr [eax]
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 90642b: mov edx, dword ptr [ecx]
        R.edi = (R.pop()) | 0; // 90642d: pop edi
        R.esi = (R.pop()) | 0; // 90642e: pop esi
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 90642f: sub eax, edx
        R.ebx = (R.pop()) | 0; // 906431: pop ebx
        return R.ret(0); // 906432: ret 
      case 0x906433:
        R.ecx = (R.m.u32(((R.edx + 0x1db) | 0) >>> 0)) | 0; // 906433: mov ecx, dword ptr [edx + 0x1db]
        R.eax = (R.m.u32(((R.esi + 0x1db) | 0) >>> 0)) | 0; // 906439: mov eax, dword ptr [esi + 0x1db]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 90643f: cmp ecx, eax
        if (R.zf) { pc = 0x90646f; continue; } // 906441: je 0x90646f
        pc = 0x906443; continue;
      case 0x906443:
        R.esi = (R.m.u32(((0xae23d0) | 0) >>> 0)) | 0; // 906443: mov esi, dword ptr [0xae23d0]
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 906449: lea edx, [eax + eax*2]
        R.edi = (R.pop()) | 0; // 90644c: pop edi
        R.edx = (((R.edx + R.edx * 8) | 0)) | 0; // 90644d: lea edx, [edx + edx*8]
        R.edx = (R.shl((R.edx >>> 0), 0x2, 32)) | 0; // 906450: shl edx, 2
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 906453: sub edx, eax
        R.eax = (((R.m.u16(((R.edx + R.esi + 0x69) | 0) >>> 0)) << 16 >> 16)) | 0; // 906455: movsx eax, word ptr [edx + esi + 0x69]
        R.edx = (((R.ecx + R.ecx * 2) | 0)) | 0; // 90645a: lea edx, [ecx + ecx*2]
        R.edx = (((R.edx + R.edx * 8) | 0)) | 0; // 90645d: lea edx, [edx + edx*8]
        R.edx = (R.shl((R.edx >>> 0), 0x2, 32)) | 0; // 906460: shl edx, 2
        R.edx = (R.sub((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 906463: sub edx, ecx
        R.ecx = (((R.m.u16(((R.edx + R.esi + 0x69) | 0) >>> 0)) << 16 >> 16)) | 0; // 906465: movsx ecx, word ptr [edx + esi + 0x69]
        R.esi = (R.pop()) | 0; // 90646a: pop esi
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 90646b: sub eax, ecx
        R.ebx = (R.pop()) | 0; // 90646d: pop ebx
        return R.ret(0); // 90646e: ret 
      case 0x90646f:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edx + 0x1df) | 0) >>> 0)) & 0xff) << 0)) | 0; // 90646f: mov dl, byte ptr [edx + 0x1df]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x1df) | 0) >>> 0)) & 0xff) << 0)) | 0; // 906475: mov al, byte ptr [esi + 0x1df]
        R.sub(((R.edx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 90647b: cmp dl, al
        if (R.zf) { pc = 0x90648b; continue; } // 90647d: je 0x90648b
        pc = 0x90647f; continue;
      case 0x90647f:
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 90647f: movsx ecx, al
        R.eax = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 906482: movsx eax, dl
        R.edi = (R.pop()) | 0; // 906485: pop edi
        R.esi = (R.pop()) | 0; // 906486: pop esi
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 906487: sub eax, ecx
        R.ebx = (R.pop()) | 0; // 906489: pop ebx
        return R.ret(0); // 90648a: ret 
      case 0x90648b:
        R.push((R.ebx >>> 0)); // 90648b: push ebx
        R.push((R.edi >>> 0)); // 90648c: push edi
        R.call(0x540080, { n: 2, thisEcx: false, calleeClean: false }); // 90648d: call 0x540080
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 906492: add esp, 8
        R.edi = (R.pop()) | 0; // 906495: pop edi
        R.esi = (R.pop()) | 0; // 906496: pop esi
        R.ebx = (R.pop()) | 0; // 906497: pop ebx
        return R.ret(0); // 906498: ret 
      default: throw new Error(`f_906410: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
