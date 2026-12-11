// 0x4cd030 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 540a50=3, 8e3db0=4tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_4cd030(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x4cd030;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x4cd030:
        R.esp = (R.sub((R.esp >>> 0), 0xc, 32)) | 0; // 4cd030: sub esp, 0xc
        R.push((R.ebx >>> 0)); // 4cd033: push ebx
        R.ebx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 4cd034: mov ebx, dword ptr [esp + 0x14]
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 4cd038: test ebx, ebx
        R.push((R.esi >>> 0)); // 4cd03a: push esi
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.ecx >>> 0)); // 4cd03b: mov dword ptr [esp + 0xc], ecx
        if (R.zf) { pc = 0x4cd111; continue; } // 4cd03f: je 0x4cd111
        pc = 0x4cd045; continue;
      case 0x4cd045:
        R.eax = (((R.esp + 0x8) | 0)) | 0; // 4cd045: lea eax, [esp + 8]
        R.push(0x1); // 4cd049: push 1
        R.push((R.eax >>> 0)); // 4cd04b: push eax
        R.push((R.ebx >>> 0)); // 4cd04c: push ebx
        R.call(0x540a50, { n: 3, thisEcx: false, calleeClean: false }); // 4cd04d: call 0x540a50
        R.esi = ((R.eax >>> 0)) | 0; // 4cd052: mov esi, eax
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 4cd054: add esp, 0xc
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 4cd057: test esi, esi
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.esi >>> 0)); // 4cd059: mov dword ptr [esp + 0x10], esi
        if (R.zf) { pc = 0x4cd06b; continue; } // 4cd05d: je 0x4cd06b
        pc = 0x4cd05f; continue;
      case 0x4cd05f:
        R.eax = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 4cd05f: mov eax, dword ptr [esp + 8]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4cd063: test eax, eax
        if (R.zf) { pc = 0x4cd111; continue; } // 4cd065: je 0x4cd111
        pc = 0x4cd06b; continue;
      case 0x4cd06b:
        R.ecx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 4cd06b: mov ecx, dword ptr [0xae2364]
        R.push((R.ebp >>> 0)); // 4cd071: push ebp
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 4cd072: xor al, al
        R.push((R.edi >>> 0)); // 4cd074: push edi
        R.edi = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 4cd075: mov edi, dword ptr [esp + 0x24]
        R.m.w8(((R.esp + 0x20) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4cd079: mov byte ptr [esp + 0x20], al
        pc = 0x4cd07d; continue;
      case 0x4cd07d:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 4cd07d: cmp al, 1
        if (!R.zf) { pc = 0x4cd083; continue; } // 4cd07f: jne 0x4cd083
        pc = 0x4cd081; continue;
      case 0x4cd081:
        R.ebx = ((R.esi >>> 0)) | 0; // 4cd081: mov ebx, esi
        pc = 0x4cd083; continue;
      case 0x4cd083:
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 4cd083: test ebx, ebx
        if (R.zf) { pc = 0x4cd101; continue; } // 4cd085: je 0x4cd101
        pc = 0x4cd087; continue;
      case 0x4cd087:
        R.esi = (((R.ebx + 0xd7) | 0)) | 0; // 4cd087: lea esi, [ebx + 0xd7]
        R.ebp = (0x32) | 0; // 4cd08d: mov ebp, 0x32
        pc = 0x4cd092; continue;
      case 0x4cd092:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 4cd092: mov eax, dword ptr [esi]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4cd094: test eax, eax
        if (R.zf) { pc = 0x4cd0f3; continue; } // 4cd096: je 0x4cd0f3
        pc = 0x4cd098; continue;
      case 0x4cd098:
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 4cd098: mov edx, dword ptr [eax]
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 4cd09a: cmp edx, ecx
        if (!R.cL) { pc = 0x4cd0f3; continue; } // 4cd09c: jge 0x4cd0f3
        pc = 0x4cd09e; continue;
      case 0x4cd09e:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4cd09e: test eax, eax
        if (R.zf) { pc = 0x4cd0f3; continue; } // 4cd0a0: je 0x4cd0f3
        pc = 0x4cd0a2; continue;
      case 0x4cd0a2:
        R.eax = ((R.edx >>> 0)) | 0; // 4cd0a2: mov eax, edx
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 4cd0a4: cmp eax, ecx
        if (!R.cL) { pc = 0x4cd0f3; continue; } // 4cd0a6: jge 0x4cd0f3
        pc = 0x4cd0a8; continue;
      case 0x4cd0a8:
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 4cd0a8: lea edx, [eax + eax*4]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 4cd0ab: shl edx, 4
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 4cd0ae: sub edx, eax
        R.eax = (R.m.u32(((0xae2d0c) | 0) >>> 0)) | 0; // 4cd0b0: mov eax, dword ptr [0xae2d0c]
        R.eax = (R.m.u32(((R.edx + R.eax) | 0) >>> 0)) | 0; // 4cd0b5: mov eax, dword ptr [edx + eax]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4cd0b8: test eax, eax
        if (R.cL) { pc = 0x4cd0f3; continue; } // 4cd0ba: jl 0x4cd0f3
        pc = 0x4cd0bc; continue;
      case 0x4cd0bc:
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 4cd0bc: mov edx, dword ptr [esp + 0x14]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 4cd0c0: lea eax, [eax + eax*4]
        R.eax = (R.shl((R.eax >>> 0), 0x4, 32)) | 0; // 4cd0c3: shl eax, 4
        R.eax = (R.add((R.eax >>> 0), R.m.u32(((R.edx) | 0) >>> 0), 32)) | 0; // 4cd0c6: add eax, dword ptr [edx]
        if (R.zf) { pc = 0x4cd0f3; continue; } // 4cd0c8: je 0x4cd0f3
        pc = 0x4cd0ca; continue;
      case 0x4cd0ca:
        R.edx = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 4cd0ca: mov edx, dword ptr [eax + 4]
        R.sub((R.edx >>> 0), R.m.u32(((R.ebx) | 0) >>> 0), 32); // 4cd0cd: cmp edx, dword ptr [ebx]
        if (!R.zf) { pc = 0x4cd0f3; continue; } // 4cd0cf: jne 0x4cd0f3
        pc = 0x4cd0d1; continue;
      case 0x4cd0d1:
        R.sub(R.m.u8(((R.eax + 0x1f) | 0) >>> 0), 0x1, 8); // 4cd0d1: cmp byte ptr [eax + 0x1f], 1
        if (!R.zf) { pc = 0x4cd0f3; continue; } // 4cd0d5: jne 0x4cd0f3
        pc = 0x4cd0d7; continue;
      case 0x4cd0d7:
        R.m.w8(((R.eax + 0x1f) | 0) >>> 0, 0x2); // 4cd0d7: mov byte ptr [eax + 0x1f], 2
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 4cd0db: mov ecx, dword ptr [0xde1f54]
        R.push((R.eax >>> 0)); // 4cd0e1: push eax
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 4cd0e2: mov eax, dword ptr [esi]
        R.push(0x3); // 4cd0e4: push 3
        R.push((R.edi >>> 0)); // 4cd0e6: push edi
        R.push((R.eax >>> 0)); // 4cd0e7: push eax
        R.call(0x8e3db0, { n: 4, thisEcx: true, calleeClean: true }); // 4cd0e8: call 0x8e3db0
        R.ecx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 4cd0ed: mov ecx, dword ptr [0xae2364]
        pc = 0x4cd0f3; continue;
      case 0x4cd0f3:
        R.esi = (R.add((R.esi >>> 0), 0x4, 32)) | 0; // 4cd0f3: add esi, 4
        R.ebp = (R.incdec((R.ebp >>> 0), -1, 32)) | 0; // 4cd0f6: dec ebp
        if (!R.zf) { pc = 0x4cd092; continue; } // 4cd0f7: jne 0x4cd092
        pc = 0x4cd0f9; continue;
      case 0x4cd0f9:
        R.esi = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 4cd0f9: mov esi, dword ptr [esp + 0x18]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x20) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4cd0fd: mov al, byte ptr [esp + 0x20]
        pc = 0x4cd101; continue;
      case 0x4cd101:
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 4cd101: inc al
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 4cd103: cmp al, 2
        R.m.w8(((R.esp + 0x20) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4cd105: mov byte ptr [esp + 0x20], al
        if (R.cL) { pc = 0x4cd07d; continue; } // 4cd109: jl 0x4cd07d
        pc = 0x4cd10f; continue;
      case 0x4cd10f:
        R.edi = (R.pop()) | 0; // 4cd10f: pop edi
        R.ebp = (R.pop()) | 0; // 4cd110: pop ebp
        pc = 0x4cd111; continue;
      case 0x4cd111:
        R.esi = (R.pop()) | 0; // 4cd111: pop esi
        R.ebx = (R.pop()) | 0; // 4cd112: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 4cd113: add esp, 0xc
        return R.ret(2); // 4cd116: ret 8
      default: throw new Error(`f_4cd030: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
