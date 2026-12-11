// 0x9149f0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 49ee70=1tc, 518640=0t, 518790=0t, 51fc00=1tc, 5e8290=9, 90d130=0, 915d40=0t, 916250=0t, 916cd0=0t, 917db0=0t, 944c9f=0, 944cf1=1, 944cff=5t, 944e46=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_9149f0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x9149f0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x9149f0:
        R.push(0xffffffff); // 9149f0: push -1
        R.push(0x965829); // 9149f2: push 0x965829
        R.eax = (0) | 0; // 9149f7: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 9149fd: push eax
        /* fs */ // 9149fe: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x208, 32)) | 0; // 914a05: sub esp, 0x208
        R.push((R.ebx >>> 0)); // 914a0b: push ebx
        R.push((R.esi >>> 0)); // 914a0c: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 914a0d: mov esi, ecx
        R.push((R.edi >>> 0)); // 914a0f: push edi
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.esi >>> 0)); // 914a10: mov dword ptr [esp + 0x10], esi
        R.call(0x518640, { n: 0, thisEcx: true, calleeClean: false }); // 914a14: call 0x518640
        R.edi = ((R.edi & 0xffff0000) | (((R.m.u16(((R.esp + 0x224) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 914a19: mov di, word ptr [esp + 0x224]
        R.ecx = (R.m.u32(((R.esp + 0x228) | 0) >>> 0)) | 0; // 914a21: mov ecx, dword ptr [esp + 0x228]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 914a28: xor ebx, ebx
        R.eax = (0x7) | 0; // 914a2a: mov eax, 7
        R.m.w32(((R.esi) | 0) >>> 0, 0x970c24); // 914a2f: mov dword ptr [esi], 0x970c24
        R.m.w16(((R.esi + 0x40) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 914a35: mov word ptr [esi + 0x40], di
        R.m.w8(((R.esi + 0xab) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 914a39: mov byte ptr [esi + 0xab], bl
        R.m.w8(((R.esi + 0x44) | 0) >>> 0, 0xff); // 914a3f: mov byte ptr [esi + 0x44], 0xff
        R.m.w32(((R.esi + 0x30) | 0) >>> 0, 0xffffffff); // 914a43: mov dword ptr [esi + 0x30], 0xffffffff
        R.m.w32(((R.esi + 0x2c) | 0) >>> 0, (R.eax >>> 0)); // 914a4a: mov dword ptr [esi + 0x2c], eax
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 914a4d: mov dword ptr [esi + 4], ecx
        R.m.w8(((R.esi + 0x42) | 0) >>> 0, 0x4); // 914a50: mov byte ptr [esi + 0x42], 4
        R.m.w32(((R.esi + 0x1c) | 0) >>> 0, 0xffffffff); // 914a54: mov dword ptr [esi + 0x1c], 0xffffffff
        R.edx = (R.m.u32(((0x9cf774) | 0) >>> 0)) | 0; // 914a5b: mov edx, dword ptr [0x9cf774]
        R.push(0x1); // 914a61: push 1
        R.ecx = ((R.esi >>> 0)) | 0; // 914a63: mov ecx, esi
        R.m.w32(((R.esp + 0x220) | 0) >>> 0, (R.ebx >>> 0)); // 914a65: mov dword ptr [esp + 0x220], ebx
        R.m.w32(((R.esi + 0x20) | 0) >>> 0, (R.edx >>> 0)); // 914a6c: mov dword ptr [esi + 0x20], edx
        R.m.w8(((R.esi + 0x49) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 914a6f: mov byte ptr [esi + 0x49], al
        R.m.w8(((R.esi + 0x4a) | 0) >>> 0, 0x3); // 914a72: mov byte ptr [esi + 0x4a], 3
        R.m.w8(((R.esi + 0x50) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 914a76: mov byte ptr [esi + 0x50], bl
        R.m.w8(((R.esi + 0x51) | 0) >>> 0, 0xa); // 914a79: mov byte ptr [esi + 0x51], 0xa
        R.call(0x51fc00, { n: 1, thisEcx: true, calleeClean: true }); // 914a7d: call 0x51fc00
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 914a82: test eax, eax
        if (!R.zf) { pc = 0x914c78; continue; } // 914a84: jne 0x914c78
        pc = 0x914a8a; continue;
      case 0x914a8a:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 914a8a: mov ax, word ptr [esi + 0x40]
        R.ecx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 914a8e: movsx ecx, ax
        R.ecx = (R.sub((R.ecx >>> 0), 0x7d0, 32)) | 0; // 914a91: sub ecx, 0x7d0
        R.ecx = (R.logic((R.ecx >>> 0) & 0x80000003, 32)) | 0; // 914a97: and ecx, 0x80000003
        if (!R.sf) { pc = 0x914aa4; continue; } // 914a9d: jns 0x914aa4
        pc = 0x914a9f; continue;
      case 0x914a9f:
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 914a9f: dec ecx
        R.ecx = (R.logic((R.ecx >>> 0) | 0xfffffffc, 32)) | 0; // 914aa0: or ecx, 0xfffffffc
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 914aa3: inc ecx
        pc = 0x914aa4; continue;
      case 0x914aa4:
        R.sub((R.ecx >>> 0), 0x1, 32); // 914aa4: cmp ecx, 1
        if (!R.zf) { pc = 0x914aae; continue; } // 914aa7: jne 0x914aae
        pc = 0x914aa9; continue;
      case 0x914aa9:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 914aa9: dec eax
        R.m.w16(((R.esi + 0x40) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 914aaa: mov word ptr [esi + 0x40], ax
        pc = 0x914aae; continue;
      case 0x914aae:
        R.edx = (((R.m.u16(((R.esi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 914aae: movsx edx, word ptr [esi + 0x40]
        R.edx = (R.sub((R.edx >>> 0), 0x7d0, 32)) | 0; // 914ab2: sub edx, 0x7d0
        R.edx = (R.logic((R.edx >>> 0) & 0x80000003, 32)) | 0; // 914ab8: and edx, 0x80000003
        if (!R.sf) { pc = 0x914ac5; continue; } // 914abe: jns 0x914ac5
        pc = 0x914ac0; continue;
      case 0x914ac0:
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 914ac0: dec edx
        R.edx = (R.logic((R.edx >>> 0) | 0xfffffffc, 32)) | 0; // 914ac1: or edx, 0xfffffffc
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 914ac4: inc edx
        pc = 0x914ac5; continue;
      case 0x914ac5:
        if (R.zf) { pc = 0x914ae2; continue; } // 914ac5: je 0x914ae2
        pc = 0x914ac7; continue;
      case 0x914ac7:
        R.m.w16(((R.esi + 0x40) | 0) >>> 0, R.incdec(R.m.u16(((R.esi + 0x40) | 0) >>> 0), 1, 16)); // 914ac7: inc word ptr [esi + 0x40]
        R.eax = (((R.m.u16(((R.esi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 914acb: movsx eax, word ptr [esi + 0x40]
        R.eax = (R.sub((R.eax >>> 0), 0x7d0, 32)) | 0; // 914acf: sub eax, 0x7d0
        R.eax = (R.logic((R.eax >>> 0) & 0x80000003, 32)) | 0; // 914ad4: and eax, 0x80000003
        if (!R.sf) { pc = 0x914ae0; continue; } // 914ad9: jns 0x914ae0
        pc = 0x914adb; continue;
      case 0x914adb:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 914adb: dec eax
        R.eax = (R.logic((R.eax >>> 0) | 0xfffffffc, 32)) | 0; // 914adc: or eax, 0xfffffffc
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 914adf: inc eax
        pc = 0x914ae0; continue;
      case 0x914ae0:
        if (!R.zf) { pc = 0x914ac7; continue; } // 914ae0: jne 0x914ac7
        pc = 0x914ae2; continue;
      case 0x914ae2:
        R.eax = (R.m.u32(((R.esi + 0x2c) | 0) >>> 0)) | 0; // 914ae2: mov eax, dword ptr [esi + 0x2c]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 914ae5: cmp eax, ebx
        if (R.cLE) { pc = 0x914afe; continue; } // 914ae7: jle 0x914afe
        pc = 0x914ae9; continue;
      case 0x914ae9:
        R.ecx = (((R.eax * 4) | 0)) | 0; // 914ae9: lea ecx, [eax*4]
        R.push((R.ecx >>> 0)); // 914af0: push ecx
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 914af1: call 0x944e46
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 914af6: add esp, 4
        R.m.w32(((R.esi + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 914af9: mov dword ptr [esi + 0xc], eax
        pc = 0x914b01; continue; // 914afc: jmp 0x914b01
      case 0x914afe:
        R.m.w32(((R.esi + 0xc) | 0) >>> 0, (R.ebx >>> 0)); // 914afe: mov dword ptr [esi + 0xc], ebx
        pc = 0x914b01; continue;
      case 0x914b01:
        R.ecx = ((R.esi >>> 0)) | 0; // 914b01: mov ecx, esi
        R.m.w8(((R.esi + 0xb1) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 914b03: mov byte ptr [esi + 0xb1], bl
        R.call(0x916250, { n: 0, thisEcx: true, calleeClean: false }); // 914b09: call 0x916250
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 914b0e: test eax, eax
        if (!R.zf) { pc = 0x914b41; continue; } // 914b10: jne 0x914b41
        pc = 0x914b12; continue;
      case 0x914b12:
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 914b12: lea edx, [esp + 0x14]
        R.eax = (((R.esp + 0x114) | 0)) | 0; // 914b16: lea eax, [esp + 0x114]
        R.push((R.edx >>> 0)); // 914b1d: push edx
        R.push((R.eax >>> 0)); // 914b1e: push eax
        R.push((R.ebx >>> 0)); // 914b1f: push ebx
        R.push((R.ebx >>> 0)); // 914b20: push ebx
        R.push(0xad4850); // 914b21: push 0xad4850
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 914b26: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 914b2b: add esp, 0x14
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 914b2e: lea ecx, [esp + 0x14]
        R.edx = (((R.esp + 0x114) | 0)) | 0; // 914b32: lea edx, [esp + 0x114]
        R.push(0x5e); // 914b39: push 0x5e
        R.push((R.ecx >>> 0)); // 914b3b: push ecx
        pc = 0x914c49; continue; // 914b3c: jmp 0x914c49
      case 0x914b41:
        R.push(0x5ce); // 914b41: push 0x5ce
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 914b46: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 914b4b: add esp, 4
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 914b4e: mov dword ptr [esp + 0xc], eax
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 914b52: cmp eax, ebx
        R.m.w8(((R.esp + 0x21c) | 0) >>> 0, 0x1); // 914b54: mov byte ptr [esp + 0x21c], 1
        if (R.zf) { pc = 0x914b68; continue; } // 914b5c: je 0x914b68
        pc = 0x914b5e; continue;
      case 0x914b5e:
        R.push((R.esi >>> 0)); // 914b5e: push esi
        R.ecx = ((R.eax >>> 0)) | 0; // 914b5f: mov ecx, eax
        R.call(0x49ee70, { n: 1, thisEcx: true, calleeClean: true }); // 914b61: call 0x49ee70
        pc = 0x914b6a; continue; // 914b66: jmp 0x914b6a
      case 0x914b68:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 914b68: xor eax, eax
        pc = 0x914b6a; continue;
      case 0x914b6a:
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 914b6a: cmp eax, ebx
        R.m.w8(((R.esp + 0x21c) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 914b6c: mov byte ptr [esp + 0x21c], bl
        R.m.w32(((R.esi + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 914b73: mov dword ptr [esi + 8], eax
        if (!R.zf) { pc = 0x914ba8; continue; } // 914b76: jne 0x914ba8
        pc = 0x914b78; continue;
      case 0x914b78:
        R.eax = (((R.esp + 0x114) | 0)) | 0; // 914b78: lea eax, [esp + 0x114]
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 914b7f: lea ecx, [esp + 0x14]
        R.push((R.eax >>> 0)); // 914b83: push eax
        R.push((R.ecx >>> 0)); // 914b84: push ecx
        R.push((R.ebx >>> 0)); // 914b85: push ebx
        R.push((R.ebx >>> 0)); // 914b86: push ebx
        R.push(0xad4850); // 914b87: push 0xad4850
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 914b8c: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 914b91: add esp, 0x14
        R.edx = (((R.esp + 0x114) | 0)) | 0; // 914b94: lea edx, [esp + 0x114]
        R.eax = (((R.esp + 0x14) | 0)) | 0; // 914b9b: lea eax, [esp + 0x14]
        R.push(0x66); // 914b9f: push 0x66
        R.push((R.edx >>> 0)); // 914ba1: push edx
        R.push((R.eax >>> 0)); // 914ba2: push eax
        pc = 0x914c4a; continue; // 914ba3: jmp 0x914c4a
      case 0x914ba8:
        R.ecx = ((R.esi >>> 0)) | 0; // 914ba8: mov ecx, esi
        R.call(0x917db0, { n: 0, thisEcx: true, calleeClean: false }); // 914baa: call 0x917db0
        R.ecx = ((R.esi >>> 0)) | 0; // 914baf: mov ecx, esi
        R.call(0x915d40, { n: 0, thisEcx: true, calleeClean: false }); // 914bb1: call 0x915d40
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 914bb6: test eax, eax
        if (!R.zf) { pc = 0x914be7; continue; } // 914bb8: jne 0x914be7
        pc = 0x914bba; continue;
      case 0x914bba:
        R.ecx = (((R.esp + 0x114) | 0)) | 0; // 914bba: lea ecx, [esp + 0x114]
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 914bc1: lea edx, [esp + 0x14]
        R.push((R.ecx >>> 0)); // 914bc5: push ecx
        R.push((R.edx >>> 0)); // 914bc6: push edx
        R.push((R.ebx >>> 0)); // 914bc7: push ebx
        R.push((R.ebx >>> 0)); // 914bc8: push ebx
        R.push(0xad4850); // 914bc9: push 0xad4850
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 914bce: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 914bd3: add esp, 0x14
        R.eax = (((R.esp + 0x114) | 0)) | 0; // 914bd6: lea eax, [esp + 0x114]
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 914bdd: lea ecx, [esp + 0x14]
        R.push(0x70); // 914be1: push 0x70
        R.push((R.eax >>> 0)); // 914be3: push eax
        R.push((R.ecx >>> 0)); // 914be4: push ecx
        pc = 0x914c4a; continue; // 914be5: jmp 0x914c4a
      case 0x914be7:
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 914be7: mov edx, dword ptr [esi]
        R.eax = (((R.esi + 0x3a) | 0)) | 0; // 914be9: lea eax, [esi + 0x3a]
        R.push((R.ebx >>> 0)); // 914bec: push ebx
        R.ecx = (((R.esi + 0x3c) | 0)) | 0; // 914bed: lea ecx, [esi + 0x3c]
        R.push((R.eax >>> 0)); // 914bf0: push eax
        R.push((R.ecx >>> 0)); // 914bf1: push ecx
        R.push(0xffffffff); // 914bf2: push -1
        R.ecx = ((R.esi >>> 0)) | 0; // 914bf4: mov ecx, esi
        R.callInd(R.m.u32(((R.edx + 0x3c) | 0) >>> 0)); // 914bf6: call dword ptr [edx + 0x3c]
        R.sub(R.m.u16(((R.esi + 0x40) | 0) >>> 0), ((R.edi >>> 0) & 0xffff), 16); // 914bf9: cmp word ptr [esi + 0x40], di
        R.m.w32(((R.esi + 0xa3) | 0) >>> 0, (R.eax >>> 0)); // 914bfd: mov dword ptr [esi + 0xa3], eax
        if (!R.cL) { pc = 0x914c0a; continue; } // 914c03: jge 0x914c0a
        pc = 0x914c05; continue;
      case 0x914c05:
        R.m.w32(((R.esi + 0x45) | 0) >>> 0, (R.ebx >>> 0)); // 914c05: mov dword ptr [esi + 0x45], ebx
        pc = 0x914c11; continue; // 914c08: jmp 0x914c11
      case 0x914c0a:
        R.ecx = ((R.esi >>> 0)) | 0; // 914c0a: mov ecx, esi
        R.call(0x916cd0, { n: 0, thisEcx: true, calleeClean: false }); // 914c0c: call 0x916cd0
        pc = 0x914c11; continue;
      case 0x914c11:
        R.ecx = ((R.esi >>> 0)) | 0; // 914c11: mov ecx, esi
        R.call(0x518790, { n: 0, thisEcx: true, calleeClean: false }); // 914c13: call 0x518790
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 914c18: test eax, eax
        if (!R.zf) { pc = 0x914c78; continue; } // 914c1a: jne 0x914c78
        pc = 0x914c1c; continue;
      case 0x914c1c:
        R.edx = (((R.esp + 0x114) | 0)) | 0; // 914c1c: lea edx, [esp + 0x114]
        R.eax = (((R.esp + 0x14) | 0)) | 0; // 914c23: lea eax, [esp + 0x14]
        R.push((R.edx >>> 0)); // 914c27: push edx
        R.push((R.eax >>> 0)); // 914c28: push eax
        R.push((R.ebx >>> 0)); // 914c29: push ebx
        R.push((R.ebx >>> 0)); // 914c2a: push ebx
        R.push(0xad4850); // 914c2b: push 0xad4850
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 914c30: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 914c35: add esp, 0x14
        R.ecx = (((R.esp + 0x114) | 0)) | 0; // 914c38: lea ecx, [esp + 0x114]
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 914c3f: lea edx, [esp + 0x14]
        R.push(0x8a); // 914c43: push 0x8a
        R.push((R.ecx >>> 0)); // 914c48: push ecx
        pc = 0x914c49; continue;
      case 0x914c49:
        R.push((R.edx >>> 0)); // 914c49: push edx
        pc = 0x914c4a; continue;
      case 0x914c4a:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 914c4a: call 0x90d130
        R.push((R.eax >>> 0)); // 914c4f: push eax
        R.push(0x9870e8); // 914c50: push 0x9870e8
        R.push(0xae24d0); // 914c55: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 914c5a: call 0x944c9f
        R.push((R.ebx >>> 0)); // 914c5f: push ebx
        R.push(0xae24d0); // 914c60: push 0xae24d0
        R.push(0x9870e0); // 914c65: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 914c6a: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 914c6f: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 914c72: mov dword ptr [0xb67a34], ebx
        pc = 0x914c78; continue;
      case 0x914c78:
        R.ecx = (R.m.u32(((R.esp + 0x214) | 0) >>> 0)) | 0; // 914c78: mov ecx, dword ptr [esp + 0x214]
        R.eax = ((R.esi >>> 0)) | 0; // 914c7f: mov eax, esi
        R.edi = (R.pop()) | 0; // 914c81: pop edi
        R.esi = (R.pop()) | 0; // 914c82: pop esi
        R.ebx = (R.pop()) | 0; // 914c83: pop ebx
        /* fs */ // 914c84: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x214, 32)) | 0; // 914c8b: add esp, 0x214
        return R.ret(2); // 914c91: ret 8
      default: throw new Error(`f_9149f0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
