// 0x8972c0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 8982b0=2c, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_8972c0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x8972c0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x8972c0:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 8972c0: mov eax, dword ptr [esp + 4]
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 8972c4: sub esp, 0x200
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8972ca: test eax, eax
        R.push((R.esi >>> 0)); // 8972cc: push esi
        R.push((R.edi >>> 0)); // 8972cd: push edi
        R.esi = ((R.ecx >>> 0)) | 0; // 8972ce: mov esi, ecx
        if (!R.zf) { pc = 0x897304; continue; } // 8972d0: jne 0x897304
        pc = 0x8972d2; continue;
      case 0x8972d2:
        R.eax = (((R.esp + 0x8) | 0)) | 0; // 8972d2: lea eax, [esp + 8]
        R.ecx = (((R.esp + 0x108) | 0)) | 0; // 8972d6: lea ecx, [esp + 0x108]
        R.push((R.eax >>> 0)); // 8972dd: push eax
        R.push((R.ecx >>> 0)); // 8972de: push ecx
        R.push(0x0); // 8972df: push 0
        R.push(0x0); // 8972e1: push 0
        R.push(0xa8b908); // 8972e3: push 0xa8b908
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 8972e8: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 8972ed: add esp, 0x14
        R.edx = (((R.esp + 0x8) | 0)) | 0; // 8972f0: lea edx, [esp + 8]
        R.eax = (((R.esp + 0x108) | 0)) | 0; // 8972f4: lea eax, [esp + 0x108]
        R.push(0x48a); // 8972fb: push 0x48a
        R.push((R.edx >>> 0)); // 897300: push edx
        R.push((R.eax >>> 0)); // 897301: push eax
        pc = 0x89733d; continue; // 897302: jmp 0x89733d
      case 0x897304:
        R.edi = (R.m.u32(((R.esp + 0x210) | 0) >>> 0)) | 0; // 897304: mov edi, dword ptr [esp + 0x210]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 89730b: test edi, edi
        if (!R.zf) { pc = 0x89737d; continue; } // 89730d: jne 0x89737d
        pc = 0x89730f; continue;
      case 0x89730f:
        R.ecx = (((R.esp + 0x108) | 0)) | 0; // 89730f: lea ecx, [esp + 0x108]
        R.edx = (((R.esp + 0x8) | 0)) | 0; // 897316: lea edx, [esp + 8]
        R.push((R.ecx >>> 0)); // 89731a: push ecx
        R.push((R.edx >>> 0)); // 89731b: push edx
        R.push((R.edi >>> 0)); // 89731c: push edi
        R.push((R.edi >>> 0)); // 89731d: push edi
        R.push(0xa8b908); // 89731e: push 0xa8b908
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 897323: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 897328: add esp, 0x14
        R.eax = (((R.esp + 0x108) | 0)) | 0; // 89732b: lea eax, [esp + 0x108]
        R.ecx = (((R.esp + 0x8) | 0)) | 0; // 897332: lea ecx, [esp + 8]
        R.push(0x492); // 897336: push 0x492
        R.push((R.eax >>> 0)); // 89733b: push eax
        R.push((R.ecx >>> 0)); // 89733c: push ecx
        pc = 0x89733d; continue;
      case 0x89733d:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 89733d: call 0x90d130
        R.push((R.eax >>> 0)); // 897342: push eax
        R.push(0x9870e8); // 897343: push 0x9870e8
        R.push(0xae24d0); // 897348: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 89734d: call 0x944c9f
        R.push(0x0); // 897352: push 0
        R.push(0xae24d0); // 897354: push 0xae24d0
        R.push(0x9870e0); // 897359: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 89735e: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 897363: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 897366: mov dword ptr [0xb67a34], 0
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 897370: xor al, al
        R.edi = (R.pop()) | 0; // 897372: pop edi
        R.esi = (R.pop()) | 0; // 897373: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 897374: add esp, 0x200
        return R.ret(3); // 89737a: ret 0xc
      case 0x89737d:
        R.edx = (R.m.u32(((R.esp + 0x214) | 0) >>> 0)) | 0; // 89737d: mov edx, dword ptr [esp + 0x214]
        R.ecx = ((R.esi >>> 0)) | 0; // 897384: mov ecx, esi
        R.push((R.edx >>> 0)); // 897386: push edx
        R.push((R.eax >>> 0)); // 897387: push eax
        R.call(0x8982b0, { n: 2, thisEcx: false, calleeClean: true }); // 897388: call 0x8982b0
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 89738d: cmp eax, -1
        if (!R.zf) { pc = 0x89739f; continue; } // 897390: jne 0x89739f
        pc = 0x897392; continue;
      case 0x897392:
        R.edi = (R.pop()) | 0; // 897392: pop edi
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 897393: xor al, al
        R.esi = (R.pop()) | 0; // 897395: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 897396: add esp, 0x200
        return R.ret(3); // 89739c: ret 0xc
      case 0x89739f:
        R.edi = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 89739f: mov edi, dword ptr [edi]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 8973a1: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 8973a4: shl edx, 4
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 8973a7: xor ecx, ecx
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8973a9: add edx, eax
        R.eax = (R.m.u32(((R.esi + 0x601) | 0) >>> 0)) | 0; // 8973ab: mov eax, dword ptr [esi + 0x601]
        R.eax = (((R.eax + R.edx + 0x2) | 0)) | 0; // 8973b1: lea eax, [eax + edx + 2]
        pc = 0x8973b5; continue;
      case 0x8973b5:
        R.sub(R.m.u32(((R.eax) | 0) >>> 0), (R.edi >>> 0), 32); // 8973b5: cmp dword ptr [eax], edi
        if (R.zf) { pc = 0x8973cf; continue; } // 8973b7: je 0x8973cf
        pc = 0x8973b9; continue;
      case 0x8973b9:
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 8973b9: inc ecx
        R.eax = (R.add((R.eax >>> 0), 0x4, 32)) | 0; // 8973ba: add eax, 4
        R.sub((R.ecx >>> 0), 0x14, 32); // 8973bd: cmp ecx, 0x14
        if (R.cL) { pc = 0x8973b5; continue; } // 8973c0: jl 0x8973b5
        pc = 0x8973c2; continue;
      case 0x8973c2:
        R.edi = (R.pop()) | 0; // 8973c2: pop edi
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) | 0xff, 8)) & 0xff) << 0)) | 0; // 8973c3: or al, 0xff
        R.esi = (R.pop()) | 0; // 8973c5: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 8973c6: add esp, 0x200
        return R.ret(3); // 8973cc: ret 0xc
      case 0x8973cf:
        R.edi = (R.pop()) | 0; // 8973cf: pop edi
        R.eax = ((R.eax & 0xffffff00) | (((((R.ecx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 8973d0: mov al, cl
        R.esi = (R.pop()) | 0; // 8973d2: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 8973d3: add esp, 0x200
        return R.ret(3); // 8973d9: ret 0xc
      default: throw new Error(`f_8972c0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
