// 0x53e140 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 53e2e0=7t, 53e990=5, 5e8290=9, 6005e0=2c, 600740=2tc, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_53e140(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x53e140;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x53e140:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 53e140: mov eax, dword ptr [esp + 0x10]
        R.esp = (R.sub((R.esp >>> 0), 0x208, 32)) | 0; // 53e144: sub esp, 0x208
        R.push((R.esi >>> 0)); // 53e14a: push esi
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 53e14b: xor esi, esi
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 53e14d: cmp eax, esi
        if (R.zf) { pc = 0x53e272; continue; } // 53e14f: je 0x53e272
        pc = 0x53e155; continue;
      case 0x53e155:
        R.sub(R.m.u16(((R.esp + 0x220) | 0) >>> 0), 0x69, 16); // 53e155: cmp word ptr [esp + 0x220], 0x69
        if (R.cL) { pc = 0x53e272; continue; } // 53e15e: jl 0x53e272
        pc = 0x53e164; continue;
      case 0x53e164:
        R.push((R.ebx >>> 0)); // 53e164: push ebx
        R.push((R.ebp >>> 0)); // 53e165: push ebp
        R.ebp = (R.m.u32(((R.esp + 0x218) | 0) >>> 0)) | 0; // 53e166: mov ebp, dword ptr [esp + 0x218]
        R.push((R.edi >>> 0)); // 53e16d: push edi
        R.sub((R.ebp >>> 0), 0xffffffff, 32); // 53e16e: cmp ebp, -1
        if (R.cLE) { pc = 0x53e189; continue; } // 53e171: jle 0x53e189
        pc = 0x53e173; continue;
      case 0x53e173:
        R.ecx = (R.m.u32(((0xae23f0) | 0) >>> 0)) | 0; // 53e173: mov ecx, dword ptr [0xae23f0]
        R.eax = (((R.ebp + R.ebp * 2) | 0)) | 0; // 53e179: lea eax, [ebp + ebp*2]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 53e17d: lea eax, [eax + eax*4]
        R.edx = (((R.ecx + R.eax * 4) | 0)) | 0; // 53e180: lea edx, [ecx + eax*4]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edx >>> 0)); // 53e183: mov dword ptr [esp + 0x10], edx
        pc = 0x53e18d; continue; // 53e187: jmp 0x53e18d
      case 0x53e189:
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.esi >>> 0)); // 53e189: mov dword ptr [esp + 0x10], esi
        pc = 0x53e18d; continue;
      case 0x53e18d:
        R.ebx = (R.m.u32(((R.esp + 0x220) | 0) >>> 0)) | 0; // 53e18d: mov ebx, dword ptr [esp + 0x220]
        R.sub((R.ebx >>> 0), 0xffffffff, 32); // 53e194: cmp ebx, -1
        if (R.cLE) { pc = 0x53e1ae; continue; } // 53e197: jle 0x53e1ae
        pc = 0x53e199; continue;
      case 0x53e199:
        R.ecx = (R.m.u32(((0xae23f4) | 0) >>> 0)) | 0; // 53e199: mov ecx, dword ptr [0xae23f4]
        R.eax = (((R.ebx + R.ebx * 2) | 0)) | 0; // 53e19f: lea eax, [ebx + ebx*2]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 53e1a2: lea eax, [eax + eax*4]
        R.edx = (((R.ecx + R.eax * 4) | 0)) | 0; // 53e1a5: lea edx, [ecx + eax*4]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edx >>> 0)); // 53e1a8: mov dword ptr [esp + 0x14], edx
        pc = 0x53e1b2; continue; // 53e1ac: jmp 0x53e1b2
      case 0x53e1ae:
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.esi >>> 0)); // 53e1ae: mov dword ptr [esp + 0x14], esi
        pc = 0x53e1b2; continue;
      case 0x53e1b2:
        R.eax = (R.m.u32(((R.esp + 0x234) | 0) >>> 0)) | 0; // 53e1b2: mov eax, dword ptr [esp + 0x234]
        R.edi = (R.m.u32(((R.esp + 0x224) | 0) >>> 0)) | 0; // 53e1b9: mov edi, dword ptr [esp + 0x224]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 53e1c0: cmp eax, -1
        if (R.cLE) { pc = 0x53e222; continue; } // 53e1c3: jle 0x53e222
        pc = 0x53e1c5; continue;
      case 0x53e1c5:
        R.ecx = (R.m.u32(((0xb63c98) | 0) >>> 0)) | 0; // 53e1c5: mov ecx, dword ptr [0xb63c98]
        R.sub((R.ecx >>> 0), (R.esi >>> 0), 32); // 53e1cb: cmp ecx, esi
        if (R.zf) { pc = 0x53e222; continue; } // 53e1cd: je 0x53e222
        pc = 0x53e1cf; continue;
      case 0x53e1cf:
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 53e1cf: lea edx, [eax + eax*4]
        R.push(0x0); // 53e1d2: push 0
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 53e1d4: lea eax, [eax + edx*2]
        R.esi = (((R.eax + R.eax * 4) | 0)) | 0; // 53e1d7: lea esi, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 53e1da: mov eax, dword ptr [0xae23bc]
        R.esi = (R.shl((R.esi >>> 0), 0x1, 32)) | 0; // 53e1df: shl esi, 1
        R.edx = (((R.esi + R.eax) | 0)) | 0; // 53e1e1: lea edx, [esi + eax]
        R.push((R.edx >>> 0)); // 53e1e4: push edx
        R.call(0x600740, { n: 2, thisEcx: true, calleeClean: true }); // 53e1e5: call 0x600740
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 53e1ea: test eax, eax
        if (R.zf) { pc = 0x53e220; continue; } // 53e1ec: je 0x53e220
        pc = 0x53e1ee; continue;
      case 0x53e1ee:
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 53e1ee: mov eax, dword ptr [0xae23bc]
        R.push(0x0); // 53e1f3: push 0
        R.push((R.edi >>> 0)); // 53e1f5: push edi
        R.push((R.ebx >>> 0)); // 53e1f6: push ebx
        R.ecx = (((R.esi + R.eax) | 0)) | 0; // 53e1f7: lea ecx, [esi + eax]
        R.push((R.ebp >>> 0)); // 53e1fa: push ebp
        R.push((R.ecx >>> 0)); // 53e1fb: push ecx
        R.call(0x53e990, { n: 5, thisEcx: false, calleeClean: false }); // 53e1fc: call 0x53e990
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 53e201: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 53e204: test eax, eax
        if (R.zf) { pc = 0x53e220; continue; } // 53e206: je 0x53e220
        pc = 0x53e208; continue;
      case 0x53e208:
        R.edx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 53e208: mov edx, dword ptr [0xae23bc]
        R.ecx = (R.m.u32(((0xb63c98) | 0) >>> 0)) | 0; // 53e20e: mov ecx, dword ptr [0xb63c98]
        R.esi = (R.add((R.esi >>> 0), (R.edx >>> 0), 32)) | 0; // 53e214: add esi, edx
        R.push(0x0); // 53e216: push 0
        R.push((R.esi >>> 0)); // 53e218: push esi
        R.call(0x6005e0, { n: 2, thisEcx: false, calleeClean: true }); // 53e219: call 0x6005e0
        pc = 0x53e23a; continue; // 53e21e: jmp 0x53e23a
      case 0x53e220:
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 53e220: xor esi, esi
        pc = 0x53e222; continue;
      case 0x53e222:
        R.sub((R.edi >>> 0), 0xffffffff, 32); // 53e222: cmp edi, -1
        if (R.cLE) { pc = 0x53e238; continue; } // 53e225: jle 0x53e238
        pc = 0x53e227; continue;
      case 0x53e227:
        R.ecx = (R.m.u32(((0xae23f8) | 0) >>> 0)) | 0; // 53e227: mov ecx, dword ptr [0xae23f8]
        R.eax = (((R.edi + R.edi * 2) | 0)) | 0; // 53e22d: lea eax, [edi + edi*2]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 53e230: lea eax, [eax + eax*4]
        R.eax = (((R.ecx + R.eax * 4) | 0)) | 0; // 53e233: lea eax, [ecx + eax*4]
        pc = 0x53e23a; continue; // 53e236: jmp 0x53e23a
      case 0x53e238:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 53e238: xor eax, eax
        pc = 0x53e23a; continue;
      case 0x53e23a:
        R.edx = (R.m.u32(((R.esp + 0x230) | 0) >>> 0)) | 0; // 53e23a: mov edx, dword ptr [esp + 0x230]
        R.ecx = (R.m.u32(((R.esp + 0x22c) | 0) >>> 0)) | 0; // 53e241: mov ecx, dword ptr [esp + 0x22c]
        R.push(0xffffffff); // 53e248: push -1
        R.push((R.edx >>> 0)); // 53e24a: push edx
        R.edx = (R.m.u32(((R.esp + 0x230) | 0) >>> 0)) | 0; // 53e24b: mov edx, dword ptr [esp + 0x230]
        R.push((R.ecx >>> 0)); // 53e252: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 53e253: mov ecx, dword ptr [esp + 0x1c]
        R.push((R.edx >>> 0)); // 53e257: push edx
        R.push((R.eax >>> 0)); // 53e258: push eax
        R.eax = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 53e259: mov eax, dword ptr [esp + 0x28]
        R.push((R.eax >>> 0)); // 53e25d: push eax
        R.push((R.ecx >>> 0)); // 53e25e: push ecx
        R.call(0x53e2e0, { n: 7, thisEcx: true, calleeClean: false }); // 53e25f: call 0x53e2e0
        R.esp = (R.add((R.esp >>> 0), 0x1c, 32)) | 0; // 53e264: add esp, 0x1c
        R.edi = (R.pop()) | 0; // 53e267: pop edi
        R.ebp = (R.pop()) | 0; // 53e268: pop ebp
        R.ebx = (R.pop()) | 0; // 53e269: pop ebx
        R.esi = (R.pop()) | 0; // 53e26a: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x208, 32)) | 0; // 53e26b: add esp, 0x208
        return R.ret(0); // 53e271: ret 
      case 0x53e272:
        R.edx = (((R.esp + 0xc) | 0)) | 0; // 53e272: lea edx, [esp + 0xc]
        R.eax = (((R.esp + 0x10c) | 0)) | 0; // 53e276: lea eax, [esp + 0x10c]
        R.push((R.edx >>> 0)); // 53e27d: push edx
        R.push((R.eax >>> 0)); // 53e27e: push eax
        R.push((R.esi >>> 0)); // 53e27f: push esi
        R.push((R.esi >>> 0)); // 53e280: push esi
        R.push(0x9b5ac8); // 53e281: push 0x9b5ac8
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 53e286: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 53e28b: add esp, 0x14
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 53e28e: lea ecx, [esp + 0xc]
        R.edx = (((R.esp + 0x10c) | 0)) | 0; // 53e292: lea edx, [esp + 0x10c]
        R.push(0x3cd7); // 53e299: push 0x3cd7
        R.push((R.ecx >>> 0)); // 53e29e: push ecx
        R.push((R.edx >>> 0)); // 53e29f: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 53e2a0: call 0x90d130
        R.push((R.eax >>> 0)); // 53e2a5: push eax
        R.push(0x9870e8); // 53e2a6: push 0x9870e8
        R.push(0xae24d0); // 53e2ab: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 53e2b0: call 0x944c9f
        R.push((R.esi >>> 0)); // 53e2b5: push esi
        R.push(0xae24d0); // 53e2b6: push 0xae24d0
        R.push(0x9870e0); // 53e2bb: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 53e2c0: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 53e2c5: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.esi >>> 0)); // 53e2c8: mov dword ptr [0xb67a34], esi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 53e2ce: xor eax, eax
        R.esi = (R.pop()) | 0; // 53e2d0: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x208, 32)) | 0; // 53e2d1: add esp, 0x208
        return R.ret(0); // 53e2d7: ret 
      default: throw new Error(`f_53e140: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
