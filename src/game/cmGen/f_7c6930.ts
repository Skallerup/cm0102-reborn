// 0x7c6930 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7c6930(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7c6930;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x7c6930:
        R.push((R.ebx >>> 0)); // 7c6930: push ebx
        R.push((R.ebp >>> 0)); // 7c6931: push ebp
        R.ebp = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 7c6932: mov ebp, dword ptr [esp + 0xc]
        R.push((R.esi >>> 0)); // 7c6936: push esi
        R.push((R.edi >>> 0)); // 7c6937: push edi
        R.edx = (R.m.u32(((R.ebp + 0x1a) | 0) >>> 0)) | 0; // 7c6938: mov edx, dword ptr [ebp + 0x1a]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 7c693b: test edx, edx
        if (!R.zf) { pc = 0x7c6949; continue; } // 7c693d: jne 0x7c6949
        pc = 0x7c693f; continue;
      case 0x7c693f:
        R.edi = (R.pop()) | 0; // 7c693f: pop edi
        R.esi = (R.pop()) | 0; // 7c6940: pop esi
        R.ebp = (R.pop()) | 0; // 7c6941: pop ebp
        R.eax = ((R.eax & 0xffff0000) | (((R.logic(((R.eax >>> 0) & 0xffff) ^ ((R.eax >>> 0) & 0xffff), 16)) & 0xffff) << 0)) | 0; // 7c6942: xor ax, ax
        R.ebx = (R.pop()) | 0; // 7c6945: pop ebx
        return R.ret(2); // 7c6946: ret 8
      case 0x7c6949:
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 7c6949: mov eax, dword ptr [edx]
        R.esi = (R.m.u32(((0x9cf4a8) | 0) >>> 0)) | 0; // 7c694b: mov esi, dword ptr [0x9cf4a8]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c6951: mov cl, byte ptr [esp + 0x18]
        R.edi = (R.m.u32(((0x9cf408) | 0) >>> 0)) | 0; // 7c6955: mov edi, dword ptr [0x9cf408]
        R.ebx = (R.m.u32(((0x9cf2c0) | 0) >>> 0)) | 0; // 7c695b: mov ebx, dword ptr [0x9cf2c0]
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 7c6961: cmp eax, esi
        if (!R.zf) { pc = 0x7c697a; continue; } // 7c6963: jne 0x7c697a
        pc = 0x7c6965; continue;
      case 0x7c6965:
        R.sub(((R.ecx >>> 0) & 0xff), 0x16, 8); // 7c6965: cmp cl, 0x16
        pc = 0x7c6968; continue;
      case 0x7c6968:
        if (R.zf) { pc = 0x7c696f; continue; } // 7c6968: je 0x7c696f
        pc = 0x7c696a; continue;
      case 0x7c696a:
        R.sub(((R.ecx >>> 0) & 0xff), 0x20, 8); // 7c696a: cmp cl, 0x20
        pc = 0x7c696d; continue;
      case 0x7c696d:
        if (!R.zf) { pc = 0x7c69a9; continue; } // 7c696d: jne 0x7c69a9
        pc = 0x7c696f; continue;
      case 0x7c696f:
        R.edi = (R.pop()) | 0; // 7c696f: pop edi
        R.esi = (R.pop()) | 0; // 7c6970: pop esi
        R.ebp = (R.pop()) | 0; // 7c6971: pop ebp
        R.eax = ((R.eax & 0xffff0000) | (((0x1f4) & 0xffff) << 0)) | 0; // 7c6972: mov ax, 0x1f4
        R.ebx = (R.pop()) | 0; // 7c6976: pop ebx
        return R.ret(2); // 7c6977: ret 8
      case 0x7c697a:
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 7c697a: cmp eax, edi
        if (!R.zf) { pc = 0x7c6983; continue; } // 7c697c: jne 0x7c6983
        pc = 0x7c697e; continue;
      case 0x7c697e:
        R.sub(((R.ecx >>> 0) & 0xff), 0x1e, 8); // 7c697e: cmp cl, 0x1e
        pc = 0x7c6968; continue; // 7c6981: jmp 0x7c6968
      case 0x7c6983:
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 7c6983: cmp eax, ebx
        if (!R.zf) { pc = 0x7c6991; continue; } // 7c6985: jne 0x7c6991
        pc = 0x7c6987; continue;
      case 0x7c6987:
        R.sub(((R.ecx >>> 0) & 0xff), 0x16, 8); // 7c6987: cmp cl, 0x16
        if (R.zf) { pc = 0x7c696f; continue; } // 7c698a: je 0x7c696f
        pc = 0x7c698c; continue;
      case 0x7c698c:
        R.sub(((R.ecx >>> 0) & 0xff), 0x1e, 8); // 7c698c: cmp cl, 0x1e
        pc = 0x7c696d; continue; // 7c698f: jmp 0x7c696d
      case 0x7c6991:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf244) | 0) >>> 0), 32); // 7c6991: cmp eax, dword ptr [0x9cf244]
        if (!R.zf) { pc = 0x7c69a9; continue; } // 7c6997: jne 0x7c69a9
        pc = 0x7c6999; continue;
      case 0x7c6999:
        R.sub(((R.ecx >>> 0) & 0xff), 0x7, 8); // 7c6999: cmp cl, 7
        if (!R.zf) { pc = 0x7c69a9; continue; } // 7c699c: jne 0x7c69a9
        pc = 0x7c699e; continue;
      case 0x7c699e:
        R.edi = (R.pop()) | 0; // 7c699e: pop edi
        R.esi = (R.pop()) | 0; // 7c699f: pop esi
        R.ebp = (R.pop()) | 0; // 7c69a0: pop ebp
        R.eax = ((R.eax & 0xffff0000) | (((0x3e8) & 0xffff) << 0)) | 0; // 7c69a1: mov ax, 0x3e8
        R.ebx = (R.pop()) | 0; // 7c69a5: pop ebx
        return R.ret(2); // 7c69a6: ret 8
      case 0x7c69a9:
        R.sub(R.m.u8(((R.edx + 0x78) | 0) >>> 0), ((R.ecx >>> 0) & 0xff), 8); // 7c69a9: cmp byte ptr [edx + 0x78], cl
        if (R.zf) { pc = 0x7c696f; continue; } // 7c69ac: je 0x7c696f
        pc = 0x7c69ae; continue;
      case 0x7c69ae:
        R.sub(R.m.u8(((R.edx + 0x79) | 0) >>> 0), ((R.ecx >>> 0) & 0xff), 8); // 7c69ae: cmp byte ptr [edx + 0x79], cl
        if (!R.zf) { pc = 0x7c69be; continue; } // 7c69b1: jne 0x7c69be
        pc = 0x7c69b3; continue;
      case 0x7c69b3:
        R.edi = (R.pop()) | 0; // 7c69b3: pop edi
        R.esi = (R.pop()) | 0; // 7c69b4: pop esi
        R.ebp = (R.pop()) | 0; // 7c69b5: pop ebp
        R.eax = ((R.eax & 0xffff0000) | (((0x12c) & 0xffff) << 0)) | 0; // 7c69b6: mov ax, 0x12c
        R.ebx = (R.pop()) | 0; // 7c69ba: pop ebx
        return R.ret(2); // 7c69bb: ret 8
      case 0x7c69be:
        R.edx = (R.m.u32(((R.ebp + 0x1e) | 0) >>> 0)) | 0; // 7c69be: mov edx, dword ptr [ebp + 0x1e]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 7c69c1: test edx, edx
        if (!R.zf) { pc = 0x7c69cf; continue; } // 7c69c3: jne 0x7c69cf
        pc = 0x7c69c5; continue;
      case 0x7c69c5:
        R.edi = (R.pop()) | 0; // 7c69c5: pop edi
        R.esi = (R.pop()) | 0; // 7c69c6: pop esi
        R.ebp = (R.pop()) | 0; // 7c69c7: pop ebp
        R.eax = ((R.eax & 0xffff0000) | (((R.logic(((R.eax >>> 0) & 0xffff) ^ ((R.eax >>> 0) & 0xffff), 16)) & 0xffff) << 0)) | 0; // 7c69c8: xor ax, ax
        R.ebx = (R.pop()) | 0; // 7c69cb: pop ebx
        return R.ret(2); // 7c69cc: ret 8
      case 0x7c69cf:
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 7c69cf: mov eax, dword ptr [edx]
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 7c69d1: cmp eax, esi
        if (!R.zf) { pc = 0x7c69ea; continue; } // 7c69d3: jne 0x7c69ea
        pc = 0x7c69d5; continue;
      case 0x7c69d5:
        R.sub(((R.ecx >>> 0) & 0xff), 0x16, 8); // 7c69d5: cmp cl, 0x16
        pc = 0x7c69d8; continue;
      case 0x7c69d8:
        if (R.zf) { pc = 0x7c69df; continue; } // 7c69d8: je 0x7c69df
        pc = 0x7c69da; continue;
      case 0x7c69da:
        R.sub(((R.ecx >>> 0) & 0xff), 0x20, 8); // 7c69da: cmp cl, 0x20
        pc = 0x7c69dd; continue;
      case 0x7c69dd:
        if (!R.zf) { pc = 0x7c6a12; continue; } // 7c69dd: jne 0x7c6a12
        pc = 0x7c69df; continue;
      case 0x7c69df:
        R.edi = (R.pop()) | 0; // 7c69df: pop edi
        R.esi = (R.pop()) | 0; // 7c69e0: pop esi
        R.ebp = (R.pop()) | 0; // 7c69e1: pop ebp
        R.eax = ((R.eax & 0xffff0000) | (((0x12c) & 0xffff) << 0)) | 0; // 7c69e2: mov ax, 0x12c
        R.ebx = (R.pop()) | 0; // 7c69e6: pop ebx
        return R.ret(2); // 7c69e7: ret 8
      case 0x7c69ea:
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 7c69ea: cmp eax, edi
        if (!R.zf) { pc = 0x7c69f3; continue; } // 7c69ec: jne 0x7c69f3
        pc = 0x7c69ee; continue;
      case 0x7c69ee:
        R.sub(((R.ecx >>> 0) & 0xff), 0x1e, 8); // 7c69ee: cmp cl, 0x1e
        pc = 0x7c69d8; continue; // 7c69f1: jmp 0x7c69d8
      case 0x7c69f3:
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 7c69f3: cmp eax, ebx
        if (!R.zf) { pc = 0x7c6a01; continue; } // 7c69f5: jne 0x7c6a01
        pc = 0x7c69f7; continue;
      case 0x7c69f7:
        R.sub(((R.ecx >>> 0) & 0xff), 0x16, 8); // 7c69f7: cmp cl, 0x16
        if (R.zf) { pc = 0x7c69df; continue; } // 7c69fa: je 0x7c69df
        pc = 0x7c69fc; continue;
      case 0x7c69fc:
        R.sub(((R.ecx >>> 0) & 0xff), 0x1e, 8); // 7c69fc: cmp cl, 0x1e
        pc = 0x7c69dd; continue; // 7c69ff: jmp 0x7c69dd
      case 0x7c6a01:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf244) | 0) >>> 0), 32); // 7c6a01: cmp eax, dword ptr [0x9cf244]
        if (!R.zf) { pc = 0x7c6a12; continue; } // 7c6a07: jne 0x7c6a12
        pc = 0x7c6a09; continue;
      case 0x7c6a09:
        R.sub(((R.ecx >>> 0) & 0xff), 0x7, 8); // 7c6a09: cmp cl, 7
        if (R.zf) { pc = 0x7c696f; continue; } // 7c6a0c: je 0x7c696f
        pc = 0x7c6a12; continue;
      case 0x7c6a12:
        R.sub(R.m.u8(((R.edx + 0x78) | 0) >>> 0), ((R.ecx >>> 0) & 0xff), 8); // 7c6a12: cmp byte ptr [edx + 0x78], cl
        if (R.zf) { pc = 0x7c69df; continue; } // 7c6a15: je 0x7c69df
        pc = 0x7c6a17; continue;
      case 0x7c6a17:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.edx + 0x79) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c6a17: mov bl, byte ptr [edx + 0x79]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 7c6a1a: xor eax, eax
        R.sub(((R.ebx >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 7c6a1c: cmp bl, cl
        R.edi = (R.pop()) | 0; // 7c6a1e: pop edi
        R.eax = ((R.eax & 0xffffff00) | (((!R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 7c6a1f: setne al
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 7c6a22: dec eax
        R.esi = (R.pop()) | 0; // 7c6a23: pop esi
        R.ebp = (R.pop()) | 0; // 7c6a24: pop ebp
        R.eax = (R.logic((R.eax >>> 0) & 0x64, 32)) | 0; // 7c6a25: and eax, 0x64
        R.ebx = (R.pop()) | 0; // 7c6a28: pop ebx
        return R.ret(2); // 7c6a29: ret 8
      default: throw new Error(`f_7c6930: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
