// 0x6854a0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4b0700=1, 6827d0=1tc, 685f60=6tc, 687710=0t, 687970=1tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6854a0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6854a0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6854a0:
        R.eax = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 6854a0: mov eax, dword ptr [esp + 8]
        R.push((R.ebx >>> 0)); // 6854a4: push ebx
        R.push((R.ebp >>> 0)); // 6854a5: push ebp
        R.push((R.esi >>> 0)); // 6854a6: push esi
        R.push((R.edi >>> 0)); // 6854a7: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 6854a8: mov edi, ecx
        R.sub(R.m.u8(((R.eax + 0x42) | 0) >>> 0), 0xff, 8); // 6854aa: cmp byte ptr [eax + 0x42], 0xff
        if (!R.zf) { pc = 0x685506; continue; } // 6854ae: jne 0x685506
        pc = 0x6854b0; continue;
      case 0x6854b0:
        R.ecx = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 6854b0: mov ecx, dword ptr [edi + 4]
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 6854b3: mov edx, dword ptr [ecx]
        R.push((R.edx >>> 0)); // 6854b5: push edx
        R.call(0x4b0700, { n: 1, thisEcx: false, calleeClean: false }); // 6854b6: call 0x4b0700
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6854bb: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6854be: test eax, eax
        if (R.zf) { pc = 0x685506; continue; } // 6854c0: je 0x685506
        pc = 0x6854c2; continue;
      case 0x6854c2:
        R.logic(R.m.u8(((R.edi + 0xd9) | 0) >>> 0) & 0x1, 8); // 6854c2: test byte ptr [edi + 0xd9], 1
        if (R.zf) { pc = 0x685506; continue; } // 6854c9: je 0x685506
        pc = 0x6854cb; continue;
      case 0x6854cb:
        R.sub(R.m.u16(((R.edi + 0xa9) | 0) >>> 0), 0x18, 16); // 6854cb: cmp word ptr [edi + 0xa9], 0x18
        if (R.cL) { pc = 0x685506; continue; } // 6854d3: jl 0x685506
        pc = 0x6854d5; continue;
      case 0x6854d5:
        R.esi = ((R.esi & 0xffff0000) | (((R.m.u16(((R.edi + 0x3e) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6854d5: mov si, word ptr [edi + 0x3e]
        R.edx = (R.m.u32(((R.edi + 0xb1) | 0) >>> 0)) | 0; // 6854d9: mov edx, dword ptr [edi + 0xb1]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 6854df: xor ecx, ecx
        R.logic(((R.esi >>> 0) & 0xffff) & ((R.esi >>> 0) & 0xffff), 16); // 6854e1: test si, si
        if (R.cLE) { pc = 0x685506; continue; } // 6854e4: jle 0x685506
        pc = 0x6854e6; continue;
      case 0x6854e6:
        R.ebx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 6854e6: mov ebx, dword ptr [esp + 0x14]
        pc = 0x6854ea; continue;
      case 0x6854ea:
        R.eax = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6854ea: movsx eax, cx
        R.ebp = (((R.eax * 8) | 0)) | 0; // 6854ed: lea ebp, [eax*8]
        R.ebp = (R.sub((R.ebp >>> 0), (R.eax >>> 0), 32)) | 0; // 6854f4: sub ebp, eax
        R.ebp = (((R.eax + R.ebp * 4) | 0)) | 0; // 6854f6: lea ebp, [eax + ebp*4]
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6854f9: add eax, edx
        R.sub(R.m.u32(((R.eax + R.ebp * 2) | 0) >>> 0), (R.ebx >>> 0), 32); // 6854fb: cmp dword ptr [eax + ebp*2], ebx
        if (R.zf) { pc = 0x68550f; continue; } // 6854fe: je 0x68550f
        pc = 0x685500; continue;
      case 0x685500:
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 685500: inc ecx
        R.sub(((R.ecx >>> 0) & 0xffff), ((R.esi >>> 0) & 0xffff), 16); // 685501: cmp cx, si
        if (R.cL) { pc = 0x6854ea; continue; } // 685504: jl 0x6854ea
        pc = 0x685506; continue;
      case 0x685506:
        R.edi = (R.pop()) | 0; // 685506: pop edi
        R.esi = (R.pop()) | 0; // 685507: pop esi
        R.ebp = (R.pop()) | 0; // 685508: pop ebp
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 685509: xor eax, eax
        R.ebx = (R.pop()) | 0; // 68550b: pop ebx
        return R.ret(2); // 68550c: ret 8
      case 0x68550f:
        R.eax = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 68550f: movsx eax, cx
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 685512: add edx, eax
        R.ecx = (((R.eax * 8) | 0)) | 0; // 685514: lea ecx, [eax*8]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 68551b: sub ecx, eax
        R.ecx = (((R.eax + R.ecx * 4) | 0)) | 0; // 68551d: lea ecx, [eax + ecx*4]
        R.eax = (((R.edx + R.ecx * 2) | 0)) | 0; // 685520: lea eax, [edx + ecx*2]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 685523: test eax, eax
        if (R.zf) { pc = 0x685506; continue; } // 685525: je 0x685506
        pc = 0x685527; continue;
      case 0x685527:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + 0x37) | 0) >>> 0)) & 0xff) << 0)) | 0; // 685527: mov al, byte ptr [eax + 0x37]
        R.sub(((R.eax >>> 0) & 0xff), 0x5, 8); // 68552a: cmp al, 5
        if (R.zf) { pc = 0x685506; continue; } // 68552c: je 0x685506
        pc = 0x68552e; continue;
      case 0x68552e:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 68552e: cmp al, 2
        if (R.zf) { pc = 0x685506; continue; } // 685530: je 0x685506
        pc = 0x685532; continue;
      case 0x685532:
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 685532: cmp al, 3
        if (R.zf) { pc = 0x685506; continue; } // 685534: je 0x685506
        pc = 0x685536; continue;
      case 0x685536:
        R.sub(((R.eax >>> 0) & 0xff), 0xfe, 8); // 685536: cmp al, 0xfe
        if (R.zf) { pc = 0x685506; continue; } // 685538: je 0x685506
        pc = 0x68553a; continue;
      case 0x68553a:
        R.sub(((R.eax >>> 0) & 0xff), 0xfc, 8); // 68553a: cmp al, 0xfc
        if (R.zf) { pc = 0x685506; continue; } // 68553c: je 0x685506
        pc = 0x68553e; continue;
      case 0x68553e:
        R.sub(((R.eax >>> 0) & 0xff), 0xfb, 8); // 68553e: cmp al, 0xfb
        if (R.zf) { pc = 0x685506; continue; } // 685540: je 0x685506
        pc = 0x685542; continue;
      case 0x685542:
        R.ecx = ((R.edi >>> 0)) | 0; // 685542: mov ecx, edi
        R.call(0x687710, { n: 0, thisEcx: true, calleeClean: false }); // 685544: call 0x687710
        R.esi = ((R.eax >>> 0)) | 0; // 685549: mov esi, eax
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 68554b: test esi, esi
        if (R.zf) { pc = 0x685506; continue; } // 68554d: je 0x685506
        pc = 0x68554f; continue;
      case 0x68554f:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x3e) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 68554f: mov dx, word ptr [edi + 0x3e]
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 685553: mov eax, dword ptr [esp + 0x18]
        R.push(0x0); // 685557: push 0
        R.push(0x0); // 685559: push 0
        R.push(0x0); // 68555b: push 0
        R.push((R.edx >>> 0)); // 68555d: push edx
        R.push((R.esi >>> 0)); // 68555e: push esi
        R.push((R.eax >>> 0)); // 68555f: push eax
        R.ecx = ((R.edi >>> 0)) | 0; // 685560: mov ecx, edi
        R.call(0x685f60, { n: 6, thisEcx: true, calleeClean: true }); // 685562: call 0x685f60
        R.push((R.esi >>> 0)); // 685567: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 685568: mov ecx, edi
        R.call(0x6827d0, { n: 1, thisEcx: true, calleeClean: true }); // 68556a: call 0x6827d0
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x3e) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 68556f: mov dx, word ptr [edi + 0x3e]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 685573: xor ecx, ecx
        R.logic(((R.edx >>> 0) & 0xffff) & ((R.edx >>> 0) & 0xffff), 16); // 685575: test dx, dx
        if (R.cLE) { pc = 0x685596; continue; } // 685578: jle 0x685596
        pc = 0x68557a; continue;
      case 0x68557a:
        R.eax = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 68557a: movsx eax, cx
        R.ebp = (((R.eax * 8) | 0)) | 0; // 68557d: lea ebp, [eax*8]
        R.ebp = (R.sub((R.ebp >>> 0), (R.eax >>> 0), 32)) | 0; // 685584: sub ebp, eax
        R.ebp = (((R.eax + R.ebp * 4) | 0)) | 0; // 685586: lea ebp, [eax + ebp*4]
        R.eax = (R.add((R.eax >>> 0), (R.esi >>> 0), 32)) | 0; // 685589: add eax, esi
        R.sub(R.m.u32(((R.eax + R.ebp * 2) | 0) >>> 0), (R.ebx >>> 0), 32); // 68558b: cmp dword ptr [eax + ebp*2], ebx
        if (R.zf) { pc = 0x6855b0; continue; } // 68558e: je 0x6855b0
        pc = 0x685590; continue;
      case 0x685590:
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 685590: inc ecx
        R.sub(((R.ecx >>> 0) & 0xffff), ((R.edx >>> 0) & 0xffff), 16); // 685591: cmp cx, dx
        if (R.cL) { pc = 0x68557a; continue; } // 685594: jl 0x68557a
        pc = 0x685596; continue;
      case 0x685596:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 685596: xor eax, eax
        pc = 0x685598; continue;
      case 0x685598:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 685598: mov cl, byte ptr [eax + 4]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 68559b: test cl, cl
        if (R.zf) { pc = 0x6855c6; continue; } // 68559d: je 0x6855c6
        pc = 0x68559f; continue;
      case 0x68559f:
        R.push((R.esi >>> 0)); // 68559f: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 6855a0: mov ecx, edi
        R.call(0x687970, { n: 1, thisEcx: true, calleeClean: true }); // 6855a2: call 0x687970
        R.edi = (R.pop()) | 0; // 6855a7: pop edi
        R.esi = (R.pop()) | 0; // 6855a8: pop esi
        R.ebp = (R.pop()) | 0; // 6855a9: pop ebp
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6855aa: xor eax, eax
        R.ebx = (R.pop()) | 0; // 6855ac: pop ebx
        return R.ret(2); // 6855ad: ret 8
      case 0x6855b0:
        R.eax = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6855b0: movsx eax, cx
        R.ecx = (((R.eax * 8) | 0)) | 0; // 6855b3: lea ecx, [eax*8]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6855ba: sub ecx, eax
        R.ecx = (((R.eax + R.ecx * 4) | 0)) | 0; // 6855bc: lea ecx, [eax + ecx*4]
        R.eax = (R.add((R.eax >>> 0), (R.esi >>> 0), 32)) | 0; // 6855bf: add eax, esi
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 6855c1: lea eax, [eax + ecx*2]
        pc = 0x685598; continue; // 6855c4: jmp 0x685598
      case 0x6855c6:
        R.eax = (0x1) | 0; // 6855c6: mov eax, 1
        R.sub(((R.edx >>> 0) & 0xffff), ((R.eax >>> 0) & 0xffff), 16); // 6855cb: cmp dx, ax
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 6855ce: mov dword ptr [esp + 0x18], eax
        if (R.cLE) { pc = 0x68562b; continue; } // 6855d2: jle 0x68562b
        pc = 0x6855d4; continue;
      case 0x6855d4:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0xa7) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6855d4: mov dx, word ptr [edi + 0xa7]
        R.ebx = ((R.ebx & 0xffff0000) | (((((R.m.u8(((R.edi + 0xc2) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 6855db: movsx bx, byte ptr [edi + 0xc2]
        pc = 0x6855e3; continue;
      case 0x6855e3:
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6855e3: movsx eax, ax
        R.ebp = ((R.edx >>> 0)) | 0; // 6855e6: mov ebp, edx
        R.ecx = (((R.eax * 8) | 0)) | 0; // 6855e8: lea ecx, [eax*8]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6855ef: sub ecx, eax
        R.ecx = (((R.eax + R.ecx * 4) | 0)) | 0; // 6855f1: lea ecx, [eax + ecx*4]
        R.eax = (R.add((R.eax >>> 0), (R.esi >>> 0), 32)) | 0; // 6855f4: add eax, esi
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 6855f6: lea eax, [eax + ecx*2]
        R.ecx = ((R.ecx & 0xffff0000) | (((((R.m.u8(((R.eax + 0x11) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 6855f9: movsx cx, byte ptr [eax + 0x11]
        R.ebp = (R.sub((R.ebp >>> 0), (R.ecx >>> 0), 32)) | 0; // 6855fe: sub ebp, ecx
        { const p = BigInt((((R.ebx >>> 0)) | 0)) * BigInt((((R.ebp >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.ebp = (Number(BigInt.asIntN(32, p))) | 0; } // 685600: imul ebp, ebx
        R.ebp = ((R.ebp & 0xffff0000) | (((R.add(((R.ebp >>> 0) & 0xffff), R.m.u16(((R.eax + 0x19) | 0) >>> 0), 16)) & 0xffff) << 0)) | 0; // 685603: add bp, word ptr [eax + 0x19]
        R.sub(((R.ebp >>> 0) & 0xffff), R.m.u16(((R.esi + 0x19) | 0) >>> 0), 16); // 685607: cmp bp, word ptr [esi + 0x19]
        if (R.cL) { pc = 0x68561c; continue; } // 68560b: jl 0x68561c
        pc = 0x68560d; continue;
      case 0x68560d:
        R.eax = ((R.eax & 0xffff0000) | (((((R.m.u8(((R.esi + 0x11) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 68560d: movsx ax, byte ptr [esi + 0x11]
        R.sub(((R.eax >>> 0) & 0xffff), ((R.edx >>> 0) & 0xffff), 16); // 685612: cmp ax, dx
        if (!R.zf) { pc = 0x68559f; continue; } // 685615: jne 0x68559f
        pc = 0x685617; continue;
      case 0x685617:
        R.sub(((R.ecx >>> 0) & 0xffff), ((R.edx >>> 0) & 0xffff), 16); // 685617: cmp cx, dx
        if (!R.zf) { pc = 0x68559f; continue; } // 68561a: jne 0x68559f
        pc = 0x68561c; continue;
      case 0x68561c:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 68561c: mov eax, dword ptr [esp + 0x18]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 685620: inc eax
        R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((R.edi + 0x3e) | 0) >>> 0), 16); // 685621: cmp ax, word ptr [edi + 0x3e]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 685625: mov dword ptr [esp + 0x18], eax
        if (R.cL) { pc = 0x6855e3; continue; } // 685629: jl 0x6855e3
        pc = 0x68562b; continue;
      case 0x68562b:
        R.push((R.esi >>> 0)); // 68562b: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 68562c: mov ecx, edi
        R.call(0x687970, { n: 1, thisEcx: true, calleeClean: true }); // 68562e: call 0x687970
        R.edi = (R.pop()) | 0; // 685633: pop edi
        R.esi = (R.pop()) | 0; // 685634: pop esi
        R.ebp = (R.pop()) | 0; // 685635: pop ebp
        R.eax = (0x1) | 0; // 685636: mov eax, 1
        R.ebx = (R.pop()) | 0; // 68563b: pop ebx
        return R.ret(2); // 68563c: ret 8
      default: throw new Error(`f_6854a0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
