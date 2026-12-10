// 0x775f90 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 456770=2tc, 53b3d0=0, 5409b0=1, 547d30=3, 55d270=4tc, 5b7d20=1, 600a50=5, 62c400=1tc, 76fd10=3c, 776250=3c, 7762f0=3c, 7a7eb0=1c
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_775f90(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x775f90;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x775f90:
        R.esp = (R.sub((R.esp >>> 0), 0x18, 32)) | 0; // 775f90: sub esp, 0x18
        R.eax = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 775f93: mov eax, dword ptr [esp + 0x28]
        R.push((R.ebx >>> 0)); // 775f97: push ebx
        R.push((R.ebp >>> 0)); // 775f98: push ebp
        R.push((R.esi >>> 0)); // 775f99: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 775f9a: mov esi, ecx
        R.push((R.edi >>> 0)); // 775f9c: push edi
        R.ecx = (R.m.u32(((R.eax + 0x61) | 0) >>> 0)) | 0; // 775f9d: mov ecx, dword ptr [eax + 0x61]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.esi >>> 0)); // 775fa0: mov dword ptr [esp + 0x14], esi
        R.push((R.ecx >>> 0)); // 775fa4: push ecx
        R.call(0x5b7d20, { n: 1, thisEcx: false, calleeClean: false }); // 775fa5: call 0x5b7d20
        R.ebp = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 775faa: mov ebp, dword ptr [esp + 0x30]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x34) | 0) >>> 0)) & 0xff) << 0)) | 0; // 775fae: mov bl, byte ptr [esp + 0x34]
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.eax >>> 0)); // 775fb2: mov dword ptr [esp + 0x24], eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 775fb6: add esp, 4
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 775fb9: mov eax, dword ptr [ebp]
        R.sub(((R.ebx >>> 0) & 0xff), 0x2, 8); // 775fbc: cmp bl, 2
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 775fbf: sete cl
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 775fc2: lea edx, [eax + eax*4]
        R.ecx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 775fc5: movsx ecx, cl
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 775fc8: lea eax, [eax + edx*2]
        R.edx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 775fcb: mov edx, dword ptr [esi + 4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 775fce: lea eax, [eax + eax*4]
        R.edi = (((R.edx + R.eax * 2) | 0)) | 0; // 775fd1: lea edi, [edx + eax*2]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x34) | 0) >>> 0)) & 0xff) << 0)) | 0; // 775fd4: mov dl, byte ptr [esp + 0x34]
        R.eax = (((R.ecx * 8) | 0)) | 0; // 775fd8: lea eax, [ecx*8]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edi >>> 0)); // 775fdf: mov dword ptr [esp + 0x10], edi
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 775fe3: sub eax, ecx
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 775fe5: test dl, dl
        R.esi = (((R.eax + R.eax * 2) | 0)) | 0; // 775fe7: lea esi, [eax + eax*2]
        R.eax = (R.m.u32(((R.esi + R.edi + 0x8) | 0) >>> 0)) | 0; // 775fea: mov eax, dword ptr [esi + edi + 8]
        if (R.cLE) { pc = 0x77600b; continue; } // 775fee: jle 0x77600b
        pc = 0x775ff0; continue;
      case 0x775ff0:
        R.edi = (((R.esi + R.edi + 0xe) | 0)) | 0; // 775ff0: lea edi, [esi + edi + 0xe]
        R.ebp = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 775ff4: movsx ebp, dl
        pc = 0x775ff7; continue;
      case 0x775ff7:
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 775ff7: xor ebx, ebx
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.edi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 775ff9: mov bl, byte ptr [edi]
        R.edi = (R.add((R.edi >>> 0), 0x4, 32)) | 0; // 775ffb: add edi, 4
        R.eax = (R.add((R.eax >>> 0), (R.ebx >>> 0), 32)) | 0; // 775ffe: add eax, ebx
        R.ebp = (R.incdec((R.ebp >>> 0), -1, 32)) | 0; // 776000: dec ebp
        if (!R.zf) { pc = 0x775ff7; continue; } // 776001: jne 0x775ff7
        pc = 0x776003; continue;
      case 0x776003:
        R.edi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 776003: mov edi, dword ptr [esp + 0x10]
        R.ebp = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 776007: mov ebp, dword ptr [esp + 0x2c]
        pc = 0x77600b; continue;
      case 0x77600b:
        R.edx = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 77600b: movsx edx, dl
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 77600e: xor ebx, ebx
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 776010: mov dword ptr [esp + 0x18], eax
        R.edx = (((R.esi + R.edx * 4) | 0)) | 0; // 776014: lea edx, [esi + edx*4]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.edx + R.edi + 0xd) | 0) >>> 0)) & 0xff) << 0)) | 0; // 776017: mov bl, byte ptr [edx + edi + 0xd]
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 77601b: mov edx, dword ptr [esp + 0x14]
        R.ebx = (R.add((R.ebx >>> 0), (R.eax >>> 0), 32)) | 0; // 77601f: add ebx, eax
        R.ecx = (R.m.u32(((R.edx + R.ecx * 4 + 0xc) | 0) >>> 0)) | 0; // 776021: mov ecx, dword ptr [edx + ecx*4 + 0xc]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 776025: cmp eax, ebx
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.ebx >>> 0)); // 776027: mov dword ptr [esp + 0x24], ebx
        R.edx = (((R.ecx + R.eax * 4) | 0)) | 0; // 77602b: lea edx, [ecx + eax*4]
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.edx >>> 0)); // 77602e: mov dword ptr [esp + 0x34], edx
        if (!R.cL) { pc = 0x7761da; continue; } // 776032: jge 0x7761da
        pc = 0x776038; continue;
      case 0x776038:
        R.eax = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 776038: mov eax, dword ptr [esp + 0x34]
        R.esi = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 77603c: mov esi, dword ptr [eax]
        R.eax = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 77603e: mov eax, dword ptr [esp + 0x38]
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 776042: cmp eax, esi
        if (R.zf) { pc = 0x7761be; continue; } // 776044: je 0x7761be
        pc = 0x77604a; continue;
      case 0x77604a:
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 77604a: mov eax, dword ptr [esi + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 77604d: test eax, eax
        if (R.zf) { pc = 0x7761be; continue; } // 77604f: je 0x7761be
        pc = 0x776055; continue;
      case 0x776055:
        R.ecx = (R.m.u32(((R.esi + 0x1a) | 0) >>> 0)) | 0; // 776055: mov ecx, dword ptr [esi + 0x1a]
        R.push((R.ecx >>> 0)); // 776058: push ecx
        R.call(0x53b3d0, { n: 0, thisEcx: false, calleeClean: false }); // 776059: call 0x53b3d0
        R.push((R.eax >>> 0)); // 77605e: push eax
        R.push((R.esi >>> 0)); // 77605f: push esi
        R.call(0x547d30, { n: 3, thisEcx: false, calleeClean: false }); // 776060: call 0x547d30
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 776065: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 776068: test eax, eax
        if (!R.zf) { pc = 0x7761be; continue; } // 77606a: jne 0x7761be
        pc = 0x776070; continue;
      case 0x776070:
        R.ecx = (R.m.u32(((0xb63d28) | 0) >>> 0)) | 0; // 776070: mov ecx, dword ptr [0xb63d28]
        R.push((R.esi >>> 0)); // 776076: push esi
        R.call(0x62c400, { n: 1, thisEcx: true, calleeClean: true }); // 776077: call 0x62c400
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 77607c: test al, al
        if (!R.zf) { pc = 0x7761be; continue; } // 77607e: jne 0x7761be
        pc = 0x776084; continue;
      case 0x776084:
        R.ecx = (R.m.u32(((0xb7434c) | 0) >>> 0)) | 0; // 776084: mov ecx, dword ptr [0xb7434c]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 77608a: test ecx, ecx
        if (R.zf) { pc = 0x7760a4; continue; } // 77608c: je 0x7760a4
        pc = 0x77608e; continue;
      case 0x77608e:
        R.push((R.esi >>> 0)); // 77608e: push esi
        R.call(0x7a7eb0, { n: 1, thisEcx: false, calleeClean: true }); // 77608f: call 0x7a7eb0
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 776094: test al, al
        if (R.zf) { pc = 0x7760a4; continue; } // 776096: je 0x7760a4
        pc = 0x776098; continue;
      case 0x776098:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x30) | 0) >>> 0)) & 0xff) << 0)) | 0; // 776098: mov al, byte ptr [esp + 0x30]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 77609c: test al, al
        if (!R.zf) { pc = 0x7761be; continue; } // 77609e: jne 0x7761be
        pc = 0x7760a4; continue;
      case 0x7760a4:
        R.eax = (R.m.u32(((R.esi + 0x24) | 0) >>> 0)) | 0; // 7760a4: mov eax, dword ptr [esi + 0x24]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7760a7: test eax, eax
        if (R.zf) { pc = 0x7760b4; continue; } // 7760a9: je 0x7760b4
        pc = 0x7760ab; continue;
      case 0x7760ab:
        R.sub(R.m.u32(((R.eax + 0x53) | 0) >>> 0), (R.ebp >>> 0), 32); // 7760ab: cmp dword ptr [eax + 0x53], ebp
        if (!R.zf) { pc = 0x7761be; continue; } // 7760ae: jne 0x7761be
        pc = 0x7760b4; continue;
      case 0x7760b4:
        R.sub(R.m.u32(((R.esi + 0x1a) | 0) >>> 0), (R.ebp >>> 0), 32); // 7760b4: cmp dword ptr [esi + 0x1a], ebp
        if (R.zf) { pc = 0x7760ef; continue; } // 7760b7: je 0x7760ef
        pc = 0x7760b9; continue;
      case 0x7760b9:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7760b9: test eax, eax
        if (!R.zf) { pc = 0x7761be; continue; } // 7760bb: jne 0x7761be
        pc = 0x7760c1; continue;
      case 0x7760c1:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x22) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7760c1: mov al, byte ptr [esi + 0x22]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 7760c4: test al, al
        if (!R.zf) { pc = 0x7761be; continue; } // 7760c6: jne 0x7761be
        pc = 0x7760cc; continue;
      case 0x7760cc:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 7760cc: mov eax, dword ptr [esi]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 7760ce: lea edx, [eax + eax*4]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 7760d1: shl edx, 4
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 7760d4: sub edx, eax
        R.eax = (R.m.u32(((0xae2d0c) | 0) >>> 0)) | 0; // 7760d6: mov eax, dword ptr [0xae2d0c]
        R.logic(R.m.u8(((R.edx + R.eax + 0xc) | 0) >>> 0) & 0x2, 8); // 7760db: test byte ptr [edx + eax + 0xc], 2
        if (!R.zf) { pc = 0x7761be; continue; } // 7760e0: jne 0x7761be
        pc = 0x7760e6; continue;
      case 0x7760e6:
        R.sub(R.m.u32(((R.esi + 0x1e) | 0) >>> 0), (R.ebp >>> 0), 32); // 7760e6: cmp dword ptr [esi + 0x1e], ebp
        if (!R.zf) { pc = 0x7761be; continue; } // 7760e9: jne 0x7761be
        pc = 0x7760ef; continue;
      case 0x7760ef:
        R.eax = (R.m.u32(((0x9cf79c) | 0) >>> 0)) | 0; // 7760ef: mov eax, dword ptr [0x9cf79c]
        R.push(0x0); // 7760f4: push 0
        R.push(0x1); // 7760f6: push 1
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 7760f8: lea ecx, [eax + eax*2]
        R.edx = (((R.eax + R.ecx * 4) | 0)) | 0; // 7760fb: lea edx, [eax + ecx*4]
        R.ecx = (((R.eax + R.edx * 4) | 0)) | 0; // 7760fe: lea ecx, [eax + edx*4]
        R.edx = (R.m.u32(((0xae23d0) | 0) >>> 0)) | 0; // 776101: mov edx, dword ptr [0xae23d0]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 776107: add edx, eax
        R.eax = (((R.edx + R.ecx * 2) | 0)) | 0; // 776109: lea eax, [edx + ecx*2]
        R.ecx = (R.m.u32(((0xae28f0) | 0) >>> 0)) | 0; // 77610c: mov ecx, dword ptr [0xae28f0]
        R.push((R.eax >>> 0)); // 776112: push eax
        R.push((R.esi >>> 0)); // 776113: push esi
        R.call(0x55d270, { n: 4, thisEcx: true, calleeClean: true }); // 776114: call 0x55d270
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 776119: test eax, eax
        if (!R.zf) { pc = 0x7761be; continue; } // 77611b: jne 0x7761be
        pc = 0x776121; continue;
      case 0x776121:
        R.ecx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 776121: mov ecx, dword ptr [esi + 0x61]
        R.push((R.ecx >>> 0)); // 776124: push ecx
        R.call(0x5b7d20, { n: 1, thisEcx: false, calleeClean: false }); // 776125: call 0x5b7d20
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x24) | 0) >>> 0)) & 0xff) << 0)) | 0; // 77612a: mov dl, byte ptr [esp + 0x24]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 77612e: add esp, 4
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 776131: and al, dl
        R.logic(((R.eax >>> 0) & 0xff) & 0x7f, 8); // 776133: test al, 0x7f
        if (R.zf) { pc = 0x7761be; continue; } // 776135: je 0x7761be
        pc = 0x77613b; continue;
      case 0x77613b:
        R.eax = (R.m.u32(((R.esi + 0x24) | 0) >>> 0)) | 0; // 77613b: mov eax, dword ptr [esi + 0x24]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 77613e: test eax, eax
        if (R.zf) { pc = 0x77620d; continue; } // 776140: je 0x77620d
        pc = 0x776146; continue;
      case 0x776146:
        R.sub(R.m.u8(((R.esi + 0x28) | 0) >>> 0), 0xb, 8); // 776146: cmp byte ptr [esi + 0x28], 0xb
        if (!R.zf) { pc = 0x7761be; continue; } // 77614a: jne 0x7761be
        pc = 0x77614c; continue;
      case 0x77614c:
        R.push((R.eax >>> 0)); // 77614c: push eax
        R.call(0x5409b0, { n: 1, thisEcx: false, calleeClean: false }); // 77614d: call 0x5409b0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 776152: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 776155: test eax, eax
        if (R.zf) { pc = 0x77615d; continue; } // 776157: je 0x77615d
        pc = 0x776159; continue;
      case 0x776159:
        R.ebx = ((R.ebx & 0xffffff00) | (((0x2) & 0xff) << 0)) | 0; // 776159: mov bl, 2
        pc = 0x776166; continue; // 77615b: jmp 0x776166
      case 0x77615d:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi + 0x5e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 77615d: mov bl, byte ptr [esi + 0x5e]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.shr(((R.ebx >>> 0) & 0xff), 0x3, 8)) & 0xff) << 0)) | 0; // 776160: shr bl, 3
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) & 0x1, 8)) & 0xff) << 0)) | 0; // 776163: and bl, 1
        pc = 0x776166; continue;
      case 0x776166:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x30) | 0) >>> 0)) & 0xff) << 0)) | 0; // 776166: mov al, byte ptr [esp + 0x30]
        R.m.w8(((R.esp + 0x1c) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 77616a: mov byte ptr [esp + 0x1c], bl
        R.sub(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 77616e: cmp bl, al
        if (R.zf) { pc = 0x7761b2; continue; } // 776170: je 0x7761b2
        pc = 0x776172; continue;
      case 0x776172:
        R.edx = (R.m.u32(((0xae2c94) | 0) >>> 0)) | 0; // 776172: mov edx, dword ptr [0xae2c94]
        R.eax = (R.m.u32(((0xae2c90) | 0) >>> 0)) | 0; // 776178: mov eax, dword ptr [0xae2c90]
        R.push((R.edx >>> 0)); // 77617d: push edx
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 77617e: mov edx, dword ptr [esp + 0x14]
        R.push((R.eax >>> 0)); // 776182: push eax
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 776183: movsx eax, bl
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 776186: lea ecx, [eax + eax*4]
        R.ecx = (((R.edx + R.ecx * 4 + 0x3a) | 0)) | 0; // 776189: lea ecx, [edx + ecx*4 + 0x3a]
        R.call(0x456770, { n: 2, thisEcx: true, calleeClean: true }); // 77618d: call 0x456770
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 776192: test eax, eax
        if (R.zf) { pc = 0x7761b2; continue; } // 776194: je 0x7761b2
        pc = 0x776196; continue;
      case 0x776196:
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 776196: test bl, bl
        if (!R.zf) { pc = 0x7761f1; continue; } // 776198: jne 0x7761f1
        pc = 0x77619a; continue;
      case 0x77619a:
        R.eax = (R.m.u32(((R.esi + 0x24) | 0) >>> 0)) | 0; // 77619a: mov eax, dword ptr [esi + 0x24]
        R.push(0x0); // 77619d: push 0
        R.push(0x0); // 77619f: push 0
        R.push(0x1); // 7761a1: push 1
        R.push(0x0); // 7761a3: push 0
        R.push((R.eax >>> 0)); // 7761a5: push eax
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 7761a6: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7761ab: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7761ae: test eax, eax
        if (R.zf) { pc = 0x7761f1; continue; } // 7761b0: je 0x7761f1
        pc = 0x7761b2; continue;
      case 0x7761b2:
        R.edi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 7761b2: mov edi, dword ptr [esp + 0x10]
        R.ebp = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 7761b6: mov ebp, dword ptr [esp + 0x2c]
        R.ebx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 7761ba: mov ebx, dword ptr [esp + 0x24]
        pc = 0x7761be; continue;
      case 0x7761be:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 7761be: mov eax, dword ptr [esp + 0x18]
        R.edx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 7761c2: mov edx, dword ptr [esp + 0x34]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 7761c6: inc eax
        R.edx = (R.add((R.edx >>> 0), 0x4, 32)) | 0; // 7761c7: add edx, 4
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 7761ca: cmp eax, ebx
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 7761cc: mov dword ptr [esp + 0x18], eax
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.edx >>> 0)); // 7761d0: mov dword ptr [esp + 0x34], edx
        if (R.cL) { pc = 0x776038; continue; } // 7761d4: jl 0x776038
        pc = 0x7761da; continue;
      case 0x7761da:
        R.eax = (((R.m.u8(((R.esp + 0x30) | 0) >>> 0)) << 24 >> 24)) | 0; // 7761da: movsx eax, byte ptr [esp + 0x30]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 7761df: lea ecx, [eax + eax*4]
        R.m.w8(((R.edi + R.ecx * 4 + 0x45) | 0) >>> 0, 0x0); // 7761e2: mov byte ptr [edi + ecx*4 + 0x45], 0
        R.edi = (R.pop()) | 0; // 7761e7: pop edi
        R.esi = (R.pop()) | 0; // 7761e8: pop esi
        R.ebp = (R.pop()) | 0; // 7761e9: pop ebp
        R.ebx = (R.pop()) | 0; // 7761ea: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 7761eb: add esp, 0x18
        return R.ret(4); // 7761ee: ret 0x10
      case 0x7761f1:
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 7761f1: mov ecx, dword ptr [esp + 0x1c]
        R.edx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 7761f5: mov edx, dword ptr [esp + 0x2c]
        R.push((R.esi >>> 0)); // 7761f9: push esi
        R.push((R.ecx >>> 0)); // 7761fa: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 7761fb: mov ecx, dword ptr [esp + 0x1c]
        R.push((R.edx >>> 0)); // 7761ff: push edx
        R.call(0x7762f0, { n: 3, thisEcx: false, calleeClean: true }); // 776200: call 0x7762f0
        R.edi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 776205: mov edi, dword ptr [esp + 0x10]
        R.ebp = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 776209: mov ebp, dword ptr [esp + 0x2c]
        pc = 0x77620d; continue;
      case 0x77620d:
        R.ebx = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 77620d: mov ebx, dword ptr [esp + 0x30]
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 776211: mov ecx, dword ptr [esp + 0x14]
        R.push((R.esi >>> 0)); // 776215: push esi
        R.push((R.ebx >>> 0)); // 776216: push ebx
        R.push((R.ebp >>> 0)); // 776217: push ebp
        R.call(0x776250, { n: 3, thisEcx: false, calleeClean: true }); // 776218: call 0x776250
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 77621d: movsx eax, bl
        R.push((R.ebx >>> 0)); // 776220: push ebx
        R.push((R.ebp >>> 0)); // 776221: push ebp
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 776222: lea eax, [eax + eax*4]
        R.push((R.esi >>> 0)); // 776225: push esi
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + R.eax * 4 + 0x45) | 0) >>> 0)) & 0xff) << 0)) | 0; // 776226: mov cl, byte ptr [edi + eax*4 + 0x45]
        R.eax = (((R.edi + R.eax * 4 + 0x45) | 0)) | 0; // 77622a: lea eax, [edi + eax*4 + 0x45]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), -1, 8)) & 0xff) << 0)) | 0; // 77622e: dec cl
        R.m.w8(((R.eax) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 776230: mov byte ptr [eax], cl
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 776232: mov ecx, dword ptr [esp + 0x20]
        R.call(0x76fd10, { n: 3, thisEcx: false, calleeClean: true }); // 776236: call 0x76fd10
        R.edi = (R.pop()) | 0; // 77623b: pop edi
        R.esi = (R.pop()) | 0; // 77623c: pop esi
        R.ebp = (R.pop()) | 0; // 77623d: pop ebp
        R.ebx = (R.pop()) | 0; // 77623e: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 77623f: add esp, 0x18
        return R.ret(4); // 776242: ret 0x10
      default: throw new Error(`f_775f90: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
