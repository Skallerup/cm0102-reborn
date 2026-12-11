// 0x5ae6d0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 48dd70=2, 5abf10=4tc, 5e8290=9, 68d1b0=0t, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5ae6d0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5ae6d0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x5ae6d0:
        R.esp = (R.sub((R.esp >>> 0), 0x204, 32)) | 0; // 5ae6d0: sub esp, 0x204
        R.push((R.ebx >>> 0)); // 5ae6d6: push ebx
        R.push((R.ebp >>> 0)); // 5ae6d7: push ebp
        R.ebp = (R.m.u32(((R.esp + 0x214) | 0) >>> 0)) | 0; // 5ae6d8: mov ebp, dword ptr [esp + 0x214]
        R.push((R.esi >>> 0)); // 5ae6df: push esi
        R.sub((R.ebp >>> 0), 0xffffffff, 32); // 5ae6e0: cmp ebp, -1
        R.push((R.edi >>> 0)); // 5ae6e3: push edi
        if (R.cLE) { pc = 0x5ae774; continue; } // 5ae6e4: jle 0x5ae774
        pc = 0x5ae6ea; continue;
      case 0x5ae6ea:
        R.esi = (R.m.u32(((0xae23d0) | 0) >>> 0)) | 0; // 5ae6ea: mov esi, dword ptr [0xae23d0]
        R.eax = (((R.ebp + R.ebp * 2) | 0)) | 0; // 5ae6f0: lea eax, [ebp + ebp*2]
        R.push(0x0); // 5ae6f4: push 0
        R.eax = (((R.eax + R.eax * 8) | 0)) | 0; // 5ae6f6: lea eax, [eax + eax*8]
        R.eax = (R.shl((R.eax >>> 0), 0x2, 32)) | 0; // 5ae6f9: shl eax, 2
        R.eax = (R.sub((R.eax >>> 0), (R.ebp >>> 0), 32)) | 0; // 5ae6fc: sub eax, ebp
        R.eax = (R.add((R.eax >>> 0), (R.esi >>> 0), 32)) | 0; // 5ae6fe: add eax, esi
        R.push((R.eax >>> 0)); // 5ae700: push eax
        R.call(0x48dd70, { n: 2, thisEcx: false, calleeClean: false }); // 5ae701: call 0x48dd70
        R.esi = (R.m.u32(((R.esp + 0x220) | 0) >>> 0)) | 0; // 5ae706: mov esi, dword ptr [esp + 0x220]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5ae70d: add esp, 8
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 5ae710: test esi, esi
        R.m.w8(((R.esp + 0x10) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5ae712: mov byte ptr [esp + 0x10], al
        if (!R.zf) { pc = 0x5ae783; continue; } // 5ae716: jne 0x5ae783
        pc = 0x5ae718; continue;
      case 0x5ae718:
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 5ae718: lea ecx, [esp + 0x14]
        R.edx = (((R.esp + 0x114) | 0)) | 0; // 5ae71c: lea edx, [esp + 0x114]
        R.push((R.ecx >>> 0)); // 5ae723: push ecx
        R.push((R.edx >>> 0)); // 5ae724: push edx
        R.push((R.esi >>> 0)); // 5ae725: push esi
        R.push((R.esi >>> 0)); // 5ae726: push esi
        R.push(0x9cc208); // 5ae727: push 0x9cc208
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5ae72c: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5ae731: add esp, 0x14
        R.eax = (((R.esp + 0x14) | 0)) | 0; // 5ae734: lea eax, [esp + 0x14]
        R.ecx = (((R.esp + 0x114) | 0)) | 0; // 5ae738: lea ecx, [esp + 0x114]
        R.push(0xe89); // 5ae73f: push 0xe89
        R.push((R.eax >>> 0)); // 5ae744: push eax
        R.push((R.ecx >>> 0)); // 5ae745: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5ae746: call 0x90d130
        R.push((R.eax >>> 0)); // 5ae74b: push eax
        R.push(0x9870e8); // 5ae74c: push 0x9870e8
        R.push(0xae24d0); // 5ae751: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5ae756: call 0x944c9f
        R.push((R.esi >>> 0)); // 5ae75b: push esi
        R.push(0xae24d0); // 5ae75c: push 0xae24d0
        R.push(0x9870e0); // 5ae761: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 5ae766: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5ae76b: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.esi >>> 0)); // 5ae76e: mov dword ptr [0xb67a34], esi
        pc = 0x5ae774; continue;
      case 0x5ae774:
        R.edi = (R.pop()) | 0; // 5ae774: pop edi
        R.esi = (R.pop()) | 0; // 5ae775: pop esi
        R.ebp = (R.pop()) | 0; // 5ae776: pop ebp
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 5ae777: xor al, al
        R.ebx = (R.pop()) | 0; // 5ae779: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 5ae77a: add esp, 0x204
        return R.ret(2); // 5ae780: ret 8
      case 0x5ae783:
        R.ebx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5ae783: mov ebx, dword ptr [esp + 0x10]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5ae787: mov ax, word ptr [esi]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5ae78a: mov cx, word ptr [esi + 2]
        R.push((R.ebx >>> 0)); // 5ae78e: push ebx
        R.push(0x0); // 5ae78f: push 0
        R.push((R.eax >>> 0)); // 5ae791: push eax
        R.push((R.ecx >>> 0)); // 5ae792: push ecx
        R.ecx = (R.m.u32(((0xae2a58) | 0) >>> 0)) | 0; // 5ae793: mov ecx, dword ptr [0xae2a58]
        R.call(0x5abf10, { n: 4, thisEcx: true, calleeClean: true }); // 5ae799: call 0x5abf10
        R.edi = ((R.eax >>> 0)) | 0; // 5ae79e: mov edi, eax
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 5ae7a0: test edi, edi
        if (R.zf) { pc = 0x5ae7c8; continue; } // 5ae7a2: je 0x5ae7c8
        pc = 0x5ae7a4; continue;
      case 0x5ae7a4:
        R.edx = (R.m.u32(((R.edi + 0x2) | 0) >>> 0)) | 0; // 5ae7a4: mov edx, dword ptr [edi + 2]
        R.ecx = ((R.edi >>> 0)) | 0; // 5ae7a7: mov ecx, edi
        R.m.w32(((R.edi + 0xa) | 0) >>> 0, (R.edx >>> 0)); // 5ae7a9: mov dword ptr [edi + 0xa], edx
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 5ae7ac: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5ae7b1: test eax, eax
        if (R.zf) { pc = 0x5ae7c8; continue; } // 5ae7b3: je 0x5ae7c8
        pc = 0x5ae7b5; continue;
      case 0x5ae7b5:
        R.sub(R.m.u32(((R.eax) | 0) >>> 0), (R.ebp >>> 0), 32); // 5ae7b5: cmp dword ptr [eax], ebp
        if (R.zf) { pc = 0x5ae859; continue; } // 5ae7b7: je 0x5ae859
        pc = 0x5ae7bd; continue;
      case 0x5ae7bd:
        R.ecx = ((R.edi >>> 0)) | 0; // 5ae7bd: mov ecx, edi
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 5ae7bf: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5ae7c4: test eax, eax
        if (!R.zf) { pc = 0x5ae7b5; continue; } // 5ae7c6: jne 0x5ae7b5
        pc = 0x5ae7c8; continue;
      case 0x5ae7c8:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5ae7c8: mov ax, word ptr [esi]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5ae7cb: mov cx, word ptr [esi + 2]
        R.push((R.ebx >>> 0)); // 5ae7cf: push ebx
        R.push(0x1); // 5ae7d0: push 1
        R.push((R.eax >>> 0)); // 5ae7d2: push eax
        R.push((R.ecx >>> 0)); // 5ae7d3: push ecx
        R.ecx = (R.m.u32(((0xae2a58) | 0) >>> 0)) | 0; // 5ae7d4: mov ecx, dword ptr [0xae2a58]
        R.call(0x5abf10, { n: 4, thisEcx: true, calleeClean: true }); // 5ae7da: call 0x5abf10
        R.edi = ((R.eax >>> 0)) | 0; // 5ae7df: mov edi, eax
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 5ae7e1: test edi, edi
        if (R.zf) { pc = 0x5ae805; continue; } // 5ae7e3: je 0x5ae805
        pc = 0x5ae7e5; continue;
      case 0x5ae7e5:
        R.eax = (R.m.u32(((R.edi + 0x2) | 0) >>> 0)) | 0; // 5ae7e5: mov eax, dword ptr [edi + 2]
        R.ecx = ((R.edi >>> 0)) | 0; // 5ae7e8: mov ecx, edi
        R.m.w32(((R.edi + 0xa) | 0) >>> 0, (R.eax >>> 0)); // 5ae7ea: mov dword ptr [edi + 0xa], eax
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 5ae7ed: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5ae7f2: test eax, eax
        if (R.zf) { pc = 0x5ae805; continue; } // 5ae7f4: je 0x5ae805
        pc = 0x5ae7f6; continue;
      case 0x5ae7f6:
        R.sub(R.m.u32(((R.eax) | 0) >>> 0), (R.ebp >>> 0), 32); // 5ae7f6: cmp dword ptr [eax], ebp
        if (R.zf) { pc = 0x5ae859; continue; } // 5ae7f8: je 0x5ae859
        pc = 0x5ae7fa; continue;
      case 0x5ae7fa:
        R.ecx = ((R.edi >>> 0)) | 0; // 5ae7fa: mov ecx, edi
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 5ae7fc: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5ae801: test eax, eax
        if (!R.zf) { pc = 0x5ae7f6; continue; } // 5ae803: jne 0x5ae7f6
        pc = 0x5ae805; continue;
      case 0x5ae805:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5ae805: mov ax, word ptr [esi]
        R.esi = ((R.esi & 0xffff0000) | (((R.m.u16(((R.esi + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5ae808: mov si, word ptr [esi + 2]
        R.ecx = (R.m.u32(((0xae2a58) | 0) >>> 0)) | 0; // 5ae80c: mov ecx, dword ptr [0xae2a58]
        R.push((R.ebx >>> 0)); // 5ae812: push ebx
        R.push(0x2); // 5ae813: push 2
        R.push((R.eax >>> 0)); // 5ae815: push eax
        R.push((R.esi >>> 0)); // 5ae816: push esi
        R.call(0x5abf10, { n: 4, thisEcx: true, calleeClean: true }); // 5ae817: call 0x5abf10
        R.esi = ((R.eax >>> 0)) | 0; // 5ae81c: mov esi, eax
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 5ae81e: test esi, esi
        if (R.zf) { pc = 0x5ae774; continue; } // 5ae820: je 0x5ae774
        pc = 0x5ae826; continue;
      case 0x5ae826:
        R.ecx = (R.m.u32(((R.esi + 0x2) | 0) >>> 0)) | 0; // 5ae826: mov ecx, dword ptr [esi + 2]
        R.m.w32(((R.esi + 0xa) | 0) >>> 0, (R.ecx >>> 0)); // 5ae829: mov dword ptr [esi + 0xa], ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 5ae82c: mov ecx, esi
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 5ae82e: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5ae833: test eax, eax
        if (R.zf) { pc = 0x5ae774; continue; } // 5ae835: je 0x5ae774
        pc = 0x5ae83b; continue;
      case 0x5ae83b:
        R.sub(R.m.u32(((R.eax) | 0) >>> 0), (R.ebp >>> 0), 32); // 5ae83b: cmp dword ptr [eax], ebp
        if (R.zf) { pc = 0x5ae859; continue; } // 5ae83d: je 0x5ae859
        pc = 0x5ae83f; continue;
      case 0x5ae83f:
        R.ecx = ((R.esi >>> 0)) | 0; // 5ae83f: mov ecx, esi
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 5ae841: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5ae846: test eax, eax
        if (!R.zf) { pc = 0x5ae83b; continue; } // 5ae848: jne 0x5ae83b
        pc = 0x5ae84a; continue;
      case 0x5ae84a:
        R.edi = (R.pop()) | 0; // 5ae84a: pop edi
        R.esi = (R.pop()) | 0; // 5ae84b: pop esi
        R.ebp = (R.pop()) | 0; // 5ae84c: pop ebp
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 5ae84d: xor al, al
        R.ebx = (R.pop()) | 0; // 5ae84f: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 5ae850: add esp, 0x204
        return R.ret(2); // 5ae856: ret 8
      case 0x5ae859:
        R.edi = (R.pop()) | 0; // 5ae859: pop edi
        R.esi = (R.pop()) | 0; // 5ae85a: pop esi
        R.ebp = (R.pop()) | 0; // 5ae85b: pop ebp
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 5ae85c: mov al, 1
        R.ebx = (R.pop()) | 0; // 5ae85e: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 5ae85f: add esp, 0x204
        return R.ret(2); // 5ae865: ret 8
      default: throw new Error(`f_5ae6d0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
