// 0x8e3130 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4cf5a0=1tc, 77bbe0=2tc, 785790=2tc, 7861e0=2c, 8d1130=4tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_8e3130(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x8e3130;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x8e3130:
        R.eax = (0) | 0; // 8e3130: mov eax, dword ptr fs:[0]
        R.push(0xffffffff); // 8e3136: push -1
        R.push(0x9647cb); // 8e3138: push 0x9647cb
        R.push((R.eax >>> 0)); // 8e313d: push eax
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 8e313e: mov edx, dword ptr [esp + 0x18]
        /* fs */ // 8e3142: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x158, 32)) | 0; // 8e3149: sub esp, 0x158
        R.eax = (((R.esp + 0xe0) | 0)) | 0; // 8e314f: lea eax, [esp + 0xe0]
        R.push((R.ebx >>> 0)); // 8e3156: push ebx
        R.push((R.esi >>> 0)); // 8e3157: push esi
        R.push(0x1e); // 8e3158: push 0x1e
        R.push((R.eax >>> 0)); // 8e315a: push eax
        R.push(0x3); // 8e315b: push 3
        R.push((R.edx >>> 0)); // 8e315d: push edx
        R.call(0x8d1130, { n: 4, thisEcx: true, calleeClean: true }); // 8e315e: call 0x8d1130
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 8e3163: mov bl, al
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 8e3165: test bl, bl
        if (R.zf) { pc = 0x8e329b; continue; } // 8e3167: je 0x8e329b
        pc = 0x8e316d; continue;
      case 0x8e316d:
        R.push(0x0); // 8e316d: push 0
        R.push(0xfba); // 8e316f: push 0xfba
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 8e3174: lea ecx, [esp + 0x10]
        R.call(0x77bbe0, { n: 2, thisEcx: true, calleeClean: true }); // 8e3178: call 0x77bbe0
        R.esi = (R.m.u32(((R.esp + 0x170) | 0) >>> 0)) | 0; // 8e317d: mov esi, dword ptr [esp + 0x170]
        R.ecx = (((R.esp + 0x8) | 0)) | 0; // 8e3184: lea ecx, [esp + 8]
        R.m.w32(((R.esp + 0x168) | 0) >>> 0, 0x0); // 8e3188: mov dword ptr [esp + 0x168], 0
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8e3193: mov eax, dword ptr [esi]
        R.push((R.eax >>> 0)); // 8e3195: push eax
        R.push(0x0); // 8e3196: push 0
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8e3198: call 0x785790
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8e319d: mov ecx, dword ptr [esi + 4]
        R.edx = (R.m.u32(((R.ecx + 0x33) | 0) >>> 0)) | 0; // 8e31a0: mov edx, dword ptr [ecx + 0x33]
        R.ecx = (((R.esp + 0x8) | 0)) | 0; // 8e31a3: lea ecx, [esp + 8]
        R.push((R.edx >>> 0)); // 8e31a7: push edx
        R.push(0x1); // 8e31a8: push 1
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8e31aa: call 0x785790
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 8e31af: mov eax, dword ptr [esi + 8]
        R.ecx = (R.m.u32(((R.eax + 0x33) | 0) >>> 0)) | 0; // 8e31b2: mov ecx, dword ptr [eax + 0x33]
        R.push((R.ecx >>> 0)); // 8e31b5: push ecx
        R.push(0x2); // 8e31b6: push 2
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 8e31b8: lea ecx, [esp + 0x10]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8e31bc: call 0x785790
        R.edx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 8e31c1: mov edx, dword ptr [esi + 0xc]
        R.ecx = (((R.esp + 0x8) | 0)) | 0; // 8e31c4: lea ecx, [esp + 8]
        R.eax = (R.m.u32(((R.edx + 0x33) | 0) >>> 0)) | 0; // 8e31c8: mov eax, dword ptr [edx + 0x33]
        R.push((R.eax >>> 0)); // 8e31cb: push eax
        R.push(0x3); // 8e31cc: push 3
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8e31ce: call 0x785790
        R.ecx = (R.m.u32(((R.esp + 0x174) | 0) >>> 0)) | 0; // 8e31d3: mov ecx, dword ptr [esp + 0x174]
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 8e31da: mov edx, dword ptr [ecx]
        R.ecx = (((R.esp + 0x8) | 0)) | 0; // 8e31dc: lea ecx, [esp + 8]
        R.push((R.edx >>> 0)); // 8e31e0: push edx
        R.push(0x4); // 8e31e1: push 4
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8e31e3: call 0x785790
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8e31e8: mov ecx, dword ptr [0xae1050]
        R.push((R.esi >>> 0)); // 8e31ee: push esi
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 8e31ef: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8e31f4: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 8e31f6: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x8e3263; continue; } // 8e31fb: je 0x8e3263
        pc = 0x8e31fd; continue;
      case 0x8e31fd:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8e31fd: mov cl, byte ptr [eax + 0x35]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) & 0x3f, 8)) & 0xff) << 0)) | 0; // 8e3200: and cl, 0x3f
        R.sub(((R.ecx >>> 0) & 0xff), 0x5, 8); // 8e3203: cmp cl, 5
        if (R.zf) { pc = 0x8e3263; continue; } // 8e3206: je 0x8e3263
        pc = 0x8e3208; continue;
      case 0x8e3208:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 8e3208: mov eax, dword ptr [eax + 4]
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8e320b: mov ecx, dword ptr [0xae23b4]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8e3211: add ecx, eax
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 8e3213: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 8e3216: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8e3219: add edx, eax
        R.eax = (((R.ecx + R.edx * 4) | 0)) | 0; // 8e321b: lea eax, [ecx + edx*4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8e321e: test eax, eax
        if (R.zf) { pc = 0x8e3263; continue; } // 8e3220: je 0x8e3263
        pc = 0x8e3222; continue;
      case 0x8e3222:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8e3222: mov ecx, dword ptr [0xae1050]
        R.push((R.esi >>> 0)); // 8e3228: push esi
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 8e3229: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8e322e: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 8e3230: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x8e325d; continue; } // 8e3235: je 0x8e325d
        pc = 0x8e3237; continue;
      case 0x8e3237:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8e3237: mov dl, byte ptr [eax + 0x35]
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) & 0x3f, 8)) & 0xff) << 0)) | 0; // 8e323a: and dl, 0x3f
        R.sub(((R.edx >>> 0) & 0xff), 0x5, 8); // 8e323d: cmp dl, 5
        if (R.zf) { pc = 0x8e325d; continue; } // 8e3240: je 0x8e325d
        pc = 0x8e3242; continue;
      case 0x8e3242:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 8e3242: mov eax, dword ptr [eax + 4]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8e3245: mov edx, dword ptr [0xae23b4]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 8e324b: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 8e324e: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8e3251: add ecx, eax
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8e3253: add edx, eax
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 8e3255: lea eax, [edx + ecx*4]
        R.eax = (R.m.u32(((R.edx + R.ecx * 4) | 0) >>> 0)) | 0; // 8e3258: mov eax, dword ptr [edx + ecx*4]
        pc = 0x8e3266; continue; // 8e325b: jmp 0x8e3266
      case 0x8e325d:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8e325d: xor eax, eax
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 8e325f: mov eax, dword ptr [eax]
        pc = 0x8e3266; continue; // 8e3261: jmp 0x8e3266
      case 0x8e3263:
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 8e3263: or eax, 0xffffffff
        pc = 0x8e3266; continue;
      case 0x8e3266:
        R.push((R.eax >>> 0)); // 8e3266: push eax
        R.push(0x5); // 8e3267: push 5
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 8e3269: lea ecx, [esp + 0x10]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8e326d: call 0x785790
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 8e3272: test bl, bl
        if (R.cLE) { pc = 0x8e329b; continue; } // 8e3274: jle 0x8e329b
        pc = 0x8e3276; continue;
      case 0x8e3276:
        R.push((R.edi >>> 0)); // 8e3276: push edi
        R.esi = (((R.esp + 0xec) | 0)) | 0; // 8e3277: lea esi, [esp + 0xec]
        R.edi = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 8e327e: movsx edi, bl
        pc = 0x8e3281; continue;
      case 0x8e3281:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8e3281: mov eax, dword ptr [esi]
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 8e3283: lea ecx, [esp + 0xc]
        R.push((R.eax >>> 0)); // 8e3287: push eax
        R.push((R.ecx >>> 0)); // 8e3288: push ecx
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 8e3289: mov ecx, dword ptr [0xb7431c]
        R.call(0x7861e0, { n: 2, thisEcx: false, calleeClean: true }); // 8e328f: call 0x7861e0
        R.esi = (R.add((R.esi >>> 0), 0x4, 32)) | 0; // 8e3294: add esi, 4
        R.edi = (R.incdec((R.edi >>> 0), -1, 32)) | 0; // 8e3297: dec edi
        if (!R.zf) { pc = 0x8e3281; continue; } // 8e3298: jne 0x8e3281
        pc = 0x8e329a; continue;
      case 0x8e329a:
        R.edi = (R.pop()) | 0; // 8e329a: pop edi
        pc = 0x8e329b; continue;
      case 0x8e329b:
        R.ecx = (R.m.u32(((R.esp + 0x160) | 0) >>> 0)) | 0; // 8e329b: mov ecx, dword ptr [esp + 0x160]
        R.esi = (R.pop()) | 0; // 8e32a2: pop esi
        R.ebx = (R.pop()) | 0; // 8e32a3: pop ebx
        /* fs */ // 8e32a4: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x164, 32)) | 0; // 8e32ab: add esp, 0x164
        return R.ret(3); // 8e32b1: ret 0xc
      default: throw new Error(`f_8e3130: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
