// 0x913540 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 684230=0t, 68b100=22tc, 90d130=0, 912db0=1tc, 944c9f=0, 944cf1=1, 944cff=5t, 944e46=1, 9452ca=2t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_913540(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x913540;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x913540:
        R.push(0xffffffff); // 913540: push -1
        R.push(0x96578e); // 913542: push 0x96578e
        R.eax = (0) | 0; // 913547: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 91354d: push eax
        /* fs */ // 91354e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x410, 32)) | 0; // 913555: sub esp, 0x410
        R.push((R.ebx >>> 0)); // 91355b: push ebx
        R.push((R.ebp >>> 0)); // 91355c: push ebp
        R.push((R.esi >>> 0)); // 91355d: push esi
        R.push((R.edi >>> 0)); // 91355e: push edi
        R.edi = (R.m.u32(((R.esp + 0x430) | 0) >>> 0)) | 0; // 91355f: mov edi, dword ptr [esp + 0x430]
        R.esi = ((R.ecx >>> 0)) | 0; // 913566: mov esi, ecx
        R.push((R.edi >>> 0)); // 913568: push edi
        R.call(0x912db0, { n: 1, thisEcx: true, calleeClean: true }); // 913569: call 0x912db0
        R.ebp = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 91356e: movsx ebp, ax
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 913571: mov dword ptr [esp + 0x18], eax
        R.eax = (((R.ebp * 4) | 0)) | 0; // 913575: lea eax, [ebp*4]
        R.push((R.eax >>> 0)); // 91357c: push eax
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 91357d: call 0x944e46
        R.ebx = ((R.eax >>> 0)) | 0; // 913582: mov ebx, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 913584: add esp, 4
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 913587: test ebx, ebx
        if (!R.zf) { pc = 0x9135be; continue; } // 913589: jne 0x9135be
        pc = 0x91358b; continue;
      case 0x91358b:
        R.ecx = (((R.esp + 0x220) | 0)) | 0; // 91358b: lea ecx, [esp + 0x220]
        R.edx = (((R.esp + 0x20) | 0)) | 0; // 913592: lea edx, [esp + 0x20]
        R.push((R.ecx >>> 0)); // 913596: push ecx
        R.push((R.edx >>> 0)); // 913597: push edx
        R.push((R.eax >>> 0)); // 913598: push eax
        R.push((R.eax >>> 0)); // 913599: push eax
        R.push(0xad4680); // 91359a: push 0xad4680
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 91359f: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 9135a4: add esp, 0x14
        R.eax = (((R.esp + 0x220) | 0)) | 0; // 9135a7: lea eax, [esp + 0x220]
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 9135ae: lea ecx, [esp + 0x20]
        R.push(0x49a); // 9135b2: push 0x49a
        R.push((R.eax >>> 0)); // 9135b7: push eax
        R.push((R.ecx >>> 0)); // 9135b8: push ecx
        pc = 0x9136db; continue; // 9135b9: jmp 0x9136db
      case 0x9135be:
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 9135be: test ebp, ebp
        if (R.cLE) { pc = 0x9135e0; continue; } // 9135c0: jle 0x9135e0
        pc = 0x9135c2; continue;
      case 0x9135c2:
        R.eax = (((R.edi + 0x1) | 0)) | 0; // 9135c2: lea eax, [edi + 1]
        R.ecx = ((R.ebx >>> 0)) | 0; // 9135c5: mov ecx, ebx
        R.eax = (R.shl((R.eax >>> 0), 0x4, 32)) | 0; // 9135c7: shl eax, 4
        pc = 0x9135ca; continue;
      case 0x9135ca:
        R.edx = (R.m.u32(((R.esi + 0xf7) | 0) >>> 0)) | 0; // 9135ca: mov edx, dword ptr [esi + 0xf7]
        R.eax = (R.add((R.eax >>> 0), 0x4, 32)) | 0; // 9135d0: add eax, 4
        R.ecx = (R.add((R.ecx >>> 0), 0x4, 32)) | 0; // 9135d3: add ecx, 4
        R.ebp = (R.incdec((R.ebp >>> 0), -1, 32)) | 0; // 9135d6: dec ebp
        R.edx = (R.m.u32(((R.eax + R.edx + -0x4) | 0) >>> 0)) | 0; // 9135d7: mov edx, dword ptr [eax + edx - 4]
        R.m.w32(((R.ecx + -0x4) | 0) >>> 0, (R.edx >>> 0)); // 9135db: mov dword ptr [ecx - 4], edx
        if (!R.zf) { pc = 0x9135ca; continue; } // 9135de: jne 0x9135ca
        pc = 0x9135e0; continue;
      case 0x9135e0:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 9135e0: mov eax, dword ptr [esi]
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 9135e2: lea ecx, [esp + 0x14]
        R.push(0x0); // 9135e6: push 0
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 9135e8: lea edx, [esp + 0x14]
        R.push((R.ecx >>> 0)); // 9135ec: push ecx
        R.push((R.edx >>> 0)); // 9135ed: push edx
        R.push((R.edi >>> 0)); // 9135ee: push edi
        R.ecx = ((R.esi >>> 0)) | 0; // 9135ef: mov ecx, esi
        R.callInd(R.m.u32(((R.eax + 0x3c) | 0) >>> 0)); // 9135f1: call dword ptr [eax + 0x3c]
        R.push(0xee); // 9135f4: push 0xee
        R.ebp = ((R.eax >>> 0)) | 0; // 9135f9: mov ebp, eax
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 9135fb: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 913600: add esp, 4
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 913603: mov dword ptr [esp + 0x1c], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 913607: test eax, eax
        R.m.w32(((R.esp + 0x428) | 0) >>> 0, 0x0); // 913609: mov dword ptr [esp + 0x428], 0
        if (R.zf) { pc = 0x913676; continue; } // 913614: je 0x913676
        pc = 0x913616; continue;
      case 0x913616:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi + 0xd9) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 913616: mov cx, word ptr [esi + 0xd9]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x51) | 0) >>> 0)) & 0xff) << 0)) | 0; // 91361d: mov dl, byte ptr [esi + 0x51]
        R.push(0x2); // 913620: push 2
        R.push(0x0); // 913622: push 0
        R.push(0xffffffff); // 913624: push -1
        R.push((R.ecx >>> 0)); // 913626: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 913627: mov ecx, dword ptr [esp + 0x24]
        R.push(0x0); // 91362b: push 0
        R.push(0x4); // 91362d: push 4
        R.push((R.edx >>> 0)); // 91362f: push edx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 913630: mov dx, word ptr [esi + 0x40]
        R.push((R.ecx >>> 0)); // 913634: push ecx
        R.push((R.edi >>> 0)); // 913635: push edi
        R.push((R.edx >>> 0)); // 913636: push edx
        R.ecx = (((R.esi + 0xbe) | 0)) | 0; // 913637: lea ecx, [esi + 0xbe]
        R.edx = (((R.esi + 0xc5) | 0)) | 0; // 91363d: lea edx, [esi + 0xc5]
        R.push((R.ecx >>> 0)); // 913643: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0xc4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 913644: mov cl, byte ptr [esi + 0xc4]
        R.push((R.edx >>> 0)); // 91364a: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0xc3) | 0) >>> 0)) & 0xff) << 0)) | 0; // 91364b: mov dl, byte ptr [esi + 0xc3]
        R.push((R.ecx >>> 0)); // 913651: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0xc2) | 0) >>> 0)) & 0xff) << 0)) | 0; // 913652: mov cl, byte ptr [esi + 0xc2]
        R.push((R.edx >>> 0)); // 913658: push edx
        R.edx = (R.m.u32(((R.esp + 0x48) | 0) >>> 0)) | 0; // 913659: mov edx, dword ptr [esp + 0x48]
        R.push((R.ecx >>> 0)); // 91365d: push ecx
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 91365e: mov ecx, dword ptr [esi + 4]
        R.push((R.edx >>> 0)); // 913661: push edx
        R.edx = (R.m.u32(((R.esp + 0x58) | 0) >>> 0)) | 0; // 913662: mov edx, dword ptr [esp + 0x58]
        R.push((R.ebp >>> 0)); // 913666: push ebp
        R.push((R.ecx >>> 0)); // 913667: push ecx
        R.push(0x2); // 913668: push 2
        R.push((R.ebx >>> 0)); // 91366a: push ebx
        R.push((R.edx >>> 0)); // 91366b: push edx
        R.push((R.esi >>> 0)); // 91366c: push esi
        R.ecx = ((R.eax >>> 0)) | 0; // 91366d: mov ecx, eax
        R.call(0x68b100, { n: 22, thisEcx: true, calleeClean: true }); // 91366f: call 0x68b100
        pc = 0x913678; continue; // 913674: jmp 0x913678
      case 0x913676:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 913676: xor eax, eax
        pc = 0x913678; continue;
      case 0x913678:
        R.ecx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 913678: mov ecx, dword ptr [esi + 0xc]
        R.push((R.ebx >>> 0)); // 91367b: push ebx
        R.m.w32(((R.esp + 0x42c) | 0) >>> 0, 0xffffffff); // 91367c: mov dword ptr [esp + 0x42c], 0xffffffff
        R.m.w32(((R.ecx + R.edi * 4) | 0) >>> 0, (R.eax >>> 0)); // 913687: mov dword ptr [ecx + edi*4], eax
        R.call(0x9452ca, { n: 0, thisEcx: true, calleeClean: false }); // 91368a: call 0x9452ca
        R.push((R.ebp >>> 0)); // 91368f: push ebp
        R.call(0x9452ca, { n: 2, thisEcx: true, calleeClean: false }); // 913690: call 0x9452ca
        R.edx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 913695: mov edx, dword ptr [esi + 0xc]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 913698: add esp, 8
        R.ecx = (R.m.u32(((R.edx + R.edi * 4) | 0) >>> 0)) | 0; // 91369b: mov ecx, dword ptr [edx + edi*4]
        R.eax = (((R.edx + R.edi * 4) | 0)) | 0; // 91369e: lea eax, [edx + edi*4]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 9136a1: test ecx, ecx
        if (!R.zf) { pc = 0x913712; continue; } // 9136a3: jne 0x913712
        pc = 0x9136a5; continue;
      case 0x9136a5:
        R.eax = (((R.esp + 0x120) | 0)) | 0; // 9136a5: lea eax, [esp + 0x120]
        R.ecx = (((R.esp + 0x320) | 0)) | 0; // 9136ac: lea ecx, [esp + 0x320]
        R.push((R.eax >>> 0)); // 9136b3: push eax
        R.push((R.ecx >>> 0)); // 9136b4: push ecx
        R.push(0x0); // 9136b5: push 0
        R.push(0x0); // 9136b7: push 0
        R.push(0xad4680); // 9136b9: push 0xad4680
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 9136be: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 9136c3: add esp, 0x14
        R.edx = (((R.esp + 0x120) | 0)) | 0; // 9136c6: lea edx, [esp + 0x120]
        R.eax = (((R.esp + 0x320) | 0)) | 0; // 9136cd: lea eax, [esp + 0x320]
        R.push(0x4b0); // 9136d4: push 0x4b0
        R.push((R.edx >>> 0)); // 9136d9: push edx
        R.push((R.eax >>> 0)); // 9136da: push eax
        pc = 0x9136db; continue;
      case 0x9136db:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 9136db: call 0x90d130
        R.push((R.eax >>> 0)); // 9136e0: push eax
        R.push(0x9870e8); // 9136e1: push 0x9870e8
        R.push(0xae24d0); // 9136e6: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 9136eb: call 0x944c9f
        R.push(0x0); // 9136f0: push 0
        R.push(0xae24d0); // 9136f2: push 0xae24d0
        R.push(0x9870e0); // 9136f7: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 9136fc: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 913701: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 913704: mov dword ptr [0xb67a34], 0
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 91370e: xor eax, eax
        pc = 0x913721; continue; // 913710: jmp 0x913721
      case 0x913712:
        R.m.w32(((R.esi + 0x30) | 0) >>> 0, (R.edi >>> 0)); // 913712: mov dword ptr [esi + 0x30], edi
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 913715: mov ecx, dword ptr [eax]
        R.call(0x684230, { n: 0, thisEcx: true, calleeClean: false }); // 913717: call 0x684230
        R.eax = (0x1) | 0; // 91371c: mov eax, 1
        pc = 0x913721; continue;
      case 0x913721:
        R.ecx = (R.m.u32(((R.esp + 0x420) | 0) >>> 0)) | 0; // 913721: mov ecx, dword ptr [esp + 0x420]
        R.edi = (R.pop()) | 0; // 913728: pop edi
        R.esi = (R.pop()) | 0; // 913729: pop esi
        R.ebp = (R.pop()) | 0; // 91372a: pop ebp
        R.ebx = (R.pop()) | 0; // 91372b: pop ebx
        /* fs */ // 91372c: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x41c, 32)) | 0; // 913733: add esp, 0x41c
        return R.ret(1); // 913739: ret 4
      default: throw new Error(`f_913540: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
