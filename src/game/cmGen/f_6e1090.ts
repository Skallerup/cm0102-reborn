// 0x6e1090 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 48f150=1tc, 53b900=1, 5b5270=1tc, 5b57c0=1tc, 5e8290=9, 5fd210=1c, 5fea50=2c, 600a50=5, 6cdd00=1tc, 6cdd50=2tc, 6ce0f0=1tc, 6ce110=1tc, 6d6f70=7tc, 6e1aa0=305t, 6e1cf0=3, 6e2000=15, 714d30=0t, 717410=0t, 717430=0t, 717450=0t, 897760=3tc, 90d130=0, 944c9f=0, 944cff=5t, 945333=4
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6e1090(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6e1090;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6e1090:
        R.esp = (R.sub((R.esp >>> 0), 0x4c4, 32)) | 0; // 6e1090: sub esp, 0x4c4
        R.push((R.ebx >>> 0)); // 6e1096: push ebx
        R.push((R.ebp >>> 0)); // 6e1097: push ebp
        R.push((R.esi >>> 0)); // 6e1098: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 6e1099: mov esi, ecx
        R.push((R.edi >>> 0)); // 6e109b: push edi
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, 0x0); // 6e109c: mov byte ptr [esp + 0x12], 0
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x17) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e10a1: mov al, byte ptr [esi + 0x17]
        R.m.w8(((R.esp + 0x1b) | 0) >>> 0, 0x0); // 6e10a4: mov byte ptr [esp + 0x1b], 0
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6e10a9: test al, al
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6e10ab: mov byte ptr [esp + 0x14], al
        if (R.zf) { pc = 0x6e1933; continue; } // 6e10af: je 0x6e1933
        pc = 0x6e10b5; continue;
      case 0x6e10b5:
        R.ecx = (0x14) | 0; // 6e10b5: mov ecx, 0x14
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6e10ba: xor eax, eax
        R.edi = (((R.esp + 0x40) | 0)) | 0; // 6e10bc: lea edi, [esp + 0x40]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6e10c0: xor bl, bl
        R.str('rep stosd'); // 6e10c2: rep stosd dword ptr es:[edi], eax
        R.eax = (R.m.u32(((R.esi + 0x23) | 0) >>> 0)) | 0; // 6e10c4: mov eax, dword ptr [esi + 0x23]
        R.edx = (0x14) | 0; // 6e10c7: mov edx, 0x14
        pc = 0x6e10cc; continue;
      case 0x6e10cc:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e10cc: mov cl, byte ptr [eax + 0x19]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6e10cf: test cl, cl
        if (!R.cL) { pc = 0x6e10df; continue; } // 6e10d1: jge 0x6e10df
        pc = 0x6e10d3; continue;
      case 0x6e10d3:
        R.sub(((R.ecx >>> 0) & 0xff), 0xfe, 8); // 6e10d3: cmp cl, 0xfe
        if (!R.zf) { pc = 0x6e10e8; continue; } // 6e10d6: jne 0x6e10e8
        pc = 0x6e10d8; continue;
      case 0x6e10d8:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x1e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e10d8: mov cl, byte ptr [eax + 0x1e]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6e10db: test cl, cl
        if (!R.zf) { pc = 0x6e10e8; continue; } // 6e10dd: jne 0x6e10e8
        pc = 0x6e10df; continue;
      case 0x6e10df:
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6e10df: movsx ecx, bl
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6e10e2: inc bl
        R.m.w32(((R.esp + R.ecx * 4 + 0x40) | 0) >>> 0, (R.eax >>> 0)); // 6e10e4: mov dword ptr [esp + ecx*4 + 0x40], eax
        pc = 0x6e10e8; continue;
      case 0x6e10e8:
        R.eax = (R.add((R.eax >>> 0), 0x1be, 32)) | 0; // 6e10e8: add eax, 0x1be
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 6e10ed: dec edx
        if (!R.zf) { pc = 0x6e10cc; continue; } // 6e10ee: jne 0x6e10cc
        pc = 0x6e10f0; continue;
      case 0x6e10f0:
        R.sub(((R.ebx >>> 0) & 0xff), 0xb, 8); // 6e10f0: cmp bl, 0xb
        if (!R.cL) { pc = 0x6e1107; continue; } // 6e10f3: jge 0x6e1107
        pc = 0x6e10f5; continue;
      case 0x6e10f5:
        R.edx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6e10f5: movsx edx, bl
        R.push(0x6e0df0); // 6e10f8: push 0x6e0df0
        R.push(0x4); // 6e10fd: push 4
        R.eax = (((R.esp + 0x48) | 0)) | 0; // 6e10ff: lea eax, [esp + 0x48]
        R.push((R.edx >>> 0)); // 6e1103: push edx
        R.push((R.eax >>> 0)); // 6e1104: push eax
        pc = 0x6e1117; continue; // 6e1105: jmp 0x6e1117
      case 0x6e1107:
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6e1107: movsx ecx, bl
        R.push(0x6e0fe0); // 6e110a: push 0x6e0fe0
        R.push(0x4); // 6e110f: push 4
        R.edx = (((R.esp + 0x48) | 0)) | 0; // 6e1111: lea edx, [esp + 0x48]
        R.push((R.ecx >>> 0)); // 6e1115: push ecx
        R.push((R.edx >>> 0)); // 6e1116: push edx
        pc = 0x6e1117; continue;
      case 0x6e1117:
        R.call(0x945333, { n: 4, thisEcx: false, calleeClean: false }); // 6e1117: call 0x945333
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x24) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e111c: mov al, byte ptr [esp + 0x24]
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 6e1120: add esp, 0x10
        R.sub(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 6e1123: cmp bl, al
        if (!R.cL) { pc = 0x6e112d; continue; } // 6e1125: jge 0x6e112d
        pc = 0x6e1127; continue;
      case 0x6e1127:
        R.eax = ((R.eax & 0xffffff00) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6e1127: mov al, bl
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6e1129: mov byte ptr [esp + 0x14], al
        pc = 0x6e112d; continue;
      case 0x6e112d:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6e112d: xor bl, bl
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6e112f: test al, al
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6e1131: mov byte ptr [esp + 0x13], bl
        if (R.cLE) { pc = 0x6e11f4; continue; } // 6e1135: jle 0x6e11f4
        pc = 0x6e113b; continue;
      case 0x6e113b:
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 6e113b: xor ebp, ebp
        pc = 0x6e1143; continue; // 6e113d: jmp 0x6e1143
      case 0x6e113f:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e113f: mov bl, byte ptr [esp + 0x13]
        pc = 0x6e1143; continue;
      case 0x6e1143:
        R.edi = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6e1143: movsx edi, bl
        R.ecx = (R.m.u32(((R.esp + R.edi * 4 + 0x40) | 0) >>> 0)) | 0; // 6e1146: mov ecx, dword ptr [esp + edi*4 + 0x40]
        R.sub(R.m.u8(((R.ecx + 0x19) | 0) >>> 0), 0xfe, 8); // 6e114a: cmp byte ptr [ecx + 0x19], 0xfe
        if (!R.zf) { pc = 0x6e1167; continue; } // 6e114e: jne 0x6e1167
        pc = 0x6e1150; continue;
      case 0x6e1150:
        R.call(0x717430, { n: 0, thisEcx: true, calleeClean: false }); // 6e1150: call 0x717430
        R.m.w16(((R.esp + R.edi * 2 + 0xcc) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6e1155: mov word ptr [esp + edi*2 + 0xcc], ax
        R.m.w16(((R.esp + R.edi * 2 + 0xa4) | 0) >>> 0, ((R.ebp >>> 0) & 0xffff)); // 6e115d: mov word ptr [esp + edi*2 + 0xa4], bp
        pc = 0x6e1185; continue; // 6e1165: jmp 0x6e1185
      case 0x6e1167:
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6e1167: call 0x717410
        R.ecx = (R.m.u32(((R.esp + R.edi * 4 + 0x40) | 0) >>> 0)) | 0; // 6e116c: mov ecx, dword ptr [esp + edi*4 + 0x40]
        R.m.w16(((R.esp + R.edi * 2 + 0xcc) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6e1170: mov word ptr [esp + edi*2 + 0xcc], ax
        R.call(0x717450, { n: 0, thisEcx: true, calleeClean: false }); // 6e1178: call 0x717450
        R.m.w16(((R.esp + R.edi * 2 + 0xa4) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6e117d: mov word ptr [esp + edi*2 + 0xa4], ax
        pc = 0x6e1185; continue;
      case 0x6e1185:
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 6e1185: test bl, bl
        if (!R.zf) { pc = 0x6e119a; continue; } // 6e1187: jne 0x6e119a
        pc = 0x6e1189; continue;
      case 0x6e1189:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x4d8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e1189: mov al, byte ptr [esp + 0x4d8]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6e1190: test al, al
        if (R.zf) { pc = 0x6e119a; continue; } // 6e1192: je 0x6e119a
        pc = 0x6e1194; continue;
      case 0x6e1194:
        R.m.w8(((R.esp + 0x2c) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6e1194: mov byte ptr [esp + 0x2c], bl
        pc = 0x6e11b3; continue; // 6e1198: jmp 0x6e11b3
      case 0x6e119a:
        R.eax = (R.m.u32(((R.esp + R.edi * 4 + 0x40) | 0) >>> 0)) | 0; // 6e119a: mov eax, dword ptr [esp + edi*4 + 0x40]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e119e: mov cl, byte ptr [eax + 0x19]
        R.sub(((R.ecx >>> 0) & 0xff), 0xfe, 8); // 6e11a1: cmp cl, 0xfe
        if (!R.zf) { pc = 0x6e11af; continue; } // 6e11a4: jne 0x6e11af
        pc = 0x6e11a6; continue;
      case 0x6e11a6:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + 0x1a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e11a6: mov al, byte ptr [eax + 0x1a]
        R.m.w8(((R.esp + R.edi + 0x2c) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6e11a9: mov byte ptr [esp + edi + 0x2c], al
        pc = 0x6e11b3; continue; // 6e11ad: jmp 0x6e11b3
      case 0x6e11af:
        R.m.w8(((R.esp + R.edi + 0x2c) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6e11af: mov byte ptr [esp + edi + 0x2c], cl
        pc = 0x6e11b3; continue;
      case 0x6e11b3:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + R.edi + 0x2c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e11b3: mov bl, byte ptr [esp + edi + 0x2c]
        R.ecx = (R.m.u32(((R.esi + 0x2b) | 0) >>> 0)) | 0; // 6e11b7: mov ecx, dword ptr [esi + 0x2b]
        R.push((R.ebx >>> 0)); // 6e11ba: push ebx
        R.call(0x5b5270, { n: 1, thisEcx: true, calleeClean: true }); // 6e11bb: call 0x5b5270
        R.ecx = (R.m.u32(((R.esi + 0x2b) | 0) >>> 0)) | 0; // 6e11c0: mov ecx, dword ptr [esi + 0x2b]
        R.m.w32(((R.esp + R.edi * 8 + 0x234) | 0) >>> 0, (R.eax >>> 0)); // 6e11c3: mov dword ptr [esp + edi*8 + 0x234], eax
        R.push((R.ebx >>> 0)); // 6e11ca: push ebx
        R.m.w32(((R.esp + R.edi * 8 + 0x23c) | 0) >>> 0, (R.edx >>> 0)); // 6e11cb: mov dword ptr [esp + edi*8 + 0x23c], edx
        R.call(0x5b57c0, { n: 1, thisEcx: true, calleeClean: true }); // 6e11d2: call 0x5b57c0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e11d7: mov cl, byte ptr [esp + 0x14]
        R.m.w8(((R.esp + R.edi + 0x90) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6e11db: mov byte ptr [esp + edi + 0x90], al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e11e2: mov al, byte ptr [esp + 0x13]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6e11e6: inc al
        R.sub(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 6e11e8: cmp al, cl
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6e11ea: mov byte ptr [esp + 0x13], al
        if (R.cL) { pc = 0x6e113f; continue; } // 6e11ee: jl 0x6e113f
        pc = 0x6e11f4; continue;
      case 0x6e11f4:
        R.edi = (R.m.u32(((R.esi + 0x37) | 0) >>> 0)) | 0; // 6e11f4: mov edi, dword ptr [esi + 0x37]
        R.eax = (R.m.u32(((R.esi + 0x23) | 0) >>> 0)) | 0; // 6e11f7: mov eax, dword ptr [esi + 0x23]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e11fa: mov bl, byte ptr [esp + 0x14]
        R.eax = (R.add((R.eax >>> 0), 0x132a, 32)) | 0; // 6e11fe: add eax, 0x132a
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x4d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e1203: mov dl, byte ptr [edi + 0x4d]
        R.m.w8(((R.esp + 0x1c) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6e1206: mov byte ptr [esp + 0x1c], bl
        R.edx = (R.logic((R.edx >>> 0) & 0xf, 32)) | 0; // 6e120a: and edx, 0xf
        R.ecx = ((R.ecx & 0xffffff00) | (((0xb) & 0xff) << 0)) | 0; // 6e120d: mov cl, 0xb
        R.edx = (R.add((R.edx >>> 0), 0xb, 32)) | 0; // 6e120f: add edx, 0xb
        R.sub((R.edx >>> 0), 0xb, 32); // 6e1212: cmp edx, 0xb
        if (R.cLE) { pc = 0x6e1245; continue; } // 6e1215: jle 0x6e1245
        pc = 0x6e1217; continue;
      case 0x6e1217:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6e1217: test eax, eax
        if (R.zf) { pc = 0x6e122a; continue; } // 6e1219: je 0x6e122a
        pc = 0x6e121b; continue;
      case 0x6e121b:
        R.sub(R.m.u8(((R.eax + 0x19) | 0) >>> 0), 0xff, 8); // 6e121b: cmp byte ptr [eax + 0x19], 0xff
        if (!R.zf) { pc = 0x6e122a; continue; } // 6e121f: jne 0x6e122a
        pc = 0x6e1221; continue;
      case 0x6e1221:
        R.edx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6e1221: movsx edx, bl
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6e1224: inc bl
        R.m.w32(((R.esp + R.edx * 4 + 0x40) | 0) >>> 0, (R.eax >>> 0)); // 6e1226: mov dword ptr [esp + edx*4 + 0x40], eax
        pc = 0x6e122a; continue;
      case 0x6e122a:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x4d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e122a: mov dl, byte ptr [edi + 0x4d]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6e122d: inc cl
        R.edx = (R.logic((R.edx >>> 0) & 0xf, 32)) | 0; // 6e122f: and edx, 0xf
        R.eax = (R.add((R.eax >>> 0), 0x1be, 32)) | 0; // 6e1232: add eax, 0x1be
        R.ebp = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6e1237: movsx ebp, cl
        R.edx = (R.add((R.edx >>> 0), 0xb, 32)) | 0; // 6e123a: add edx, 0xb
        R.sub((R.ebp >>> 0), (R.edx >>> 0), 32); // 6e123d: cmp ebp, edx
        if (R.cL) { pc = 0x6e1217; continue; } // 6e123f: jl 0x6e1217
        pc = 0x6e1241; continue;
      case 0x6e1241:
        R.m.w8(((R.esp + 0x1c) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6e1241: mov byte ptr [esp + 0x1c], bl
        pc = 0x6e1245; continue;
      case 0x6e1245:
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 6e1245: test bl, bl
        if (R.cLE) { pc = 0x6e1262; continue; } // 6e1247: jle 0x6e1262
        pc = 0x6e1249; continue;
      case 0x6e1249:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6e1249: xor eax, eax
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6e124b: movsx ecx, bl
        pc = 0x6e124e; continue;
      case 0x6e124e:
        R.edx = (R.m.u32(((R.esp + R.eax + 0x40) | 0) >>> 0)) | 0; // 6e124e: mov edx, dword ptr [esp + eax + 0x40]
        R.eax = (R.add((R.eax >>> 0), 0x4, 32)) | 0; // 6e1252: add eax, 4
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 6e1255: dec ecx
        R.edx = (R.m.u32(((R.edx + 0x69) | 0) >>> 0)) | 0; // 6e1256: mov edx, dword ptr [edx + 0x69]
        R.m.w32(((R.esp + R.eax + 0x190) | 0) >>> 0, (R.edx >>> 0)); // 6e1259: mov dword ptr [esp + eax + 0x190], edx
        if (!R.zf) { pc = 0x6e124e; continue; } // 6e1260: jne 0x6e124e
        pc = 0x6e1262; continue;
      case 0x6e1262:
        R.eax = (R.m.u32(((R.esi + 0x2f) | 0) >>> 0)) | 0; // 6e1262: mov eax, dword ptr [esi + 0x2f]
        R.push((R.eax >>> 0)); // 6e1265: push eax
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 6e1266: call 0x53b900
        R.edi = ((R.eax >>> 0)) | 0; // 6e126b: mov edi, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e126d: mov al, byte ptr [esi + 0x19]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6e1270: add esp, 4
        R.edi = (R.neg((R.edi >>> 0), 32)) | 0; // 6e1273: neg edi
        R.edi = (R.sub((R.edi >>> 0), (R.edi >>> 0), 32, R.cf ? 1 : 0)) | 0; // 6e1275: sbb edi, edi
        R.edi = (R.logic((R.edi >>> 0) & 0x1ffffd2, 32)) | 0; // 6e1277: and edi, 0x1ffffd2
        R.edi = (R.add((R.edi >>> 0), 0x8a0cb, 32)) | 0; // 6e127d: add edi, 0x8a0cb
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6e1283: test al, al
        if (R.zf) { pc = 0x6e1292; continue; } // 6e1285: je 0x6e1292
        pc = 0x6e1287; continue;
      case 0x6e1287:
        R.edi = (R.logic((R.edi >>> 0) | 0x20100, 32)) | 0; // 6e1287: or edi, 0x20100
        pc = 0x6e1353; continue; // 6e128d: jmp 0x6e1353
      case 0x6e1292:
        R.ecx = (R.m.u32(((R.esi + 0x37) | 0) >>> 0)) | 0; // 6e1292: mov ecx, dword ptr [esi + 0x37]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x3a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e1295: mov al, byte ptr [ecx + 0x3a]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 6e1298: cmp al, 1
        if (R.zf) { pc = 0x6e12a0; continue; } // 6e129a: je 0x6e12a0
        pc = 0x6e129c; continue;
      case 0x6e129c:
        R.sub(((R.eax >>> 0) & 0xff), 0x9, 8); // 6e129c: cmp al, 9
        if (!R.zf) { pc = 0x6e12dd; continue; } // 6e129e: jne 0x6e12dd
        pc = 0x6e12a0; continue;
      case 0x6e12a0:
        R.push(0x7d0); // 6e12a0: push 0x7d0
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6e12a5: call 0x90cfc0
        R.push(0xfffff060); // 6e12aa: push 0xfffff060
        R.ebp = ((R.eax >>> 0)) | 0; // 6e12af: mov ebp, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6e12b1: call 0x90cfc0
        R.edx = (R.m.u32(((R.esi + 0x33) | 0) >>> 0)) | 0; // 6e12b6: mov edx, dword ptr [esi + 0x33]
        R.ecx = (R.m.u32(((R.esi + 0x2f) | 0) >>> 0)) | 0; // 6e12b9: mov ecx, dword ptr [esi + 0x2f]
        R.ebp = (R.add((R.ebp >>> 0), (R.eax >>> 0), 32)) | 0; // 6e12bc: add ebp, eax
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6e12be: add esp, 8
        R.eax = (((R.m.u16(((R.edx + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 6e12c1: movsx eax, word ptr [edx + 0x80]
        R.edx = (((R.m.u16(((R.ecx + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 6e12c8: movsx edx, word ptr [ecx + 0x80]
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6e12cf: sub edx, eax
        R.sub((R.edx >>> 0), (R.ebp >>> 0), 32); // 6e12d1: cmp edx, ebp
        if (R.cLE) { pc = 0x6e12dd; continue; } // 6e12d3: jle 0x6e12dd
        pc = 0x6e12d5; continue;
      case 0x6e12d5:
        R.edi = (R.logic((R.edi >>> 0) | 0x100, 32)) | 0; // 6e12d5: or edi, 0x100
        pc = 0x6e1359; continue; // 6e12db: jmp 0x6e1359
      case 0x6e12dd:
        R.ebp = (R.m.u32(((R.esi + 0x2f) | 0) >>> 0)) | 0; // 6e12dd: mov ebp, dword ptr [esi + 0x2f]
        R.push(0xbb8); // 6e12e0: push 0xbb8
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6e12e5: call 0x90cfc0
        R.ecx = (R.m.u32(((R.esi + 0x33) | 0) >>> 0)) | 0; // 6e12ea: mov ecx, dword ptr [esi + 0x33]
        R.eax = (R.add((R.eax >>> 0), 0xbb8, 32)) | 0; // 6e12ed: add eax, 0xbb8
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6e12f2: add esp, 4
        R.edx = (((R.m.u16(((R.ecx + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 6e12f5: movsx edx, word ptr [ecx + 0x80]
        R.ecx = (((R.m.u16(((R.ebp + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 6e12fc: movsx ecx, word ptr [ebp + 0x80]
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 6e1303: sub ecx, edx
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 6e1305: cmp ecx, eax
        if (R.cLE) { pc = 0x6e1312; continue; } // 6e1307: jle 0x6e1312
        pc = 0x6e1309; continue;
      case 0x6e1309:
        R.edi = (R.logic((R.edi >>> 0) | 0x100, 32)) | 0; // 6e1309: or edi, 0x100
        R.push((R.ebp >>> 0)); // 6e130f: push ebp
        pc = 0x6e1339; continue; // 6e1310: jmp 0x6e1339
      case 0x6e1312:
        R.sub(R.m.u8(((R.esi + 0x1a) | 0) >>> 0), 0x3, 8); // 6e1312: cmp byte ptr [esi + 0x1a], 3
        if (!R.zf) { pc = 0x6e134d; continue; } // 6e1316: jne 0x6e134d
        pc = 0x6e1318; continue;
      case 0x6e1318:
        R.edx = (R.m.u32(((R.esi + 0x37) | 0) >>> 0)) | 0; // 6e1318: mov edx, dword ptr [esi + 0x37]
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 6e131b: mov eax, dword ptr [edx]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 6e131d: cmp eax, -1
        if (R.cLE) { pc = 0x6e1335; continue; } // 6e1320: jle 0x6e1335
        pc = 0x6e1322; continue;
      case 0x6e1322:
        R.ecx = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 6e1322: mov ecx, dword ptr [0xadadfc]
        R.push((R.ebp >>> 0)); // 6e1328: push ebp
        R.ecx = (R.m.u32(((R.ecx + R.eax * 4) | 0) >>> 0)) | 0; // 6e1329: mov ecx, dword ptr [ecx + eax*4]
        R.call(0x48f150, { n: 1, thisEcx: true, calleeClean: true }); // 6e132c: call 0x48f150
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6e1331: test eax, eax
        if (R.zf) { pc = 0x6e134d; continue; } // 6e1333: je 0x6e134d
        pc = 0x6e1335; continue;
      case 0x6e1335:
        R.edx = (R.m.u32(((R.esi + 0x2f) | 0) >>> 0)) | 0; // 6e1335: mov edx, dword ptr [esi + 0x2f]
        R.push((R.edx >>> 0)); // 6e1338: push edx
        pc = 0x6e1339; continue;
      case 0x6e1339:
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 6e1339: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6e133e: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6e1341: test eax, eax
        if (!R.zf) { pc = 0x6e1359; continue; } // 6e1343: jne 0x6e1359
        pc = 0x6e1345; continue;
      case 0x6e1345:
        R.edi = (R.logic((R.edi >>> 0) | 0x10000, 32)) | 0; // 6e1345: or edi, 0x10000
        pc = 0x6e1359; continue; // 6e134b: jmp 0x6e1359
      case 0x6e134d:
        R.edi = (R.logic((R.edi >>> 0) | 0x100, 32)) | 0; // 6e134d: or edi, 0x100
        pc = 0x6e1353; continue;
      case 0x6e1353:
        R.edi = (R.logic((R.edi >>> 0) ^ 0x80000, 32)) | 0; // 6e1353: xor edi, 0x80000
        pc = 0x6e1359; continue;
      case 0x6e1359:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x16) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e1359: mov al, byte ptr [esi + 0x16]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6e135c: test al, al
        if (R.zf) { pc = 0x6e1366; continue; } // 6e135e: je 0x6e1366
        pc = 0x6e1360; continue;
      case 0x6e1360:
        R.edi = (R.logic((R.edi >>> 0) | 0x800000, 32)) | 0; // 6e1360: or edi, 0x800000
        pc = 0x6e1366; continue;
      case 0x6e1366:
        R.eax = (R.m.u32(((R.esi + 0x2f) | 0) >>> 0)) | 0; // 6e1366: mov eax, dword ptr [esi + 0x2f]
        R.push(0x0); // 6e1369: push 0
        R.push(0x0); // 6e136b: push 0
        R.push(0x1); // 6e136d: push 1
        R.push(0x1); // 6e136f: push 1
        R.push((R.eax >>> 0)); // 6e1371: push eax
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 6e1372: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 6e1377: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6e137a: test eax, eax
        if (R.zf) { pc = 0x6e13c3; continue; } // 6e137c: je 0x6e13c3
        pc = 0x6e137e; continue;
      case 0x6e137e:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e137e: mov al, byte ptr [esi + 0x19]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6e1381: test al, al
        if (!R.zf) { pc = 0x6e13c3; continue; } // 6e1383: jne 0x6e13c3
        pc = 0x6e1385; continue;
      case 0x6e1385:
        R.ecx = (R.m.u32(((R.esi + 0x2f) | 0) >>> 0)) | 0; // 6e1385: mov ecx, dword ptr [esi + 0x2f]
        R.eax = (R.m.u32(((R.ecx + 0xcf) | 0) >>> 0)) | 0; // 6e1388: mov eax, dword ptr [ecx + 0xcf]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6e138e: test eax, eax
        if (R.zf) { pc = 0x6e13c3; continue; } // 6e1390: je 0x6e13c3
        pc = 0x6e1392; continue;
      case 0x6e1392:
        R.ecx = (R.m.u32(((0xb63c98) | 0) >>> 0)) | 0; // 6e1392: mov ecx, dword ptr [0xb63c98]
        R.push((R.eax >>> 0)); // 6e1398: push eax
        R.call(0x5fd210, { n: 1, thisEcx: false, calleeClean: true }); // 6e1399: call 0x5fd210
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6e139e: test eax, eax
        if (R.zf) { pc = 0x6e13c3; continue; } // 6e13a0: je 0x6e13c3
        pc = 0x6e13a2; continue;
      case 0x6e13a2:
        R.edx = (R.m.u32(((R.esi + 0x2f) | 0) >>> 0)) | 0; // 6e13a2: mov edx, dword ptr [esi + 0x2f]
        R.ecx = (R.m.u32(((0xb63c98) | 0) >>> 0)) | 0; // 6e13a5: mov ecx, dword ptr [0xb63c98]
        R.eax = (R.m.u32(((R.edx + 0xcf) | 0) >>> 0)) | 0; // 6e13ab: mov eax, dword ptr [edx + 0xcf]
        R.push((R.eax >>> 0)); // 6e13b1: push eax
        R.push(0x3); // 6e13b2: push 3
        R.call(0x5fea50, { n: 2, thisEcx: false, calleeClean: true }); // 6e13b4: call 0x5fea50
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6e13b9: test al, al
        if (R.zf) { pc = 0x6e13c3; continue; } // 6e13bb: je 0x6e13c3
        pc = 0x6e13bd; continue;
      case 0x6e13bd:
        R.edi = (R.logic((R.edi >>> 0) | 0x400000, 32)) | 0; // 6e13bd: or edi, 0x400000
        pc = 0x6e13c3; continue;
      case 0x6e13c3:
        R.edx = (R.m.u32(((R.esi + 0x2b) | 0) >>> 0)) | 0; // 6e13c3: mov edx, dword ptr [esi + 0x2b]
        R.ecx = (((R.esp + 0xa4) | 0)) | 0; // 6e13c6: lea ecx, [esp + 0xa4]
        R.push((R.ecx >>> 0)); // 6e13cd: push ecx
        R.ecx = (((R.esp + 0x94) | 0)) | 0; // 6e13ce: lea ecx, [esp + 0x94]
        R.eax = (R.m.u32(((R.edx + 0x584) | 0) >>> 0)) | 0; // 6e13d5: mov eax, dword ptr [edx + 0x584]
        R.edx = (((R.esp + 0x238) | 0)) | 0; // 6e13db: lea edx, [esp + 0x238]
        R.push((R.eax >>> 0)); // 6e13e2: push eax
        R.eax = (R.m.u32(((R.esi + 0x1b) | 0) >>> 0)) | 0; // 6e13e3: mov eax, dword ptr [esi + 0x1b]
        R.push((R.ecx >>> 0)); // 6e13e6: push ecx
        R.ecx = (R.m.u32(((R.esi + 0x2f) | 0) >>> 0)) | 0; // 6e13e7: mov ecx, dword ptr [esi + 0x2f]
        R.push((R.edx >>> 0)); // 6e13ea: push edx
        R.push(0x0); // 6e13eb: push 0
        R.push((R.eax >>> 0)); // 6e13ed: push eax
        R.eax = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 6e13ee: mov eax, dword ptr [esp + 0x2c]
        R.push((R.esi >>> 0)); // 6e13f2: push esi
        R.push((R.ecx >>> 0)); // 6e13f3: push ecx
        R.edx = (((R.esp + 0x204) | 0)) | 0; // 6e13f4: lea edx, [esp + 0x204]
        R.push((R.edi >>> 0)); // 6e13fb: push edi
        R.push((R.edx >>> 0)); // 6e13fc: push edx
        R.edx = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 6e13fd: mov edx, dword ptr [esp + 0x44]
        R.push(0x0); // 6e1401: push 0
        R.ecx = (((R.esp + 0xf8) | 0)) | 0; // 6e1403: lea ecx, [esp + 0xf8]
        R.push((R.eax >>> 0)); // 6e140a: push eax
        R.push((R.ecx >>> 0)); // 6e140b: push ecx
        R.eax = (((R.esp + 0x1c8) | 0)) | 0; // 6e140c: lea eax, [esp + 0x1c8]
        R.push((R.edx >>> 0)); // 6e1413: push edx
        R.push((R.eax >>> 0)); // 6e1414: push eax
        R.call(0x6e2000, { n: 15, thisEcx: false, calleeClean: false }); // 6e1415: call 0x6e2000
        R.esp = (R.add((R.esp >>> 0), 0x3c, 32)) | 0; // 6e141a: add esp, 0x3c
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 6e141d: test bl, bl
        if (R.cLE) { pc = 0x6e1691; continue; } // 6e141f: jle 0x6e1691
        pc = 0x6e1425; continue;
      case 0x6e1425:
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6e1425: movsx ecx, bl
        R.ebp = (((R.esp + 0x194) | 0)) | 0; // 6e1428: lea ebp, [esp + 0x194]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ecx >>> 0)); // 6e142f: mov dword ptr [esp + 0x1c], ecx
        pc = 0x6e1433; continue;
      case 0x6e1433:
        R.edi = (R.m.u32(((R.esi + 0x23) | 0) >>> 0)) | 0; // 6e1433: mov edi, dword ptr [esi + 0x23]
        R.ecx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 6e1436: mov ecx, dword ptr [ebp]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6e1439: xor al, al
        pc = 0x6e143b; continue;
      case 0x6e143b:
        R.sub(R.m.u32(((R.edi + 0x69) | 0) >>> 0), (R.ecx >>> 0), 32); // 6e143b: cmp dword ptr [edi + 0x69], ecx
        if (R.zf) { pc = 0x6e144e; continue; } // 6e143e: je 0x6e144e
        pc = 0x6e1440; continue;
      case 0x6e1440:
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6e1440: inc al
        R.edi = (R.add((R.edi >>> 0), 0x1be, 32)) | 0; // 6e1442: add edi, 0x1be
        R.sub(((R.eax >>> 0) & 0xff), 0x14, 8); // 6e1448: cmp al, 0x14
        if (R.cL) { pc = 0x6e143b; continue; } // 6e144a: jl 0x6e143b
        pc = 0x6e144c; continue;
      case 0x6e144c:
        pc = 0x6e1452; continue; // 6e144c: jmp 0x6e1452
      case 0x6e144e:
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 6e144e: test edi, edi
        if (!R.zf) { pc = 0x6e14c0; continue; } // 6e1450: jne 0x6e14c0
        pc = 0x6e1452; continue;
      case 0x6e1452:
        R.edx = (((R.esp + 0x2d4) | 0)) | 0; // 6e1452: lea edx, [esp + 0x2d4]
        R.eax = (((R.esp + 0x3d4) | 0)) | 0; // 6e1459: lea eax, [esp + 0x3d4]
        R.push((R.edx >>> 0)); // 6e1460: push edx
        R.push((R.eax >>> 0)); // 6e1461: push eax
        R.push(0x0); // 6e1462: push 0
        R.push(0x0); // 6e1464: push 0
        R.push(0xa15da4); // 6e1466: push 0xa15da4
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 6e146b: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 6e1470: add esp, 0x14
        R.ecx = (((R.esp + 0x2d4) | 0)) | 0; // 6e1473: lea ecx, [esp + 0x2d4]
        R.edx = (((R.esp + 0x3d4) | 0)) | 0; // 6e147a: lea edx, [esp + 0x3d4]
        R.push(0xda5); // 6e1481: push 0xda5
        R.push((R.ecx >>> 0)); // 6e1486: push ecx
        R.push((R.edx >>> 0)); // 6e1487: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 6e1488: call 0x90d130
        R.push((R.eax >>> 0)); // 6e148d: push eax
        R.push(0x9870e8); // 6e148e: push 0x9870e8
        R.push(0xae24d0); // 6e1493: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 6e1498: call 0x944c9f
        R.push(0x0); // 6e149d: push 0
        R.push(0xae24d0); // 6e149f: push 0xae24d0
        R.push(0x9870e0); // 6e14a4: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 6e14a9: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 6e14ae: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 6e14b1: mov dword ptr [0xb67a34], 0
        pc = 0x6e167f; continue; // 6e14bb: jmp 0x6e167f
      case 0x6e14c0:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e14c0: mov cl, byte ptr [esp + 0x14]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) | 0xff, 8)) & 0xff) << 0)) | 0; // 6e14c4: or bl, 0xff
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6e14c7: xor al, al
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6e14c9: test cl, cl
        if (R.cLE) { pc = 0x6e15c5; continue; } // 6e14cb: jle 0x6e15c5
        pc = 0x6e14d1; continue;
      case 0x6e14d1:
        R.sub(((R.ebx >>> 0) & 0xff), 0xff, 8); // 6e14d1: cmp bl, 0xff
        if (!R.zf) { pc = 0x6e14f0; continue; } // 6e14d4: jne 0x6e14f0
        pc = 0x6e14d6; continue;
      case 0x6e14d6:
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6e14d6: movsx edx, al
        R.edx = (R.m.u32(((R.esp + R.edx * 4 + 0x1e4) | 0) >>> 0)) | 0; // 6e14d9: mov edx, dword ptr [esp + edx*4 + 0x1e4]
        R.sub((R.edx >>> 0), R.m.u32(((R.edi + 0x69) | 0) >>> 0), 32); // 6e14e0: cmp edx, dword ptr [edi + 0x69]
        if (!R.zf) { pc = 0x6e14e7; continue; } // 6e14e3: jne 0x6e14e7
        pc = 0x6e14e5; continue;
      case 0x6e14e5:
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6e14e5: mov bl, al
        pc = 0x6e14e7; continue;
      case 0x6e14e7:
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6e14e7: inc al
        R.sub(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 6e14e9: cmp al, cl
        if (R.cL) { pc = 0x6e14d1; continue; } // 6e14eb: jl 0x6e14d1
        pc = 0x6e14ed; continue;
      case 0x6e14ed:
        R.sub(((R.ebx >>> 0) & 0xff), 0xff, 8); // 6e14ed: cmp bl, 0xff
        pc = 0x6e14f0; continue;
      case 0x6e14f0:
        if (R.cLE) { pc = 0x6e15c5; continue; } // 6e14f0: jle 0x6e15c5
        pc = 0x6e14f6; continue;
      case 0x6e14f6:
        R.sub(R.m.u8(((R.edi + 0x19) | 0) >>> 0), 0xff, 8); // 6e14f6: cmp byte ptr [edi + 0x19], 0xff
        if (!R.zf) { pc = 0x6e15a7; continue; } // 6e14fa: jne 0x6e15a7
        pc = 0x6e1500; continue;
      case 0x6e1500:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x17) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e1500: mov al, byte ptr [esi + 0x17]
        R.ecx = (R.m.u32(((R.esi + 0x12) | 0) >>> 0)) | 0; // 6e1503: mov ecx, dword ptr [esi + 0x12]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), -1, 8)) & 0xff) << 0)) | 0; // 6e1506: dec al
        R.push((R.edi >>> 0)); // 6e1508: push edi
        R.m.w8(((R.esi + 0x17) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6e1509: mov byte ptr [esi + 0x17], al
        R.call(0x6cdd00, { n: 1, thisEcx: true, calleeClean: true }); // 6e150c: call 0x6cdd00
        R.eax = (R.m.u32(((R.esi + 0x12) | 0) >>> 0)) | 0; // 6e1511: mov eax, dword ptr [esi + 0x12]
        R.ecx = (((R.m.u16(((R.eax + 0x8ed0) | 0) >>> 0)) << 16 >> 16)) | 0; // 6e1514: movsx ecx, word ptr [eax + 0x8ed0]
        R.eax = (0x2e8ba2e9) | 0; // 6e151b: mov eax, 0x2e8ba2e9
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 6e1520: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x1, 32)) | 0; // 6e1522: sar edx, 1
        R.ecx = ((R.edx >>> 0)) | 0; // 6e1524: mov ecx, edx
        R.ecx = (R.shr((R.ecx >>> 0), 0x1f, 32)) | 0; // 6e1526: shr ecx, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 6e1529: add edx, ecx
        R.m.w8(((R.edi + 0x1f) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6e152b: mov byte ptr [edi + 0x1f], dl
        R.eax = (R.m.u32(((R.esi + 0x12) | 0) >>> 0)) | 0; // 6e152e: mov eax, dword ptr [esi + 0x12]
        R.eax = (((R.m.u16(((R.eax + 0x8ed4) | 0) >>> 0)) << 16 >> 16)) | 0; // 6e1531: movsx eax, word ptr [eax + 0x8ed4]
        R.sub((R.eax >>> 0), 0x483, 32); // 6e1538: cmp eax, 0x483
        if (!R.cLE) { pc = 0x6e157c; continue; } // 6e153d: jg 0x6e157c
        pc = 0x6e153f; continue;
      case 0x6e153f:
        if (R.zf) { pc = 0x6e156d; continue; } // 6e153f: je 0x6e156d
        pc = 0x6e1541; continue;
      case 0x6e1541:
        R.sub((R.eax >>> 0), 0x1ef, 32); // 6e1541: cmp eax, 0x1ef
        if (R.zf) { pc = 0x6e155e; continue; } // 6e1546: je 0x6e155e
        pc = 0x6e1548; continue;
      case 0x6e1548:
        R.sub((R.eax >>> 0), 0x3de, 32); // 6e1548: cmp eax, 0x3de
        if (!R.zf) { pc = 0x6e1593; continue; } // 6e154d: jne 0x6e1593
        pc = 0x6e154f; continue;
      case 0x6e154f:
        R.sub(((R.edx >>> 0) & 0xff), 0x5a, 8); // 6e154f: cmp dl, 0x5a
        R.eax = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6e1552: movsx eax, dl
        if (R.cL) { pc = 0x6e1590; continue; } // 6e1555: jl 0x6e1590
        pc = 0x6e1557; continue;
      case 0x6e1557:
        R.eax = (0x5a) | 0; // 6e1557: mov eax, 0x5a
        pc = 0x6e1590; continue; // 6e155c: jmp 0x6e1590
      case 0x6e155e:
        R.sub(((R.edx >>> 0) & 0xff), 0x2d, 8); // 6e155e: cmp dl, 0x2d
        R.eax = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6e1561: movsx eax, dl
        if (R.cL) { pc = 0x6e1590; continue; } // 6e1564: jl 0x6e1590
        pc = 0x6e1566; continue;
      case 0x6e1566:
        R.eax = (0x2d) | 0; // 6e1566: mov eax, 0x2d
        pc = 0x6e1590; continue; // 6e156b: jmp 0x6e1590
      case 0x6e156d:
        R.sub(((R.edx >>> 0) & 0xff), 0x69, 8); // 6e156d: cmp dl, 0x69
        R.eax = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6e1570: movsx eax, dl
        if (R.cL) { pc = 0x6e1590; continue; } // 6e1573: jl 0x6e1590
        pc = 0x6e1575; continue;
      case 0x6e1575:
        R.eax = (0x69) | 0; // 6e1575: mov eax, 0x69
        pc = 0x6e1590; continue; // 6e157a: jmp 0x6e1590
      case 0x6e157c:
        R.sub((R.eax >>> 0), 0x528, 32); // 6e157c: cmp eax, 0x528
        if (!R.zf) { pc = 0x6e1593; continue; } // 6e1581: jne 0x6e1593
        pc = 0x6e1583; continue;
      case 0x6e1583:
        R.sub(((R.edx >>> 0) & 0xff), 0x78, 8); // 6e1583: cmp dl, 0x78
        R.eax = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6e1586: movsx eax, dl
        if (R.cL) { pc = 0x6e1590; continue; } // 6e1589: jl 0x6e1590
        pc = 0x6e158b; continue;
      case 0x6e158b:
        R.eax = (0x78) | 0; // 6e158b: mov eax, 0x78
        pc = 0x6e1590; continue;
      case 0x6e1590:
        R.m.w8(((R.edi + 0x1f) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6e1590: mov byte ptr [edi + 0x1f], al
        pc = 0x6e1593; continue;
      case 0x6e1593:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e1593: mov al, byte ptr [esp + 0x12]
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6e1597: movsx ecx, al
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6e159a: inc al
        R.m.w32(((R.esp + R.ecx * 4 + 0xf4) | 0) >>> 0, (R.edi >>> 0)); // 6e159c: mov dword ptr [esp + ecx*4 + 0xf4], edi
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6e15a3: mov byte ptr [esp + 0x12], al
        pc = 0x6e15a7; continue;
      case 0x6e15a7:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e15a7: mov al, byte ptr [edi + 0x19]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6e15aa: test al, al
        if (!R.cL) { pc = 0x6e15b6; continue; } // 6e15ac: jge 0x6e15b6
        pc = 0x6e15ae; continue;
      case 0x6e15ae:
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 6e15ae: cmp al, 0xff
        if (!R.zf) { pc = 0x6e167f; continue; } // 6e15b0: jne 0x6e167f
        pc = 0x6e15b6; continue;
      case 0x6e15b6:
        R.edx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6e15b6: movsx edx, bl
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + R.edx + 0x2c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e15b9: mov al, byte ptr [esp + edx + 0x2c]
        R.m.w8(((R.edi + 0x19) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6e15bd: mov byte ptr [edi + 0x19], al
        pc = 0x6e167f; continue; // 6e15c0: jmp 0x6e167f
      case 0x6e15c5:
        R.sub(R.m.u8(((R.edi + 0x19) | 0) >>> 0), 0xff, 8); // 6e15c5: cmp byte ptr [edi + 0x19], 0xff
        if (R.zf) { pc = 0x6e167f; continue; } // 6e15c9: je 0x6e167f
        pc = 0x6e15cf; continue;
      case 0x6e15cf:
        R.ecx = (R.m.u32(((R.esi + 0x12) | 0) >>> 0)) | 0; // 6e15cf: mov ecx, dword ptr [esi + 0x12]
        R.push(0xffffffff); // 6e15d2: push -1
        R.push((R.edi >>> 0)); // 6e15d4: push edi
        R.call(0x6cdd50, { n: 2, thisEcx: true, calleeClean: true }); // 6e15d5: call 0x6cdd50
        R.m.w8(((R.edi + 0x19) | 0) >>> 0, 0xfc); // 6e15da: mov byte ptr [edi + 0x19], 0xfc
        R.m.w8(((R.edi + 0x1e) | 0) >>> 0, 0x1); // 6e15de: mov byte ptr [edi + 0x1e], 1
        R.ecx = (R.m.u32(((R.esi + 0x12) | 0) >>> 0)) | 0; // 6e15e2: mov ecx, dword ptr [esi + 0x12]
        R.eax = (0x2e8ba2e9) | 0; // 6e15e5: mov eax, 0x2e8ba2e9
        R.ecx = (((R.m.u16(((R.ecx + 0x8ed0) | 0) >>> 0)) << 16 >> 16)) | 0; // 6e15ea: movsx ecx, word ptr [ecx + 0x8ed0]
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 6e15f1: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x1, 32)) | 0; // 6e15f3: sar edx, 1
        R.eax = ((R.edx >>> 0)) | 0; // 6e15f5: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 6e15f7: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6e15fa: add edx, eax
        R.m.w8(((R.edi + 0x20) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6e15fc: mov byte ptr [edi + 0x20], dl
        R.ecx = (R.m.u32(((R.esi + 0x12) | 0) >>> 0)) | 0; // 6e15ff: mov ecx, dword ptr [esi + 0x12]
        R.eax = (((R.m.u16(((R.ecx + 0x8ed4) | 0) >>> 0)) << 16 >> 16)) | 0; // 6e1602: movsx eax, word ptr [ecx + 0x8ed4]
        R.sub((R.eax >>> 0), 0x483, 32); // 6e1609: cmp eax, 0x483
        if (!R.cLE) { pc = 0x6e1652; continue; } // 6e160e: jg 0x6e1652
        pc = 0x6e1610; continue;
      case 0x6e1610:
        if (R.zf) { pc = 0x6e1641; continue; } // 6e1610: je 0x6e1641
        pc = 0x6e1612; continue;
      case 0x6e1612:
        R.sub((R.eax >>> 0), 0x1ef, 32); // 6e1612: cmp eax, 0x1ef
        if (R.zf) { pc = 0x6e1630; continue; } // 6e1617: je 0x6e1630
        pc = 0x6e1619; continue;
      case 0x6e1619:
        R.sub((R.eax >>> 0), 0x3de, 32); // 6e1619: cmp eax, 0x3de
        if (!R.zf) { pc = 0x6e166b; continue; } // 6e161e: jne 0x6e166b
        pc = 0x6e1620; continue;
      case 0x6e1620:
        R.eax = ((R.eax & 0xffffff00) | (((((R.edx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6e1620: mov al, dl
        R.sub(((R.eax >>> 0) & 0xff), 0x5a, 8); // 6e1622: cmp al, 0x5a
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6e1624: movsx eax, al
        if (R.cL) { pc = 0x6e1668; continue; } // 6e1627: jl 0x6e1668
        pc = 0x6e1629; continue;
      case 0x6e1629:
        R.eax = (0x5a) | 0; // 6e1629: mov eax, 0x5a
        pc = 0x6e1668; continue; // 6e162e: jmp 0x6e1668
      case 0x6e1630:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x20) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e1630: mov al, byte ptr [edi + 0x20]
        R.sub(((R.eax >>> 0) & 0xff), 0x2d, 8); // 6e1633: cmp al, 0x2d
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6e1635: movsx eax, al
        if (R.cL) { pc = 0x6e1668; continue; } // 6e1638: jl 0x6e1668
        pc = 0x6e163a; continue;
      case 0x6e163a:
        R.eax = (0x2d) | 0; // 6e163a: mov eax, 0x2d
        pc = 0x6e1668; continue; // 6e163f: jmp 0x6e1668
      case 0x6e1641:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x20) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e1641: mov al, byte ptr [edi + 0x20]
        R.sub(((R.eax >>> 0) & 0xff), 0x69, 8); // 6e1644: cmp al, 0x69
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6e1646: movsx eax, al
        if (R.cL) { pc = 0x6e1668; continue; } // 6e1649: jl 0x6e1668
        pc = 0x6e164b; continue;
      case 0x6e164b:
        R.eax = (0x69) | 0; // 6e164b: mov eax, 0x69
        pc = 0x6e1668; continue; // 6e1650: jmp 0x6e1668
      case 0x6e1652:
        R.sub((R.eax >>> 0), 0x528, 32); // 6e1652: cmp eax, 0x528
        if (!R.zf) { pc = 0x6e166b; continue; } // 6e1657: jne 0x6e166b
        pc = 0x6e1659; continue;
      case 0x6e1659:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x20) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e1659: mov al, byte ptr [edi + 0x20]
        R.sub(((R.eax >>> 0) & 0xff), 0x78, 8); // 6e165c: cmp al, 0x78
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6e165e: movsx eax, al
        if (R.cL) { pc = 0x6e1668; continue; } // 6e1661: jl 0x6e1668
        pc = 0x6e1663; continue;
      case 0x6e1663:
        R.eax = (0x78) | 0; // 6e1663: mov eax, 0x78
        pc = 0x6e1668; continue;
      case 0x6e1668:
        R.m.w8(((R.edi + 0x20) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6e1668: mov byte ptr [edi + 0x20], al
        pc = 0x6e166b; continue;
      case 0x6e166b:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x1b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e166b: mov al, byte ptr [esp + 0x1b]
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6e166f: movsx edx, al
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6e1672: inc al
        R.m.w32(((R.esp + R.edx * 4 + 0x144) | 0) >>> 0, (R.edi >>> 0)); // 6e1674: mov dword ptr [esp + edx*4 + 0x144], edi
        R.m.w8(((R.esp + 0x1b) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6e167b: mov byte ptr [esp + 0x1b], al
        pc = 0x6e167f; continue;
      case 0x6e167f:
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 6e167f: mov eax, dword ptr [esp + 0x1c]
        R.ebp = (R.add((R.ebp >>> 0), 0x4, 32)) | 0; // 6e1683: add ebp, 4
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 6e1686: dec eax
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 6e1687: mov dword ptr [esp + 0x1c], eax
        if (!R.zf) { pc = 0x6e1433; continue; } // 6e168b: jne 0x6e1433
        pc = 0x6e1691; continue;
      case 0x6e1691:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e1691: mov al, byte ptr [esi + 0x18]
        R.ecx = (R.m.u32(((R.esi + 0x12) | 0) >>> 0)) | 0; // 6e1694: mov ecx, dword ptr [esi + 0x12]
        R.push((R.eax >>> 0)); // 6e1697: push eax
        R.call(0x6ce0f0, { n: 1, thisEcx: true, calleeClean: true }); // 6e1698: call 0x6ce0f0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e169d: mov cl, byte ptr [esi + 0x18]
        R.push((R.ecx >>> 0)); // 6e16a0: push ecx
        R.ecx = (R.m.u32(((R.esi + 0x12) | 0) >>> 0)) | 0; // 6e16a1: mov ecx, dword ptr [esi + 0x12]
        R.call(0x6ce110, { n: 1, thisEcx: true, calleeClean: true }); // 6e16a4: call 0x6ce110
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e16a9: mov bl, byte ptr [esp + 0x12]
        R.sub(((R.ebx >>> 0) & 0xff), 0x2, 8); // 6e16ad: cmp bl, 2
        if (R.cLE) { pc = 0x6e16c9; continue; } // 6e16b0: jle 0x6e16c9
        pc = 0x6e16b2; continue;
      case 0x6e16b2:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e16b2: mov dl, byte ptr [esi + 0x18]
        R.eax = (R.m.u32(((R.esi + 0x12) | 0) >>> 0)) | 0; // 6e16b5: mov eax, dword ptr [esi + 0x12]
        R.push(0x0); // 6e16b8: push 0
        R.push(0xffffffff); // 6e16ba: push -1
        R.push(0xffffffff); // 6e16bc: push -1
        R.push((R.edx >>> 0)); // 6e16be: push edx
        R.push(0xffffffff); // 6e16bf: push -1
        R.push((R.eax >>> 0)); // 6e16c1: push eax
        R.push(0x1f59); // 6e16c2: push 0x1f59
        pc = 0x6e16ff; continue; // 6e16c7: jmp 0x6e16ff
      case 0x6e16c9:
        if (!R.zf) { pc = 0x6e16e2; continue; } // 6e16c9: jne 0x6e16e2
        pc = 0x6e16cb; continue;
      case 0x6e16cb:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e16cb: mov cl, byte ptr [esi + 0x18]
        R.eax = (R.m.u32(((R.esi + 0x12) | 0) >>> 0)) | 0; // 6e16ce: mov eax, dword ptr [esi + 0x12]
        R.push(0x0); // 6e16d1: push 0
        R.push(0xffffffff); // 6e16d3: push -1
        R.push(0xffffffff); // 6e16d5: push -1
        R.push((R.ecx >>> 0)); // 6e16d7: push ecx
        R.push(0xffffffff); // 6e16d8: push -1
        R.push((R.eax >>> 0)); // 6e16da: push eax
        R.push(0x1f5c); // 6e16db: push 0x1f5c
        pc = 0x6e16ff; continue; // 6e16e0: jmp 0x6e16ff
      case 0x6e16e2:
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 6e16e2: test bl, bl
        if (R.zf) { pc = 0x6e1933; continue; } // 6e16e4: je 0x6e1933
        pc = 0x6e16ea; continue;
      case 0x6e16ea:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e16ea: mov dl, byte ptr [esi + 0x18]
        R.eax = (R.m.u32(((R.esi + 0x12) | 0) >>> 0)) | 0; // 6e16ed: mov eax, dword ptr [esi + 0x12]
        R.push(0x0); // 6e16f0: push 0
        R.push(0xffffffff); // 6e16f2: push -1
        R.push(0xffffffff); // 6e16f4: push -1
        R.push((R.edx >>> 0)); // 6e16f6: push edx
        R.push(0xffffffff); // 6e16f7: push -1
        R.push((R.eax >>> 0)); // 6e16f9: push eax
        R.push(0x1f5a); // 6e16fa: push 0x1f5a
        pc = 0x6e16ff; continue;
      case 0x6e16ff:
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 6e16ff: mov ecx, dword ptr [eax + 0x8f7a]
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6e1705: call 0x6d6f70
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 6e170a: test bl, bl
        if (R.cLE) { pc = 0x6e18d0; continue; } // 6e170c: jle 0x6e18d0
        pc = 0x6e1712; continue;
      case 0x6e1712:
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6e1712: movsx eax, bl
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 6e1715: xor ebp, ebp
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 6e1717: mov dword ptr [esp + 0x1c], eax
        pc = 0x6e171b; continue;
      case 0x6e171b:
        R.ecx = (R.m.u32(((R.esi + 0x12) | 0) >>> 0)) | 0; // 6e171b: mov ecx, dword ptr [esi + 0x12]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x8ebb) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e171e: mov al, byte ptr [ecx + 0x8ebb]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6e1724: test al, al
        if (R.zf) { pc = 0x6e1741; continue; } // 6e1726: je 0x6e1741
        pc = 0x6e1728; continue;
      case 0x6e1728:
        R.edi = (R.m.u32(((R.esp + R.ebp + 0x144) | 0) >>> 0)) | 0; // 6e1728: mov edi, dword ptr [esp + ebp + 0x144]
        R.edx = (((R.m.u16(((R.edi + 0x31) | 0) >>> 0)) << 16 >> 16)) | 0; // 6e172f: movsx edx, word ptr [edi + 0x31]
        R.push((R.edx >>> 0)); // 6e1733: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6e1734: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6e1739: add esp, 4
        R.sub((R.eax >>> 0), 0xfffffff6, 32); // 6e173c: cmp eax, -0xa
        if (R.cL) { pc = 0x6e1767; continue; } // 6e173f: jl 0x6e1767
        pc = 0x6e1741; continue;
      case 0x6e1741:
        R.edx = (R.m.u32(((R.esi + 0x12) | 0) >>> 0)) | 0; // 6e1741: mov edx, dword ptr [esi + 0x12]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edx + 0x8ebb) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e1744: mov al, byte ptr [edx + 0x8ebb]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6e174a: test al, al
        if (R.zf) { pc = 0x6e178c; continue; } // 6e174c: je 0x6e178c
        pc = 0x6e174e; continue;
      case 0x6e174e:
        R.edi = (R.m.u32(((R.esp + R.ebp + 0xf4) | 0) >>> 0)) | 0; // 6e174e: mov edi, dword ptr [esp + ebp + 0xf4]
        R.eax = (((R.m.u16(((R.edi + 0x31) | 0) >>> 0)) << 16 >> 16)) | 0; // 6e1755: movsx eax, word ptr [edi + 0x31]
        R.push((R.eax >>> 0)); // 6e1759: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6e175a: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6e175f: add esp, 4
        R.sub((R.eax >>> 0), 0xfffffff6, 32); // 6e1762: cmp eax, -0xa
        if (!R.cL) { pc = 0x6e178c; continue; } // 6e1765: jge 0x6e178c
        pc = 0x6e1767; continue;
      case 0x6e1767:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e1767: mov cl, byte ptr [edi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x12) | 0) >>> 0)) | 0; // 6e176a: mov eax, dword ptr [esi + 0x12]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6e176d: test cl, cl
        R.push(0x0); // 6e176f: push 0
        R.push(0xffffffff); // 6e1771: push -1
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6e1773: sete cl
        R.push(0xffffffff); // 6e1776: push -1
        R.push((R.ecx >>> 0)); // 6e1778: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 6e1779: mov ecx, dword ptr [eax + 0x8f7a]
        R.push(0xffffffff); // 6e177f: push -1
        R.push((R.eax >>> 0)); // 6e1781: push eax
        R.push(0x211d); // 6e1782: push 0x211d
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6e1787: call 0x6d6f70
        pc = 0x6e178c; continue;
      case 0x6e178c:
        R.edx = (R.m.u32(((R.esi + 0x12) | 0) >>> 0)) | 0; // 6e178c: mov edx, dword ptr [esi + 0x12]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edx + 0x8ebb) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e178f: mov al, byte ptr [edx + 0x8ebb]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6e1795: test al, al
        if (R.zf) { pc = 0x6e17d8; continue; } // 6e1797: je 0x6e17d8
        pc = 0x6e1799; continue;
      case 0x6e1799:
        R.edi = (R.m.u32(((R.esp + R.ebp + 0x144) | 0) >>> 0)) | 0; // 6e1799: mov edi, dword ptr [esp + ebp + 0x144]
        R.eax = (0x88888889) | 0; // 6e17a0: mov eax, 0x88888889
        R.ecx = (((R.m.u16(((R.edi + 0x35) | 0) >>> 0)) << 16 >> 16)) | 0; // 6e17a5: movsx ecx, word ptr [edi + 0x35]
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 6e17a9: imul ecx
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 6e17ab: add edx, ecx
        R.ecx = (((R.m.u16(((R.edi + 0x33) | 0) >>> 0)) << 16 >> 16)) | 0; // 6e17ad: movsx ecx, word ptr [edi + 0x33]
        R.edx = (R.sar((R.edx >>> 0), 0x4, 32)) | 0; // 6e17b1: sar edx, 4
        R.eax = ((R.edx >>> 0)) | 0; // 6e17b4: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 6e17b6: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6e17b9: add edx, eax
        R.edx = (((R.edx + R.ecx + -0xe9) | 0)) | 0; // 6e17bb: lea edx, [edx + ecx - 0xe9]
        R.push((R.edx >>> 0)); // 6e17c2: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6e17c3: call 0x90cfc0
        R.push(0x1e); // 6e17c8: push 0x1e
        R.ebx = ((R.eax >>> 0)) | 0; // 6e17ca: mov ebx, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6e17cc: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6e17d1: add esp, 8
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 6e17d4: cmp ebx, eax
        if (!R.cLE) { pc = 0x6e1806; continue; } // 6e17d6: jg 0x6e1806
        pc = 0x6e17d8; continue;
      case 0x6e17d8:
        R.edx = (R.m.u32(((R.esi + 0x12) | 0) >>> 0)) | 0; // 6e17d8: mov edx, dword ptr [esi + 0x12]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edx + 0x8ebb) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e17db: mov al, byte ptr [edx + 0x8ebb]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6e17e1: test al, al
        if (R.zf) { pc = 0x6e1826; continue; } // 6e17e3: je 0x6e1826
        pc = 0x6e17e5; continue;
      case 0x6e17e5:
        R.edi = (R.m.u32(((R.esp + R.ebp + 0xf4) | 0) >>> 0)) | 0; // 6e17e5: mov edi, dword ptr [esp + ebp + 0xf4]
        R.eax = (((R.m.u16(((R.edi + 0x33) | 0) >>> 0)) << 16 >> 16)) | 0; // 6e17ec: movsx eax, word ptr [edi + 0x33]
        R.push((R.eax >>> 0)); // 6e17f0: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6e17f1: call 0x90cfc0
        R.push(0x1e); // 6e17f6: push 0x1e
        R.ebx = ((R.eax >>> 0)) | 0; // 6e17f8: mov ebx, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6e17fa: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6e17ff: add esp, 8
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 6e1802: cmp ebx, eax
        if (R.cLE) { pc = 0x6e1826; continue; } // 6e1804: jle 0x6e1826
        pc = 0x6e1806; continue;
      case 0x6e1806:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e1806: mov cl, byte ptr [edi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x12) | 0) >>> 0)) | 0; // 6e1809: mov eax, dword ptr [esi + 0x12]
        R.push(0x0); // 6e180c: push 0
        R.push(0xffffffff); // 6e180e: push -1
        R.push(0xffffffff); // 6e1810: push -1
        R.push((R.ecx >>> 0)); // 6e1812: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 6e1813: mov ecx, dword ptr [eax + 0x8f7a]
        R.push(0xffffffff); // 6e1819: push -1
        R.push((R.eax >>> 0)); // 6e181b: push eax
        R.push(0x211e); // 6e181c: push 0x211e
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6e1821: call 0x6d6f70
        pc = 0x6e1826; continue;
      case 0x6e1826:
        R.ecx = (R.m.u32(((R.esp + R.ebp + 0x144) | 0) >>> 0)) | 0; // 6e1826: mov ecx, dword ptr [esp + ebp + 0x144]
        R.sub(R.m.u8(((R.ecx + 0x22) | 0) >>> 0), 0xff, 8); // 6e182d: cmp byte ptr [ecx + 0x22], 0xff
        if (R.cLE) { pc = 0x6e1876; continue; } // 6e1831: jle 0x6e1876
        pc = 0x6e1833; continue;
      case 0x6e1833:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e1833: mov dl, byte ptr [ecx + 0x2e]
        R.edi = (R.m.u32(((R.esp + R.ebp + 0xf4) | 0) >>> 0)) | 0; // 6e1836: mov edi, dword ptr [esp + ebp + 0xf4]
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6e183d: mov byte ptr [esp + 0x14], dl
        R.edx = (R.m.u32(((R.esi + 0x12) | 0) >>> 0)) | 0; // 6e1841: mov edx, dword ptr [esi + 0x12]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e1844: mov al, byte ptr [edi + 0x2e]
        R.push(0x0); // 6e1847: push 0
        R.ebx = (R.m.u32(((R.edx + 0x8f7a) | 0) >>> 0)) | 0; // 6e1849: mov ebx, dword ptr [edx + 0x8f7a]
        R.m.w8(((R.esp + 0x28) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6e184f: mov byte ptr [esp + 0x28], al
        R.call(0x714d30, { n: 0, thisEcx: true, calleeClean: false }); // 6e1853: call 0x714d30
        R.push((R.eax >>> 0)); // 6e1858: push eax
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 6e1859: mov eax, dword ptr [esp + 0x1c]
        R.push((R.eax >>> 0)); // 6e185d: push eax
        R.ecx = ((R.edi >>> 0)) | 0; // 6e185e: mov ecx, edi
        R.call(0x714d30, { n: 0, thisEcx: true, calleeClean: false }); // 6e1860: call 0x714d30
        R.ecx = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 6e1865: mov ecx, dword ptr [esp + 0x30]
        R.edx = (R.m.u32(((R.esi + 0x12) | 0) >>> 0)) | 0; // 6e1869: mov edx, dword ptr [esi + 0x12]
        R.push((R.eax >>> 0)); // 6e186c: push eax
        R.push((R.ecx >>> 0)); // 6e186d: push ecx
        R.push((R.edx >>> 0)); // 6e186e: push edx
        R.push(0x20d7); // 6e186f: push 0x20d7
        pc = 0x6e18b7; continue; // 6e1874: jmp 0x6e18b7
      case 0x6e1876:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e1876: mov al, byte ptr [ecx + 0x2e]
        R.edi = (R.m.u32(((R.esp + R.ebp + 0xf4) | 0) >>> 0)) | 0; // 6e1879: mov edi, dword ptr [esp + ebp + 0xf4]
        R.m.w8(((R.esp + 0x28) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6e1880: mov byte ptr [esp + 0x28], al
        R.eax = (R.m.u32(((R.esi + 0x12) | 0) >>> 0)) | 0; // 6e1884: mov eax, dword ptr [esi + 0x12]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e1887: mov dl, byte ptr [edi + 0x2e]
        R.push(0x0); // 6e188a: push 0
        R.ebx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 6e188c: mov ebx, dword ptr [eax + 0x8f7a]
        R.m.w8(((R.esp + 0x24) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6e1892: mov byte ptr [esp + 0x24], dl
        R.call(0x714d30, { n: 0, thisEcx: true, calleeClean: false }); // 6e1896: call 0x714d30
        R.ecx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 6e189b: mov ecx, dword ptr [esp + 0x2c]
        R.push((R.eax >>> 0)); // 6e189f: push eax
        R.push((R.ecx >>> 0)); // 6e18a0: push ecx
        R.ecx = ((R.edi >>> 0)) | 0; // 6e18a1: mov ecx, edi
        R.call(0x714d30, { n: 0, thisEcx: true, calleeClean: false }); // 6e18a3: call 0x714d30
        R.edx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 6e18a8: mov edx, dword ptr [esp + 0x2c]
        R.push((R.eax >>> 0)); // 6e18ac: push eax
        R.eax = (R.m.u32(((R.esi + 0x12) | 0) >>> 0)) | 0; // 6e18ad: mov eax, dword ptr [esi + 0x12]
        R.push((R.edx >>> 0)); // 6e18b0: push edx
        R.push((R.eax >>> 0)); // 6e18b1: push eax
        R.push(0x1f5b); // 6e18b2: push 0x1f5b
        pc = 0x6e18b7; continue;
      case 0x6e18b7:
        R.ecx = ((R.ebx >>> 0)) | 0; // 6e18b7: mov ecx, ebx
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 6e18b9: call 0x6d6f70
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 6e18be: mov eax, dword ptr [esp + 0x1c]
        R.ebp = (R.add((R.ebp >>> 0), 0x4, 32)) | 0; // 6e18c2: add ebp, 4
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 6e18c5: dec eax
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 6e18c6: mov dword ptr [esp + 0x1c], eax
        if (!R.zf) { pc = 0x6e171b; continue; } // 6e18ca: jne 0x6e171b
        pc = 0x6e18d0; continue;
      case 0x6e18d0:
        R.edi = (R.m.u32(((R.esi + 0x23) | 0) >>> 0)) | 0; // 6e18d0: mov edi, dword ptr [esi + 0x23]
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 6e18d3: xor ebp, ebp
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, 0xff); // 6e18d5: mov byte ptr [esp + 0x14], 0xff
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6e18da: xor bl, bl
        pc = 0x6e18dc; continue;
      case 0x6e18dc:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e18dc: mov al, byte ptr [edi + 0x19]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6e18df: test al, al
        if (R.cL) { pc = 0x6e1906; continue; } // 6e18e1: jl 0x6e1906
        pc = 0x6e18e3; continue;
      case 0x6e18e3:
        R.ecx = (R.m.u32(((R.esi + 0x2f) | 0) >>> 0)) | 0; // 6e18e3: mov ecx, dword ptr [esi + 0x2f]
        R.push((R.ecx >>> 0)); // 6e18e6: push ecx
        R.push((R.edi >>> 0)); // 6e18e7: push edi
        R.push(0x0); // 6e18e8: push 0
        R.call(0x6e1cf0, { n: 3, thisEcx: false, calleeClean: false }); // 6e18ea: call 0x6e1cf0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x20) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e18ef: mov cl, byte ptr [esp + 0x20]
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 6e18f3: add esp, 0xc
        R.sub(((R.ecx >>> 0) & 0xff), 0xff, 8); // 6e18f6: cmp cl, 0xff
        if (R.zf) { pc = 0x6e1900; continue; } // 6e18f9: je 0x6e1900
        pc = 0x6e18fb; continue;
      case 0x6e18fb:
        R.sub(((R.eax >>> 0) & 0xffff), ((R.ebp >>> 0) & 0xffff), 16); // 6e18fb: cmp ax, bp
        if (R.cLE) { pc = 0x6e1906; continue; } // 6e18fe: jle 0x6e1906
        pc = 0x6e1900; continue;
      case 0x6e1900:
        R.ebp = ((R.eax >>> 0)) | 0; // 6e1900: mov ebp, eax
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6e1902: mov byte ptr [esp + 0x14], bl
        pc = 0x6e1906; continue;
      case 0x6e1906:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6e1906: inc bl
        R.edi = (R.add((R.edi >>> 0), 0x1be, 32)) | 0; // 6e1908: add edi, 0x1be
        R.sub(((R.ebx >>> 0) & 0xff), 0x14, 8); // 6e190e: cmp bl, 0x14
        if (R.cL) { pc = 0x6e18dc; continue; } // 6e1911: jl 0x6e18dc
        pc = 0x6e1913; continue;
      case 0x6e1913:
        R.edx = (((R.m.u8(((R.esi + 0x19) | 0) >>> 0)) << 24 >> 24)) | 0; // 6e1913: movsx edx, byte ptr [esi + 0x19]
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 6e1917: mov eax, dword ptr [esp + 0x14]
        R.ecx = (R.m.u32(((R.esi + 0x2f) | 0) >>> 0)) | 0; // 6e191b: mov ecx, dword ptr [esi + 0x2f]
        R.push((R.edx >>> 0)); // 6e191e: push edx
        R.push((R.eax >>> 0)); // 6e191f: push eax
        R.push((R.ecx >>> 0)); // 6e1920: push ecx
        R.ecx = (R.m.u32(((0xde1d08) | 0) >>> 0)) | 0; // 6e1921: mov ecx, dword ptr [0xde1d08]
        R.call(0x897760, { n: 3, thisEcx: true, calleeClean: true }); // 6e1927: call 0x897760
        R.ecx = ((R.esi >>> 0)) | 0; // 6e192c: mov ecx, esi
        R.call(0x6e1aa0, { n: 305, thisEcx: true, calleeClean: false }); // 6e192e: call 0x6e1aa0
        pc = 0x6e1933; continue;
      case 0x6e1933:
        R.edi = (R.pop()) | 0; // 6e1933: pop edi
        R.esi = (R.pop()) | 0; // 6e1934: pop esi
        R.ebp = (R.pop()) | 0; // 6e1935: pop ebp
        R.ebx = (R.pop()) | 0; // 6e1936: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x4c4, 32)) | 0; // 6e1937: add esp, 0x4c4
        return R.ret(1); // 6e193d: ret 4
      default: throw new Error(`f_6e1090: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
