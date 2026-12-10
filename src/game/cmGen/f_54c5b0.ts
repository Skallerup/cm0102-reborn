// 0x54c5b0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 417c10=2tc, 54c8e0=2tc, 94627a=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_54c5b0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x54c5b0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x54c5b0:
        R.esp = (R.sub((R.esp >>> 0), 0x10, 32)) | 0; // 54c5b0: sub esp, 0x10
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((0xae2469) | 0) >>> 0)) & 0xff) << 0)) | 0; // 54c5b3: mov al, byte ptr [0xae2469]
        R.push((R.ebx >>> 0)); // 54c5b8: push ebx
        R.ebx = (0x1) | 0; // 54c5b9: mov ebx, 1
        R.push((R.esi >>> 0)); // 54c5be: push esi
        R.push((R.edi >>> 0)); // 54c5bf: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 54c5c0: mov edi, ecx
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 54c5c2: test bl, al
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, 0x0); // 54c5c4: mov dword ptr [esp + 0xc], 0
        if (!R.zf) { pc = 0x54c5fd; continue; } // 54c5cc: jne 0x54c5fd
        pc = 0x54c5ce; continue;
      case 0x54c5ce:
        R.edx = ((R.edx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 54c5ce: mov dl, al
        R.push(0x54c760); // 54c5d0: push 0x54c760
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) | ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 54c5d5: or dl, bl
        R.m.w16(((0xae2420) | 0) >>> 0, 0x28); // 54c5d7: mov word ptr [0xae2420], 0x28
        R.m.w8(((0xae2469) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 54c5e0: mov byte ptr [0xae2469], dl
        R.m.w16(((0xae2422) | 0) >>> 0, 0x7b4); // 54c5e6: mov word ptr [0xae2422], 0x7b4
        R.m.w32(((0xae2424) | 0) >>> 0, (R.ebx >>> 0)); // 54c5ef: mov dword ptr [0xae2424], ebx
        R.call(0x94627a, { n: 1, thisEcx: false, calleeClean: false }); // 54c5f5: call 0x94627a
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 54c5fa: add esp, 4
        pc = 0x54c5fd; continue;
      case 0x54c5fd:
        R.esi = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 54c5fd: mov esi, dword ptr [esp + 0x24]
        R.logic(((R.esi >>> 0) & 0xffff) & ((R.esi >>> 0) & 0xffff), 16); // 54c601: test si, si
        if (!R.cL) { pc = 0x54c656; continue; } // 54c604: jge 0x54c656
        pc = 0x54c606; continue;
      case 0x54c606:
        R.eax = (((R.esp + 0xc) | 0)) | 0; // 54c606: lea eax, [esp + 0xc]
        R.push((R.edi >>> 0)); // 54c60a: push edi
        R.push((R.eax >>> 0)); // 54c60b: push eax
        R.ecx = (0xae2420) | 0; // 54c60c: mov ecx, 0xae2420
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 54c611: call 0x417c10
        R.esi = (R.neg((R.esi >>> 0), 32)) | 0; // 54c616: neg esi
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 54c618: lea ecx, [esp + 0xc]
        R.push((R.esi >>> 0)); // 54c61c: push esi
        R.push((R.ecx >>> 0)); // 54c61d: push ecx
        R.ecx = (0xae2420) | 0; // 54c61e: mov ecx, 0xae2420
        R.call(0x54c8e0, { n: 2, thisEcx: true, calleeClean: true }); // 54c623: call 0x54c8e0
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 54c628: lea edx, [esp + 0x14]
        R.push((R.eax >>> 0)); // 54c62c: push eax
        R.push((R.edx >>> 0)); // 54c62d: push edx
        R.ecx = (0xae2420) | 0; // 54c62e: mov ecx, 0xae2420
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 54c633: call 0x417c10
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 54c638: mov eax, dword ptr [esp + 0x20]
        R.ecx = (R.m.u32(((0xae2420) | 0) >>> 0)) | 0; // 54c63c: mov ecx, dword ptr [0xae2420]
        R.edi = (R.pop()) | 0; // 54c642: pop edi
        R.esi = (R.pop()) | 0; // 54c643: pop esi
        R.m.w32(((R.eax) | 0) >>> 0, (R.ecx >>> 0)); // 54c644: mov dword ptr [eax], ecx
        R.edx = (R.m.u32(((0xae2424) | 0) >>> 0)) | 0; // 54c646: mov edx, dword ptr [0xae2424]
        R.m.w32(((R.eax + 0x4) | 0) >>> 0, (R.edx >>> 0)); // 54c64c: mov dword ptr [eax + 4], edx
        R.ebx = (R.pop()) | 0; // 54c64f: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 54c650: add esp, 0x10
        return R.ret(2); // 54c653: ret 8
      case 0x54c656:
        R.push((R.ebp >>> 0)); // 54c656: push ebp
        R.ebp = ((R.ebp & 0xffff0000) | (((R.m.u16(((R.edi + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 54c657: mov bp, word ptr [edi + 2]
        R.m.w16(((0xae2422) | 0) >>> 0, ((R.ebp >>> 0) & 0xffff)); // 54c65b: mov word ptr [0xae2422], bp
        R.edi = ((R.edi & 0xffff0000) | (((R.m.u16(((R.edi) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 54c662: mov di, word ptr [edi]
        R.edi = ((R.edi & 0xffff0000) | (((R.add(((R.edi >>> 0) & 0xffff), ((R.esi >>> 0) & 0xffff), 16)) & 0xffff) << 0)) | 0; // 54c665: add di, si
        R.m.w16(((0xae2420) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 54c668: mov word ptr [0xae2420], di
        pc = 0x54c66f; continue;
      case 0x54c66f:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 54c66f: xor ecx, ecx
        R.ecx = ((R.ecx & 0xffff0000) | (((((R.ebp >>> 0) & 0xffff)) & 0xffff) << 0)) | 0; // 54c671: mov cx, bp
        R.eax = ((R.ecx >>> 0)) | 0; // 54c674: mov eax, ecx
        R.eax = (R.logic((R.eax >>> 0) & 0x80000001, 32)) | 0; // 54c676: and eax, 0x80000001
        if (!R.sf) { pc = 0x54c682; continue; } // 54c67b: jns 0x54c682
        pc = 0x54c67d; continue;
      case 0x54c67d:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 54c67d: dec eax
        R.eax = (R.logic((R.eax >>> 0) | 0xfffffffe, 32)) | 0; // 54c67e: or eax, 0xfffffffe
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 54c681: inc eax
        pc = 0x54c682; continue;
      case 0x54c682:
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 54c682: cmp eax, ebx
        if (R.zf) { pc = 0x54c6c3; continue; } // 54c684: je 0x54c6c3
        pc = 0x54c686; continue;
      case 0x54c686:
        R.edx = ((R.ecx >>> 0)) | 0; // 54c686: mov edx, ecx
        R.edx = (R.logic((R.edx >>> 0) & 0x80000003, 32)) | 0; // 54c688: and edx, 0x80000003
        if (!R.sf) { pc = 0x54c695; continue; } // 54c68e: jns 0x54c695
        pc = 0x54c690; continue;
      case 0x54c690:
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 54c690: dec edx
        R.edx = (R.logic((R.edx >>> 0) | 0xfffffffc, 32)) | 0; // 54c691: or edx, 0xfffffffc
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 54c694: inc edx
        pc = 0x54c695; continue;
      case 0x54c695:
        if (!R.zf) { pc = 0x54c6c3; continue; } // 54c695: jne 0x54c6c3
        pc = 0x54c697; continue;
      case 0x54c697:
        R.eax = ((R.ecx >>> 0)) | 0; // 54c697: mov eax, ecx
        R.esi = (0x64) | 0; // 54c699: mov esi, 0x64
        R.edx = R.eax < 0 ? -1 : 0; // 54c69e: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.esi >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 54c69f: idiv esi
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 54c6a1: test edx, edx
        if (!R.zf) { pc = 0x54c6b3; continue; } // 54c6a3: jne 0x54c6b3
        pc = 0x54c6a5; continue;
      case 0x54c6a5:
        R.eax = ((R.ecx >>> 0)) | 0; // 54c6a5: mov eax, ecx
        R.ecx = (0x190) | 0; // 54c6a7: mov ecx, 0x190
        R.edx = R.eax < 0 ? -1 : 0; // 54c6ac: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ecx >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 54c6ad: idiv ecx
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 54c6af: test edx, edx
        if (!R.zf) { pc = 0x54c6c3; continue; } // 54c6b1: jne 0x54c6c3
        pc = 0x54c6b3; continue;
      case 0x54c6b3:
        R.sub(((R.edi >>> 0) & 0xffff), 0x16d, 16); // 54c6b3: cmp di, 0x16d
        if (R.cLE) { pc = 0x54c6d3; continue; } // 54c6b8: jle 0x54c6d3
        pc = 0x54c6ba; continue;
      case 0x54c6ba:
        R.edi = ((R.edi & 0xffff0000) | (((R.add(((R.edi >>> 0) & 0xffff), 0xfe92, 16)) & 0xffff) << 0)) | 0; // 54c6ba: add di, 0xfe92
        R.ebp = ((R.ebp & 0xffff0000) | (((R.incdec(((R.ebp >>> 0) & 0xffff), 1, 16)) & 0xffff) << 0)) | 0; // 54c6bf: inc bp
        pc = 0x54c66f; continue; // 54c6c1: jmp 0x54c66f
      case 0x54c6c3:
        R.sub(((R.edi >>> 0) & 0xffff), 0x16c, 16); // 54c6c3: cmp di, 0x16c
        if (R.cLE) { pc = 0x54c6d3; continue; } // 54c6c8: jle 0x54c6d3
        pc = 0x54c6ca; continue;
      case 0x54c6ca:
        R.edi = ((R.edi & 0xffff0000) | (((R.add(((R.edi >>> 0) & 0xffff), 0xfe93, 16)) & 0xffff) << 0)) | 0; // 54c6ca: add di, 0xfe93
        R.ebp = ((R.ebp & 0xffff0000) | (((R.incdec(((R.ebp >>> 0) & 0xffff), 1, 16)) & 0xffff) << 0)) | 0; // 54c6cf: inc bp
        pc = 0x54c66f; continue; // 54c6d1: jmp 0x54c66f
      case 0x54c6d3:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 54c6d3: xor ecx, ecx
        R.m.w16(((0xae2422) | 0) >>> 0, ((R.ebp >>> 0) & 0xffff)); // 54c6d5: mov word ptr [0xae2422], bp
        R.ecx = ((R.ecx & 0xffff0000) | (((((R.ebp >>> 0) & 0xffff)) & 0xffff) << 0)) | 0; // 54c6dc: mov cx, bp
        R.m.w16(((0xae2420) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 54c6df: mov word ptr [0xae2420], di
        R.edx = ((R.ecx >>> 0)) | 0; // 54c6e6: mov edx, ecx
        R.edx = (R.logic((R.edx >>> 0) & 0x80000001, 32)) | 0; // 54c6e8: and edx, 0x80000001
        if (!R.sf) { pc = 0x54c6f5; continue; } // 54c6ee: jns 0x54c6f5
        pc = 0x54c6f0; continue;
      case 0x54c6f0:
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 54c6f0: dec edx
        R.edx = (R.logic((R.edx >>> 0) | 0xfffffffe, 32)) | 0; // 54c6f1: or edx, 0xfffffffe
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 54c6f4: inc edx
        pc = 0x54c6f5; continue;
      case 0x54c6f5:
        R.sub((R.edx >>> 0), (R.ebx >>> 0), 32); // 54c6f5: cmp edx, ebx
        R.ebp = (R.pop()) | 0; // 54c6f7: pop ebp
        if (R.zf) { pc = 0x54c72e; continue; } // 54c6f8: je 0x54c72e
        pc = 0x54c6fa; continue;
      case 0x54c6fa:
        R.eax = ((R.ecx >>> 0)) | 0; // 54c6fa: mov eax, ecx
        R.eax = (R.logic((R.eax >>> 0) & 0x80000003, 32)) | 0; // 54c6fc: and eax, 0x80000003
        if (!R.sf) { pc = 0x54c708; continue; } // 54c701: jns 0x54c708
        pc = 0x54c703; continue;
      case 0x54c703:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 54c703: dec eax
        R.eax = (R.logic((R.eax >>> 0) | 0xfffffffc, 32)) | 0; // 54c704: or eax, 0xfffffffc
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 54c707: inc eax
        pc = 0x54c708; continue;
      case 0x54c708:
        if (!R.zf) { pc = 0x54c72e; continue; } // 54c708: jne 0x54c72e
        pc = 0x54c70a; continue;
      case 0x54c70a:
        R.eax = ((R.ecx >>> 0)) | 0; // 54c70a: mov eax, ecx
        R.esi = (0x64) | 0; // 54c70c: mov esi, 0x64
        R.edx = R.eax < 0 ? -1 : 0; // 54c711: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.esi >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 54c712: idiv esi
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 54c714: test edx, edx
        if (!R.zf) { pc = 0x54c726; continue; } // 54c716: jne 0x54c726
        pc = 0x54c718; continue;
      case 0x54c718:
        R.eax = ((R.ecx >>> 0)) | 0; // 54c718: mov eax, ecx
        R.ecx = (0x190) | 0; // 54c71a: mov ecx, 0x190
        R.edx = R.eax < 0 ? -1 : 0; // 54c71f: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ecx >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 54c720: idiv ecx
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 54c722: test edx, edx
        if (!R.zf) { pc = 0x54c72e; continue; } // 54c724: jne 0x54c72e
        pc = 0x54c726; continue;
      case 0x54c726:
        R.m.w32(((0xae2424) | 0) >>> 0, (R.ebx >>> 0)); // 54c726: mov dword ptr [0xae2424], ebx
        pc = 0x54c738; continue; // 54c72c: jmp 0x54c738
      case 0x54c72e:
        R.m.w32(((0xae2424) | 0) >>> 0, 0x0); // 54c72e: mov dword ptr [0xae2424], 0
        pc = 0x54c738; continue;
      case 0x54c738:
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 54c738: mov eax, dword ptr [esp + 0x20]
        R.edx = (R.m.u32(((0xae2420) | 0) >>> 0)) | 0; // 54c73c: mov edx, dword ptr [0xae2420]
        R.edi = (R.pop()) | 0; // 54c742: pop edi
        R.esi = (R.pop()) | 0; // 54c743: pop esi
        R.m.w32(((R.eax) | 0) >>> 0, (R.edx >>> 0)); // 54c744: mov dword ptr [eax], edx
        R.ecx = (R.m.u32(((0xae2424) | 0) >>> 0)) | 0; // 54c746: mov ecx, dword ptr [0xae2424]
        R.m.w32(((R.eax + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 54c74c: mov dword ptr [eax + 4], ecx
        R.ebx = (R.pop()) | 0; // 54c74f: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 54c750: add esp, 0x10
        return R.ret(2); // 54c753: ret 8
      default: throw new Error(`f_54c5b0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
