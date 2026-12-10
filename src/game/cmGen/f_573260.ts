// 0x573260 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4a4850=1tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_573260(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x573260;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x573260:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 573260: mov eax, dword ptr [esp + 4]
        R.ecx = (R.m.u32(((R.ecx + 0x8) | 0) >>> 0)) | 0; // 573264: mov ecx, dword ptr [ecx + 8]
        R.push((R.ebx >>> 0)); // 573267: push ebx
        R.push((R.esi >>> 0)); // 573268: push esi
        R.push((R.eax >>> 0)); // 573269: push eax
        R.call(0x4a4850, { n: 1, thisEcx: true, calleeClean: true }); // 57326a: call 0x4a4850
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x10) | 0) >>> 0)) & 0xff) << 0)) | 0; // 57326f: mov cl, byte ptr [esp + 0x10]
        R.esi = ((R.eax >>> 0)) | 0; // 573273: mov esi, eax
        R.sub(((R.ecx >>> 0) & 0xff), 0xff, 8); // 573275: cmp cl, 0xff
        if (!R.zf) { pc = 0x5732b4; continue; } // 573278: jne 0x5732b4
        pc = 0x57327a; continue;
      case 0x57327a:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 57327a: mov bl, byte ptr [esp + 0x18]
        R.sub(((R.ebx >>> 0) & 0xff), 0x3, 8); // 57327e: cmp bl, 3
        if (R.cf) { pc = 0x57328a; continue; } // 573281: jb 0x57328a
        pc = 0x573283; continue;
      case 0x573283:
        R.sub(((R.ebx >>> 0) & 0xff), 0x6, 8); // 573283: cmp bl, 6
        if (!R.cBE) { pc = 0x57328a; continue; } // 573286: ja 0x57328a
        pc = 0x573288; continue;
      case 0x573288:
        R.ebx = ((R.ebx & 0xffffff00) | (((0x3) & 0xff) << 0)) | 0; // 573288: mov bl, 3
        pc = 0x57328a; continue;
      case 0x57328a:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x1c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 57328a: mov cl, byte ptr [esp + 0x1c]
        R.sub(((R.ecx >>> 0) & 0xff), 0x3, 8); // 57328e: cmp cl, 3
        if (R.cf) { pc = 0x573362; continue; } // 573291: jb 0x573362
        pc = 0x573297; continue;
      case 0x573297:
        R.sub(((R.ecx >>> 0) & 0xff), 0x6, 8); // 573297: cmp cl, 6
        if (!R.cBE) { pc = 0x573362; continue; } // 57329a: ja 0x573362
        pc = 0x5732a0; continue;
      case 0x5732a0:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5732a0: mov dl, byte ptr [esp + 0x14]
        R.ecx = ((R.ecx & 0xffffff00) | (((0x6) & 0xff) << 0)) | 0; // 5732a4: mov cl, 6
        R.m.w8(((R.esi + 0x73) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 5732a6: mov byte ptr [esi + 0x73], dl
        R.m.w8(((R.esi + 0x74) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5732a9: mov byte ptr [esi + 0x74], bl
        R.m.w8(((R.esi + 0x75) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 5732ac: mov byte ptr [esi + 0x75], cl
        R.esi = (R.pop()) | 0; // 5732af: pop esi
        R.ebx = (R.pop()) | 0; // 5732b0: pop ebx
        return R.ret(5); // 5732b1: ret 0x14
      case 0x5732b4:
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 5732b4: test cl, cl
        if (!R.zf) { pc = 0x57335a; continue; } // 5732b6: jne 0x57335a
        pc = 0x5732bc; continue;
      case 0x5732bc:
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 5732bc: mov ecx, dword ptr [esp + 0x18]
        R.ecx = (R.logic((R.ecx >>> 0) & 0xff, 32)) | 0; // 5732c0: and ecx, 0xff
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 5732c6: dec ecx
        if (R.zf) { pc = 0x5732d7; continue; } // 5732c7: je 0x5732d7
        pc = 0x5732c9; continue;
      case 0x5732c9:
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 5732c9: dec ecx
        if (R.zf) { pc = 0x5732d3; continue; } // 5732ca: je 0x5732d3
        pc = 0x5732cc; continue;
      case 0x5732cc:
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 5732cc: dec ecx
        if (!R.zf) { pc = 0x5732db; continue; } // 5732cd: jne 0x5732db
        pc = 0x5732cf; continue;
      case 0x5732cf:
        R.ebx = ((R.ebx & 0xffffff00) | (((0x5) & 0xff) << 0)) | 0; // 5732cf: mov bl, 5
        pc = 0x5732df; continue; // 5732d1: jmp 0x5732df
      case 0x5732d3:
        R.ebx = ((R.ebx & 0xffffff00) | (((0x4) & 0xff) << 0)) | 0; // 5732d3: mov bl, 4
        pc = 0x5732df; continue; // 5732d5: jmp 0x5732df
      case 0x5732d7:
        R.ebx = ((R.ebx & 0xffffff00) | (((0x3) & 0xff) << 0)) | 0; // 5732d7: mov bl, 3
        pc = 0x5732df; continue; // 5732d9: jmp 0x5732df
      case 0x5732db:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5732db: mov bl, byte ptr [esp + 0x18]
        pc = 0x5732df; continue;
      case 0x5732df:
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 5732df: mov ecx, dword ptr [esp + 0x1c]
        R.ecx = (R.logic((R.ecx >>> 0) & 0xff, 32)) | 0; // 5732e3: and ecx, 0xff
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 5732e9: dec ecx
        if (R.zf) { pc = 0x5732fa; continue; } // 5732ea: je 0x5732fa
        pc = 0x5732ec; continue;
      case 0x5732ec:
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 5732ec: dec ecx
        if (R.zf) { pc = 0x5732f6; continue; } // 5732ed: je 0x5732f6
        pc = 0x5732ef; continue;
      case 0x5732ef:
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 5732ef: dec ecx
        if (!R.zf) { pc = 0x5732fe; continue; } // 5732f0: jne 0x5732fe
        pc = 0x5732f2; continue;
      case 0x5732f2:
        R.ecx = ((R.ecx & 0xffffff00) | (((0x5) & 0xff) << 0)) | 0; // 5732f2: mov cl, 5
        pc = 0x573302; continue; // 5732f4: jmp 0x573302
      case 0x5732f6:
        R.ecx = ((R.ecx & 0xffffff00) | (((0x4) & 0xff) << 0)) | 0; // 5732f6: mov cl, 4
        pc = 0x573302; continue; // 5732f8: jmp 0x573302
      case 0x5732fa:
        R.ecx = ((R.ecx & 0xffffff00) | (((0x3) & 0xff) << 0)) | 0; // 5732fa: mov cl, 3
        pc = 0x573302; continue; // 5732fc: jmp 0x573302
      case 0x5732fe:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x1c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5732fe: mov cl, byte ptr [esp + 0x1c]
        pc = 0x573302; continue;
      case 0x573302:
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 573302: mov edx, dword ptr [esp + 0x14]
        R.edx = (R.logic((R.edx >>> 0) & 0xff, 32)) | 0; // 573306: and edx, 0xff
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 57330c: dec edx
        if (R.zf) { pc = 0x573343; continue; } // 57330d: je 0x573343
        pc = 0x57330f; continue;
      case 0x57330f:
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 57330f: dec edx
        if (R.zf) { pc = 0x57332c; continue; } // 573310: je 0x57332c
        pc = 0x573312; continue;
      case 0x573312:
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 573312: dec edx
        if (!R.zf) { pc = 0x573362; continue; } // 573313: jne 0x573362
        pc = 0x573315; continue;
      case 0x573315:
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, 0x5); // 573315: mov byte ptr [esp + 0x14], 5
        R.m.w8(((R.esi + 0x74) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 57331a: mov byte ptr [esi + 0x74], bl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 57331d: mov dl, byte ptr [esp + 0x14]
        R.m.w8(((R.esi + 0x75) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 573321: mov byte ptr [esi + 0x75], cl
        R.m.w8(((R.esi + 0x73) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 573324: mov byte ptr [esi + 0x73], dl
        R.esi = (R.pop()) | 0; // 573327: pop esi
        R.ebx = (R.pop()) | 0; // 573328: pop ebx
        return R.ret(5); // 573329: ret 0x14
      case 0x57332c:
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, 0x4); // 57332c: mov byte ptr [esp + 0x14], 4
        R.m.w8(((R.esi + 0x74) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 573331: mov byte ptr [esi + 0x74], bl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 573334: mov dl, byte ptr [esp + 0x14]
        R.m.w8(((R.esi + 0x75) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 573338: mov byte ptr [esi + 0x75], cl
        R.m.w8(((R.esi + 0x73) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 57333b: mov byte ptr [esi + 0x73], dl
        R.esi = (R.pop()) | 0; // 57333e: pop esi
        R.ebx = (R.pop()) | 0; // 57333f: pop ebx
        return R.ret(5); // 573340: ret 0x14
      case 0x573343:
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, 0x3); // 573343: mov byte ptr [esp + 0x14], 3
        R.m.w8(((R.esi + 0x74) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 573348: mov byte ptr [esi + 0x74], bl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 57334b: mov dl, byte ptr [esp + 0x14]
        R.m.w8(((R.esi + 0x75) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 57334f: mov byte ptr [esi + 0x75], cl
        R.m.w8(((R.esi + 0x73) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 573352: mov byte ptr [esi + 0x73], dl
        R.esi = (R.pop()) | 0; // 573355: pop esi
        R.ebx = (R.pop()) | 0; // 573356: pop ebx
        return R.ret(5); // 573357: ret 0x14
      case 0x57335a:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 57335a: mov bl, byte ptr [esp + 0x18]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x1c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 57335e: mov cl, byte ptr [esp + 0x1c]
        pc = 0x573362; continue;
      case 0x573362:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 573362: mov dl, byte ptr [esp + 0x14]
        R.m.w8(((R.esi + 0x74) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 573366: mov byte ptr [esi + 0x74], bl
        R.m.w8(((R.esi + 0x73) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 573369: mov byte ptr [esi + 0x73], dl
        R.m.w8(((R.esi + 0x75) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 57336c: mov byte ptr [esi + 0x75], cl
        R.esi = (R.pop()) | 0; // 57336f: pop esi
        R.ebx = (R.pop()) | 0; // 573370: pop ebx
        return R.ret(5); // 573371: ret 0x14
      default: throw new Error(`f_573260: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
