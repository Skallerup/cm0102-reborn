// 0x8e1150 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4cf5a0=1tc, 77bbe0=2tc, 785790=2tc, 7861e0=2c, 8d1130=4tc, 8e7a70=4tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_8e1150(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x8e1150;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x8e1150:
        R.eax = (0) | 0; // 8e1150: mov eax, dword ptr fs:[0]
        R.push(0xffffffff); // 8e1156: push -1
        R.push(0x9646eb); // 8e1158: push 0x9646eb
        R.push((R.eax >>> 0)); // 8e115d: push eax
        /* fs */ // 8e115e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x158, 32)) | 0; // 8e1165: sub esp, 0x158
        R.push((R.ebx >>> 0)); // 8e116b: push ebx
        R.push((R.esi >>> 0)); // 8e116c: push esi
        R.esi = (R.m.u32(((R.esp + 0x170) | 0) >>> 0)) | 0; // 8e116d: mov esi, dword ptr [esp + 0x170]
        R.push((R.edi >>> 0)); // 8e1174: push edi
        R.push(0x1e); // 8e1175: push 0x1e
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 8e1177: mov eax, dword ptr [esi + 0xc]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8e117a: lea edx, [eax + eax*4]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 8e117d: lea eax, [eax + edx*2]
        R.edx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8e1180: mov edx, dword ptr [0xae23bc]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 8e1186: lea eax, [eax + eax*4]
        R.edi = (((R.edx + R.eax * 2) | 0)) | 0; // 8e1189: lea edi, [edx + eax*2]
        R.eax = (((R.esp + 0xf0) | 0)) | 0; // 8e118c: lea eax, [esp + 0xf0]
        R.push((R.eax >>> 0)); // 8e1193: push eax
        R.push(0xf); // 8e1194: push 0xf
        R.push((R.esi >>> 0)); // 8e1196: push esi
        R.call(0x8d1130, { n: 4, thisEcx: true, calleeClean: true }); // 8e1197: call 0x8d1130
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 8e119c: mov bl, al
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 8e119e: test bl, bl
        if (R.zf) { pc = 0x8e1352; continue; } // 8e11a0: je 0x8e1352
        pc = 0x8e11a6; continue;
      case 0x8e11a6:
        R.push(0x0); // 8e11a6: push 0
        R.push(0xfb4); // 8e11a8: push 0xfb4
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 8e11ad: lea ecx, [esp + 0x14]
        R.call(0x77bbe0, { n: 2, thisEcx: true, calleeClean: true }); // 8e11b1: call 0x77bbe0
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 8e11b6: mov ecx, dword ptr [edi]
        R.m.w32(((R.esp + 0x16c) | 0) >>> 0, 0x0); // 8e11b8: mov dword ptr [esp + 0x16c], 0
        R.push((R.ecx >>> 0)); // 8e11c3: push ecx
        R.push(0x0); // 8e11c4: push 0
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 8e11c6: lea ecx, [esp + 0x14]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8e11ca: call 0x785790
        R.edx = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 8e11cf: mov edx, dword ptr [edi + 4]
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 8e11d2: lea ecx, [esp + 0xc]
        R.eax = (R.m.u32(((R.edx + 0x33) | 0) >>> 0)) | 0; // 8e11d6: mov eax, dword ptr [edx + 0x33]
        R.push((R.eax >>> 0)); // 8e11d9: push eax
        R.push(0x1); // 8e11da: push 1
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8e11dc: call 0x785790
        R.ecx = (R.m.u32(((R.edi + 0x8) | 0) >>> 0)) | 0; // 8e11e1: mov ecx, dword ptr [edi + 8]
        R.edx = (R.m.u32(((R.ecx + 0x33) | 0) >>> 0)) | 0; // 8e11e4: mov edx, dword ptr [ecx + 0x33]
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 8e11e7: lea ecx, [esp + 0xc]
        R.push((R.edx >>> 0)); // 8e11eb: push edx
        R.push(0x2); // 8e11ec: push 2
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8e11ee: call 0x785790
        R.eax = (R.m.u32(((R.edi + 0xc) | 0) >>> 0)) | 0; // 8e11f3: mov eax, dword ptr [edi + 0xc]
        R.ecx = (R.m.u32(((R.eax + 0x33) | 0) >>> 0)) | 0; // 8e11f6: mov ecx, dword ptr [eax + 0x33]
        R.push((R.ecx >>> 0)); // 8e11f9: push ecx
        R.push(0x3); // 8e11fa: push 3
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 8e11fc: lea ecx, [esp + 0x14]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8e1200: call 0x785790
        R.edx = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 8e1205: mov edx, dword ptr [esi + 8]
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 8e1208: lea ecx, [esp + 0xc]
        R.push((R.edx >>> 0)); // 8e120c: push edx
        R.push(0x4); // 8e120d: push 4
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8e120f: call 0x785790
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8e1214: mov ecx, dword ptr [0xae1050]
        R.push((R.edi >>> 0)); // 8e121a: push edi
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 8e121b: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8e1220: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 8e1222: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x8e128f; continue; } // 8e1227: je 0x8e128f
        pc = 0x8e1229; continue;
      case 0x8e1229:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8e1229: mov cl, byte ptr [eax + 0x35]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) & 0x3f, 8)) & 0xff) << 0)) | 0; // 8e122c: and cl, 0x3f
        R.sub(((R.ecx >>> 0) & 0xff), 0x5, 8); // 8e122f: cmp cl, 5
        if (R.zf) { pc = 0x8e128f; continue; } // 8e1232: je 0x8e128f
        pc = 0x8e1234; continue;
      case 0x8e1234:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 8e1234: mov eax, dword ptr [eax + 4]
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8e1237: mov ecx, dword ptr [0xae23b4]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8e123d: add ecx, eax
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 8e123f: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 8e1242: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8e1245: add edx, eax
        R.eax = (((R.ecx + R.edx * 4) | 0)) | 0; // 8e1247: lea eax, [ecx + edx*4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8e124a: test eax, eax
        if (R.zf) { pc = 0x8e128f; continue; } // 8e124c: je 0x8e128f
        pc = 0x8e124e; continue;
      case 0x8e124e:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8e124e: mov ecx, dword ptr [0xae1050]
        R.push((R.edi >>> 0)); // 8e1254: push edi
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 8e1255: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8e125a: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 8e125c: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x8e1289; continue; } // 8e1261: je 0x8e1289
        pc = 0x8e1263; continue;
      case 0x8e1263:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8e1263: mov dl, byte ptr [eax + 0x35]
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) & 0x3f, 8)) & 0xff) << 0)) | 0; // 8e1266: and dl, 0x3f
        R.sub(((R.edx >>> 0) & 0xff), 0x5, 8); // 8e1269: cmp dl, 5
        if (R.zf) { pc = 0x8e1289; continue; } // 8e126c: je 0x8e1289
        pc = 0x8e126e; continue;
      case 0x8e126e:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 8e126e: mov eax, dword ptr [eax + 4]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8e1271: mov edx, dword ptr [0xae23b4]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 8e1277: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 8e127a: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8e127d: add ecx, eax
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8e127f: add edx, eax
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 8e1281: lea eax, [edx + ecx*4]
        R.eax = (R.m.u32(((R.edx + R.ecx * 4) | 0) >>> 0)) | 0; // 8e1284: mov eax, dword ptr [edx + ecx*4]
        pc = 0x8e1292; continue; // 8e1287: jmp 0x8e1292
      case 0x8e1289:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8e1289: xor eax, eax
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 8e128b: mov eax, dword ptr [eax]
        pc = 0x8e1292; continue; // 8e128d: jmp 0x8e1292
      case 0x8e128f:
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 8e128f: or eax, 0xffffffff
        pc = 0x8e1292; continue;
      case 0x8e1292:
        R.push((R.eax >>> 0)); // 8e1292: push eax
        R.push(0x5); // 8e1293: push 5
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 8e1295: lea ecx, [esp + 0x14]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8e1299: call 0x785790
        R.eax = (R.m.u32(((R.esi + 0x1b) | 0) >>> 0)) | 0; // 8e129e: mov eax, dword ptr [esi + 0x1b]
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 8e12a1: lea ecx, [esp + 0xc]
        R.push((R.eax >>> 0)); // 8e12a5: push eax
        R.push(0x6); // 8e12a6: push 6
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8e12a8: call 0x785790
        R.ecx = (((R.m.u8(((R.esi + 0x2f) | 0) >>> 0)) << 24 >> 24)) | 0; // 8e12ad: movsx ecx, byte ptr [esi + 0x2f]
        R.push((R.ecx >>> 0)); // 8e12b1: push ecx
        R.push(0x7); // 8e12b2: push 7
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 8e12b4: lea ecx, [esp + 0x14]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8e12b8: call 0x785790
        R.push(0x1); // 8e12bd: push 1
        R.push(0x0); // 8e12bf: push 0
        R.push(0x0); // 8e12c1: push 0
        R.push(0x0); // 8e12c3: push 0
        R.ecx = ((R.esi >>> 0)) | 0; // 8e12c5: mov ecx, esi
        R.call(0x8e7a70, { n: 4, thisEcx: true, calleeClean: true }); // 8e12c7: call 0x8e7a70
        R.push((R.eax >>> 0)); // 8e12cc: push eax
        R.push(0x8); // 8e12cd: push 8
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 8e12cf: lea ecx, [esp + 0x14]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8e12d3: call 0x785790
        R.edx = (R.m.u32(((R.esp + 0x178) | 0) >>> 0)) | 0; // 8e12d8: mov edx, dword ptr [esp + 0x178]
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 8e12df: lea ecx, [esp + 0xc]
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 8e12e3: mov eax, dword ptr [edx]
        R.push((R.eax >>> 0)); // 8e12e5: push eax
        R.push(0x9); // 8e12e6: push 9
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8e12e8: call 0x785790
        R.ecx = (((R.m.u8(((R.esi + 0x2c) | 0) >>> 0)) << 24 >> 24)) | 0; // 8e12ed: movsx ecx, byte ptr [esi + 0x2c]
        R.push((R.ecx >>> 0)); // 8e12f1: push ecx
        R.push(0xa); // 8e12f2: push 0xa
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 8e12f4: lea ecx, [esp + 0x14]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8e12f8: call 0x785790
        R.edx = (R.m.u32(((R.esi + 0x20) | 0) >>> 0)) | 0; // 8e12fd: mov edx, dword ptr [esi + 0x20]
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 8e1300: lea ecx, [esp + 0xc]
        R.push((R.edx >>> 0)); // 8e1304: push edx
        R.push(0xb); // 8e1305: push 0xb
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8e1307: call 0x785790
        R.eax = (R.m.u32(((R.esi + 0x24) | 0) >>> 0)) | 0; // 8e130c: mov eax, dword ptr [esi + 0x24]
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 8e130f: lea ecx, [esp + 0xc]
        R.push((R.eax >>> 0)); // 8e1313: push eax
        R.push(0xc); // 8e1314: push 0xc
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8e1316: call 0x785790
        R.ecx = (((R.m.u8(((R.esi + 0x1f) | 0) >>> 0)) << 24 >> 24)) | 0; // 8e131b: movsx ecx, byte ptr [esi + 0x1f]
        R.push((R.ecx >>> 0)); // 8e131f: push ecx
        R.push(0xd); // 8e1320: push 0xd
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 8e1322: lea ecx, [esp + 0x14]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8e1326: call 0x785790
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 8e132b: test bl, bl
        if (R.cLE) { pc = 0x8e1352; continue; } // 8e132d: jle 0x8e1352
        pc = 0x8e132f; continue;
      case 0x8e132f:
        R.esi = (((R.esp + 0xec) | 0)) | 0; // 8e132f: lea esi, [esp + 0xec]
        R.edi = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 8e1336: movsx edi, bl
        pc = 0x8e1339; continue;
      case 0x8e1339:
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8e1339: mov edx, dword ptr [esi]
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 8e133b: mov ecx, dword ptr [0xb7431c]
        R.eax = (((R.esp + 0xc) | 0)) | 0; // 8e1341: lea eax, [esp + 0xc]
        R.push((R.edx >>> 0)); // 8e1345: push edx
        R.push((R.eax >>> 0)); // 8e1346: push eax
        R.call(0x7861e0, { n: 2, thisEcx: false, calleeClean: true }); // 8e1347: call 0x7861e0
        R.esi = (R.add((R.esi >>> 0), 0x4, 32)) | 0; // 8e134c: add esi, 4
        R.edi = (R.incdec((R.edi >>> 0), -1, 32)) | 0; // 8e134f: dec edi
        if (!R.zf) { pc = 0x8e1339; continue; } // 8e1350: jne 0x8e1339
        pc = 0x8e1352; continue;
      case 0x8e1352:
        R.ecx = (R.m.u32(((R.esp + 0x164) | 0) >>> 0)) | 0; // 8e1352: mov ecx, dword ptr [esp + 0x164]
        R.edi = (R.pop()) | 0; // 8e1359: pop edi
        R.esi = (R.pop()) | 0; // 8e135a: pop esi
        R.ebx = (R.pop()) | 0; // 8e135b: pop ebx
        /* fs */ // 8e135c: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x164, 32)) | 0; // 8e1363: add esp, 0x164
        return R.ret(2); // 8e1369: ret 8
      default: throw new Error(`f_8e1150: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
