// 0x9315d0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 931690=3tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_9315d0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x9315d0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x9315d0:
        R.push((R.ecx >>> 0)); // 9315d0: push ecx
        R.push((R.edi >>> 0)); // 9315d1: push edi
        R.edi = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 9315d2: mov edi, dword ptr [esp + 0xc]
        R.m.w32(((R.esp + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 9315d6: mov dword ptr [esp + 4], ecx
        R.sub(R.m.u8(((R.edi + 0x3a) | 0) >>> 0), 0x1, 8); // 9315da: cmp byte ptr [edi + 0x3a], 1
        if (R.zf) { pc = 0x931684; continue; } // 9315de: je 0x931684
        pc = 0x9315e4; continue;
      case 0x9315e4:
        R.push((R.ebx >>> 0)); // 9315e4: push ebx
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 9315e5: xor al, al
        R.push((R.ebp >>> 0)); // 9315e7: push ebp
        R.push((R.esi >>> 0)); // 9315e8: push esi
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 9315e9: mov byte ptr [esp + 0x18], al
        pc = 0x9315ed; continue;
      case 0x9315ed:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 9315ed: test al, al
        if (!R.zf) { pc = 0x9315f6; continue; } // 9315ef: jne 0x9315f6
        pc = 0x9315f1; continue;
      case 0x9315f1:
        R.ebp = (R.m.u32(((R.edi + 0x1c) | 0) >>> 0)) | 0; // 9315f1: mov ebp, dword ptr [edi + 0x1c]
        pc = 0x9315f9; continue; // 9315f4: jmp 0x9315f9
      case 0x9315f6:
        R.ebp = (R.m.u32(((R.edi + 0x20) | 0) >>> 0)) | 0; // 9315f6: mov ebp, dword ptr [edi + 0x20]
        pc = 0x9315f9; continue;
      case 0x9315f9:
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 9315f9: movsx eax, al
        R.ecx = ((R.eax >>> 0)) | 0; // 9315fc: mov ecx, eax
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 9315fe: xor bl, bl
        R.ecx = (R.shl((R.ecx >>> 0), 0x6, 32)) | 0; // 931600: shl ecx, 6
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 931603: add ecx, eax
        R.ecx = (((R.eax + R.ecx * 2) | 0)) | 0; // 931605: lea ecx, [eax + ecx*2]
        R.edx = (((R.ecx + R.ecx * 2) | 0)) | 0; // 931608: lea edx, [ecx + ecx*2]
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 93160b: mov ecx, dword ptr [esp + 0x1c]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 93160f: add ecx, eax
        R.esi = (((R.ecx + R.edx * 4 + 0x190) | 0)) | 0; // 931611: lea esi, [ecx + edx*4 + 0x190]
        pc = 0x931618; continue;
      case 0x931618:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 931618: mov eax, dword ptr [esi]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 93161a: cmp eax, -1
        if (R.zf) { pc = 0x931665; continue; } // 93161d: je 0x931665
        pc = 0x93161f; continue;
      case 0x93161f:
        R.sub(R.m.u8(((R.esi + 0x1d) | 0) >>> 0), 0xfb, 8); // 93161f: cmp byte ptr [esi + 0x1d], 0xfb
        if (R.zf) { pc = 0x931665; continue; } // 931623: je 0x931665
        pc = 0x931625; continue;
      case 0x931625:
        R.sub(((R.ebx >>> 0) & 0xff), 0xb, 8); // 931625: cmp bl, 0xb
        if (!R.cL) { pc = 0x931665; continue; } // 931628: jge 0x931665
        pc = 0x93162a; continue;
      case 0x93162a:
        R.ecx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 93162a: mov ecx, dword ptr [0xae23bc]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 931630: lea edx, [eax + eax*4]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 931633: lea eax, [eax + edx*2]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 931636: lea eax, [eax + eax*4]
        R.eax = (((R.ecx + R.eax * 2) | 0)) | 0; // 931639: lea eax, [ecx + eax*2]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 93163c: test eax, eax
        if (R.zf) { pc = 0x93164c; continue; } // 93163e: je 0x93164c
        pc = 0x931640; continue;
      case 0x931640:
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 931640: mov edx, dword ptr [eax]
        R.ecx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 931642: mov ecx, dword ptr [0xae2364]
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 931648: cmp edx, ecx
        if (!R.cL) { pc = 0x931665; continue; } // 93164a: jge 0x931665
        pc = 0x93164c; continue;
      case 0x93164c:
        R.push((R.edi >>> 0)); // 93164c: push edi
        R.push((R.eax >>> 0)); // 93164d: push eax
        R.callInd(R.m.u32(((R.esp + 0x28) | 0) >>> 0)); // 93164e: call dword ptr [esp + 0x28]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 931652: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 931655: test eax, eax
        if (R.zf) { pc = 0x931665; continue; } // 931657: je 0x931665
        pc = 0x931659; continue;
      case 0x931659:
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 931659: mov ecx, dword ptr [esp + 0x10]
        R.push((R.ebp >>> 0)); // 93165d: push ebp
        R.push((R.edi >>> 0)); // 93165e: push edi
        R.push((R.esi >>> 0)); // 93165f: push esi
        R.call(0x931690, { n: 3, thisEcx: true, calleeClean: true }); // 931660: call 0x931690
        pc = 0x931665; continue;
      case 0x931665:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 931665: inc bl
        R.esi = (R.add((R.esi >>> 0), 0x49, 32)) | 0; // 931667: add esi, 0x49
        R.sub(((R.ebx >>> 0) & 0xff), 0x14, 8); // 93166a: cmp bl, 0x14
        if (R.cL) { pc = 0x931618; continue; } // 93166d: jl 0x931618
        pc = 0x93166f; continue;
      case 0x93166f:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 93166f: mov al, byte ptr [esp + 0x18]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 931673: inc al
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 931675: cmp al, 2
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 931677: mov byte ptr [esp + 0x18], al
        if (R.cL) { pc = 0x9315ed; continue; } // 93167b: jl 0x9315ed
        pc = 0x931681; continue;
      case 0x931681:
        R.esi = (R.pop()) | 0; // 931681: pop esi
        R.ebp = (R.pop()) | 0; // 931682: pop ebp
        R.ebx = (R.pop()) | 0; // 931683: pop ebx
        pc = 0x931684; continue;
      case 0x931684:
        R.edi = (R.pop()) | 0; // 931684: pop edi
        R.ecx = (R.pop()) | 0; // 931685: pop ecx
        return R.ret(3); // 931686: ret 0xc
      default: throw new Error(`f_9315d0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
