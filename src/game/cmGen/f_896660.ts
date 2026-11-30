// 0x896660 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 5fbd00=1c, 5fbe20=3tc, 5fd210=1c, 5fea50=2c, 600a50=5, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_896660(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x896660;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x896660:
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 896660: sub esp, 0x200
        R.push((R.esi >>> 0)); // 896666: push esi
        R.push((R.edi >>> 0)); // 896667: push edi
        R.edi = (R.m.u32(((R.esp + 0x20c) | 0) >>> 0)) | 0; // 896668: mov edi, dword ptr [esp + 0x20c]
        R.esi = ((R.ecx >>> 0)) | 0; // 89666f: mov esi, ecx
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 896671: test edi, edi
        if (!R.zf) { pc = 0x8966de; continue; } // 896673: jne 0x8966de
        pc = 0x896675; continue;
      case 0x896675:
        R.eax = (((R.esp + 0x8) | 0)) | 0; // 896675: lea eax, [esp + 8]
        R.ecx = (((R.esp + 0x108) | 0)) | 0; // 896679: lea ecx, [esp + 0x108]
        R.push((R.eax >>> 0)); // 896680: push eax
        R.push((R.ecx >>> 0)); // 896681: push ecx
        R.push((R.edi >>> 0)); // 896682: push edi
        R.push((R.edi >>> 0)); // 896683: push edi
        R.push(0xa8b908); // 896684: push 0xa8b908
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 896689: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 89668e: add esp, 0x14
        R.edx = (((R.esp + 0x8) | 0)) | 0; // 896691: lea edx, [esp + 8]
        R.eax = (((R.esp + 0x108) | 0)) | 0; // 896695: lea eax, [esp + 0x108]
        R.push(0x27f); // 89669c: push 0x27f
        R.push((R.edx >>> 0)); // 8966a1: push edx
        R.push((R.eax >>> 0)); // 8966a2: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 8966a3: call 0x90d130
        R.push((R.eax >>> 0)); // 8966a8: push eax
        R.push(0x9870e8); // 8966a9: push 0x9870e8
        R.push(0xae24d0); // 8966ae: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 8966b3: call 0x944c9f
        R.push((R.edi >>> 0)); // 8966b8: push edi
        R.push(0xae24d0); // 8966b9: push 0xae24d0
        R.push(0x9870e0); // 8966be: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 8966c3: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 8966c8: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.edi >>> 0)); // 8966cb: mov dword ptr [0xb67a34], edi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8966d1: xor eax, eax
        R.edi = (R.pop()) | 0; // 8966d3: pop edi
        R.esi = (R.pop()) | 0; // 8966d4: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 8966d5: add esp, 0x200
        return R.ret(2); // 8966db: ret 8
      case 0x8966de:
        R.push(0x0); // 8966de: push 0
        R.push(0x0); // 8966e0: push 0
        R.push(0x1); // 8966e2: push 1
        R.push(0x1); // 8966e4: push 1
        R.push((R.edi >>> 0)); // 8966e6: push edi
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 8966e7: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 8966ec: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8966ef: test eax, eax
        if (R.zf) { pc = 0x896759; continue; } // 8966f1: je 0x896759
        pc = 0x8966f3; continue;
      case 0x8966f3:
        R.ecx = (R.m.u32(((R.edi + 0xcf) | 0) >>> 0)) | 0; // 8966f3: mov ecx, dword ptr [edi + 0xcf]
        R.push((R.ecx >>> 0)); // 8966f9: push ecx
        R.ecx = (R.m.u32(((0xb63c98) | 0) >>> 0)) | 0; // 8966fa: mov ecx, dword ptr [0xb63c98]
        R.call(0x5fd210, { n: 1, thisEcx: false, calleeClean: true }); // 896700: call 0x5fd210
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 896705: test eax, eax
        if (R.zf) { pc = 0x896721; continue; } // 896707: je 0x896721
        pc = 0x896709; continue;
      case 0x896709:
        R.edx = (R.m.u32(((R.edi + 0xcf) | 0) >>> 0)) | 0; // 896709: mov edx, dword ptr [edi + 0xcf]
        R.ecx = (R.m.u32(((0xb63c98) | 0) >>> 0)) | 0; // 89670f: mov ecx, dword ptr [0xb63c98]
        R.push((R.edx >>> 0)); // 896715: push edx
        R.push(0x2); // 896716: push 2
        R.call(0x5fea50, { n: 2, thisEcx: false, calleeClean: true }); // 896718: call 0x5fea50
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 89671d: test al, al
        if (R.zf) { pc = 0x896759; continue; } // 89671f: je 0x896759
        pc = 0x896721; continue;
      case 0x896721:
        R.eax = (R.m.u32(((R.edi + 0xcf) | 0) >>> 0)) | 0; // 896721: mov eax, dword ptr [edi + 0xcf]
        R.ecx = (R.m.u32(((R.esp + 0x210) | 0) >>> 0)) | 0; // 896727: mov ecx, dword ptr [esp + 0x210]
        R.push((R.eax >>> 0)); // 89672e: push eax
        R.push((R.edi >>> 0)); // 89672f: push edi
        R.push((R.ecx >>> 0)); // 896730: push ecx
        R.ecx = (R.m.u32(((0xb63c98) | 0) >>> 0)) | 0; // 896731: mov ecx, dword ptr [0xb63c98]
        R.call(0x5fbe20, { n: 3, thisEcx: true, calleeClean: true }); // 896737: call 0x5fbe20
        R.edx = (R.m.u32(((R.edi + 0xcf) | 0) >>> 0)) | 0; // 89673c: mov edx, dword ptr [edi + 0xcf]
        R.ecx = (R.m.u32(((0xb63c98) | 0) >>> 0)) | 0; // 896742: mov ecx, dword ptr [0xb63c98]
        R.push((R.edx >>> 0)); // 896748: push edx
        R.call(0x5fbd00, { n: 1, thisEcx: false, calleeClean: true }); // 896749: call 0x5fbd00
        R.edi = (R.pop()) | 0; // 89674e: pop edi
        R.esi = (R.pop()) | 0; // 89674f: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 896750: add esp, 0x200
        return R.ret(2); // 896756: ret 8
      case 0x896759:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 896759: mov eax, dword ptr [edi]
        R.edx = (R.m.u32(((R.esi + 0x601) | 0) >>> 0)) | 0; // 89675b: mov edx, dword ptr [esi + 0x601]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 896761: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 896764: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 896767: add ecx, eax
        R.eax = (((R.m.u16(((R.ecx + R.edx) | 0) >>> 0)) << 16 >> 16)) | 0; // 896769: movsx eax, word ptr [ecx + edx]
        R.ecx = (R.m.u32(((R.esi + 0x5fd) | 0) >>> 0)) | 0; // 89676d: mov ecx, dword ptr [esi + 0x5fd]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 896773: cmp eax, ecx
        if (!R.cL) { pc = 0x89679b; continue; } // 896775: jge 0x89679b
        pc = 0x896777; continue;
      case 0x896777:
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 896777: lea ecx, [eax + eax*4]
        R.edi = (R.pop()) | 0; // 89677a: pop edi
        R.ecx = (R.shl((R.ecx >>> 0), 0x5, 32)) | 0; // 89677b: shl ecx, 5
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 89677e: sub ecx, eax
        R.ecx = (((R.eax + R.ecx * 4) | 0)) | 0; // 896780: lea ecx, [eax + ecx*4]
        R.edx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 896783: lea edx, [ecx + ecx*4]
        R.ecx = (R.m.u32(((R.esi + 0x5f9) | 0) >>> 0)) | 0; // 896786: mov ecx, dword ptr [esi + 0x5f9]
        R.esi = (R.pop()) | 0; // 89678c: pop esi
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 89678d: lea eax, [eax + edx*2]
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 896790: add eax, ecx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 896792: add esp, 0x200
        return R.ret(2); // 896798: ret 8
      case 0x89679b:
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 89679b: sub eax, ecx
        R.edi = (R.pop()) | 0; // 89679d: pop edi
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 89679e: lea ecx, [eax + eax*4]
        R.ecx = (R.shl((R.ecx >>> 0), 0x5, 32)) | 0; // 8967a1: shl ecx, 5
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8967a4: sub ecx, eax
        R.ecx = (((R.eax + R.ecx * 4) | 0)) | 0; // 8967a6: lea ecx, [eax + ecx*4]
        R.edx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 8967a9: lea edx, [ecx + ecx*4]
        R.ecx = (R.m.u32(((R.esi + 0x5f1) | 0) >>> 0)) | 0; // 8967ac: mov ecx, dword ptr [esi + 0x5f1]
        R.esi = (R.pop()) | 0; // 8967b2: pop esi
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 8967b3: lea eax, [eax + edx*2]
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 8967b6: add eax, ecx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 8967b8: add esp, 0x200
        return R.ret(2); // 8967be: ret 8
      default: throw new Error(`f_896660: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
