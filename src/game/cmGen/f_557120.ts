// 0x557120 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 556e90=3tc, 68d020=0t, 68d040=9t, 68d0d0=2tc, 68d1b0=0t, 946464=5
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_557120(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x557120;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x557120:
        R.push(0xffffffff); // 557120: push -1
        R.push(0x957cc8); // 557122: push 0x957cc8
        R.eax = (0) | 0; // 557127: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 55712d: push eax
        /* fs */ // 55712e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x18, 32)) | 0; // 557135: sub esp, 0x18
        R.push((R.ebx >>> 0)); // 557138: push ebx
        R.ebx = ((R.ecx >>> 0)) | 0; // 557139: mov ebx, ecx
        R.push((R.esi >>> 0)); // 55713b: push esi
        R.push((R.edi >>> 0)); // 55713c: push edi
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 55713d: lea ecx, [esp + 0x14]
        R.call(0x68d020, { n: 0, thisEcx: true, calleeClean: false }); // 557141: call 0x68d020
        R.eax = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 557146: mov eax, dword ptr [esp + 0x34]
        R.edi = (R.logic((R.edi >>> 0) | 0xffffffff, 32)) | 0; // 55714a: or edi, 0xffffffff
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.edi >>> 0)); // 55714d: mov dword ptr [esp + 0xc], edi
        R.push(0x55e5f0); // 557151: push 0x55e5f0
        R.ecx = (R.m.u32(((R.eax + 0x53) | 0) >>> 0)) | 0; // 557156: mov ecx, dword ptr [eax + 0x53]
        R.push(0x8); // 557159: push 8
        R.eax = (((R.m.u16(((R.ebx + 0x12) | 0) >>> 0)) << 16 >> 16)) | 0; // 55715b: movsx eax, word ptr [ebx + 0x12]
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 55715f: mov edx, dword ptr [ecx]
        R.ecx = (R.m.u32(((R.ebx + 0xc) | 0) >>> 0)) | 0; // 557161: mov ecx, dword ptr [ebx + 0xc]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edx >>> 0)); // 557164: mov dword ptr [esp + 0x18], edx
        R.push((R.eax >>> 0)); // 557168: push eax
        R.edx = (((R.esp + 0x18) | 0)) | 0; // 557169: lea edx, [esp + 0x18]
        R.push((R.ecx >>> 0)); // 55716d: push ecx
        R.push((R.edx >>> 0)); // 55716e: push edx
        R.m.w32(((R.esp + 0x40) | 0) >>> 0, 0x0); // 55716f: mov dword ptr [esp + 0x40], 0
        R.call(0x946464, { n: 5, thisEcx: false, calleeClean: false }); // 557177: call 0x946464
        R.esi = ((R.eax >>> 0)) | 0; // 55717c: mov esi, eax
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 55717e: add esp, 0x14
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 557181: test esi, esi
        if (!R.zf) { pc = 0x55718e; continue; } // 557183: jne 0x55718e
        pc = 0x557185; continue;
      case 0x557185:
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.edi >>> 0)); // 557185: mov dword ptr [esp + 0x2c], edi
        pc = 0x557255; continue; // 557189: jmp 0x557255
      case 0x55718e:
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 55718e: mov ecx, dword ptr [esp + 0x10]
        R.edi = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 557192: mov edi, dword ptr [esp + 0xc]
        R.push((R.ebp >>> 0)); // 557196: push ebp
        R.ebp = (R.m.u32(((R.ebx + 0xc) | 0) >>> 0)) | 0; // 557197: mov ebp, dword ptr [ebx + 0xc]
        R.sub((R.esi >>> 0), (R.ebp >>> 0), 32); // 55719a: cmp esi, ebp
        if (R.cBE) { pc = 0x5571c9; continue; } // 55719c: jbe 0x5571c9
        pc = 0x55719e; continue;
      case 0x55719e:
        R.edx = (R.m.u32(((R.esi + -0x4) | 0) >>> 0)) | 0; // 55719e: mov edx, dword ptr [esi - 4]
        R.esi = (R.sub((R.esi >>> 0), 0x8, 32)) | 0; // 5571a1: sub esi, 8
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 5571a4: cmp ecx, edx
        if (R.zf) { pc = 0x5571ac; continue; } // 5571a6: je 0x5571ac
        pc = 0x5571a8; continue;
      case 0x5571a8:
        R.eax = ((R.ecx >>> 0)) | 0; // 5571a8: mov eax, ecx
        pc = 0x5571ba; continue; // 5571aa: jmp 0x5571ba
      case 0x5571ac:
        R.sub((R.edi >>> 0), 0xffffffff, 32); // 5571ac: cmp edi, -1
        if (R.zf) { pc = 0x5571c0; continue; } // 5571af: je 0x5571c0
        pc = 0x5571b1; continue;
      case 0x5571b1:
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5571b1: mov edx, dword ptr [esi]
        R.sub((R.edx >>> 0), 0xffffffff, 32); // 5571b3: cmp edx, -1
        if (R.zf) { pc = 0x5571c0; continue; } // 5571b6: je 0x5571c0
        pc = 0x5571b8; continue;
      case 0x5571b8:
        R.eax = ((R.edi >>> 0)) | 0; // 5571b8: mov eax, edi
        pc = 0x5571ba; continue;
      case 0x5571ba:
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 5571ba: sub eax, edx
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5571bc: test eax, eax
        if (!R.zf) { pc = 0x5571c6; continue; } // 5571be: jne 0x5571c6
        pc = 0x5571c0; continue;
      case 0x5571c0:
        R.sub((R.esi >>> 0), (R.ebp >>> 0), 32); // 5571c0: cmp esi, ebp
        if (!R.cBE) { pc = 0x55719e; continue; } // 5571c2: ja 0x55719e
        pc = 0x5571c4; continue;
      case 0x5571c4:
        pc = 0x5571c9; continue; // 5571c4: jmp 0x5571c9
      case 0x5571c6:
        R.esi = (R.add((R.esi >>> 0), 0x8, 32)) | 0; // 5571c6: add esi, 8
        pc = 0x5571c9; continue;
      case 0x5571c9:
        R.eax = (((R.m.u16(((R.ebx + 0x12) | 0) >>> 0)) << 16 >> 16)) | 0; // 5571c9: movsx eax, word ptr [ebx + 0x12]
        R.edx = (((R.ebp + R.eax * 8 + -0x8) | 0)) | 0; // 5571cd: lea edx, [ebp + eax*8 - 8]
        R.ebp = (R.pop()) | 0; // 5571d1: pop ebp
        R.sub((R.esi >>> 0), (R.edx >>> 0), 32); // 5571d2: cmp esi, edx
        if (!R.cBE) { pc = 0x55721d; continue; } // 5571d4: ja 0x55721d
        pc = 0x5571d6; continue;
      case 0x5571d6:
        pc = 0x5571e0; continue; // 5571d6: jmp 0x5571e0
      case 0x5571d8:
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5571d8: mov ecx, dword ptr [esp + 0x10]
        R.edi = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 5571dc: mov edi, dword ptr [esp + 0xc]
        pc = 0x5571e0; continue;
      case 0x5571e0:
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 5571e0: mov eax, dword ptr [esi + 4]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 5571e3: cmp ecx, eax
        if (R.zf) { pc = 0x5571eb; continue; } // 5571e5: je 0x5571eb
        pc = 0x5571e7; continue;
      case 0x5571e7:
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 5571e7: sub ecx, eax
        pc = 0x5571fb; continue; // 5571e9: jmp 0x5571fb
      case 0x5571eb:
        R.sub((R.edi >>> 0), 0xffffffff, 32); // 5571eb: cmp edi, -1
        if (R.zf) { pc = 0x5571ff; continue; } // 5571ee: je 0x5571ff
        pc = 0x5571f0; continue;
      case 0x5571f0:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5571f0: mov eax, dword ptr [esi]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 5571f2: cmp eax, -1
        if (R.zf) { pc = 0x5571ff; continue; } // 5571f5: je 0x5571ff
        pc = 0x5571f7; continue;
      case 0x5571f7:
        R.edi = (R.sub((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 5571f7: sub edi, eax
        R.ecx = ((R.edi >>> 0)) | 0; // 5571f9: mov ecx, edi
        pc = 0x5571fb; continue;
      case 0x5571fb:
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 5571fb: test ecx, ecx
        if (!R.zf) { pc = 0x55721d; continue; } // 5571fd: jne 0x55721d
        pc = 0x5571ff; continue;
      case 0x5571ff:
        R.push(0x4); // 5571ff: push 4
        R.push((R.esi >>> 0)); // 557201: push esi
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 557202: lea ecx, [esp + 0x1c]
        R.call(0x68d0d0, { n: 2, thisEcx: true, calleeClean: true }); // 557206: call 0x68d0d0
        R.eax = (((R.m.u16(((R.ebx + 0x12) | 0) >>> 0)) << 16 >> 16)) | 0; // 55720b: movsx eax, word ptr [ebx + 0x12]
        R.ecx = (R.m.u32(((R.ebx + 0xc) | 0) >>> 0)) | 0; // 55720f: mov ecx, dword ptr [ebx + 0xc]
        R.esi = (R.add((R.esi >>> 0), 0x8, 32)) | 0; // 557212: add esi, 8
        R.edx = (((R.ecx + R.eax * 8 + -0x8) | 0)) | 0; // 557215: lea edx, [ecx + eax*8 - 8]
        R.sub((R.esi >>> 0), (R.edx >>> 0), 32); // 557219: cmp esi, edx
        if (R.cBE) { pc = 0x5571d8; continue; } // 55721b: jbe 0x5571d8
        pc = 0x55721d; continue;
      case 0x55721d:
        R.eax = (R.m.u32(((R.esp + 0x16) | 0) >>> 0)) | 0; // 55721d: mov eax, dword ptr [esp + 0x16]
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 557221: lea ecx, [esp + 0x14]
        R.m.w32(((R.esp + 0x1e) | 0) >>> 0, (R.eax >>> 0)); // 557225: mov dword ptr [esp + 0x1e], eax
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 557229: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 55722e: test eax, eax
        if (R.zf) { pc = 0x55724d; continue; } // 557230: je 0x55724d
        pc = 0x557232; continue;
      case 0x557232:
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 557232: mov ecx, dword ptr [eax]
        R.push(0x1); // 557234: push 1
        R.push(0x0); // 557236: push 0
        R.push((R.ecx >>> 0)); // 557238: push ecx
        R.ecx = ((R.ebx >>> 0)) | 0; // 557239: mov ecx, ebx
        R.call(0x556e90, { n: 3, thisEcx: true, calleeClean: true }); // 55723b: call 0x556e90
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 557240: lea ecx, [esp + 0x14]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 557244: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 557249: test eax, eax
        if (!R.zf) { pc = 0x557232; continue; } // 55724b: jne 0x557232
        pc = 0x55724d; continue;
      case 0x55724d:
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, 0xffffffff); // 55724d: mov dword ptr [esp + 0x2c], 0xffffffff
        pc = 0x557255; continue;
      case 0x557255:
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 557255: lea ecx, [esp + 0x14]
        R.call(0x68d040, { n: 9, thisEcx: true, calleeClean: false }); // 557259: call 0x68d040
        R.ecx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 55725e: mov ecx, dword ptr [esp + 0x24]
        R.edi = (R.pop()) | 0; // 557262: pop edi
        R.esi = (R.pop()) | 0; // 557263: pop esi
        R.ebx = (R.pop()) | 0; // 557264: pop ebx
        /* fs */ // 557265: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 55726c: add esp, 0x24
        return R.ret(1); // 55726f: ret 4
      default: throw new Error(`f_557120: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
