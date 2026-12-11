// 0x7a11c0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 549ef0=2tc, 5e8290=9, 6827d0=1tc, 6835c0=0t, 6847c0=2tc, 7a0140=0t, 7a05d0=1tc, 7a09e0=0t, 90d130=0, 944c9f=0, 944cff=5t, 9452ca=1t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7a11c0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7a11c0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x7a11c0:
        R.push(0xffffffff); // 7a11c0: push -1
        R.push(0x95f066); // 7a11c2: push 0x95f066
        R.eax = (0) | 0; // 7a11c7: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 7a11cd: push eax
        /* fs */ // 7a11ce: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x218, 32)) | 0; // 7a11d5: sub esp, 0x218
        R.push((R.ebx >>> 0)); // 7a11db: push ebx
        R.push((R.ebp >>> 0)); // 7a11dc: push ebp
        R.push((R.esi >>> 0)); // 7a11dd: push esi
        R.push((R.edi >>> 0)); // 7a11de: push edi
        R.edi = (R.m.u32(((R.esp + 0x238) | 0) >>> 0)) | 0; // 7a11df: mov edi, dword ptr [esp + 0x238]
        R.esi = ((R.ecx >>> 0)) | 0; // 7a11e6: mov esi, ecx
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 7a11e8: mov eax, dword ptr [edi]
        R.ecx = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 7a11ea: mov ecx, dword ptr [edi + 4]
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 7a11ed: mov dword ptr [esp + 0x20], eax
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.ecx >>> 0)); // 7a11f1: mov dword ptr [esp + 0x24], ecx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esi + 0xb8) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7a11f5: mov dx, word ptr [esi + 0xb8]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0xb6) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7a11fc: mov ax, word ptr [esi + 0xb6]
        R.edx = ((R.edx & 0xffff0000) | (((R.add(((R.edx >>> 0) & 0xffff), R.m.u16(((R.esi + 0x40) | 0) >>> 0), 16)) & 0xffff) << 0)) | 0; // 7a1203: add dx, word ptr [esi + 0x40]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 7a1207: xor ebx, ebx
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 7a1209: lea ecx, [esp + 0x18]
        R.m.w32(((R.esp + 0x230) | 0) >>> 0, (R.ebx >>> 0)); // 7a120d: mov dword ptr [esp + 0x230], ebx
        R.push((R.edx >>> 0)); // 7a1214: push edx
        R.push((R.eax >>> 0)); // 7a1215: push eax
        R.call(0x549ef0, { n: 2, thisEcx: true, calleeClean: true }); // 7a1216: call 0x549ef0
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 7a121b: mov edx, dword ptr [edi]
        R.ecx = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 7a121d: mov ecx, dword ptr [edi + 4]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x1a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7a1220: mov ax, word ptr [esp + 0x1a]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edx >>> 0)); // 7a1225: mov dword ptr [esp + 0x10], edx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 7a1229: mov dword ptr [esp + 0x14], ecx
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x12) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7a122d: mov cx, word ptr [esp + 0x12]
        R.sub(((R.ecx >>> 0) & 0xffff), ((R.eax >>> 0) & 0xffff), 16); // 7a1232: cmp cx, ax
        R.m.w8(((R.esp + 0x230) | 0) >>> 0, 0x1); // 7a1235: mov byte ptr [esp + 0x230], 1
        if (R.cf) { pc = 0x7a137c; continue; } // 7a123d: jb 0x7a137c
        pc = 0x7a1243; continue;
      case 0x7a1243:
        R.ebp = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 7a1243: mov ebp, dword ptr [esp + 0x18]
        if (!R.cBE) { pc = 0x7a1259; continue; } // 7a1247: ja 0x7a1259
        pc = 0x7a1249; continue;
      case 0x7a1249:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 7a1249: xor ecx, ecx
        R.sub(((R.edx >>> 0) & 0xffff), ((R.ebp >>> 0) & 0xffff), 16); // 7a124b: cmp dx, bp
        R.ecx = ((R.ecx & 0xffffff00) | (((R.cL ? 1 : 0) & 0xff) << 0)) | 0; // 7a124e: setl cl
        R.sub((R.ecx >>> 0), (R.ebx >>> 0), 32); // 7a1251: cmp ecx, ebx
        if (!R.zf) { pc = 0x7a137c; continue; } // 7a1253: jne 0x7a137c
        pc = 0x7a1259; continue;
      case 0x7a1259:
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 7a1259: mov ecx, dword ptr [edi]
        R.edx = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 7a125b: mov edx, dword ptr [edi + 4]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 7a125e: mov dword ptr [esp + 0x10], ecx
        R.sub(R.m.u16(((R.esp + 0x12) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16); // 7a1262: cmp word ptr [esp + 0x12], ax
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edx >>> 0)); // 7a1267: mov dword ptr [esp + 0x14], edx
        if (!R.zf) { pc = 0x7a13b2; continue; } // 7a126b: jne 0x7a13b2
        pc = 0x7a1271; continue;
      case 0x7a1271:
        R.sub(((R.ecx >>> 0) & 0xffff), ((R.ebp >>> 0) & 0xffff), 16); // 7a1271: cmp cx, bp
        if (!R.zf) { pc = 0x7a13b2; continue; } // 7a1274: jne 0x7a13b2
        pc = 0x7a127a; continue;
      case 0x7a127a:
        R.sub(R.m.u32(((R.esi + 0x45) | 0) >>> 0), (R.ebx >>> 0), 32); // 7a127a: cmp dword ptr [esi + 0x45], ebx
        if (!R.zf) { pc = 0x7a13b2; continue; } // 7a127d: jne 0x7a13b2
        pc = 0x7a1283; continue;
      case 0x7a1283:
        R.sub(R.m.u32(((R.esp + 0x23c) | 0) >>> 0), (R.ebx >>> 0), 32); // 7a1283: cmp dword ptr [esp + 0x23c], ebx
        if (!R.zf) { pc = 0x7a13b2; continue; } // 7a128a: jne 0x7a13b2
        pc = 0x7a1290; continue;
      case 0x7a1290:
        R.ecx = ((R.esi >>> 0)) | 0; // 7a1290: mov ecx, esi
        R.call(0x7a09e0, { n: 0, thisEcx: true, calleeClean: false }); // 7a1292: call 0x7a09e0
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 7a1297: mov eax, dword ptr [esi]
        R.ecx = ((R.esi >>> 0)) | 0; // 7a1299: mov ecx, esi
        R.callInd(R.m.u32(((R.eax + 0x5c) | 0) >>> 0)); // 7a129b: call dword ptr [eax + 0x5c]
        R.ecx = ((R.esi >>> 0)) | 0; // 7a129e: mov ecx, esi
        R.call(0x7a0140, { n: 0, thisEcx: true, calleeClean: false }); // 7a12a0: call 0x7a0140
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a12a5: test eax, eax
        if (!R.zf) { pc = 0x7a12d9; continue; } // 7a12a7: jne 0x7a12d9
        pc = 0x7a12a9; continue;
      case 0x7a12a9:
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 7a12a9: lea ecx, [esp + 0x28]
        R.edx = (((R.esp + 0x128) | 0)) | 0; // 7a12ad: lea edx, [esp + 0x128]
        R.push((R.ecx >>> 0)); // 7a12b4: push ecx
        R.push((R.edx >>> 0)); // 7a12b5: push edx
        R.push((R.ebx >>> 0)); // 7a12b6: push ebx
        R.push((R.ebx >>> 0)); // 7a12b7: push ebx
        R.push(0xa6a360); // 7a12b8: push 0xa6a360
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 7a12bd: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7a12c2: add esp, 0x14
        R.eax = (((R.esp + 0x28) | 0)) | 0; // 7a12c5: lea eax, [esp + 0x28]
        R.ecx = (((R.esp + 0x128) | 0)) | 0; // 7a12c9: lea ecx, [esp + 0x128]
        R.push(0x41b); // 7a12d0: push 0x41b
        R.push((R.eax >>> 0)); // 7a12d5: push eax
        R.push((R.ecx >>> 0)); // 7a12d6: push ecx
        pc = 0x7a134e; continue; // 7a12d7: jmp 0x7a134e
      case 0x7a12d9:
        R.ecx = ((R.esi >>> 0)) | 0; // 7a12d9: mov ecx, esi
        R.call(0x6835c0, { n: 0, thisEcx: true, calleeClean: false }); // 7a12db: call 0x6835c0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a12e0: test eax, eax
        if (!R.zf) { pc = 0x7a1314; continue; } // 7a12e2: jne 0x7a1314
        pc = 0x7a12e4; continue;
      case 0x7a12e4:
        R.edx = (((R.esp + 0x128) | 0)) | 0; // 7a12e4: lea edx, [esp + 0x128]
        R.eax = (((R.esp + 0x28) | 0)) | 0; // 7a12eb: lea eax, [esp + 0x28]
        R.push((R.edx >>> 0)); // 7a12ef: push edx
        R.push((R.eax >>> 0)); // 7a12f0: push eax
        R.push((R.ebx >>> 0)); // 7a12f1: push ebx
        R.push((R.ebx >>> 0)); // 7a12f2: push ebx
        R.push(0xa6a360); // 7a12f3: push 0xa6a360
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 7a12f8: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7a12fd: add esp, 0x14
        R.ecx = (((R.esp + 0x128) | 0)) | 0; // 7a1300: lea ecx, [esp + 0x128]
        R.edx = (((R.esp + 0x28) | 0)) | 0; // 7a1307: lea edx, [esp + 0x28]
        R.push(0x421); // 7a130b: push 0x421
        R.push((R.ecx >>> 0)); // 7a1310: push ecx
        R.push((R.edx >>> 0)); // 7a1311: push edx
        pc = 0x7a134e; continue; // 7a1312: jmp 0x7a134e
      case 0x7a1314:
        R.push((R.ebx >>> 0)); // 7a1314: push ebx
        R.ecx = ((R.esi >>> 0)) | 0; // 7a1315: mov ecx, esi
        R.call(0x6827d0, { n: 1, thisEcx: true, calleeClean: true }); // 7a1317: call 0x6827d0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a131c: test eax, eax
        if (!R.zf) { pc = 0x7a1380; continue; } // 7a131e: jne 0x7a1380
        pc = 0x7a1320; continue;
      case 0x7a1320:
        R.eax = (((R.esp + 0x128) | 0)) | 0; // 7a1320: lea eax, [esp + 0x128]
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 7a1327: lea ecx, [esp + 0x28]
        R.push((R.eax >>> 0)); // 7a132b: push eax
        R.push((R.ecx >>> 0)); // 7a132c: push ecx
        R.push((R.ebx >>> 0)); // 7a132d: push ebx
        R.push((R.ebx >>> 0)); // 7a132e: push ebx
        R.push(0xa6a360); // 7a132f: push 0xa6a360
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 7a1334: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7a1339: add esp, 0x14
        R.edx = (((R.esp + 0x128) | 0)) | 0; // 7a133c: lea edx, [esp + 0x128]
        R.eax = (((R.esp + 0x28) | 0)) | 0; // 7a1343: lea eax, [esp + 0x28]
        R.push(0x428); // 7a1347: push 0x428
        R.push((R.edx >>> 0)); // 7a134c: push edx
        R.push((R.eax >>> 0)); // 7a134d: push eax
        pc = 0x7a134e; continue;
      case 0x7a134e:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 7a134e: call 0x90d130
        R.push((R.eax >>> 0)); // 7a1353: push eax
        R.push(0x9870e8); // 7a1354: push 0x9870e8
        R.push(0xae24d0); // 7a1359: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 7a135e: call 0x944c9f
        R.push((R.ebx >>> 0)); // 7a1363: push ebx
        R.push(0xae24d0); // 7a1364: push 0xae24d0
        R.push(0x9870e0); // 7a1369: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 7a136e: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 7a1373: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 7a1376: mov dword ptr [0xb67a34], ebx
        pc = 0x7a137c; continue;
      case 0x7a137c:
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 7a137c: xor al, al
        pc = 0x7a13c2; continue; // 7a137e: jmp 0x7a13c2
      case 0x7a1380:
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 7a1380: xor ebp, ebp
        pc = 0x7a1382; continue;
      case 0x7a1382:
        R.push((R.ebp >>> 0)); // 7a1382: push ebp
        R.ecx = ((R.esi >>> 0)) | 0; // 7a1383: mov ecx, esi
        R.call(0x7a05d0, { n: 1, thisEcx: true, calleeClean: true }); // 7a1385: call 0x7a05d0
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 7a138a: inc ebp
        R.sub((R.ebp >>> 0), 0x3, 32); // 7a138b: cmp ebp, 3
        if (R.cL) { pc = 0x7a1382; continue; } // 7a138e: jl 0x7a1382
        pc = 0x7a1390; continue;
      case 0x7a1390:
        R.ecx = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 7a1390: mov ecx, dword ptr [esi + 0xee]
        R.push((R.ecx >>> 0)); // 7a1396: push ecx
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 7a1397: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7a139c: add esp, 4
        R.m.w32(((R.esi + 0xee) | 0) >>> 0, (R.ebx >>> 0)); // 7a139f: mov dword ptr [esi + 0xee], ebx
        R.m.w32(((R.esi + 0xf2) | 0) >>> 0, (R.ebx >>> 0)); // 7a13a5: mov dword ptr [esi + 0xf2], ebx
        R.m.w32(((R.esi + 0x45) | 0) >>> 0, 0x1); // 7a13ab: mov dword ptr [esi + 0x45], 1
        pc = 0x7a13b2; continue;
      case 0x7a13b2:
        R.edx = (R.m.u32(((R.esp + 0x23c) | 0) >>> 0)) | 0; // 7a13b2: mov edx, dword ptr [esp + 0x23c]
        R.ecx = ((R.esi >>> 0)) | 0; // 7a13b9: mov ecx, esi
        R.push((R.edx >>> 0)); // 7a13bb: push edx
        R.push((R.edi >>> 0)); // 7a13bc: push edi
        R.call(0x6847c0, { n: 2, thisEcx: true, calleeClean: true }); // 7a13bd: call 0x6847c0
        pc = 0x7a13c2; continue;
      case 0x7a13c2:
        R.ecx = (R.m.u32(((R.esp + 0x228) | 0) >>> 0)) | 0; // 7a13c2: mov ecx, dword ptr [esp + 0x228]
        R.edi = (R.pop()) | 0; // 7a13c9: pop edi
        R.esi = (R.pop()) | 0; // 7a13ca: pop esi
        R.ebp = (R.pop()) | 0; // 7a13cb: pop ebp
        R.ebx = (R.pop()) | 0; // 7a13cc: pop ebx
        /* fs */ // 7a13cd: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x224, 32)) | 0; // 7a13d4: add esp, 0x224
        return R.ret(2); // 7a13da: ret 8
      default: throw new Error(`f_7a11c0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
