// 0x587220 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 547770=2, 62ed70=1tc, 77bbe0=2tc, 785790=2tc, 7861e0=2c, 8972c0=3tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_587220(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x587220;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x587220:
        R.eax = (0) | 0; // 587220: mov eax, dword ptr fs:[0]
        R.push(0xffffffff); // 587226: push -1
        R.push(0x958b3b); // 587228: push 0x958b3b
        R.push((R.eax >>> 0)); // 58722d: push eax
        /* fs */ // 58722e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0xe0, 32)) | 0; // 587235: sub esp, 0xe0
        R.push((R.esi >>> 0)); // 58723b: push esi
        R.esi = (R.m.u32(((R.esp + 0xf4) | 0) >>> 0)) | 0; // 58723c: mov esi, dword ptr [esp + 0xf4]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 587243: test esi, esi
        R.push((R.edi >>> 0)); // 587245: push edi
        if (R.zf) { pc = 0x587356; continue; } // 587246: je 0x587356
        pc = 0x58724c; continue;
      case 0x58724c:
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 58724c: mov eax, dword ptr [esi + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 58724f: test eax, eax
        if (R.zf) { pc = 0x587356; continue; } // 587251: je 0x587356
        pc = 0x587257; continue;
      case 0x587257:
        R.eax = (R.m.u32(((R.esi + 0x39) | 0) >>> 0)) | 0; // 587257: mov eax, dword ptr [esi + 0x39]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 58725a: test eax, eax
        if (R.zf) { pc = 0x587356; continue; } // 58725c: je 0x587356
        pc = 0x587262; continue;
      case 0x587262:
        R.edi = (R.m.u32(((R.esp + 0xfc) | 0) >>> 0)) | 0; // 587262: mov edi, dword ptr [esp + 0xfc]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 587269: test edi, edi
        if (R.zf) { pc = 0x587356; continue; } // 58726b: je 0x587356
        pc = 0x587271; continue;
      case 0x587271:
        R.push((R.ebx >>> 0)); // 587271: push ebx
        R.push(0x3); // 587272: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 587274: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 587279: add esp, 4
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 58727c: lea ecx, [esp + 0xc]
        R.ebx = ((R.eax >>> 0)) | 0; // 587280: mov ebx, eax
        R.push(0x0); // 587282: push 0
        R.push(0xfbd); // 587284: push 0xfbd
        R.call(0x77bbe0, { n: 2, thisEcx: true, calleeClean: true }); // 587289: call 0x77bbe0
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 58728e: mov eax, dword ptr [esi]
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 587290: lea ecx, [esp + 0xc]
        R.push((R.eax >>> 0)); // 587294: push eax
        R.push(0x0); // 587295: push 0
        R.m.w32(((R.esp + 0xfc) | 0) >>> 0, 0x0); // 587297: mov dword ptr [esp + 0xfc], 0
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 5872a2: call 0x785790
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 5872a7: mov ecx, dword ptr [esi + 4]
        R.edx = (R.m.u32(((R.ecx + 0x33) | 0) >>> 0)) | 0; // 5872aa: mov edx, dword ptr [ecx + 0x33]
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 5872ad: lea ecx, [esp + 0xc]
        R.push((R.edx >>> 0)); // 5872b1: push edx
        R.push(0x1); // 5872b2: push 1
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 5872b4: call 0x785790
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 5872b9: mov eax, dword ptr [esi + 8]
        R.ecx = (R.m.u32(((R.eax + 0x33) | 0) >>> 0)) | 0; // 5872bc: mov ecx, dword ptr [eax + 0x33]
        R.push((R.ecx >>> 0)); // 5872bf: push ecx
        R.push(0x2); // 5872c0: push 2
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 5872c2: lea ecx, [esp + 0x14]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 5872c6: call 0x785790
        R.edx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 5872cb: mov edx, dword ptr [esi + 0xc]
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 5872ce: lea ecx, [esp + 0xc]
        R.eax = (R.m.u32(((R.edx + 0x33) | 0) >>> 0)) | 0; // 5872d2: mov eax, dword ptr [edx + 0x33]
        R.push((R.eax >>> 0)); // 5872d5: push eax
        R.push(0x3); // 5872d6: push 3
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 5872d8: call 0x785790
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 5872dd: mov ecx, dword ptr [edi]
        R.push((R.ecx >>> 0)); // 5872df: push ecx
        R.push(0x4); // 5872e0: push 4
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 5872e2: lea ecx, [esp + 0x14]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 5872e6: call 0x785790
        R.edx = (R.m.u32(((R.esi + 0x39) | 0) >>> 0)) | 0; // 5872eb: mov edx, dword ptr [esi + 0x39]
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 5872ee: lea ecx, [esp + 0xc]
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 5872f2: mov eax, dword ptr [edx]
        R.push((R.eax >>> 0)); // 5872f4: push eax
        R.push(0x5); // 5872f5: push 5
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 5872f7: call 0x785790
        R.push((R.ebx >>> 0)); // 5872fc: push ebx
        R.push(0x6); // 5872fd: push 6
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 5872ff: lea ecx, [esp + 0x14]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 587303: call 0x785790
        R.push(0xae2c90); // 587308: push 0xae2c90
        R.push((R.edi >>> 0)); // 58730d: push edi
        R.call(0x547770, { n: 2, thisEcx: false, calleeClean: false }); // 58730e: call 0x547770
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 587313: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 587316: test eax, eax
        R.ebx = (R.pop()) | 0; // 587318: pop ebx
        if (R.zf) { pc = 0x587356; continue; } // 587319: je 0x587356
        pc = 0x58731b; continue;
      case 0x58731b:
        R.ecx = (R.m.u32(((0xb63d28) | 0) >>> 0)) | 0; // 58731b: mov ecx, dword ptr [0xb63d28]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 587321: test ecx, ecx
        if (R.zf) { pc = 0x58732f; continue; } // 587323: je 0x58732f
        pc = 0x587325; continue;
      case 0x587325:
        R.push((R.esi >>> 0)); // 587325: push esi
        R.call(0x62ed70, { n: 1, thisEcx: true, calleeClean: true }); // 587326: call 0x62ed70
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 58732b: test eax, eax
        if (!R.zf) { pc = 0x587356; continue; } // 58732d: jne 0x587356
        pc = 0x58732f; continue;
      case 0x58732f:
        R.ecx = (R.m.u32(((0xde1d08) | 0) >>> 0)) | 0; // 58732f: mov ecx, dword ptr [0xde1d08]
        R.push(0x0); // 587335: push 0
        R.push((R.esi >>> 0)); // 587337: push esi
        R.push((R.edi >>> 0)); // 587338: push edi
        R.call(0x8972c0, { n: 3, thisEcx: true, calleeClean: true }); // 587339: call 0x8972c0
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 58733e: cmp al, 0xff
        if (R.cLE) { pc = 0x587356; continue; } // 587340: jle 0x587356
        pc = 0x587342; continue;
      case 0x587342:
        R.ecx = (R.m.u32(((R.esi + 0x39) | 0) >>> 0)) | 0; // 587342: mov ecx, dword ptr [esi + 0x39]
        R.edx = (((R.esp + 0x8) | 0)) | 0; // 587345: lea edx, [esp + 8]
        R.push((R.ecx >>> 0)); // 587349: push ecx
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 58734a: mov ecx, dword ptr [0xb7431c]
        R.push((R.edx >>> 0)); // 587350: push edx
        R.call(0x7861e0, { n: 2, thisEcx: false, calleeClean: true }); // 587351: call 0x7861e0
        pc = 0x587356; continue;
      case 0x587356:
        R.ecx = (R.m.u32(((R.esp + 0xe8) | 0) >>> 0)) | 0; // 587356: mov ecx, dword ptr [esp + 0xe8]
        R.edi = (R.pop()) | 0; // 58735d: pop edi
        R.esi = (R.pop()) | 0; // 58735e: pop esi
        /* fs */ // 58735f: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0xec, 32)) | 0; // 587366: add esp, 0xec
        return R.ret(0); // 58736c: ret 
      default: throw new Error(`f_587220: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
