// 0x5ae870 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 48df40=1t, 5abf10=4tc, 68d1b0=0t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5ae870(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5ae870;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x5ae870:
        R.esp = (R.sub((R.esp >>> 0), 0x14, 32)) | 0; // 5ae870: sub esp, 0x14
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 5ae873: mov eax, dword ptr [esp + 0x18]
        R.push((R.ebx >>> 0)); // 5ae877: push ebx
        R.push((R.ebp >>> 0)); // 5ae878: push ebp
        R.push((R.esi >>> 0)); // 5ae879: push esi
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5ae87a: test eax, eax
        R.push((R.edi >>> 0)); // 5ae87c: push edi
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 5ae87d: mov dword ptr [esp + 0x14], ecx
        if (R.zf) { pc = 0x5ae9af; continue; } // 5ae881: je 0x5ae9af
        pc = 0x5ae887; continue;
      case 0x5ae887:
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 5ae887: or ecx, 0xffffffff
        R.push((R.eax >>> 0)); // 5ae88a: push eax
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ecx >>> 0)); // 5ae88b: mov dword ptr [esp + 0x1c], ecx
        R.m.w8(((R.esp + 0x1c) | 0) >>> 0, 0x0); // 5ae88f: mov byte ptr [esp + 0x1c], 0
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.ecx >>> 0)); // 5ae894: mov dword ptr [esp + 0x20], ecx
        R.m.w8(((R.esp + 0x1d) | 0) >>> 0, 0x1); // 5ae898: mov byte ptr [esp + 0x1d], 1
        R.m.w16(((R.esp + 0x24) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 5ae89d: mov word ptr [esp + 0x24], cx
        R.m.w8(((R.esp + 0x1e) | 0) >>> 0, 0x2); // 5ae8a2: mov byte ptr [esp + 0x1e], 2
        R.m.w8(((R.esp + 0x26) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 5ae8a7: mov byte ptr [esp + 0x26], cl
        R.m.w8(((R.esp + 0x1f) | 0) >>> 0, 0x3); // 5ae8ab: mov byte ptr [esp + 0x1f], 3
        R.m.w8(((R.esp + 0x20) | 0) >>> 0, 0x4); // 5ae8b0: mov byte ptr [esp + 0x20], 4
        R.m.w8(((R.esp + 0x21) | 0) >>> 0, 0x5); // 5ae8b5: mov byte ptr [esp + 0x21], 5
        R.m.w8(((R.esp + 0x22) | 0) >>> 0, 0x6); // 5ae8ba: mov byte ptr [esp + 0x22], 6
        R.m.w8(((R.esp + 0x23) | 0) >>> 0, 0x7); // 5ae8bf: mov byte ptr [esp + 0x23], 7
        R.call(0x48df40, { n: 1, thisEcx: true, calleeClean: false }); // 5ae8c4: call 0x48df40
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5ae8c9: add esp, 4
        R.m.w8(((R.esp + 0x20) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5ae8cc: mov byte ptr [esp + 0x20], al
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 5ae8d0: xor ebx, ebx
        pc = 0x5ae8d2; continue;
      case 0x5ae8d2:
        R.eax = ((R.eax & 0xffffff00) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 5ae8d2: mov al, bl
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 5ae8d4: inc al
        R.sub(((R.eax >>> 0) & 0xff), 0x9, 8); // 5ae8d6: cmp al, 9
        if (!R.cL) { pc = 0x5ae900; continue; } // 5ae8d8: jge 0x5ae900
        pc = 0x5ae8da; continue;
      case 0x5ae8da:
        R.edx = (((((R.ebx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5ae8da: movsx edx, bx
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5ae8dd: movsx eax, al
        R.ecx = (0x9) | 0; // 5ae8e0: mov ecx, 9
        R.esi = (((R.esp + R.edx + 0x18) | 0)) | 0; // 5ae8e5: lea esi, [esp + edx + 0x18]
        R.edx = (((R.esp + R.eax + 0x18) | 0)) | 0; // 5ae8e9: lea edx, [esp + eax + 0x18]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 5ae8ed: sub ecx, eax
        pc = 0x5ae8ef; continue;
      case 0x5ae8ef:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5ae8ef: mov al, byte ptr [esi]
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 5ae8f1: cmp al, 0xff
        if (R.cLE) { pc = 0x5ae8fc; continue; } // 5ae8f3: jle 0x5ae8fc
        pc = 0x5ae8f5; continue;
      case 0x5ae8f5:
        R.sub(((R.eax >>> 0) & 0xff), R.m.u8(((R.edx) | 0) >>> 0), 8); // 5ae8f5: cmp al, byte ptr [edx]
        if (!R.zf) { pc = 0x5ae8fc; continue; } // 5ae8f7: jne 0x5ae8fc
        pc = 0x5ae8f9; continue;
      case 0x5ae8f9:
        R.m.w8(((R.edx) | 0) >>> 0, 0xff); // 5ae8f9: mov byte ptr [edx], 0xff
        pc = 0x5ae8fc; continue;
      case 0x5ae8fc:
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 5ae8fc: inc edx
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 5ae8fd: dec ecx
        if (!R.zf) { pc = 0x5ae8ef; continue; } // 5ae8fe: jne 0x5ae8ef
        pc = 0x5ae900; continue;
      case 0x5ae900:
        R.ebx = (R.incdec((R.ebx >>> 0), 1, 32)) | 0; // 5ae900: inc ebx
        R.sub(((R.ebx >>> 0) & 0xffff), 0x8, 16); // 5ae901: cmp bx, 8
        if (R.cL) { pc = 0x5ae8d2; continue; } // 5ae905: jl 0x5ae8d2
        pc = 0x5ae907; continue;
      case 0x5ae907:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x34) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5ae907: mov al, byte ptr [esp + 0x34]
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 5ae90b: cmp al, 0xff
        if (!R.zf) { pc = 0x5ae91c; continue; } // 5ae90d: jne 0x5ae91c
        pc = 0x5ae90f; continue;
      case 0x5ae90f:
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 5ae90f: xor al, al
        R.m.w8(((R.esp + 0x34) | 0) >>> 0, 0x2); // 5ae911: mov byte ptr [esp + 0x34], 2
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5ae916: mov byte ptr [esp + 0x12], al
        pc = 0x5ae924; continue; // 5ae91a: jmp 0x5ae924
      case 0x5ae91c:
        R.m.w8(((R.esp + 0x34) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5ae91c: mov byte ptr [esp + 0x34], al
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5ae920: mov byte ptr [esp + 0x12], al
        pc = 0x5ae924; continue;
      case 0x5ae924:
        R.edi = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 5ae924: mov edi, dword ptr [esp + 0x30]
        R.ebp = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 5ae928: mov ebp, dword ptr [esp + 0x2c]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) ^ ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 5ae92c: xor cl, cl
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 5ae92e: mov byte ptr [esp + 0x13], cl
        pc = 0x5ae932; continue;
      case 0x5ae932:
        R.edx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5ae932: movsx edx, cl
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + R.edx + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5ae935: mov bl, byte ptr [esp + edx + 0x18]
        R.sub(((R.ebx >>> 0) & 0xff), 0xff, 8); // 5ae939: cmp bl, 0xff
        if (R.zf) { pc = 0x5ae9a4; continue; } // 5ae93c: je 0x5ae9a4
        pc = 0x5ae93e; continue;
      case 0x5ae93e:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x34) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5ae93e: mov dl, byte ptr [esp + 0x34]
        R.m.w8(((R.esp + 0x30) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5ae942: mov byte ptr [esp + 0x30], al
        R.sub(((R.eax >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8); // 5ae946: cmp al, dl
        if (!R.cLE) { pc = 0x5ae9a4; continue; } // 5ae948: jg 0x5ae9a4
        pc = 0x5ae94a; continue;
      case 0x5ae94a:
        R.eax = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 5ae94a: mov eax, dword ptr [esp + 0x30]
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 5ae94e: mov ecx, dword ptr [esp + 0x14]
        R.push((R.ebx >>> 0)); // 5ae952: push ebx
        R.push((R.eax >>> 0)); // 5ae953: push eax
        R.push((R.ebp >>> 0)); // 5ae954: push ebp
        R.push((R.edi >>> 0)); // 5ae955: push edi
        R.call(0x5abf10, { n: 4, thisEcx: true, calleeClean: true }); // 5ae956: call 0x5abf10
        R.esi = ((R.eax >>> 0)) | 0; // 5ae95b: mov esi, eax
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 5ae95d: test esi, esi
        if (R.zf) { pc = 0x5ae98a; continue; } // 5ae95f: je 0x5ae98a
        pc = 0x5ae961; continue;
      case 0x5ae961:
        R.ecx = (R.m.u32(((R.esi + 0x2) | 0) >>> 0)) | 0; // 5ae961: mov ecx, dword ptr [esi + 2]
        R.m.w32(((R.esi + 0xa) | 0) >>> 0, (R.ecx >>> 0)); // 5ae964: mov dword ptr [esi + 0xa], ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 5ae967: mov ecx, esi
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 5ae969: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5ae96e: test eax, eax
        if (R.zf) { pc = 0x5ae98a; continue; } // 5ae970: je 0x5ae98a
        pc = 0x5ae972; continue;
      case 0x5ae972:
        R.eax = (R.m.u32(((R.eax + 0x18) | 0) >>> 0)) | 0; // 5ae972: mov eax, dword ptr [eax + 0x18]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5ae975: test eax, eax
        if (R.zf) { pc = 0x5ae97f; continue; } // 5ae977: je 0x5ae97f
        pc = 0x5ae979; continue;
      case 0x5ae979:
        R.sub((R.eax >>> 0), R.m.u32(((R.esp + 0x28) | 0) >>> 0), 32); // 5ae979: cmp eax, dword ptr [esp + 0x28]
        if (R.zf) { pc = 0x5ae9bb; continue; } // 5ae97d: je 0x5ae9bb
        pc = 0x5ae97f; continue;
      case 0x5ae97f:
        R.ecx = ((R.esi >>> 0)) | 0; // 5ae97f: mov ecx, esi
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 5ae981: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5ae986: test eax, eax
        if (!R.zf) { pc = 0x5ae972; continue; } // 5ae988: jne 0x5ae972
        pc = 0x5ae98a; continue;
      case 0x5ae98a:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x30) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5ae98a: mov al, byte ptr [esp + 0x30]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x34) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5ae98e: mov cl, byte ptr [esp + 0x34]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 5ae992: inc al
        R.sub(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 5ae994: cmp al, cl
        R.m.w8(((R.esp + 0x30) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5ae996: mov byte ptr [esp + 0x30], al
        if (R.cLE) { pc = 0x5ae94a; continue; } // 5ae99a: jle 0x5ae94a
        pc = 0x5ae99c; continue;
      case 0x5ae99c:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5ae99c: mov cl, byte ptr [esp + 0x13]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5ae9a0: mov al, byte ptr [esp + 0x12]
        pc = 0x5ae9a4; continue;
      case 0x5ae9a4:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 5ae9a4: inc cl
        R.sub(((R.ecx >>> 0) & 0xff), 0x9, 8); // 5ae9a6: cmp cl, 9
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 5ae9a9: mov byte ptr [esp + 0x13], cl
        if (R.cL) { pc = 0x5ae932; continue; } // 5ae9ad: jl 0x5ae932
        pc = 0x5ae9af; continue;
      case 0x5ae9af:
        R.edi = (R.pop()) | 0; // 5ae9af: pop edi
        R.esi = (R.pop()) | 0; // 5ae9b0: pop esi
        R.ebp = (R.pop()) | 0; // 5ae9b1: pop ebp
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5ae9b2: xor eax, eax
        R.ebx = (R.pop()) | 0; // 5ae9b4: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5ae9b5: add esp, 0x14
        return R.ret(4); // 5ae9b8: ret 0x10
      case 0x5ae9bb:
        R.edi = (R.pop()) | 0; // 5ae9bb: pop edi
        R.esi = (R.pop()) | 0; // 5ae9bc: pop esi
        R.ebp = (R.pop()) | 0; // 5ae9bd: pop ebp
        R.eax = (0x1) | 0; // 5ae9be: mov eax, 1
        R.ebx = (R.pop()) | 0; // 5ae9c3: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5ae9c4: add esp, 0x14
        return R.ret(4); // 5ae9c7: ret 0x10
      default: throw new Error(`f_5ae870: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
