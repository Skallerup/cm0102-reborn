// 0x5481a0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE, type X86 } from './x86';

// (delt af scripts/split-cmgen.py)
const AD = new Int32Array([0x5481a0, 0x5481ab, 0x5481ad, 0x5481b4, 0x5481b8, 0x5481be, 0x5481c5, 0x5481d0, 0x5481dc, 0x5481e1, 0x5481e7, 0x5481f1, 0x5481f4, 0x5481fa, 0x5481fd, 0x548209, 0x54820b, 0x548217, 0x548219, 0x548225, 0x548227, 0x548233, 0x548235, 0x54823d, 0x54823f, 0x548247, 0x54824d, 0x548251, 0x548257, 0x54825d, 0x548263, 0x548266, 0x54826a, 0x548274, 0x54827c, 0x548282, 0x54828a, 0x548290, 0x548298, 0x5482a0, 0x5482a8, 0x5482ac, 0x5482b4, 0x5482b8, 0x5482c2, 0x5482c7, 0x5482ce, 0x5482d5, 0x5482dc, 0x5482e4, 0x5482e9]);
const CH = new Uint8Array([0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3]);
function f_5481a0_0(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 0: // 5481a0
        R.push((R.ecx >>> 0)); // 5481a0: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 5481a1: mov ecx, dword ptr [esp + 8]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5481a5: xor eax, eax
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 5481a7: test ecx, ecx
        if (!R.zf) { pc = 2; continue; } // 5481a9: jne 0x5481ad
        pc = 1; continue;
      case 1: // 5481ab
        R.ecx = (R.pop()) | 0; // 5481ab: pop ecx
        R.rv = R.ret(0); return -1; // 5481ac: ret 
      case 2: // 5481ad
        R.ecx = (R.m.u32(((R.ecx + 0x61) | 0) >>> 0)) | 0; // 5481ad: mov ecx, dword ptr [ecx + 0x61]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 5481b0: test ecx, ecx
        if (!R.zf) { pc = 4; continue; } // 5481b2: jne 0x5481b8
        pc = 3; continue;
      case 3: // 5481b4
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5481b4: xor eax, eax
        R.ecx = (R.pop()) | 0; // 5481b6: pop ecx
        R.rv = R.ret(0); return -1; // 5481b7: ret 
      case 4: // 5481b8
        R.sub(R.m.u8(((R.ecx + 0xf) | 0) >>> 0), 0x14, 8); // 5481b8: cmp byte ptr [ecx + 0xf], 0x14
        if (!R.zf) { pc = 6; continue; } // 5481bc: jne 0x5481c5
        pc = 5; continue;
      case 5: // 5481be
        R.eax = (0x1) | 0; // 5481be: mov eax, 1
        R.ecx = (R.pop()) | 0; // 5481c3: pop ecx
        R.rv = R.ret(0); return -1; // 5481c4: ret 
      case 6: // 5481c5
        R.push((R.ebx >>> 0)); // 5481c5: push ebx
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5481c6: mov bl, byte ptr [ecx + 0x18]
        R.sub(((R.ebx >>> 0) & 0xff), 0x14, 8); // 5481c9: cmp bl, 0x14
        R.edx = ((R.edx & 0xffffff00) | (((0xa) & 0xff) << 0)) | 0; // 5481cc: mov dl, 0xa
        if (!R.zf) { pc = 9; continue; } // 5481ce: jne 0x5481e1
        pc = 7; continue;
      case 7: // 5481d0
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5481d0: mov bl, byte ptr [ecx + 0x19]
        R.eax = (0x80) | 0; // 5481d3: mov eax, 0x80
        R.sub(((R.ebx >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8); // 5481d8: cmp bl, dl
        if (R.cLE) { pc = 9; continue; } // 5481da: jle 0x5481e1
        pc = 8; continue;
      case 8: // 5481dc
        R.eax = (0x180) | 0; // 5481dc: mov eax, 0x180
        pc = 9; continue;
      case 9: // 5481e1
        R.sub(R.m.u8(((R.ecx + 0x17) | 0) >>> 0), 0x14, 8); // 5481e1: cmp byte ptr [ecx + 0x17], 0x14
        if (!R.zf) { pc = 12; continue; } // 5481e5: jne 0x5481f4
        pc = 10; continue;
      case 10: // 5481e7
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5481e7: mov bl, byte ptr [ecx + 0x19]
        R.eax = ((R.eax & 0xffff00ff) | (((R.logic(((R.eax >>> 8) & 0xff) | 0x8, 8)) & 0xff) << 8)) | 0; // 5481ea: or ah, 8
        R.sub(((R.ebx >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8); // 5481ed: cmp bl, dl
        if (R.cLE) { pc = 12; continue; } // 5481ef: jle 0x5481f4
        pc = 11; continue;
      case 11: // 5481f1
        R.eax = ((R.eax & 0xffff00ff) | (((R.logic(((R.eax >>> 8) & 0xff) | 0x4, 8)) & 0xff) << 8)) | 0; // 5481f1: or ah, 4
        pc = 12; continue;
      case 12: // 5481f4
        R.sub(R.m.u8(((R.ecx + 0x19) | 0) >>> 0), 0x14, 8); // 5481f4: cmp byte ptr [ecx + 0x19], 0x14
        if (!R.zf) { pc = 14; continue; } // 5481f8: jne 0x5481fd
        pc = 13; continue;
      default: return pc;
    }
  }
}
function f_5481a0_1(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 13: // 5481fa
        R.eax = ((R.eax & 0xffff00ff) | (((R.logic(((R.eax >>> 8) & 0xff) | 0x7, 8)) & 0xff) << 8)) | 0; // 5481fa: or ah, 7
        pc = 14; continue;
      case 14: // 5481fd
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x10) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5481fd: mov dl, byte ptr [ecx + 0x10]
        R.sub(((R.edx >>> 0) & 0xff), 0x14, 8); // 548200: cmp dl, 0x14
        R.m.w8(((R.esp + 0x6) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 548203: mov byte ptr [esp + 6], dl
        if (!R.zf) { pc = 16; continue; } // 548207: jne 0x54820b
        pc = 15; continue;
      case 15: // 548209
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) | 0x2, 8)) & 0xff) << 0)) | 0; // 548209: or al, 2
        pc = 16; continue;
      case 16: // 54820b
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 54820b: mov dl, byte ptr [ecx + 0x11]
        R.sub(((R.edx >>> 0) & 0xff), 0x14, 8); // 54820e: cmp dl, 0x14
        R.m.w8(((R.esp + 0x5) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 548211: mov byte ptr [esp + 5], dl
        if (!R.zf) { pc = 18; continue; } // 548215: jne 0x548219
        pc = 17; continue;
      case 17: // 548217
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) | 0x4, 8)) & 0xff) << 0)) | 0; // 548217: or al, 4
        pc = 18; continue;
      case 18: // 548219
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 548219: mov dl, byte ptr [ecx + 0x12]
        R.sub(((R.edx >>> 0) & 0xff), 0x14, 8); // 54821c: cmp dl, 0x14
        R.m.w8(((R.esp + 0xc) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 54821f: mov byte ptr [esp + 0xc], dl
        if (!R.zf) { pc = 20; continue; } // 548223: jne 0x548227
        pc = 19; continue;
      case 19: // 548225
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) | 0x18, 8)) & 0xff) << 0)) | 0; // 548225: or al, 0x18
        pc = 20; continue;
      case 20: // 548227
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 548227: mov bl, byte ptr [ecx + 0x13]
        R.sub(((R.ebx >>> 0) & 0xff), 0x14, 8); // 54822a: cmp bl, 0x14
        R.m.w8(((R.esp + 0x7) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 54822d: mov byte ptr [esp + 7], bl
        if (!R.zf) { pc = 22; continue; } // 548231: jne 0x548235
        pc = 21; continue;
      case 21: // 548233
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) | 0x38, 8)) & 0xff) << 0)) | 0; // 548233: or al, 0x38
        pc = 22; continue;
      case 22: // 548235
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 548235: mov dl, byte ptr [ecx + 0x14]
        R.sub(((R.edx >>> 0) & 0xff), 0x14, 8); // 548238: cmp dl, 0x14
        if (!R.zf) { pc = 24; continue; } // 54823b: jne 0x54823f
        pc = 23; continue;
      case 23: // 54823d
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) | 0x30, 8)) & 0xff) << 0)) | 0; // 54823d: or al, 0x30
        pc = 24; continue;
      case 24: // 54823f
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x15) | 0) >>> 0)) & 0xff) << 0)) | 0; // 54823f: mov cl, byte ptr [ecx + 0x15]
        R.sub(((R.ecx >>> 0) & 0xff), 0x14, 8); // 548242: cmp cl, 0x14
        if (!R.zf) { pc = 31; continue; } // 548245: jne 0x548266
        pc = 25; continue;
      case 25: // 548247
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) | 0x40, 8)) & 0xff) << 0)) | 0; // 548247: or al, 0x40
        R.sub(((R.edx >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 548249: cmp dl, cl
        if (R.zf) { pc = 31; continue; } // 54824b: je 0x548266
        pc = 26; continue;
      default: return pc;
    }
  }
}
function f_5481a0_2(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 26: // 54824d
        R.sub(((R.ebx >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 54824d: cmp bl, cl
        if (R.zf) { pc = 31; continue; } // 54824f: je 0x548266
        pc = 27; continue;
      case 27: // 548251
        R.sub(R.m.u8(((R.esp + 0xc) | 0) >>> 0), ((R.ecx >>> 0) & 0xff), 8); // 548251: cmp byte ptr [esp + 0xc], cl
        if (R.zf) { pc = 31; continue; } // 548255: je 0x548266
        pc = 28; continue;
      case 28: // 548257
        R.sub(R.m.u8(((R.esp + 0x5) | 0) >>> 0), ((R.ecx >>> 0) & 0xff), 8); // 548257: cmp byte ptr [esp + 5], cl
        if (R.zf) { pc = 31; continue; } // 54825b: je 0x548266
        pc = 29; continue;
      case 29: // 54825d
        R.sub(R.m.u8(((R.esp + 0x6) | 0) >>> 0), ((R.ecx >>> 0) & 0xff), 8); // 54825d: cmp byte ptr [esp + 6], cl
        if (R.zf) { pc = 31; continue; } // 548261: je 0x548266
        pc = 30; continue;
      case 30: // 548263
        R.eax = ((R.eax & 0xffff00ff) | (((R.logic(((R.eax >>> 8) & 0xff) | 0x7, 8)) & 0xff) << 8)) | 0; // 548263: or ah, 7
        pc = 31; continue;
      case 31: // 548266
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 548266: test eax, eax
        if (!R.zf) { pc = 50; continue; } // 548268: jne 0x5482e9
        pc = 32; continue;
      case 32: // 54826a
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x6) | 0) >>> 0)) & 0xff) << 0)) | 0; // 54826a: mov bl, byte ptr [esp + 6]
        R.eax = ((R.eax & 0xffffff00) | (((0xf) & 0xff) << 0)) | 0; // 54826e: mov al, 0xf
        R.sub(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 548270: cmp bl, al
        if (R.cL) { pc = 34; continue; } // 548272: jl 0x54827c
        pc = 33; continue;
      case 33: // 548274
        R.eax = (0x2) | 0; // 548274: mov eax, 2
        R.ebx = (R.pop()) | 0; // 548279: pop ebx
        R.ecx = (R.pop()) | 0; // 54827a: pop ecx
        R.rv = R.ret(0); return -1; // 54827b: ret 
      case 34: // 54827c
        R.sub(R.m.u8(((R.esp + 0x5) | 0) >>> 0), ((R.eax >>> 0) & 0xff), 8); // 54827c: cmp byte ptr [esp + 5], al
        if (R.cL) { pc = 36; continue; } // 548280: jl 0x54828a
        pc = 35; continue;
      case 35: // 548282
        R.eax = (0x4) | 0; // 548282: mov eax, 4
        R.ebx = (R.pop()) | 0; // 548287: pop ebx
        R.ecx = (R.pop()) | 0; // 548288: pop ecx
        R.rv = R.ret(0); return -1; // 548289: ret 
      case 36: // 54828a
        R.sub(R.m.u8(((R.esp + 0xc) | 0) >>> 0), ((R.eax >>> 0) & 0xff), 8); // 54828a: cmp byte ptr [esp + 0xc], al
        if (R.cL) { pc = 38; continue; } // 54828e: jl 0x548298
        pc = 37; continue;
      case 37: // 548290
        R.eax = (0x18) | 0; // 548290: mov eax, 0x18
        R.ebx = (R.pop()) | 0; // 548295: pop ebx
        R.ecx = (R.pop()) | 0; // 548296: pop ecx
        R.rv = R.ret(0); return -1; // 548297: ret 
      case 38: // 548298
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 548298: mov bl, byte ptr [esp + 7]
        R.sub(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 54829c: cmp bl, al
        if (R.cL) { pc = 40; continue; } // 54829e: jl 0x5482a8
        pc = 39; continue;
      default: return pc;
    }
  }
}
function f_5481a0_3(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 39: // 5482a0
        R.eax = (0x38) | 0; // 5482a0: mov eax, 0x38
        R.ebx = (R.pop()) | 0; // 5482a5: pop ebx
        R.ecx = (R.pop()) | 0; // 5482a6: pop ecx
        R.rv = R.ret(0); return -1; // 5482a7: ret 
      case 40: // 5482a8
        R.sub(((R.edx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 5482a8: cmp dl, al
        if (R.cL) { pc = 42; continue; } // 5482aa: jl 0x5482b4
        pc = 41; continue;
      case 41: // 5482ac
        R.eax = (0x30) | 0; // 5482ac: mov eax, 0x30
        R.ebx = (R.pop()) | 0; // 5482b1: pop ebx
        R.ecx = (R.pop()) | 0; // 5482b2: pop ecx
        R.rv = R.ret(0); return -1; // 5482b3: ret 
      case 42: // 5482b4
        R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 5482b4: cmp cl, al
        if (R.cL) { pc = 49; continue; } // 5482b6: jl 0x5482e4
        pc = 43; continue;
      case 43: // 5482b8
        R.sub(((R.edx >>> 0) & 0xff), 0x14, 8); // 5482b8: cmp dl, 0x14
        R.eax = (0x40) | 0; // 5482bb: mov eax, 0x40
        if (R.zf) { pc = 50; continue; } // 5482c0: je 0x5482e9
        pc = 44; continue;
      case 44: // 5482c2
        R.sub(((R.ebx >>> 0) & 0xff), 0x14, 8); // 5482c2: cmp bl, 0x14
        if (R.zf) { pc = 50; continue; } // 5482c5: je 0x5482e9
        pc = 45; continue;
      case 45: // 5482c7
        R.sub(R.m.u8(((R.esp + 0xc) | 0) >>> 0), 0x14, 8); // 5482c7: cmp byte ptr [esp + 0xc], 0x14
        if (R.zf) { pc = 50; continue; } // 5482cc: je 0x5482e9
        pc = 46; continue;
      case 46: // 5482ce
        R.sub(R.m.u8(((R.esp + 0x5) | 0) >>> 0), 0x14, 8); // 5482ce: cmp byte ptr [esp + 5], 0x14
        if (R.zf) { pc = 50; continue; } // 5482d3: je 0x5482e9
        pc = 47; continue;
      case 47: // 5482d5
        R.sub(R.m.u8(((R.esp + 0x6) | 0) >>> 0), 0x14, 8); // 5482d5: cmp byte ptr [esp + 6], 0x14
        if (R.zf) { pc = 50; continue; } // 5482da: je 0x5482e9
        pc = 48; continue;
      case 48: // 5482dc
        R.eax = (0x740) | 0; // 5482dc: mov eax, 0x740
        R.ebx = (R.pop()) | 0; // 5482e1: pop ebx
        R.ecx = (R.pop()) | 0; // 5482e2: pop ecx
        R.rv = R.ret(0); return -1; // 5482e3: ret 
      case 49: // 5482e4
        R.eax = (0x10) | 0; // 5482e4: mov eax, 0x10
        pc = 50; continue;
      case 50: // 5482e9
        R.ebx = (R.pop()) | 0; // 5482e9: pop ebx
        R.ecx = (R.pop()) | 0; // 5482ea: pop ecx
        R.rv = R.ret(0); return -1; // 5482eb: ret 
      default: return pc;
    }
  }
}
export function f_5481a0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0;
  for (;;) {
    let np: number;
    if (pc < 0 || pc >= 51) throw new Error(`f_5481a0: ukendt adresse (spring nr. ${pc})`);
    switch (CH[pc]) {
      case 0: np = f_5481a0_0(R, pc); break;
      case 1: np = f_5481a0_1(R, pc); break;
      case 2: np = f_5481a0_2(R, pc); break;
      case 3: np = f_5481a0_3(R, pc); break;
      default: throw new Error(`f_5481a0: ukendt stykke`);
    }
    if (np === -1) return R.rv;
    if (CH[np] === CH[pc]) throw new Error(`f_5481a0: ukendt adresse ${AD[np].toString(16)}`);
    pc = np;
  }
}
f_5481a0.shared = true;
