// 0x49ee70 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 448670=0t, 450c60=0t, 450d30=0t, 453c50=0t, 49f160=0t, 49f2a0=0t, 49f2f0=0t, 49f340=0t, 49f390=0t, 49f3f0=0t, 4ad680=0t, 4ad8c0=0, 58e280=2tc, 5a8f60=0, 5cc7d0=0, 5e8290=9, 645800=0t, 90bde0=2, 90d130=0, 944c9f=0, 944cf1=1, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_49ee70(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x49ee70;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x49ee70:
        R.push(0xffffffff); // 49ee70: push -1
        R.push(0x9564f3); // 49ee72: push 0x9564f3
        R.eax = (0) | 0; // 49ee77: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 49ee7d: push eax
        /* fs */ // 49ee7e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x208, 32)) | 0; // 49ee85: sub esp, 0x208
        R.push((R.ebx >>> 0)); // 49ee8b: push ebx
        R.push((R.ebp >>> 0)); // 49ee8c: push ebp
        R.ebp = ((R.ecx >>> 0)) | 0; // 49ee8d: mov ebp, ecx
        R.push((R.esi >>> 0)); // 49ee8f: push esi
        R.push((R.edi >>> 0)); // 49ee90: push edi
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ebp >>> 0)); // 49ee91: mov dword ptr [esp + 0x14], ebp
        R.esi = (((R.ebp + 0x26) | 0)) | 0; // 49ee95: lea esi, [ebp + 0x26]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.esi >>> 0)); // 49ee98: mov dword ptr [esp + 0x10], esi
        R.ecx = (((R.esi + 0x29) | 0)) | 0; // 49ee9c: lea ecx, [esi + 0x29]
        R.call(0x645800, { n: 0, thisEcx: true, calleeClean: false }); // 49ee9f: call 0x645800
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 49eea4: xor ebx, ebx
        R.ecx = (((R.esi + 0x4c) | 0)) | 0; // 49eea6: lea ecx, [esi + 0x4c]
        R.m.w32(((R.esp + 0x220) | 0) >>> 0, (R.ebx >>> 0)); // 49eea9: mov dword ptr [esp + 0x220], ebx
        R.call(0x645800, { n: 0, thisEcx: true, calleeClean: false }); // 49eeb0: call 0x645800
        R.ecx = (((R.esi + 0x75) | 0)) | 0; // 49eeb5: lea ecx, [esi + 0x75]
        R.m.w8(((R.esp + 0x220) | 0) >>> 0, 0x1); // 49eeb8: mov byte ptr [esp + 0x220], 1
        R.call(0x645800, { n: 0, thisEcx: true, calleeClean: false }); // 49eec0: call 0x645800
        R.ecx = (((R.esi + 0x94) | 0)) | 0; // 49eec5: lea ecx, [esi + 0x94]
        R.m.w8(((R.esp + 0x220) | 0) >>> 0, 0x2); // 49eecb: mov byte ptr [esp + 0x220], 2
        R.call(0x645800, { n: 0, thisEcx: true, calleeClean: false }); // 49eed3: call 0x645800
        R.ecx = (((R.esi + 0xb3) | 0)) | 0; // 49eed8: lea ecx, [esi + 0xb3]
        R.m.w8(((R.esp + 0x220) | 0) >>> 0, 0x3); // 49eede: mov byte ptr [esp + 0x220], 3
        R.call(0x448670, { n: 0, thisEcx: true, calleeClean: false }); // 49eee6: call 0x448670
        R.ecx = (((R.esi + 0xcb) | 0)) | 0; // 49eeeb: lea ecx, [esi + 0xcb]
        R.m.w8(((R.esp + 0x220) | 0) >>> 0, 0x4); // 49eef1: mov byte ptr [esp + 0x220], 4
        R.call(0x448670, { n: 0, thisEcx: true, calleeClean: false }); // 49eef9: call 0x448670
        R.ecx = (((R.esi + 0xe3) | 0)) | 0; // 49eefe: lea ecx, [esi + 0xe3]
        R.m.w8(((R.esp + 0x220) | 0) >>> 0, 0x5); // 49ef04: mov byte ptr [esp + 0x220], 5
        R.call(0x49f2a0, { n: 0, thisEcx: true, calleeClean: false }); // 49ef0c: call 0x49f2a0
        R.ecx = (((R.esi + 0xfb) | 0)) | 0; // 49ef11: lea ecx, [esi + 0xfb]
        R.m.w8(((R.esp + 0x220) | 0) >>> 0, 0x6); // 49ef17: mov byte ptr [esp + 0x220], 6
        R.call(0x49f2f0, { n: 0, thisEcx: true, calleeClean: false }); // 49ef1f: call 0x49f2f0
        R.ecx = (((R.esi + 0x113) | 0)) | 0; // 49ef24: lea ecx, [esi + 0x113]
        R.m.w8(((R.esp + 0x220) | 0) >>> 0, 0x7); // 49ef2a: mov byte ptr [esp + 0x220], 7
        R.call(0x450c60, { n: 0, thisEcx: true, calleeClean: false }); // 49ef32: call 0x450c60
        R.ecx = (((R.esi + 0x132) | 0)) | 0; // 49ef37: lea ecx, [esi + 0x132]
        R.m.w8(((R.esp + 0x220) | 0) >>> 0, 0x8); // 49ef3d: mov byte ptr [esp + 0x220], 8
        R.call(0x49f340, { n: 0, thisEcx: true, calleeClean: false }); // 49ef45: call 0x49f340
        R.ecx = (((R.esi + 0x16a) | 0)) | 0; // 49ef4a: lea ecx, [esi + 0x16a]
        R.m.w8(((R.esp + 0x220) | 0) >>> 0, 0x9); // 49ef50: mov byte ptr [esp + 0x220], 9
        R.call(0x450c60, { n: 0, thisEcx: true, calleeClean: false }); // 49ef58: call 0x450c60
        R.ecx = (((R.esi + 0x189) | 0)) | 0; // 49ef5d: lea ecx, [esi + 0x189]
        R.m.w8(((R.esp + 0x220) | 0) >>> 0, 0xa); // 49ef63: mov byte ptr [esp + 0x220], 0xa
        R.call(0x453c50, { n: 0, thisEcx: true, calleeClean: false }); // 49ef6b: call 0x453c50
        R.ecx = (((R.esi + 0x1ac) | 0)) | 0; // 49ef70: lea ecx, [esi + 0x1ac]
        R.m.w8(((R.esp + 0x220) | 0) >>> 0, 0xb); // 49ef76: mov byte ptr [esp + 0x220], 0xb
        R.call(0x450c60, { n: 0, thisEcx: true, calleeClean: false }); // 49ef7e: call 0x450c60
        R.ecx = (((R.esi + 0x1cb) | 0)) | 0; // 49ef83: lea ecx, [esi + 0x1cb]
        R.m.w8(((R.esp + 0x220) | 0) >>> 0, 0xc); // 49ef89: mov byte ptr [esp + 0x220], 0xc
        R.call(0x450d30, { n: 0, thisEcx: true, calleeClean: false }); // 49ef91: call 0x450d30
        R.ecx = (((R.esi + 0x1eb) | 0)) | 0; // 49ef96: lea ecx, [esi + 0x1eb]
        R.m.w8(((R.esp + 0x220) | 0) >>> 0, 0xd); // 49ef9c: mov byte ptr [esp + 0x220], 0xd
        R.call(0x49f390, { n: 0, thisEcx: true, calleeClean: false }); // 49efa4: call 0x49f390
        R.ecx = (((R.esi + 0x22a) | 0)) | 0; // 49efa9: lea ecx, [esi + 0x22a]
        R.m.w8(((R.esp + 0x220) | 0) >>> 0, 0xe); // 49efaf: mov byte ptr [esp + 0x220], 0xe
        R.call(0x49f3f0, { n: 0, thisEcx: true, calleeClean: false }); // 49efb7: call 0x49f3f0
        R.ecx = (((R.ebp + 0x28f) | 0)) | 0; // 49efbc: lea ecx, [ebp + 0x28f]
        R.m.w32(((R.esp + 0x220) | 0) >>> 0, 0xf); // 49efc2: mov dword ptr [esp + 0x220], 0xf
        R.call(0x49f160, { n: 0, thisEcx: true, calleeClean: false }); // 49efcd: call 0x49f160
        R.m.w32(((R.ebp + 0x566) | 0) >>> 0, (R.ebx >>> 0)); // 49efd2: mov dword ptr [ebp + 0x566], ebx
        R.eax = (R.m.u32(((0xadae18) | 0) >>> 0)) | 0; // 49efd8: mov eax, dword ptr [0xadae18]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 49efdd: inc eax
        R.m.w8(((R.esp + 0x220) | 0) >>> 0, 0x10); // 49efde: mov byte ptr [esp + 0x220], 0x10
        R.m.w32(((0xadae18) | 0) >>> 0, (R.eax >>> 0)); // 49efe6: mov dword ptr [0xadae18], eax
        R.sub((R.eax >>> 0), 0x1, 32); // 49efeb: cmp eax, 1
        if (!R.zf) { pc = 0x49f0ae; continue; } // 49efee: jne 0x49f0ae
        pc = 0x49eff4; continue;
      case 0x49eff4:
        R.push(0x8); // 49eff4: push 8
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 49eff6: call 0x944cf1
        R.edi = ((R.eax >>> 0)) | 0; // 49effb: mov edi, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 49effd: add esp, 4
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edi >>> 0)); // 49f000: mov dword ptr [esp + 0x10], edi
        R.sub((R.edi >>> 0), (R.ebx >>> 0), 32); // 49f004: cmp edi, ebx
        R.m.w8(((R.esp + 0x220) | 0) >>> 0, 0x11); // 49f006: mov byte ptr [esp + 0x220], 0x11
        if (R.zf) { pc = 0x49f031; continue; } // 49f00e: je 0x49f031
        pc = 0x49f010; continue;
      case 0x49f010:
        R.push(0x26b); // 49f010: push 0x26b
        R.push(0x99cac8); // 49f015: push 0x99cac8
        R.push(0x987da0); // 49f01a: push 0x987da0
        R.call(0x90bde0, { n: 2, thisEcx: false, calleeClean: false }); // 49f01f: call 0x90bde0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 49f024: add esp, 8
        R.ecx = ((R.edi >>> 0)) | 0; // 49f027: mov ecx, edi
        R.push((R.eax >>> 0)); // 49f029: push eax
        R.call(0x58e280, { n: 2, thisEcx: true, calleeClean: true }); // 49f02a: call 0x58e280
        pc = 0x49f033; continue; // 49f02f: jmp 0x49f033
      case 0x49f031:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 49f031: xor eax, eax
        pc = 0x49f033; continue;
      case 0x49f033:
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 49f033: cmp eax, ebx
        R.m.w8(((R.esp + 0x220) | 0) >>> 0, 0x10); // 49f035: mov byte ptr [esp + 0x220], 0x10
        R.m.w32(((0xadae14) | 0) >>> 0, (R.eax >>> 0)); // 49f03d: mov dword ptr [0xadae14], eax
        if (!R.zf) { pc = 0x49f0ae; continue; } // 49f042: jne 0x49f0ae
        pc = 0x49f044; continue;
      case 0x49f044:
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 49f044: lea eax, [esp + 0x18]
        R.ecx = (((R.esp + 0x118) | 0)) | 0; // 49f048: lea ecx, [esp + 0x118]
        R.push((R.eax >>> 0)); // 49f04f: push eax
        R.push((R.ecx >>> 0)); // 49f050: push ecx
        R.push((R.ebx >>> 0)); // 49f051: push ebx
        R.push((R.ebx >>> 0)); // 49f052: push ebx
        R.push(0x99ca94); // 49f053: push 0x99ca94
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 49f058: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 49f05d: add esp, 0x14
        R.edx = (((R.esp + 0x18) | 0)) | 0; // 49f060: lea edx, [esp + 0x18]
        R.eax = (((R.esp + 0x118) | 0)) | 0; // 49f064: lea eax, [esp + 0x118]
        R.push(0x59); // 49f06b: push 0x59
        R.push((R.edx >>> 0)); // 49f06d: push edx
        R.push((R.eax >>> 0)); // 49f06e: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 49f06f: call 0x90d130
        R.push((R.eax >>> 0)); // 49f074: push eax
        R.push(0x9870e8); // 49f075: push 0x9870e8
        R.push(0xae24d0); // 49f07a: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 49f07f: call 0x944c9f
        R.push((R.ebx >>> 0)); // 49f084: push ebx
        R.push(0xae24d0); // 49f085: push 0xae24d0
        R.push(0x9870e0); // 49f08a: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 49f08f: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 49f094: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 49f097: mov dword ptr [0xb67a34], ebx
        R.call(0x5cc7d0, { n: 0, thisEcx: false, calleeClean: false }); // 49f09d: call 0x5cc7d0
        R.call(0x5a8f60, { n: 0, thisEcx: false, calleeClean: false }); // 49f0a2: call 0x5a8f60
        R.push(0xffffffff); // 49f0a7: push -1
        throw new Error('C++-undtagelse (0x945934)'); // 49f0a9: call 0x945934
        pc = 0x49f0ae; continue;
      case 0x49f0ae:
        R.eax = ((R.eax & 0xffffff00) | (((0xfe) & 0xff) << 0)) | 0; // 49f0ae: mov al, 0xfe
        R.ecx = (0x19) | 0; // 49f0b0: mov ecx, 0x19
        R.m.w8(((R.ebp + 0x18) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 49f0b5: mov byte ptr [ebp + 0x18], al
        R.m.w8(((R.ebp + 0x25) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 49f0b8: mov byte ptr [ebp + 0x25], al
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 49f0bb: xor eax, eax
        R.edi = (((R.ebp + 0x56a) | 0)) | 0; // 49f0bd: lea edi, [ebp + 0x56a]
        R.m.w32(((R.ebp + 0xc) | 0) >>> 0, (R.ebx >>> 0)); // 49f0c3: mov dword ptr [ebp + 0xc], ebx
        R.m.w32(((R.ebp + 0x10) | 0) >>> 0, (R.ebx >>> 0)); // 49f0c6: mov dword ptr [ebp + 0x10], ebx
        R.m.w32(((R.ebp + 0x14) | 0) >>> 0, (R.ebx >>> 0)); // 49f0c9: mov dword ptr [ebp + 0x14], ebx
        R.m.w32(((R.ebp + 0x19) | 0) >>> 0, (R.ebx >>> 0)); // 49f0cc: mov dword ptr [ebp + 0x19], ebx
        R.m.w32(((R.ebp + 0x1d) | 0) >>> 0, (R.ebx >>> 0)); // 49f0cf: mov dword ptr [ebp + 0x1d], ebx
        R.m.w32(((R.ebp + 0x21) | 0) >>> 0, (R.ebx >>> 0)); // 49f0d2: mov dword ptr [ebp + 0x21], ebx
        R.m.w32(((R.ebp) | 0) >>> 0, (R.ebx >>> 0)); // 49f0d5: mov dword ptr [ebp], ebx
        R.m.w32(((R.ebp + 0x4) | 0) >>> 0, (R.ebx >>> 0)); // 49f0d8: mov dword ptr [ebp + 4], ebx
        R.m.w32(((R.ebp + 0x8) | 0) >>> 0, (R.ebx >>> 0)); // 49f0db: mov dword ptr [ebp + 8], ebx
        R.push((R.esi >>> 0)); // 49f0de: push esi
        R.str('rep stosd'); // 49f0df: rep stosd dword ptr es:[edi], eax
        R.call(0x4ad8c0, { n: 0, thisEcx: false, calleeClean: false }); // 49f0e1: call 0x4ad8c0
        R.eax = (((R.ebp + 0x28f) | 0)) | 0; // 49f0e6: lea eax, [ebp + 0x28f]
        R.push((R.eax >>> 0)); // 49f0ec: push eax
        R.call(0x4ad8c0, { n: 0, thisEcx: false, calleeClean: false }); // 49f0ed: call 0x4ad8c0
        R.ecx = (R.m.u32(((R.esp + 0x230) | 0) >>> 0)) | 0; // 49f0f2: mov ecx, dword ptr [esp + 0x230]
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 49f0f9: or eax, 0xffffffff
        R.m.w32(((R.ebp + 0x4f8) | 0) >>> 0, (R.eax >>> 0)); // 49f0fc: mov dword ptr [ebp + 0x4f8], eax
        R.m.w32(((R.ebp + 0x4fc) | 0) >>> 0, (R.eax >>> 0)); // 49f102: mov dword ptr [ebp + 0x4fc], eax
        R.m.w32(((R.ebp + 0x502) | 0) >>> 0, (R.ecx >>> 0)); // 49f108: mov dword ptr [ebp + 0x502], ecx
        R.ecx = (0x17) | 0; // 49f10e: mov ecx, 0x17
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 49f113: xor eax, eax
        R.edi = (((R.ebp + 0x506) | 0)) | 0; // 49f115: lea edi, [ebp + 0x506]
        R.m.w16(((R.ebp + 0x500) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 49f11b: mov word ptr [ebp + 0x500], bx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 49f122: add esp, 8
        R.str('rep stosd'); // 49f125: rep stosd dword ptr es:[edi], eax
        R.ecx = ((R.ebp >>> 0)) | 0; // 49f127: mov ecx, ebp
        R.m.w32(((R.ebp + 0x562) | 0) >>> 0, (R.ebx >>> 0)); // 49f129: mov dword ptr [ebp + 0x562], ebx
        R.call(0x4ad680, { n: 0, thisEcx: true, calleeClean: false }); // 49f12f: call 0x4ad680
        R.ecx = (R.m.u32(((R.esp + 0x218) | 0) >>> 0)) | 0; // 49f134: mov ecx, dword ptr [esp + 0x218]
        R.edi = (R.pop()) | 0; // 49f13b: pop edi
        R.eax = ((R.ebp >>> 0)) | 0; // 49f13c: mov eax, ebp
        R.esi = (R.pop()) | 0; // 49f13e: pop esi
        R.ebp = (R.pop()) | 0; // 49f13f: pop ebp
        R.ebx = (R.pop()) | 0; // 49f140: pop ebx
        /* fs */ // 49f141: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x214, 32)) | 0; // 49f148: add esp, 0x214
        return R.ret(1); // 49f14e: ret 4
      default: throw new Error(`f_49ee70: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
