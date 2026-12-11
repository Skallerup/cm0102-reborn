// 0x6e9540 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 6bab90=0t, 6c38c0=1tc, 6f5b20=1tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6e9540(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6e9540;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6e9540:
        R.push((R.ebx >>> 0)); // 6e9540: push ebx
        R.push((R.esi >>> 0)); // 6e9541: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 6e9542: mov esi, ecx
        R.push((R.edi >>> 0)); // 6e9544: push edi
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6e9545: xor bl, bl
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 6e9547: mov ecx, dword ptr [esi]
        R.call(0x6bab90, { n: 0, thisEcx: true, calleeClean: false }); // 6e9549: call 0x6bab90
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6e954e: test al, al
        if (R.zf) { pc = 0x6e955a; continue; } // 6e9550: je 0x6e955a
        pc = 0x6e9552; continue;
      case 0x6e9552:
        R.edi = (R.pop()) | 0; // 6e9552: pop edi
        R.esi = (R.pop()) | 0; // 6e9553: pop esi
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6e9554: xor al, al
        R.ebx = (R.pop()) | 0; // 6e9556: pop ebx
        return R.ret(4); // 6e9557: ret 0x10
      case 0x6e955a:
        R.edi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 6e955a: mov edi, dword ptr [esp + 0x10]
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 6e955e: mov ecx, dword ptr [esi]
        R.push((R.edi >>> 0)); // 6e9560: push edi
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 6e9561: call 0x6c38c0
        R.logic(((R.eax >>> 0) & 0xff) & 0x1, 8); // 6e9566: test al, 1
        if (R.zf) { pc = 0x6e9581; continue; } // 6e9568: je 0x6e9581
        pc = 0x6e956a; continue;
      case 0x6e956a:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e956a: mov al, byte ptr [edi + 0x27]
        R.ecx = ((R.edi >>> 0)) | 0; // 6e956d: mov ecx, edi
        R.push((R.eax >>> 0)); // 6e956f: push eax
        R.call(0x6f5b20, { n: 1, thisEcx: true, calleeClean: true }); // 6e9570: call 0x6f5b20
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6e9575: test al, al
        if (R.zf) { pc = 0x6e9581; continue; } // 6e9577: je 0x6e9581
        pc = 0x6e9579; continue;
      case 0x6e9579:
        R.edi = (R.pop()) | 0; // 6e9579: pop edi
        R.esi = (R.pop()) | 0; // 6e957a: pop esi
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6e957b: xor al, al
        R.ebx = (R.pop()) | 0; // 6e957d: pop ebx
        return R.ret(4); // 6e957e: ret 0x10
      case 0x6e9581:
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 6e9581: mov eax, dword ptr [esi + 4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6e9584: test eax, eax
        if (R.zf) { pc = 0x6e95aa; continue; } // 6e9586: je 0x6e95aa
        pc = 0x6e9588; continue;
      case 0x6e9588:
        R.ecx = (((R.m.u8(((R.eax + 0x28) | 0) >>> 0)) << 24 >> 24)) | 0; // 6e9588: movsx ecx, byte ptr [eax + 0x28]
        R.ecx = (R.add((R.ecx >>> 0), 0xf, 32)) | 0; // 6e958c: add ecx, 0xf
        R.push((R.ecx >>> 0)); // 6e958f: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6e9590: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6e9595: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6e9598: test eax, eax
        if (!R.zf) { pc = 0x6e95aa; continue; } // 6e959a: jne 0x6e95aa
        pc = 0x6e959c; continue;
      case 0x6e959c:
        R.m.w16(((R.esi + 0x8) | 0) >>> 0, R.add(R.m.u16(((R.esi + 0x8) | 0) >>> 0), 0xff06, 16)); // 6e959c: add word ptr [esi + 8], 0xff06
        R.edi = (R.pop()) | 0; // 6e95a2: pop edi
        R.esi = (R.pop()) | 0; // 6e95a3: pop esi
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6e95a4: xor al, al
        R.ebx = (R.pop()) | 0; // 6e95a6: pop ebx
        return R.ret(4); // 6e95a7: ret 0x10
      case 0x6e95aa:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e95aa: mov dl, byte ptr [edi + 0x27]
        R.ecx = ((R.edi >>> 0)) | 0; // 6e95ad: mov ecx, edi
        R.push((R.edx >>> 0)); // 6e95af: push edx
        R.call(0x6f5b20, { n: 1, thisEcx: true, calleeClean: true }); // 6e95b0: call 0x6f5b20
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6e95b5: test al, al
        if (R.zf) { pc = 0x6e95cf; continue; } // 6e95b7: je 0x6e95cf
        pc = 0x6e95b9; continue;
      case 0x6e95b9:
        R.push(0x4); // 6e95b9: push 4
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6e95bb: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6e95c0: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6e95c3: test eax, eax
        if (R.zf) { pc = 0x6e95cf; continue; } // 6e95c5: je 0x6e95cf
        pc = 0x6e95c7; continue;
      case 0x6e95c7:
        R.edi = (R.pop()) | 0; // 6e95c7: pop edi
        R.esi = (R.pop()) | 0; // 6e95c8: pop esi
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6e95c9: xor al, al
        R.ebx = (R.pop()) | 0; // 6e95cb: pop ebx
        return R.ret(4); // 6e95cc: ret 0x10
      case 0x6e95cf:
        R.m.w16(((R.esi + 0x8) | 0) >>> 0, R.add(R.m.u16(((R.esi + 0x8) | 0) >>> 0), 0xaf, 16)); // 6e95cf: add word ptr [esi + 8], 0xaf
        R.sub(R.m.u16(((R.esp + 0x14) | 0) >>> 0), 0x25, 16); // 6e95d5: cmp word ptr [esp + 0x14], 0x25
        if (R.zf) { pc = 0x6e95fb; continue; } // 6e95db: je 0x6e95fb
        pc = 0x6e95dd; continue;
      case 0x6e95dd:
        R.push(0x9b); // 6e95dd: push 0x9b
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6e95e2: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6e95e7: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6e95ea: test eax, eax
        if (!R.zf) { pc = 0x6e9628; continue; } // 6e95ec: jne 0x6e9628
        pc = 0x6e95ee; continue;
      case 0x6e95ee:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 6e95ee: mov eax, dword ptr [esi]
        R.sub(R.m.u8(((R.eax + 0x8ea9) | 0) >>> 0), 0x1, 8); // 6e95f0: cmp byte ptr [eax + 0x8ea9], 1
        if (R.cLE) { pc = 0x6e9628; continue; } // 6e95f7: jle 0x6e9628
        pc = 0x6e95f9; continue;
      case 0x6e95f9:
        pc = 0x6e9609; continue; // 6e95f9: jmp 0x6e9609
      case 0x6e95fb:
        R.push(0x14); // 6e95fb: push 0x14
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6e95fd: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6e9602: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6e9605: test eax, eax
        if (R.zf) { pc = 0x6e9628; continue; } // 6e9607: je 0x6e9628
        pc = 0x6e9609; continue;
      case 0x6e9609:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 6e9609: xor ecx, ecx
        R.ebx = ((R.ebx & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 6e960b: mov bl, 1
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e960d: mov cl, byte ptr [edi + 0x14]
        R.push((R.ecx >>> 0)); // 6e9610: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6e9611: call 0x90cfc0
        R.edx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 6e9616: mov edx, dword ptr [esp + 0x20]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6e961a: add esp, 4
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6e961d: inc al
        R.m.w8(((R.edx) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6e961f: mov byte ptr [edx], al
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 6e9621: mov eax, dword ptr [esp + 0x18]
        R.m.w8(((R.eax) | 0) >>> 0, 0x4); // 6e9625: mov byte ptr [eax], 4
        pc = 0x6e9628; continue;
      case 0x6e9628:
        R.edi = (R.pop()) | 0; // 6e9628: pop edi
        R.eax = ((R.eax & 0xffffff00) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6e9629: mov al, bl
        R.esi = (R.pop()) | 0; // 6e962b: pop esi
        R.ebx = (R.pop()) | 0; // 6e962c: pop ebx
        return R.ret(4); // 6e962d: ret 0x10
      default: throw new Error(`f_6e9540: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
