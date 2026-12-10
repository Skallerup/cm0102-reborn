// 0x9510f1 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 950fc4=0
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_9510f1(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x9510f1;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x9510f1:
        R.push((R.ebp >>> 0)); // 9510f1: push ebp
        R.ebp = ((R.esp >>> 0)) | 0; // 9510f2: mov ebp, esp
        R.eax = (R.m.u32(((R.ebp + 0xe) | 0) >>> 0)) | 0; // 9510f4: mov eax, dword ptr [ebp + 0xe]
        R.ecx = (0x7ff0) | 0; // 9510f7: mov ecx, 0x7ff0
        R.edx = ((R.eax >>> 0)) | 0; // 9510fc: mov edx, eax
        R.edx = (R.logic((R.edx >>> 0) & (R.ecx >>> 0), 32)) | 0; // 9510fe: and edx, ecx
        R.sub(((R.edx >>> 0) & 0xffff), ((R.ecx >>> 0) & 0xffff), 16); // 951100: cmp dx, cx
        if (!R.zf) { pc = 0x951131; continue; } // 951103: jne 0x951131
        pc = 0x951105; continue;
      case 0x951105:
        R.fpush(R.f64(((R.ebp + 0x8) | 0))); // 951105: fld qword ptr [ebp + 8]
        R.push((R.ecx >>> 0)); // 951108: push ecx
        R.push((R.ecx >>> 0)); // 951109: push ecx
        R.m.wf64(((R.esp) | 0) >>> 0, R.st[0]); R.fpop(); // 95110a: fstp qword ptr [esp]
        R.call(0x950fc4, { n: 0, thisEcx: false, calleeClean: false }); // 95110d: call 0x950fc4
        R.ecx = (R.pop()) | 0; // 951112: pop ecx
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 951113: dec eax
        R.ecx = (R.pop()) | 0; // 951114: pop ecx
        if (R.zf) { pc = 0x95112a; continue; } // 951115: je 0x95112a
        pc = 0x951117; continue;
      case 0x951117:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 951117: dec eax
        if (R.zf) { pc = 0x951126; continue; } // 951118: je 0x951126
        pc = 0x95111a; continue;
      case 0x95111a:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 95111a: dec eax
        if (R.zf) { pc = 0x951122; continue; } // 95111b: je 0x951122
        pc = 0x95111d; continue;
      case 0x95111d:
        R.push(0x1); // 95111d: push 1
        pc = 0x95111f; continue;
      case 0x95111f:
        R.eax = (R.pop()) | 0; // 95111f: pop eax
        R.ebp = (R.pop()) | 0; // 951120: pop ebp
        return R.ret(0); // 951121: ret 
      case 0x951122:
        R.push(0x2); // 951122: push 2
        pc = 0x95111f; continue; // 951124: jmp 0x95111f
      case 0x951126:
        R.push(0x4); // 951126: push 4
        pc = 0x95111f; continue; // 951128: jmp 0x95111f
      case 0x95112a:
        R.eax = (0x200) | 0; // 95112a: mov eax, 0x200
        R.ebp = (R.pop()) | 0; // 95112f: pop ebp
        return R.ret(0); // 951130: ret 
      case 0x951131:
        R.eax = (R.logic((R.eax >>> 0) & 0x8000, 32)) | 0; // 951131: and eax, 0x8000
        R.logic(((R.edx >>> 0) & 0xffff) & ((R.edx >>> 0) & 0xffff), 16); // 951136: test dx, dx
        R.ecx = ((R.eax >>> 0)) | 0; // 951139: mov ecx, eax
        if (!R.zf) { pc = 0x95115b; continue; } // 95113b: jne 0x95115b
        pc = 0x95113d; continue;
      case 0x95113d:
        R.logic(R.m.u32(((R.ebp + 0xc) | 0) >>> 0) & 0xfffff, 32); // 95113d: test dword ptr [ebp + 0xc], 0xfffff
        if (!R.zf) { pc = 0x95114c; continue; } // 951144: jne 0x95114c
        pc = 0x951146; continue;
      case 0x951146:
        R.sub(R.m.u32(((R.ebp + 0x8) | 0) >>> 0), 0x0, 32); // 951146: cmp dword ptr [ebp + 8], 0
        if (R.zf) { pc = 0x95115b; continue; } // 95114a: je 0x95115b
        pc = 0x95114c; continue;
      case 0x95114c:
        R.eax = ((R.ecx >>> 0)) | 0; // 95114c: mov eax, ecx
        R.eax = (R.neg((R.eax >>> 0), 32)) | 0; // 95114e: neg eax
        R.eax = (R.sub((R.eax >>> 0), (R.eax >>> 0), 32, R.cf ? 1 : 0)) | 0; // 951150: sbb eax, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0x90, 8)) & 0xff) << 0)) | 0; // 951152: and al, 0x90
        R.eax = (R.add((R.eax >>> 0), 0x80, 32)) | 0; // 951154: add eax, 0x80
        R.ebp = (R.pop()) | 0; // 951159: pop ebp
        return R.ret(0); // 95115a: ret 
      case 0x95115b:
        R.fpush(R.f64(((R.ebp + 0x8) | 0))); // 95115b: fld qword ptr [ebp + 8]
        R.fcom(R.st[0], 0.0); R.fpop(); // 95115e: fcomp qword ptr [0x9689a0]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 951164: fnstsw ax
        { const ah = (R.eax >>> 8) & 0xff; R.sf = (ah & 0x80) !== 0; R.zf = (ah & 0x40) !== 0; R.cf = (ah & 1) !== 0; } // 951166: sahf 
        R.eax = ((R.ecx >>> 0)) | 0; // 951167: mov eax, ecx
        if (!R.zf) { pc = 0x951176; continue; } // 951169: jne 0x951176
        pc = 0x95116b; continue;
      case 0x95116b:
        R.eax = (R.neg((R.eax >>> 0), 32)) | 0; // 95116b: neg eax
        R.eax = (R.sub((R.eax >>> 0), (R.eax >>> 0), 32, R.cf ? 1 : 0)) | 0; // 95116d: sbb eax, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xe0, 8)) & 0xff) << 0)) | 0; // 95116f: and al, 0xe0
        R.eax = (R.add((R.eax >>> 0), 0x40, 32)) | 0; // 951171: add eax, 0x40
        R.ebp = (R.pop()) | 0; // 951174: pop ebp
        return R.ret(0); // 951175: ret 
      case 0x951176:
        R.eax = (R.neg((R.eax >>> 0), 32)) | 0; // 951176: neg eax
        R.eax = (R.sub((R.eax >>> 0), (R.eax >>> 0), 32, R.cf ? 1 : 0)) | 0; // 951178: sbb eax, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0x8, 8)) & 0xff) << 0)) | 0; // 95117a: and al, 8
        R.eax = (R.add((R.eax >>> 0), 0x100, 32)) | 0; // 95117c: add eax, 0x100
        R.ebp = (R.pop()) | 0; // 951181: pop ebp
        return R.ret(0); // 951182: ret 
      default: throw new Error(`f_9510f1: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
