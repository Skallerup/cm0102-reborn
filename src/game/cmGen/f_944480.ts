// 0x944480 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 945667=2t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_944480(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x944480;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x944480:
        R.eax = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 944480: mov eax, dword ptr [esp + 8]
        R.push((R.ebx >>> 0)); // 944484: push ebx
        R.push((R.ebp >>> 0)); // 944485: push ebp
        R.push((R.esi >>> 0)); // 944486: push esi
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 944487: test eax, eax
        R.push((R.edi >>> 0)); // 944489: push edi
        if (R.zf) { pc = 0x9445bd; continue; } // 94448a: je 0x9445bd
        pc = 0x944490; continue;
      case 0x944490:
        R.ecx = (R.m.u32(((R.eax + -0x10) | 0) >>> 0)) | 0; // 944490: mov ecx, dword ptr [eax - 0x10]
        R.eax = (R.add((R.eax >>> 0), 0xfffffff0, 32)) | 0; // 944493: add eax, -0x10
        R.sub((R.ecx >>> 0), 0xaa53c5aa, 32); // 944496: cmp ecx, 0xaa53c5aa
        if (R.zf) { pc = 0x9444ba; continue; } // 94449c: je 0x9444ba
        pc = 0x94449e; continue;
      case 0x94449e:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 94449e: mov eax, dword ptr [esp + 0x14]
        R.push(0x2719); // 9444a2: push 0x2719
        R.m.w32(((R.eax + 0x9c) | 0) >>> 0, 0x5500aaff); // 9444a7: mov dword ptr [eax + 0x9c], 0x5500aaff
        R.eax = (R.add((R.eax >>> 0), 0x10, 32)) | 0; // 9444b1: add eax, 0x10
        R.push((R.eax >>> 0)); // 9444b4: push eax
        throw new Error('C++-undtagelse (0x94791c)'); // 9444b5: call 0x94791c
        pc = 0x9444ba; continue;
      case 0x9444ba:
        R.ecx = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 9444ba: mov ecx, dword ptr [eax + 4]
        R.sub(R.m.u8(((R.ecx + R.eax + 0x10) | 0) >>> 0), 0x5a, 8); // 9444bd: cmp byte ptr [ecx + eax + 0x10], 0x5a
        if (R.zf) { pc = 0x9444e0; continue; } // 9444c2: je 0x9444e0
        pc = 0x9444c4; continue;
      case 0x9444c4:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 9444c4: mov eax, dword ptr [esp + 0x14]
        R.push(0x2719); // 9444c8: push 0x2719
        R.m.w32(((R.eax + 0x9c) | 0) >>> 0, 0x5500aaff); // 9444cd: mov dword ptr [eax + 0x9c], 0x5500aaff
        R.eax = (R.add((R.eax >>> 0), 0x10, 32)) | 0; // 9444d7: add eax, 0x10
        R.push((R.eax >>> 0)); // 9444da: push eax
        throw new Error('C++-undtagelse (0x94791c)'); // 9444db: call 0x94791c
        pc = 0x9444e0; continue;
      case 0x9444e0:
        R.sub(R.m.u8(((R.ecx + R.eax + 0x11) | 0) >>> 0), 0xf0, 8); // 9444e0: cmp byte ptr [ecx + eax + 0x11], 0xf0
        if (R.zf) { pc = 0x944503; continue; } // 9444e5: je 0x944503
        pc = 0x9444e7; continue;
      case 0x9444e7:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 9444e7: mov eax, dword ptr [esp + 0x14]
        R.push(0x2719); // 9444eb: push 0x2719
        R.m.w32(((R.eax + 0x9c) | 0) >>> 0, 0x5500aaff); // 9444f0: mov dword ptr [eax + 0x9c], 0x5500aaff
        R.eax = (R.add((R.eax >>> 0), 0x10, 32)) | 0; // 9444fa: add eax, 0x10
        R.push((R.eax >>> 0)); // 9444fd: push eax
        throw new Error('C++-undtagelse (0x94791c)'); // 9444fe: call 0x94791c
        pc = 0x944503; continue;
      case 0x944503:
        R.edi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 944503: mov edi, dword ptr [esp + 0x14]
        R.ecx = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 944507: mov ecx, dword ptr [edi + 4]
        R.ebx = (R.m.u32(((R.edi + 0xc) | 0) >>> 0)) | 0; // 94450a: mov ebx, dword ptr [edi + 0xc]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 94450d: test ecx, ecx
        if (R.cLE) { pc = 0x9445a5; continue; } // 94450f: jle 0x9445a5
        pc = 0x944515; continue;
      case 0x944515:
        R.sub((R.ecx >>> 0), R.m.u32(((R.edi + 0x8) | 0) >>> 0), 32); // 944515: cmp ecx, dword ptr [edi + 8]
        if (!R.cLE) { pc = 0x9445a5; continue; } // 944518: jg 0x9445a5
        pc = 0x94451e; continue;
      case 0x94451e:
        R.esi = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 94451e: mov esi, dword ptr [esp + 0x1c]
        R.ebp = (R.m.u32(((R.eax + 0x8) | 0) >>> 0)) | 0; // 944522: mov ebp, dword ptr [eax + 8]
        R.ecx = (((R.esi + 0x12) | 0)) | 0; // 944525: lea ecx, [esi + 0x12]
        R.push((R.ecx >>> 0)); // 944528: push ecx
        R.push((R.eax >>> 0)); // 944529: push eax
        R.call(0x945667, { n: 2, thisEcx: true, calleeClean: false }); // 94452a: call 0x945667
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 94452f: add esp, 8
        R.m.w32(((R.ebx + R.ebp * 4) | 0) >>> 0, (R.eax >>> 0)); // 944532: mov dword ptr [ebx + ebp*4], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 944535: test eax, eax
        if (!R.zf) { pc = 0x944551; continue; } // 944537: jne 0x944551
        pc = 0x944539; continue;
      case 0x944539:
        R.m.w32(((R.edi + 0x9c) | 0) >>> 0, 0x5500aaff); // 944539: mov dword ptr [edi + 0x9c], 0x5500aaff
        R.edi = (R.add((R.edi >>> 0), 0x10, 32)) | 0; // 944543: add edi, 0x10
        R.push(0x271e); // 944546: push 0x271e
        R.push((R.edi >>> 0)); // 94454b: push edi
        throw new Error('C++-undtagelse (0x94791c)'); // 94454c: call 0x94791c
        pc = 0x944551; continue;
      case 0x944551:
        R.sub(R.m.u32(((R.eax) | 0) >>> 0), 0xaa53c5aa, 32); // 944551: cmp dword ptr [eax], 0xaa53c5aa
        if (R.zf) { pc = 0x944571; continue; } // 944557: je 0x944571
        pc = 0x944559; continue;
      case 0x944559:
        R.m.w32(((R.edi + 0x9c) | 0) >>> 0, 0x5500aaff); // 944559: mov dword ptr [edi + 0x9c], 0x5500aaff
        R.edi = (R.add((R.edi >>> 0), 0x10, 32)) | 0; // 944563: add edi, 0x10
        R.push(0x2719); // 944566: push 0x2719
        R.push((R.edi >>> 0)); // 94456b: push edi
        throw new Error('C++-undtagelse (0x94791c)'); // 94456c: call 0x94791c
        pc = 0x944571; continue;
      case 0x944571:
        R.m.w32(((R.eax + 0x4) | 0) >>> 0, (R.esi >>> 0)); // 944571: mov dword ptr [eax + 4], esi
        R.m.w8(((R.eax + R.esi + 0x10) | 0) >>> 0, 0x5a); // 944574: mov byte ptr [eax + esi + 0x10], 0x5a
        R.m.w8(((R.eax + R.esi + 0x11) | 0) >>> 0, 0xf0); // 944579: mov byte ptr [eax + esi + 0x11], 0xf0
        R.ecx = (R.m.u32(((R.edi + 0x8) | 0) >>> 0)) | 0; // 94457e: mov ecx, dword ptr [edi + 8]
        R.sub((R.ebp >>> 0), (R.ecx >>> 0), 32); // 944581: cmp ebp, ecx
        if (R.cL) { pc = 0x94459d; continue; } // 944583: jl 0x94459d
        pc = 0x944585; continue;
      case 0x944585:
        R.m.w32(((R.edi + 0x9c) | 0) >>> 0, 0x5500aaff); // 944585: mov dword ptr [edi + 0x9c], 0x5500aaff
        R.edi = (R.add((R.edi >>> 0), 0x10, 32)) | 0; // 94458f: add edi, 0x10
        R.push(0x271f); // 944592: push 0x271f
        R.push((R.edi >>> 0)); // 944597: push edi
        throw new Error('C++-undtagelse (0x94791c)'); // 944598: call 0x94791c
        pc = 0x94459d; continue;
      case 0x94459d:
        R.edi = (R.pop()) | 0; // 94459d: pop edi
        R.esi = (R.pop()) | 0; // 94459e: pop esi
        R.ebp = (R.pop()) | 0; // 94459f: pop ebp
        R.eax = (R.add((R.eax >>> 0), 0x10, 32)) | 0; // 9445a0: add eax, 0x10
        R.ebx = (R.pop()) | 0; // 9445a3: pop ebx
        return R.ret(0); // 9445a4: ret 
      case 0x9445a5:
        R.m.w32(((R.edi + 0x9c) | 0) >>> 0, 0x5500aaff); // 9445a5: mov dword ptr [edi + 0x9c], 0x5500aaff
        R.edi = (R.add((R.edi >>> 0), 0x10, 32)) | 0; // 9445af: add edi, 0x10
        R.push(0x271d); // 9445b2: push 0x271d
        R.push((R.edi >>> 0)); // 9445b7: push edi
        throw new Error('C++-undtagelse (0x94791c)'); // 9445b8: call 0x94791c
        pc = 0x9445bd; continue;
      case 0x9445bd:
        R.edi = (R.pop()) | 0; // 9445bd: pop edi
        R.esi = (R.pop()) | 0; // 9445be: pop esi
        R.ebp = (R.pop()) | 0; // 9445bf: pop ebp
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 9445c0: xor eax, eax
        R.ebx = (R.pop()) | 0; // 9445c2: pop ebx
        return R.ret(0); // 9445c3: ret 
      default: throw new Error(`f_944480: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
