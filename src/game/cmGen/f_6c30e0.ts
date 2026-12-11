// 0x6c30e0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 6f09b0=2tcf, 717410=0t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6c30e0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6c30e0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6c30e0:
        R.push((R.ecx >>> 0)); // 6c30e0: push ecx
        R.edx = (((R.m.u8(((R.esp + 0x8) | 0) >>> 0)) << 24 >> 24)) | 0; // 6c30e1: movsx edx, byte ptr [esp + 8]
        R.push((R.ebx >>> 0)); // 6c30e6: push ebx
        R.push((R.ebp >>> 0)); // 6c30e7: push ebp
        R.eax = (((R.edx * 8) | 0)) | 0; // 6c30e8: lea eax, [edx*8]
        R.ebp = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 6c30ef: mov ebp, dword ptr [esp + 0x18]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6c30f3: sub eax, edx
        R.push((R.esi >>> 0)); // 6c30f5: push esi
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 6c30f6: shl eax, 5
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6c30f9: sub eax, edx
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 6c30fb: xor ebx, ebx
        R.push((R.edi >>> 0)); // 6c30fd: push edi
        R.edi = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 6c30fe: mov edi, dword ptr [esp + 0x1c]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6c3102: lea eax, [eax + eax*4]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, 0x459c4000); // 6c3105: mov dword ptr [esp + 0x10], 0x459c4000
        R.esi = (((R.ecx + R.eax * 8 + 0x4796) | 0)) | 0; // 6c310d: lea esi, [ecx + eax*8 + 0x4796]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + R.eax * 8 + 0x47af) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c3114: mov al, byte ptr [ecx + eax*8 + 0x47af]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c311b: test al, al
        if (R.cL) { pc = 0x6c3173; continue; } // 6c311d: jl 0x6c3173
        pc = 0x6c311f; continue;
      case 0x6c311f:
        R.ecx = ((R.esi >>> 0)) | 0; // 6c311f: mov ecx, esi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6c3121: call 0x717410
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 6c3126: cmp ax, 1
        if (R.zf) { pc = 0x6c3173; continue; } // 6c312a: je 0x6c3173
        pc = 0x6c312c; continue;
      case 0x6c312c:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x24) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c312c: mov al, byte ptr [esp + 0x24]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c3130: test al, al
        if (!R.zf) { pc = 0x6c313a; continue; } // 6c3132: jne 0x6c313a
        pc = 0x6c3134; continue;
      case 0x6c3134:
        R.sub(R.m.u8(((R.esi + 0x2b) | 0) >>> 0), 0x1, 8); // 6c3134: cmp byte ptr [esi + 0x2b], 1
        if (!R.cLE) { pc = 0x6c3173; continue; } // 6c3138: jg 0x6c3173
        pc = 0x6c313a; continue;
      case 0x6c313a:
        R.push((R.ebp >>> 0)); // 6c313a: push ebp
        R.push((R.edi >>> 0)); // 6c313b: push edi
        R.ecx = ((R.esi >>> 0)) | 0; // 6c313c: mov ecx, esi
        R.call(0x6f09b0, { n: 2, thisEcx: true, calleeClean: true, float: true }); // 6c313e: call 0x6f09b0
        R.fcom(R.st[0], 0.0); // 6c3143: fcom qword ptr [0x9689a0]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6c3149: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x40, 8); // 6c314b: test ah, 0x40
        if (R.zf) { pc = 0x6c315c; continue; } // 6c314e: je 0x6c315c
        pc = 0x6c3150; continue;
      case 0x6c3150:
        R.eax = ((R.esi >>> 0)) | 0; // 6c3150: mov eax, esi
        R.edi = (R.pop()) | 0; // 6c3152: pop edi
        R.esi = (R.pop()) | 0; // 6c3153: pop esi
        R.ebp = (R.pop()) | 0; // 6c3154: pop ebp
        R.fpop(); // 6c3155: fstp st(0)
        R.ebx = (R.pop()) | 0; // 6c3157: pop ebx
        R.ecx = (R.pop()) | 0; // 6c3158: pop ecx
        return R.ret(4); // 6c3159: ret 0x10
      case 0x6c315c:
        R.fcom(R.st[0], 5000.0); // 6c315c: fcom dword ptr [0x968db0]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6c3162: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6c3164: test ah, 1
        if (R.zf) { pc = 0x6c3171; continue; } // 6c3167: je 0x6c3171
        pc = 0x6c3169; continue;
      case 0x6c3169:
        R.m.wf32(((R.esp + 0x10) | 0) >>> 0, R.st[0]); R.fpop(); // 6c3169: fstp dword ptr [esp + 0x10]
        R.ebx = ((R.esi >>> 0)) | 0; // 6c316d: mov ebx, esi
        pc = 0x6c3173; continue; // 6c316f: jmp 0x6c3173
      case 0x6c3171:
        R.fpop(); // 6c3171: fstp st(0)
        pc = 0x6c3173; continue;
      case 0x6c3173:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x1d7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c3173: mov al, byte ptr [esi + 0x1d7]
        R.esi = (R.add((R.esi >>> 0), 0x1be, 32)) | 0; // 6c3179: add esi, 0x1be
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c317f: test al, al
        if (R.cL) { pc = 0x6c31d5; continue; } // 6c3181: jl 0x6c31d5
        pc = 0x6c3183; continue;
      case 0x6c3183:
        R.ecx = ((R.esi >>> 0)) | 0; // 6c3183: mov ecx, esi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6c3185: call 0x717410
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 6c318a: cmp ax, 1
        if (R.zf) { pc = 0x6c31d5; continue; } // 6c318e: je 0x6c31d5
        pc = 0x6c3190; continue;
      case 0x6c3190:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x24) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c3190: mov al, byte ptr [esp + 0x24]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c3194: test al, al
        if (!R.zf) { pc = 0x6c319e; continue; } // 6c3196: jne 0x6c319e
        pc = 0x6c3198; continue;
      case 0x6c3198:
        R.sub(R.m.u8(((R.esi + 0x2b) | 0) >>> 0), 0x1, 8); // 6c3198: cmp byte ptr [esi + 0x2b], 1
        if (!R.cLE) { pc = 0x6c31d5; continue; } // 6c319c: jg 0x6c31d5
        pc = 0x6c319e; continue;
      case 0x6c319e:
        R.push((R.ebp >>> 0)); // 6c319e: push ebp
        R.push((R.edi >>> 0)); // 6c319f: push edi
        R.ecx = ((R.esi >>> 0)) | 0; // 6c31a0: mov ecx, esi
        R.call(0x6f09b0, { n: 2, thisEcx: true, calleeClean: true, float: true }); // 6c31a2: call 0x6f09b0
        R.fcom(R.st[0], 0.0); // 6c31a7: fcom qword ptr [0x9689a0]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6c31ad: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x40, 8); // 6c31af: test ah, 0x40
        if (R.zf) { pc = 0x6c31c0; continue; } // 6c31b2: je 0x6c31c0
        pc = 0x6c31b4; continue;
      case 0x6c31b4:
        R.eax = ((R.esi >>> 0)) | 0; // 6c31b4: mov eax, esi
        R.edi = (R.pop()) | 0; // 6c31b6: pop edi
        R.esi = (R.pop()) | 0; // 6c31b7: pop esi
        R.ebp = (R.pop()) | 0; // 6c31b8: pop ebp
        R.fpop(); // 6c31b9: fstp st(0)
        R.ebx = (R.pop()) | 0; // 6c31bb: pop ebx
        R.ecx = (R.pop()) | 0; // 6c31bc: pop ecx
        return R.ret(4); // 6c31bd: ret 0x10
      case 0x6c31c0:
        R.fcom(R.st[0], R.f32(((R.esp + 0x10) | 0))); // 6c31c0: fcom dword ptr [esp + 0x10]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6c31c4: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6c31c6: test ah, 1
        if (R.zf) { pc = 0x6c31d3; continue; } // 6c31c9: je 0x6c31d3
        pc = 0x6c31cb; continue;
      case 0x6c31cb:
        R.m.wf32(((R.esp + 0x10) | 0) >>> 0, R.st[0]); R.fpop(); // 6c31cb: fstp dword ptr [esp + 0x10]
        R.ebx = ((R.esi >>> 0)) | 0; // 6c31cf: mov ebx, esi
        pc = 0x6c31d5; continue; // 6c31d1: jmp 0x6c31d5
      case 0x6c31d3:
        R.fpop(); // 6c31d3: fstp st(0)
        pc = 0x6c31d5; continue;
      case 0x6c31d5:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x1d7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c31d5: mov al, byte ptr [esi + 0x1d7]
        R.esi = (R.add((R.esi >>> 0), 0x1be, 32)) | 0; // 6c31db: add esi, 0x1be
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c31e1: test al, al
        if (R.cL) { pc = 0x6c3237; continue; } // 6c31e3: jl 0x6c3237
        pc = 0x6c31e5; continue;
      case 0x6c31e5:
        R.ecx = ((R.esi >>> 0)) | 0; // 6c31e5: mov ecx, esi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6c31e7: call 0x717410
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 6c31ec: cmp ax, 1
        if (R.zf) { pc = 0x6c3237; continue; } // 6c31f0: je 0x6c3237
        pc = 0x6c31f2; continue;
      case 0x6c31f2:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x24) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c31f2: mov al, byte ptr [esp + 0x24]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c31f6: test al, al
        if (!R.zf) { pc = 0x6c3200; continue; } // 6c31f8: jne 0x6c3200
        pc = 0x6c31fa; continue;
      case 0x6c31fa:
        R.sub(R.m.u8(((R.esi + 0x2b) | 0) >>> 0), 0x1, 8); // 6c31fa: cmp byte ptr [esi + 0x2b], 1
        if (!R.cLE) { pc = 0x6c3237; continue; } // 6c31fe: jg 0x6c3237
        pc = 0x6c3200; continue;
      case 0x6c3200:
        R.push((R.ebp >>> 0)); // 6c3200: push ebp
        R.push((R.edi >>> 0)); // 6c3201: push edi
        R.ecx = ((R.esi >>> 0)) | 0; // 6c3202: mov ecx, esi
        R.call(0x6f09b0, { n: 2, thisEcx: true, calleeClean: true, float: true }); // 6c3204: call 0x6f09b0
        R.fcom(R.st[0], 0.0); // 6c3209: fcom qword ptr [0x9689a0]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6c320f: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x40, 8); // 6c3211: test ah, 0x40
        if (R.zf) { pc = 0x6c3222; continue; } // 6c3214: je 0x6c3222
        pc = 0x6c3216; continue;
      case 0x6c3216:
        R.eax = ((R.esi >>> 0)) | 0; // 6c3216: mov eax, esi
        R.edi = (R.pop()) | 0; // 6c3218: pop edi
        R.esi = (R.pop()) | 0; // 6c3219: pop esi
        R.ebp = (R.pop()) | 0; // 6c321a: pop ebp
        R.fpop(); // 6c321b: fstp st(0)
        R.ebx = (R.pop()) | 0; // 6c321d: pop ebx
        R.ecx = (R.pop()) | 0; // 6c321e: pop ecx
        return R.ret(4); // 6c321f: ret 0x10
      case 0x6c3222:
        R.fcom(R.st[0], R.f32(((R.esp + 0x10) | 0))); // 6c3222: fcom dword ptr [esp + 0x10]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6c3226: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6c3228: test ah, 1
        if (R.zf) { pc = 0x6c3235; continue; } // 6c322b: je 0x6c3235
        pc = 0x6c322d; continue;
      case 0x6c322d:
        R.m.wf32(((R.esp + 0x10) | 0) >>> 0, R.st[0]); R.fpop(); // 6c322d: fstp dword ptr [esp + 0x10]
        R.ebx = ((R.esi >>> 0)) | 0; // 6c3231: mov ebx, esi
        pc = 0x6c3237; continue; // 6c3233: jmp 0x6c3237
      case 0x6c3235:
        R.fpop(); // 6c3235: fstp st(0)
        pc = 0x6c3237; continue;
      case 0x6c3237:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x1d7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c3237: mov al, byte ptr [esi + 0x1d7]
        R.esi = (R.add((R.esi >>> 0), 0x1be, 32)) | 0; // 6c323d: add esi, 0x1be
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c3243: test al, al
        if (R.cL) { pc = 0x6c3299; continue; } // 6c3245: jl 0x6c3299
        pc = 0x6c3247; continue;
      case 0x6c3247:
        R.ecx = ((R.esi >>> 0)) | 0; // 6c3247: mov ecx, esi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6c3249: call 0x717410
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 6c324e: cmp ax, 1
        if (R.zf) { pc = 0x6c3299; continue; } // 6c3252: je 0x6c3299
        pc = 0x6c3254; continue;
      case 0x6c3254:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x24) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c3254: mov al, byte ptr [esp + 0x24]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c3258: test al, al
        if (!R.zf) { pc = 0x6c3262; continue; } // 6c325a: jne 0x6c3262
        pc = 0x6c325c; continue;
      case 0x6c325c:
        R.sub(R.m.u8(((R.esi + 0x2b) | 0) >>> 0), 0x1, 8); // 6c325c: cmp byte ptr [esi + 0x2b], 1
        if (!R.cLE) { pc = 0x6c3299; continue; } // 6c3260: jg 0x6c3299
        pc = 0x6c3262; continue;
      case 0x6c3262:
        R.push((R.ebp >>> 0)); // 6c3262: push ebp
        R.push((R.edi >>> 0)); // 6c3263: push edi
        R.ecx = ((R.esi >>> 0)) | 0; // 6c3264: mov ecx, esi
        R.call(0x6f09b0, { n: 2, thisEcx: true, calleeClean: true, float: true }); // 6c3266: call 0x6f09b0
        R.fcom(R.st[0], 0.0); // 6c326b: fcom qword ptr [0x9689a0]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6c3271: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x40, 8); // 6c3273: test ah, 0x40
        if (R.zf) { pc = 0x6c3284; continue; } // 6c3276: je 0x6c3284
        pc = 0x6c3278; continue;
      case 0x6c3278:
        R.eax = ((R.esi >>> 0)) | 0; // 6c3278: mov eax, esi
        R.edi = (R.pop()) | 0; // 6c327a: pop edi
        R.esi = (R.pop()) | 0; // 6c327b: pop esi
        R.ebp = (R.pop()) | 0; // 6c327c: pop ebp
        R.fpop(); // 6c327d: fstp st(0)
        R.ebx = (R.pop()) | 0; // 6c327f: pop ebx
        R.ecx = (R.pop()) | 0; // 6c3280: pop ecx
        return R.ret(4); // 6c3281: ret 0x10
      case 0x6c3284:
        R.fcom(R.st[0], R.f32(((R.esp + 0x10) | 0))); // 6c3284: fcom dword ptr [esp + 0x10]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6c3288: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6c328a: test ah, 1
        if (R.zf) { pc = 0x6c3297; continue; } // 6c328d: je 0x6c3297
        pc = 0x6c328f; continue;
      case 0x6c328f:
        R.m.wf32(((R.esp + 0x10) | 0) >>> 0, R.st[0]); R.fpop(); // 6c328f: fstp dword ptr [esp + 0x10]
        R.ebx = ((R.esi >>> 0)) | 0; // 6c3293: mov ebx, esi
        pc = 0x6c3299; continue; // 6c3295: jmp 0x6c3299
      case 0x6c3297:
        R.fpop(); // 6c3297: fstp st(0)
        pc = 0x6c3299; continue;
      case 0x6c3299:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x1d7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c3299: mov al, byte ptr [esi + 0x1d7]
        R.esi = (R.add((R.esi >>> 0), 0x1be, 32)) | 0; // 6c329f: add esi, 0x1be
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c32a5: test al, al
        if (R.cL) { pc = 0x6c32fb; continue; } // 6c32a7: jl 0x6c32fb
        pc = 0x6c32a9; continue;
      case 0x6c32a9:
        R.ecx = ((R.esi >>> 0)) | 0; // 6c32a9: mov ecx, esi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6c32ab: call 0x717410
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 6c32b0: cmp ax, 1
        if (R.zf) { pc = 0x6c32fb; continue; } // 6c32b4: je 0x6c32fb
        pc = 0x6c32b6; continue;
      case 0x6c32b6:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x24) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c32b6: mov al, byte ptr [esp + 0x24]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c32ba: test al, al
        if (!R.zf) { pc = 0x6c32c4; continue; } // 6c32bc: jne 0x6c32c4
        pc = 0x6c32be; continue;
      case 0x6c32be:
        R.sub(R.m.u8(((R.esi + 0x2b) | 0) >>> 0), 0x1, 8); // 6c32be: cmp byte ptr [esi + 0x2b], 1
        if (!R.cLE) { pc = 0x6c32fb; continue; } // 6c32c2: jg 0x6c32fb
        pc = 0x6c32c4; continue;
      case 0x6c32c4:
        R.push((R.ebp >>> 0)); // 6c32c4: push ebp
        R.push((R.edi >>> 0)); // 6c32c5: push edi
        R.ecx = ((R.esi >>> 0)) | 0; // 6c32c6: mov ecx, esi
        R.call(0x6f09b0, { n: 2, thisEcx: true, calleeClean: true, float: true }); // 6c32c8: call 0x6f09b0
        R.fcom(R.st[0], 0.0); // 6c32cd: fcom qword ptr [0x9689a0]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6c32d3: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x40, 8); // 6c32d5: test ah, 0x40
        if (R.zf) { pc = 0x6c32e6; continue; } // 6c32d8: je 0x6c32e6
        pc = 0x6c32da; continue;
      case 0x6c32da:
        R.eax = ((R.esi >>> 0)) | 0; // 6c32da: mov eax, esi
        R.edi = (R.pop()) | 0; // 6c32dc: pop edi
        R.esi = (R.pop()) | 0; // 6c32dd: pop esi
        R.ebp = (R.pop()) | 0; // 6c32de: pop ebp
        R.fpop(); // 6c32df: fstp st(0)
        R.ebx = (R.pop()) | 0; // 6c32e1: pop ebx
        R.ecx = (R.pop()) | 0; // 6c32e2: pop ecx
        return R.ret(4); // 6c32e3: ret 0x10
      case 0x6c32e6:
        R.fcom(R.st[0], R.f32(((R.esp + 0x10) | 0))); // 6c32e6: fcom dword ptr [esp + 0x10]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6c32ea: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6c32ec: test ah, 1
        if (R.zf) { pc = 0x6c32f9; continue; } // 6c32ef: je 0x6c32f9
        pc = 0x6c32f1; continue;
      case 0x6c32f1:
        R.m.wf32(((R.esp + 0x10) | 0) >>> 0, R.st[0]); R.fpop(); // 6c32f1: fstp dword ptr [esp + 0x10]
        R.ebx = ((R.esi >>> 0)) | 0; // 6c32f5: mov ebx, esi
        pc = 0x6c32fb; continue; // 6c32f7: jmp 0x6c32fb
      case 0x6c32f9:
        R.fpop(); // 6c32f9: fstp st(0)
        pc = 0x6c32fb; continue;
      case 0x6c32fb:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x1d7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c32fb: mov al, byte ptr [esi + 0x1d7]
        R.esi = (R.add((R.esi >>> 0), 0x1be, 32)) | 0; // 6c3301: add esi, 0x1be
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c3307: test al, al
        if (R.cL) { pc = 0x6c335d; continue; } // 6c3309: jl 0x6c335d
        pc = 0x6c330b; continue;
      case 0x6c330b:
        R.ecx = ((R.esi >>> 0)) | 0; // 6c330b: mov ecx, esi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6c330d: call 0x717410
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 6c3312: cmp ax, 1
        if (R.zf) { pc = 0x6c335d; continue; } // 6c3316: je 0x6c335d
        pc = 0x6c3318; continue;
      case 0x6c3318:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x24) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c3318: mov al, byte ptr [esp + 0x24]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c331c: test al, al
        if (!R.zf) { pc = 0x6c3326; continue; } // 6c331e: jne 0x6c3326
        pc = 0x6c3320; continue;
      case 0x6c3320:
        R.sub(R.m.u8(((R.esi + 0x2b) | 0) >>> 0), 0x1, 8); // 6c3320: cmp byte ptr [esi + 0x2b], 1
        if (!R.cLE) { pc = 0x6c335d; continue; } // 6c3324: jg 0x6c335d
        pc = 0x6c3326; continue;
      case 0x6c3326:
        R.push((R.ebp >>> 0)); // 6c3326: push ebp
        R.push((R.edi >>> 0)); // 6c3327: push edi
        R.ecx = ((R.esi >>> 0)) | 0; // 6c3328: mov ecx, esi
        R.call(0x6f09b0, { n: 2, thisEcx: true, calleeClean: true, float: true }); // 6c332a: call 0x6f09b0
        R.fcom(R.st[0], 0.0); // 6c332f: fcom qword ptr [0x9689a0]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6c3335: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x40, 8); // 6c3337: test ah, 0x40
        if (R.zf) { pc = 0x6c3348; continue; } // 6c333a: je 0x6c3348
        pc = 0x6c333c; continue;
      case 0x6c333c:
        R.eax = ((R.esi >>> 0)) | 0; // 6c333c: mov eax, esi
        R.edi = (R.pop()) | 0; // 6c333e: pop edi
        R.esi = (R.pop()) | 0; // 6c333f: pop esi
        R.ebp = (R.pop()) | 0; // 6c3340: pop ebp
        R.fpop(); // 6c3341: fstp st(0)
        R.ebx = (R.pop()) | 0; // 6c3343: pop ebx
        R.ecx = (R.pop()) | 0; // 6c3344: pop ecx
        return R.ret(4); // 6c3345: ret 0x10
      case 0x6c3348:
        R.fcom(R.st[0], R.f32(((R.esp + 0x10) | 0))); // 6c3348: fcom dword ptr [esp + 0x10]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6c334c: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6c334e: test ah, 1
        if (R.zf) { pc = 0x6c335b; continue; } // 6c3351: je 0x6c335b
        pc = 0x6c3353; continue;
      case 0x6c3353:
        R.m.wf32(((R.esp + 0x10) | 0) >>> 0, R.st[0]); R.fpop(); // 6c3353: fstp dword ptr [esp + 0x10]
        R.ebx = ((R.esi >>> 0)) | 0; // 6c3357: mov ebx, esi
        pc = 0x6c335d; continue; // 6c3359: jmp 0x6c335d
      case 0x6c335b:
        R.fpop(); // 6c335b: fstp st(0)
        pc = 0x6c335d; continue;
      case 0x6c335d:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x1d7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c335d: mov al, byte ptr [esi + 0x1d7]
        R.esi = (R.add((R.esi >>> 0), 0x1be, 32)) | 0; // 6c3363: add esi, 0x1be
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c3369: test al, al
        if (R.cL) { pc = 0x6c33bf; continue; } // 6c336b: jl 0x6c33bf
        pc = 0x6c336d; continue;
      case 0x6c336d:
        R.ecx = ((R.esi >>> 0)) | 0; // 6c336d: mov ecx, esi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6c336f: call 0x717410
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 6c3374: cmp ax, 1
        if (R.zf) { pc = 0x6c33bf; continue; } // 6c3378: je 0x6c33bf
        pc = 0x6c337a; continue;
      case 0x6c337a:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x24) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c337a: mov al, byte ptr [esp + 0x24]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c337e: test al, al
        if (!R.zf) { pc = 0x6c3388; continue; } // 6c3380: jne 0x6c3388
        pc = 0x6c3382; continue;
      case 0x6c3382:
        R.sub(R.m.u8(((R.esi + 0x2b) | 0) >>> 0), 0x1, 8); // 6c3382: cmp byte ptr [esi + 0x2b], 1
        if (!R.cLE) { pc = 0x6c33bf; continue; } // 6c3386: jg 0x6c33bf
        pc = 0x6c3388; continue;
      case 0x6c3388:
        R.push((R.ebp >>> 0)); // 6c3388: push ebp
        R.push((R.edi >>> 0)); // 6c3389: push edi
        R.ecx = ((R.esi >>> 0)) | 0; // 6c338a: mov ecx, esi
        R.call(0x6f09b0, { n: 2, thisEcx: true, calleeClean: true, float: true }); // 6c338c: call 0x6f09b0
        R.fcom(R.st[0], 0.0); // 6c3391: fcom qword ptr [0x9689a0]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6c3397: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x40, 8); // 6c3399: test ah, 0x40
        if (R.zf) { pc = 0x6c33aa; continue; } // 6c339c: je 0x6c33aa
        pc = 0x6c339e; continue;
      case 0x6c339e:
        R.eax = ((R.esi >>> 0)) | 0; // 6c339e: mov eax, esi
        R.edi = (R.pop()) | 0; // 6c33a0: pop edi
        R.esi = (R.pop()) | 0; // 6c33a1: pop esi
        R.ebp = (R.pop()) | 0; // 6c33a2: pop ebp
        R.fpop(); // 6c33a3: fstp st(0)
        R.ebx = (R.pop()) | 0; // 6c33a5: pop ebx
        R.ecx = (R.pop()) | 0; // 6c33a6: pop ecx
        return R.ret(4); // 6c33a7: ret 0x10
      case 0x6c33aa:
        R.fcom(R.st[0], R.f32(((R.esp + 0x10) | 0))); // 6c33aa: fcom dword ptr [esp + 0x10]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6c33ae: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6c33b0: test ah, 1
        if (R.zf) { pc = 0x6c33bd; continue; } // 6c33b3: je 0x6c33bd
        pc = 0x6c33b5; continue;
      case 0x6c33b5:
        R.m.wf32(((R.esp + 0x10) | 0) >>> 0, R.st[0]); R.fpop(); // 6c33b5: fstp dword ptr [esp + 0x10]
        R.ebx = ((R.esi >>> 0)) | 0; // 6c33b9: mov ebx, esi
        pc = 0x6c33bf; continue; // 6c33bb: jmp 0x6c33bf
      case 0x6c33bd:
        R.fpop(); // 6c33bd: fstp st(0)
        pc = 0x6c33bf; continue;
      case 0x6c33bf:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x1d7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c33bf: mov al, byte ptr [esi + 0x1d7]
        R.esi = (R.add((R.esi >>> 0), 0x1be, 32)) | 0; // 6c33c5: add esi, 0x1be
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c33cb: test al, al
        if (R.cL) { pc = 0x6c3421; continue; } // 6c33cd: jl 0x6c3421
        pc = 0x6c33cf; continue;
      case 0x6c33cf:
        R.ecx = ((R.esi >>> 0)) | 0; // 6c33cf: mov ecx, esi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6c33d1: call 0x717410
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 6c33d6: cmp ax, 1
        if (R.zf) { pc = 0x6c3421; continue; } // 6c33da: je 0x6c3421
        pc = 0x6c33dc; continue;
      case 0x6c33dc:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x24) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c33dc: mov al, byte ptr [esp + 0x24]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c33e0: test al, al
        if (!R.zf) { pc = 0x6c33ea; continue; } // 6c33e2: jne 0x6c33ea
        pc = 0x6c33e4; continue;
      case 0x6c33e4:
        R.sub(R.m.u8(((R.esi + 0x2b) | 0) >>> 0), 0x1, 8); // 6c33e4: cmp byte ptr [esi + 0x2b], 1
        if (!R.cLE) { pc = 0x6c3421; continue; } // 6c33e8: jg 0x6c3421
        pc = 0x6c33ea; continue;
      case 0x6c33ea:
        R.push((R.ebp >>> 0)); // 6c33ea: push ebp
        R.push((R.edi >>> 0)); // 6c33eb: push edi
        R.ecx = ((R.esi >>> 0)) | 0; // 6c33ec: mov ecx, esi
        R.call(0x6f09b0, { n: 2, thisEcx: true, calleeClean: true, float: true }); // 6c33ee: call 0x6f09b0
        R.fcom(R.st[0], 0.0); // 6c33f3: fcom qword ptr [0x9689a0]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6c33f9: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x40, 8); // 6c33fb: test ah, 0x40
        if (R.zf) { pc = 0x6c340c; continue; } // 6c33fe: je 0x6c340c
        pc = 0x6c3400; continue;
      case 0x6c3400:
        R.eax = ((R.esi >>> 0)) | 0; // 6c3400: mov eax, esi
        R.edi = (R.pop()) | 0; // 6c3402: pop edi
        R.esi = (R.pop()) | 0; // 6c3403: pop esi
        R.ebp = (R.pop()) | 0; // 6c3404: pop ebp
        R.fpop(); // 6c3405: fstp st(0)
        R.ebx = (R.pop()) | 0; // 6c3407: pop ebx
        R.ecx = (R.pop()) | 0; // 6c3408: pop ecx
        return R.ret(4); // 6c3409: ret 0x10
      case 0x6c340c:
        R.fcom(R.st[0], R.f32(((R.esp + 0x10) | 0))); // 6c340c: fcom dword ptr [esp + 0x10]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6c3410: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6c3412: test ah, 1
        if (R.zf) { pc = 0x6c341f; continue; } // 6c3415: je 0x6c341f
        pc = 0x6c3417; continue;
      case 0x6c3417:
        R.m.wf32(((R.esp + 0x10) | 0) >>> 0, R.st[0]); R.fpop(); // 6c3417: fstp dword ptr [esp + 0x10]
        R.ebx = ((R.esi >>> 0)) | 0; // 6c341b: mov ebx, esi
        pc = 0x6c3421; continue; // 6c341d: jmp 0x6c3421
      case 0x6c341f:
        R.fpop(); // 6c341f: fstp st(0)
        pc = 0x6c3421; continue;
      case 0x6c3421:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x1d7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c3421: mov al, byte ptr [esi + 0x1d7]
        R.esi = (R.add((R.esi >>> 0), 0x1be, 32)) | 0; // 6c3427: add esi, 0x1be
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c342d: test al, al
        if (R.cL) { pc = 0x6c3483; continue; } // 6c342f: jl 0x6c3483
        pc = 0x6c3431; continue;
      case 0x6c3431:
        R.ecx = ((R.esi >>> 0)) | 0; // 6c3431: mov ecx, esi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6c3433: call 0x717410
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 6c3438: cmp ax, 1
        if (R.zf) { pc = 0x6c3483; continue; } // 6c343c: je 0x6c3483
        pc = 0x6c343e; continue;
      case 0x6c343e:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x24) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c343e: mov al, byte ptr [esp + 0x24]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c3442: test al, al
        if (!R.zf) { pc = 0x6c344c; continue; } // 6c3444: jne 0x6c344c
        pc = 0x6c3446; continue;
      case 0x6c3446:
        R.sub(R.m.u8(((R.esi + 0x2b) | 0) >>> 0), 0x1, 8); // 6c3446: cmp byte ptr [esi + 0x2b], 1
        if (!R.cLE) { pc = 0x6c3483; continue; } // 6c344a: jg 0x6c3483
        pc = 0x6c344c; continue;
      case 0x6c344c:
        R.push((R.ebp >>> 0)); // 6c344c: push ebp
        R.push((R.edi >>> 0)); // 6c344d: push edi
        R.ecx = ((R.esi >>> 0)) | 0; // 6c344e: mov ecx, esi
        R.call(0x6f09b0, { n: 2, thisEcx: true, calleeClean: true, float: true }); // 6c3450: call 0x6f09b0
        R.fcom(R.st[0], 0.0); // 6c3455: fcom qword ptr [0x9689a0]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6c345b: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x40, 8); // 6c345d: test ah, 0x40
        if (R.zf) { pc = 0x6c346e; continue; } // 6c3460: je 0x6c346e
        pc = 0x6c3462; continue;
      case 0x6c3462:
        R.eax = ((R.esi >>> 0)) | 0; // 6c3462: mov eax, esi
        R.edi = (R.pop()) | 0; // 6c3464: pop edi
        R.esi = (R.pop()) | 0; // 6c3465: pop esi
        R.ebp = (R.pop()) | 0; // 6c3466: pop ebp
        R.fpop(); // 6c3467: fstp st(0)
        R.ebx = (R.pop()) | 0; // 6c3469: pop ebx
        R.ecx = (R.pop()) | 0; // 6c346a: pop ecx
        return R.ret(4); // 6c346b: ret 0x10
      case 0x6c346e:
        R.fcom(R.st[0], R.f32(((R.esp + 0x10) | 0))); // 6c346e: fcom dword ptr [esp + 0x10]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6c3472: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6c3474: test ah, 1
        if (R.zf) { pc = 0x6c3481; continue; } // 6c3477: je 0x6c3481
        pc = 0x6c3479; continue;
      case 0x6c3479:
        R.m.wf32(((R.esp + 0x10) | 0) >>> 0, R.st[0]); R.fpop(); // 6c3479: fstp dword ptr [esp + 0x10]
        R.ebx = ((R.esi >>> 0)) | 0; // 6c347d: mov ebx, esi
        pc = 0x6c3483; continue; // 6c347f: jmp 0x6c3483
      case 0x6c3481:
        R.fpop(); // 6c3481: fstp st(0)
        pc = 0x6c3483; continue;
      case 0x6c3483:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x1d7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c3483: mov al, byte ptr [esi + 0x1d7]
        R.esi = (R.add((R.esi >>> 0), 0x1be, 32)) | 0; // 6c3489: add esi, 0x1be
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c348f: test al, al
        if (R.cL) { pc = 0x6c34e5; continue; } // 6c3491: jl 0x6c34e5
        pc = 0x6c3493; continue;
      case 0x6c3493:
        R.ecx = ((R.esi >>> 0)) | 0; // 6c3493: mov ecx, esi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6c3495: call 0x717410
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 6c349a: cmp ax, 1
        if (R.zf) { pc = 0x6c34e5; continue; } // 6c349e: je 0x6c34e5
        pc = 0x6c34a0; continue;
      case 0x6c34a0:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x24) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c34a0: mov al, byte ptr [esp + 0x24]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c34a4: test al, al
        if (!R.zf) { pc = 0x6c34ae; continue; } // 6c34a6: jne 0x6c34ae
        pc = 0x6c34a8; continue;
      case 0x6c34a8:
        R.sub(R.m.u8(((R.esi + 0x2b) | 0) >>> 0), 0x1, 8); // 6c34a8: cmp byte ptr [esi + 0x2b], 1
        if (!R.cLE) { pc = 0x6c34e5; continue; } // 6c34ac: jg 0x6c34e5
        pc = 0x6c34ae; continue;
      case 0x6c34ae:
        R.push((R.ebp >>> 0)); // 6c34ae: push ebp
        R.push((R.edi >>> 0)); // 6c34af: push edi
        R.ecx = ((R.esi >>> 0)) | 0; // 6c34b0: mov ecx, esi
        R.call(0x6f09b0, { n: 2, thisEcx: true, calleeClean: true, float: true }); // 6c34b2: call 0x6f09b0
        R.fcom(R.st[0], 0.0); // 6c34b7: fcom qword ptr [0x9689a0]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6c34bd: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x40, 8); // 6c34bf: test ah, 0x40
        if (R.zf) { pc = 0x6c34d0; continue; } // 6c34c2: je 0x6c34d0
        pc = 0x6c34c4; continue;
      case 0x6c34c4:
        R.eax = ((R.esi >>> 0)) | 0; // 6c34c4: mov eax, esi
        R.edi = (R.pop()) | 0; // 6c34c6: pop edi
        R.esi = (R.pop()) | 0; // 6c34c7: pop esi
        R.ebp = (R.pop()) | 0; // 6c34c8: pop ebp
        R.fpop(); // 6c34c9: fstp st(0)
        R.ebx = (R.pop()) | 0; // 6c34cb: pop ebx
        R.ecx = (R.pop()) | 0; // 6c34cc: pop ecx
        return R.ret(4); // 6c34cd: ret 0x10
      case 0x6c34d0:
        R.fcom(R.st[0], R.f32(((R.esp + 0x10) | 0))); // 6c34d0: fcom dword ptr [esp + 0x10]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6c34d4: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6c34d6: test ah, 1
        if (R.zf) { pc = 0x6c34e3; continue; } // 6c34d9: je 0x6c34e3
        pc = 0x6c34db; continue;
      case 0x6c34db:
        R.m.wf32(((R.esp + 0x10) | 0) >>> 0, R.st[0]); R.fpop(); // 6c34db: fstp dword ptr [esp + 0x10]
        R.ebx = ((R.esi >>> 0)) | 0; // 6c34df: mov ebx, esi
        pc = 0x6c34e5; continue; // 6c34e1: jmp 0x6c34e5
      case 0x6c34e3:
        R.fpop(); // 6c34e3: fstp st(0)
        pc = 0x6c34e5; continue;
      case 0x6c34e5:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x1d7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c34e5: mov al, byte ptr [esi + 0x1d7]
        R.esi = (R.add((R.esi >>> 0), 0x1be, 32)) | 0; // 6c34eb: add esi, 0x1be
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c34f1: test al, al
        if (R.cL) { pc = 0x6c3547; continue; } // 6c34f3: jl 0x6c3547
        pc = 0x6c34f5; continue;
      case 0x6c34f5:
        R.ecx = ((R.esi >>> 0)) | 0; // 6c34f5: mov ecx, esi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6c34f7: call 0x717410
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 6c34fc: cmp ax, 1
        if (R.zf) { pc = 0x6c3547; continue; } // 6c3500: je 0x6c3547
        pc = 0x6c3502; continue;
      case 0x6c3502:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x24) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c3502: mov al, byte ptr [esp + 0x24]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c3506: test al, al
        if (!R.zf) { pc = 0x6c3510; continue; } // 6c3508: jne 0x6c3510
        pc = 0x6c350a; continue;
      case 0x6c350a:
        R.sub(R.m.u8(((R.esi + 0x2b) | 0) >>> 0), 0x1, 8); // 6c350a: cmp byte ptr [esi + 0x2b], 1
        if (!R.cLE) { pc = 0x6c3547; continue; } // 6c350e: jg 0x6c3547
        pc = 0x6c3510; continue;
      case 0x6c3510:
        R.push((R.ebp >>> 0)); // 6c3510: push ebp
        R.push((R.edi >>> 0)); // 6c3511: push edi
        R.ecx = ((R.esi >>> 0)) | 0; // 6c3512: mov ecx, esi
        R.call(0x6f09b0, { n: 2, thisEcx: true, calleeClean: true, float: true }); // 6c3514: call 0x6f09b0
        R.fcom(R.st[0], 0.0); // 6c3519: fcom qword ptr [0x9689a0]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6c351f: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x40, 8); // 6c3521: test ah, 0x40
        if (R.zf) { pc = 0x6c3532; continue; } // 6c3524: je 0x6c3532
        pc = 0x6c3526; continue;
      case 0x6c3526:
        R.eax = ((R.esi >>> 0)) | 0; // 6c3526: mov eax, esi
        R.edi = (R.pop()) | 0; // 6c3528: pop edi
        R.esi = (R.pop()) | 0; // 6c3529: pop esi
        R.ebp = (R.pop()) | 0; // 6c352a: pop ebp
        R.fpop(); // 6c352b: fstp st(0)
        R.ebx = (R.pop()) | 0; // 6c352d: pop ebx
        R.ecx = (R.pop()) | 0; // 6c352e: pop ecx
        return R.ret(4); // 6c352f: ret 0x10
      case 0x6c3532:
        R.fcom(R.st[0], R.f32(((R.esp + 0x10) | 0))); // 6c3532: fcom dword ptr [esp + 0x10]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6c3536: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6c3538: test ah, 1
        if (R.zf) { pc = 0x6c3545; continue; } // 6c353b: je 0x6c3545
        pc = 0x6c353d; continue;
      case 0x6c353d:
        R.m.wf32(((R.esp + 0x10) | 0) >>> 0, R.st[0]); R.fpop(); // 6c353d: fstp dword ptr [esp + 0x10]
        R.ebx = ((R.esi >>> 0)) | 0; // 6c3541: mov ebx, esi
        pc = 0x6c3547; continue; // 6c3543: jmp 0x6c3547
      case 0x6c3545:
        R.fpop(); // 6c3545: fstp st(0)
        pc = 0x6c3547; continue;
      case 0x6c3547:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x1d7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c3547: mov al, byte ptr [esi + 0x1d7]
        R.esi = (R.add((R.esi >>> 0), 0x1be, 32)) | 0; // 6c354d: add esi, 0x1be
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c3553: test al, al
        if (R.cL) { pc = 0x6c35a9; continue; } // 6c3555: jl 0x6c35a9
        pc = 0x6c3557; continue;
      case 0x6c3557:
        R.ecx = ((R.esi >>> 0)) | 0; // 6c3557: mov ecx, esi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6c3559: call 0x717410
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 6c355e: cmp ax, 1
        if (R.zf) { pc = 0x6c35a9; continue; } // 6c3562: je 0x6c35a9
        pc = 0x6c3564; continue;
      case 0x6c3564:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x24) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c3564: mov al, byte ptr [esp + 0x24]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c3568: test al, al
        if (!R.zf) { pc = 0x6c3572; continue; } // 6c356a: jne 0x6c3572
        pc = 0x6c356c; continue;
      case 0x6c356c:
        R.sub(R.m.u8(((R.esi + 0x2b) | 0) >>> 0), 0x1, 8); // 6c356c: cmp byte ptr [esi + 0x2b], 1
        if (!R.cLE) { pc = 0x6c35a9; continue; } // 6c3570: jg 0x6c35a9
        pc = 0x6c3572; continue;
      case 0x6c3572:
        R.push((R.ebp >>> 0)); // 6c3572: push ebp
        R.push((R.edi >>> 0)); // 6c3573: push edi
        R.ecx = ((R.esi >>> 0)) | 0; // 6c3574: mov ecx, esi
        R.call(0x6f09b0, { n: 2, thisEcx: true, calleeClean: true, float: true }); // 6c3576: call 0x6f09b0
        R.fcom(R.st[0], 0.0); // 6c357b: fcom qword ptr [0x9689a0]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6c3581: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x40, 8); // 6c3583: test ah, 0x40
        if (R.zf) { pc = 0x6c3594; continue; } // 6c3586: je 0x6c3594
        pc = 0x6c3588; continue;
      case 0x6c3588:
        R.eax = ((R.esi >>> 0)) | 0; // 6c3588: mov eax, esi
        R.edi = (R.pop()) | 0; // 6c358a: pop edi
        R.esi = (R.pop()) | 0; // 6c358b: pop esi
        R.ebp = (R.pop()) | 0; // 6c358c: pop ebp
        R.fpop(); // 6c358d: fstp st(0)
        R.ebx = (R.pop()) | 0; // 6c358f: pop ebx
        R.ecx = (R.pop()) | 0; // 6c3590: pop ecx
        return R.ret(4); // 6c3591: ret 0x10
      case 0x6c3594:
        R.fcom(R.st[0], R.f32(((R.esp + 0x10) | 0))); // 6c3594: fcom dword ptr [esp + 0x10]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6c3598: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6c359a: test ah, 1
        if (R.zf) { pc = 0x6c35a7; continue; } // 6c359d: je 0x6c35a7
        pc = 0x6c359f; continue;
      case 0x6c359f:
        R.m.wf32(((R.esp + 0x10) | 0) >>> 0, R.st[0]); R.fpop(); // 6c359f: fstp dword ptr [esp + 0x10]
        R.ebx = ((R.esi >>> 0)) | 0; // 6c35a3: mov ebx, esi
        pc = 0x6c35a9; continue; // 6c35a5: jmp 0x6c35a9
      case 0x6c35a7:
        R.fpop(); // 6c35a7: fstp st(0)
        pc = 0x6c35a9; continue;
      case 0x6c35a9:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x1d7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c35a9: mov al, byte ptr [esi + 0x1d7]
        R.esi = (R.add((R.esi >>> 0), 0x1be, 32)) | 0; // 6c35af: add esi, 0x1be
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c35b5: test al, al
        if (R.cL) { pc = 0x6c360b; continue; } // 6c35b7: jl 0x6c360b
        pc = 0x6c35b9; continue;
      case 0x6c35b9:
        R.ecx = ((R.esi >>> 0)) | 0; // 6c35b9: mov ecx, esi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6c35bb: call 0x717410
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 6c35c0: cmp ax, 1
        if (R.zf) { pc = 0x6c360b; continue; } // 6c35c4: je 0x6c360b
        pc = 0x6c35c6; continue;
      case 0x6c35c6:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x24) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c35c6: mov al, byte ptr [esp + 0x24]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c35ca: test al, al
        if (!R.zf) { pc = 0x6c35d4; continue; } // 6c35cc: jne 0x6c35d4
        pc = 0x6c35ce; continue;
      case 0x6c35ce:
        R.sub(R.m.u8(((R.esi + 0x2b) | 0) >>> 0), 0x1, 8); // 6c35ce: cmp byte ptr [esi + 0x2b], 1
        if (!R.cLE) { pc = 0x6c360b; continue; } // 6c35d2: jg 0x6c360b
        pc = 0x6c35d4; continue;
      case 0x6c35d4:
        R.push((R.ebp >>> 0)); // 6c35d4: push ebp
        R.push((R.edi >>> 0)); // 6c35d5: push edi
        R.ecx = ((R.esi >>> 0)) | 0; // 6c35d6: mov ecx, esi
        R.call(0x6f09b0, { n: 2, thisEcx: true, calleeClean: true, float: true }); // 6c35d8: call 0x6f09b0
        R.fcom(R.st[0], 0.0); // 6c35dd: fcom qword ptr [0x9689a0]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6c35e3: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x40, 8); // 6c35e5: test ah, 0x40
        if (R.zf) { pc = 0x6c35f6; continue; } // 6c35e8: je 0x6c35f6
        pc = 0x6c35ea; continue;
      case 0x6c35ea:
        R.eax = ((R.esi >>> 0)) | 0; // 6c35ea: mov eax, esi
        R.edi = (R.pop()) | 0; // 6c35ec: pop edi
        R.esi = (R.pop()) | 0; // 6c35ed: pop esi
        R.ebp = (R.pop()) | 0; // 6c35ee: pop ebp
        R.fpop(); // 6c35ef: fstp st(0)
        R.ebx = (R.pop()) | 0; // 6c35f1: pop ebx
        R.ecx = (R.pop()) | 0; // 6c35f2: pop ecx
        return R.ret(4); // 6c35f3: ret 0x10
      case 0x6c35f6:
        R.fcom(R.st[0], R.f32(((R.esp + 0x10) | 0))); // 6c35f6: fcom dword ptr [esp + 0x10]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6c35fa: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6c35fc: test ah, 1
        if (R.zf) { pc = 0x6c3609; continue; } // 6c35ff: je 0x6c3609
        pc = 0x6c3601; continue;
      case 0x6c3601:
        R.m.wf32(((R.esp + 0x10) | 0) >>> 0, R.st[0]); R.fpop(); // 6c3601: fstp dword ptr [esp + 0x10]
        R.ebx = ((R.esi >>> 0)) | 0; // 6c3605: mov ebx, esi
        pc = 0x6c360b; continue; // 6c3607: jmp 0x6c360b
      case 0x6c3609:
        R.fpop(); // 6c3609: fstp st(0)
        pc = 0x6c360b; continue;
      case 0x6c360b:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x1d7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c360b: mov al, byte ptr [esi + 0x1d7]
        R.esi = (R.add((R.esi >>> 0), 0x1be, 32)) | 0; // 6c3611: add esi, 0x1be
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c3617: test al, al
        if (R.cL) { pc = 0x6c366d; continue; } // 6c3619: jl 0x6c366d
        pc = 0x6c361b; continue;
      case 0x6c361b:
        R.ecx = ((R.esi >>> 0)) | 0; // 6c361b: mov ecx, esi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6c361d: call 0x717410
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 6c3622: cmp ax, 1
        if (R.zf) { pc = 0x6c366d; continue; } // 6c3626: je 0x6c366d
        pc = 0x6c3628; continue;
      case 0x6c3628:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x24) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c3628: mov al, byte ptr [esp + 0x24]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c362c: test al, al
        if (!R.zf) { pc = 0x6c3636; continue; } // 6c362e: jne 0x6c3636
        pc = 0x6c3630; continue;
      case 0x6c3630:
        R.sub(R.m.u8(((R.esi + 0x2b) | 0) >>> 0), 0x1, 8); // 6c3630: cmp byte ptr [esi + 0x2b], 1
        if (!R.cLE) { pc = 0x6c366d; continue; } // 6c3634: jg 0x6c366d
        pc = 0x6c3636; continue;
      case 0x6c3636:
        R.push((R.ebp >>> 0)); // 6c3636: push ebp
        R.push((R.edi >>> 0)); // 6c3637: push edi
        R.ecx = ((R.esi >>> 0)) | 0; // 6c3638: mov ecx, esi
        R.call(0x6f09b0, { n: 2, thisEcx: true, calleeClean: true, float: true }); // 6c363a: call 0x6f09b0
        R.fcom(R.st[0], 0.0); // 6c363f: fcom qword ptr [0x9689a0]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6c3645: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x40, 8); // 6c3647: test ah, 0x40
        if (R.zf) { pc = 0x6c3658; continue; } // 6c364a: je 0x6c3658
        pc = 0x6c364c; continue;
      case 0x6c364c:
        R.eax = ((R.esi >>> 0)) | 0; // 6c364c: mov eax, esi
        R.edi = (R.pop()) | 0; // 6c364e: pop edi
        R.esi = (R.pop()) | 0; // 6c364f: pop esi
        R.ebp = (R.pop()) | 0; // 6c3650: pop ebp
        R.fpop(); // 6c3651: fstp st(0)
        R.ebx = (R.pop()) | 0; // 6c3653: pop ebx
        R.ecx = (R.pop()) | 0; // 6c3654: pop ecx
        return R.ret(4); // 6c3655: ret 0x10
      case 0x6c3658:
        R.fcom(R.st[0], R.f32(((R.esp + 0x10) | 0))); // 6c3658: fcom dword ptr [esp + 0x10]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6c365c: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6c365e: test ah, 1
        if (R.zf) { pc = 0x6c366b; continue; } // 6c3661: je 0x6c366b
        pc = 0x6c3663; continue;
      case 0x6c3663:
        R.m.wf32(((R.esp + 0x10) | 0) >>> 0, R.st[0]); R.fpop(); // 6c3663: fstp dword ptr [esp + 0x10]
        R.ebx = ((R.esi >>> 0)) | 0; // 6c3667: mov ebx, esi
        pc = 0x6c366d; continue; // 6c3669: jmp 0x6c366d
      case 0x6c366b:
        R.fpop(); // 6c366b: fstp st(0)
        pc = 0x6c366d; continue;
      case 0x6c366d:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x1d7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c366d: mov al, byte ptr [esi + 0x1d7]
        R.esi = (R.add((R.esi >>> 0), 0x1be, 32)) | 0; // 6c3673: add esi, 0x1be
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c3679: test al, al
        if (R.cL) { pc = 0x6c36cf; continue; } // 6c367b: jl 0x6c36cf
        pc = 0x6c367d; continue;
      case 0x6c367d:
        R.ecx = ((R.esi >>> 0)) | 0; // 6c367d: mov ecx, esi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6c367f: call 0x717410
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 6c3684: cmp ax, 1
        if (R.zf) { pc = 0x6c36cf; continue; } // 6c3688: je 0x6c36cf
        pc = 0x6c368a; continue;
      case 0x6c368a:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x24) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c368a: mov al, byte ptr [esp + 0x24]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c368e: test al, al
        if (!R.zf) { pc = 0x6c3698; continue; } // 6c3690: jne 0x6c3698
        pc = 0x6c3692; continue;
      case 0x6c3692:
        R.sub(R.m.u8(((R.esi + 0x2b) | 0) >>> 0), 0x1, 8); // 6c3692: cmp byte ptr [esi + 0x2b], 1
        if (!R.cLE) { pc = 0x6c36cf; continue; } // 6c3696: jg 0x6c36cf
        pc = 0x6c3698; continue;
      case 0x6c3698:
        R.push((R.ebp >>> 0)); // 6c3698: push ebp
        R.push((R.edi >>> 0)); // 6c3699: push edi
        R.ecx = ((R.esi >>> 0)) | 0; // 6c369a: mov ecx, esi
        R.call(0x6f09b0, { n: 2, thisEcx: true, calleeClean: true, float: true }); // 6c369c: call 0x6f09b0
        R.fcom(R.st[0], 0.0); // 6c36a1: fcom qword ptr [0x9689a0]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6c36a7: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x40, 8); // 6c36a9: test ah, 0x40
        if (R.zf) { pc = 0x6c36ba; continue; } // 6c36ac: je 0x6c36ba
        pc = 0x6c36ae; continue;
      case 0x6c36ae:
        R.eax = ((R.esi >>> 0)) | 0; // 6c36ae: mov eax, esi
        R.edi = (R.pop()) | 0; // 6c36b0: pop edi
        R.esi = (R.pop()) | 0; // 6c36b1: pop esi
        R.ebp = (R.pop()) | 0; // 6c36b2: pop ebp
        R.fpop(); // 6c36b3: fstp st(0)
        R.ebx = (R.pop()) | 0; // 6c36b5: pop ebx
        R.ecx = (R.pop()) | 0; // 6c36b6: pop ecx
        return R.ret(4); // 6c36b7: ret 0x10
      case 0x6c36ba:
        R.fcom(R.st[0], R.f32(((R.esp + 0x10) | 0))); // 6c36ba: fcom dword ptr [esp + 0x10]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6c36be: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6c36c0: test ah, 1
        if (R.zf) { pc = 0x6c36cd; continue; } // 6c36c3: je 0x6c36cd
        pc = 0x6c36c5; continue;
      case 0x6c36c5:
        R.m.wf32(((R.esp + 0x10) | 0) >>> 0, R.st[0]); R.fpop(); // 6c36c5: fstp dword ptr [esp + 0x10]
        R.ebx = ((R.esi >>> 0)) | 0; // 6c36c9: mov ebx, esi
        pc = 0x6c36cf; continue; // 6c36cb: jmp 0x6c36cf
      case 0x6c36cd:
        R.fpop(); // 6c36cd: fstp st(0)
        pc = 0x6c36cf; continue;
      case 0x6c36cf:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x1d7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c36cf: mov al, byte ptr [esi + 0x1d7]
        R.esi = (R.add((R.esi >>> 0), 0x1be, 32)) | 0; // 6c36d5: add esi, 0x1be
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c36db: test al, al
        if (R.cL) { pc = 0x6c3731; continue; } // 6c36dd: jl 0x6c3731
        pc = 0x6c36df; continue;
      case 0x6c36df:
        R.ecx = ((R.esi >>> 0)) | 0; // 6c36df: mov ecx, esi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6c36e1: call 0x717410
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 6c36e6: cmp ax, 1
        if (R.zf) { pc = 0x6c3731; continue; } // 6c36ea: je 0x6c3731
        pc = 0x6c36ec; continue;
      case 0x6c36ec:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x24) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c36ec: mov al, byte ptr [esp + 0x24]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c36f0: test al, al
        if (!R.zf) { pc = 0x6c36fa; continue; } // 6c36f2: jne 0x6c36fa
        pc = 0x6c36f4; continue;
      case 0x6c36f4:
        R.sub(R.m.u8(((R.esi + 0x2b) | 0) >>> 0), 0x1, 8); // 6c36f4: cmp byte ptr [esi + 0x2b], 1
        if (!R.cLE) { pc = 0x6c3731; continue; } // 6c36f8: jg 0x6c3731
        pc = 0x6c36fa; continue;
      case 0x6c36fa:
        R.push((R.ebp >>> 0)); // 6c36fa: push ebp
        R.push((R.edi >>> 0)); // 6c36fb: push edi
        R.ecx = ((R.esi >>> 0)) | 0; // 6c36fc: mov ecx, esi
        R.call(0x6f09b0, { n: 2, thisEcx: true, calleeClean: true, float: true }); // 6c36fe: call 0x6f09b0
        R.fcom(R.st[0], 0.0); // 6c3703: fcom qword ptr [0x9689a0]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6c3709: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x40, 8); // 6c370b: test ah, 0x40
        if (R.zf) { pc = 0x6c371c; continue; } // 6c370e: je 0x6c371c
        pc = 0x6c3710; continue;
      case 0x6c3710:
        R.eax = ((R.esi >>> 0)) | 0; // 6c3710: mov eax, esi
        R.edi = (R.pop()) | 0; // 6c3712: pop edi
        R.esi = (R.pop()) | 0; // 6c3713: pop esi
        R.ebp = (R.pop()) | 0; // 6c3714: pop ebp
        R.fpop(); // 6c3715: fstp st(0)
        R.ebx = (R.pop()) | 0; // 6c3717: pop ebx
        R.ecx = (R.pop()) | 0; // 6c3718: pop ecx
        return R.ret(4); // 6c3719: ret 0x10
      case 0x6c371c:
        R.fcom(R.st[0], R.f32(((R.esp + 0x10) | 0))); // 6c371c: fcom dword ptr [esp + 0x10]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6c3720: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6c3722: test ah, 1
        if (R.zf) { pc = 0x6c372f; continue; } // 6c3725: je 0x6c372f
        pc = 0x6c3727; continue;
      case 0x6c3727:
        R.m.wf32(((R.esp + 0x10) | 0) >>> 0, R.st[0]); R.fpop(); // 6c3727: fstp dword ptr [esp + 0x10]
        R.ebx = ((R.esi >>> 0)) | 0; // 6c372b: mov ebx, esi
        pc = 0x6c3731; continue; // 6c372d: jmp 0x6c3731
      case 0x6c372f:
        R.fpop(); // 6c372f: fstp st(0)
        pc = 0x6c3731; continue;
      case 0x6c3731:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x1d7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c3731: mov al, byte ptr [esi + 0x1d7]
        R.esi = (R.add((R.esi >>> 0), 0x1be, 32)) | 0; // 6c3737: add esi, 0x1be
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c373d: test al, al
        if (R.cL) { pc = 0x6c3793; continue; } // 6c373f: jl 0x6c3793
        pc = 0x6c3741; continue;
      case 0x6c3741:
        R.ecx = ((R.esi >>> 0)) | 0; // 6c3741: mov ecx, esi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6c3743: call 0x717410
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 6c3748: cmp ax, 1
        if (R.zf) { pc = 0x6c3793; continue; } // 6c374c: je 0x6c3793
        pc = 0x6c374e; continue;
      case 0x6c374e:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x24) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c374e: mov al, byte ptr [esp + 0x24]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c3752: test al, al
        if (!R.zf) { pc = 0x6c375c; continue; } // 6c3754: jne 0x6c375c
        pc = 0x6c3756; continue;
      case 0x6c3756:
        R.sub(R.m.u8(((R.esi + 0x2b) | 0) >>> 0), 0x1, 8); // 6c3756: cmp byte ptr [esi + 0x2b], 1
        if (!R.cLE) { pc = 0x6c3793; continue; } // 6c375a: jg 0x6c3793
        pc = 0x6c375c; continue;
      case 0x6c375c:
        R.push((R.ebp >>> 0)); // 6c375c: push ebp
        R.push((R.edi >>> 0)); // 6c375d: push edi
        R.ecx = ((R.esi >>> 0)) | 0; // 6c375e: mov ecx, esi
        R.call(0x6f09b0, { n: 2, thisEcx: true, calleeClean: true, float: true }); // 6c3760: call 0x6f09b0
        R.fcom(R.st[0], 0.0); // 6c3765: fcom qword ptr [0x9689a0]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6c376b: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x40, 8); // 6c376d: test ah, 0x40
        if (R.zf) { pc = 0x6c377e; continue; } // 6c3770: je 0x6c377e
        pc = 0x6c3772; continue;
      case 0x6c3772:
        R.eax = ((R.esi >>> 0)) | 0; // 6c3772: mov eax, esi
        R.edi = (R.pop()) | 0; // 6c3774: pop edi
        R.esi = (R.pop()) | 0; // 6c3775: pop esi
        R.ebp = (R.pop()) | 0; // 6c3776: pop ebp
        R.fpop(); // 6c3777: fstp st(0)
        R.ebx = (R.pop()) | 0; // 6c3779: pop ebx
        R.ecx = (R.pop()) | 0; // 6c377a: pop ecx
        return R.ret(4); // 6c377b: ret 0x10
      case 0x6c377e:
        R.fcom(R.st[0], R.f32(((R.esp + 0x10) | 0))); // 6c377e: fcom dword ptr [esp + 0x10]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6c3782: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6c3784: test ah, 1
        if (R.zf) { pc = 0x6c3791; continue; } // 6c3787: je 0x6c3791
        pc = 0x6c3789; continue;
      case 0x6c3789:
        R.m.wf32(((R.esp + 0x10) | 0) >>> 0, R.st[0]); R.fpop(); // 6c3789: fstp dword ptr [esp + 0x10]
        R.ebx = ((R.esi >>> 0)) | 0; // 6c378d: mov ebx, esi
        pc = 0x6c3793; continue; // 6c378f: jmp 0x6c3793
      case 0x6c3791:
        R.fpop(); // 6c3791: fstp st(0)
        pc = 0x6c3793; continue;
      case 0x6c3793:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x1d7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c3793: mov al, byte ptr [esi + 0x1d7]
        R.esi = (R.add((R.esi >>> 0), 0x1be, 32)) | 0; // 6c3799: add esi, 0x1be
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c379f: test al, al
        if (R.cL) { pc = 0x6c37f5; continue; } // 6c37a1: jl 0x6c37f5
        pc = 0x6c37a3; continue;
      case 0x6c37a3:
        R.ecx = ((R.esi >>> 0)) | 0; // 6c37a3: mov ecx, esi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6c37a5: call 0x717410
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 6c37aa: cmp ax, 1
        if (R.zf) { pc = 0x6c37f5; continue; } // 6c37ae: je 0x6c37f5
        pc = 0x6c37b0; continue;
      case 0x6c37b0:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x24) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c37b0: mov al, byte ptr [esp + 0x24]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c37b4: test al, al
        if (!R.zf) { pc = 0x6c37be; continue; } // 6c37b6: jne 0x6c37be
        pc = 0x6c37b8; continue;
      case 0x6c37b8:
        R.sub(R.m.u8(((R.esi + 0x2b) | 0) >>> 0), 0x1, 8); // 6c37b8: cmp byte ptr [esi + 0x2b], 1
        if (!R.cLE) { pc = 0x6c37f5; continue; } // 6c37bc: jg 0x6c37f5
        pc = 0x6c37be; continue;
      case 0x6c37be:
        R.push((R.ebp >>> 0)); // 6c37be: push ebp
        R.push((R.edi >>> 0)); // 6c37bf: push edi
        R.ecx = ((R.esi >>> 0)) | 0; // 6c37c0: mov ecx, esi
        R.call(0x6f09b0, { n: 2, thisEcx: true, calleeClean: true, float: true }); // 6c37c2: call 0x6f09b0
        R.fcom(R.st[0], 0.0); // 6c37c7: fcom qword ptr [0x9689a0]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6c37cd: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x40, 8); // 6c37cf: test ah, 0x40
        if (R.zf) { pc = 0x6c37e0; continue; } // 6c37d2: je 0x6c37e0
        pc = 0x6c37d4; continue;
      case 0x6c37d4:
        R.eax = ((R.esi >>> 0)) | 0; // 6c37d4: mov eax, esi
        R.edi = (R.pop()) | 0; // 6c37d6: pop edi
        R.esi = (R.pop()) | 0; // 6c37d7: pop esi
        R.ebp = (R.pop()) | 0; // 6c37d8: pop ebp
        R.fpop(); // 6c37d9: fstp st(0)
        R.ebx = (R.pop()) | 0; // 6c37db: pop ebx
        R.ecx = (R.pop()) | 0; // 6c37dc: pop ecx
        return R.ret(4); // 6c37dd: ret 0x10
      case 0x6c37e0:
        R.fcom(R.st[0], R.f32(((R.esp + 0x10) | 0))); // 6c37e0: fcom dword ptr [esp + 0x10]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6c37e4: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6c37e6: test ah, 1
        if (R.zf) { pc = 0x6c37f3; continue; } // 6c37e9: je 0x6c37f3
        pc = 0x6c37eb; continue;
      case 0x6c37eb:
        R.m.wf32(((R.esp + 0x10) | 0) >>> 0, R.st[0]); R.fpop(); // 6c37eb: fstp dword ptr [esp + 0x10]
        R.ebx = ((R.esi >>> 0)) | 0; // 6c37ef: mov ebx, esi
        pc = 0x6c37f5; continue; // 6c37f1: jmp 0x6c37f5
      case 0x6c37f3:
        R.fpop(); // 6c37f3: fstp st(0)
        pc = 0x6c37f5; continue;
      case 0x6c37f5:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x1d7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c37f5: mov al, byte ptr [esi + 0x1d7]
        R.esi = (R.add((R.esi >>> 0), 0x1be, 32)) | 0; // 6c37fb: add esi, 0x1be
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c3801: test al, al
        if (R.cL) { pc = 0x6c3857; continue; } // 6c3803: jl 0x6c3857
        pc = 0x6c3805; continue;
      case 0x6c3805:
        R.ecx = ((R.esi >>> 0)) | 0; // 6c3805: mov ecx, esi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6c3807: call 0x717410
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 6c380c: cmp ax, 1
        if (R.zf) { pc = 0x6c3857; continue; } // 6c3810: je 0x6c3857
        pc = 0x6c3812; continue;
      case 0x6c3812:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x24) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c3812: mov al, byte ptr [esp + 0x24]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c3816: test al, al
        if (!R.zf) { pc = 0x6c3820; continue; } // 6c3818: jne 0x6c3820
        pc = 0x6c381a; continue;
      case 0x6c381a:
        R.sub(R.m.u8(((R.esi + 0x2b) | 0) >>> 0), 0x1, 8); // 6c381a: cmp byte ptr [esi + 0x2b], 1
        if (!R.cLE) { pc = 0x6c3857; continue; } // 6c381e: jg 0x6c3857
        pc = 0x6c3820; continue;
      case 0x6c3820:
        R.push((R.ebp >>> 0)); // 6c3820: push ebp
        R.push((R.edi >>> 0)); // 6c3821: push edi
        R.ecx = ((R.esi >>> 0)) | 0; // 6c3822: mov ecx, esi
        R.call(0x6f09b0, { n: 2, thisEcx: true, calleeClean: true, float: true }); // 6c3824: call 0x6f09b0
        R.fcom(R.st[0], 0.0); // 6c3829: fcom qword ptr [0x9689a0]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6c382f: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x40, 8); // 6c3831: test ah, 0x40
        if (R.zf) { pc = 0x6c3842; continue; } // 6c3834: je 0x6c3842
        pc = 0x6c3836; continue;
      case 0x6c3836:
        R.eax = ((R.esi >>> 0)) | 0; // 6c3836: mov eax, esi
        R.edi = (R.pop()) | 0; // 6c3838: pop edi
        R.esi = (R.pop()) | 0; // 6c3839: pop esi
        R.ebp = (R.pop()) | 0; // 6c383a: pop ebp
        R.fpop(); // 6c383b: fstp st(0)
        R.ebx = (R.pop()) | 0; // 6c383d: pop ebx
        R.ecx = (R.pop()) | 0; // 6c383e: pop ecx
        return R.ret(4); // 6c383f: ret 0x10
      case 0x6c3842:
        R.fcom(R.st[0], R.f32(((R.esp + 0x10) | 0))); // 6c3842: fcom dword ptr [esp + 0x10]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6c3846: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6c3848: test ah, 1
        if (R.zf) { pc = 0x6c3855; continue; } // 6c384b: je 0x6c3855
        pc = 0x6c384d; continue;
      case 0x6c384d:
        R.m.wf32(((R.esp + 0x10) | 0) >>> 0, R.st[0]); R.fpop(); // 6c384d: fstp dword ptr [esp + 0x10]
        R.ebx = ((R.esi >>> 0)) | 0; // 6c3851: mov ebx, esi
        pc = 0x6c3857; continue; // 6c3853: jmp 0x6c3857
      case 0x6c3855:
        R.fpop(); // 6c3855: fstp st(0)
        pc = 0x6c3857; continue;
      case 0x6c3857:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x1d7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c3857: mov al, byte ptr [esi + 0x1d7]
        R.esi = (R.add((R.esi >>> 0), 0x1be, 32)) | 0; // 6c385d: add esi, 0x1be
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c3863: test al, al
        if (R.cL) { pc = 0x6c38b1; continue; } // 6c3865: jl 0x6c38b1
        pc = 0x6c3867; continue;
      case 0x6c3867:
        R.ecx = ((R.esi >>> 0)) | 0; // 6c3867: mov ecx, esi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6c3869: call 0x717410
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 6c386e: cmp ax, 1
        if (R.zf) { pc = 0x6c38b1; continue; } // 6c3872: je 0x6c38b1
        pc = 0x6c3874; continue;
      case 0x6c3874:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x24) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c3874: mov al, byte ptr [esp + 0x24]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c3878: test al, al
        if (!R.zf) { pc = 0x6c3882; continue; } // 6c387a: jne 0x6c3882
        pc = 0x6c387c; continue;
      case 0x6c387c:
        R.sub(R.m.u8(((R.esi + 0x2b) | 0) >>> 0), 0x1, 8); // 6c387c: cmp byte ptr [esi + 0x2b], 1
        if (!R.cLE) { pc = 0x6c38b1; continue; } // 6c3880: jg 0x6c38b1
        pc = 0x6c3882; continue;
      case 0x6c3882:
        R.push((R.ebp >>> 0)); // 6c3882: push ebp
        R.push((R.edi >>> 0)); // 6c3883: push edi
        R.ecx = ((R.esi >>> 0)) | 0; // 6c3884: mov ecx, esi
        R.call(0x6f09b0, { n: 2, thisEcx: true, calleeClean: true, float: true }); // 6c3886: call 0x6f09b0
        R.fcom(R.st[0], 0.0); // 6c388b: fcom qword ptr [0x9689a0]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6c3891: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x40, 8); // 6c3893: test ah, 0x40
        if (R.zf) { pc = 0x6c38a4; continue; } // 6c3896: je 0x6c38a4
        pc = 0x6c3898; continue;
      case 0x6c3898:
        R.eax = ((R.esi >>> 0)) | 0; // 6c3898: mov eax, esi
        R.edi = (R.pop()) | 0; // 6c389a: pop edi
        R.esi = (R.pop()) | 0; // 6c389b: pop esi
        R.ebp = (R.pop()) | 0; // 6c389c: pop ebp
        R.fpop(); // 6c389d: fstp st(0)
        R.ebx = (R.pop()) | 0; // 6c389f: pop ebx
        R.ecx = (R.pop()) | 0; // 6c38a0: pop ecx
        return R.ret(4); // 6c38a1: ret 0x10
      case 0x6c38a4:
        R.fcom(R.st[0], R.f32(((R.esp + 0x10) | 0))); R.fpop(); // 6c38a4: fcomp dword ptr [esp + 0x10]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6c38a8: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6c38aa: test ah, 1
        if (R.zf) { pc = 0x6c38b1; continue; } // 6c38ad: je 0x6c38b1
        pc = 0x6c38af; continue;
      case 0x6c38af:
        R.ebx = ((R.esi >>> 0)) | 0; // 6c38af: mov ebx, esi
        pc = 0x6c38b1; continue;
      case 0x6c38b1:
        R.edi = (R.pop()) | 0; // 6c38b1: pop edi
        R.esi = (R.pop()) | 0; // 6c38b2: pop esi
        R.eax = ((R.ebx >>> 0)) | 0; // 6c38b3: mov eax, ebx
        R.ebp = (R.pop()) | 0; // 6c38b5: pop ebp
        R.ebx = (R.pop()) | 0; // 6c38b6: pop ebx
        R.ecx = (R.pop()) | 0; // 6c38b7: pop ecx
        return R.ret(4); // 6c38b8: ret 0x10
      default: throw new Error(`f_6c30e0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
