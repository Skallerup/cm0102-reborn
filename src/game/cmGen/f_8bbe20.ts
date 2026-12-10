// 0x8bbe20 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 68d040=0t, 839d90=0t, 8e5710=0t, 8e8540=0t, 944c94=1, 9452ca=1t, 9462bb=4c
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_8bbe20(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x8bbe20;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x8bbe20:
        R.push(0xffffffff); // 8bbe20: push -1
        R.push(0x9639e3); // 8bbe22: push 0x9639e3
        R.eax = (0) | 0; // 8bbe27: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 8bbe2d: push eax
        /* fs */ // 8bbe2e: mov dword ptr fs:[0], esp
        R.push((R.ecx >>> 0)); // 8bbe35: push ecx
        R.push((R.ebx >>> 0)); // 8bbe36: push ebx
        R.push((R.ebp >>> 0)); // 8bbe37: push ebp
        R.push((R.esi >>> 0)); // 8bbe38: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 8bbe39: mov esi, ecx
        R.push((R.edi >>> 0)); // 8bbe3b: push edi
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.esi >>> 0)); // 8bbe3c: mov dword ptr [esp + 0x10], esi
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8bbe40: mov eax, dword ptr [esi]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, 0x3); // 8bbe42: mov dword ptr [esp + 0x1c], 3
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8bbe4a: test eax, eax
        if (R.zf) { pc = 0x8bbe83; continue; } // 8bbe4c: je 0x8bbe83
        pc = 0x8bbe4e; continue;
      case 0x8bbe4e:
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8bbe4e: mov eax, dword ptr [esi + 4]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 8bbe51: xor ebx, ebx
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8bbe53: test eax, eax
        if (R.cLE) { pc = 0x8bbe78; continue; } // 8bbe55: jle 0x8bbe78
        pc = 0x8bbe57; continue;
      case 0x8bbe57:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8bbe57: mov eax, dword ptr [esi]
        R.edi = (R.m.u32(((R.eax + R.ebx * 4) | 0) >>> 0)) | 0; // 8bbe59: mov edi, dword ptr [eax + ebx*4]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 8bbe5c: test edi, edi
        if (R.zf) { pc = 0x8bbe70; continue; } // 8bbe5e: je 0x8bbe70
        pc = 0x8bbe60; continue;
      case 0x8bbe60:
        R.ecx = ((R.edi >>> 0)) | 0; // 8bbe60: mov ecx, edi
        R.call(0x8e5710, { n: 0, thisEcx: true, calleeClean: false }); // 8bbe62: call 0x8e5710
        R.push((R.edi >>> 0)); // 8bbe67: push edi
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 8bbe68: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8bbe6d: add esp, 4
        pc = 0x8bbe70; continue;
      case 0x8bbe70:
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8bbe70: mov eax, dword ptr [esi + 4]
        R.ebx = (R.incdec((R.ebx >>> 0), 1, 32)) | 0; // 8bbe73: inc ebx
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 8bbe74: cmp ebx, eax
        if (R.cL) { pc = 0x8bbe57; continue; } // 8bbe76: jl 0x8bbe57
        pc = 0x8bbe78; continue;
      case 0x8bbe78:
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8bbe78: mov ecx, dword ptr [esi]
        R.push((R.ecx >>> 0)); // 8bbe7a: push ecx
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 8bbe7b: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8bbe80: add esp, 4
        pc = 0x8bbe83; continue;
      case 0x8bbe83:
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 8bbe83: mov eax, dword ptr [esi + 0xc]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8bbe86: test eax, eax
        if (R.zf) { pc = 0x8bbec1; continue; } // 8bbe88: je 0x8bbec1
        pc = 0x8bbe8a; continue;
      case 0x8bbe8a:
        R.eax = (R.m.u32(((R.esi + 0x10) | 0) >>> 0)) | 0; // 8bbe8a: mov eax, dword ptr [esi + 0x10]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 8bbe8d: xor ebx, ebx
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8bbe8f: test eax, eax
        if (R.cLE) { pc = 0x8bbeb5; continue; } // 8bbe91: jle 0x8bbeb5
        pc = 0x8bbe93; continue;
      case 0x8bbe93:
        R.edx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 8bbe93: mov edx, dword ptr [esi + 0xc]
        R.edi = (R.m.u32(((R.edx + R.ebx * 4) | 0) >>> 0)) | 0; // 8bbe96: mov edi, dword ptr [edx + ebx*4]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 8bbe99: test edi, edi
        if (R.zf) { pc = 0x8bbead; continue; } // 8bbe9b: je 0x8bbead
        pc = 0x8bbe9d; continue;
      case 0x8bbe9d:
        R.ecx = ((R.edi >>> 0)) | 0; // 8bbe9d: mov ecx, edi
        R.call(0x8e5710, { n: 0, thisEcx: true, calleeClean: false }); // 8bbe9f: call 0x8e5710
        R.push((R.edi >>> 0)); // 8bbea4: push edi
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 8bbea5: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8bbeaa: add esp, 4
        pc = 0x8bbead; continue;
      case 0x8bbead:
        R.eax = (R.m.u32(((R.esi + 0x10) | 0) >>> 0)) | 0; // 8bbead: mov eax, dword ptr [esi + 0x10]
        R.ebx = (R.incdec((R.ebx >>> 0), 1, 32)) | 0; // 8bbeb0: inc ebx
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 8bbeb1: cmp ebx, eax
        if (R.cL) { pc = 0x8bbe93; continue; } // 8bbeb3: jl 0x8bbe93
        pc = 0x8bbeb5; continue;
      case 0x8bbeb5:
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 8bbeb5: mov eax, dword ptr [esi + 0xc]
        R.push((R.eax >>> 0)); // 8bbeb8: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 8bbeb9: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8bbebe: add esp, 4
        pc = 0x8bbec1; continue;
      case 0x8bbec1:
        R.eax = (R.m.u32(((R.esi + 0x862) | 0) >>> 0)) | 0; // 8bbec1: mov eax, dword ptr [esi + 0x862]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8bbec7: test eax, eax
        if (R.zf) { pc = 0x8bbed4; continue; } // 8bbec9: je 0x8bbed4
        pc = 0x8bbecb; continue;
      case 0x8bbecb:
        R.push((R.eax >>> 0)); // 8bbecb: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 8bbecc: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8bbed1: add esp, 4
        pc = 0x8bbed4; continue;
      case 0x8bbed4:
        R.edi = (R.m.u32(((R.esi + 0x856) | 0) >>> 0)) | 0; // 8bbed4: mov edi, dword ptr [esi + 0x856]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 8bbeda: test edi, edi
        if (R.zf) { pc = 0x8bbeee; continue; } // 8bbedc: je 0x8bbeee
        pc = 0x8bbede; continue;
      case 0x8bbede:
        R.ecx = ((R.edi >>> 0)) | 0; // 8bbede: mov ecx, edi
        R.call(0x839d90, { n: 0, thisEcx: true, calleeClean: false }); // 8bbee0: call 0x839d90
        R.push((R.edi >>> 0)); // 8bbee5: push edi
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 8bbee6: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8bbeeb: add esp, 4
        pc = 0x8bbeee; continue;
      case 0x8bbeee:
        R.eax = (R.m.u32(((R.esi + 0x86e) | 0) >>> 0)) | 0; // 8bbeee: mov eax, dword ptr [esi + 0x86e]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8bbef4: test eax, eax
        if (R.zf) { pc = 0x8bbf01; continue; } // 8bbef6: je 0x8bbf01
        pc = 0x8bbef8; continue;
      case 0x8bbef8:
        R.push((R.eax >>> 0)); // 8bbef8: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 8bbef9: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8bbefe: add esp, 4
        pc = 0x8bbf01; continue;
      case 0x8bbf01:
        R.eax = (R.m.u32(((R.esi + 0x91c) | 0) >>> 0)) | 0; // 8bbf01: mov eax, dword ptr [esi + 0x91c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8bbf07: test eax, eax
        if (R.zf) { pc = 0x8bbf14; continue; } // 8bbf09: je 0x8bbf14
        pc = 0x8bbf0b; continue;
      case 0x8bbf0b:
        R.push((R.eax >>> 0)); // 8bbf0b: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 8bbf0c: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8bbf11: add esp, 4
        pc = 0x8bbf14; continue;
      case 0x8bbf14:
        R.eax = (R.m.u32(((R.esi + 0x880) | 0) >>> 0)) | 0; // 8bbf14: mov eax, dword ptr [esi + 0x880]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8bbf1a: test eax, eax
        if (R.zf) { pc = 0x8bbf27; continue; } // 8bbf1c: je 0x8bbf27
        pc = 0x8bbf1e; continue;
      case 0x8bbf1e:
        R.push((R.eax >>> 0)); // 8bbf1e: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 8bbf1f: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8bbf24: add esp, 4
        pc = 0x8bbf27; continue;
      case 0x8bbf27:
        R.eax = (R.m.u32(((R.esi + 0x88c) | 0) >>> 0)) | 0; // 8bbf27: mov eax, dword ptr [esi + 0x88c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8bbf2d: test eax, eax
        if (R.zf) { pc = 0x8bbf3a; continue; } // 8bbf2f: je 0x8bbf3a
        pc = 0x8bbf31; continue;
      case 0x8bbf31:
        R.push((R.eax >>> 0)); // 8bbf31: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 8bbf32: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8bbf37: add esp, 4
        pc = 0x8bbf3a; continue;
      case 0x8bbf3a:
        R.eax = (R.m.u32(((R.esi + 0x898) | 0) >>> 0)) | 0; // 8bbf3a: mov eax, dword ptr [esi + 0x898]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8bbf40: test eax, eax
        if (R.zf) { pc = 0x8bbf4d; continue; } // 8bbf42: je 0x8bbf4d
        pc = 0x8bbf44; continue;
      case 0x8bbf44:
        R.push((R.eax >>> 0)); // 8bbf44: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 8bbf45: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8bbf4a: add esp, 4
        pc = 0x8bbf4d; continue;
      case 0x8bbf4d:
        R.eax = (R.m.u32(((R.esi + 0x920) | 0) >>> 0)) | 0; // 8bbf4d: mov eax, dword ptr [esi + 0x920]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8bbf53: test eax, eax
        if (R.zf) { pc = 0x8bbf60; continue; } // 8bbf55: je 0x8bbf60
        pc = 0x8bbf57; continue;
      case 0x8bbf57:
        R.push((R.eax >>> 0)); // 8bbf57: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 8bbf58: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8bbf5d: add esp, 4
        pc = 0x8bbf60; continue;
      case 0x8bbf60:
        R.ebx = (((R.esi + 0x8ac) | 0)) | 0; // 8bbf60: lea ebx, [esi + 0x8ac]
        R.ebp = (0x1c) | 0; // 8bbf66: mov ebp, 0x1c
        pc = 0x8bbf6b; continue;
      case 0x8bbf6b:
        R.edi = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 8bbf6b: mov edi, dword ptr [ebx]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 8bbf6d: test edi, edi
        if (R.zf) { pc = 0x8bbf81; continue; } // 8bbf6f: je 0x8bbf81
        pc = 0x8bbf71; continue;
      case 0x8bbf71:
        R.ecx = ((R.edi >>> 0)) | 0; // 8bbf71: mov ecx, edi
        R.call(0x8e8540, { n: 0, thisEcx: true, calleeClean: false }); // 8bbf73: call 0x8e8540
        R.push((R.edi >>> 0)); // 8bbf78: push edi
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 8bbf79: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8bbf7e: add esp, 4
        pc = 0x8bbf81; continue;
      case 0x8bbf81:
        R.ebx = (R.add((R.ebx >>> 0), 0x4, 32)) | 0; // 8bbf81: add ebx, 4
        R.ebp = (R.incdec((R.ebp >>> 0), -1, 32)) | 0; // 8bbf84: dec ebp
        if (!R.zf) { pc = 0x8bbf6b; continue; } // 8bbf85: jne 0x8bbf6b
        pc = 0x8bbf87; continue;
      case 0x8bbf87:
        R.eax = (R.m.u32(((R.esi + 0x8a4) | 0) >>> 0)) | 0; // 8bbf87: mov eax, dword ptr [esi + 0x8a4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8bbf8d: test eax, eax
        if (R.zf) { pc = 0x8bbf9a; continue; } // 8bbf8f: je 0x8bbf9a
        pc = 0x8bbf91; continue;
      case 0x8bbf91:
        R.push((R.eax >>> 0)); // 8bbf91: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 8bbf92: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8bbf97: add esp, 4
        pc = 0x8bbf9a; continue;
      case 0x8bbf9a:
        R.eax = (R.m.u32(((R.esi + 0x93a) | 0) >>> 0)) | 0; // 8bbf9a: mov eax, dword ptr [esi + 0x93a]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8bbfa0: test eax, eax
        if (R.zf) { pc = 0x8bbfad; continue; } // 8bbfa2: je 0x8bbfad
        pc = 0x8bbfa4; continue;
      case 0x8bbfa4:
        R.push((R.eax >>> 0)); // 8bbfa4: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 8bbfa5: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8bbfaa: add esp, 4
        pc = 0x8bbfad; continue;
      case 0x8bbfad:
        R.edi = (R.m.u32(((R.esi + 0x946) | 0) >>> 0)) | 0; // 8bbfad: mov edi, dword ptr [esi + 0x946]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 8bbfb3: test edi, edi
        if (R.zf) { pc = 0x8bbfc7; continue; } // 8bbfb5: je 0x8bbfc7
        pc = 0x8bbfb7; continue;
      case 0x8bbfb7:
        R.ecx = ((R.edi >>> 0)) | 0; // 8bbfb7: mov ecx, edi
        R.call(0x68d040, { n: 0, thisEcx: true, calleeClean: false }); // 8bbfb9: call 0x68d040
        R.push((R.edi >>> 0)); // 8bbfbe: push edi
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 8bbfbf: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8bbfc4: add esp, 4
        pc = 0x8bbfc7; continue;
      case 0x8bbfc7:
        R.ecx = (((R.esi + 0x92c) | 0)) | 0; // 8bbfc7: lea ecx, [esi + 0x92c]
        R.m.w8(((R.esp + 0x1c) | 0) >>> 0, 0x2); // 8bbfcd: mov byte ptr [esp + 0x1c], 2
        R.call(0x68d040, { n: 0, thisEcx: true, calleeClean: false }); // 8bbfd2: call 0x68d040
        R.ecx = (((R.esi + 0x872) | 0)) | 0; // 8bbfd7: lea ecx, [esi + 0x872]
        R.m.w8(((R.esp + 0x1c) | 0) >>> 0, 0x1); // 8bbfdd: mov byte ptr [esp + 0x1c], 1
        R.call(0x68d040, { n: 0, thisEcx: true, calleeClean: false }); // 8bbfe2: call 0x68d040
        R.push(0x68d040); // 8bbfe7: push 0x68d040
        R.push(0x96); // 8bbfec: push 0x96
        R.esi = (R.add((R.esi >>> 0), 0x18, 32)) | 0; // 8bbff1: add esi, 0x18
        R.push(0xe); // 8bbff4: push 0xe
        R.push((R.esi >>> 0)); // 8bbff6: push esi
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, 0xffffffff); // 8bbff7: mov dword ptr [esp + 0x2c], 0xffffffff
        R.call(0x9462bb, { n: 4, thisEcx: false, calleeClean: true }); // 8bbfff: call 0x9462bb
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 8bc004: mov ecx, dword ptr [esp + 0x14]
        R.edi = (R.pop()) | 0; // 8bc008: pop edi
        R.esi = (R.pop()) | 0; // 8bc009: pop esi
        R.ebp = (R.pop()) | 0; // 8bc00a: pop ebp
        R.ebx = (R.pop()) | 0; // 8bc00b: pop ebx
        /* fs */ // 8bc00c: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 8bc013: add esp, 0x10
        return R.ret(0); // 8bc016: ret 
      default: throw new Error(`f_8bbe20: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
