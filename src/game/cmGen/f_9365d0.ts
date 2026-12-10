// 0x9365d0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 9443a0=16, 9445d0=2
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_9365d0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x9365d0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x9365d0:
        R.push((R.ecx >>> 0)); // 9365d0: push ecx
        R.push((R.ebp >>> 0)); // 9365d1: push ebp
        R.ebp = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 9365d2: mov ebp, dword ptr [esp + 0xc]
        R.push((R.esi >>> 0)); // 9365d6: push esi
        R.push((R.edi >>> 0)); // 9365d7: push edi
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 9365d8: xor edi, edi
        R.push(0x450); // 9365da: push 0x450
        R.push((R.ebp >>> 0)); // 9365df: push ebp
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edi >>> 0)); // 9365e0: mov dword ptr [esp + 0x14], edi
        R.call(0x9443a0, { n: 2, thisEcx: false, calleeClean: false }); // 9365e4: call 0x9443a0
        R.esi = ((R.eax >>> 0)) | 0; // 9365e9: mov esi, eax
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 9365eb: add esp, 8
        R.sub((R.esi >>> 0), (R.edi >>> 0), 32); // 9365ee: cmp esi, edi
        if (!R.zf) { pc = 0x9365fa; continue; } // 9365f0: jne 0x9365fa
        pc = 0x9365f2; continue;
      case 0x9365f2:
        R.edi = (R.pop()) | 0; // 9365f2: pop edi
        R.esi = (R.pop()) | 0; // 9365f3: pop esi
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 9365f4: or eax, 0xffffffff
        R.ebp = (R.pop()) | 0; // 9365f7: pop ebp
        R.ecx = (R.pop()) | 0; // 9365f8: pop ecx
        return R.ret(0); // 9365f9: ret 
      case 0x9365fa:
        R.m.w16(((R.esi + 0x3c2) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 9365fa: mov word ptr [esi + 0x3c2], di
        R.m.w16(((R.esi + 0x3c6) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 936601: mov word ptr [esi + 0x3c6], di
        R.edi = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 936608: mov edi, dword ptr [esp + 0x18]
        R.eax = (0x10) | 0; // 93660c: mov eax, 0x10
        R.edi = (R.add((R.edi >>> 0), 0x4, 32)) | 0; // 936611: add edi, 4
        R.push((R.ebx >>> 0)); // 936614: push ebx
        R.m.w16(((R.esi + 0x3bc) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 936615: mov word ptr [esi + 0x3bc], ax
        R.m.w16(((R.esi + 0x3be) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 93661c: mov word ptr [esi + 0x3be], ax
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x20) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 936623: mov ax, word ptr [esp + 0x20]
        R.push((R.edi >>> 0)); // 936628: push edi
        R.m.w32(((R.esi + 0x444) | 0) >>> 0, (R.ebp >>> 0)); // 936629: mov dword ptr [esi + 0x444], ebp
        R.push((R.ebp >>> 0)); // 93662f: push ebp
        R.m.w32(((R.esi) | 0) >>> 0, 0xa5a0f5a5); // 936630: mov dword ptr [esi], 0xa5a0f5a5
        R.m.w32(((R.esi + 0x44c) | 0) >>> 0, 0xfa55af0); // 936636: mov dword ptr [esi + 0x44c], 0xfa55af0
        R.m.w16(((R.esi + 0x3ba) | 0) >>> 0, 0x2); // 936640: mov word ptr [esi + 0x3ba], 2
        R.m.w16(((R.esi + 0x3c0) | 0) >>> 0, 0x20); // 936649: mov word ptr [esi + 0x3c0], 0x20
        R.m.w16(((R.esi + 0x3c4) | 0) >>> 0, 0x100); // 936652: mov word ptr [esi + 0x3c4], 0x100
        R.m.w32(((R.esi + 0x2a6) | 0) >>> 0, 0x1); // 93665b: mov dword ptr [esi + 0x2a6], 1
        R.m.w8(((R.esi + 0x442) | 0) >>> 0, 0x0); // 936665: mov byte ptr [esi + 0x442], 0
        R.m.w8(((R.esi + 0x443) | 0) >>> 0, 0x0); // 93666c: mov byte ptr [esi + 0x443], 0
        R.m.w32(((R.esi + 0x34a) | 0) >>> 0, (R.edi >>> 0)); // 936673: mov dword ptr [esi + 0x34a], edi
        R.m.w16(((R.esi + 0x29c) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 936679: mov word ptr [esi + 0x29c], ax
        R.call(0x9443a0, { n: 0, thisEcx: false, calleeClean: false }); // 936680: call 0x9443a0
        R.m.w32(((R.esi + 0x3d0) | 0) >>> 0, (R.eax >>> 0)); // 936685: mov dword ptr [esi + 0x3d0], eax
        R.eax = (((R.edi * 8) | 0)) | 0; // 93668b: lea eax, [edi*8]
        R.push((R.eax >>> 0)); // 936692: push eax
        R.push((R.ebp >>> 0)); // 936693: push ebp
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.eax >>> 0)); // 936694: mov dword ptr [esp + 0x2c], eax
        R.call(0x9443a0, { n: 0, thisEcx: false, calleeClean: false }); // 936698: call 0x9443a0
        R.ecx = (((R.edi * 4) | 0)) | 0; // 93669d: lea ecx, [edi*4]
        R.m.w32(((R.esi + 0x3c8) | 0) >>> 0, (R.eax >>> 0)); // 9366a4: mov dword ptr [esi + 0x3c8], eax
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.ecx >>> 0)); // 9366aa: mov dword ptr [esp + 0x30], ecx
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 9366ae: add ecx, eax
        R.eax = (((R.edi + R.edi * 2) | 0)) | 0; // 9366b0: lea eax, [edi + edi*2]
        R.m.w32(((R.esi + 0x3cc) | 0) >>> 0, (R.ecx >>> 0)); // 9366b3: mov dword ptr [esi + 0x3cc], ecx
        R.eax = (R.shl((R.eax >>> 0), 0x1, 32)) | 0; // 9366b9: shl eax, 1
        R.push((R.eax >>> 0)); // 9366bb: push eax
        R.push((R.ebp >>> 0)); // 9366bc: push ebp
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.eax >>> 0)); // 9366bd: mov dword ptr [esp + 0x30], eax
        R.call(0x9443a0, { n: 0, thisEcx: false, calleeClean: false }); // 9366c1: call 0x9443a0
        R.edx = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 9366c6: mov edx, dword ptr [esp + 0x38]
        R.ebx = (((R.edi + R.edi) | 0)) | 0; // 9366ca: lea ebx, [edi + edi]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 9366cd: add edx, eax
        R.push((R.ebx >>> 0)); // 9366cf: push ebx
        R.ecx = (((R.ebx + R.eax) | 0)) | 0; // 9366d0: lea ecx, [ebx + eax]
        R.push((R.ebp >>> 0)); // 9366d3: push ebp
        R.m.w32(((R.esi + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 9366d4: mov dword ptr [esi + 0x1c], eax
        R.m.w32(((R.esi + 0x20) | 0) >>> 0, (R.ecx >>> 0)); // 9366d7: mov dword ptr [esi + 0x20], ecx
        R.m.w32(((R.esi + 0x24) | 0) >>> 0, (R.edx >>> 0)); // 9366da: mov dword ptr [esi + 0x24], edx
        R.call(0x9443a0, { n: 0, thisEcx: false, calleeClean: false }); // 9366dd: call 0x9443a0
        R.m.w32(((R.esi + 0x28) | 0) >>> 0, (R.eax >>> 0)); // 9366e2: mov dword ptr [esi + 0x28], eax
        R.eax = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 9366e5: mov eax, dword ptr [esp + 0x40]
        R.push((R.eax >>> 0)); // 9366e9: push eax
        R.push((R.ebp >>> 0)); // 9366ea: push ebp
        R.call(0x9443a0, { n: 0, thisEcx: false, calleeClean: false }); // 9366eb: call 0x9443a0
        R.edx = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 9366f0: mov edx, dword ptr [esp + 0x40]
        R.ecx = (((R.ebx + R.eax) | 0)) | 0; // 9366f4: lea ecx, [ebx + eax]
        R.push((R.edx >>> 0)); // 9366f7: push edx
        R.push((R.ebp >>> 0)); // 9366f8: push ebp
        R.m.w32(((R.esi + 0x2c) | 0) >>> 0, (R.eax >>> 0)); // 9366f9: mov dword ptr [esi + 0x2c], eax
        R.m.w32(((R.esi + 0x30) | 0) >>> 0, (R.ecx >>> 0)); // 9366fc: mov dword ptr [esi + 0x30], ecx
        R.call(0x9443a0, { n: 0, thisEcx: false, calleeClean: false }); // 9366ff: call 0x9443a0
        R.edx = (R.m.u32(((R.esp + 0x50) | 0) >>> 0)) | 0; // 936704: mov edx, dword ptr [esp + 0x50]
        R.m.w32(((R.esi + 0x34) | 0) >>> 0, (R.eax >>> 0)); // 936708: mov dword ptr [esi + 0x34], eax
        R.ecx = (((R.ebx + R.eax) | 0)) | 0; // 93670b: lea ecx, [ebx + eax]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 93670e: add edx, eax
        R.eax = ((R.edi >>> 0)) | 0; // 936710: mov eax, edi
        R.m.w32(((R.esi + 0x38) | 0) >>> 0, (R.ecx >>> 0)); // 936712: mov dword ptr [esi + 0x38], ecx
        R.eax = (R.shl((R.eax >>> 0), 0x4, 32)) | 0; // 936715: shl eax, 4
        R.push((R.eax >>> 0)); // 936718: push eax
        R.push((R.ebp >>> 0)); // 936719: push ebp
        R.m.w32(((R.esi + 0x3c) | 0) >>> 0, (R.edx >>> 0)); // 93671a: mov dword ptr [esi + 0x3c], edx
        R.call(0x9443a0, { n: 0, thisEcx: false, calleeClean: false }); // 93671d: call 0x9443a0
        R.ecx = (R.m.u32(((R.esp + 0x58) | 0) >>> 0)) | 0; // 936722: mov ecx, dword ptr [esp + 0x58]
        R.edx = (R.m.u32(((R.esp + 0x54) | 0) >>> 0)) | 0; // 936726: mov edx, dword ptr [esp + 0x54]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 93672a: add ecx, eax
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 93672c: add edx, eax
        R.m.w32(((R.esi + 0x44) | 0) >>> 0, (R.ecx >>> 0)); // 93672e: mov dword ptr [esi + 0x44], ecx
        R.m.w32(((R.esi + 0x40) | 0) >>> 0, (R.eax >>> 0)); // 936731: mov dword ptr [esi + 0x40], eax
        R.m.w32(((R.esi + 0x48) | 0) >>> 0, (R.edx >>> 0)); // 936734: mov dword ptr [esi + 0x48], edx
        R.ecx = (((R.edi + R.edi * 2) | 0)) | 0; // 936737: lea ecx, [edi + edi*2]
        R.edx = (((R.eax + R.ecx * 4) | 0)) | 0; // 93673a: lea edx, [eax + ecx*4]
        R.eax = (((R.ebx * 8) | 0)) | 0; // 93673d: lea eax, [ebx*8]
        R.push((R.eax >>> 0)); // 936744: push eax
        R.push((R.ebp >>> 0)); // 936745: push ebp
        R.m.w32(((R.esi + 0x4c) | 0) >>> 0, (R.edx >>> 0)); // 936746: mov dword ptr [esi + 0x4c], edx
        R.m.w32(((R.esi + 0x54) | 0) >>> 0, (R.ebx >>> 0)); // 936749: mov dword ptr [esi + 0x54], ebx
        R.call(0x9443a0, { n: 16, thisEcx: false, calleeClean: false }); // 93674c: call 0x9443a0
        R.ecx = (R.m.u32(((R.esi + 0x3d0) | 0) >>> 0)) | 0; // 936751: mov ecx, dword ptr [esi + 0x3d0]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 936757: add esp, 0x40
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 93675a: test ecx, ecx
        R.m.w32(((R.esi + 0x58) | 0) >>> 0, (R.eax >>> 0)); // 93675c: mov dword ptr [esi + 0x58], eax
        R.ebx = (R.pop()) | 0; // 93675f: pop ebx
        if (R.zf) { pc = 0x9367a1; continue; } // 936760: je 0x9367a1
        pc = 0x936762; continue;
      case 0x936762:
        R.edx = (R.m.u32(((R.esi + 0x3c8) | 0) >>> 0)) | 0; // 936762: mov edx, dword ptr [esi + 0x3c8]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 936768: test edx, edx
        if (R.zf) { pc = 0x9367a1; continue; } // 93676a: je 0x9367a1
        pc = 0x93676c; continue;
      case 0x93676c:
        R.edx = (R.m.u32(((R.esi + 0x3cc) | 0) >>> 0)) | 0; // 93676c: mov edx, dword ptr [esi + 0x3cc]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 936772: test edx, edx
        if (R.zf) { pc = 0x9367a1; continue; } // 936774: je 0x9367a1
        pc = 0x936776; continue;
      case 0x936776:
        R.edx = (R.m.u32(((R.esi + 0x1c) | 0) >>> 0)) | 0; // 936776: mov edx, dword ptr [esi + 0x1c]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 936779: test edx, edx
        if (R.zf) { pc = 0x9367a1; continue; } // 93677b: je 0x9367a1
        pc = 0x93677d; continue;
      case 0x93677d:
        R.edx = (R.m.u32(((R.esi + 0x28) | 0) >>> 0)) | 0; // 93677d: mov edx, dword ptr [esi + 0x28]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 936780: test edx, edx
        if (R.zf) { pc = 0x9367a1; continue; } // 936782: je 0x9367a1
        pc = 0x936784; continue;
      case 0x936784:
        R.edx = (R.m.u32(((R.esi + 0x2c) | 0) >>> 0)) | 0; // 936784: mov edx, dword ptr [esi + 0x2c]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 936787: test edx, edx
        if (R.zf) { pc = 0x9367a1; continue; } // 936789: je 0x9367a1
        pc = 0x93678b; continue;
      case 0x93678b:
        R.edx = (R.m.u32(((R.esi + 0x34) | 0) >>> 0)) | 0; // 93678b: mov edx, dword ptr [esi + 0x34]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 93678e: test edx, edx
        if (R.zf) { pc = 0x9367a1; continue; } // 936790: je 0x9367a1
        pc = 0x936792; continue;
      case 0x936792:
        R.edx = (R.m.u32(((R.esi + 0x40) | 0) >>> 0)) | 0; // 936792: mov edx, dword ptr [esi + 0x40]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 936795: test edx, edx
        if (R.zf) { pc = 0x9367a1; continue; } // 936797: je 0x9367a1
        pc = 0x936799; continue;
      case 0x936799:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 936799: test eax, eax
        if (!R.zf) { pc = 0x936828; continue; } // 93679b: jne 0x936828
        pc = 0x9367a1; continue;
      case 0x9367a1:
        R.sub(R.m.u32(((R.esi) | 0) >>> 0), 0xa5a0f5a5, 32); // 9367a1: cmp dword ptr [esi], 0xa5a0f5a5
        if (!R.zf) { pc = 0x936818; continue; } // 9367a7: jne 0x936818
        pc = 0x9367a9; continue;
      case 0x9367a9:
        R.sub(R.m.u32(((R.esi + 0x44c) | 0) >>> 0), 0xfa55af0, 32); // 9367a9: cmp dword ptr [esi + 0x44c], 0xfa55af0
        if (!R.zf) { pc = 0x936818; continue; } // 9367b3: jne 0x936818
        pc = 0x9367b5; continue;
      case 0x9367b5:
        R.edi = (R.m.u32(((R.esi + 0x444) | 0) >>> 0)) | 0; // 9367b5: mov edi, dword ptr [esi + 0x444]
        R.push((R.ecx >>> 0)); // 9367bb: push ecx
        R.push((R.edi >>> 0)); // 9367bc: push edi
        R.call(0x9445d0, { n: 0, thisEcx: false, calleeClean: false }); // 9367bd: call 0x9445d0
        R.ecx = (R.m.u32(((R.esi + 0x3c8) | 0) >>> 0)) | 0; // 9367c2: mov ecx, dword ptr [esi + 0x3c8]
        R.push((R.ecx >>> 0)); // 9367c8: push ecx
        R.push((R.edi >>> 0)); // 9367c9: push edi
        R.call(0x9445d0, { n: 0, thisEcx: false, calleeClean: false }); // 9367ca: call 0x9445d0
        R.edx = (R.m.u32(((R.esi + 0x1c) | 0) >>> 0)) | 0; // 9367cf: mov edx, dword ptr [esi + 0x1c]
        R.push((R.edx >>> 0)); // 9367d2: push edx
        R.push((R.edi >>> 0)); // 9367d3: push edi
        R.call(0x9445d0, { n: 0, thisEcx: false, calleeClean: false }); // 9367d4: call 0x9445d0
        R.eax = (R.m.u32(((R.esi + 0x28) | 0) >>> 0)) | 0; // 9367d9: mov eax, dword ptr [esi + 0x28]
        R.push((R.eax >>> 0)); // 9367dc: push eax
        R.push((R.edi >>> 0)); // 9367dd: push edi
        R.call(0x9445d0, { n: 0, thisEcx: false, calleeClean: false }); // 9367de: call 0x9445d0
        R.ecx = (R.m.u32(((R.esi + 0x2c) | 0) >>> 0)) | 0; // 9367e3: mov ecx, dword ptr [esi + 0x2c]
        R.push((R.ecx >>> 0)); // 9367e6: push ecx
        R.push((R.edi >>> 0)); // 9367e7: push edi
        R.call(0x9445d0, { n: 0, thisEcx: false, calleeClean: false }); // 9367e8: call 0x9445d0
        R.edx = (R.m.u32(((R.esi + 0x34) | 0) >>> 0)) | 0; // 9367ed: mov edx, dword ptr [esi + 0x34]
        R.push((R.edx >>> 0)); // 9367f0: push edx
        R.push((R.edi >>> 0)); // 9367f1: push edi
        R.call(0x9445d0, { n: 0, thisEcx: false, calleeClean: false }); // 9367f2: call 0x9445d0
        R.eax = (R.m.u32(((R.esi + 0x40) | 0) >>> 0)) | 0; // 9367f7: mov eax, dword ptr [esi + 0x40]
        R.push((R.eax >>> 0)); // 9367fa: push eax
        R.push((R.edi >>> 0)); // 9367fb: push edi
        R.call(0x9445d0, { n: 0, thisEcx: false, calleeClean: false }); // 9367fc: call 0x9445d0
        R.ecx = (R.m.u32(((R.esi + 0x58) | 0) >>> 0)) | 0; // 936801: mov ecx, dword ptr [esi + 0x58]
        R.push((R.ecx >>> 0)); // 936804: push ecx
        R.push((R.edi >>> 0)); // 936805: push edi
        R.call(0x9445d0, { n: 16, thisEcx: false, calleeClean: false }); // 936806: call 0x9445d0
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 93680b: add esp, 0x40
        R.push((R.esi >>> 0)); // 93680e: push esi
        R.push((R.edi >>> 0)); // 93680f: push edi
        R.call(0x9445d0, { n: 2, thisEcx: false, calleeClean: false }); // 936810: call 0x9445d0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 936815: add esp, 8
        pc = 0x936818; continue;
      case 0x936818:
        R.edx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 936818: mov edx, dword ptr [esp + 0x20]
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 93681c: xor esi, esi
        R.edi = (R.pop()) | 0; // 93681e: pop edi
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 93681f: or eax, 0xffffffff
        R.m.w32(((R.edx) | 0) >>> 0, (R.esi >>> 0)); // 936822: mov dword ptr [edx], esi
        R.esi = (R.pop()) | 0; // 936824: pop esi
        R.ebp = (R.pop()) | 0; // 936825: pop ebp
        R.ecx = (R.pop()) | 0; // 936826: pop ecx
        return R.ret(0); // 936827: ret 
      case 0x936828:
        R.edx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 936828: mov edx, dword ptr [esp + 0x20]
        R.eax = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 93682c: mov eax, dword ptr [esp + 0xc]
        R.edi = (R.pop()) | 0; // 936830: pop edi
        R.m.w32(((R.edx) | 0) >>> 0, (R.esi >>> 0)); // 936831: mov dword ptr [edx], esi
        R.esi = (R.pop()) | 0; // 936833: pop esi
        R.ebp = (R.pop()) | 0; // 936834: pop ebp
        R.ecx = (R.pop()) | 0; // 936835: pop ecx
        return R.ret(0); // 936836: ret 
      default: throw new Error(`f_9365d0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
