// 0x935140 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_935140(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x935140;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x935140:
        R.esp = (R.sub((R.esp >>> 0), 0x4c, 32)) | 0; // 935140: sub esp, 0x4c
        R.push((R.ebx >>> 0)); // 935143: push ebx
        R.push((R.ebp >>> 0)); // 935144: push ebp
        R.push((R.esi >>> 0)); // 935145: push esi
        R.esi = (R.m.u32(((R.esp + 0x5c) | 0) >>> 0)) | 0; // 935146: mov esi, dword ptr [esp + 0x5c]
        R.push((R.edi >>> 0)); // 93514a: push edi
        R.eax = (R.m.u32(((R.esi + 0xe) | 0) >>> 0)) | 0; // 93514b: mov eax, dword ptr [esi + 0xe]
        R.edi = (R.m.u32(((R.esi + 0x28) | 0) >>> 0)) | 0; // 93514e: mov edi, dword ptr [esi + 0x28]
        R.ecx = (((R.m.u16(((R.esi + 0x29c) | 0) >>> 0)) << 16 >> 16)) | 0; // 935151: movsx ecx, word ptr [esi + 0x29c]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 935158: mov dword ptr [esp + 0x10], eax
        R.eax = (0x51eb851f) | 0; // 93515c: mov eax, 0x51eb851f
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 935161: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x5, 32)) | 0; // 935163: sar edx, 5
        R.ecx = ((R.edx >>> 0)) | 0; // 935166: mov ecx, edx
        R.eax = (0x66666667) | 0; // 935168: mov eax, 0x66666667
        R.ecx = (R.shr((R.ecx >>> 0), 0x1f, 32)) | 0; // 93516d: shr ecx, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 935170: add edx, ecx
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.edi >>> 0)); // 935172: mov dword ptr [esp + 0x20], edi
        { const p = BigInt(R.eax | 0) * BigInt((((R.edx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 935176: imul edx
        R.edx = (R.sar((R.edx >>> 0), 0x2, 32)) | 0; // 935178: sar edx, 2
        R.eax = ((R.edx >>> 0)) | 0; // 93517b: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 93517d: shr eax, 0x1f
        R.ecx = (((R.edx + R.eax + 0x1) | 0)) | 0; // 935180: lea ecx, [edx + eax + 1]
        R.eax = (R.m.u32(((R.esi + 0xa) | 0) >>> 0)) | 0; // 935184: mov eax, dword ptr [esi + 0xa]
        R.edx = (((R.m.u16(((R.esi + 0x4) | 0) >>> 0)) << 16 >> 16)) | 0; // 935187: movsx edx, word ptr [esi + 4]
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.ecx >>> 0)); // 93518b: mov dword ptr [esp + 0x24], ecx
        R.edx = (((R.m.u16(((R.eax + R.edx * 2 + -0x2) | 0) >>> 0)) << 16 >> 16)) | 0; // 93518f: movsx edx, word ptr [eax + edx*2 - 2]
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.edx >>> 0)); // 935194: mov dword ptr [esp + 0x34], edx
        R.eax = (((R.edx + 0x4) | 0)) | 0; // 935198: lea eax, [edx + 4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 93519b: test eax, eax
        if (R.cL) { pc = 0x9351ae; continue; } // 93519d: jl 0x9351ae
        pc = 0x93519f; continue;
      case 0x93519f:
        R.ecx = (((R.edi + R.eax * 2) | 0)) | 0; // 93519f: lea ecx, [edi + eax*2]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 9351a2: inc eax
        pc = 0x9351a3; continue;
      case 0x9351a3:
        R.m.w16(((R.ecx) | 0) >>> 0, 0x0); // 9351a3: mov word ptr [ecx], 0
        R.ecx = (R.sub((R.ecx >>> 0), 0x2, 32)) | 0; // 9351a8: sub ecx, 2
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 9351ab: dec eax
        if (!R.zf) { pc = 0x9351a3; continue; } // 9351ac: jne 0x9351a3
        pc = 0x9351ae; continue;
      case 0x9351ae:
        R.eax = (R.m.u32(((R.esi + 0x1c) | 0) >>> 0)) | 0; // 9351ae: mov eax, dword ptr [esi + 0x1c]
        R.ecx = (R.m.u32(((R.esi + 0x28) | 0) >>> 0)) | 0; // 9351b1: mov ecx, dword ptr [esi + 0x28]
        R.m.w32(((R.esp + 0x40) | 0) >>> 0, (R.eax >>> 0)); // 9351b4: mov dword ptr [esp + 0x40], eax
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 9351b8: xor eax, eax
        R.sub(R.m.u16(((R.esi + 0x4) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16); // 9351ba: cmp word ptr [esi + 4], ax
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.ecx >>> 0)); // 9351be: mov dword ptr [esp + 0x3c], ecx
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.eax >>> 0)); // 9351c2: mov dword ptr [esp + 0x30], eax
        if (R.cLE) { pc = 0x935354; continue; } // 9351c6: jle 0x935354
        pc = 0x9351cc; continue;
      case 0x9351cc:
        R.ecx = (R.m.u32(((R.esi + 0x6) | 0) >>> 0)) | 0; // 9351cc: mov ecx, dword ptr [esi + 6]
        R.edx = (R.m.u32(((R.esi + 0xa) | 0) >>> 0)) | 0; // 9351cf: mov edx, dword ptr [esi + 0xa]
        R.ecx = (((R.m.u16(((R.ecx + R.eax * 2) | 0) >>> 0)) << 16 >> 16)) | 0; // 9351d2: movsx ecx, word ptr [ecx + eax*2]
        R.edx = (((R.m.u16(((R.edx + R.eax * 2) | 0) >>> 0)) << 16 >> 16)) | 0; // 9351d6: movsx edx, word ptr [edx + eax*2]
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 9351da: cmp edx, ecx
        if (R.cLE) { pc = 0x93533f; continue; } // 9351dc: jle 0x93533f
        pc = 0x9351e2; continue;
      case 0x9351e2:
        R.ebx = (R.m.u32(((R.esi + 0x12) | 0) >>> 0)) | 0; // 9351e2: mov ebx, dword ptr [esi + 0x12]
        R.eax = (((R.ecx + R.ecx) | 0)) | 0; // 9351e5: lea eax, [ecx + ecx]
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, (R.ebx >>> 0)); // 9351e8: mov dword ptr [esp + 0x38], ebx
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, 0x80); // 9351ec: mov dword ptr [esp + 0x44], 0x80
        R.edx = ((R.eax >>> 0)) | 0; // 9351f4: mov edx, eax
        pc = 0x9351f6; continue;
      case 0x9351f6:
        R.edi = (R.m.u32(((R.esi + 0x20) | 0) >>> 0)) | 0; // 9351f6: mov edi, dword ptr [esi + 0x20]
        R.ebp = ((R.ebp & 0xffff0000) | (((R.m.u16(((R.eax + R.ebx) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 9351f9: mov bp, word ptr [eax + ebx]
        R.edi = (((R.m.u16(((R.edi + R.edx) | 0) >>> 0)) << 16 >> 16)) | 0; // 9351fd: movsx edi, word ptr [edi + edx]
        R.m.w32(((R.esp + 0x54) | 0) >>> 0, (R.edi >>> 0)); // 935201: mov dword ptr [esp + 0x54], edi
        R.edx = (((R.edi + R.edi) | 0)) | 0; // 935205: lea edx, [edi + edi]
        R.sub(R.m.u16(((R.edx + R.ebx) | 0) >>> 0), ((R.ebp >>> 0) & 0xffff), 16); // 935208: cmp word ptr [edx + ebx], bp
        if (!R.zf) { pc = 0x935225; continue; } // 93520c: jne 0x935225
        pc = 0x93520e; continue;
      case 0x93520e:
        R.sub((R.edi >>> 0), (R.ecx >>> 0), 32); // 93520e: cmp edi, ecx
        if (R.zf) { pc = 0x935225; continue; } // 935210: je 0x935225
        pc = 0x935212; continue;
      case 0x935212:
        R.edi = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 935212: mov edi, dword ptr [esp + 0x44]
        R.ebp = ((R.edi >>> 0)) | 0; // 935216: mov ebp, edi
        R.edi = (R.incdec((R.edi >>> 0), -1, 32)) | 0; // 935218: dec edi
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 935219: test ebp, ebp
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, (R.edi >>> 0)); // 93521b: mov dword ptr [esp + 0x44], edi
        if (!R.cLE) { pc = 0x9351f6; continue; } // 93521f: jg 0x9351f6
        pc = 0x935221; continue;
      case 0x935221:
        R.edi = (R.m.u32(((R.esp + 0x54) | 0) >>> 0)) | 0; // 935221: mov edi, dword ptr [esp + 0x54]
        pc = 0x935225; continue;
      case 0x935225:
        R.edi = ((R.edi & 0xffff0000) | (((R.m.u16(((R.ebx + R.edi * 2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 935225: mov di, word ptr [ebx + edi*2]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.eax + R.ebx) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 935229: mov dx, word ptr [eax + ebx]
        pc = 0x93522d; continue;
      case 0x93522d:
        R.ebp = ((R.ecx >>> 0)) | 0; // 93522d: mov ebp, ecx
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edi >>> 0)); // 93522f: mov dword ptr [esp + 0x1c], edi
        R.edi = ((R.edx >>> 0)) | 0; // 935233: mov edi, edx
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ebp >>> 0)); // 935235: mov dword ptr [esp + 0x18], ebp
        pc = 0x935239; continue;
      case 0x935239:
        R.ecx = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 935239: mov ecx, dword ptr [esp + 0x40]
        R.ecx = (((R.m.u16(((R.eax + R.ecx) | 0) >>> 0)) << 16 >> 16)) | 0; // 93523d: movsx ecx, word ptr [eax + ecx]
        R.eax = (((R.ecx + R.ecx) | 0)) | 0; // 935241: lea eax, [ecx + ecx]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.eax + R.ebx) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 935244: mov dx, word ptr [eax + ebx]
        R.sub(((R.edi >>> 0) & 0xffff), ((R.edx >>> 0) & 0xffff), 16); // 935248: cmp di, dx
        if (!R.zf) { pc = 0x935254; continue; } // 93524b: jne 0x935254
        pc = 0x93524d; continue;
      case 0x93524d:
        R.sub((R.ecx >>> 0), (R.ebp >>> 0), 32); // 93524d: cmp ecx, ebp
        if (!R.zf) { pc = 0x935239; continue; } // 93524f: jne 0x935239
        pc = 0x935251; continue;
      case 0x935251:
        R.sub(((R.edi >>> 0) & 0xffff), ((R.edx >>> 0) & 0xffff), 16); // 935251: cmp di, dx
        pc = 0x935254; continue;
      case 0x935254:
        if (R.cLE) { pc = 0x935264; continue; } // 935254: jle 0x935264
        pc = 0x935256; continue;
      case 0x935256:
        R.sub(((R.edi >>> 0) & 0xffff), R.m.u16(((R.esp + 0x1c) | 0) >>> 0), 16); // 935256: cmp di, word ptr [esp + 0x1c]
        if (!R.cLE) { pc = 0x93526d; continue; } // 93525b: jg 0x93526d
        pc = 0x93525d; continue;
      case 0x93525d:
        R.ebp = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 93525d: mov ebp, dword ptr [esp + 0x18]
        R.sub(((R.edi >>> 0) & 0xffff), ((R.edx >>> 0) & 0xffff), 16); // 935261: cmp di, dx
        pc = 0x935264; continue;
      case 0x935264:
        if (!R.cL) { pc = 0x935283; continue; } // 935264: jge 0x935283
        pc = 0x935266; continue;
      case 0x935266:
        R.sub(((R.edi >>> 0) & 0xffff), R.m.u16(((R.esp + 0x1c) | 0) >>> 0), 16); // 935266: cmp di, word ptr [esp + 0x1c]
        if (!R.cL) { pc = 0x93527f; continue; } // 93526b: jge 0x93527f
        pc = 0x93526d; continue;
      case 0x93526d:
        R.ebx = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 93526d: mov ebx, dword ptr [esp + 0x3c]
        R.ebp = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 935271: mov ebp, dword ptr [esp + 0x18]
        R.m.w8(((R.ebx + R.ebp * 2) | 0) >>> 0, R.logic(R.m.u8(((R.ebx + R.ebp * 2) | 0) >>> 0) | 0x4, 8)); // 935275: or byte ptr [ebx + ebp*2], 4
        R.ebx = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 935279: mov ebx, dword ptr [esp + 0x38]
        pc = 0x935283; continue; // 93527d: jmp 0x935283
      case 0x93527f:
        R.ebp = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 93527f: mov ebp, dword ptr [esp + 0x18]
        pc = 0x935283; continue;
      case 0x935283:
        R.sub((R.ecx >>> 0), (R.ebp >>> 0), 32); // 935283: cmp ecx, ebp
        if (!R.cLE) { pc = 0x93522d; continue; } // 935285: jg 0x93522d
        pc = 0x935287; continue;
      case 0x935287:
        R.edx = (R.m.u32(((R.esi + 0x6) | 0) >>> 0)) | 0; // 935287: mov edx, dword ptr [esi + 6]
        R.eax = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 93528a: mov eax, dword ptr [esp + 0x30]
        R.ebx = (R.m.u32(((R.esi + 0x16) | 0) >>> 0)) | 0; // 93528e: mov ebx, dword ptr [esi + 0x16]
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, 0x80); // 935291: mov dword ptr [esp + 0x44], 0x80
        R.ecx = (((R.m.u16(((R.edx + R.eax * 2) | 0) >>> 0)) << 16 >> 16)) | 0; // 935299: movsx ecx, word ptr [edx + eax*2]
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.ebx >>> 0)); // 93529d: mov dword ptr [esp + 0x28], ebx
        R.eax = (((R.ecx + R.ecx) | 0)) | 0; // 9352a1: lea eax, [ecx + ecx]
        R.edx = ((R.eax >>> 0)) | 0; // 9352a4: mov edx, eax
        pc = 0x9352a6; continue;
      case 0x9352a6:
        R.edi = (R.m.u32(((R.esi + 0x20) | 0) >>> 0)) | 0; // 9352a6: mov edi, dword ptr [esi + 0x20]
        R.ebp = ((R.ebp & 0xffff0000) | (((R.m.u16(((R.eax + R.ebx) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 9352a9: mov bp, word ptr [eax + ebx]
        R.edi = (((R.m.u16(((R.edx + R.edi) | 0) >>> 0)) << 16 >> 16)) | 0; // 9352ad: movsx edi, word ptr [edx + edi]
        R.m.w32(((R.esp + 0x54) | 0) >>> 0, (R.edi >>> 0)); // 9352b1: mov dword ptr [esp + 0x54], edi
        R.edx = (((R.edi + R.edi) | 0)) | 0; // 9352b5: lea edx, [edi + edi]
        R.sub(R.m.u16(((R.edx + R.ebx) | 0) >>> 0), ((R.ebp >>> 0) & 0xffff), 16); // 9352b8: cmp word ptr [edx + ebx], bp
        if (!R.zf) { pc = 0x9352d5; continue; } // 9352bc: jne 0x9352d5
        pc = 0x9352be; continue;
      case 0x9352be:
        R.sub((R.edi >>> 0), (R.ecx >>> 0), 32); // 9352be: cmp edi, ecx
        if (R.zf) { pc = 0x9352d5; continue; } // 9352c0: je 0x9352d5
        pc = 0x9352c2; continue;
      case 0x9352c2:
        R.edi = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 9352c2: mov edi, dword ptr [esp + 0x44]
        R.ebp = ((R.edi >>> 0)) | 0; // 9352c6: mov ebp, edi
        R.edi = (R.incdec((R.edi >>> 0), -1, 32)) | 0; // 9352c8: dec edi
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 9352c9: test ebp, ebp
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, (R.edi >>> 0)); // 9352cb: mov dword ptr [esp + 0x44], edi
        if (!R.cLE) { pc = 0x9352a6; continue; } // 9352cf: jg 0x9352a6
        pc = 0x9352d1; continue;
      case 0x9352d1:
        R.edi = (R.m.u32(((R.esp + 0x54) | 0) >>> 0)) | 0; // 9352d1: mov edi, dword ptr [esp + 0x54]
        pc = 0x9352d5; continue;
      case 0x9352d5:
        R.edi = ((R.edi & 0xffff0000) | (((R.m.u16(((R.ebx + R.edi * 2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 9352d5: mov di, word ptr [ebx + edi*2]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.eax + R.ebx) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 9352d9: mov dx, word ptr [eax + ebx]
        pc = 0x9352dd; continue;
      case 0x9352dd:
        R.ebp = ((R.ecx >>> 0)) | 0; // 9352dd: mov ebp, ecx
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edi >>> 0)); // 9352df: mov dword ptr [esp + 0x1c], edi
        R.edi = ((R.edx >>> 0)) | 0; // 9352e3: mov edi, edx
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ebp >>> 0)); // 9352e5: mov dword ptr [esp + 0x18], ebp
        pc = 0x9352e9; continue;
      case 0x9352e9:
        R.ecx = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 9352e9: mov ecx, dword ptr [esp + 0x40]
        R.ecx = (((R.m.u16(((R.eax + R.ecx) | 0) >>> 0)) << 16 >> 16)) | 0; // 9352ed: movsx ecx, word ptr [eax + ecx]
        R.eax = (((R.ecx + R.ecx) | 0)) | 0; // 9352f1: lea eax, [ecx + ecx]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.eax + R.ebx) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 9352f4: mov dx, word ptr [eax + ebx]
        R.sub(((R.edi >>> 0) & 0xffff), ((R.edx >>> 0) & 0xffff), 16); // 9352f8: cmp di, dx
        if (!R.zf) { pc = 0x935304; continue; } // 9352fb: jne 0x935304
        pc = 0x9352fd; continue;
      case 0x9352fd:
        R.sub((R.ecx >>> 0), (R.ebp >>> 0), 32); // 9352fd: cmp ecx, ebp
        if (!R.zf) { pc = 0x9352e9; continue; } // 9352ff: jne 0x9352e9
        pc = 0x935301; continue;
      case 0x935301:
        R.sub(((R.edi >>> 0) & 0xffff), ((R.edx >>> 0) & 0xffff), 16); // 935301: cmp di, dx
        pc = 0x935304; continue;
      case 0x935304:
        if (R.cLE) { pc = 0x935314; continue; } // 935304: jle 0x935314
        pc = 0x935306; continue;
      case 0x935306:
        R.sub(((R.edi >>> 0) & 0xffff), R.m.u16(((R.esp + 0x1c) | 0) >>> 0), 16); // 935306: cmp di, word ptr [esp + 0x1c]
        if (!R.cLE) { pc = 0x93531d; continue; } // 93530b: jg 0x93531d
        pc = 0x93530d; continue;
      case 0x93530d:
        R.ebp = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 93530d: mov ebp, dword ptr [esp + 0x18]
        R.sub(((R.edi >>> 0) & 0xffff), ((R.edx >>> 0) & 0xffff), 16); // 935311: cmp di, dx
        pc = 0x935314; continue;
      case 0x935314:
        if (!R.cL) { pc = 0x935333; continue; } // 935314: jge 0x935333
        pc = 0x935316; continue;
      case 0x935316:
        R.sub(((R.edi >>> 0) & 0xffff), R.m.u16(((R.esp + 0x1c) | 0) >>> 0), 16); // 935316: cmp di, word ptr [esp + 0x1c]
        if (!R.cL) { pc = 0x93532f; continue; } // 93531b: jge 0x93532f
        pc = 0x93531d; continue;
      case 0x93531d:
        R.ebx = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 93531d: mov ebx, dword ptr [esp + 0x3c]
        R.ebp = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 935321: mov ebp, dword ptr [esp + 0x18]
        R.m.w8(((R.ebx + R.ebp * 2) | 0) >>> 0, R.logic(R.m.u8(((R.ebx + R.ebp * 2) | 0) >>> 0) | 0x8, 8)); // 935325: or byte ptr [ebx + ebp*2], 8
        R.ebx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 935329: mov ebx, dword ptr [esp + 0x28]
        pc = 0x935333; continue; // 93532d: jmp 0x935333
      case 0x93532f:
        R.ebp = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 93532f: mov ebp, dword ptr [esp + 0x18]
        pc = 0x935333; continue;
      case 0x935333:
        R.sub((R.ecx >>> 0), (R.ebp >>> 0), 32); // 935333: cmp ecx, ebp
        if (!R.cLE) { pc = 0x9352dd; continue; } // 935335: jg 0x9352dd
        pc = 0x935337; continue;
      case 0x935337:
        R.edi = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 935337: mov edi, dword ptr [esp + 0x20]
        R.eax = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 93533b: mov eax, dword ptr [esp + 0x30]
        pc = 0x93533f; continue;
      case 0x93533f:
        R.edx = (((R.m.u16(((R.esi + 0x4) | 0) >>> 0)) << 16 >> 16)) | 0; // 93533f: movsx edx, word ptr [esi + 4]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 935343: inc eax
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 935344: cmp eax, edx
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.eax >>> 0)); // 935346: mov dword ptr [esp + 0x30], eax
        if (R.cL) { pc = 0x9351cc; continue; } // 93534a: jl 0x9351cc
        pc = 0x935350; continue;
      case 0x935350:
        R.edx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 935350: mov edx, dword ptr [esp + 0x34]
        pc = 0x935354; continue;
      case 0x935354:
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 935354: test edx, edx
        R.eax = ((R.edx >>> 0)) | 0; // 935356: mov eax, edx
        if (R.cL) { pc = 0x93545b; continue; } // 935358: jl 0x93545b
        pc = 0x93535e; continue;
      case 0x93535e:
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 93535e: mov ecx, dword ptr [esp + 0x10]
        R.sub(R.m.u8(((R.eax + R.ecx) | 0) >>> 0), 0x0, 8); // 935362: cmp byte ptr [eax + ecx], 0
        if (!R.zf) { pc = 0x935450; continue; } // 935366: jne 0x935450
        pc = 0x93536c; continue;
      case 0x93536c:
        R.edx = (R.m.u32(((R.esi + 0x1c) | 0) >>> 0)) | 0; // 93536c: mov edx, dword ptr [esi + 0x1c]
        R.ecx = (((R.m.u16(((R.edx + R.eax * 2) | 0) >>> 0)) << 16 >> 16)) | 0; // 93536f: movsx ecx, word ptr [edx + eax*2]
        R.edx = (R.m.u32(((R.esi + 0x20) | 0) >>> 0)) | 0; // 935373: mov edx, dword ptr [esi + 0x20]
        R.ebp = (((R.m.u16(((R.edx + R.eax * 2) | 0) >>> 0)) << 16 >> 16)) | 0; // 935376: movsx ebp, word ptr [edx + eax*2]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + R.eax * 2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 93537a: mov dx, word ptr [edi + eax*2]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ebp >>> 0)); // 93537e: mov dword ptr [esp + 0x14], ebp
        R.logic(((R.edx >>> 0) & 0xff) & 0x4, 8); // 935382: test dl, 4
        if (R.zf) { pc = 0x9353e5; continue; } // 935385: je 0x9353e5
        pc = 0x935387; continue;
      case 0x935387:
        R.ebx = (R.m.u32(((R.esi + 0x12) | 0) >>> 0)) | 0; // 935387: mov ebx, dword ptr [esi + 0x12]
        R.ebp = (((R.m.u16(((R.ebx + R.ecx * 2) | 0) >>> 0)) << 16 >> 16)) | 0; // 93538a: movsx ebp, word ptr [ebx + ecx*2]
        R.ebx = (((R.m.u16(((R.ebx + R.eax * 2) | 0) >>> 0)) << 16 >> 16)) | 0; // 93538e: movsx ebx, word ptr [ebx + eax*2]
        R.ebx = (R.sub((R.ebx >>> 0), (R.ebp >>> 0), 32)) | 0; // 935392: sub ebx, ebp
        if (!R.sf) { pc = 0x935398; continue; } // 935394: jns 0x935398
        pc = 0x935396; continue;
      case 0x935396:
        R.ebx = (R.neg((R.ebx >>> 0), 32)) | 0; // 935396: neg ebx
        pc = 0x935398; continue;
      case 0x935398:
        R.ebp = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 935398: mov ebp, dword ptr [esp + 0x10]
        R.sub(R.m.u8(((R.ecx + R.ebp) | 0) >>> 0), 0x0, 8); // 93539c: cmp byte ptr [ecx + ebp], 0
        if (R.zf) { pc = 0x9353b6; continue; } // 9353a0: je 0x9353b6
        pc = 0x9353a2; continue;
      case 0x9353a2:
        R.sub((R.ebx >>> 0), R.m.u32(((R.esp + 0x24) | 0) >>> 0), 32); // 9353a2: cmp ebx, dword ptr [esp + 0x24]
        if (!R.cLE) { pc = 0x9353b6; continue; } // 9353a6: jg 0x9353b6
        pc = 0x9353a8; continue;
      case 0x9353a8:
        R.edx = (R.logic((R.edx >>> 0) & 0xfffb, 32)) | 0; // 9353a8: and edx, 0xfffb
        R.m.w16(((R.edi + R.eax * 2) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 9353ae: mov word ptr [edi + eax*2], dx
        R.m.w8(((R.edi + R.ecx * 2) | 0) >>> 0, R.logic(R.m.u8(((R.edi + R.ecx * 2) | 0) >>> 0) | 0x4, 8)); // 9353b2: or byte ptr [edi + ecx*2], 4
        pc = 0x9353b6; continue;
      case 0x9353b6:
        R.edx = (R.m.u32(((R.esi + 0x12) | 0) >>> 0)) | 0; // 9353b6: mov edx, dword ptr [esi + 0x12]
        R.ebp = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 9353b9: mov ebp, dword ptr [esp + 0x14]
        R.ebx = (((R.m.u16(((R.edx + R.ebp * 2) | 0) >>> 0)) << 16 >> 16)) | 0; // 9353bd: movsx ebx, word ptr [edx + ebp*2]
        R.edx = (((R.m.u16(((R.edx + R.eax * 2) | 0) >>> 0)) << 16 >> 16)) | 0; // 9353c1: movsx edx, word ptr [edx + eax*2]
        R.edx = (R.sub((R.edx >>> 0), (R.ebx >>> 0), 32)) | 0; // 9353c5: sub edx, ebx
        if (!R.sf) { pc = 0x9353cb; continue; } // 9353c7: jns 0x9353cb
        pc = 0x9353c9; continue;
      case 0x9353c9:
        R.edx = (R.neg((R.edx >>> 0), 32)) | 0; // 9353c9: neg edx
        pc = 0x9353cb; continue;
      case 0x9353cb:
        R.ebx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 9353cb: mov ebx, dword ptr [esp + 0x10]
        R.sub(R.m.u8(((R.ebx + R.ebp) | 0) >>> 0), 0x0, 8); // 9353cf: cmp byte ptr [ebx + ebp], 0
        if (R.zf) { pc = 0x9353e5; continue; } // 9353d3: je 0x9353e5
        pc = 0x9353d5; continue;
      case 0x9353d5:
        R.sub((R.edx >>> 0), R.m.u32(((R.esp + 0x24) | 0) >>> 0), 32); // 9353d5: cmp edx, dword ptr [esp + 0x24]
        if (!R.cLE) { pc = 0x9353e5; continue; } // 9353d9: jg 0x9353e5
        pc = 0x9353db; continue;
      case 0x9353db:
        R.m.w16(((R.edi + R.eax * 2) | 0) >>> 0, R.logic(R.m.u16(((R.edi + R.eax * 2) | 0) >>> 0) & 0xfffb, 16)); // 9353db: and word ptr [edi + eax*2], 0xfffb
        R.m.w8(((R.edi + R.ebp * 2) | 0) >>> 0, R.logic(R.m.u8(((R.edi + R.ebp * 2) | 0) >>> 0) | 0x4, 8)); // 9353e1: or byte ptr [edi + ebp*2], 4
        pc = 0x9353e5; continue;
      case 0x9353e5:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + R.eax * 2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 9353e5: mov dx, word ptr [edi + eax*2]
        R.logic(((R.edx >>> 0) & 0xff) & 0x8, 8); // 9353e9: test dl, 8
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edx >>> 0)); // 9353ec: mov dword ptr [esp + 0x1c], edx
        if (R.zf) { pc = 0x935450; continue; } // 9353f0: je 0x935450
        pc = 0x9353f2; continue;
      case 0x9353f2:
        R.edx = (R.m.u32(((R.esi + 0x16) | 0) >>> 0)) | 0; // 9353f2: mov edx, dword ptr [esi + 0x16]
        R.ebx = (((R.m.u16(((R.edx + R.ecx * 2) | 0) >>> 0)) << 16 >> 16)) | 0; // 9353f5: movsx ebx, word ptr [edx + ecx*2]
        R.edx = (((R.m.u16(((R.edx + R.eax * 2) | 0) >>> 0)) << 16 >> 16)) | 0; // 9353f9: movsx edx, word ptr [edx + eax*2]
        R.edx = (R.sub((R.edx >>> 0), (R.ebx >>> 0), 32)) | 0; // 9353fd: sub edx, ebx
        if (!R.sf) { pc = 0x935403; continue; } // 9353ff: jns 0x935403
        pc = 0x935401; continue;
      case 0x935401:
        R.edx = (R.neg((R.edx >>> 0), 32)) | 0; // 935401: neg edx
        pc = 0x935403; continue;
      case 0x935403:
        R.ebx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 935403: mov ebx, dword ptr [esp + 0x10]
        R.sub(R.m.u8(((R.ecx + R.ebx) | 0) >>> 0), 0x0, 8); // 935407: cmp byte ptr [ecx + ebx], 0
        if (R.zf) { pc = 0x935425; continue; } // 93540b: je 0x935425
        pc = 0x93540d; continue;
      case 0x93540d:
        R.sub((R.edx >>> 0), R.m.u32(((R.esp + 0x24) | 0) >>> 0), 32); // 93540d: cmp edx, dword ptr [esp + 0x24]
        if (!R.cLE) { pc = 0x935425; continue; } // 935411: jg 0x935425
        pc = 0x935413; continue;
      case 0x935413:
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 935413: mov edx, dword ptr [esp + 0x1c]
        R.edx = (R.logic((R.edx >>> 0) & 0xfff7, 32)) | 0; // 935417: and edx, 0xfff7
        R.m.w16(((R.edi + R.eax * 2) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 93541d: mov word ptr [edi + eax*2], dx
        R.m.w8(((R.edi + R.ecx * 2) | 0) >>> 0, R.logic(R.m.u8(((R.edi + R.ecx * 2) | 0) >>> 0) | 0x8, 8)); // 935421: or byte ptr [edi + ecx*2], 8
        pc = 0x935425; continue;
      case 0x935425:
        R.ecx = (R.m.u32(((R.esi + 0x16) | 0) >>> 0)) | 0; // 935425: mov ecx, dword ptr [esi + 0x16]
        R.edx = (((R.m.u16(((R.ecx + R.ebp * 2) | 0) >>> 0)) << 16 >> 16)) | 0; // 935428: movsx edx, word ptr [ecx + ebp*2]
        R.ecx = (((R.m.u16(((R.ecx + R.eax * 2) | 0) >>> 0)) << 16 >> 16)) | 0; // 93542c: movsx ecx, word ptr [ecx + eax*2]
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 935430: sub ecx, edx
        if (!R.sf) { pc = 0x935436; continue; } // 935432: jns 0x935436
        pc = 0x935434; continue;
      case 0x935434:
        R.ecx = (R.neg((R.ecx >>> 0), 32)) | 0; // 935434: neg ecx
        pc = 0x935436; continue;
      case 0x935436:
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 935436: mov edx, dword ptr [esp + 0x10]
        R.sub(R.m.u8(((R.edx + R.ebp) | 0) >>> 0), 0x0, 8); // 93543a: cmp byte ptr [edx + ebp], 0
        if (R.zf) { pc = 0x935450; continue; } // 93543e: je 0x935450
        pc = 0x935440; continue;
      case 0x935440:
        R.sub((R.ecx >>> 0), R.m.u32(((R.esp + 0x24) | 0) >>> 0), 32); // 935440: cmp ecx, dword ptr [esp + 0x24]
        if (!R.cLE) { pc = 0x935450; continue; } // 935444: jg 0x935450
        pc = 0x935446; continue;
      case 0x935446:
        R.m.w16(((R.edi + R.eax * 2) | 0) >>> 0, R.logic(R.m.u16(((R.edi + R.eax * 2) | 0) >>> 0) & 0xfff7, 16)); // 935446: and word ptr [edi + eax*2], 0xfff7
        R.m.w8(((R.edi + R.ebp * 2) | 0) >>> 0, R.logic(R.m.u8(((R.edi + R.ebp * 2) | 0) >>> 0) | 0x8, 8)); // 93544c: or byte ptr [edi + ebp*2], 8
        pc = 0x935450; continue;
      case 0x935450:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 935450: dec eax
        if (!R.sf) { pc = 0x93535e; continue; } // 935451: jns 0x93535e
        pc = 0x935457; continue;
      case 0x935457:
        R.edx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 935457: mov edx, dword ptr [esp + 0x34]
        pc = 0x93545b; continue;
      case 0x93545b:
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 93545b: test edx, edx
        R.eax = ((R.edx >>> 0)) | 0; // 93545d: mov eax, edx
        if (R.cL) { pc = 0x935513; continue; } // 93545f: jl 0x935513
        pc = 0x935465; continue;
      case 0x935465:
        R.edx = (((R.edi + R.edx * 2) | 0)) | 0; // 935465: lea edx, [edi + edx*2]
        pc = 0x935468; continue;
      case 0x935468:
        R.ecx = (R.m.u32(((R.esi + 0x4c) | 0) >>> 0)) | 0; // 935468: mov ecx, dword ptr [esi + 0x4c]
        R.ebx = (R.m.u32(((R.esi + 0x44) | 0) >>> 0)) | 0; // 93546b: mov ebx, dword ptr [esi + 0x44]
        R.ebp = (R.m.u32(((R.esi + 0x40) | 0) >>> 0)) | 0; // 93546e: mov ebp, dword ptr [esi + 0x40]
        R.ecx = (R.m.u32(((R.ecx + R.eax * 4) | 0) >>> 0)) | 0; // 935471: mov ecx, dword ptr [ecx + eax*4]
        { const p = BigInt(((R.m.u32(((R.ebx + R.eax * 4) | 0) >>> 0)) | 0)) * BigInt((((R.ecx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.ecx = (Number(BigInt.asIntN(32, p))) | 0; } // 935474: imul ecx, dword ptr [ebx + eax*4]
        R.ebx = (R.m.u32(((R.esi + 0x48) | 0) >>> 0)) | 0; // 935478: mov ebx, dword ptr [esi + 0x48]
        R.ebx = (R.m.u32(((R.ebx + R.eax * 4) | 0) >>> 0)) | 0; // 93547b: mov ebx, dword ptr [ebx + eax*4]
        { const p = BigInt(((R.m.u32(((R.ebp + R.eax * 4) | 0) >>> 0)) | 0)) * BigInt((((R.ebx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.ebx = (Number(BigInt.asIntN(32, p))) | 0; } // 93547e: imul ebx, dword ptr [ebp + eax*4]
        R.ecx = (R.add((R.ecx >>> 0), (R.ebx >>> 0), 32)) | 0; // 935483: add ecx, ebx
        R.ecx = (R.logic((R.ecx >>> 0) & 0xffffc000, 32)) | 0; // 935485: and ecx, 0xffffc000
        R.sub((R.ecx >>> 0), 0xff08000, 32); // 93548b: cmp ecx, 0xff08000
        if (!R.cLE) { pc = 0x935497; continue; } // 935491: jg 0x935497
        pc = 0x935493; continue;
      case 0x935493:
        R.m.w8(((R.edx + 0x1) | 0) >>> 0, R.logic(R.m.u8(((R.edx + 0x1) | 0) >>> 0) | 0x1, 8)); // 935493: or byte ptr [edx + 1], 1
        pc = 0x935497; continue;
      case 0x935497:
        R.ecx = (R.m.u32(((R.esi + 0x40) | 0) >>> 0)) | 0; // 935497: mov ecx, dword ptr [esi + 0x40]
        R.ecx = (R.m.u32(((R.ecx + R.eax * 4) | 0) >>> 0)) | 0; // 93549a: mov ecx, dword ptr [ecx + eax*4]
        R.sub((R.ecx >>> 0), 0x3fc2, 32); // 93549d: cmp ecx, 0x3fc2
        if (!R.cLE) { pc = 0x9354c9; continue; } // 9354a3: jg 0x9354c9
        pc = 0x9354a5; continue;
      case 0x9354a5:
        R.sub((R.ecx >>> 0), 0xffffc03e, 32); // 9354a5: cmp ecx, 0xffffc03e
        if (R.cL) { pc = 0x9354c9; continue; } // 9354ab: jl 0x9354c9
        pc = 0x9354ad; continue;
      case 0x9354ad:
        R.ecx = (R.m.u32(((R.esi + 0x44) | 0) >>> 0)) | 0; // 9354ad: mov ecx, dword ptr [esi + 0x44]
        R.ecx = (R.m.u32(((R.ecx + R.eax * 4) | 0) >>> 0)) | 0; // 9354b0: mov ecx, dword ptr [ecx + eax*4]
        R.sub((R.ecx >>> 0), 0x3fc2, 32); // 9354b3: cmp ecx, 0x3fc2
        if (!R.cLE) { pc = 0x9354c3; continue; } // 9354b9: jg 0x9354c3
        pc = 0x9354bb; continue;
      case 0x9354bb:
        R.sub((R.ecx >>> 0), 0xffffc03e, 32); // 9354bb: cmp ecx, 0xffffc03e
        if (!R.cL) { pc = 0x9354cd; continue; } // 9354c1: jge 0x9354cd
        pc = 0x9354c3; continue;
      case 0x9354c3:
        R.m.w8(((R.edx + 0x1) | 0) >>> 0, R.logic(R.m.u8(((R.edx + 0x1) | 0) >>> 0) | 0x10, 8)); // 9354c3: or byte ptr [edx + 1], 0x10
        pc = 0x9354cd; continue; // 9354c7: jmp 0x9354cd
      case 0x9354c9:
        R.m.w8(((R.edx + 0x1) | 0) >>> 0, R.logic(R.m.u8(((R.edx + 0x1) | 0) >>> 0) | 0x8, 8)); // 9354c9: or byte ptr [edx + 1], 8
        pc = 0x9354cd; continue;
      case 0x9354cd:
        R.ecx = (R.m.u32(((R.esi + 0x48) | 0) >>> 0)) | 0; // 9354cd: mov ecx, dword ptr [esi + 0x48]
        R.ecx = (R.m.u32(((R.ecx + R.eax * 4) | 0) >>> 0)) | 0; // 9354d0: mov ecx, dword ptr [ecx + eax*4]
        R.sub((R.ecx >>> 0), 0x3fc2, 32); // 9354d3: cmp ecx, 0x3fc2
        if (!R.cLE) { pc = 0x9354ff; continue; } // 9354d9: jg 0x9354ff
        pc = 0x9354db; continue;
      case 0x9354db:
        R.sub((R.ecx >>> 0), 0xffffc03e, 32); // 9354db: cmp ecx, 0xffffc03e
        if (R.cL) { pc = 0x9354ff; continue; } // 9354e1: jl 0x9354ff
        pc = 0x9354e3; continue;
      case 0x9354e3:
        R.ecx = (R.m.u32(((R.esi + 0x4c) | 0) >>> 0)) | 0; // 9354e3: mov ecx, dword ptr [esi + 0x4c]
        R.ecx = (R.m.u32(((R.ecx + R.eax * 4) | 0) >>> 0)) | 0; // 9354e6: mov ecx, dword ptr [ecx + eax*4]
        R.sub((R.ecx >>> 0), 0x3fc2, 32); // 9354e9: cmp ecx, 0x3fc2
        if (!R.cLE) { pc = 0x9354f9; continue; } // 9354ef: jg 0x9354f9
        pc = 0x9354f1; continue;
      case 0x9354f1:
        R.sub((R.ecx >>> 0), 0xffffc03e, 32); // 9354f1: cmp ecx, 0xffffc03e
        if (!R.cL) { pc = 0x935503; continue; } // 9354f7: jge 0x935503
        pc = 0x9354f9; continue;
      case 0x9354f9:
        R.m.w8(((R.edx + 0x1) | 0) >>> 0, R.logic(R.m.u8(((R.edx + 0x1) | 0) >>> 0) | 0x40, 8)); // 9354f9: or byte ptr [edx + 1], 0x40
        pc = 0x935503; continue; // 9354fd: jmp 0x935503
      case 0x9354ff:
        R.m.w8(((R.edx + 0x1) | 0) >>> 0, R.logic(R.m.u8(((R.edx + 0x1) | 0) >>> 0) | 0x20, 8)); // 9354ff: or byte ptr [edx + 1], 0x20
        pc = 0x935503; continue;
      case 0x935503:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 935503: dec eax
        R.edx = (R.sub((R.edx >>> 0), 0x2, 32)) | 0; // 935504: sub edx, 2
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 935507: test eax, eax
        if (!R.cL) { pc = 0x935468; continue; } // 935509: jge 0x935468
        pc = 0x93550f; continue;
      case 0x93550f:
        R.edx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 93550f: mov edx, dword ptr [esp + 0x34]
        pc = 0x935513; continue;
      case 0x935513:
        R.eax = (((R.m.u16(((R.esi + 0x29c) | 0) >>> 0)) << 16 >> 16)) | 0; // 935513: movsx eax, word ptr [esi + 0x29c]
        R.eax = (R.sar((R.eax >>> 0), 0x7, 32)) | 0; // 93551a: sar eax, 7
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 93551d: inc eax
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 93551e: mov dword ptr [esp + 0x18], eax
        R.eax = ((R.edx >>> 0)) | 0; // 935522: mov eax, edx
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 935524: test edx, edx
        if (R.cL) { pc = 0x9356c9; continue; } // 935526: jl 0x9356c9
        pc = 0x93552c; continue;
      case 0x93552c:
        R.ebx = ((R.ebx & 0xffff0000) | (((R.m.u16(((R.edi + R.eax * 2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 93552c: mov bx, word ptr [edi + eax*2]
        R.logic(((R.ebx >>> 8) & 0xff) & 0x1, 8); // 935530: test bh, 1
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ebx >>> 0)); // 935533: mov dword ptr [esp + 0x1c], ebx
        if (!R.zf) { pc = 0x9356c2; continue; } // 935537: jne 0x9356c2
        pc = 0x93553d; continue;
      case 0x93553d:
        R.edx = (R.m.u32(((R.esi + 0x1c) | 0) >>> 0)) | 0; // 93553d: mov edx, dword ptr [esi + 0x1c]
        R.ecx = (R.m.u32(((R.esi + 0x20) | 0) >>> 0)) | 0; // 935540: mov ecx, dword ptr [esi + 0x20]
        R.ebp = (((R.m.u16(((R.edx + R.eax * 2) | 0) >>> 0)) << 16 >> 16)) | 0; // 935543: movsx ebp, word ptr [edx + eax*2]
        R.edx = (((R.m.u16(((R.ecx + R.eax * 2) | 0) >>> 0)) << 16 >> 16)) | 0; // 935547: movsx edx, word ptr [ecx + eax*2]
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 93554b: mov ecx, dword ptr [esp + 0x10]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edx >>> 0)); // 93554f: mov dword ptr [esp + 0x14], edx
        R.sub(R.m.u8(((R.eax + R.ecx) | 0) >>> 0), 0x0, 8); // 935553: cmp byte ptr [eax + ecx], 0
        if (R.zf) { pc = 0x93561e; continue; } // 935557: je 0x93561e
        pc = 0x93555d; continue;
      case 0x93555d:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x4, 8); // 93555d: test bl, 4
        if (R.zf) { pc = 0x9355ae; continue; } // 935560: je 0x9355ae
        pc = 0x935562; continue;
      case 0x935562:
        R.sub(R.m.u8(((R.ecx + R.ebp) | 0) >>> 0), 0x0, 8); // 935562: cmp byte ptr [ecx + ebp], 0
        if (!R.zf) { pc = 0x9355ae; continue; } // 935566: jne 0x9355ae
        pc = 0x935568; continue;
      case 0x935568:
        R.edx = (R.m.u32(((R.esi + 0x12) | 0) >>> 0)) | 0; // 935568: mov edx, dword ptr [esi + 0x12]
        R.ebx = (((R.m.u16(((R.edx + R.eax * 2) | 0) >>> 0)) << 16 >> 16)) | 0; // 93556b: movsx ebx, word ptr [edx + eax*2]
        R.ecx = (((R.m.u16(((R.edx + R.ebp * 2) | 0) >>> 0)) << 16 >> 16)) | 0; // 93556f: movsx ecx, word ptr [edx + ebp*2]
        R.ecx = (R.sub((R.ecx >>> 0), (R.ebx >>> 0), 32)) | 0; // 935573: sub ecx, ebx
        R.m.w32(((R.esp + 0x54) | 0) >>> 0, (R.ebx >>> 0)); // 935575: mov dword ptr [esp + 0x54], ebx
        if (!R.sf) { pc = 0x93557d; continue; } // 935579: jns 0x93557d
        pc = 0x93557b; continue;
      case 0x93557b:
        R.ecx = (R.neg((R.ecx >>> 0), 32)) | 0; // 93557b: neg ecx
        pc = 0x93557d; continue;
      case 0x93557d:
        R.sub((R.ecx >>> 0), R.m.u32(((R.esp + 0x18) | 0) >>> 0), 32); // 93557d: cmp ecx, dword ptr [esp + 0x18]
        if (!R.cL) { pc = 0x9355ae; continue; } // 935581: jge 0x9355ae
        pc = 0x935583; continue;
      case 0x935583:
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 935583: mov ecx, dword ptr [esp + 0x14]
        R.ebx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 935587: mov ebx, dword ptr [esp + 0x10]
        R.sub(R.m.u8(((R.ecx + R.ebx) | 0) >>> 0), 0x0, 8); // 93558b: cmp byte ptr [ecx + ebx], 0
        if (!R.zf) { pc = 0x9355ae; continue; } // 93558f: jne 0x9355ae
        pc = 0x935591; continue;
      case 0x935591:
        R.ecx = (((R.m.u16(((R.edx + R.ecx * 2) | 0) >>> 0)) << 16 >> 16)) | 0; // 935591: movsx ecx, word ptr [edx + ecx*2]
        R.ecx = (R.sub((R.ecx >>> 0), R.m.u32(((R.esp + 0x54) | 0) >>> 0), 32)) | 0; // 935595: sub ecx, dword ptr [esp + 0x54]
        if (!R.sf) { pc = 0x93559d; continue; } // 935599: jns 0x93559d
        pc = 0x93559b; continue;
      case 0x93559b:
        R.ecx = (R.neg((R.ecx >>> 0), 32)) | 0; // 93559b: neg ecx
        pc = 0x93559d; continue;
      case 0x93559d:
        R.sub((R.ecx >>> 0), R.m.u32(((R.esp + 0x18) | 0) >>> 0), 32); // 93559d: cmp ecx, dword ptr [esp + 0x18]
        if (!R.cL) { pc = 0x9355ae; continue; } // 9355a1: jge 0x9355ae
        pc = 0x9355a3; continue;
      case 0x9355a3:
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 9355a3: mov ecx, dword ptr [esp + 0x1c]
        R.ecx = ((R.ecx & 0xffff00ff) | (((R.logic(((R.ecx >>> 8) & 0xff) | 0x2, 8)) & 0xff) << 8)) | 0; // 9355a7: or ch, 2
        R.m.w16(((R.edi + R.eax * 2) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 9355aa: mov word ptr [edi + eax*2], cx
        pc = 0x9355ae; continue;
      case 0x9355ae:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + R.eax * 2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 9355ae: mov cx, word ptr [edi + eax*2]
        R.logic(((R.ecx >>> 0) & 0xff) & 0x8, 8); // 9355b2: test cl, 8
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ecx >>> 0)); // 9355b5: mov dword ptr [esp + 0x1c], ecx
        if (R.zf) { pc = 0x9356c2; continue; } // 9355b9: je 0x9356c2
        pc = 0x9355bf; continue;
      case 0x9355bf:
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 9355bf: mov edx, dword ptr [esp + 0x10]
        R.sub(R.m.u8(((R.edx + R.ebp) | 0) >>> 0), 0x0, 8); // 9355c3: cmp byte ptr [edx + ebp], 0
        if (!R.zf) { pc = 0x9356c2; continue; } // 9355c7: jne 0x9356c2
        pc = 0x9355cd; continue;
      case 0x9355cd:
        R.edx = (R.m.u32(((R.esi + 0x16) | 0) >>> 0)) | 0; // 9355cd: mov edx, dword ptr [esi + 0x16]
        R.ebx = (((R.m.u16(((R.edx + R.eax * 2) | 0) >>> 0)) << 16 >> 16)) | 0; // 9355d0: movsx ebx, word ptr [edx + eax*2]
        R.ecx = (((R.m.u16(((R.edx + R.ebp * 2) | 0) >>> 0)) << 16 >> 16)) | 0; // 9355d4: movsx ecx, word ptr [edx + ebp*2]
        R.ecx = (R.sub((R.ecx >>> 0), (R.ebx >>> 0), 32)) | 0; // 9355d8: sub ecx, ebx
        if (!R.sf) { pc = 0x9355de; continue; } // 9355da: jns 0x9355de
        pc = 0x9355dc; continue;
      case 0x9355dc:
        R.ecx = (R.neg((R.ecx >>> 0), 32)) | 0; // 9355dc: neg ecx
        pc = 0x9355de; continue;
      case 0x9355de:
        R.sub((R.ecx >>> 0), R.m.u32(((R.esp + 0x18) | 0) >>> 0), 32); // 9355de: cmp ecx, dword ptr [esp + 0x18]
        if (!R.cL) { pc = 0x9356c2; continue; } // 9355e2: jge 0x9356c2
        pc = 0x9355e8; continue;
      case 0x9355e8:
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 9355e8: mov ecx, dword ptr [esp + 0x14]
        R.ebp = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 9355ec: mov ebp, dword ptr [esp + 0x10]
        R.sub(R.m.u8(((R.ecx + R.ebp) | 0) >>> 0), 0x0, 8); // 9355f0: cmp byte ptr [ecx + ebp], 0
        if (!R.zf) { pc = 0x9356c2; continue; } // 9355f4: jne 0x9356c2
        pc = 0x9355fa; continue;
      case 0x9355fa:
        R.ecx = (((R.m.u16(((R.edx + R.ecx * 2) | 0) >>> 0)) << 16 >> 16)) | 0; // 9355fa: movsx ecx, word ptr [edx + ecx*2]
        R.ecx = (R.sub((R.ecx >>> 0), (R.ebx >>> 0), 32)) | 0; // 9355fe: sub ecx, ebx
        if (!R.sf) { pc = 0x935604; continue; } // 935600: jns 0x935604
        pc = 0x935602; continue;
      case 0x935602:
        R.ecx = (R.neg((R.ecx >>> 0), 32)) | 0; // 935602: neg ecx
        pc = 0x935604; continue;
      case 0x935604:
        R.sub((R.ecx >>> 0), R.m.u32(((R.esp + 0x18) | 0) >>> 0), 32); // 935604: cmp ecx, dword ptr [esp + 0x18]
        if (!R.cL) { pc = 0x9356c2; continue; } // 935608: jge 0x9356c2
        pc = 0x93560e; continue;
      case 0x93560e:
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 93560e: mov ecx, dword ptr [esp + 0x1c]
        R.ecx = ((R.ecx & 0xffff00ff) | (((R.logic(((R.ecx >>> 8) & 0xff) | 0x4, 8)) & 0xff) << 8)) | 0; // 935612: or ch, 4
        R.m.w16(((R.edi + R.eax * 2) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 935615: mov word ptr [edi + eax*2], cx
        pc = 0x9356c2; continue; // 935619: jmp 0x9356c2
      case 0x93561e:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x4, 8); // 93561e: test bl, 4
        if (R.zf) { pc = 0x93566c; continue; } // 935621: je 0x93566c
        pc = 0x935623; continue;
      case 0x935623:
        R.sub(R.m.u8(((R.ecx + R.ebp) | 0) >>> 0), 0x0, 8); // 935623: cmp byte ptr [ecx + ebp], 0
        if (!R.zf) { pc = 0x935640; continue; } // 935627: jne 0x935640
        pc = 0x935629; continue;
      case 0x935629:
        R.edx = (R.m.u32(((R.esi + 0x12) | 0) >>> 0)) | 0; // 935629: mov edx, dword ptr [esi + 0x12]
        R.ecx = (((R.m.u16(((R.edx + R.ebp * 2) | 0) >>> 0)) << 16 >> 16)) | 0; // 93562c: movsx ecx, word ptr [edx + ebp*2]
        R.edx = (((R.m.u16(((R.edx + R.eax * 2) | 0) >>> 0)) << 16 >> 16)) | 0; // 935630: movsx edx, word ptr [edx + eax*2]
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 935634: sub ecx, edx
        if (!R.sf) { pc = 0x93563a; continue; } // 935636: jns 0x93563a
        pc = 0x935638; continue;
      case 0x935638:
        R.ecx = (R.neg((R.ecx >>> 0), 32)) | 0; // 935638: neg ecx
        pc = 0x93563a; continue;
      case 0x93563a:
        R.sub((R.ecx >>> 0), R.m.u32(((R.esp + 0x18) | 0) >>> 0), 32); // 93563a: cmp ecx, dword ptr [esp + 0x18]
        if (R.cL) { pc = 0x935665; continue; } // 93563e: jl 0x935665
        pc = 0x935640; continue;
      case 0x935640:
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 935640: mov ecx, dword ptr [esp + 0x14]
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 935644: mov edx, dword ptr [esp + 0x10]
        R.sub(R.m.u8(((R.ecx + R.edx) | 0) >>> 0), 0x0, 8); // 935648: cmp byte ptr [ecx + edx], 0
        if (!R.zf) { pc = 0x93566c; continue; } // 93564c: jne 0x93566c
        pc = 0x93564e; continue;
      case 0x93564e:
        R.edx = (R.m.u32(((R.esi + 0x12) | 0) >>> 0)) | 0; // 93564e: mov edx, dword ptr [esi + 0x12]
        R.ecx = (((R.m.u16(((R.edx + R.ecx * 2) | 0) >>> 0)) << 16 >> 16)) | 0; // 935651: movsx ecx, word ptr [edx + ecx*2]
        R.edx = (((R.m.u16(((R.edx + R.eax * 2) | 0) >>> 0)) << 16 >> 16)) | 0; // 935655: movsx edx, word ptr [edx + eax*2]
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 935659: sub ecx, edx
        if (!R.sf) { pc = 0x93565f; continue; } // 93565b: jns 0x93565f
        pc = 0x93565d; continue;
      case 0x93565d:
        R.ecx = (R.neg((R.ecx >>> 0), 32)) | 0; // 93565d: neg ecx
        pc = 0x93565f; continue;
      case 0x93565f:
        R.sub((R.ecx >>> 0), R.m.u32(((R.esp + 0x18) | 0) >>> 0), 32); // 93565f: cmp ecx, dword ptr [esp + 0x18]
        if (!R.cL) { pc = 0x93566c; continue; } // 935663: jge 0x93566c
        pc = 0x935665; continue;
      case 0x935665:
        R.ebx = ((R.ebx & 0xffff00ff) | (((R.logic(((R.ebx >>> 8) & 0xff) | 0x2, 8)) & 0xff) << 8)) | 0; // 935665: or bh, 2
        R.m.w16(((R.edi + R.eax * 2) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 935668: mov word ptr [edi + eax*2], bx
        pc = 0x93566c; continue;
      case 0x93566c:
        R.ebx = ((R.ebx & 0xffff0000) | (((R.m.u16(((R.edi + R.eax * 2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 93566c: mov bx, word ptr [edi + eax*2]
        R.logic(((R.ebx >>> 0) & 0xff) & 0x8, 8); // 935670: test bl, 8
        if (R.zf) { pc = 0x9356c2; continue; } // 935673: je 0x9356c2
        pc = 0x935675; continue;
      case 0x935675:
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 935675: mov ecx, dword ptr [esp + 0x10]
        R.sub(R.m.u8(((R.ecx + R.ebp) | 0) >>> 0), 0x0, 8); // 935679: cmp byte ptr [ecx + ebp], 0
        if (!R.zf) { pc = 0x935696; continue; } // 93567d: jne 0x935696
        pc = 0x93567f; continue;
      case 0x93567f:
        R.edx = (R.m.u32(((R.esi + 0x16) | 0) >>> 0)) | 0; // 93567f: mov edx, dword ptr [esi + 0x16]
        R.ecx = (((R.m.u16(((R.edx + R.ebp * 2) | 0) >>> 0)) << 16 >> 16)) | 0; // 935682: movsx ecx, word ptr [edx + ebp*2]
        R.edx = (((R.m.u16(((R.edx + R.eax * 2) | 0) >>> 0)) << 16 >> 16)) | 0; // 935686: movsx edx, word ptr [edx + eax*2]
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 93568a: sub ecx, edx
        if (!R.sf) { pc = 0x935690; continue; } // 93568c: jns 0x935690
        pc = 0x93568e; continue;
      case 0x93568e:
        R.ecx = (R.neg((R.ecx >>> 0), 32)) | 0; // 93568e: neg ecx
        pc = 0x935690; continue;
      case 0x935690:
        R.sub((R.ecx >>> 0), R.m.u32(((R.esp + 0x18) | 0) >>> 0), 32); // 935690: cmp ecx, dword ptr [esp + 0x18]
        if (R.cL) { pc = 0x9356bb; continue; } // 935694: jl 0x9356bb
        pc = 0x935696; continue;
      case 0x935696:
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 935696: mov ecx, dword ptr [esp + 0x14]
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 93569a: mov edx, dword ptr [esp + 0x10]
        R.sub(R.m.u8(((R.ecx + R.edx) | 0) >>> 0), 0x0, 8); // 93569e: cmp byte ptr [ecx + edx], 0
        if (!R.zf) { pc = 0x9356c2; continue; } // 9356a2: jne 0x9356c2
        pc = 0x9356a4; continue;
      case 0x9356a4:
        R.edx = (R.m.u32(((R.esi + 0x16) | 0) >>> 0)) | 0; // 9356a4: mov edx, dword ptr [esi + 0x16]
        R.ecx = (((R.m.u16(((R.edx + R.ecx * 2) | 0) >>> 0)) << 16 >> 16)) | 0; // 9356a7: movsx ecx, word ptr [edx + ecx*2]
        R.edx = (((R.m.u16(((R.edx + R.eax * 2) | 0) >>> 0)) << 16 >> 16)) | 0; // 9356ab: movsx edx, word ptr [edx + eax*2]
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 9356af: sub ecx, edx
        if (!R.sf) { pc = 0x9356b5; continue; } // 9356b1: jns 0x9356b5
        pc = 0x9356b3; continue;
      case 0x9356b3:
        R.ecx = (R.neg((R.ecx >>> 0), 32)) | 0; // 9356b3: neg ecx
        pc = 0x9356b5; continue;
      case 0x9356b5:
        R.sub((R.ecx >>> 0), R.m.u32(((R.esp + 0x18) | 0) >>> 0), 32); // 9356b5: cmp ecx, dword ptr [esp + 0x18]
        if (!R.cL) { pc = 0x9356c2; continue; } // 9356b9: jge 0x9356c2
        pc = 0x9356bb; continue;
      case 0x9356bb:
        R.ebx = ((R.ebx & 0xffff00ff) | (((R.logic(((R.ebx >>> 8) & 0xff) | 0x4, 8)) & 0xff) << 8)) | 0; // 9356bb: or bh, 4
        R.m.w16(((R.edi + R.eax * 2) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 9356be: mov word ptr [edi + eax*2], bx
        pc = 0x9356c2; continue;
      case 0x9356c2:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 9356c2: dec eax
        if (!R.sf) { pc = 0x93552c; continue; } // 9356c3: jns 0x93552c
        pc = 0x9356c9; continue;
      case 0x9356c9:
        R.eax = (R.m.u32(((R.esi + 0x28) | 0) >>> 0)) | 0; // 9356c9: mov eax, dword ptr [esi + 0x28]
        R.ecx = (R.m.u32(((R.esi + 0x1c) | 0) >>> 0)) | 0; // 9356cc: mov ecx, dword ptr [esi + 0x1c]
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.eax >>> 0)); // 9356cf: mov dword ptr [esp + 0x24], eax
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ecx >>> 0)); // 9356d3: mov dword ptr [esp + 0x1c], ecx
        R.eax = (((R.m.u16(((R.esi + 0x29c) | 0) >>> 0)) << 16 >> 16)) | 0; // 9356d7: movsx eax, word ptr [esi + 0x29c]
        R.edx = R.eax < 0 ? -1 : 0; // 9356de: cdq 
        R.edx = (R.logic((R.edx >>> 0) & 0xff, 32)) | 0; // 9356df: and edx, 0xff
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, 0x0); // 9356e5: mov dword ptr [esp + 0x30], 0
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 9356ed: add eax, edx
        R.ebp = (0x1) | 0; // 9356ef: mov ebp, 1
        R.eax = (R.sar((R.eax >>> 0), 0x8, 32)) | 0; // 9356f4: sar eax, 8
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, (R.eax >>> 0)); // 9356f7: mov dword ptr [esp + 0x44], eax
        if (!R.zf) { pc = 0x935701; continue; } // 9356fb: jne 0x935701
        pc = 0x9356fd; continue;
      case 0x9356fd:
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, (R.ebp >>> 0)); // 9356fd: mov dword ptr [esp + 0x44], ebp
        pc = 0x935701; continue;
      case 0x935701:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 935701: xor eax, eax
        R.sub(R.m.u16(((R.esi + 0x4) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16); // 935703: cmp word ptr [esi + 4], ax
        R.m.w32(((R.esp + 0x54) | 0) >>> 0, (R.eax >>> 0)); // 935707: mov dword ptr [esp + 0x54], eax
        if (R.cLE) { pc = 0x935b82; continue; } // 93570b: jle 0x935b82
        pc = 0x935711; continue;
      case 0x935711:
        R.ecx = (R.m.u32(((R.esi + 0x6) | 0) >>> 0)) | 0; // 935711: mov ecx, dword ptr [esi + 6]
        R.edx = (R.m.u32(((R.esi + 0xa) | 0) >>> 0)) | 0; // 935714: mov edx, dword ptr [esi + 0xa]
        R.ecx = (((R.m.u16(((R.ecx + R.eax * 2) | 0) >>> 0)) << 16 >> 16)) | 0; // 935717: movsx ecx, word ptr [ecx + eax*2]
        R.edx = (((R.m.u16(((R.edx + R.eax * 2) | 0) >>> 0)) << 16 >> 16)) | 0; // 93571b: movsx edx, word ptr [edx + eax*2]
        R.eax = (((R.ecx + 0x1) | 0)) | 0; // 93571f: lea eax, [ecx + 1]
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.edx >>> 0)); // 935722: mov dword ptr [esp + 0x2c], edx
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 935726: cmp edx, eax
        R.m.w32(((R.esp + 0x58) | 0) >>> 0, (R.ecx >>> 0)); // 935728: mov dword ptr [esp + 0x58], ecx
        if (R.cLE) { pc = 0x935b68; continue; } // 93572c: jle 0x935b68
        pc = 0x935732; continue;
      case 0x935732:
        R.eax = (R.m.u32(((R.esi + 0x20) | 0) >>> 0)) | 0; // 935732: mov eax, dword ptr [esi + 0x20]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 935735: cmp ecx, edx
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, 0x0); // 935737: mov dword ptr [esp + 0x28], 0
        R.eax = (((R.m.u16(((R.eax + R.ecx * 2) | 0) >>> 0)) << 16 >> 16)) | 0; // 93573f: movsx eax, word ptr [eax + ecx*2]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 935743: mov dword ptr [esp + 0x14], eax
        if (!R.cLE) { pc = 0x93586d; continue; } // 935747: jg 0x93586d
        pc = 0x93574d; continue;
      case 0x93574d:
        R.edx = (R.m.u32(((R.esi + 0x12) | 0) >>> 0)) | 0; // 93574d: mov edx, dword ptr [esi + 0x12]
        R.ebx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 935750: mov ebx, dword ptr [esp + 0x1c]
        R.edi = (((R.eax + R.eax) | 0)) | 0; // 935754: lea edi, [eax + eax]
        R.eax = ((R.edx >>> 0)) | 0; // 935757: mov eax, edx
        R.eax = (R.neg((R.eax >>> 0), 32)) | 0; // 935759: neg eax
        R.ebx = (R.add((R.ebx >>> 0), (R.eax >>> 0), 32)) | 0; // 93575b: add ebx, eax
        R.ebp = (((R.edx + R.ecx * 2) | 0)) | 0; // 93575d: lea ebp, [edx + ecx*2]
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.ebx >>> 0)); // 935760: mov dword ptr [esp + 0x3c], ebx
        R.ebx = (R.m.u32(((R.esi + 0x16) | 0) >>> 0)) | 0; // 935764: mov ebx, dword ptr [esi + 0x16]
        R.ebx = (R.sub((R.ebx >>> 0), (R.edx >>> 0), 32)) | 0; // 935767: sub ebx, edx
        R.edx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 935769: mov edx, dword ptr [esp + 0x24]
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 93576d: add eax, edx
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, (R.ebp >>> 0)); // 93576f: mov dword ptr [esp + 0x38], ebp
        R.m.w32(((R.esp + 0x40) | 0) >>> 0, (R.ebx >>> 0)); // 935773: mov dword ptr [esp + 0x40], ebx
        R.m.w32(((R.esp + 0x4c) | 0) >>> 0, (R.eax >>> 0)); // 935777: mov dword ptr [esp + 0x4c], eax
        pc = 0x93577b; continue;
      case 0x93577b:
        R.eax = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 93577b: mov eax, dword ptr [esp + 0x3c]
        R.edx = (((R.m.u16(((R.eax + R.ebp) | 0) >>> 0)) << 16 >> 16)) | 0; // 93577f: movsx edx, word ptr [eax + ebp]
        R.eax = (((R.m.u16(((R.ebp) | 0) >>> 0)) << 16 >> 16)) | 0; // 935783: movsx eax, word ptr [ebp]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edx >>> 0)); // 935787: mov dword ptr [esp + 0x18], edx
        R.edx = (R.m.u32(((R.esi + 0x12) | 0) >>> 0)) | 0; // 93578b: mov edx, dword ptr [esi + 0x12]
        R.ebx = (((R.m.u16(((R.edx + R.edi) | 0) >>> 0)) << 16 >> 16)) | 0; // 93578e: movsx ebx, word ptr [edx + edi]
        R.edx = ((R.eax >>> 0)) | 0; // 935792: mov edx, eax
        R.edx = (R.sub((R.edx >>> 0), (R.ebx >>> 0), 32)) | 0; // 935794: sub edx, ebx
        R.ebx = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 935796: mov ebx, dword ptr [esp + 0x40]
        R.ebp = (((R.m.u16(((R.ebx + R.ebp) | 0) >>> 0)) << 16 >> 16)) | 0; // 93579a: movsx ebp, word ptr [ebx + ebp]
        R.ebx = (R.m.u32(((R.esi + 0x16) | 0) >>> 0)) | 0; // 93579e: mov ebx, dword ptr [esi + 0x16]
        R.m.w32(((R.esp + 0x50) | 0) >>> 0, (R.ebp >>> 0)); // 9357a1: mov dword ptr [esp + 0x50], ebp
        R.ebx = (((R.m.u16(((R.ebx + R.edi) | 0) >>> 0)) << 16 >> 16)) | 0; // 9357a5: movsx ebx, word ptr [ebx + edi]
        R.edi = ((R.ebp >>> 0)) | 0; // 9357a9: mov edi, ebp
        R.ebp = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 9357ab: mov ebp, dword ptr [esp + 0x18]
        R.edi = (R.sub((R.edi >>> 0), (R.ebx >>> 0), 32)) | 0; // 9357af: sub edi, ebx
        R.ebx = (R.m.u32(((R.esi + 0x12) | 0) >>> 0)) | 0; // 9357b1: mov ebx, dword ptr [esi + 0x12]
        R.ebx = (((R.m.u16(((R.ebx + R.ebp * 2) | 0) >>> 0)) << 16 >> 16)) | 0; // 9357b4: movsx ebx, word ptr [ebx + ebp*2]
        R.ebx = (R.sub((R.ebx >>> 0), (R.eax >>> 0), 32)) | 0; // 9357b8: sub ebx, eax
        R.eax = (R.m.u32(((R.esi + 0x16) | 0) >>> 0)) | 0; // 9357ba: mov eax, dword ptr [esi + 0x16]
        R.eax = (((R.m.u16(((R.eax + R.ebp * 2) | 0) >>> 0)) << 16 >> 16)) | 0; // 9357bd: movsx eax, word ptr [eax + ebp*2]
        R.ebp = (R.m.u32(((R.esp + 0x50) | 0) >>> 0)) | 0; // 9357c1: mov ebp, dword ptr [esp + 0x50]
        R.eax = (R.sub((R.eax >>> 0), (R.ebp >>> 0), 32)) | 0; // 9357c5: sub eax, ebp
        R.ebp = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 9357c7: mov ebp, dword ptr [esp + 0x38]
        R.m.w32(((R.esp + 0x48) | 0) >>> 0, (R.eax >>> 0)); // 9357cb: mov dword ptr [esp + 0x48], eax
        R.eax = (R.m.u32(((R.esp + 0x4c) | 0) >>> 0)) | 0; // 9357cf: mov eax, dword ptr [esp + 0x4c]
        R.logic(R.m.u8(((R.eax + R.ebp + 0x1) | 0) >>> 0) & 0x1, 8); // 9357d3: test byte ptr [eax + ebp + 1], 1
        if (!R.zf) { pc = 0x935853; continue; } // 9357d8: jne 0x935853
        pc = 0x9357da; continue;
      case 0x9357da:
        R.eax = (R.m.u32(((R.esp + 0x48) | 0) >>> 0)) | 0; // 9357da: mov eax, dword ptr [esp + 0x48]
        R.ebp = ((R.ebx >>> 0)) | 0; // 9357de: mov ebp, ebx
        { const p = BigInt((((R.edi >>> 0)) | 0)) * BigInt((((R.ebp >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.ebp = (Number(BigInt.asIntN(32, p))) | 0; } // 9357e0: imul ebp, edi
        { const p = BigInt((((R.edx >>> 0)) | 0)) * BigInt((((R.eax >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.eax = (Number(BigInt.asIntN(32, p))) | 0; } // 9357e3: imul eax, edx
        R.eax = (R.sub((R.eax >>> 0), (R.ebp >>> 0), 32)) | 0; // 9357e6: sub eax, ebp
        R.ebp = (R.m.u32(((R.esp + 0x48) | 0) >>> 0)) | 0; // 9357e8: mov ebp, dword ptr [esp + 0x48]
        R.edx = (R.add((R.edx >>> 0), (R.ebx >>> 0), 32)) | 0; // 9357ec: add edx, ebx
        R.edi = (R.add((R.edi >>> 0), (R.ebp >>> 0), 32)) | 0; // 9357ee: add edi, ebp
        R.logic(((R.edx >>> 0) & 0xffff) & ((R.edx >>> 0) & 0xffff), 16); // 9357f0: test dx, dx
        if (!R.cL) { pc = 0x9357f7; continue; } // 9357f3: jge 0x9357f7
        pc = 0x9357f5; continue;
      case 0x9357f5:
        R.edx = (R.neg((R.edx >>> 0), 32)) | 0; // 9357f5: neg edx
        pc = 0x9357f7; continue;
      case 0x9357f7:
        R.logic(((R.edi >>> 0) & 0xffff) & ((R.edi >>> 0) & 0xffff), 16); // 9357f7: test di, di
        if (!R.cL) { pc = 0x9357fe; continue; } // 9357fa: jge 0x9357fe
        pc = 0x9357fc; continue;
      case 0x9357fc:
        R.edi = (R.neg((R.edi >>> 0), 32)) | 0; // 9357fc: neg edi
        pc = 0x9357fe; continue;
      case 0x9357fe:
        R.sub(((R.edx >>> 0) & 0xffff), ((R.edi >>> 0) & 0xffff), 16); // 9357fe: cmp dx, di
        if (R.cLE) { pc = 0x93580d; continue; } // 935801: jle 0x93580d
        pc = 0x935803; continue;
      case 0x935803:
        R.ebp = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 935803: movsx ebp, di
        R.ebp = (R.sar((R.ebp >>> 0), 0x1, 32)) | 0; // 935806: sar ebp, 1
        R.edx = (((((R.edx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 935808: movsx edx, dx
        pc = 0x935815; continue; // 93580b: jmp 0x935815
      case 0x93580d:
        R.ebp = (((((R.edx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 93580d: movsx ebp, dx
        R.ebp = (R.sar((R.ebp >>> 0), 0x1, 32)) | 0; // 935810: sar ebp, 1
        R.edx = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 935812: movsx edx, di
        pc = 0x935815; continue;
      case 0x935815:
        R.ebp = (R.add((R.ebp >>> 0), (R.edx >>> 0), 32)) | 0; // 935815: add ebp, edx
        R.edi = (((((R.ebp >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 935817: movsx edi, bp
        R.edx = R.eax < 0 ? -1 : 0; // 93581a: cdq 
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 93581b: inc edi
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.edi >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 93581c: idiv edi
        R.edx = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 93581e: mov edx, dword ptr [esp + 0x44]
        R.edi = ((R.edx >>> 0)) | 0; // 935822: mov edi, edx
        R.edi = (R.neg((R.edi >>> 0), 32)) | 0; // 935824: neg edi
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 935826: cmp eax, edi
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.eax >>> 0)); // 935828: mov dword ptr [esp + 0x28], eax
        if (R.cL) { pc = 0x935859; continue; } // 93582c: jl 0x935859
        pc = 0x93582e; continue;
      case 0x93582e:
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 93582e: cmp eax, edx
        if (!R.cLE) { pc = 0x935859; continue; } // 935830: jg 0x935859
        pc = 0x935832; continue;
      case 0x935832:
        R.ebp = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 935832: mov ebp, dword ptr [esp + 0x38]
        pc = 0x935836; continue;
      case 0x935836:
        R.edx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 935836: mov edx, dword ptr [esp + 0x2c]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 93583a: mov dword ptr [esp + 0x14], ecx
        R.edi = (((R.ecx + R.ecx) | 0)) | 0; // 93583e: lea edi, [ecx + ecx]
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 935841: inc ecx
        R.ebp = (R.add((R.ebp >>> 0), 0x2, 32)) | 0; // 935842: add ebp, 2
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 935845: cmp ecx, edx
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, (R.ebp >>> 0)); // 935847: mov dword ptr [esp + 0x38], ebp
        if (R.cLE) { pc = 0x93577b; continue; } // 93584b: jle 0x93577b
        pc = 0x935851; continue;
      case 0x935851:
        pc = 0x93585d; continue; // 935851: jmp 0x93585d
      case 0x935853:
        R.eax = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 935853: mov eax, dword ptr [esp + 0x28]
        pc = 0x935836; continue; // 935857: jmp 0x935836
      case 0x935859:
        R.edx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 935859: mov edx, dword ptr [esp + 0x2c]
        pc = 0x93585d; continue;
      case 0x93585d:
        R.edi = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 93585d: mov edi, dword ptr [esp + 0x20]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 935861: test eax, eax
        if (!R.zf) { pc = 0x935979; continue; } // 935863: jne 0x935979
        pc = 0x935869; continue;
      case 0x935869:
        R.ecx = (R.m.u32(((R.esp + 0x58) | 0) >>> 0)) | 0; // 935869: mov ecx, dword ptr [esp + 0x58]
        pc = 0x93586d; continue;
      case 0x93586d:
        R.eax = (R.m.u32(((R.esi + 0x20) | 0) >>> 0)) | 0; // 93586d: mov eax, dword ptr [esi + 0x20]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 935870: cmp ecx, edx
        R.eax = (((R.m.u16(((R.eax + R.ecx * 2) | 0) >>> 0)) << 16 >> 16)) | 0; // 935872: movsx eax, word ptr [eax + ecx*2]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 935876: mov dword ptr [esp + 0x14], eax
        if (!R.cLE) { pc = 0x935b68; continue; } // 93587a: jg 0x935b68
        pc = 0x935880; continue;
      case 0x935880:
        R.edi = (R.m.u32(((R.esi + 0x12) | 0) >>> 0)) | 0; // 935880: mov edi, dword ptr [esi + 0x12]
        R.ebx = (R.m.u32(((R.esi + 0x16) | 0) >>> 0)) | 0; // 935883: mov ebx, dword ptr [esi + 0x16]
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 935886: mov edx, dword ptr [esp + 0x1c]
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.ebx >>> 0)); // 93588a: mov dword ptr [esp + 0x28], ebx
        R.esi = (((R.eax + R.eax) | 0)) | 0; // 93588e: lea esi, [eax + eax]
        R.edx = (R.sub((R.edx >>> 0), (R.edi >>> 0), 32)) | 0; // 935891: sub edx, edi
        R.eax = (((R.edi + R.ecx * 2) | 0)) | 0; // 935893: lea eax, [edi + ecx*2]
        R.ebx = (R.sub((R.ebx >>> 0), (R.edi >>> 0), 32)) | 0; // 935896: sub ebx, edi
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, (R.edi >>> 0)); // 935898: mov dword ptr [esp + 0x38], edi
        R.m.w32(((R.esp + 0x4c) | 0) >>> 0, (R.esi >>> 0)); // 93589c: mov dword ptr [esp + 0x4c], esi
        R.m.w32(((R.esp + 0x50) | 0) >>> 0, (R.eax >>> 0)); // 9358a0: mov dword ptr [esp + 0x50], eax
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.edx >>> 0)); // 9358a4: mov dword ptr [esp + 0x3c], edx
        R.m.w32(((R.esp + 0x40) | 0) >>> 0, (R.ebx >>> 0)); // 9358a8: mov dword ptr [esp + 0x40], ebx
        pc = 0x9358b6; continue; // 9358ac: jmp 0x9358b6
      case 0x9358ae:
        R.edx = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 9358ae: mov edx, dword ptr [esp + 0x3c]
        R.edi = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 9358b2: mov edi, dword ptr [esp + 0x38]
        pc = 0x9358b6; continue;
      case 0x9358b6:
        R.ebp = (((R.m.u16(((R.eax) | 0) >>> 0)) << 16 >> 16)) | 0; // 9358b6: movsx ebp, word ptr [eax]
        R.esi = (((R.m.u16(((R.esi + R.edi) | 0) >>> 0)) << 16 >> 16)) | 0; // 9358b9: movsx esi, word ptr [esi + edi]
        R.ebx = (((R.m.u16(((R.eax + R.edx) | 0) >>> 0)) << 16 >> 16)) | 0; // 9358bd: movsx ebx, word ptr [eax + edx]
        R.edx = ((R.ebp >>> 0)) | 0; // 9358c1: mov edx, ebp
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ebx >>> 0)); // 9358c3: mov dword ptr [esp + 0x18], ebx
        R.edx = (R.sub((R.edx >>> 0), (R.esi >>> 0), 32)) | 0; // 9358c7: sub edx, esi
        R.esi = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 9358c9: mov esi, dword ptr [esp + 0x40]
        R.edi = (((R.m.u16(((R.edi + R.ebx * 2) | 0) >>> 0)) << 16 >> 16)) | 0; // 9358cd: movsx edi, word ptr [edi + ebx*2]
        R.eax = (((R.m.u16(((R.eax + R.esi) | 0) >>> 0)) << 16 >> 16)) | 0; // 9358d1: movsx eax, word ptr [eax + esi]
        R.esi = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 9358d5: mov esi, dword ptr [esp + 0x28]
        R.m.w32(((R.esp + 0x48) | 0) >>> 0, (R.eax >>> 0)); // 9358d9: mov dword ptr [esp + 0x48], eax
        R.eax = (R.m.u32(((R.esp + 0x4c) | 0) >>> 0)) | 0; // 9358dd: mov eax, dword ptr [esp + 0x4c]
        R.edi = (R.sub((R.edi >>> 0), (R.ebp >>> 0), 32)) | 0; // 9358e1: sub edi, ebp
        R.ebp = (R.m.u32(((R.esp + 0x48) | 0) >>> 0)) | 0; // 9358e3: mov ebp, dword ptr [esp + 0x48]
        R.eax = (((R.m.u16(((R.eax + R.esi) | 0) >>> 0)) << 16 >> 16)) | 0; // 9358e7: movsx eax, word ptr [eax + esi]
        R.esi = (R.m.u32(((R.esp + 0x48) | 0) >>> 0)) | 0; // 9358eb: mov esi, dword ptr [esp + 0x48]
        R.esi = (R.sub((R.esi >>> 0), (R.eax >>> 0), 32)) | 0; // 9358ef: sub esi, eax
        R.eax = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 9358f1: mov eax, dword ptr [esp + 0x28]
        R.ebx = (((R.m.u16(((R.eax + R.ebx * 2) | 0) >>> 0)) << 16 >> 16)) | 0; // 9358f5: movsx ebx, word ptr [eax + ebx*2]
        R.ebx = (R.sub((R.ebx >>> 0), (R.ebp >>> 0), 32)) | 0; // 9358f9: sub ebx, ebp
        R.ebp = ((R.edi >>> 0)) | 0; // 9358fb: mov ebp, edi
        R.eax = ((R.ebx >>> 0)) | 0; // 9358fd: mov eax, ebx
        { const p = BigInt((((R.esi >>> 0)) | 0)) * BigInt((((R.ebp >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.ebp = (Number(BigInt.asIntN(32, p))) | 0; } // 9358ff: imul ebp, esi
        { const p = BigInt((((R.edx >>> 0)) | 0)) * BigInt((((R.eax >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.eax = (Number(BigInt.asIntN(32, p))) | 0; } // 935902: imul eax, edx
        R.edx = (R.add((R.edx >>> 0), (R.edi >>> 0), 32)) | 0; // 935905: add edx, edi
        R.eax = (R.sub((R.eax >>> 0), (R.ebp >>> 0), 32)) | 0; // 935907: sub eax, ebp
        R.esi = (R.add((R.esi >>> 0), (R.ebx >>> 0), 32)) | 0; // 935909: add esi, ebx
        R.logic(((R.edx >>> 0) & 0xffff) & ((R.edx >>> 0) & 0xffff), 16); // 93590b: test dx, dx
        if (!R.cL) { pc = 0x935912; continue; } // 93590e: jge 0x935912
        pc = 0x935910; continue;
      case 0x935910:
        R.edx = (R.neg((R.edx >>> 0), 32)) | 0; // 935910: neg edx
        pc = 0x935912; continue;
      case 0x935912:
        R.logic(((R.esi >>> 0) & 0xffff) & ((R.esi >>> 0) & 0xffff), 16); // 935912: test si, si
        if (!R.cL) { pc = 0x935919; continue; } // 935915: jge 0x935919
        pc = 0x935917; continue;
      case 0x935917:
        R.esi = (R.neg((R.esi >>> 0), 32)) | 0; // 935917: neg esi
        pc = 0x935919; continue;
      case 0x935919:
        R.sub(((R.edx >>> 0) & 0xffff), ((R.esi >>> 0) & 0xffff), 16); // 935919: cmp dx, si
        if (R.cLE) { pc = 0x935928; continue; } // 93591c: jle 0x935928
        pc = 0x93591e; continue;
      case 0x93591e:
        R.edi = (((((R.esi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 93591e: movsx edi, si
        R.edi = (R.sar((R.edi >>> 0), 0x1, 32)) | 0; // 935921: sar edi, 1
        R.edx = (((((R.edx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 935923: movsx edx, dx
        pc = 0x935930; continue; // 935926: jmp 0x935930
      case 0x935928:
        R.edi = (((((R.edx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 935928: movsx edi, dx
        R.edi = (R.sar((R.edi >>> 0), 0x1, 32)) | 0; // 93592b: sar edi, 1
        R.edx = (((((R.esi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 93592d: movsx edx, si
        pc = 0x935930; continue;
      case 0x935930:
        R.edi = (R.add((R.edi >>> 0), (R.edx >>> 0), 32)) | 0; // 935930: add edi, edx
        R.esi = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 935932: movsx esi, di
        R.edx = R.eax < 0 ? -1 : 0; // 935935: cdq 
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 935936: inc esi
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.esi >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 935937: idiv esi
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 935939: test eax, eax
        if (!R.zf) { pc = 0x93596d; continue; } // 93593b: jne 0x93596d
        pc = 0x93593d; continue;
      case 0x93593d:
        R.eax = (R.m.u32(((R.esp + 0x50) | 0) >>> 0)) | 0; // 93593d: mov eax, dword ptr [esp + 0x50]
        R.edx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 935941: mov edx, dword ptr [esp + 0x2c]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 935945: mov dword ptr [esp + 0x14], ecx
        R.esi = (((R.ecx + R.ecx) | 0)) | 0; // 935949: lea esi, [ecx + ecx]
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 93594c: inc ecx
        R.eax = (R.add((R.eax >>> 0), 0x2, 32)) | 0; // 93594d: add eax, 2
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 935950: cmp ecx, edx
        R.m.w32(((R.esp + 0x4c) | 0) >>> 0, (R.esi >>> 0)); // 935952: mov dword ptr [esp + 0x4c], esi
        R.m.w32(((R.esp + 0x50) | 0) >>> 0, (R.eax >>> 0)); // 935956: mov dword ptr [esp + 0x50], eax
        if (R.cLE) { pc = 0x9358ae; continue; } // 93595a: jle 0x9358ae
        pc = 0x935960; continue;
      case 0x935960:
        R.edi = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 935960: mov edi, dword ptr [esp + 0x20]
        R.esi = (R.m.u32(((R.esp + 0x60) | 0) >>> 0)) | 0; // 935964: mov esi, dword ptr [esp + 0x60]
        pc = 0x935b68; continue; // 935968: jmp 0x935b68
      case 0x93596d:
        R.edx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 93596d: mov edx, dword ptr [esp + 0x2c]
        R.edi = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 935971: mov edi, dword ptr [esp + 0x20]
        R.esi = (R.m.u32(((R.esp + 0x60) | 0) >>> 0)) | 0; // 935975: mov esi, dword ptr [esp + 0x60]
        pc = 0x935979; continue;
      case 0x935979:
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 935979: cmp ecx, edx
        if (!R.cLE) { pc = 0x935b68; continue; } // 93597b: jg 0x935b68
        pc = 0x935981; continue;
      case 0x935981:
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 935981: mov edx, dword ptr [esp + 0x14]
        R.m.w32(((R.esp + 0x4c) | 0) >>> 0, (R.ecx >>> 0)); // 935985: mov dword ptr [esp + 0x4c], ecx
        R.m.w32(((R.esp + 0x50) | 0) >>> 0, (R.edx >>> 0)); // 935989: mov dword ptr [esp + 0x50], edx
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 93598d: mov edx, dword ptr [esp + 0x18]
        R.m.w32(((R.esp + 0x48) | 0) >>> 0, (R.edx >>> 0)); // 935991: mov dword ptr [esp + 0x48], edx
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 935995: xor edx, edx
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 935997: test eax, eax
        R.edx = ((R.edx & 0xffffff00) | (((R.cL ? 1 : 0) & 0xff) << 0)) | 0; // 935999: setl dl
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 93599c: dec edx
        R.m.w32(((R.esp + 0x40) | 0) >>> 0, (R.eax >>> 0)); // 93599d: mov dword ptr [esp + 0x40], eax
        R.edx = (R.logic((R.edx >>> 0) & 0x2, 32)) | 0; // 9359a1: and edx, 2
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.ecx >>> 0)); // 9359a4: mov dword ptr [esp + 0x2c], ecx
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 9359a8: dec edx
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.edx >>> 0)); // 9359a9: mov dword ptr [esp + 0x3c], edx
        pc = 0x9359ad; continue;
      case 0x9359ad:
        R.eax = (R.m.u32(((R.esi + 0x20) | 0) >>> 0)) | 0; // 9359ad: mov eax, dword ptr [esi + 0x20]
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 9359b0: mov edx, dword ptr [esp + 0x1c]
        R.edi = (((R.m.u16(((R.eax + R.ecx * 2) | 0) >>> 0)) << 16 >> 16)) | 0; // 9359b4: movsx edi, word ptr [eax + ecx*2]
        R.eax = (R.m.u32(((R.esi + 0x12) | 0) >>> 0)) | 0; // 9359b8: mov eax, dword ptr [esi + 0x12]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edi >>> 0)); // 9359bb: mov dword ptr [esp + 0x14], edi
        R.ebp = (((R.m.u16(((R.edx + R.ecx * 2) | 0) >>> 0)) << 16 >> 16)) | 0; // 9359bf: movsx ebp, word ptr [edx + ecx*2]
        R.edx = (((R.m.u16(((R.eax + R.ecx * 2) | 0) >>> 0)) << 16 >> 16)) | 0; // 9359c3: movsx edx, word ptr [eax + ecx*2]
        R.ebx = (((R.m.u16(((R.eax + R.edi * 2) | 0) >>> 0)) << 16 >> 16)) | 0; // 9359c7: movsx ebx, word ptr [eax + edi*2]
        R.m.w32(((R.esp + 0x58) | 0) >>> 0, (R.edx >>> 0)); // 9359cb: mov dword ptr [esp + 0x58], edx
        R.edx = (R.sub((R.edx >>> 0), (R.ebx >>> 0), 32)) | 0; // 9359cf: sub edx, ebx
        R.ebx = (R.m.u32(((R.esi + 0x16) | 0) >>> 0)) | 0; // 9359d1: mov ebx, dword ptr [esi + 0x16]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ebp >>> 0)); // 9359d4: mov dword ptr [esp + 0x18], ebp
        R.esi = (((R.m.u16(((R.ebx + R.ecx * 2) | 0) >>> 0)) << 16 >> 16)) | 0; // 9359d8: movsx esi, word ptr [ebx + ecx*2]
        R.edi = (((R.m.u16(((R.ebx + R.edi * 2) | 0) >>> 0)) << 16 >> 16)) | 0; // 9359dc: movsx edi, word ptr [ebx + edi*2]
        R.ebx = (((R.m.u16(((R.ebx + R.ebp * 2) | 0) >>> 0)) << 16 >> 16)) | 0; // 9359e0: movsx ebx, word ptr [ebx + ebp*2]
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, (R.esi >>> 0)); // 9359e4: mov dword ptr [esp + 0x38], esi
        R.esi = (R.sub((R.esi >>> 0), (R.edi >>> 0), 32)) | 0; // 9359e8: sub esi, edi
        R.edi = (((R.m.u16(((R.eax + R.ebp * 2) | 0) >>> 0)) << 16 >> 16)) | 0; // 9359ea: movsx edi, word ptr [eax + ebp*2]
        R.eax = (R.m.u32(((R.esp + 0x58) | 0) >>> 0)) | 0; // 9359ee: mov eax, dword ptr [esp + 0x58]
        R.ebp = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 9359f2: mov ebp, dword ptr [esp + 0x38]
        R.edi = (R.sub((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 9359f6: sub edi, eax
        R.ebx = (R.sub((R.ebx >>> 0), (R.ebp >>> 0), 32)) | 0; // 9359f8: sub ebx, ebp
        R.ebp = ((R.edi >>> 0)) | 0; // 9359fa: mov ebp, edi
        R.eax = ((R.ebx >>> 0)) | 0; // 9359fc: mov eax, ebx
        { const p = BigInt((((R.esi >>> 0)) | 0)) * BigInt((((R.ebp >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.ebp = (Number(BigInt.asIntN(32, p))) | 0; } // 9359fe: imul ebp, esi
        { const p = BigInt((((R.edx >>> 0)) | 0)) * BigInt((((R.eax >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.eax = (Number(BigInt.asIntN(32, p))) | 0; } // 935a01: imul eax, edx
        R.edx = (R.add((R.edx >>> 0), (R.edi >>> 0), 32)) | 0; // 935a04: add edx, edi
        R.eax = (R.sub((R.eax >>> 0), (R.ebp >>> 0), 32)) | 0; // 935a06: sub eax, ebp
        R.esi = (R.add((R.esi >>> 0), (R.ebx >>> 0), 32)) | 0; // 935a08: add esi, ebx
        R.logic(((R.edx >>> 0) & 0xffff) & ((R.edx >>> 0) & 0xffff), 16); // 935a0a: test dx, dx
        if (!R.cL) { pc = 0x935a11; continue; } // 935a0d: jge 0x935a11
        pc = 0x935a0f; continue;
      case 0x935a0f:
        R.edx = (R.neg((R.edx >>> 0), 32)) | 0; // 935a0f: neg edx
        pc = 0x935a11; continue;
      case 0x935a11:
        R.logic(((R.esi >>> 0) & 0xffff) & ((R.esi >>> 0) & 0xffff), 16); // 935a11: test si, si
        if (!R.cL) { pc = 0x935a18; continue; } // 935a14: jge 0x935a18
        pc = 0x935a16; continue;
      case 0x935a16:
        R.esi = (R.neg((R.esi >>> 0), 32)) | 0; // 935a16: neg esi
        pc = 0x935a18; continue;
      case 0x935a18:
        R.sub(((R.edx >>> 0) & 0xffff), ((R.esi >>> 0) & 0xffff), 16); // 935a18: cmp dx, si
        if (R.cLE) { pc = 0x935a27; continue; } // 935a1b: jle 0x935a27
        pc = 0x935a1d; continue;
      case 0x935a1d:
        R.edi = (((((R.esi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 935a1d: movsx edi, si
        R.edi = (R.sar((R.edi >>> 0), 0x1, 32)) | 0; // 935a20: sar edi, 1
        R.edx = (((((R.edx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 935a22: movsx edx, dx
        pc = 0x935a2f; continue; // 935a25: jmp 0x935a2f
      case 0x935a27:
        R.edi = (((((R.edx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 935a27: movsx edi, dx
        R.edi = (R.sar((R.edi >>> 0), 0x1, 32)) | 0; // 935a2a: sar edi, 1
        R.edx = (((((R.esi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 935a2c: movsx edx, si
        pc = 0x935a2f; continue;
      case 0x935a2f:
        R.edi = (R.add((R.edi >>> 0), (R.edx >>> 0), 32)) | 0; // 935a2f: add edi, edx
        R.esi = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 935a31: movsx esi, di
        R.edx = R.eax < 0 ? -1 : 0; // 935a34: cdq 
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 935a35: inc esi
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.esi >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 935a36: idiv esi
        R.ebp = ((R.eax >>> 0)) | 0; // 935a38: mov ebp, eax
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 935a3a: xor eax, eax
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 935a3c: test ebp, ebp
        R.eax = ((R.eax & 0xffffff00) | (((R.cL ? 1 : 0) & 0xff) << 0)) | 0; // 935a3e: setl al
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 935a41: dec eax
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.ebp >>> 0)); // 935a42: mov dword ptr [esp + 0x28], ebp
        R.eax = (R.logic((R.eax >>> 0) & 0x2, 32)) | 0; // 935a46: and eax, 2
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 935a49: dec eax
        R.esi = ((R.eax >>> 0)) | 0; // 935a4a: mov esi, eax
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 935a4c: test ebp, ebp
        R.m.w32(((R.esp + 0x58) | 0) >>> 0, (R.esi >>> 0)); // 935a4e: mov dword ptr [esp + 0x58], esi
        if (R.zf) { pc = 0x935b26; continue; } // 935a52: je 0x935b26
        pc = 0x935a58; continue;
      case 0x935a58:
        R.edx = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 935a58: mov edx, dword ptr [esp + 0x44]
        R.eax = ((R.edx >>> 0)) | 0; // 935a5c: mov eax, edx
        R.eax = (R.neg((R.eax >>> 0), 32)) | 0; // 935a5e: neg eax
        R.sub((R.ebp >>> 0), (R.eax >>> 0), 32); // 935a60: cmp ebp, eax
        if (R.cL) { pc = 0x935a6c; continue; } // 935a62: jl 0x935a6c
        pc = 0x935a64; continue;
      case 0x935a64:
        R.sub((R.ebp >>> 0), (R.edx >>> 0), 32); // 935a64: cmp ebp, edx
        if (R.cLE) { pc = 0x935b26; continue; } // 935a66: jle 0x935b26
        pc = 0x935a6c; continue;
      case 0x935a6c:
        R.sub((R.esi >>> 0), R.m.u32(((R.esp + 0x3c) | 0) >>> 0), 32); // 935a6c: cmp esi, dword ptr [esp + 0x3c]
        if (R.zf) { pc = 0x935b00; continue; } // 935a70: je 0x935b00
        pc = 0x935a76; continue;
      case 0x935a76:
        R.esi = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 935a76: mov esi, dword ptr [esp + 0x40]
        R.sub((R.esi >>> 0), (R.eax >>> 0), 32); // 935a7a: cmp esi, eax
        if (R.cL) { pc = 0x935a82; continue; } // 935a7c: jl 0x935a82
        pc = 0x935a7e; continue;
      case 0x935a7e:
        R.sub((R.esi >>> 0), (R.edx >>> 0), 32); // 935a7e: cmp esi, edx
        if (R.cLE) { pc = 0x935b00; continue; } // 935a80: jle 0x935b00
        pc = 0x935a82; continue;
      case 0x935a82:
        R.esi = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 935a82: mov esi, dword ptr [esp + 0x24]
        R.edx = (R.m.u32(((R.esp + 0x48) | 0) >>> 0)) | 0; // 935a86: mov edx, dword ptr [esp + 0x48]
        R.ebx = (R.m.u32(((R.esp + 0x50) | 0) >>> 0)) | 0; // 935a8a: mov ebx, dword ptr [esp + 0x50]
        R.edi = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 935a8e: mov edi, dword ptr [esp + 0x18]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + R.edx * 2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 935a92: mov ax, word ptr [esi + edx*2]
        R.edx = (R.m.u32(((R.esp + 0x4c) | 0) >>> 0)) | 0; // 935a96: mov edx, dword ptr [esp + 0x4c]
        R.eax = ((R.eax & 0xffff0000) | (((R.logic(((R.eax >>> 0) & 0xffff) | R.m.u16(((R.esi + R.edx * 2) | 0) >>> 0), 16)) & 0xffff) << 0)) | 0; // 935a9a: or ax, word ptr [esi + edx*2]
        R.eax = ((R.eax & 0xffff0000) | (((R.logic(((R.eax >>> 0) & 0xffff) | R.m.u16(((R.esi + R.ebx * 2) | 0) >>> 0), 16)) & 0xffff) << 0)) | 0; // 935a9e: or ax, word ptr [esi + ebx*2]
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 935aa2: test ah, 1
        if (!R.zf) { pc = 0x935b08; continue; } // 935aa5: jne 0x935b08
        pc = 0x935aa7; continue;
      case 0x935aa7:
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 935aa7: mov edx, dword ptr [esp + 0x14]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + R.edi * 2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 935aab: mov ax, word ptr [esi + edi*2]
        R.eax = ((R.eax & 0xffff0000) | (((R.logic(((R.eax >>> 0) & 0xffff) | R.m.u16(((R.esi + R.edx * 2) | 0) >>> 0), 16)) & 0xffff) << 0)) | 0; // 935aaf: or ax, word ptr [esi + edx*2]
        R.eax = ((R.eax & 0xffff0000) | (((R.logic(((R.eax >>> 0) & 0xffff) | R.m.u16(((R.esi + R.ecx * 2) | 0) >>> 0), 16)) & 0xffff) << 0)) | 0; // 935ab3: or ax, word ptr [esi + ecx*2]
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 935ab7: test ah, 1
        if (!R.zf) { pc = 0x935b08; continue; } // 935aba: jne 0x935b08
        pc = 0x935abc; continue;
      case 0x935abc:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 935abc: xor edx, edx
        R.sub((R.ebx >>> 0), (R.edi >>> 0), 32); // 935abe: cmp ebx, edi
        R.eax = ((R.ebx >>> 0)) | 0; // 935ac0: mov eax, ebx
        if (R.zf) { pc = 0x935ad6; continue; } // 935ac2: je 0x935ad6
        pc = 0x935ac4; continue;
      case 0x935ac4:
        R.ebp = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 935ac4: mov ebp, dword ptr [esp + 0x1c]
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 935ac8: inc edx
        R.eax = (((R.m.u16(((R.ebp + R.eax * 2) | 0) >>> 0)) << 16 >> 16)) | 0; // 935ac9: movsx eax, word ptr [ebp + eax*2]
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 935ace: cmp eax, edi
        if (!R.zf) { pc = 0x935ac4; continue; } // 935ad0: jne 0x935ac4
        pc = 0x935ad2; continue;
      case 0x935ad2:
        R.ebp = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 935ad2: mov ebp, dword ptr [esp + 0x28]
        pc = 0x935ad6; continue;
      case 0x935ad6:
        R.eax = (((R.edx + 0x1) | 0)) | 0; // 935ad6: lea eax, [edx + 1]
        R.edx = R.eax < 0 ? -1 : 0; // 935ad9: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 935ada: sub eax, edx
        R.edx = ((R.ebx >>> 0)) | 0; // 935adc: mov edx, ebx
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 935ade: sar eax, 1
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 935ae0: test eax, eax
        if (R.cLE) { pc = 0x935aef; continue; } // 935ae2: jle 0x935aef
        pc = 0x935ae4; continue;
      case 0x935ae4:
        R.ebx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 935ae4: mov ebx, dword ptr [esp + 0x1c]
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 935ae8: dec eax
        R.edx = (((R.m.u16(((R.ebx + R.edx * 2) | 0) >>> 0)) << 16 >> 16)) | 0; // 935ae9: movsx edx, word ptr [ebx + edx*2]
        if (!R.zf) { pc = 0x935ae4; continue; } // 935aed: jne 0x935ae4
        pc = 0x935aef; continue;
      case 0x935aef:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + R.edx * 2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 935aef: mov ax, word ptr [esi + edx*2]
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 935af3: test ah, 1
        if (!R.zf) { pc = 0x935b08; continue; } // 935af6: jne 0x935b08
        pc = 0x935af8; continue;
      case 0x935af8:
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) | 0x80, 8)) & 0xff) << 0)) | 0; // 935af8: or al, 0x80
        R.m.w16(((R.esi + R.edx * 2) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 935afa: mov word ptr [esi + edx*2], ax
        pc = 0x935b08; continue; // 935afe: jmp 0x935b08
      case 0x935b00:
        R.edi = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 935b00: mov edi, dword ptr [esp + 0x18]
        R.esi = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 935b04: mov esi, dword ptr [esp + 0x24]
        pc = 0x935b08; continue;
      case 0x935b08:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 935b08: mov eax, dword ptr [esp + 0x14]
        R.edx = (R.m.u32(((R.esp + 0x58) | 0) >>> 0)) | 0; // 935b0c: mov edx, dword ptr [esp + 0x58]
        R.m.w32(((R.esp + 0x50) | 0) >>> 0, (R.eax >>> 0)); // 935b10: mov dword ptr [esp + 0x50], eax
        R.m.w32(((R.esp + 0x4c) | 0) >>> 0, (R.ecx >>> 0)); // 935b14: mov dword ptr [esp + 0x4c], ecx
        R.m.w32(((R.esp + 0x48) | 0) >>> 0, (R.edi >>> 0)); // 935b18: mov dword ptr [esp + 0x48], edi
        R.m.w32(((R.esp + 0x40) | 0) >>> 0, (R.ebp >>> 0)); // 935b1c: mov dword ptr [esp + 0x40], ebp
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.edx >>> 0)); // 935b20: mov dword ptr [esp + 0x3c], edx
        pc = 0x935b2a; continue; // 935b24: jmp 0x935b2a
      case 0x935b26:
        R.esi = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 935b26: mov esi, dword ptr [esp + 0x24]
        pc = 0x935b2a; continue;
      case 0x935b2a:
        R.logic(R.m.u8(((R.esi + R.ecx * 2 + 0x1) | 0) >>> 0) & 0x1, 8); // 935b2a: test byte ptr [esi + ecx*2 + 1], 1
        if (R.zf) { pc = 0x935b39; continue; } // 935b2f: je 0x935b39
        pc = 0x935b31; continue;
      case 0x935b31:
        R.m.w32(((R.esp + 0x40) | 0) >>> 0, 0x0); // 935b31: mov dword ptr [esp + 0x40], 0
        pc = 0x935b39; continue;
      case 0x935b39:
        R.eax = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 935b39: mov eax, dword ptr [esp + 0x30]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 935b3d: inc eax
        R.sub((R.eax >>> 0), 0x3e8, 32); // 935b3e: cmp eax, 0x3e8
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.eax >>> 0)); // 935b43: mov dword ptr [esp + 0x30], eax
        if (R.cLE) { pc = 0x935b4e; continue; } // 935b47: jle 0x935b4e
        pc = 0x935b49; continue;
      case 0x935b49:
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 935b49: inc eax
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.eax >>> 0)); // 935b4a: mov dword ptr [esp + 0x30], eax
        pc = 0x935b4e; continue;
      case 0x935b4e:
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 935b4e: mov eax, dword ptr [esp + 0x1c]
        R.esi = (R.m.u32(((R.esp + 0x60) | 0) >>> 0)) | 0; // 935b52: mov esi, dword ptr [esp + 0x60]
        R.ecx = (((R.m.u16(((R.eax + R.ecx * 2) | 0) >>> 0)) << 16 >> 16)) | 0; // 935b56: movsx ecx, word ptr [eax + ecx*2]
        R.sub((R.ecx >>> 0), R.m.u32(((R.esp + 0x2c) | 0) >>> 0), 32); // 935b5a: cmp ecx, dword ptr [esp + 0x2c]
        if (!R.zf) { pc = 0x9359ad; continue; } // 935b5e: jne 0x9359ad
        pc = 0x935b64; continue;
      case 0x935b64:
        R.edi = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 935b64: mov edi, dword ptr [esp + 0x20]
        pc = 0x935b68; continue;
      case 0x935b68:
        R.eax = (R.m.u32(((R.esp + 0x54) | 0) >>> 0)) | 0; // 935b68: mov eax, dword ptr [esp + 0x54]
        R.ecx = (((R.m.u16(((R.esi + 0x4) | 0) >>> 0)) << 16 >> 16)) | 0; // 935b6c: movsx ecx, word ptr [esi + 4]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 935b70: inc eax
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 935b71: cmp eax, ecx
        R.m.w32(((R.esp + 0x54) | 0) >>> 0, (R.eax >>> 0)); // 935b73: mov dword ptr [esp + 0x54], eax
        if (R.cL) { pc = 0x935711; continue; } // 935b77: jl 0x935711
        pc = 0x935b7d; continue;
      case 0x935b7d:
        R.ebp = (0x1) | 0; // 935b7d: mov ebp, 1
        pc = 0x935b82; continue;
      case 0x935b82:
        R.ebx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 935b82: mov ebx, dword ptr [esp + 0x34]
        R.ecx = (((R.ebx + 0x4) | 0)) | 0; // 935b86: lea ecx, [ebx + 4]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 935b89: test ecx, ecx
        if (R.cL) { pc = 0x935bba; continue; } // 935b8b: jl 0x935bba
        pc = 0x935b8d; continue;
      case 0x935b8d:
        R.eax = (((R.edi + R.ecx * 2) | 0)) | 0; // 935b8d: lea eax, [edi + ecx*2]
        R.edx = (((R.ecx + 0x1) | 0)) | 0; // 935b90: lea edx, [ecx + 1]
        pc = 0x935b93; continue;
      case 0x935b93:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 935b93: mov cx, word ptr [eax]
        R.logic((R.ecx >>> 0) & 0x104, 32); // 935b96: test ecx, 0x104
        if (R.zf) { pc = 0x935ba3; continue; } // 935b9c: je 0x935ba3
        pc = 0x935b9e; continue;
      case 0x935b9e:
        R.ecx = (R.logic((R.ecx >>> 0) | (R.ebp >>> 0), 32)) | 0; // 935b9e: or ecx, ebp
        R.m.w16(((R.eax) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 935ba0: mov word ptr [eax], cx
        pc = 0x935ba3; continue;
      case 0x935ba3:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 935ba3: mov cx, word ptr [eax]
        R.logic((R.ecx >>> 0) & 0x108, 32); // 935ba6: test ecx, 0x108
        if (R.zf) { pc = 0x935bb4; continue; } // 935bac: je 0x935bb4
        pc = 0x935bae; continue;
      case 0x935bae:
        R.ecx = (R.logic((R.ecx >>> 0) | 0x2, 32)) | 0; // 935bae: or ecx, 2
        R.m.w16(((R.eax) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 935bb1: mov word ptr [eax], cx
        pc = 0x935bb4; continue;
      case 0x935bb4:
        R.eax = (R.sub((R.eax >>> 0), 0x2, 32)) | 0; // 935bb4: sub eax, 2
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 935bb7: dec edx
        if (!R.zf) { pc = 0x935b93; continue; } // 935bb8: jne 0x935b93
        pc = 0x935bba; continue;
      case 0x935bba:
        R.m.w16(((R.edi + R.ebx * 2 + 0x2) | 0) >>> 0, R.logic(R.m.u16(((R.edi + R.ebx * 2 + 0x2) | 0) >>> 0) | ((R.ebp >>> 0) & 0xffff), 16)); // 935bba: or word ptr [edi + ebx*2 + 2], bp
        R.m.w16(((R.edi + R.ebx * 2 + 0x4) | 0) >>> 0, R.logic(R.m.u16(((R.edi + R.ebx * 2 + 0x4) | 0) >>> 0) | ((R.ebp >>> 0) & 0xffff), 16)); // 935bbf: or word ptr [edi + ebx*2 + 4], bp
        R.ecx = (((R.m.u16(((R.esi + 0x29c) | 0) >>> 0)) << 16 >> 16)) | 0; // 935bc4: movsx ecx, word ptr [esi + 0x29c]
        R.eax = (0x66666667) | 0; // 935bcb: mov eax, 0x66666667
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 935bd0: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x2, 32)) | 0; // 935bd2: sar edx, 2
        R.eax = ((R.edx >>> 0)) | 0; // 935bd5: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 935bd7: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 935bda: add edx, eax
        R.eax = ((R.ebx >>> 0)) | 0; // 935bdc: mov eax, ebx
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 935bde: test ebx, ebx
        R.m.w32(((R.esp + 0x60) | 0) >>> 0, (R.edx >>> 0)); // 935be0: mov dword ptr [esp + 0x60], edx
        if (R.cL) { pc = 0x935c9a; continue; } // 935be4: jl 0x935c9a
        pc = 0x935bea; continue;
      case 0x935bea:
        R.ecx = (R.m.u32(((R.esi + 0x1c) | 0) >>> 0)) | 0; // 935bea: mov ecx, dword ptr [esi + 0x1c]
        R.ebx = (((R.m.u16(((R.ecx + R.eax * 2) | 0) >>> 0)) << 16 >> 16)) | 0; // 935bed: movsx ebx, word ptr [ecx + eax*2]
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 935bf1: mov ecx, dword ptr [esp + 0x10]
        R.sub(R.m.u8(((R.eax + R.ecx) | 0) >>> 0), 0x0, 8); // 935bf5: cmp byte ptr [eax + ecx], 0
        if (R.zf) { pc = 0x935c93; continue; } // 935bf9: je 0x935c93
        pc = 0x935bff; continue;
      case 0x935bff:
        R.sub(R.m.u8(((R.ebx + R.ecx) | 0) >>> 0), 0x0, 8); // 935bff: cmp byte ptr [ebx + ecx], 0
        if (R.zf) { pc = 0x935c93; continue; } // 935c03: je 0x935c93
        pc = 0x935c09; continue;
      case 0x935c09:
        R.ecx = (R.m.u32(((R.esi + 0x16) | 0) >>> 0)) | 0; // 935c09: mov ecx, dword ptr [esi + 0x16]
        R.ebp = (R.m.u32(((R.esi + 0x12) | 0) >>> 0)) | 0; // 935c0c: mov ebp, dword ptr [esi + 0x12]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.ecx + R.eax * 2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 935c0f: mov dx, word ptr [ecx + eax*2]
        R.edx = ((R.edx & 0xffff0000) | (((R.sub(((R.edx >>> 0) & 0xffff), R.m.u16(((R.ecx + R.ebx * 2) | 0) >>> 0), 16)) & 0xffff) << 0)) | 0; // 935c13: sub dx, word ptr [ecx + ebx*2]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.ebp + R.eax * 2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 935c17: mov cx, word ptr [ebp + eax*2]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.ebp + R.ebx * 2) | 0) >>> 0), 16)) & 0xffff) << 0)) | 0; // 935c1c: sub cx, word ptr [ebp + ebx*2]
        R.logic(((R.ecx >>> 0) & 0xffff) & ((R.ecx >>> 0) & 0xffff), 16); // 935c21: test cx, cx
        if (!R.cL) { pc = 0x935c28; continue; } // 935c24: jge 0x935c28
        pc = 0x935c26; continue;
      case 0x935c26:
        R.ecx = (R.neg((R.ecx >>> 0), 32)) | 0; // 935c26: neg ecx
        pc = 0x935c28; continue;
      case 0x935c28:
        R.logic(((R.edx >>> 0) & 0xffff) & ((R.edx >>> 0) & 0xffff), 16); // 935c28: test dx, dx
        if (!R.cL) { pc = 0x935c2f; continue; } // 935c2b: jge 0x935c2f
        pc = 0x935c2d; continue;
      case 0x935c2d:
        R.edx = (R.neg((R.edx >>> 0), 32)) | 0; // 935c2d: neg edx
        pc = 0x935c2f; continue;
      case 0x935c2f:
        R.sub(((R.ecx >>> 0) & 0xffff), ((R.edx >>> 0) & 0xffff), 16); // 935c2f: cmp cx, dx
        if (R.cLE) { pc = 0x935c3d; continue; } // 935c32: jle 0x935c3d
        pc = 0x935c34; continue;
      case 0x935c34:
        R.edx = ((R.edx & 0xffff0000) | (((R.sar(((R.edx >>> 0) & 0xffff), 0x1, 16)) & 0xffff) << 0)) | 0; // 935c34: sar dx, 1
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 935c37: add edx, ecx
        R.ecx = ((R.edx >>> 0)) | 0; // 935c39: mov ecx, edx
        pc = 0x935c42; continue; // 935c3b: jmp 0x935c42
      case 0x935c3d:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.sar(((R.ecx >>> 0) & 0xffff), 0x1, 16)) & 0xffff) << 0)) | 0; // 935c3d: sar cx, 1
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 935c40: add ecx, edx
        pc = 0x935c42; continue;
      case 0x935c42:
        R.edx = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 935c42: movsx edx, cx
        R.sub((R.edx >>> 0), R.m.u32(((R.esp + 0x60) | 0) >>> 0), 32); // 935c45: cmp edx, dword ptr [esp + 0x60]
        if (R.cL) { pc = 0x935c93; continue; } // 935c49: jl 0x935c93
        pc = 0x935c4b; continue;
      case 0x935c4b:
        R.ecx = (R.m.u32(((R.esi + 0x40) | 0) >>> 0)) | 0; // 935c4b: mov ecx, dword ptr [esi + 0x40]
        R.ecx = (R.m.u32(((R.ecx + R.eax * 4) | 0) >>> 0)) | 0; // 935c4e: mov ecx, dword ptr [ecx + eax*4]
        R.sub((R.ecx >>> 0), 0xfffffd35, 32); // 935c51: cmp ecx, 0xfffffd35
        if (R.cL) { pc = 0x935c6b; continue; } // 935c57: jl 0x935c6b
        pc = 0x935c59; continue;
      case 0x935c59:
        R.sub((R.ecx >>> 0), 0x2cb, 32); // 935c59: cmp ecx, 0x2cb
        if (!R.cLE) { pc = 0x935c6b; continue; } // 935c5f: jg 0x935c6b
        pc = 0x935c61; continue;
      case 0x935c61:
        R.m.w8(((R.edi + R.eax * 2) | 0) >>> 0, R.logic(R.m.u8(((R.edi + R.eax * 2) | 0) >>> 0) | 0x1, 8)); // 935c61: or byte ptr [edi + eax*2], 1
        R.m.w8(((R.edi + R.ebx * 2) | 0) >>> 0, R.logic(R.m.u8(((R.edi + R.ebx * 2) | 0) >>> 0) | 0x1, 8)); // 935c65: or byte ptr [edi + ebx*2], 1
        pc = 0x935c93; continue; // 935c69: jmp 0x935c93
      case 0x935c6b:
        R.edx = (R.m.u32(((R.esi + 0x44) | 0) >>> 0)) | 0; // 935c6b: mov edx, dword ptr [esi + 0x44]
        R.ecx = (R.m.u32(((R.edx + R.eax * 4) | 0) >>> 0)) | 0; // 935c6e: mov ecx, dword ptr [edx + eax*4]
        R.sub((R.ecx >>> 0), 0xfffffd35, 32); // 935c71: cmp ecx, 0xfffffd35
        if (R.cL) { pc = 0x935c8b; continue; } // 935c77: jl 0x935c8b
        pc = 0x935c79; continue;
      case 0x935c79:
        R.sub((R.ecx >>> 0), 0x2cb, 32); // 935c79: cmp ecx, 0x2cb
        if (!R.cLE) { pc = 0x935c8b; continue; } // 935c7f: jg 0x935c8b
        pc = 0x935c81; continue;
      case 0x935c81:
        R.m.w8(((R.edi + R.eax * 2) | 0) >>> 0, R.logic(R.m.u8(((R.edi + R.eax * 2) | 0) >>> 0) | 0x2, 8)); // 935c81: or byte ptr [edi + eax*2], 2
        R.m.w8(((R.edi + R.ebx * 2) | 0) >>> 0, R.logic(R.m.u8(((R.edi + R.ebx * 2) | 0) >>> 0) | 0x2, 8)); // 935c85: or byte ptr [edi + ebx*2], 2
        pc = 0x935c93; continue; // 935c89: jmp 0x935c93
      case 0x935c8b:
        R.m.w8(((R.edi + R.eax * 2) | 0) >>> 0, R.logic(R.m.u8(((R.edi + R.eax * 2) | 0) >>> 0) | 0x3, 8)); // 935c8b: or byte ptr [edi + eax*2], 3
        R.m.w8(((R.edi + R.ebx * 2) | 0) >>> 0, R.logic(R.m.u8(((R.edi + R.ebx * 2) | 0) >>> 0) | 0x3, 8)); // 935c8f: or byte ptr [edi + ebx*2], 3
        pc = 0x935c93; continue;
      case 0x935c93:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 935c93: dec eax
        if (!R.sf) { pc = 0x935bea; continue; } // 935c94: jns 0x935bea
        pc = 0x935c9a; continue;
      case 0x935c9a:
        R.edi = (R.pop()) | 0; // 935c9a: pop edi
        R.esi = (R.pop()) | 0; // 935c9b: pop esi
        R.ebp = (R.pop()) | 0; // 935c9c: pop ebp
        R.ebx = (R.pop()) | 0; // 935c9d: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x4c, 32)) | 0; // 935c9e: add esp, 0x4c
        return R.ret(0); // 935ca1: ret 
      default: throw new Error(`f_935140: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
