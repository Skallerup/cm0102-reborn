// 0x62d140 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 62ed70=1tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_62d140(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x62d140;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x62d140:
        R.push((R.ecx >>> 0)); // 62d140: push ecx
        R.push((R.esi >>> 0)); // 62d141: push esi
        R.push((R.edi >>> 0)); // 62d142: push edi
        R.edi = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 62d143: mov edi, dword ptr [esp + 0x18]
        R.esi = ((R.ecx >>> 0)) | 0; // 62d147: mov esi, ecx
        R.push((R.edi >>> 0)); // 62d149: push edi
        R.m.w8(((R.esp + 0xe) | 0) >>> 0, 0x64); // 62d14a: mov byte ptr [esp + 0xe], 0x64
        R.m.w8(((R.esp + 0xf) | 0) >>> 0, 0xff); // 62d14f: mov byte ptr [esp + 0xf], 0xff
        R.m.w8(((R.esp + 0xd) | 0) >>> 0, 0xff); // 62d154: mov byte ptr [esp + 0xd], 0xff
        R.call(0x62ed70, { n: 1, thisEcx: true, calleeClean: true }); // 62d159: call 0x62ed70
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 62d15e: test eax, eax
        if (R.zf) { pc = 0x62d194; continue; } // 62d160: je 0x62d194
        pc = 0x62d162; continue;
      case 0x62d162:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax) | 0) >>> 0)) & 0xff) << 0)) | 0; // 62d162: mov al, byte ptr [eax]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 62d164: test al, al
        if (R.zf) { pc = 0x62d194; continue; } // 62d166: je 0x62d194
        pc = 0x62d168; continue;
      case 0x62d168:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 62d168: cmp al, 1
        if (R.zf) { pc = 0x62d194; continue; } // 62d16a: je 0x62d194
        pc = 0x62d16c; continue;
      case 0x62d16c:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 62d16c: cmp al, 2
        if (R.zf) { pc = 0x62d194; continue; } // 62d16e: je 0x62d194
        pc = 0x62d170; continue;
      case 0x62d170:
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 62d170: cmp al, 3
        if (R.zf) { pc = 0x62d194; continue; } // 62d172: je 0x62d194
        pc = 0x62d174; continue;
      case 0x62d174:
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 62d174: cmp al, 4
        if (R.zf) { pc = 0x62d194; continue; } // 62d176: je 0x62d194
        pc = 0x62d178; continue;
      case 0x62d178:
        R.sub(((R.eax >>> 0) & 0xff), 0x4c, 8); // 62d178: cmp al, 0x4c
        if (R.zf) { pc = 0x62d194; continue; } // 62d17a: je 0x62d194
        pc = 0x62d17c; continue;
      case 0x62d17c:
        R.sub(((R.eax >>> 0) & 0xff), 0x4d, 8); // 62d17c: cmp al, 0x4d
        if (R.zf) { pc = 0x62d194; continue; } // 62d17e: je 0x62d194
        pc = 0x62d180; continue;
      case 0x62d180:
        R.sub(((R.eax >>> 0) & 0xff), 0x4f, 8); // 62d180: cmp al, 0x4f
        if (R.zf) { pc = 0x62d194; continue; } // 62d182: je 0x62d194
        pc = 0x62d184; continue;
      case 0x62d184:
        R.sub(((R.eax >>> 0) & 0xff), 0x4e, 8); // 62d184: cmp al, 0x4e
        if (R.zf) { pc = 0x62d194; continue; } // 62d186: je 0x62d194
        pc = 0x62d188; continue;
      case 0x62d188:
        R.sub(((R.eax >>> 0) & 0xff), 0x50, 8); // 62d188: cmp al, 0x50
        if (R.zf) { pc = 0x62d194; continue; } // 62d18a: je 0x62d194
        pc = 0x62d18c; continue;
      case 0x62d18c:
        R.sub(((R.eax >>> 0) & 0xff), 0x51, 8); // 62d18c: cmp al, 0x51
        if (!R.zf) { pc = 0x62d248; continue; } // 62d18e: jne 0x62d248
        pc = 0x62d194; continue;
      case 0x62d194:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x10) | 0) >>> 0)) & 0xff) << 0)) | 0; // 62d194: mov dl, byte ptr [esp + 0x10]
        R.push((R.ebx >>> 0)); // 62d198: push ebx
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 62d199: test edi, edi
        if (R.zf) { pc = 0x62d1c3; continue; } // 62d19b: je 0x62d1c3
        pc = 0x62d19d; continue;
      case 0x62d19d:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 62d19d: mov eax, dword ptr [edi]
        R.ecx = ((R.eax >>> 0)) | 0; // 62d19f: mov ecx, eax
        R.ecx = (R.shl((R.ecx >>> 0), 0x5, 32)) | 0; // 62d1a1: shl ecx, 5
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 62d1a4: sub ecx, eax
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 62d1a6: mov eax, dword ptr [esi]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + R.eax + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 62d1a8: mov al, byte ptr [ecx + eax + 0x12]
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 62d1ac: cmp al, 0xff
        if (R.zf) { pc = 0x62d1c3; continue; } // 62d1ae: je 0x62d1c3
        pc = 0x62d1b0; continue;
      case 0x62d1b0:
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 62d1b0: movsx ecx, al
        R.esi = (((R.ecx + R.ecx * 2) | 0)) | 0; // 62d1b3: lea esi, [ecx + ecx*2]
        R.sub(R.m.u8(((R.ecx + R.esi * 4 + 0x9e7ad9) | 0) >>> 0), ((R.edx >>> 0) & 0xff), 8); // 62d1b6: cmp byte ptr [ecx + esi*4 + 0x9e7ad9], dl
        if (!R.zf) { pc = 0x62d1c3; continue; } // 62d1bd: jne 0x62d1c3
        pc = 0x62d1bf; continue;
      case 0x62d1bf:
        R.m.w8(((R.esp + 0xd) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 62d1bf: mov byte ptr [esp + 0xd], al
        pc = 0x62d1c3; continue;
      case 0x62d1c3:
        R.eax = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 62d1c3: movsx eax, dl
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.eax + R.eax * 2 + 0x9e7f05) | 0) >>> 0)) & 0xff) << 0)) | 0; // 62d1c6: mov bl, byte ptr [eax + eax*2 + 0x9e7f05]
        R.esi = (((R.eax + R.eax * 2 + 0x9e7f06) | 0)) | 0; // 62d1cd: lea esi, [eax + eax*2 + 0x9e7f06]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + R.eax * 2 + 0x9e7f06) | 0) >>> 0)) & 0xff) << 0)) | 0; // 62d1d4: mov al, byte ptr [eax + eax*2 + 0x9e7f06]
        R.sub(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 62d1db: cmp bl, al
        if (!R.cLE) { pc = 0x62d243; continue; } // 62d1dd: jg 0x62d243
        pc = 0x62d1df; continue;
      case 0x62d1df:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 62d1df: mov cl, byte ptr [esp + 0x18]
        R.sub(((R.ecx >>> 0) & 0xff), 0xff, 8); // 62d1e3: cmp cl, 0xff
        if (R.zf) { pc = 0x62d1fd; continue; } // 62d1e6: je 0x62d1fd
        pc = 0x62d1e8; continue;
      case 0x62d1e8:
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 62d1e8: movsx eax, bl
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 62d1eb: lea edx, [eax + eax*2]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + R.edx * 4 + 0x9e7ae4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 62d1ee: mov al, byte ptr [eax + edx*4 + 0x9e7ae4]
        R.sub(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 62d1f5: cmp al, cl
        if (R.zf) { pc = 0x62d1fd; continue; } // 62d1f7: je 0x62d1fd
        pc = 0x62d1f9; continue;
      case 0x62d1f9:
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 62d1f9: cmp al, 0xff
        if (!R.zf) { pc = 0x62d23b; continue; } // 62d1fb: jne 0x62d23b
        pc = 0x62d1fd; continue;
      case 0x62d1fd:
        R.sub(((R.ecx >>> 0) & 0xff), 0x3, 8); // 62d1fd: cmp cl, 3
        if (R.zf) { pc = 0x62d23b; continue; } // 62d200: je 0x62d23b
        pc = 0x62d202; continue;
      case 0x62d202:
        R.sub(((R.ebx >>> 0) & 0xff), R.m.u8(((R.esp + 0xd) | 0) >>> 0), 8); // 62d202: cmp bl, byte ptr [esp + 0xd]
        if (!R.zf) { pc = 0x62d216; continue; } // 62d206: jne 0x62d216
        pc = 0x62d208; continue;
      case 0x62d208:
        R.push(0x3); // 62d208: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 62d20a: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 62d20f: add esp, 4
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), -1, 8)) & 0xff) << 0)) | 0; // 62d212: dec al
        pc = 0x62d22d; continue; // 62d214: jmp 0x62d22d
      case 0x62d216:
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 62d216: movsx eax, bl
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 62d219: lea ecx, [eax + eax*2]
        R.edx = (((R.m.u8(((R.eax + R.ecx * 4 + 0x9e7ada) | 0) >>> 0)) << 24 >> 24)) | 0; // 62d21c: movsx edx, byte ptr [eax + ecx*4 + 0x9e7ada]
        R.push((R.edx >>> 0)); // 62d224: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 62d225: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 62d22a: add esp, 4
        pc = 0x62d22d; continue;
      case 0x62d22d:
        R.sub(((R.eax >>> 0) & 0xff), R.m.u8(((R.esp + 0xe) | 0) >>> 0), 8); // 62d22d: cmp al, byte ptr [esp + 0xe]
        if (!R.cL) { pc = 0x62d23b; continue; } // 62d231: jge 0x62d23b
        pc = 0x62d233; continue;
      case 0x62d233:
        R.m.w8(((R.esp + 0xe) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 62d233: mov byte ptr [esp + 0xe], al
        R.m.w8(((R.esp + 0xf) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 62d237: mov byte ptr [esp + 0xf], bl
        pc = 0x62d23b; continue;
      case 0x62d23b:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 62d23b: mov al, byte ptr [esi]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 62d23d: inc bl
        R.sub(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 62d23f: cmp bl, al
        if (R.cLE) { pc = 0x62d1df; continue; } // 62d241: jle 0x62d1df
        pc = 0x62d243; continue;
      case 0x62d243:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0xf) | 0) >>> 0)) & 0xff) << 0)) | 0; // 62d243: mov al, byte ptr [esp + 0xf]
        R.ebx = (R.pop()) | 0; // 62d247: pop ebx
        pc = 0x62d248; continue;
      case 0x62d248:
        R.edi = (R.pop()) | 0; // 62d248: pop edi
        R.esi = (R.pop()) | 0; // 62d249: pop esi
        R.ecx = (R.pop()) | 0; // 62d24a: pop ecx
        return R.ret(3); // 62d24b: ret 0xc
      default: throw new Error(`f_62d140: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
