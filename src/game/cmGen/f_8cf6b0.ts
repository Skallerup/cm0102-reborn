// 0x8cf6b0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 8d2fa0=4c
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_8cf6b0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x8cf6b0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x8cf6b0:
        R.push((R.ecx >>> 0)); // 8cf6b0: push ecx
        R.push((R.ebx >>> 0)); // 8cf6b1: push ebx
        R.push((R.ebp >>> 0)); // 8cf6b2: push ebp
        R.push((R.esi >>> 0)); // 8cf6b3: push esi
        R.esi = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 8cf6b4: mov esi, dword ptr [esp + 0x18]
        R.ebx = ((R.ecx >>> 0)) | 0; // 8cf6b8: mov ebx, ecx
        R.ebp = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 8cf6ba: mov ebp, dword ptr [esp + 0x14]
        R.push((R.edi >>> 0)); // 8cf6be: push edi
        R.ecx = (0xa) | 0; // 8cf6bf: mov ecx, 0xa
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 8cf6c4: or eax, 0xffffffff
        R.edi = ((R.esi >>> 0)) | 0; // 8cf6c7: mov edi, esi
        R.str('rep stosd'); // 8cf6c9: rep stosd dword ptr es:[edi], eax
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 8cf6cb: test ebp, ebp
        R.str('stosw'); // 8cf6cd: stosw word ptr es:[edi], ax
        if (R.zf) { pc = 0x8cf7d4; continue; } // 8cf6cf: je 0x8cf7d4
        pc = 0x8cf6d5; continue;
      case 0x8cf6d5:
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 8cf6d5: lea eax, [esp + 0x18]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 8cf6d9: lea ecx, [esp + 0x10]
        R.push((R.eax >>> 0)); // 8cf6dd: push eax
        R.edx = (((R.esp + 0x20) | 0)) | 0; // 8cf6de: lea edx, [esp + 0x20]
        R.push((R.ecx >>> 0)); // 8cf6e2: push ecx
        R.push((R.edx >>> 0)); // 8cf6e3: push edx
        R.push((R.ebp >>> 0)); // 8cf6e4: push ebp
        R.ecx = ((R.ebx >>> 0)) | 0; // 8cf6e5: mov ecx, ebx
        R.call(0x8d2fa0, { n: 4, thisEcx: false, calleeClean: true }); // 8cf6e7: call 0x8d2fa0
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x1c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8cf6ec: mov dl, byte ptr [esp + 0x1c]
        R.sub(((R.edx >>> 0) & 0xff), 0xff, 8); // 8cf6f0: cmp dl, 0xff
        if (R.zf) { pc = 0x8cf7d4; continue; } // 8cf6f3: je 0x8cf7d4
        pc = 0x8cf6f9; continue;
      case 0x8cf6f9:
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 8cf6f9: xor edi, edi
        R.eax = (((R.ebx + 0x8ac) | 0)) | 0; // 8cf6fb: lea eax, [ebx + 0x8ac]
        pc = 0x8cf701; continue;
      case 0x8cf701:
        R.sub(((R.edx >>> 0) & 0xff), 0x4, 8); // 8cf701: cmp dl, 4
        if (R.zf) { pc = 0x8cf72c; continue; } // 8cf704: je 0x8cf72c
        pc = 0x8cf706; continue;
      case 0x8cf706:
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 8cf706: mov ecx, dword ptr [eax]
        R.sub(((R.edx >>> 0) & 0xff), 0x2, 8); // 8cf708: cmp dl, 2
        if (!R.zf) { pc = 0x8cf71e; continue; } // 8cf70b: jne 0x8cf71e
        pc = 0x8cf70d; continue;
      case 0x8cf70d:
        R.ebx = (R.m.u32(((R.ecx + 0xe) | 0) >>> 0)) | 0; // 8cf70d: mov ebx, dword ptr [ecx + 0xe]
        R.sub((R.ebx >>> 0), R.m.u32(((R.esp + 0x18) | 0) >>> 0), 32); // 8cf710: cmp ebx, dword ptr [esp + 0x18]
        if (!R.zf) { pc = 0x8cf72c; continue; } // 8cf714: jne 0x8cf72c
        pc = 0x8cf716; continue;
      case 0x8cf716:
        R.sub(R.m.u8(((R.ecx + 0x12) | 0) >>> 0), 0x2, 8); // 8cf716: cmp byte ptr [ecx + 0x12], 2
        if (R.zf) { pc = 0x8cf737; continue; } // 8cf71a: je 0x8cf737
        pc = 0x8cf71c; continue;
      case 0x8cf71c:
        pc = 0x8cf72c; continue; // 8cf71c: jmp 0x8cf72c
      case 0x8cf71e:
        R.ebx = (R.m.u32(((R.ecx + 0xa) | 0) >>> 0)) | 0; // 8cf71e: mov ebx, dword ptr [ecx + 0xa]
        R.sub((R.ebx >>> 0), R.m.u32(((R.esp + 0x10) | 0) >>> 0), 32); // 8cf721: cmp ebx, dword ptr [esp + 0x10]
        if (!R.zf) { pc = 0x8cf72c; continue; } // 8cf725: jne 0x8cf72c
        pc = 0x8cf727; continue;
      case 0x8cf727:
        R.sub(R.m.u8(((R.ecx + 0x12) | 0) >>> 0), ((R.edx >>> 0) & 0xff), 8); // 8cf727: cmp byte ptr [ecx + 0x12], dl
        if (R.zf) { pc = 0x8cf737; continue; } // 8cf72a: je 0x8cf737
        pc = 0x8cf72c; continue;
      case 0x8cf72c:
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 8cf72c: inc edi
        R.eax = (R.add((R.eax >>> 0), 0x4, 32)) | 0; // 8cf72d: add eax, 4
        R.sub((R.edi >>> 0), 0x1c, 32); // 8cf730: cmp edi, 0x1c
        if (R.cL) { pc = 0x8cf701; continue; } // 8cf733: jl 0x8cf701
        pc = 0x8cf735; continue;
      case 0x8cf735:
        pc = 0x8cf742; continue; // 8cf735: jmp 0x8cf742
      case 0x8cf737:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 8cf737: mov eax, dword ptr [eax]
        R.push((R.esi >>> 0)); // 8cf739: push esi
        R.push((R.ebp >>> 0)); // 8cf73a: push ebp
        R.ecx = ((R.eax >>> 0)) | 0; // 8cf73b: mov ecx, eax
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 8cf73d: mov edx, dword ptr [eax]
        R.callInd(R.m.u32(((R.edx + 0x1c) | 0) >>> 0)); // 8cf73f: call dword ptr [edx + 0x1c]
        pc = 0x8cf742; continue;
      case 0x8cf742:
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 8cf742: mov eax, dword ptr [esp + 0x20]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8cf746: test eax, eax
        if (R.zf) { pc = 0x8cf7d4; continue; } // 8cf748: je 0x8cf7d4
        pc = 0x8cf74e; continue;
      case 0x8cf74e:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8cf74e: mov dl, byte ptr [esi + 5]
        R.sub(((R.edx >>> 0) & 0xff), 0xff, 8); // 8cf751: cmp dl, 0xff
        if (!R.zf) { pc = 0x8cf75e; continue; } // 8cf754: jne 0x8cf75e
        pc = 0x8cf756; continue;
      case 0x8cf756:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x3) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8cf756: mov dl, byte ptr [esi + 3]
        R.sub(((R.edx >>> 0) & 0xff), 0xff, 8); // 8cf759: cmp dl, 0xff
        if (R.zf) { pc = 0x8cf777; continue; } // 8cf75c: je 0x8cf777
        pc = 0x8cf75e; continue;
      case 0x8cf75e:
        R.ecx = (0xa) | 0; // 8cf75e: mov ecx, 0xa
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 8cf763: or eax, 0xffffffff
        R.edi = ((R.esi >>> 0)) | 0; // 8cf766: mov edi, esi
        R.str('rep stosd'); // 8cf768: rep stosd dword ptr es:[edi], eax
        R.str('stosw'); // 8cf76a: stosw word ptr es:[edi], ax
        R.m.w8(((R.esi + 0x5) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 8cf76c: mov byte ptr [esi + 5], dl
        R.edi = (R.pop()) | 0; // 8cf76f: pop edi
        R.esi = (R.pop()) | 0; // 8cf770: pop esi
        R.ebp = (R.pop()) | 0; // 8cf771: pop ebp
        R.ebx = (R.pop()) | 0; // 8cf772: pop ebx
        R.ecx = (R.pop()) | 0; // 8cf773: pop ecx
        return R.ret(3); // 8cf774: ret 0xc
      case 0x8cf777:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8cf777: mov dl, byte ptr [esi + 2]
        R.sub(((R.edx >>> 0) & 0xff), 0xff, 8); // 8cf77a: cmp dl, 0xff
        if (!R.zf) { pc = 0x8cf786; continue; } // 8cf77d: jne 0x8cf786
        pc = 0x8cf77f; continue;
      case 0x8cf77f:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8cf77f: mov dl, byte ptr [esi]
        R.sub(((R.edx >>> 0) & 0xff), 0xff, 8); // 8cf781: cmp dl, 0xff
        if (R.zf) { pc = 0x8cf79f; continue; } // 8cf784: je 0x8cf79f
        pc = 0x8cf786; continue;
      case 0x8cf786:
        R.ecx = (0xa) | 0; // 8cf786: mov ecx, 0xa
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 8cf78b: or eax, 0xffffffff
        R.edi = ((R.esi >>> 0)) | 0; // 8cf78e: mov edi, esi
        R.str('rep stosd'); // 8cf790: rep stosd dword ptr es:[edi], eax
        R.str('stosw'); // 8cf792: stosw word ptr es:[edi], ax
        R.m.w8(((R.esi + 0x2) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 8cf794: mov byte ptr [esi + 2], dl
        R.edi = (R.pop()) | 0; // 8cf797: pop edi
        R.esi = (R.pop()) | 0; // 8cf798: pop esi
        R.ebp = (R.pop()) | 0; // 8cf799: pop ebp
        R.ebx = (R.pop()) | 0; // 8cf79a: pop ebx
        R.ecx = (R.pop()) | 0; // 8cf79b: pop ecx
        return R.ret(3); // 8cf79c: ret 0xc
      case 0x8cf79f:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x16) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8cf79f: mov dl, byte ptr [esi + 0x16]
        R.sub(((R.edx >>> 0) & 0xff), 0xff, 8); // 8cf7a2: cmp dl, 0xff
        if (R.zf) { pc = 0x8cf7c6; continue; } // 8cf7a5: je 0x8cf7c6
        pc = 0x8cf7a7; continue;
      case 0x8cf7a7:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi + 0x17) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8cf7a7: mov bl, byte ptr [esi + 0x17]
        R.ecx = (0xa) | 0; // 8cf7aa: mov ecx, 0xa
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 8cf7af: or eax, 0xffffffff
        R.edi = ((R.esi >>> 0)) | 0; // 8cf7b2: mov edi, esi
        R.str('rep stosd'); // 8cf7b4: rep stosd dword ptr es:[edi], eax
        R.str('stosw'); // 8cf7b6: stosw word ptr es:[edi], ax
        R.m.w8(((R.esi + 0x16) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 8cf7b8: mov byte ptr [esi + 0x16], dl
        R.m.w8(((R.esi + 0x17) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 8cf7bb: mov byte ptr [esi + 0x17], bl
        R.edi = (R.pop()) | 0; // 8cf7be: pop edi
        R.esi = (R.pop()) | 0; // 8cf7bf: pop esi
        R.ebp = (R.pop()) | 0; // 8cf7c0: pop ebp
        R.ebx = (R.pop()) | 0; // 8cf7c1: pop ebx
        R.ecx = (R.pop()) | 0; // 8cf7c2: pop ecx
        return R.ret(3); // 8cf7c3: ret 0xc
      case 0x8cf7c6:
        R.ecx = (0xa) | 0; // 8cf7c6: mov ecx, 0xa
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 8cf7cb: or eax, 0xffffffff
        R.edi = ((R.esi >>> 0)) | 0; // 8cf7ce: mov edi, esi
        R.str('rep stosd'); // 8cf7d0: rep stosd dword ptr es:[edi], eax
        R.str('stosw'); // 8cf7d2: stosw word ptr es:[edi], ax
        pc = 0x8cf7d4; continue;
      case 0x8cf7d4:
        R.edi = (R.pop()) | 0; // 8cf7d4: pop edi
        R.esi = (R.pop()) | 0; // 8cf7d5: pop esi
        R.ebp = (R.pop()) | 0; // 8cf7d6: pop ebp
        R.ebx = (R.pop()) | 0; // 8cf7d7: pop ebx
        R.ecx = (R.pop()) | 0; // 8cf7d8: pop ecx
        return R.ret(3); // 8cf7d9: ret 0xc
      default: throw new Error(`f_8cf6b0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
