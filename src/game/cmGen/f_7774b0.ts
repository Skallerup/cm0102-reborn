// 0x7774b0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 456770=2tc, 777590=1tc, 9452ca=1t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7774b0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7774b0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x7774b0:
        R.eax = (R.m.u32(((0xae2350) | 0) >>> 0)) | 0; // 7774b0: mov eax, dword ptr [0xae2350]
        R.esp = (R.sub((R.esp >>> 0), 0xc, 32)) | 0; // 7774b5: sub esp, 0xc
        R.edx = (((R.eax + R.eax) | 0)) | 0; // 7774b8: lea edx, [eax + eax]
        R.eax = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 7774bb: mov eax, dword ptr [0xae235c]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 7774c0: sub eax, edx
        R.push((R.edi >>> 0)); // 7774c2: push edi
        R.edi = (R.m.u32(((R.ecx + 0x20) | 0) >>> 0)) | 0; // 7774c3: mov edi, dword ptr [ecx + 0x20]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7774c6: test eax, eax
        if (R.cLE) { pc = 0x777589; continue; } // 7774c8: jle 0x777589
        pc = 0x7774ce; continue;
      case 0x7774ce:
        R.push((R.ebx >>> 0)); // 7774ce: push ebx
        R.push((R.ebp >>> 0)); // 7774cf: push ebp
        R.push((R.esi >>> 0)); // 7774d0: push esi
        R.esi = (((R.edi + 0x5) | 0)) | 0; // 7774d1: lea esi, [edi + 5]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 7774d4: mov dword ptr [esp + 0x14], eax
        pc = 0x7774d8; continue;
      case 0x7774d8:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7774d8: mov cl, byte ptr [esi]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 7774da: xor al, al
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 7774dc: xor bl, bl
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 7774de: mov byte ptr [esp + 0x13], al
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 7774e2: test cl, cl
        if (R.cLE) { pc = 0x777516; continue; } // 7774e4: jle 0x777516
        pc = 0x7774e6; continue;
      case 0x7774e6:
        R.eax = (R.m.u32(((0xae2c94) | 0) >>> 0)) | 0; // 7774e6: mov eax, dword ptr [0xae2c94]
        R.ecx = (R.m.u32(((0xae2c90) | 0) >>> 0)) | 0; // 7774eb: mov ecx, dword ptr [0xae2c90]
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 7774f1: mov edx, dword ptr [edi]
        R.push((R.eax >>> 0)); // 7774f3: push eax
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 7774f4: movsx eax, bl
        R.push((R.ecx >>> 0)); // 7774f7: push ecx
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 7774f8: lea ecx, [eax + eax*8]
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 7774fb: add ecx, edx
        R.call(0x456770, { n: 2, thisEcx: true, calleeClean: true }); // 7774fd: call 0x456770
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 777502: test eax, eax
        if (R.zf) { pc = 0x77750a; continue; } // 777504: je 0x77750a
        pc = 0x777506; continue;
      case 0x777506:
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, R.incdec(R.m.u8(((R.esp + 0x13) | 0) >>> 0), 1, 8)); // 777506: inc byte ptr [esp + 0x13]
        pc = 0x77750a; continue;
      case 0x77750a:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 77750a: mov al, byte ptr [esi]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 77750c: inc bl
        R.sub(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 77750e: cmp bl, al
        if (R.cL) { pc = 0x7774e6; continue; } // 777510: jl 0x7774e6
        pc = 0x777512; continue;
      case 0x777512:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 777512: mov al, byte ptr [esp + 0x13]
        pc = 0x777516; continue;
      case 0x777516:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 777516: mov cl, byte ptr [esi]
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 777518: mov bl, al
        R.sub(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 77751a: cmp al, cl
        if (!R.cL) { pc = 0x777550; continue; } // 77751c: jge 0x777550
        pc = 0x77751e; continue;
      case 0x77751e:
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 77751e: movsx edx, al
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edx >>> 0)); // 777521: mov dword ptr [esp + 0x18], edx
        pc = 0x777525; continue;
      case 0x777525:
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 777525: mov edx, dword ptr [edi]
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 777527: movsx eax, bl
        R.ebp = ((R.eax >>> 0)) | 0; // 77752a: mov ebp, eax
        R.ecx = (((R.edx + R.eax * 8) | 0)) | 0; // 77752c: lea ecx, [edx + eax*8]
        R.ebp = (R.add((R.ebp >>> 0), (R.ecx >>> 0), 32)) | 0; // 77752f: add ebp, ecx
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 777531: mov ecx, dword ptr [esp + 0x18]
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 777535: sub eax, ecx
        R.push((R.ebp >>> 0)); // 777537: push ebp
        R.ecx = ((R.eax >>> 0)) | 0; // 777538: mov ecx, eax
        R.edx = (((R.edx + R.eax * 8) | 0)) | 0; // 77753a: lea edx, [edx + eax*8]
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 77753d: add ecx, edx
        R.call(0x777590, { n: 1, thisEcx: true, calleeClean: true }); // 77753f: call 0x777590
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 777544: mov al, byte ptr [esi]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 777546: inc bl
        R.sub(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 777548: cmp bl, al
        if (R.cL) { pc = 0x777525; continue; } // 77754a: jl 0x777525
        pc = 0x77754c; continue;
      case 0x77754c:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 77754c: mov al, byte ptr [esp + 0x13]
        pc = 0x777550; continue;
      case 0x777550:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 777550: mov cl, byte ptr [esi]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 777552: sub cl, al
        R.m.w8(((R.esi) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 777554: mov byte ptr [esi], cl
        if (!R.zf) { pc = 0x777571; continue; } // 777556: jne 0x777571
        pc = 0x777558; continue;
      case 0x777558:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 777558: mov eax, dword ptr [edi]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 77755a: test eax, eax
        if (R.zf) { pc = 0x777571; continue; } // 77755c: je 0x777571
        pc = 0x77755e; continue;
      case 0x77755e:
        R.push((R.eax >>> 0)); // 77755e: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 77755f: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 777564: add esp, 4
        R.m.w8(((R.esi + -0x1) | 0) >>> 0, 0x0); // 777567: mov byte ptr [esi - 1], 0
        R.m.w32(((R.edi) | 0) >>> 0, 0x0); // 77756b: mov dword ptr [edi], 0
        pc = 0x777571; continue;
      case 0x777571:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 777571: mov eax, dword ptr [esp + 0x14]
        R.edi = (R.add((R.edi >>> 0), 0x6, 32)) | 0; // 777575: add edi, 6
        R.esi = (R.add((R.esi >>> 0), 0x6, 32)) | 0; // 777578: add esi, 6
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 77757b: dec eax
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 77757c: mov dword ptr [esp + 0x14], eax
        if (!R.zf) { pc = 0x7774d8; continue; } // 777580: jne 0x7774d8
        pc = 0x777586; continue;
      case 0x777586:
        R.esi = (R.pop()) | 0; // 777586: pop esi
        R.ebp = (R.pop()) | 0; // 777587: pop ebp
        R.ebx = (R.pop()) | 0; // 777588: pop ebx
        pc = 0x777589; continue;
      case 0x777589:
        R.edi = (R.pop()) | 0; // 777589: pop edi
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 77758a: add esp, 0xc
        return R.ret(0); // 77758d: ret 
      default: throw new Error(`f_7774b0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
