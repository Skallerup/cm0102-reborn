// 0x775220 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 53b3d0=1, 5e8290=9, 6a3770=2tc, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_775220(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x775220;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x775220:
        R.edx = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 775220: mov edx, dword ptr [esp + 4]
        R.esp = (R.sub((R.esp >>> 0), 0x204, 32)) | 0; // 775224: sub esp, 0x204
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 77522a: test edx, edx
        R.push((R.ebx >>> 0)); // 77522c: push ebx
        R.push((R.ebp >>> 0)); // 77522d: push ebp
        R.push((R.esi >>> 0)); // 77522e: push esi
        R.push((R.edi >>> 0)); // 77522f: push edi
        if (R.zf) { pc = 0x7753ac; continue; } // 775230: je 0x7753ac
        pc = 0x775236; continue;
      case 0x775236:
        R.edi = (R.m.u32(((R.esp + 0x21c) | 0) >>> 0)) | 0; // 775236: mov edi, dword ptr [esp + 0x21c]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 77523d: test edi, edi
        if (R.zf) { pc = 0x7753ac; continue; } // 77523f: je 0x7753ac
        pc = 0x775245; continue;
      case 0x775245:
        R.esi = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 775245: mov esi, dword ptr [edx]
        R.ebx = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 775247: mov ebx, dword ptr [ecx + 4]
        R.eax = (((R.esi + R.esi * 4) | 0)) | 0; // 77524a: lea eax, [esi + esi*4]
        R.eax = (((R.esi + R.eax * 2) | 0)) | 0; // 77524d: lea eax, [esi + eax*2]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 775250: lea eax, [eax + eax*4]
        R.ebp = (((R.ebx + R.eax * 2 + 0x4) | 0)) | 0; // 775253: lea ebp, [ebx + eax*2 + 4]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ebp >>> 0)); // 775257: mov dword ptr [esp + 0x10], ebp
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 77525b: mov eax, dword ptr [ebp]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 77525e: cmp eax, -1
        if (!R.zf) { pc = 0x77526d; continue; } // 775261: jne 0x77526d
        pc = 0x775263; continue;
      case 0x775263:
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 775263: mov ecx, dword ptr [edi]
        R.m.w32(((R.ebp) | 0) >>> 0, (R.ecx >>> 0)); // 775265: mov dword ptr [ebp], ecx
        pc = 0x775364; continue; // 775268: jmp 0x775364
      case 0x77526d:
        R.edi = (R.m.u32(((0xae23d0) | 0) >>> 0)) | 0; // 77526d: mov edi, dword ptr [0xae23d0]
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 775273: lea edx, [eax + eax*2]
        R.ebx = (R.m.u32(((0x9cf7a0) | 0) >>> 0)) | 0; // 775276: mov ebx, dword ptr [0x9cf7a0]
        R.edi = (R.add((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 77527c: add edi, eax
        R.edx = (((R.eax + R.edx * 4) | 0)) | 0; // 77527e: lea edx, [eax + edx*4]
        R.edx = (((R.eax + R.edx * 4) | 0)) | 0; // 775281: lea edx, [eax + edx*4]
        R.edx = (((R.edi + R.edx * 2) | 0)) | 0; // 775284: lea edx, [edi + edx*2]
        R.edi = (R.m.u32(((0x9cf79c) | 0) >>> 0)) | 0; // 775287: mov edi, dword ptr [0x9cf79c]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 77528d: test edx, edx
        if (R.zf) { pc = 0x7752f3; continue; } // 77528f: je 0x7752f3
        pc = 0x775291; continue;
      case 0x775291:
        R.edx = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 775291: mov edx, dword ptr [edx]
        R.sub((R.edx >>> 0), (R.edi >>> 0), 32); // 775293: cmp edx, edi
        if (R.zf) { pc = 0x7752d3; continue; } // 775295: je 0x7752d3
        pc = 0x775297; continue;
      case 0x775297:
        R.sub((R.edx >>> 0), (R.ebx >>> 0), 32); // 775297: cmp edx, ebx
        if (R.zf) { pc = 0x7752d3; continue; } // 775299: je 0x7752d3
        pc = 0x77529b; continue;
      case 0x77529b:
        R.sub((R.edx >>> 0), R.m.u32(((0x9cf7a4) | 0) >>> 0), 32); // 77529b: cmp edx, dword ptr [0x9cf7a4]
        if (R.zf) { pc = 0x7752d3; continue; } // 7752a1: je 0x7752d3
        pc = 0x7752a3; continue;
      case 0x7752a3:
        R.sub((R.edx >>> 0), R.m.u32(((0x9cf7a8) | 0) >>> 0), 32); // 7752a3: cmp edx, dword ptr [0x9cf7a8]
        if (R.zf) { pc = 0x7752d3; continue; } // 7752a9: je 0x7752d3
        pc = 0x7752ab; continue;
      case 0x7752ab:
        R.sub((R.edx >>> 0), R.m.u32(((0x9cf7ac) | 0) >>> 0), 32); // 7752ab: cmp edx, dword ptr [0x9cf7ac]
        if (R.zf) { pc = 0x7752d3; continue; } // 7752b1: je 0x7752d3
        pc = 0x7752b3; continue;
      case 0x7752b3:
        R.sub((R.edx >>> 0), R.m.u32(((0x9cf790) | 0) >>> 0), 32); // 7752b3: cmp edx, dword ptr [0x9cf790]
        if (R.zf) { pc = 0x7752d3; continue; } // 7752b9: je 0x7752d3
        pc = 0x7752bb; continue;
      case 0x7752bb:
        R.sub((R.edx >>> 0), R.m.u32(((0x9cf8a0) | 0) >>> 0), 32); // 7752bb: cmp edx, dword ptr [0x9cf8a0]
        if (R.zf) { pc = 0x7752d3; continue; } // 7752c1: je 0x7752d3
        pc = 0x7752c3; continue;
      case 0x7752c3:
        R.sub((R.edx >>> 0), R.m.u32(((0x9cf78c) | 0) >>> 0), 32); // 7752c3: cmp edx, dword ptr [0x9cf78c]
        if (R.zf) { pc = 0x7752d3; continue; } // 7752c9: je 0x7752d3
        pc = 0x7752cb; continue;
      case 0x7752cb:
        R.sub((R.edx >>> 0), R.m.u32(((0x9cf964) | 0) >>> 0), 32); // 7752cb: cmp edx, dword ptr [0x9cf964]
        if (!R.zf) { pc = 0x7752ef; continue; } // 7752d1: jne 0x7752ef
        pc = 0x7752d3; continue;
      case 0x7752d3:
        R.eax = (R.m.u32(((R.ecx + 0x8) | 0) >>> 0)) | 0; // 7752d3: mov eax, dword ptr [ecx + 8]
        R.ecx = (R.m.u32(((R.esp + 0x21c) | 0) >>> 0)) | 0; // 7752d6: mov ecx, dword ptr [esp + 0x21c]
        R.edi = (R.pop()) | 0; // 7752dd: pop edi
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 7752de: mov edx, dword ptr [ecx]
        R.m.w32(((R.eax + R.esi * 4) | 0) >>> 0, (R.edx >>> 0)); // 7752e0: mov dword ptr [eax + esi*4], edx
        R.esi = (R.pop()) | 0; // 7752e3: pop esi
        R.ebp = (R.pop()) | 0; // 7752e4: pop ebp
        R.ebx = (R.pop()) | 0; // 7752e5: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 7752e6: add esp, 0x204
        return R.ret(2); // 7752ec: ret 8
      case 0x7752ef:
        R.ebp = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 7752ef: mov ebp, dword ptr [esp + 0x10]
        pc = 0x7752f3; continue;
      case 0x7752f3:
        R.edx = (R.m.u32(((R.esp + 0x21c) | 0) >>> 0)) | 0; // 7752f3: mov edx, dword ptr [esp + 0x21c]
        R.edx = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 7752fa: mov edx, dword ptr [edx]
        R.sub((R.edx >>> 0), (R.edi >>> 0), 32); // 7752fc: cmp edx, edi
        if (R.zf) { pc = 0x77533c; continue; } // 7752fe: je 0x77533c
        pc = 0x775300; continue;
      case 0x775300:
        R.sub((R.edx >>> 0), (R.ebx >>> 0), 32); // 775300: cmp edx, ebx
        if (R.zf) { pc = 0x77533c; continue; } // 775302: je 0x77533c
        pc = 0x775304; continue;
      case 0x775304:
        R.sub((R.edx >>> 0), R.m.u32(((0x9cf7a4) | 0) >>> 0), 32); // 775304: cmp edx, dword ptr [0x9cf7a4]
        if (R.zf) { pc = 0x77533c; continue; } // 77530a: je 0x77533c
        pc = 0x77530c; continue;
      case 0x77530c:
        R.sub((R.edx >>> 0), R.m.u32(((0x9cf7a8) | 0) >>> 0), 32); // 77530c: cmp edx, dword ptr [0x9cf7a8]
        if (R.zf) { pc = 0x77533c; continue; } // 775312: je 0x77533c
        pc = 0x775314; continue;
      case 0x775314:
        R.sub((R.edx >>> 0), R.m.u32(((0x9cf7ac) | 0) >>> 0), 32); // 775314: cmp edx, dword ptr [0x9cf7ac]
        if (R.zf) { pc = 0x77533c; continue; } // 77531a: je 0x77533c
        pc = 0x77531c; continue;
      case 0x77531c:
        R.sub((R.edx >>> 0), R.m.u32(((0x9cf790) | 0) >>> 0), 32); // 77531c: cmp edx, dword ptr [0x9cf790]
        if (R.zf) { pc = 0x77533c; continue; } // 775322: je 0x77533c
        pc = 0x775324; continue;
      case 0x775324:
        R.sub((R.edx >>> 0), R.m.u32(((0x9cf8a0) | 0) >>> 0), 32); // 775324: cmp edx, dword ptr [0x9cf8a0]
        if (R.zf) { pc = 0x77533c; continue; } // 77532a: je 0x77533c
        pc = 0x77532c; continue;
      case 0x77532c:
        R.sub((R.edx >>> 0), R.m.u32(((0x9cf78c) | 0) >>> 0), 32); // 77532c: cmp edx, dword ptr [0x9cf78c]
        if (R.zf) { pc = 0x77533c; continue; } // 775332: je 0x77533c
        pc = 0x775334; continue;
      case 0x775334:
        R.sub((R.edx >>> 0), R.m.u32(((0x9cf964) | 0) >>> 0), 32); // 775334: cmp edx, dword ptr [0x9cf964]
        if (!R.zf) { pc = 0x775395; continue; } // 77533a: jne 0x775395
        pc = 0x77533c; continue;
      case 0x77533c:
        R.edx = (R.m.u32(((R.ecx + 0x8) | 0) >>> 0)) | 0; // 77533c: mov edx, dword ptr [ecx + 8]
        R.m.w32(((R.edx + R.esi * 4) | 0) >>> 0, (R.eax >>> 0)); // 77533f: mov dword ptr [edx + esi*4], eax
        R.edx = (R.m.u32(((R.esp + 0x218) | 0) >>> 0)) | 0; // 775342: mov edx, dword ptr [esp + 0x218]
        R.ecx = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 775349: mov ecx, dword ptr [ecx + 4]
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 77534c: mov eax, dword ptr [edx]
        R.esi = (((R.eax + R.eax * 4) | 0)) | 0; // 77534e: lea esi, [eax + eax*4]
        R.eax = (((R.eax + R.esi * 2) | 0)) | 0; // 775351: lea eax, [eax + esi*2]
        R.esi = (R.m.u32(((R.esp + 0x21c) | 0) >>> 0)) | 0; // 775354: mov esi, dword ptr [esp + 0x21c]
        R.esi = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 77535b: mov esi, dword ptr [esi]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 77535d: lea eax, [eax + eax*4]
        R.m.w32(((R.ecx + R.eax * 2 + 0x4) | 0) >>> 0, (R.esi >>> 0)); // 775360: mov dword ptr [ecx + eax*2 + 4], esi
        pc = 0x775364; continue;
      case 0x775364:
        R.eax = (R.m.u32(((0xb67a44) | 0) >>> 0)) | 0; // 775364: mov eax, dword ptr [0xb67a44]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 775369: test eax, eax
        if (R.zf) { pc = 0x77540f; continue; } // 77536b: je 0x77540f
        pc = 0x775371; continue;
      case 0x775371:
        R.push(0x1); // 775371: push 1
        pc = 0x775373; continue;
      case 0x775373:
        R.push((R.edx >>> 0)); // 775373: push edx
        R.call(0x53b3d0, { n: 1, thisEcx: false, calleeClean: false }); // 775374: call 0x53b3d0
        R.ecx = (R.m.u32(((0xb67a44) | 0) >>> 0)) | 0; // 775379: mov ecx, dword ptr [0xb67a44]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 77537f: add esp, 4
        R.push((R.eax >>> 0)); // 775382: push eax
        R.call(0x6a3770, { n: 2, thisEcx: true, calleeClean: true }); // 775383: call 0x6a3770
        R.edi = (R.pop()) | 0; // 775388: pop edi
        R.esi = (R.pop()) | 0; // 775389: pop esi
        R.ebp = (R.pop()) | 0; // 77538a: pop ebp
        R.ebx = (R.pop()) | 0; // 77538b: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 77538c: add esp, 0x204
        return R.ret(2); // 775392: ret 8
      case 0x775395:
        R.m.w32(((R.ebp) | 0) >>> 0, (R.edx >>> 0)); // 775395: mov dword ptr [ebp], edx
        R.eax = (R.m.u32(((0xb67a44) | 0) >>> 0)) | 0; // 775398: mov eax, dword ptr [0xb67a44]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 77539d: test eax, eax
        if (R.zf) { pc = 0x77540f; continue; } // 77539f: je 0x77540f
        pc = 0x7753a1; continue;
      case 0x7753a1:
        R.edx = (R.m.u32(((R.esp + 0x218) | 0) >>> 0)) | 0; // 7753a1: mov edx, dword ptr [esp + 0x218]
        R.push(0x1); // 7753a8: push 1
        pc = 0x775373; continue; // 7753aa: jmp 0x775373
      case 0x7753ac:
        R.eax = (((R.esp + 0x14) | 0)) | 0; // 7753ac: lea eax, [esp + 0x14]
        R.ecx = (((R.esp + 0x114) | 0)) | 0; // 7753b0: lea ecx, [esp + 0x114]
        R.push((R.eax >>> 0)); // 7753b7: push eax
        R.push((R.ecx >>> 0)); // 7753b8: push ecx
        R.push(0x0); // 7753b9: push 0
        R.push(0x0); // 7753bb: push 0
        R.push(0xa5b2a4); // 7753bd: push 0xa5b2a4
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 7753c2: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7753c7: add esp, 0x14
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 7753ca: lea edx, [esp + 0x14]
        R.eax = (((R.esp + 0x114) | 0)) | 0; // 7753ce: lea eax, [esp + 0x114]
        R.push(0x1bb2); // 7753d5: push 0x1bb2
        R.push((R.edx >>> 0)); // 7753da: push edx
        R.push((R.eax >>> 0)); // 7753db: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 7753dc: call 0x90d130
        R.push((R.eax >>> 0)); // 7753e1: push eax
        R.push(0x9870e8); // 7753e2: push 0x9870e8
        R.push(0xae24d0); // 7753e7: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 7753ec: call 0x944c9f
        R.push(0x0); // 7753f1: push 0
        R.push(0xae24d0); // 7753f3: push 0xae24d0
        R.push(0x9870e0); // 7753f8: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 7753fd: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 775402: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 775405: mov dword ptr [0xb67a34], 0
        pc = 0x77540f; continue;
      case 0x77540f:
        R.edi = (R.pop()) | 0; // 77540f: pop edi
        R.esi = (R.pop()) | 0; // 775410: pop esi
        R.ebp = (R.pop()) | 0; // 775411: pop ebp
        R.ebx = (R.pop()) | 0; // 775412: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 775413: add esp, 0x204
        return R.ret(2); // 775419: ret 8
      default: throw new Error(`f_775220: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
