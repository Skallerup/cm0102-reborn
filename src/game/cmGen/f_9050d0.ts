// 0x9050d0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 600a50=5, 946464=5
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_9050d0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x9050d0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x9050d0:
        R.esp = (R.sub((R.esp >>> 0), 0xc, 32)) | 0; // 9050d0: sub esp, 0xc
        R.eax = (((R.m.u16(((R.esp + 0x14) | 0) >>> 0)) << 16 >> 16)) | 0; // 9050d3: movsx eax, word ptr [esp + 0x14]
        R.push((R.ebx >>> 0)); // 9050d8: push ebx
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 9050d9: mov edx, dword ptr [esp + 0x1c]
        R.push((R.ebp >>> 0)); // 9050dd: push ebp
        R.push((R.esi >>> 0)); // 9050de: push esi
        R.push((R.edi >>> 0)); // 9050df: push edi
        R.edi = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 9050e0: mov edi, dword ptr [esp + 0x20]
        R.push(0x905ce0); // 9050e4: push 0x905ce0
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 9050e9: lea ecx, [eax + eax*2]
        R.push(0xc); // 9050ec: push 0xc
        R.push((R.eax >>> 0)); // 9050ee: push eax
        R.eax = (((R.esp + 0x1c) | 0)) | 0; // 9050ef: lea eax, [esp + 0x1c]
        R.ebp = (((R.edi + R.ecx * 4 + -0xc) | 0)) | 0; // 9050f3: lea ebp, [edi + ecx*4 - 0xc]
        R.push((R.edi >>> 0)); // 9050f7: push edi
        R.push((R.eax >>> 0)); // 9050f8: push eax
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, (R.ebp >>> 0)); // 9050f9: mov dword ptr [esp + 0x38], ebp
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.edx >>> 0)); // 9050fd: mov dword ptr [esp + 0x28], edx
        R.m.w8(((R.esp + 0x2c) | 0) >>> 0, 0xff); // 905101: mov byte ptr [esp + 0x2c], 0xff
        R.call(0x946464, { n: 5, thisEcx: false, calleeClean: false }); // 905106: call 0x946464
        R.esi = ((R.eax >>> 0)) | 0; // 90510b: mov esi, eax
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 90510d: add esp, 0x14
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 905110: test esi, esi
        if (R.zf) { pc = 0x90521d; continue; } // 905112: je 0x90521d
        pc = 0x905118; continue;
      case 0x905118:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 905118: mov dl, byte ptr [esp + 0x18]
        R.sub((R.esi >>> 0), (R.edi >>> 0), 32); // 90511c: cmp esi, edi
        if (R.cBE) { pc = 0x90516a; continue; } // 90511e: jbe 0x90516a
        pc = 0x905120; continue;
      case 0x905120:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 905120: mov eax, dword ptr [esp + 0x14]
        R.ecx = (R.m.u32(((R.esi + -0x8) | 0) >>> 0)) | 0; // 905124: mov ecx, dword ptr [esi - 8]
        R.esi = (R.sub((R.esi >>> 0), 0xc, 32)) | 0; // 905127: sub esi, 0xc
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 90512a: sub eax, ecx
        if (!R.zf) { pc = 0x90515d; continue; } // 90512c: jne 0x90515d
        pc = 0x90512e; continue;
      case 0x90512e:
        R.sub(((R.edx >>> 0) & 0xff), 0xff, 8); // 90512e: cmp dl, 0xff
        if (R.zf) { pc = 0x905161; continue; } // 905131: je 0x905161
        pc = 0x905133; continue;
      case 0x905133:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 905133: mov cl, byte ptr [esi + 8]
        R.sub(((R.ecx >>> 0) & 0xff), 0xff, 8); // 905136: cmp cl, 0xff
        if (R.zf) { pc = 0x905161; continue; } // 905139: je 0x905161
        pc = 0x90513b; continue;
      case 0x90513b:
        R.eax = (((R.m.u16(((R.esi + 0x9) | 0) >>> 0)) << 16 >> 16)) | 0; // 90513b: movsx eax, word ptr [esi + 9]
        R.ebx = (((R.m.u16(((R.esp + 0x19) | 0) >>> 0)) << 16 >> 16)) | 0; // 90513f: movsx ebx, word ptr [esp + 0x19]
        R.eax = (R.sub((R.eax >>> 0), (R.ebx >>> 0), 32)) | 0; // 905144: sub eax, ebx
        if (!R.zf) { pc = 0x90515d; continue; } // 905146: jne 0x90515d
        pc = 0x905148; continue;
      case 0x905148:
        R.ebx = (((R.m.u8(((R.esi + 0xb) | 0) >>> 0)) << 24 >> 24)) | 0; // 905148: movsx ebx, byte ptr [esi + 0xb]
        R.eax = (((R.m.u8(((R.esp + 0x1b) | 0) >>> 0)) << 24 >> 24)) | 0; // 90514c: movsx eax, byte ptr [esp + 0x1b]
        R.eax = (R.sub((R.eax >>> 0), (R.ebx >>> 0), 32)) | 0; // 905151: sub eax, ebx
        if (!R.zf) { pc = 0x90515d; continue; } // 905153: jne 0x90515d
        pc = 0x905155; continue;
      case 0x905155:
        R.eax = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 905155: movsx eax, cl
        R.ecx = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 905158: movsx ecx, dl
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 90515b: sub eax, ecx
        pc = 0x90515d; continue;
      case 0x90515d:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 90515d: test eax, eax
        if (!R.zf) { pc = 0x905167; continue; } // 90515f: jne 0x905167
        pc = 0x905161; continue;
      case 0x905161:
        R.sub((R.esi >>> 0), (R.edi >>> 0), 32); // 905161: cmp esi, edi
        if (!R.cBE) { pc = 0x905120; continue; } // 905163: ja 0x905120
        pc = 0x905165; continue;
      case 0x905165:
        pc = 0x90516a; continue; // 905165: jmp 0x90516a
      case 0x905167:
        R.esi = (R.add((R.esi >>> 0), 0xc, 32)) | 0; // 905167: add esi, 0xc
        pc = 0x90516a; continue;
      case 0x90516a:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x2c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 90516a: mov bl, byte ptr [esp + 0x2c]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), -1, 8)) & 0xff) << 0)) | 0; // 90516e: dec bl
        R.sub((R.esi >>> 0), (R.ebp >>> 0), 32); // 905170: cmp esi, ebp
        if (!R.cf) { pc = 0x9051cf; continue; } // 905172: jae 0x9051cf
        pc = 0x905174; continue;
      case 0x905174:
        R.edi = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 905174: mov edi, dword ptr [esp + 0x34]
        R.ebp = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 905178: mov ebp, dword ptr [esp + 0x30]
        pc = 0x90517c; continue;
      case 0x90517c:
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 90517c: test ebp, ebp
        if (R.zf) { pc = 0x905194; continue; } // 90517e: je 0x905194
        pc = 0x905180; continue;
      case 0x905180:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 905180: mov eax, dword ptr [esi]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 905182: test eax, eax
        if (R.zf) { pc = 0x905194; continue; } // 905184: je 0x905194
        pc = 0x905186; continue;
      case 0x905186:
        R.sub(R.m.u32(((R.eax + 0x1db) | 0) >>> 0), 0xffffffff, 32); // 905186: cmp dword ptr [eax + 0x1db], -1
        if (R.zf) { pc = 0x905194; continue; } // 90518d: je 0x905194
        pc = 0x90518f; continue;
      case 0x90518f:
        R.esi = (R.add((R.esi >>> 0), 0xc, 32)) | 0; // 90518f: add esi, 0xc
        pc = 0x9051c9; continue; // 905192: jmp 0x9051c9
      case 0x905194:
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 905194: test edi, edi
        if (R.zf) { pc = 0x9051c0; continue; } // 905196: je 0x9051c0
        pc = 0x905198; continue;
      case 0x905198:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 905198: mov eax, dword ptr [esi]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 90519a: test eax, eax
        if (R.zf) { pc = 0x9051c0; continue; } // 90519c: je 0x9051c0
        pc = 0x90519e; continue;
      case 0x90519e:
        R.push(0x0); // 90519e: push 0
        R.push(0x0); // 9051a0: push 0
        R.push(0x1); // 9051a2: push 1
        R.push(0x0); // 9051a4: push 0
        R.push((R.eax >>> 0)); // 9051a6: push eax
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 9051a7: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 9051ac: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 9051af: test eax, eax
        if (R.zf) { pc = 0x9051bc; continue; } // 9051b1: je 0x9051bc
        pc = 0x9051b3; continue;
      case 0x9051b3:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 9051b3: mov dl, byte ptr [esp + 0x18]
        R.esi = (R.add((R.esi >>> 0), 0xc, 32)) | 0; // 9051b7: add esi, 0xc
        pc = 0x9051c9; continue; // 9051ba: jmp 0x9051c9
      case 0x9051bc:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 9051bc: mov dl, byte ptr [esp + 0x18]
        pc = 0x9051c0; continue;
      case 0x9051c0:
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 9051c0: test bl, bl
        if (R.zf) { pc = 0x9051d3; continue; } // 9051c2: je 0x9051d3
        pc = 0x9051c4; continue;
      case 0x9051c4:
        R.esi = (R.add((R.esi >>> 0), 0xc, 32)) | 0; // 9051c4: add esi, 0xc
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), -1, 8)) & 0xff) << 0)) | 0; // 9051c7: dec bl
        pc = 0x9051c9; continue;
      case 0x9051c9:
        R.sub((R.esi >>> 0), R.m.u32(((R.esp + 0x24) | 0) >>> 0), 32); // 9051c9: cmp esi, dword ptr [esp + 0x24]
        if (R.cf) { pc = 0x90517c; continue; } // 9051cd: jb 0x90517c
        pc = 0x9051cf; continue;
      case 0x9051cf:
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 9051cf: test bl, bl
        if (!R.zf) { pc = 0x90521d; continue; } // 9051d1: jne 0x90521d
        pc = 0x9051d3; continue;
      case 0x9051d3:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 9051d3: mov eax, dword ptr [esp + 0x14]
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 9051d7: mov ecx, dword ptr [esi + 4]
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 9051da: sub eax, ecx
        if (!R.zf) { pc = 0x90520d; continue; } // 9051dc: jne 0x90520d
        pc = 0x9051de; continue;
      case 0x9051de:
        R.sub(((R.edx >>> 0) & 0xff), 0xff, 8); // 9051de: cmp dl, 0xff
        if (R.zf) { pc = 0x905211; continue; } // 9051e1: je 0x905211
        pc = 0x9051e3; continue;
      case 0x9051e3:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 9051e3: mov cl, byte ptr [esi + 8]
        R.sub(((R.ecx >>> 0) & 0xff), 0xff, 8); // 9051e6: cmp cl, 0xff
        if (R.zf) { pc = 0x905211; continue; } // 9051e9: je 0x905211
        pc = 0x9051eb; continue;
      case 0x9051eb:
        R.eax = (((R.m.u16(((R.esi + 0x9) | 0) >>> 0)) << 16 >> 16)) | 0; // 9051eb: movsx eax, word ptr [esi + 9]
        R.edi = (((R.m.u16(((R.esp + 0x19) | 0) >>> 0)) << 16 >> 16)) | 0; // 9051ef: movsx edi, word ptr [esp + 0x19]
        R.eax = (R.sub((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 9051f4: sub eax, edi
        if (!R.zf) { pc = 0x90520d; continue; } // 9051f6: jne 0x90520d
        pc = 0x9051f8; continue;
      case 0x9051f8:
        R.edi = (((R.m.u8(((R.esi + 0xb) | 0) >>> 0)) << 24 >> 24)) | 0; // 9051f8: movsx edi, byte ptr [esi + 0xb]
        R.eax = (((R.m.u8(((R.esp + 0x1b) | 0) >>> 0)) << 24 >> 24)) | 0; // 9051fc: movsx eax, byte ptr [esp + 0x1b]
        R.eax = (R.sub((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 905201: sub eax, edi
        if (!R.zf) { pc = 0x90520d; continue; } // 905203: jne 0x90520d
        pc = 0x905205; continue;
      case 0x905205:
        R.eax = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 905205: movsx eax, cl
        R.edx = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 905208: movsx edx, dl
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 90520b: sub eax, edx
        pc = 0x90520d; continue;
      case 0x90520d:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 90520d: test eax, eax
        if (!R.zf) { pc = 0x90521d; continue; } // 90520f: jne 0x90521d
        pc = 0x905211; continue;
      case 0x905211:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 905211: mov eax, dword ptr [esi]
        R.edi = (R.pop()) | 0; // 905213: pop edi
        R.esi = (R.pop()) | 0; // 905214: pop esi
        R.ebp = (R.pop()) | 0; // 905215: pop ebp
        R.ebx = (R.pop()) | 0; // 905216: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 905217: add esp, 0xc
        return R.ret(6); // 90521a: ret 0x18
      case 0x90521d:
        R.edi = (R.pop()) | 0; // 90521d: pop edi
        R.esi = (R.pop()) | 0; // 90521e: pop esi
        R.ebp = (R.pop()) | 0; // 90521f: pop ebp
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 905220: xor eax, eax
        R.ebx = (R.pop()) | 0; // 905222: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 905223: add esp, 0xc
        return R.ret(6); // 905226: ret 0x18
      default: throw new Error(`f_9050d0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
