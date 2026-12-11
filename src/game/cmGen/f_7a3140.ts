// 0x7a3140 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 946fa0=3
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7a3140(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7a3140;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x7a3140:
        R.push((R.esi >>> 0)); // 7a3140: push esi
        R.esi = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 7a3141: mov esi, dword ptr [esp + 8]
        R.push(0x64); // 7a3145: push 0x64
        R.push(0xa6b3a0); // 7a3147: push 0xa6b3a0
        R.push((R.esi >>> 0)); // 7a314c: push esi
        R.call(0x946fa0, { n: 3, thisEcx: false, calleeClean: false }); // 7a314d: call 0x946fa0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7a3152: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a3155: test eax, eax
        if (!R.zf) { pc = 0x7a3160; continue; } // 7a3157: jne 0x7a3160
        pc = 0x7a3159; continue;
      case 0x7a3159:
        R.eax = (0x1) | 0; // 7a3159: mov eax, 1
        R.esi = (R.pop()) | 0; // 7a315e: pop esi
        return R.ret(0); // 7a315f: ret 
      case 0x7a3160:
        R.push(0x64); // 7a3160: push 0x64
        R.push(0xa6b390); // 7a3162: push 0xa6b390
        R.push((R.esi >>> 0)); // 7a3167: push esi
        R.call(0x946fa0, { n: 3, thisEcx: false, calleeClean: false }); // 7a3168: call 0x946fa0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7a316d: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a3170: test eax, eax
        if (!R.zf) { pc = 0x7a317b; continue; } // 7a3172: jne 0x7a317b
        pc = 0x7a3174; continue;
      case 0x7a3174:
        R.eax = (0x2) | 0; // 7a3174: mov eax, 2
        R.esi = (R.pop()) | 0; // 7a3179: pop esi
        return R.ret(0); // 7a317a: ret 
      case 0x7a317b:
        R.push(0x64); // 7a317b: push 0x64
        R.push(0xa6b384); // 7a317d: push 0xa6b384
        R.push((R.esi >>> 0)); // 7a3182: push esi
        R.call(0x946fa0, { n: 3, thisEcx: false, calleeClean: false }); // 7a3183: call 0x946fa0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7a3188: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a318b: test eax, eax
        if (!R.zf) { pc = 0x7a3196; continue; } // 7a318d: jne 0x7a3196
        pc = 0x7a318f; continue;
      case 0x7a318f:
        R.eax = (0x200) | 0; // 7a318f: mov eax, 0x200
        R.esi = (R.pop()) | 0; // 7a3194: pop esi
        return R.ret(0); // 7a3195: ret 
      case 0x7a3196:
        R.push(0x64); // 7a3196: push 0x64
        R.push(0xa6b374); // 7a3198: push 0xa6b374
        R.push((R.esi >>> 0)); // 7a319d: push esi
        R.call(0x946fa0, { n: 3, thisEcx: false, calleeClean: false }); // 7a319e: call 0x946fa0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7a31a3: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a31a6: test eax, eax
        if (!R.zf) { pc = 0x7a31b1; continue; } // 7a31a8: jne 0x7a31b1
        pc = 0x7a31aa; continue;
      case 0x7a31aa:
        R.eax = (0x4) | 0; // 7a31aa: mov eax, 4
        R.esi = (R.pop()) | 0; // 7a31af: pop esi
        return R.ret(0); // 7a31b0: ret 
      case 0x7a31b1:
        R.push(0x64); // 7a31b1: push 0x64
        R.push(0xa6b364); // 7a31b3: push 0xa6b364
        R.push((R.esi >>> 0)); // 7a31b8: push esi
        R.call(0x946fa0, { n: 3, thisEcx: false, calleeClean: false }); // 7a31b9: call 0x946fa0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7a31be: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a31c1: test eax, eax
        if (!R.zf) { pc = 0x7a31cc; continue; } // 7a31c3: jne 0x7a31cc
        pc = 0x7a31c5; continue;
      case 0x7a31c5:
        R.eax = (0x8) | 0; // 7a31c5: mov eax, 8
        R.esi = (R.pop()) | 0; // 7a31ca: pop esi
        return R.ret(0); // 7a31cb: ret 
      case 0x7a31cc:
        R.push(0x64); // 7a31cc: push 0x64
        R.push(0xa6b35c); // 7a31ce: push 0xa6b35c
        R.push((R.esi >>> 0)); // 7a31d3: push esi
        R.call(0x946fa0, { n: 3, thisEcx: false, calleeClean: false }); // 7a31d4: call 0x946fa0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7a31d9: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a31dc: test eax, eax
        if (!R.zf) { pc = 0x7a31e7; continue; } // 7a31de: jne 0x7a31e7
        pc = 0x7a31e0; continue;
      case 0x7a31e0:
        R.eax = (0x10) | 0; // 7a31e0: mov eax, 0x10
        R.esi = (R.pop()) | 0; // 7a31e5: pop esi
        return R.ret(0); // 7a31e6: ret 
      case 0x7a31e7:
        R.push(0x64); // 7a31e7: push 0x64
        R.push(0xa6b350); // 7a31e9: push 0xa6b350
        R.push((R.esi >>> 0)); // 7a31ee: push esi
        R.call(0x946fa0, { n: 3, thisEcx: false, calleeClean: false }); // 7a31ef: call 0x946fa0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7a31f4: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a31f7: test eax, eax
        if (R.zf) { pc = 0x7a32d4; continue; } // 7a31f9: je 0x7a32d4
        pc = 0x7a31ff; continue;
      case 0x7a31ff:
        R.push(0x64); // 7a31ff: push 0x64
        R.push(0xa6b348); // 7a3201: push 0xa6b348
        R.push((R.esi >>> 0)); // 7a3206: push esi
        R.call(0x946fa0, { n: 3, thisEcx: false, calleeClean: false }); // 7a3207: call 0x946fa0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7a320c: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a320f: test eax, eax
        if (R.zf) { pc = 0x7a32d4; continue; } // 7a3211: je 0x7a32d4
        pc = 0x7a3217; continue;
      case 0x7a3217:
        R.push(0x64); // 7a3217: push 0x64
        R.push(0xa6b33c); // 7a3219: push 0xa6b33c
        R.push((R.esi >>> 0)); // 7a321e: push esi
        R.call(0x946fa0, { n: 3, thisEcx: false, calleeClean: false }); // 7a321f: call 0x946fa0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7a3224: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a3227: test eax, eax
        if (!R.zf) { pc = 0x7a3232; continue; } // 7a3229: jne 0x7a3232
        pc = 0x7a322b; continue;
      case 0x7a322b:
        R.eax = (0x1000) | 0; // 7a322b: mov eax, 0x1000
        R.esi = (R.pop()) | 0; // 7a3230: pop esi
        return R.ret(0); // 7a3231: ret 
      case 0x7a3232:
        R.push(0x64); // 7a3232: push 0x64
        R.push(0xa6b32c); // 7a3234: push 0xa6b32c
        R.push((R.esi >>> 0)); // 7a3239: push esi
        R.call(0x946fa0, { n: 3, thisEcx: false, calleeClean: false }); // 7a323a: call 0x946fa0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7a323f: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a3242: test eax, eax
        if (!R.zf) { pc = 0x7a324d; continue; } // 7a3244: jne 0x7a324d
        pc = 0x7a3246; continue;
      case 0x7a3246:
        R.eax = (0x800) | 0; // 7a3246: mov eax, 0x800
        R.esi = (R.pop()) | 0; // 7a324b: pop esi
        return R.ret(0); // 7a324c: ret 
      case 0x7a324d:
        R.push(0x64); // 7a324d: push 0x64
        R.push(0xa6b324); // 7a324f: push 0xa6b324
        R.push((R.esi >>> 0)); // 7a3254: push esi
        R.call(0x946fa0, { n: 3, thisEcx: false, calleeClean: false }); // 7a3255: call 0x946fa0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7a325a: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a325d: test eax, eax
        if (!R.zf) { pc = 0x7a3268; continue; } // 7a325f: jne 0x7a3268
        pc = 0x7a3261; continue;
      case 0x7a3261:
        R.eax = (0x20) | 0; // 7a3261: mov eax, 0x20
        R.esi = (R.pop()) | 0; // 7a3266: pop esi
        return R.ret(0); // 7a3267: ret 
      case 0x7a3268:
        R.push(0x64); // 7a3268: push 0x64
        R.push(0xa6b314); // 7a326a: push 0xa6b314
        R.push((R.esi >>> 0)); // 7a326f: push esi
        R.call(0x946fa0, { n: 3, thisEcx: false, calleeClean: false }); // 7a3270: call 0x946fa0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7a3275: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a3278: test eax, eax
        if (!R.zf) { pc = 0x7a3283; continue; } // 7a327a: jne 0x7a3283
        pc = 0x7a327c; continue;
      case 0x7a327c:
        R.eax = (0x2000) | 0; // 7a327c: mov eax, 0x2000
        R.esi = (R.pop()) | 0; // 7a3281: pop esi
        return R.ret(0); // 7a3282: ret 
      case 0x7a3283:
        R.push(0x64); // 7a3283: push 0x64
        R.push(0xa6b308); // 7a3285: push 0xa6b308
        R.push((R.esi >>> 0)); // 7a328a: push esi
        R.call(0x946fa0, { n: 3, thisEcx: false, calleeClean: false }); // 7a328b: call 0x946fa0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7a3290: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a3293: test eax, eax
        if (!R.zf) { pc = 0x7a329e; continue; } // 7a3295: jne 0x7a329e
        pc = 0x7a3297; continue;
      case 0x7a3297:
        R.eax = (0x400) | 0; // 7a3297: mov eax, 0x400
        R.esi = (R.pop()) | 0; // 7a329c: pop esi
        return R.ret(0); // 7a329d: ret 
      case 0x7a329e:
        R.push(0x64); // 7a329e: push 0x64
        R.push(0xa6b300); // 7a32a0: push 0xa6b300
        R.push((R.esi >>> 0)); // 7a32a5: push esi
        R.call(0x946fa0, { n: 3, thisEcx: false, calleeClean: false }); // 7a32a6: call 0x946fa0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7a32ab: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a32ae: test eax, eax
        if (!R.zf) { pc = 0x7a32b9; continue; } // 7a32b0: jne 0x7a32b9
        pc = 0x7a32b2; continue;
      case 0x7a32b2:
        R.eax = (0x80) | 0; // 7a32b2: mov eax, 0x80
        R.esi = (R.pop()) | 0; // 7a32b7: pop esi
        return R.ret(0); // 7a32b8: ret 
      case 0x7a32b9:
        R.push(0x64); // 7a32b9: push 0x64
        R.push(0xa6b2f8); // 7a32bb: push 0xa6b2f8
        R.push((R.esi >>> 0)); // 7a32c0: push esi
        R.call(0x946fa0, { n: 3, thisEcx: false, calleeClean: false }); // 7a32c1: call 0x946fa0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7a32c6: add esp, 0xc
        R.eax = (R.neg((R.eax >>> 0), 32)) | 0; // 7a32c9: neg eax
        R.eax = (R.sub((R.eax >>> 0), (R.eax >>> 0), 32, R.cf ? 1 : 0)) | 0; // 7a32cb: sbb eax, eax
        R.esi = (R.pop()) | 0; // 7a32cd: pop esi
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xc0, 8)) & 0xff) << 0)) | 0; // 7a32ce: and al, 0xc0
        R.eax = (R.add((R.eax >>> 0), 0x40, 32)) | 0; // 7a32d0: add eax, 0x40
        return R.ret(0); // 7a32d3: ret 
      case 0x7a32d4:
        R.eax = (0x100) | 0; // 7a32d4: mov eax, 0x100
        R.esi = (R.pop()) | 0; // 7a32d9: pop esi
        return R.ret(0); // 7a32da: ret 
      default: throw new Error(`f_7a3140: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
