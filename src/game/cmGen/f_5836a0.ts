// 0x5836a0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 549f70=4tc, 68d020=0t, 68d040=9t, 768720=7c
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5836a0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5836a0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x5836a0:
        R.eax = (0) | 0; // 5836a0: mov eax, dword ptr fs:[0]
        R.push(0xffffffff); // 5836a6: push -1
        R.push(0x958a48); // 5836a8: push 0x958a48
        R.push((R.eax >>> 0)); // 5836ad: push eax
        /* fs */ // 5836ae: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x18, 32)) | 0; // 5836b5: sub esp, 0x18
        R.push((R.esi >>> 0)); // 5836b8: push esi
        R.push((R.edi >>> 0)); // 5836b9: push edi
        R.edi = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 5836ba: mov edi, dword ptr [esp + 0x30]
        R.esi = ((R.ecx >>> 0)) | 0; // 5836be: mov esi, ecx
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5836c0: mov ax, word ptr [edi + 2]
        R.sub(((R.eax >>> 0) & 0xffff), 0x7d1, 16); // 5836c4: cmp ax, 0x7d1
        if (R.zf) { pc = 0x5837ad; continue; } // 5836c8: je 0x5837ad
        pc = 0x5836ce; continue;
      case 0x5836ce:
        R.push(0xffffffff); // 5836ce: push -1
        R.push((R.eax >>> 0)); // 5836d0: push eax
        R.push(0x5); // 5836d1: push 5
        R.push(0x10); // 5836d3: push 0x10
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 5836d5: lea ecx, [esp + 0x28]
        R.call(0x549f70, { n: 4, thisEcx: true, calleeClean: true }); // 5836d9: call 0x549f70
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5836de: mov ecx, dword ptr [eax]
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 5836e0: mov eax, dword ptr [eax + 4]
        R.m.w32(((R.esp + 0x8) | 0) >>> 0, (R.ecx >>> 0)); // 5836e3: mov dword ptr [esp + 8], ecx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0xa) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5836e7: mov dx, word ptr [esp + 0xa]
        R.sub(((R.edx >>> 0) & 0xffff), R.m.u16(((R.edi + 0x2) | 0) >>> 0), 16); // 5836ec: cmp dx, word ptr [edi + 2]
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 5836f0: mov dword ptr [esp + 0xc], eax
        if (!R.zf) { pc = 0x5837ad; continue; } // 5836f4: jne 0x5837ad
        pc = 0x5836fa; continue;
      case 0x5836fa:
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.edi) | 0) >>> 0), 16); // 5836fa: cmp cx, word ptr [edi]
        if (!R.zf) { pc = 0x5837ad; continue; } // 5836fd: jne 0x5837ad
        pc = 0x583703; continue;
      case 0x583703:
        R.push((R.ebx >>> 0)); // 583703: push ebx
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 583704: lea ecx, [esp + 0xc]
        R.call(0x68d020, { n: 0, thisEcx: true, calleeClean: false }); // 583708: call 0x68d020
        R.eax = (R.m.u32(((0xad9c60) | 0) >>> 0)) | 0; // 58370d: mov eax, dword ptr [0xad9c60]
        R.edx = (R.m.u32(((0x9cfa10) | 0) >>> 0)) | 0; // 583712: mov edx, dword ptr [0x9cfa10]
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 583718: lea ecx, [esp + 0xc]
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, 0x0); // 58371c: mov dword ptr [esp + 0x2c], 0
        R.ebx = (R.m.u32(((R.eax + 0x10) | 0) >>> 0)) | 0; // 583724: mov ebx, dword ptr [eax + 0x10]
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 583727: mov eax, dword ptr [esi + 4]
        R.push((R.ecx >>> 0)); // 58372a: push ecx
        R.push(0x1); // 58372b: push 1
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 58372d: mov ecx, dword ptr [eax]
        R.push(0x1); // 58372f: push 1
        R.push((R.edx >>> 0)); // 583731: push edx
        R.push((R.ebx >>> 0)); // 583732: push ebx
        R.push((R.ecx >>> 0)); // 583733: push ecx
        R.push((R.edi >>> 0)); // 583734: push edi
        R.ecx = ((R.esi >>> 0)) | 0; // 583735: mov ecx, esi
        R.call(0x768720, { n: 7, thisEcx: false, calleeClean: true }); // 583737: call 0x768720
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 58373c: mov ecx, dword ptr [esi + 4]
        R.eax = (R.m.u32(((0x9cfa10) | 0) >>> 0)) | 0; // 58373f: mov eax, dword ptr [0x9cfa10]
        R.edx = (((R.esp + 0xc) | 0)) | 0; // 583744: lea edx, [esp + 0xc]
        R.push((R.edx >>> 0)); // 583748: push edx
        R.edx = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 583749: mov edx, dword ptr [ecx + 4]
        R.push(0x1); // 58374c: push 1
        R.push(0x6); // 58374e: push 6
        R.push((R.eax >>> 0)); // 583750: push eax
        R.push((R.ebx >>> 0)); // 583751: push ebx
        R.push((R.edx >>> 0)); // 583752: push edx
        R.push((R.edi >>> 0)); // 583753: push edi
        R.ecx = ((R.esi >>> 0)) | 0; // 583754: mov ecx, esi
        R.call(0x768720, { n: 7, thisEcx: false, calleeClean: true }); // 583756: call 0x768720
        R.edx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 58375b: mov edx, dword ptr [esi + 4]
        R.ecx = (R.m.u32(((0x9cfa10) | 0) >>> 0)) | 0; // 58375e: mov ecx, dword ptr [0x9cfa10]
        R.eax = (((R.esp + 0xc) | 0)) | 0; // 583764: lea eax, [esp + 0xc]
        R.push((R.eax >>> 0)); // 583768: push eax
        R.eax = (R.m.u32(((R.edx + 0x8) | 0) >>> 0)) | 0; // 583769: mov eax, dword ptr [edx + 8]
        R.push(0x1); // 58376c: push 1
        R.push(0x38); // 58376e: push 0x38
        R.push((R.ecx >>> 0)); // 583770: push ecx
        R.push((R.ebx >>> 0)); // 583771: push ebx
        R.push((R.eax >>> 0)); // 583772: push eax
        R.push((R.edi >>> 0)); // 583773: push edi
        R.ecx = ((R.esi >>> 0)) | 0; // 583774: mov ecx, esi
        R.call(0x768720, { n: 7, thisEcx: false, calleeClean: true }); // 583776: call 0x768720
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 58377b: mov eax, dword ptr [esi + 4]
        R.edx = (R.m.u32(((0x9cfa10) | 0) >>> 0)) | 0; // 58377e: mov edx, dword ptr [0x9cfa10]
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 583784: lea ecx, [esp + 0xc]
        R.push((R.ecx >>> 0)); // 583788: push ecx
        R.ecx = (R.m.u32(((R.eax + 0xc) | 0) >>> 0)) | 0; // 583789: mov ecx, dword ptr [eax + 0xc]
        R.push(0x1); // 58378c: push 1
        R.push(0x40); // 58378e: push 0x40
        R.push((R.edx >>> 0)); // 583790: push edx
        R.push((R.ebx >>> 0)); // 583791: push ebx
        R.push((R.ecx >>> 0)); // 583792: push ecx
        R.push((R.edi >>> 0)); // 583793: push edi
        R.ecx = ((R.esi >>> 0)) | 0; // 583794: mov ecx, esi
        R.call(0x768720, { n: 7, thisEcx: false, calleeClean: true }); // 583796: call 0x768720
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 58379b: lea ecx, [esp + 0xc]
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, 0xffffffff); // 58379f: mov dword ptr [esp + 0x2c], 0xffffffff
        R.call(0x68d040, { n: 9, thisEcx: true, calleeClean: false }); // 5837a7: call 0x68d040
        R.ebx = (R.pop()) | 0; // 5837ac: pop ebx
        pc = 0x5837ad; continue;
      case 0x5837ad:
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 5837ad: mov ecx, dword ptr [esp + 0x20]
        R.edi = (R.pop()) | 0; // 5837b1: pop edi
        R.esi = (R.pop()) | 0; // 5837b2: pop esi
        /* fs */ // 5837b3: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5837ba: add esp, 0x24
        return R.ret(1); // 5837bd: ret 4
      default: throw new Error(`f_5836a0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
