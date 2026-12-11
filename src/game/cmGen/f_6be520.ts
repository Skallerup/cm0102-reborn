// 0x6be520 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 53b900=1, 5fd210=1c, 5fd480=1c, 6ceb90=3tc, 898040=3tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6be520(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6be520;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6be520:
        R.esp = (R.sub((R.esp >>> 0), 0xc, 32)) | 0; // 6be520: sub esp, 0xc
        R.push((R.ebx >>> 0)); // 6be523: push ebx
        R.push((R.ebp >>> 0)); // 6be524: push ebp
        R.ebp = ((R.ecx >>> 0)) | 0; // 6be525: mov ebp, ecx
        R.push((R.esi >>> 0)); // 6be527: push esi
        R.push((R.edi >>> 0)); // 6be528: push edi
        R.ecx = (0xa) | 0; // 6be529: mov ecx, 0xa
        R.edi = (((R.ebp + 0x8eda) | 0)) | 0; // 6be52e: lea edi, [ebp + 0x8eda]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6be534: xor eax, eax
        R.str('rep stosd'); // 6be536: rep stosd dword ptr es:[edi], eax
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 6be538: or eax, 0xffffffff
        R.m.w8(((R.esp + 0x10) | 0) >>> 0, 0x0); // 6be53b: mov byte ptr [esp + 0x10], 0
        R.m.w32(((R.ebp + 0x1af) | 0) >>> 0, (R.eax >>> 0)); // 6be540: mov dword ptr [ebp + 0x1af], eax
        R.m.w32(((R.ebp + 0x1b3) | 0) >>> 0, (R.eax >>> 0)); // 6be546: mov dword ptr [ebp + 0x1b3], eax
        R.m.w32(((R.ebp + 0x1b7) | 0) >>> 0, (R.eax >>> 0)); // 6be54c: mov dword ptr [ebp + 0x1b7], eax
        R.m.w32(((R.ebp + 0x1bb) | 0) >>> 0, (R.eax >>> 0)); // 6be552: mov dword ptr [ebp + 0x1bb], eax
        R.m.w32(((R.ebp + 0x1bf) | 0) >>> 0, (R.eax >>> 0)); // 6be558: mov dword ptr [ebp + 0x1bf], eax
        R.m.w16(((R.ebp + 0x1c3) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6be55e: mov word ptr [ebp + 0x1c3], ax
        pc = 0x6be565; continue;
      case 0x6be565:
        R.esi = (((R.m.u8(((R.esp + 0x10) | 0) >>> 0)) << 24 >> 24)) | 0; // 6be565: movsx esi, byte ptr [esp + 0x10]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6be56a: xor bl, bl
        R.ecx = (((R.esi + R.esi * 2) | 0)) | 0; // 6be56c: lea ecx, [esi + esi*2]
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6be56f: mov byte ptr [esp + 0x18], bl
        R.edx = (((R.esi + R.ecx * 4) | 0)) | 0; // 6be573: lea edx, [esi + ecx*4]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 6be576: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.ebp >>> 0), 32)) | 0; // 6be579: add edx, ebp
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edx >>> 0)); // 6be57b: mov dword ptr [esp + 0x14], edx
        pc = 0x6be57f; continue;
      case 0x6be57f:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 6be57f: mov eax, dword ptr [esp + 0x14]
        R.eax = (R.m.u32(((R.eax + 0x904d) | 0) >>> 0)) | 0; // 6be583: mov eax, dword ptr [eax + 0x904d]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6be589: test eax, eax
        if (R.zf) { pc = 0x6be67e; continue; } // 6be58b: je 0x6be67e
        pc = 0x6be591; continue;
      case 0x6be591:
        R.edx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 6be591: mov edx, dword ptr [0xae2364]
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 6be597: mov ecx, dword ptr [eax]
        R.edi = (((R.edx + -0x10) | 0)) | 0; // 6be599: lea edi, [edx - 0x10]
        R.sub((R.ecx >>> 0), (R.edi >>> 0), 32); // 6be59c: cmp ecx, edi
        if (R.cL) { pc = 0x6be67e; continue; } // 6be59e: jl 0x6be67e
        pc = 0x6be5a4; continue;
      case 0x6be5a4:
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 6be5a4: cmp ecx, edx
        if (!R.cL) { pc = 0x6be67e; continue; } // 6be5a6: jge 0x6be67e
        pc = 0x6be5ac; continue;
      case 0x6be5ac:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x5f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6be5ac: mov cl, byte ptr [eax + 0x5f]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6be5af: test cl, cl
        if (R.zf) { pc = 0x6be67e; continue; } // 6be5b1: je 0x6be67e
        pc = 0x6be5b7; continue;
      case 0x6be5b7:
        R.ecx = (R.m.u32(((0xb63c98) | 0) >>> 0)) | 0; // 6be5b7: mov ecx, dword ptr [0xb63c98]
        R.push((R.eax >>> 0)); // 6be5bd: push eax
        R.call(0x5fd210, { n: 1, thisEcx: false, calleeClean: true }); // 6be5be: call 0x5fd210
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6be5c3: test eax, eax
        if (!R.zf) { pc = 0x6be67e; continue; } // 6be5c5: jne 0x6be67e
        pc = 0x6be5cb; continue;
      case 0x6be5cb:
        R.edi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 6be5cb: mov edi, dword ptr [esp + 0x14]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x904b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6be5cf: mov al, byte ptr [edi + 0x904b]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6be5d5: test al, al
        if (R.zf) { pc = 0x6be618; continue; } // 6be5d7: je 0x6be618
        pc = 0x6be5d9; continue;
      case 0x6be5d9:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x10) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6be5d9: mov al, byte ptr [esp + 0x10]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6be5dd: test al, al
        if (!R.zf) { pc = 0x6be5ec; continue; } // 6be5df: jne 0x6be5ec
        pc = 0x6be5e1; continue;
      case 0x6be5e1:
        R.ecx = (R.m.u32(((R.ebp + 0x4792) | 0) >>> 0)) | 0; // 6be5e1: mov ecx, dword ptr [ebp + 0x4792]
        R.eax = (R.m.u32(((R.ecx + 0x1c) | 0) >>> 0)) | 0; // 6be5e7: mov eax, dword ptr [ecx + 0x1c]
        pc = 0x6be5f5; continue; // 6be5ea: jmp 0x6be5f5
      case 0x6be5ec:
        R.edx = (R.m.u32(((R.ebp + 0x4792) | 0) >>> 0)) | 0; // 6be5ec: mov edx, dword ptr [ebp + 0x4792]
        R.eax = (R.m.u32(((R.edx + 0x20) | 0) >>> 0)) | 0; // 6be5f2: mov eax, dword ptr [edx + 0x20]
        pc = 0x6be5f5; continue;
      case 0x6be5f5:
        R.push((R.eax >>> 0)); // 6be5f5: push eax
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 6be5f6: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6be5fb: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6be5fe: test eax, eax
        if (!R.zf) { pc = 0x6be618; continue; } // 6be600: jne 0x6be618
        pc = 0x6be602; continue;
      case 0x6be602:
        R.eax = (R.m.u32(((R.edi + 0x904d) | 0) >>> 0)) | 0; // 6be602: mov eax, dword ptr [edi + 0x904d]
        R.ecx = (R.m.u32(((0xb63c98) | 0) >>> 0)) | 0; // 6be608: mov ecx, dword ptr [0xb63c98]
        R.push((R.eax >>> 0)); // 6be60e: push eax
        R.call(0x5fd480, { n: 1, thisEcx: false, calleeClean: true }); // 6be60f: call 0x5fd480
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6be614: test eax, eax
        if (R.zf) { pc = 0x6be67e; continue; } // 6be616: je 0x6be67e
        pc = 0x6be618; continue;
      case 0x6be618:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x10) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6be618: mov al, byte ptr [esp + 0x10]
        R.ecx = (R.m.u32(((R.ebp + 0x4792) | 0) >>> 0)) | 0; // 6be61c: mov ecx, dword ptr [ebp + 0x4792]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6be622: test al, al
        if (R.zf) { pc = 0x6be635; continue; } // 6be624: je 0x6be635
        pc = 0x6be626; continue;
      case 0x6be626:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x41) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6be626: mov dl, byte ptr [ecx + 0x41]
        R.ecx = (R.m.u32(((R.ecx + 0x20) | 0) >>> 0)) | 0; // 6be629: mov ecx, dword ptr [ecx + 0x20]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6be62c: xor eax, eax
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6be62e: test dl, dl
        R.eax = ((R.eax & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6be630: sete al
        pc = 0x6be642; continue; // 6be633: jmp 0x6be642
      case 0x6be635:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x40) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6be635: mov dl, byte ptr [ecx + 0x40]
        R.ecx = (R.m.u32(((R.ecx + 0x1c) | 0) >>> 0)) | 0; // 6be638: mov ecx, dword ptr [ecx + 0x1c]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6be63b: xor eax, eax
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6be63d: test dl, dl
        R.eax = ((R.eax & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6be63f: sete al
        pc = 0x6be642; continue;
      case 0x6be642:
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 6be642: mov edx, dword ptr [esp + 0x18]
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6be646: movsx eax, al
        R.push((R.eax >>> 0)); // 6be649: push eax
        R.push((R.edx >>> 0)); // 6be64a: push edx
        R.push((R.ecx >>> 0)); // 6be64b: push ecx
        R.ecx = (R.m.u32(((0xde1d08) | 0) >>> 0)) | 0; // 6be64c: mov ecx, dword ptr [0xde1d08]
        R.call(0x898040, { n: 3, thisEcx: true, calleeClean: true }); // 6be652: call 0x898040
        R.ecx = (((R.esi + R.esi * 4) | 0)) | 0; // 6be657: lea ecx, [esi + esi*4]
        R.edx = (((R.ebp + R.ecx * 2) | 0)) | 0; // 6be65a: lea edx, [ebp + ecx*2]
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6be65e: movsx ecx, bl
        R.edx = (R.add((R.edx >>> 0), (R.esi >>> 0), 32)) | 0; // 6be661: add edx, esi
        R.m.w8(((R.ecx + R.edx + 0x1af) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6be663: mov byte ptr [ecx + edx + 0x1af], al
        R.ecx = ((R.ebp >>> 0)) | 0; // 6be66a: mov ecx, ebp
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6be66c: movsx eax, al
        R.edx = (((R.esi + R.esi * 4) | 0)) | 0; // 6be66f: lea edx, [esi + esi*4]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6be672: add ecx, eax
        R.m.w8(((R.ecx + R.edx * 4 + 0x8eda) | 0) >>> 0, 0x1); // 6be674: mov byte ptr [ecx + edx*4 + 0x8eda], 1
        pc = 0x6be6dc; continue; // 6be67c: jmp 0x6be6dc
      case 0x6be67e:
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 6be67e: mov edx, dword ptr [esp + 0x10]
        R.eax = (((R.ebp + 0x8eda) | 0)) | 0; // 6be682: lea eax, [ebp + 0x8eda]
        R.push((R.eax >>> 0)); // 6be688: push eax
        R.push(0x5); // 6be689: push 5
        R.push((R.edx >>> 0)); // 6be68b: push edx
        R.ecx = ((R.ebp >>> 0)) | 0; // 6be68c: mov ecx, ebp
        R.call(0x6ceb90, { n: 3, thisEcx: true, calleeClean: true }); // 6be68e: call 0x6ceb90
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6be693: test eax, eax
        if (!R.zf) { pc = 0x6be6b5; continue; } // 6be695: jne 0x6be6b5
        pc = 0x6be697; continue;
      case 0x6be697:
        R.eax = (((R.esi + R.esi * 4) | 0)) | 0; // 6be697: lea eax, [esi + esi*4]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 6be69a: xor ecx, ecx
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), -1, 8)) & 0xff) << 0)) | 0; // 6be69c: dec bl
        R.eax = (((R.ebp + R.eax * 4 + 0x8eda) | 0)) | 0; // 6be69e: lea eax, [ebp + eax*4 + 0x8eda]
        R.m.w32(((R.eax) | 0) >>> 0, (R.ecx >>> 0)); // 6be6a5: mov dword ptr [eax], ecx
        R.m.w32(((R.eax + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 6be6a7: mov dword ptr [eax + 4], ecx
        R.m.w32(((R.eax + 0x8) | 0) >>> 0, (R.ecx >>> 0)); // 6be6aa: mov dword ptr [eax + 8], ecx
        R.m.w32(((R.eax + 0xc) | 0) >>> 0, (R.ecx >>> 0)); // 6be6ad: mov dword ptr [eax + 0xc], ecx
        R.m.w32(((R.eax + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 6be6b0: mov dword ptr [eax + 0x10], ecx
        pc = 0x6be6dc; continue; // 6be6b3: jmp 0x6be6dc
      case 0x6be6b5:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6be6b5: mov al, byte ptr [eax]
        R.edx = (((R.esi + R.esi * 4) | 0)) | 0; // 6be6b7: lea edx, [esi + esi*4]
        R.ecx = (((R.ebp + R.edx * 2) | 0)) | 0; // 6be6ba: lea ecx, [ebp + edx*2]
        R.edx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6be6be: movsx edx, bl
        R.ecx = (R.add((R.ecx >>> 0), (R.esi >>> 0), 32)) | 0; // 6be6c1: add ecx, esi
        R.m.w8(((R.edx + R.ecx + 0x1af) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6be6c3: mov byte ptr [edx + ecx + 0x1af], al
        R.ecx = (((R.esi + R.esi * 4) | 0)) | 0; // 6be6ca: lea ecx, [esi + esi*4]
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6be6cd: movsx edx, al
        R.eax = ((R.ebp >>> 0)) | 0; // 6be6d0: mov eax, ebp
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6be6d2: add eax, edx
        R.m.w8(((R.eax + R.ecx * 4 + 0x8eda) | 0) >>> 0, 0x1); // 6be6d4: mov byte ptr [eax + ecx*4 + 0x8eda], 1
        pc = 0x6be6dc; continue;
      case 0x6be6dc:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6be6dc: inc bl
        R.sub(((R.ebx >>> 0) & 0xff), 0xb, 8); // 6be6de: cmp bl, 0xb
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6be6e1: mov byte ptr [esp + 0x18], bl
        if (R.cL) { pc = 0x6be57f; continue; } // 6be6e5: jl 0x6be57f
        pc = 0x6be6eb; continue;
      case 0x6be6eb:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x10) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6be6eb: mov al, byte ptr [esp + 0x10]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6be6ef: inc al
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 6be6f1: cmp al, 2
        R.m.w8(((R.esp + 0x10) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6be6f3: mov byte ptr [esp + 0x10], al
        if (R.cL) { pc = 0x6be565; continue; } // 6be6f7: jl 0x6be565
        pc = 0x6be6fd; continue;
      case 0x6be6fd:
        R.edi = (R.pop()) | 0; // 6be6fd: pop edi
        R.esi = (R.pop()) | 0; // 6be6fe: pop esi
        R.ebp = (R.pop()) | 0; // 6be6ff: pop ebp
        R.ebx = (R.pop()) | 0; // 6be700: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 6be701: add esp, 0xc
        return R.ret(0); // 6be704: ret 
      default: throw new Error(`f_6be520: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
