// 0x544710 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4cf5f0=2tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_544710(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x544710;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x544710:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 544710: mov cl, byte ptr [esp + 8]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 544714: test cl, cl
        if (!R.zf) { pc = 0x54471b; continue; } // 544716: jne 0x54471b
        pc = 0x544718; continue;
      case 0x544718:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 544718: xor eax, eax
        return R.ret(0); // 54471a: ret 
      case 0x54471b:
        R.push((R.ebx >>> 0)); // 54471b: push ebx
        R.push((R.ebp >>> 0)); // 54471c: push ebp
        R.ebp = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 54471d: mov ebp, dword ptr [esp + 0xc]
        R.push((R.esi >>> 0)); // 544721: push esi
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 544722: test cl, cl
        R.eax = (R.m.u32(((R.ebp + 0x61) | 0) >>> 0)) | 0; // 544724: mov eax, dword ptr [ebp + 0x61]
        R.push((R.edi >>> 0)); // 544727: push edi
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.eax + 0x45) | 0) >>> 0)) & 0xff) << 0)) | 0; // 544728: mov bl, byte ptr [eax + 0x45]
        if (R.cLE) { pc = 0x544767; continue; } // 54472b: jle 0x544767
        pc = 0x54472d; continue;
      case 0x54472d:
        R.esi = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 54472d: movsx esi, cl
        R.edx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 544730: movsx edx, bl
        R.edi = (((R.edx + R.esi) | 0)) | 0; // 544733: lea edi, [edx + esi]
        R.sub((R.edi >>> 0), 0xa, 32); // 544736: cmp edi, 0xa
        if (R.cLE) { pc = 0x544765; continue; } // 544739: jle 0x544765
        pc = 0x54473b; continue;
      case 0x54473b:
        R.push(0x15); // 54473b: push 0x15
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 54473d: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 544742: add esp, 4
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 544745: cmp eax, edi
        if (!R.cL) { pc = 0x54475b; continue; } // 544747: jge 0x54475b
        pc = 0x544749; continue;
      case 0x544749:
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 544749: inc esi
        R.push((R.esi >>> 0)); // 54474a: push esi
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 54474b: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x1c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 544750: mov cl, byte ptr [esp + 0x1c]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 544754: add esp, 4
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 544757: add al, bl
        pc = 0x5447b8; continue; // 544759: jmp 0x5447b8
      case 0x54475b:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 54475b: mov cl, byte ptr [esp + 0x18]
        R.eax = ((R.eax & 0xffffff00) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 54475f: mov al, bl
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 544761: add al, cl
        pc = 0x5447b8; continue; // 544763: jmp 0x5447b8
      case 0x544765:
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 544765: test cl, cl
        pc = 0x544767; continue;
      case 0x544767:
        if (!R.cL) { pc = 0x5447b4; continue; } // 544767: jge 0x5447b4
        pc = 0x544769; continue;
      case 0x544769:
        R.edi = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 544769: movsx edi, cl
        R.edx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 54476c: movsx edx, bl
        R.esi = (((R.edx + R.edi) | 0)) | 0; // 54476f: lea esi, [edx + edi]
        R.sub((R.esi >>> 0), 0xa, 32); // 544772: cmp esi, 0xa
        if (!R.cL) { pc = 0x5447b4; continue; } // 544775: jge 0x5447b4
        pc = 0x544777; continue;
      case 0x544777:
        R.ecx = (((R.m.u8(((R.eax + 0x2f) | 0) >>> 0)) << 24 >> 24)) | 0; // 544777: movsx ecx, byte ptr [eax + 0x2f]
        R.eax = (((R.m.u8(((R.ebp + 0x5a) | 0) >>> 0)) << 24 >> 24)) | 0; // 54477b: movsx eax, byte ptr [ebp + 0x5a]
        R.edx = (((R.m.u8(((R.ebp + 0x58) | 0) >>> 0)) << 24 >> 24)) | 0; // 54477f: movsx edx, byte ptr [ebp + 0x58]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 544783: add ecx, eax
        R.eax = (0x55555556) | 0; // 544785: mov eax, 0x55555556
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 54478a: add ecx, edx
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 54478c: imul ecx
        R.eax = ((R.edx >>> 0)) | 0; // 54478e: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 544790: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 544793: add edx, eax
        R.push((R.edx >>> 0)); // 544795: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 544796: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 54479b: add esp, 4
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 54479e: cmp eax, esi
        if (R.cLE) { pc = 0x54475b; continue; } // 5447a0: jle 0x54475b
        pc = 0x5447a2; continue;
      case 0x5447a2:
        R.edi = (R.incdec((R.edi >>> 0), -1, 32)) | 0; // 5447a2: dec edi
        R.push((R.edi >>> 0)); // 5447a3: push edi
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5447a4: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x1c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5447a9: mov cl, byte ptr [esp + 0x1c]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5447ad: add esp, 4
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 5447b0: add al, bl
        pc = 0x5447b8; continue; // 5447b2: jmp 0x5447b8
      case 0x5447b4:
        R.eax = ((R.eax & 0xffffff00) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 5447b4: mov al, bl
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 5447b6: add al, cl
        pc = 0x5447b8; continue;
      case 0x5447b8:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 5447b8: cmp al, 1
        if (!R.cL) { pc = 0x5447c3; continue; } // 5447ba: jge 0x5447c3
        pc = 0x5447bc; continue;
      case 0x5447bc:
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, 0x1); // 5447bc: mov byte ptr [esp + 0x18], 1
        pc = 0x5447d0; continue; // 5447c1: jmp 0x5447d0
      case 0x5447c3:
        R.sub(((R.eax >>> 0) & 0xff), 0x14, 8); // 5447c3: cmp al, 0x14
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, 0x14); // 5447c5: mov byte ptr [esp + 0x18], 0x14
        if (!R.cLE) { pc = 0x5447d0; continue; } // 5447ca: jg 0x5447d0
        pc = 0x5447cc; continue;
      case 0x5447cc:
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5447cc: mov byte ptr [esp + 0x18], al
        pc = 0x5447d0; continue;
      case 0x5447d0:
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 5447d0: mov eax, dword ptr [esp + 0x1c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5447d4: test eax, eax
        if (R.zf) { pc = 0x544801; continue; } // 5447d6: je 0x544801
        pc = 0x5447d8; continue;
      case 0x5447d8:
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 5447d8: test cl, cl
        if (R.cLE) { pc = 0x544801; continue; } // 5447da: jle 0x544801
        pc = 0x5447dc; continue;
      case 0x5447dc:
        R.ecx = (R.m.u32(((R.ebp + 0x39) | 0) >>> 0)) | 0; // 5447dc: mov ecx, dword ptr [ebp + 0x39]
        R.push((R.ecx >>> 0)); // 5447df: push ecx
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 5447e0: mov ecx, dword ptr [0xae1050]
        R.push((R.ebp >>> 0)); // 5447e6: push ebp
        R.call(0x4cf5f0, { n: 2, thisEcx: true, calleeClean: true }); // 5447e7: call 0x4cf5f0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5447ec: test eax, eax
        if (R.zf) { pc = 0x544801; continue; } // 5447ee: je 0x544801
        pc = 0x5447f0; continue;
      case 0x5447f0:
        R.ecx = (R.m.u32(((R.eax + 0x45) | 0) >>> 0)) | 0; // 5447f0: mov ecx, dword ptr [eax + 0x45]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 5447f3: test ecx, ecx
        if (R.zf) { pc = 0x544801; continue; } // 5447f5: je 0x544801
        pc = 0x5447f7; continue;
      case 0x5447f7:
        R.sub(R.m.u8(((R.esp + 0x18) | 0) >>> 0), ((R.ebx >>> 0) & 0xff), 8); // 5447f7: cmp byte ptr [esp + 0x18], bl
        if (R.cL) { pc = 0x544801; continue; } // 5447fb: jl 0x544801
        pc = 0x5447fd; continue;
      case 0x5447fd:
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5447fd: mov byte ptr [esp + 0x18], bl
        pc = 0x544801; continue;
      case 0x544801:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 544801: mov al, byte ptr [esp + 0x18]
        R.edx = (R.m.u32(((R.ebp + 0x61) | 0) >>> 0)) | 0; // 544805: mov edx, dword ptr [ebp + 0x61]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 544808: xor ecx, ecx
        R.sub(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 54480a: cmp al, bl
        R.edi = (R.pop()) | 0; // 54480c: pop edi
        R.esi = (R.pop()) | 0; // 54480d: pop esi
        R.ecx = ((R.ecx & 0xffffff00) | (((!R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 54480e: setne cl
        R.m.w8(((R.edx + 0x45) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 544811: mov byte ptr [edx + 0x45], al
        R.ebp = (R.pop()) | 0; // 544814: pop ebp
        R.eax = ((R.ecx >>> 0)) | 0; // 544815: mov eax, ecx
        R.ebx = (R.pop()) | 0; // 544817: pop ebx
        return R.ret(0); // 544818: ret 
      default: throw new Error(`f_544710: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
