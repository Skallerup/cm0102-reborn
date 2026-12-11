// 0x7160f0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5b57c0=1tc, 5b58e0=1tc, 6c38c0=1tc, 6c38f0=1tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7160f0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7160f0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x7160f0:
        R.push((R.ebx >>> 0)); // 7160f0: push ebx
        R.push((R.ebp >>> 0)); // 7160f1: push ebp
        R.push((R.esi >>> 0)); // 7160f2: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 7160f3: mov esi, ecx
        R.push((R.edi >>> 0)); // 7160f5: push edi
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7160f6: mov al, byte ptr [esi + 0x19]
        R.push((R.eax >>> 0)); // 7160f9: push eax
        R.eax = (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) << 24 >> 24)) | 0; // 7160fa: movsx eax, byte ptr [esi + 0x27]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 7160fe: lea ecx, [eax + eax*4]
        R.ecx = (R.shl((R.ecx >>> 0), 0x5, 32)) | 0; // 716101: shl ecx, 5
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 716104: sub ecx, eax
        R.ecx = (((R.eax + R.ecx * 4) | 0)) | 0; // 716106: lea ecx, [eax + ecx*4]
        R.edx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 716109: lea edx, [ecx + ecx*4]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 71610c: mov ecx, dword ptr [esi + 0x19e]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 716112: lea eax, [eax + edx*2]
        R.ecx = (((R.eax + R.ecx + 0x91e2) | 0)) | 0; // 716115: lea ecx, [eax + ecx + 0x91e2]
        R.call(0x5b57c0, { n: 1, thisEcx: true, calleeClean: true }); // 71611c: call 0x5b57c0
        R.logic(((R.eax >>> 0) & 0xff) & 0x4, 8); // 716121: test al, 4
        if (R.zf) { pc = 0x716194; continue; } // 716123: je 0x716194
        pc = 0x716125; continue;
      case 0x716125:
        R.eax = (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) << 24 >> 24)) | 0; // 716125: movsx eax, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 716129: mov dl, byte ptr [esi + 0x19]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 71612c: lea ecx, [eax + eax*4]
        R.push((R.edx >>> 0)); // 71612f: push edx
        R.ecx = (R.shl((R.ecx >>> 0), 0x5, 32)) | 0; // 716130: shl ecx, 5
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 716133: sub ecx, eax
        R.ecx = (((R.eax + R.ecx * 4) | 0)) | 0; // 716135: lea ecx, [eax + ecx*4]
        R.edx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 716138: lea edx, [ecx + ecx*4]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 71613b: mov ecx, dword ptr [esi + 0x19e]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 716141: lea eax, [eax + edx*2]
        R.ecx = (((R.eax + R.ecx + 0x91e2) | 0)) | 0; // 716144: lea ecx, [eax + ecx + 0x91e2]
        R.call(0x5b58e0, { n: 1, thisEcx: true, calleeClean: true }); // 71614b: call 0x5b58e0
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 716150: mov bl, byte ptr [esi + 0x27]
        R.ebp = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 716153: mov ebp, dword ptr [esi + 0x19e]
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 716159: test bl, bl
        R.edx = ((R.edx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 71615b: sete dl
        R.edx = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 71615e: movsx edx, dl
        R.ecx = (((R.edx * 8) | 0)) | 0; // 716161: lea ecx, [edx*8]
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 716168: sub ecx, edx
        R.ecx = (R.shl((R.ecx >>> 0), 0x5, 32)) | 0; // 71616a: shl ecx, 5
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 71616d: sub ecx, edx
        R.ecx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 71616f: lea ecx, [ecx + ecx*4]
        R.edi = (((R.ebp + R.ecx * 8 + 0x4796) | 0)) | 0; // 716172: lea edi, [ebp + ecx*8 + 0x4796]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) ^ ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 716179: xor cl, cl
        pc = 0x71617b; continue;
      case 0x71617b:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 71617b: mov dl, byte ptr [edi + 0x19]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 71617e: test dl, dl
        if (R.cL) { pc = 0x716187; continue; } // 716180: jl 0x716187
        pc = 0x716182; continue;
      case 0x716182:
        R.sub(R.m.u32(((R.edi + 0x69) | 0) >>> 0), (R.eax >>> 0), 32); // 716182: cmp dword ptr [edi + 0x69], eax
        if (R.zf) { pc = 0x71619b; continue; } // 716185: je 0x71619b
        pc = 0x716187; continue;
      case 0x716187:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 716187: inc cl
        R.edi = (R.add((R.edi >>> 0), 0x1be, 32)) | 0; // 716189: add edi, 0x1be
        R.sub(((R.ecx >>> 0) & 0xff), 0x14, 8); // 71618f: cmp cl, 0x14
        if (R.cL) { pc = 0x71617b; continue; } // 716192: jl 0x71617b
        pc = 0x716194; continue;
      case 0x716194:
        R.edi = (R.pop()) | 0; // 716194: pop edi
        R.esi = (R.pop()) | 0; // 716195: pop esi
        R.ebp = (R.pop()) | 0; // 716196: pop ebp
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 716197: xor eax, eax
        R.ebx = (R.pop()) | 0; // 716199: pop ebx
        return R.ret(0); // 71619a: ret 
      case 0x71619b:
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 71619b: movsx eax, bl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 71619e: mov dl, byte ptr [esi + 0x19]
        R.ebp = (R.add((R.ebp >>> 0), (R.eax >>> 0), 32)) | 0; // 7161a1: add ebp, eax
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 7161a3: lea ecx, [eax + eax*4]
        R.push((R.edx >>> 0)); // 7161a6: push edx
        R.ecx = (R.shl((R.ecx >>> 0), 0x5, 32)) | 0; // 7161a7: shl ecx, 5
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 7161aa: sub ecx, eax
        R.ecx = (((R.eax + R.ecx * 4) | 0)) | 0; // 7161ac: lea ecx, [eax + ecx*4]
        R.edx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 7161af: lea edx, [ecx + ecx*4]
        R.ecx = (((R.ebp + R.edx * 2 + 0x91e2) | 0)) | 0; // 7161b2: lea ecx, [ebp + edx*2 + 0x91e2]
        R.call(0x5b57c0, { n: 1, thisEcx: true, calleeClean: true }); // 7161b9: call 0x5b57c0
        R.logic(((R.eax >>> 0) & 0xff) & 0x10, 8); // 7161be: test al, 0x10
        if (R.zf) { pc = 0x71625e; continue; } // 7161c0: je 0x71625e
        pc = 0x7161c6; continue;
      case 0x7161c6:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7161c6: mov al, byte ptr [esi + 0x27]
        R.edx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 7161c9: mov edx, dword ptr [esi + 0x19e]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 7161cf: test al, al
        R.eax = ((R.eax & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 7161d1: sete al
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 7161d4: movsx eax, al
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 7161d7: lea ecx, [eax + eax*4]
        R.ebx = (((R.edx + R.eax) | 0)) | 0; // 7161da: lea ebx, [edx + eax]
        R.ecx = (R.shl((R.ecx >>> 0), 0x5, 32)) | 0; // 7161dd: shl ecx, 5
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 7161e0: sub ecx, eax
        R.ecx = (((R.eax + R.ecx * 4) | 0)) | 0; // 7161e2: lea ecx, [eax + ecx*4]
        R.ecx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 7161e5: lea ecx, [ecx + ecx*4]
        R.logic(R.m.u32(((R.ebx + R.ecx * 2 + 0xaa5d) | 0) >>> 0) & 0x10000000, 32); // 7161e8: test dword ptr [ebx + ecx*2 + 0xaa5d], 0x10000000
        if (!R.zf) { pc = 0x7161ff; continue; } // 7161f3: jne 0x7161ff
        pc = 0x7161f5; continue;
      case 0x7161f5:
        R.sub(R.m.u8(((R.eax + R.edx + 0xaf) | 0) >>> 0), 0x1, 8); // 7161f5: cmp byte ptr [eax + edx + 0xaf], 1
        if (R.cLE) { pc = 0x716209; continue; } // 7161fd: jle 0x716209
        pc = 0x7161ff; continue;
      case 0x7161ff:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x106) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7161ff: mov al, byte ptr [esi + 0x106]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 716205: test al, al
        if (!R.zf) { pc = 0x716194; continue; } // 716207: jne 0x716194
        pc = 0x716209; continue;
      case 0x716209:
        R.ecx = (R.m.u32(((R.edi + 0x19e) | 0) >>> 0)) | 0; // 716209: mov ecx, dword ptr [edi + 0x19e]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 71620f: test ecx, ecx
        if (R.zf) { pc = 0x71621d; continue; } // 716211: je 0x71621d
        pc = 0x716213; continue;
      case 0x716213:
        R.push((R.edi >>> 0)); // 716213: push edi
        R.call(0x6c38f0, { n: 1, thisEcx: true, calleeClean: true }); // 716214: call 0x6c38f0
        R.ebx = ((R.eax >>> 0)) | 0; // 716219: mov ebx, eax
        pc = 0x71621f; continue; // 71621b: jmp 0x71621f
      case 0x71621d:
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 71621d: xor ebx, ebx
        pc = 0x71621f; continue;
      case 0x71621f:
        R.ecx = (R.m.u32(((R.edi + 0x19e) | 0) >>> 0)) | 0; // 71621f: mov ecx, dword ptr [edi + 0x19e]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 716225: test ecx, ecx
        if (R.zf) { pc = 0x716231; continue; } // 716227: je 0x716231
        pc = 0x716229; continue;
      case 0x716229:
        R.push((R.edi >>> 0)); // 716229: push edi
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 71622a: call 0x6c38c0
        pc = 0x716233; continue; // 71622f: jmp 0x716233
      case 0x716231:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 716231: xor eax, eax
        pc = 0x716233; continue;
      case 0x716233:
        R.sub(((R.ebx >>> 0) & 0xffff), ((R.eax >>> 0) & 0xffff), 16); // 716233: cmp bx, ax
        if (R.zf) { pc = 0x71625e; continue; } // 716236: je 0x71625e
        pc = 0x716238; continue;
      case 0x716238:
        R.ecx = (R.m.u32(((R.edi + 0x19e) | 0) >>> 0)) | 0; // 716238: mov ecx, dword ptr [edi + 0x19e]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 71623e: test ecx, ecx
        if (R.zf) { pc = 0x71624a; continue; } // 716240: je 0x71624a
        pc = 0x716242; continue;
      case 0x716242:
        R.push((R.edi >>> 0)); // 716242: push edi
        R.call(0x6c38f0, { n: 1, thisEcx: true, calleeClean: true }); // 716243: call 0x6c38f0
        pc = 0x71624c; continue; // 716248: jmp 0x71624c
      case 0x71624a:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 71624a: xor eax, eax
        pc = 0x71624c; continue;
      case 0x71624c:
        R.logic(((R.eax >>> 0) & 0xff) & 0x40, 8); // 71624c: test al, 0x40
        if (!R.zf) { pc = 0x71625e; continue; } // 71624e: jne 0x71625e
        pc = 0x716250; continue;
      case 0x716250:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x106) | 0) >>> 0)) & 0xff) << 0)) | 0; // 716250: mov al, byte ptr [esi + 0x106]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 716256: test al, al
        if (!R.zf) { pc = 0x716194; continue; } // 716258: jne 0x716194
        pc = 0x71625e; continue;
      case 0x71625e:
        R.eax = ((R.edi >>> 0)) | 0; // 71625e: mov eax, edi
        R.edi = (R.pop()) | 0; // 716260: pop edi
        R.esi = (R.pop()) | 0; // 716261: pop esi
        R.ebp = (R.pop()) | 0; // 716262: pop ebp
        R.ebx = (R.pop()) | 0; // 716263: pop ebx
        return R.ret(0); // 716264: ret 
      default: throw new Error(`f_7160f0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
