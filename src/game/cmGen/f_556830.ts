// 0x556830 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 556d00=2tc, 55e1d0=1c, 68d1b0=0t, 68d1f0=1tc, 7e82e0=2tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_556830(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x556830;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x556830:
        R.esp = (R.sub((R.esp >>> 0), 0x8, 32)) | 0; // 556830: sub esp, 8
        R.push((R.ebx >>> 0)); // 556833: push ebx
        R.push((R.ebp >>> 0)); // 556834: push ebp
        R.push((R.esi >>> 0)); // 556835: push esi
        R.push((R.edi >>> 0)); // 556836: push edi
        R.edi = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 556837: mov edi, dword ptr [esp + 0x1c]
        R.esi = ((R.ecx >>> 0)) | 0; // 55683b: mov esi, ecx
        R.eax = (((R.edi * 8) | 0)) | 0; // 55683d: lea eax, [edi*8]
        R.ecx = (((R.edi + R.edi * 4) | 0)) | 0; // 556844: lea ecx, [edi + edi*4]
        R.eax = (R.sub((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 556847: sub eax, edi
        R.ebx = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 556849: mov ebx, dword ptr [esi + 0x14]
        R.ebp = (((R.edi + R.eax * 4) | 0)) | 0; // 55684c: lea ebp, [edi + eax*4]
        R.eax = (((R.edi + R.ecx * 2) | 0)) | 0; // 55684f: lea eax, [edi + ecx*2]
        R.ebx = (R.add((R.ebx >>> 0), (R.ebp >>> 0), 32)) | 0; // 556852: add ebx, ebp
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 556854: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 556857: mov eax, dword ptr [0xae23bc]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 55685c: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 55685f: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 556860: mov ecx, esi
        R.call(0x55e1d0, { n: 1, thisEcx: false, calleeClean: true }); // 556862: call 0x55e1d0
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ebp >>> 0)); // 556867: mov dword ptr [esp + 0x10], ebp
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ebx >>> 0)); // 55686b: mov dword ptr [esp + 0x1c], ebx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, 0x4); // 55686f: mov dword ptr [esp + 0x14], 4
        pc = 0x556877; continue;
      case 0x556877:
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 556877: mov edx, dword ptr [esp + 0x1c]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edx) | 0) >>> 0)) & 0xff) << 0)) | 0; // 55687b: mov al, byte ptr [edx]
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 55687d: cmp al, 0xff
        if (R.zf) { pc = 0x5568c7; continue; } // 55687f: je 0x5568c7
        pc = 0x556881; continue;
      case 0x556881:
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 556881: mov ecx, dword ptr [esi]
        R.push(0x0); // 556883: push 0
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 556885: movsx eax, al
        R.push((R.edi >>> 0)); // 556888: push edi
        R.ecx = (R.m.u32(((R.ecx + R.eax * 4) | 0) >>> 0)) | 0; // 556889: mov ecx, dword ptr [ecx + eax*4]
        R.call(0x7e82e0, { n: 2, thisEcx: true, calleeClean: true }); // 55688c: call 0x7e82e0
        R.ebp = ((R.eax >>> 0)) | 0; // 556891: mov ebp, eax
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 556893: test ebp, ebp
        if (R.zf) { pc = 0x5568c7; continue; } // 556895: je 0x5568c7
        pc = 0x556897; continue;
      case 0x556897:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ebp + 0x6) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 556897: mov ax, word ptr [ebp + 6]
        R.sub(((R.eax >>> 0) & 0xffff), 0xffff, 16); // 55689b: cmp ax, 0xffff
        if (R.cLE) { pc = 0x5568aa; continue; } // 55689f: jle 0x5568aa
        pc = 0x5568a1; continue;
      case 0x5568a1:
        R.push((R.eax >>> 0)); // 5568a1: push eax
        R.push((R.edi >>> 0)); // 5568a2: push edi
        R.ecx = ((R.esi >>> 0)) | 0; // 5568a3: mov ecx, esi
        R.call(0x556d00, { n: 2, thisEcx: true, calleeClean: true }); // 5568a5: call 0x556d00
        pc = 0x5568aa; continue;
      case 0x5568aa:
        R.edx = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 5568aa: mov edx, dword ptr [esi + 0x14]
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5568ad: mov eax, dword ptr [esp + 0x10]
        R.m.w8(((R.eax + R.edx) | 0) >>> 0, 0xff); // 5568b1: mov byte ptr [eax + edx], 0xff
        R.ecx = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 5568b5: mov ecx, dword ptr [esi + 0x14]
        R.m.w32(((R.eax + R.ecx + 0x1) | 0) >>> 0, 0xffffffff); // 5568b8: mov dword ptr [eax + ecx + 1], 0xffffffff
        R.m.w32(((R.ebp) | 0) >>> 0, 0xffffffff); // 5568c0: mov dword ptr [ebp], 0xffffffff
        pc = 0x5568c7; continue;
      case 0x5568c7:
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 5568c7: mov edx, dword ptr [esp + 0x1c]
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5568cb: mov ecx, dword ptr [esp + 0x10]
        R.eax = (0x5) | 0; // 5568cf: mov eax, 5
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 5568d4: add edx, eax
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 5568d6: add ecx, eax
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 5568d8: mov eax, dword ptr [esp + 0x14]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edx >>> 0)); // 5568dc: mov dword ptr [esp + 0x1c], edx
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 5568e0: dec eax
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 5568e1: mov dword ptr [esp + 0x10], ecx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 5568e5: mov dword ptr [esp + 0x14], eax
        if (!R.zf) { pc = 0x556877; continue; } // 5568e9: jne 0x556877
        pc = 0x5568eb; continue;
      case 0x5568eb:
        R.edx = (R.m.u32(((R.esi + 0x1e) | 0) >>> 0)) | 0; // 5568eb: mov edx, dword ptr [esi + 0x1e]
        R.esi = (R.add((R.esi >>> 0), 0x1c, 32)) | 0; // 5568ee: add esi, 0x1c
        R.ecx = ((R.esi >>> 0)) | 0; // 5568f1: mov ecx, esi
        R.m.w32(((R.esi + 0xa) | 0) >>> 0, (R.edx >>> 0)); // 5568f3: mov dword ptr [esi + 0xa], edx
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 5568f6: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5568fb: test eax, eax
        if (R.zf) { pc = 0x556920; continue; } // 5568fd: je 0x556920
        pc = 0x5568ff; continue;
      case 0x5568ff:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x1c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5568ff: mov cl, byte ptr [ebx + 0x1c]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 556902: test cl, cl
        if (R.cLE) { pc = 0x556920; continue; } // 556904: jle 0x556920
        pc = 0x556906; continue;
      case 0x556906:
        R.sub(R.m.u32(((R.eax) | 0) >>> 0), (R.edi >>> 0), 32); // 556906: cmp dword ptr [eax], edi
        if (!R.zf) { pc = 0x556915; continue; } // 556908: jne 0x556915
        pc = 0x55690a; continue;
      case 0x55690a:
        R.push((R.eax >>> 0)); // 55690a: push eax
        R.ecx = ((R.esi >>> 0)) | 0; // 55690b: mov ecx, esi
        R.call(0x68d1f0, { n: 1, thisEcx: true, calleeClean: true }); // 55690d: call 0x68d1f0
        R.m.w8(((R.ebx + 0x1c) | 0) >>> 0, R.incdec(R.m.u8(((R.ebx + 0x1c) | 0) >>> 0), -1, 8)); // 556912: dec byte ptr [ebx + 0x1c]
        pc = 0x556915; continue;
      case 0x556915:
        R.ecx = ((R.esi >>> 0)) | 0; // 556915: mov ecx, esi
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 556917: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 55691c: test eax, eax
        if (!R.zf) { pc = 0x5568ff; continue; } // 55691e: jne 0x5568ff
        pc = 0x556920; continue;
      case 0x556920:
        R.ecx = (0x7) | 0; // 556920: mov ecx, 7
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 556925: or eax, 0xffffffff
        R.edi = ((R.ebx >>> 0)) | 0; // 556928: mov edi, ebx
        R.str('rep stosd'); // 55692a: rep stosd dword ptr es:[edi], eax
        R.str('stosb'); // 55692c: stosb byte ptr es:[edi], al
        R.edi = (R.pop()) | 0; // 55692d: pop edi
        R.esi = (R.pop()) | 0; // 55692e: pop esi
        R.m.w8(((R.ebx + 0x1c) | 0) >>> 0, 0x0); // 55692f: mov byte ptr [ebx + 0x1c], 0
        R.ebp = (R.pop()) | 0; // 556933: pop ebp
        R.ebx = (R.pop()) | 0; // 556934: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 556935: add esp, 8
        return R.ret(1); // 556938: ret 4
      default: throw new Error(`f_556830: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
