// 0x93fb70 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 9443a0=2, 9445d0=2
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_93fb70(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x93fb70;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x93fb70:
        R.esp = (R.sub((R.esp >>> 0), 0x1c, 32)) | 0; // 93fb70: sub esp, 0x1c
        R.push((R.ebx >>> 0)); // 93fb73: push ebx
        R.ebx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 93fb74: mov ebx, dword ptr [esp + 0x24]
        R.push((R.ebp >>> 0)); // 93fb78: push ebp
        R.push((R.esi >>> 0)); // 93fb79: push esi
        R.ebp = (R.m.u32(((R.ebx + 0xce) | 0) >>> 0)) | 0; // 93fb7a: mov ebp, dword ptr [ebx + 0xce]
        R.eax = (R.m.u32(((R.ebx + 0xd6) | 0) >>> 0)) | 0; // 93fb80: mov eax, dword ptr [ebx + 0xd6]
        R.push((R.edi >>> 0)); // 93fb86: push edi
        R.edi = (R.m.u32(((R.ebx + 0xd2) | 0) >>> 0)) | 0; // 93fb87: mov edi, dword ptr [ebx + 0xd2]
        R.esi = (((R.ebp + 0x4) | 0)) | 0; // 93fb8d: lea esi, [ebp + 4]
        R.ecx = (R.m.u32(((R.ebx + 0xc4) | 0) >>> 0)) | 0; // 93fb90: mov ecx, dword ptr [ebx + 0xc4]
        R.m.w32(((R.ebx + 0xd6) | 0) >>> 0, (R.esi >>> 0)); // 93fb96: mov dword ptr [ebx + 0xd6], esi
        R.m.w32(((R.ebx + 0xce) | 0) >>> 0, (R.esi >>> 0)); // 93fb9c: mov dword ptr [ebx + 0xce], esi
        { const p = BigInt((((R.edi >>> 0)) | 0)) * BigInt((((R.esi >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.esi = (Number(BigInt.asIntN(32, p))) | 0; } // 93fba2: imul esi, edi
        R.edx = (R.m.u32(((R.ebx + 0xa8) | 0) >>> 0)) | 0; // 93fba5: mov edx, dword ptr [ebx + 0xa8]
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.eax >>> 0)); // 93fbab: mov dword ptr [esp + 0x28], eax
        R.eax = (0xffffff80) | 0; // 93fbaf: mov eax, 0xffffff80
        R.push((R.esi >>> 0)); // 93fbb4: push esi
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 93fbb5: add ecx, eax
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 93fbb7: add edx, eax
        R.m.w32(((R.ebx + 0xc4) | 0) >>> 0, (R.ecx >>> 0)); // 93fbb9: mov dword ptr [ebx + 0xc4], ecx
        R.ecx = (R.m.u32(((R.ebx + 0x4) | 0) >>> 0)) | 0; // 93fbbf: mov ecx, dword ptr [ebx + 4]
        R.push((R.ecx >>> 0)); // 93fbc2: push ecx
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edi >>> 0)); // 93fbc3: mov dword ptr [esp + 0x18], edi
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ebp >>> 0)); // 93fbc7: mov dword ptr [esp + 0x1c], ebp
        R.m.w32(((R.ebx + 0xa8) | 0) >>> 0, (R.edx >>> 0)); // 93fbcb: mov dword ptr [ebx + 0xa8], edx
        R.call(0x9443a0, { n: 2, thisEcx: false, calleeClean: false }); // 93fbd1: call 0x9443a0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 93fbd6: add esp, 8
        R.edx = ((R.eax >>> 0)) | 0; // 93fbd9: mov edx, eax
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 93fbdb: test esi, esi
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edx >>> 0)); // 93fbdd: mov dword ptr [esp + 0x1c], edx
        if (R.cLE) { pc = 0x93fbf9; continue; } // 93fbe1: jle 0x93fbf9
        pc = 0x93fbe3; continue;
      case 0x93fbe3:
        R.ecx = ((R.esi >>> 0)) | 0; // 93fbe3: mov ecx, esi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 93fbe5: xor eax, eax
        R.edi = ((R.edx >>> 0)) | 0; // 93fbe7: mov edi, edx
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 93fbe9: shr ecx, 2
        R.str('rep stosd'); // 93fbec: rep stosd dword ptr es:[edi], eax
        R.ecx = ((R.esi >>> 0)) | 0; // 93fbee: mov ecx, esi
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 93fbf0: and ecx, 3
        R.str('rep stosb'); // 93fbf3: rep stosb byte ptr es:[edi], al
        R.edi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 93fbf5: mov edi, dword ptr [esp + 0x10]
        pc = 0x93fbf9; continue;
      case 0x93fbf9:
        R.ecx = (R.m.u32(((R.ebx + 0xda) | 0) >>> 0)) | 0; // 93fbf9: mov ecx, dword ptr [ebx + 0xda]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 93fbff: test edi, edi
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ecx >>> 0)); // 93fc01: mov dword ptr [esp + 0x18], ecx
        if (R.cLE) { pc = 0x93fcce; continue; } // 93fc05: jle 0x93fcce
        pc = 0x93fc0b; continue;
      case 0x93fc0b:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 93fc0b: mov eax, dword ptr [esp + 0x10]
        R.edi = (((R.edx + 0x2) | 0)) | 0; // 93fc0f: lea edi, [edx + 2]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 93fc12: mov dword ptr [esp + 0x10], eax
        pc = 0x93fc16; continue;
      case 0x93fc16:
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 93fc16: xor esi, esi
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 93fc18: test ebp, ebp
        if (R.cLE) { pc = 0x93fcb0; continue; } // 93fc1a: jle 0x93fcb0
        pc = 0x93fc20; continue;
      case 0x93fc20:
        R.eax = (((R.edi + -0x2) | 0)) | 0; // 93fc20: lea eax, [edi - 2]
        R.ebp = ((R.ecx >>> 0)) | 0; // 93fc23: mov ebp, ecx
        R.ebp = (R.sub((R.ebp >>> 0), (R.eax >>> 0), 32)) | 0; // 93fc25: sub ebp, eax
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.ebp >>> 0)); // 93fc27: mov dword ptr [esp + 0x24], ebp
        pc = 0x93fc2b; continue;
      case 0x93fc2b:
        R.eax = (((R.edi + R.esi + -0x2) | 0)) | 0; // 93fc2b: lea eax, [edi + esi - 2]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 93fc2f: xor edx, edx
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 93fc31: mov dword ptr [esp + 0x20], eax
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + R.ebp) | 0) >>> 0)) & 0xff) << 0)) | 0; // 93fc35: mov dl, byte ptr [eax + ebp]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 93fc38: test edx, edx
        if (R.zf) { pc = 0x93fc9d; continue; } // 93fc3a: je 0x93fc9d
        pc = 0x93fc3c; continue;
      case 0x93fc3c:
        R.ebp = (((R.edx + 0xf) | 0)) | 0; // 93fc3c: lea ebp, [edx + 0xf]
        R.eax = (((R.edx + 0x1) | 0)) | 0; // 93fc3f: lea eax, [edx + 1]
        R.ebx = ((R.edx >>> 0)) | 0; // 93fc42: mov ebx, edx
        R.ecx = ((R.edx >>> 0)) | 0; // 93fc44: mov ecx, edx
        R.ebp = (R.sar((R.ebp >>> 0), 0x5, 32)) | 0; // 93fc46: sar ebp, 5
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 93fc49: sar eax, 1
        R.edx = (R.add((R.edx >>> 0), 0x4, 32)) | 0; // 93fc4b: add edx, 4
        R.eax = (R.sub((R.eax >>> 0), (R.ebp >>> 0), 32)) | 0; // 93fc4e: sub eax, ebp
        R.edx = (R.sar((R.edx >>> 0), 0x3, 32)) | 0; // 93fc50: sar edx, 3
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 93fc53: sub eax, edx
        R.edx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 93fc55: mov edx, dword ptr [esp + 0x20]
        R.ebx = (R.sar((R.ebx >>> 0), 0x6, 32)) | 0; // 93fc59: sar ebx, 6
        R.ecx = (R.sar((R.ecx >>> 0), 0x3, 32)) | 0; // 93fc5c: sar ecx, 3
        R.ecx = (R.sub((R.ecx >>> 0), (R.ebx >>> 0), 32)) | 0; // 93fc5f: sub ecx, ebx
        R.eax = (R.sub((R.eax >>> 0), (R.ebx >>> 0), 32)) | 0; // 93fc61: sub eax, ebx
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.edx) | 0) >>> 0)) & 0xff) << 0)) | 0; // 93fc63: mov bl, byte ptr [edx]
        R.ebp = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 93fc65: mov ebp, dword ptr [esp + 0x24]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 93fc69: add bl, cl
        R.m.w8(((R.edx) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 93fc6b: mov byte ptr [edx], bl
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.edi + R.esi + -0x1) | 0) >>> 0)) & 0xff) << 0)) | 0; // 93fc6d: mov bl, byte ptr [edi + esi - 1]
        R.edx = ((R.edx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 93fc71: mov dl, al
        R.edx = ((R.edx & 0xffffff00) | (((R.sub(((R.edx >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 93fc73: sub dl, cl
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 93fc75: add bl, dl
        R.m.w8(((R.edi + R.esi + -0x1) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 93fc77: mov byte ptr [edi + esi - 1], bl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + R.esi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 93fc7b: mov dl, byte ptr [edi + esi]
        R.edx = ((R.edx & 0xffffff00) | (((R.add(((R.edx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 93fc7e: add dl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.sub(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 93fc80: sub al, cl
        R.m.w8(((R.edi + R.esi) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 93fc82: mov byte ptr [edi + esi], dl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + R.esi + 0x1) | 0) >>> 0)) & 0xff) << 0)) | 0; // 93fc85: mov dl, byte ptr [edi + esi + 1]
        R.ebx = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 93fc89: mov ebx, dword ptr [esp + 0x30]
        R.edx = ((R.edx & 0xffffff00) | (((R.add(((R.edx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 93fc8d: add dl, al
        R.m.w8(((R.edi + R.esi + 0x1) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 93fc8f: mov byte ptr [edi + esi + 1], dl
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + R.esi + 0x2) | 0) >>> 0)) & 0xff) << 0)) | 0; // 93fc93: mov al, byte ptr [edi + esi + 2]
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 93fc97: add al, cl
        R.m.w8(((R.edi + R.esi + 0x2) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 93fc99: mov byte ptr [edi + esi + 2], al
        pc = 0x93fc9d; continue;
      case 0x93fc9d:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 93fc9d: mov eax, dword ptr [esp + 0x14]
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 93fca1: inc esi
        R.sub((R.esi >>> 0), (R.eax >>> 0), 32); // 93fca2: cmp esi, eax
        if (R.cL) { pc = 0x93fc2b; continue; } // 93fca4: jl 0x93fc2b
        pc = 0x93fca6; continue;
      case 0x93fca6:
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 93fca6: mov edx, dword ptr [esp + 0x1c]
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 93fcaa: mov ecx, dword ptr [esp + 0x18]
        R.ebp = ((R.eax >>> 0)) | 0; // 93fcae: mov ebp, eax
        pc = 0x93fcb0; continue;
      case 0x93fcb0:
        R.eax = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 93fcb0: mov eax, dword ptr [esp + 0x28]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 93fcb4: add ecx, eax
        R.eax = (((R.ebp + 0x4) | 0)) | 0; // 93fcb6: lea eax, [ebp + 4]
        R.edi = (R.add((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 93fcb9: add edi, eax
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 93fcbb: mov eax, dword ptr [esp + 0x10]
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 93fcbf: dec eax
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ecx >>> 0)); // 93fcc0: mov dword ptr [esp + 0x18], ecx
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 93fcc4: mov dword ptr [esp + 0x10], eax
        if (!R.zf) { pc = 0x93fc16; continue; } // 93fcc8: jne 0x93fc16
        pc = 0x93fcce; continue;
      case 0x93fcce:
        R.eax = (R.m.u32(((R.ebx + 0x4) | 0) >>> 0)) | 0; // 93fcce: mov eax, dword ptr [ebx + 4]
        R.ecx = (R.m.u32(((R.ebx + 0xda) | 0) >>> 0)) | 0; // 93fcd1: mov ecx, dword ptr [ebx + 0xda]
        R.sub((R.ecx >>> 0), R.m.u32(((R.eax + 0x64) | 0) >>> 0), 32); // 93fcd7: cmp ecx, dword ptr [eax + 0x64]
        if (!R.zf) { pc = 0x93fcf4; continue; } // 93fcda: jne 0x93fcf4
        pc = 0x93fcdc; continue;
      case 0x93fcdc:
        R.edi = (R.pop()) | 0; // 93fcdc: pop edi
        R.m.w32(((R.eax + 0x94) | 0) >>> 0, 0x1); // 93fcdd: mov dword ptr [eax + 0x94], 1
        R.esi = (R.pop()) | 0; // 93fce7: pop esi
        R.m.w32(((R.ebx + 0xda) | 0) >>> 0, (R.edx >>> 0)); // 93fce8: mov dword ptr [ebx + 0xda], edx
        R.ebp = (R.pop()) | 0; // 93fcee: pop ebp
        R.ebx = (R.pop()) | 0; // 93fcef: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x1c, 32)) | 0; // 93fcf0: add esp, 0x1c
        return R.ret(0); // 93fcf3: ret 
      case 0x93fcf4:
        R.push((R.ecx >>> 0)); // 93fcf4: push ecx
        R.push((R.eax >>> 0)); // 93fcf5: push eax
        R.call(0x9445d0, { n: 2, thisEcx: false, calleeClean: false }); // 93fcf6: call 0x9445d0
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 93fcfb: mov eax, dword ptr [esp + 0x24]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 93fcff: add esp, 8
        R.m.w32(((R.ebx + 0xda) | 0) >>> 0, (R.eax >>> 0)); // 93fd02: mov dword ptr [ebx + 0xda], eax
        R.edi = (R.pop()) | 0; // 93fd08: pop edi
        R.esi = (R.pop()) | 0; // 93fd09: pop esi
        R.ebp = (R.pop()) | 0; // 93fd0a: pop ebp
        R.ebx = (R.pop()) | 0; // 93fd0b: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x1c, 32)) | 0; // 93fd0c: add esp, 0x1c
        return R.ret(0); // 93fd0f: ret 
      default: throw new Error(`f_93fb70: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
