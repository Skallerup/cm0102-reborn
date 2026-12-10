// 0x94bd5c – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 94be8c=0t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_94bd5c(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x94bd5c;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x94bd5c:
        R.push((R.ebp >>> 0)); // 94bd5c: push ebp
        R.ebp = ((R.esp >>> 0)) | 0; // 94bd5d: mov ebp, esp
        R.push((R.ecx >>> 0)); // 94bd5f: push ecx
        R.push((R.ecx >>> 0)); // 94bd60: push ecx
        R.fpush(R.f64(((R.ebp + 0x8) | 0))); // 94bd61: fld qword ptr [ebp + 8]
        R.fcom(R.st[0], 0.0); R.fpop(); // 94bd64: fcomp qword ptr [0x9689a0]
        R.fpush(R.f64(((R.ebp + 0x8) | 0))); // 94bd6a: fld qword ptr [ebp + 8]
        R.push((R.esi >>> 0)); // 94bd6d: push esi
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 94bd6e: xor edx, edx
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 94bd70: xor esi, esi
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 94bd72: fnstsw ax
        { const ah = (R.eax >>> 8) & 0xff; R.sf = (ah & 0x80) !== 0; R.zf = (ah & 0x40) !== 0; R.cf = (ah & 1) !== 0; } // 94bd74: sahf 
        if (!R.cf) { pc = 0x94bd79; continue; } // 94bd75: jae 0x94bd79
        pc = 0x94bd77; continue;
      case 0x94bd77:
        R.st[0] = -R.st[0]; // 94bd77: fchs 
        pc = 0x94bd79; continue;
      case 0x94bd79:
        R.m.wf64(((R.ebp + -0x8) | 0) >>> 0, R.st[0]); R.fpop(); // 94bd79: fstp qword ptr [ebp - 8]
        R.eax = (0x7ff00000) | 0; // 94bd7c: mov eax, 0x7ff00000
        R.ecx = (0xfff00000) | 0; // 94bd81: mov ecx, 0xfff00000
        R.sub(R.m.u32(((R.ebp + 0x14) | 0) >>> 0), (R.eax >>> 0), 32); // 94bd86: cmp dword ptr [ebp + 0x14], eax
        if (!R.zf) { pc = 0x94bdbf; continue; } // 94bd89: jne 0x94bdbf
        pc = 0x94bd8b; continue;
      case 0x94bd8b:
        R.sub(R.m.u32(((R.ebp + 0x10) | 0) >>> 0), (R.edx >>> 0), 32); // 94bd8b: cmp dword ptr [ebp + 0x10], edx
        if (!R.zf) { pc = 0x94bde7; continue; } // 94bd8e: jne 0x94bde7
        pc = 0x94bd90; continue;
      case 0x94bd90:
        R.fpush(R.f64(((R.ebp + -0x8) | 0))); // 94bd90: fld qword ptr [ebp - 8]
        R.fcom(R.st[0], 1.0); R.fpop(); // 94bd93: fcomp qword ptr [0x967890]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 94bd99: fnstsw ax
        { const ah = (R.eax >>> 8) & 0xff; R.sf = (ah & 0x80) !== 0; R.zf = (ah & 0x40) !== 0; R.cf = (ah & 1) !== 0; } // 94bd9b: sahf 
        if (!R.cBE) { pc = 0x94be03; continue; } // 94bd9c: ja 0x94be03
        pc = 0x94bd9e; continue;
      case 0x94bd9e:
        R.fpush(R.f64(((R.ebp + -0x8) | 0))); // 94bd9e: fld qword ptr [ebp - 8]
        R.fcom(R.st[0], 1.0); R.fpop(); // 94bda1: fcomp qword ptr [0x967890]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 94bda7: fnstsw ax
        { const ah = (R.eax >>> 8) & 0xff; R.sf = (ah & 0x80) !== 0; R.zf = (ah & 0x40) !== 0; R.cf = (ah & 1) !== 0; } // 94bda9: sahf 
        if (R.cf) { pc = 0x94be19; continue; } // 94bdaa: jb 0x94be19
        pc = 0x94bdac; continue;
      case 0x94bdac:
        R.fpush(R.f64(((0xad9808) | 0))); // 94bdac: fld qword ptr [0xad9808]
        R.eax = (R.m.u32(((R.ebp + 0x18) | 0) >>> 0)) | 0; // 94bdb2: mov eax, dword ptr [ebp + 0x18]
        R.push(0x1); // 94bdb5: push 1
        R.esi = (R.pop()) | 0; // 94bdb7: pop esi
        R.m.wf64(((R.eax) | 0) >>> 0, R.st[0]); R.fpop(); // 94bdb8: fstp qword ptr [eax]
        pc = 0x94be87; continue; // 94bdba: jmp 0x94be87
      case 0x94bdbf:
        R.sub(R.m.u32(((R.ebp + 0x14) | 0) >>> 0), (R.ecx >>> 0), 32); // 94bdbf: cmp dword ptr [ebp + 0x14], ecx
        if (!R.zf) { pc = 0x94bde7; continue; } // 94bdc2: jne 0x94bde7
        pc = 0x94bdc4; continue;
      case 0x94bdc4:
        R.sub(R.m.u32(((R.ebp + 0x10) | 0) >>> 0), (R.edx >>> 0), 32); // 94bdc4: cmp dword ptr [ebp + 0x10], edx
        if (!R.zf) { pc = 0x94bde7; continue; } // 94bdc7: jne 0x94bde7
        pc = 0x94bdc9; continue;
      case 0x94bdc9:
        R.fpush(R.f64(((R.ebp + -0x8) | 0))); // 94bdc9: fld qword ptr [ebp - 8]
        R.fcom(R.st[0], 1.0); R.fpop(); // 94bdcc: fcomp qword ptr [0x967890]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 94bdd2: fnstsw ax
        { const ah = (R.eax >>> 8) & 0xff; R.sf = (ah & 0x80) !== 0; R.zf = (ah & 0x40) !== 0; R.cf = (ah & 1) !== 0; } // 94bdd4: sahf 
        if (!R.cBE) { pc = 0x94be19; continue; } // 94bdd5: ja 0x94be19
        pc = 0x94bdd7; continue;
      case 0x94bdd7:
        R.fpush(R.f64(((R.ebp + -0x8) | 0))); // 94bdd7: fld qword ptr [ebp - 8]
        R.fcom(R.st[0], 1.0); R.fpop(); // 94bdda: fcomp qword ptr [0x967890]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 94bde0: fnstsw ax
        { const ah = (R.eax >>> 8) & 0xff; R.sf = (ah & 0x80) !== 0; R.zf = (ah & 0x40) !== 0; R.cf = (ah & 1) !== 0; } // 94bde2: sahf 
        if (!R.cf) { pc = 0x94bdac; continue; } // 94bde3: jae 0x94bdac
        pc = 0x94bde5; continue;
      case 0x94bde5:
        pc = 0x94be03; continue; // 94bde5: jmp 0x94be03
      case 0x94bde7:
        R.sub(R.m.u32(((R.ebp + 0xc) | 0) >>> 0), (R.eax >>> 0), 32); // 94bde7: cmp dword ptr [ebp + 0xc], eax
        if (!R.zf) { pc = 0x94be1d; continue; } // 94bdea: jne 0x94be1d
        pc = 0x94bdec; continue;
      case 0x94bdec:
        R.sub(R.m.u32(((R.ebp + 0x8) | 0) >>> 0), (R.edx >>> 0), 32); // 94bdec: cmp dword ptr [ebp + 8], edx
        if (!R.zf) { pc = 0x94be87; continue; } // 94bdef: jne 0x94be87
        pc = 0x94bdf5; continue;
      case 0x94bdf5:
        R.fpush(R.f64(((R.ebp + 0x10) | 0))); // 94bdf5: fld qword ptr [ebp + 0x10]
        R.fcom(R.st[0], 0.0); R.fpop(); // 94bdf8: fcomp qword ptr [0x9689a0]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 94bdfe: fnstsw ax
        { const ah = (R.eax >>> 8) & 0xff; R.sf = (ah & 0x80) !== 0; R.zf = (ah & 0x40) !== 0; R.cf = (ah & 1) !== 0; } // 94be00: sahf 
        if (R.cBE) { pc = 0x94be0b; continue; } // 94be01: jbe 0x94be0b
        pc = 0x94be03; continue;
      case 0x94be03:
        R.fpush(R.f64(((0xad9800) | 0))); // 94be03: fld qword ptr [0xad9800]
        pc = 0x94be82; continue; // 94be09: jmp 0x94be82
      case 0x94be0b:
        R.fpush(R.f64(((R.ebp + 0x10) | 0))); // 94be0b: fld qword ptr [ebp + 0x10]
        R.fcom(R.st[0], 0.0); R.fpop(); // 94be0e: fcomp qword ptr [0x9689a0]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 94be14: fnstsw ax
        { const ah = (R.eax >>> 8) & 0xff; R.sf = (ah & 0x80) !== 0; R.zf = (ah & 0x40) !== 0; R.cf = (ah & 1) !== 0; } // 94be16: sahf 
        if (!R.cf) { pc = 0x94be80; continue; } // 94be17: jae 0x94be80
        pc = 0x94be19; continue;
      case 0x94be19:
        R.fpush(0); // 94be19: fldz 
        pc = 0x94be82; continue; // 94be1b: jmp 0x94be82
      case 0x94be1d:
        R.sub(R.m.u32(((R.ebp + 0xc) | 0) >>> 0), (R.ecx >>> 0), 32); // 94be1d: cmp dword ptr [ebp + 0xc], ecx
        if (!R.zf) { pc = 0x94be87; continue; } // 94be20: jne 0x94be87
        pc = 0x94be22; continue;
      case 0x94be22:
        R.sub(R.m.u32(((R.ebp + 0x8) | 0) >>> 0), (R.edx >>> 0), 32); // 94be22: cmp dword ptr [ebp + 8], edx
        if (!R.zf) { pc = 0x94be87; continue; } // 94be25: jne 0x94be87
        pc = 0x94be27; continue;
      case 0x94be27:
        R.fpush(R.f64(((R.ebp + 0x10) | 0))); // 94be27: fld qword ptr [ebp + 0x10]
        R.push((R.ecx >>> 0)); // 94be2a: push ecx
        R.push((R.ecx >>> 0)); // 94be2b: push ecx
        R.m.wf64(((R.esp) | 0) >>> 0, R.st[0]); R.fpop(); // 94be2c: fstp qword ptr [esp]
        R.call(0x94be8c, { n: 0, thisEcx: true, calleeClean: false }); // 94be2f: call 0x94be8c
        R.fpush(R.f64(((R.ebp + 0x10) | 0))); // 94be34: fld qword ptr [ebp + 0x10]
        R.fcom(R.st[0], 0.0); R.fpop(); // 94be37: fcomp qword ptr [0x9689a0]
        R.ecx = (R.pop()) | 0; // 94be3d: pop ecx
        R.ecx = (R.pop()) | 0; // 94be3e: pop ecx
        R.ecx = ((R.eax >>> 0)) | 0; // 94be3f: mov ecx, eax
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 94be41: fnstsw ax
        { const ah = (R.eax >>> 8) & 0xff; R.sf = (ah & 0x80) !== 0; R.zf = (ah & 0x40) !== 0; R.cf = (ah & 1) !== 0; } // 94be43: sahf 
        if (R.cBE) { pc = 0x94be5b; continue; } // 94be44: jbe 0x94be5b
        pc = 0x94be46; continue;
      case 0x94be46:
        R.fpush(R.f64(((0xad9800) | 0))); // 94be46: fld qword ptr [0xad9800]
        R.sub((R.ecx >>> 0), 0x1, 32); // 94be4c: cmp ecx, 1
        if (!R.zf) { pc = 0x94be53; continue; } // 94be4f: jne 0x94be53
        pc = 0x94be51; continue;
      case 0x94be51:
        R.st[0] = -R.st[0]; // 94be51: fchs 
        pc = 0x94be53; continue;
      case 0x94be53:
        R.m.wf64(((R.ebp + 0x10) | 0) >>> 0, R.st[0]); R.fpop(); // 94be53: fstp qword ptr [ebp + 0x10]
        R.fpush(R.f64(((R.ebp + 0x10) | 0))); // 94be56: fld qword ptr [ebp + 0x10]
        pc = 0x94be82; continue; // 94be59: jmp 0x94be82
      case 0x94be5b:
        R.fpush(R.f64(((R.ebp + 0x10) | 0))); // 94be5b: fld qword ptr [ebp + 0x10]
        R.fcom(R.st[0], 0.0); R.fpop(); // 94be5e: fcomp qword ptr [0x9689a0]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 94be64: fnstsw ax
        { const ah = (R.eax >>> 8) & 0xff; R.sf = (ah & 0x80) !== 0; R.zf = (ah & 0x40) !== 0; R.cf = (ah & 1) !== 0; } // 94be66: sahf 
        if (!R.cf) { pc = 0x94be80; continue; } // 94be67: jae 0x94be80
        pc = 0x94be69; continue;
      case 0x94be69:
        R.sub((R.ecx >>> 0), 0x1, 32); // 94be69: cmp ecx, 1
        if (!R.zf) { pc = 0x94be76; continue; } // 94be6c: jne 0x94be76
        pc = 0x94be6e; continue;
      case 0x94be6e:
        R.fpush(R.f64(((0xad9820) | 0))); // 94be6e: fld qword ptr [0xad9820]
        pc = 0x94be78; continue; // 94be74: jmp 0x94be78
      case 0x94be76:
        R.fpush(0); // 94be76: fldz 
        pc = 0x94be78; continue;
      case 0x94be78:
        R.m.wf64(((R.ebp + 0x10) | 0) >>> 0, R.st[0]); R.fpop(); // 94be78: fstp qword ptr [ebp + 0x10]
        R.fpush(R.f64(((R.ebp + 0x10) | 0))); // 94be7b: fld qword ptr [ebp + 0x10]
        pc = 0x94be82; continue; // 94be7e: jmp 0x94be82
      case 0x94be80:
        R.fpush(1); // 94be80: fld1 
        pc = 0x94be82; continue;
      case 0x94be82:
        R.eax = (R.m.u32(((R.ebp + 0x18) | 0) >>> 0)) | 0; // 94be82: mov eax, dword ptr [ebp + 0x18]
        R.m.wf64(((R.eax) | 0) >>> 0, R.st[0]); R.fpop(); // 94be85: fstp qword ptr [eax]
        pc = 0x94be87; continue;
      case 0x94be87:
        R.eax = ((R.esi >>> 0)) | 0; // 94be87: mov eax, esi
        R.esi = (R.pop()) | 0; // 94be89: pop esi
        R.esp = R.ebp; R.ebp = R.pop(); // 94be8a: leave 
        return R.ret(0); // 94be8b: ret 
      default: throw new Error(`f_94bd5c: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
