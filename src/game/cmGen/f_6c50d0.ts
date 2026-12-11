// 0x6c50d0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 6ceb90=3tc, 6f0630=0t, 6f46b0=2tc, 7160e0=1tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6c50d0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6c50d0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6c50d0:
        R.push((R.ecx >>> 0)); // 6c50d0: push ecx
        R.push((R.ebx >>> 0)); // 6c50d1: push ebx
        R.push((R.ebp >>> 0)); // 6c50d2: push ebp
        R.push((R.esi >>> 0)); // 6c50d3: push esi
        R.push((R.edi >>> 0)); // 6c50d4: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 6c50d5: mov edi, ecx
        R.push(0x0); // 6c50d7: push 0
        R.push(0x5); // 6c50d9: push 5
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.edi + 0x8eae) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c50db: mov bl, byte ptr [edi + 0x8eae]
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6c50e1: mov byte ptr [esp + 0x18], bl
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 6c50e5: mov eax, dword ptr [esp + 0x18]
        R.push((R.eax >>> 0)); // 6c50e9: push eax
        R.call(0x6ceb90, { n: 3, thisEcx: true, calleeClean: true }); // 6c50ea: call 0x6ceb90
        R.ebp = ((R.eax >>> 0)) | 0; // 6c50ef: mov ebp, eax
        R.ecx = ((R.ebp >>> 0)) | 0; // 6c50f1: mov ecx, ebp
        R.call(0x6f0630, { n: 0, thisEcx: true, calleeClean: false }); // 6c50f3: call 0x6f0630
        R.ebx = ((R.ebx & 0xffffff00) | (((R.neg(((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6c50f8: neg bl
        R.ebx = ((R.ebx & 0xffffff00) | (((R.sub(((R.ebx >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8, R.cf ? 1 : 0)) & 0xff) << 0)) | 0; // 6c50fa: sbb bl, bl
        R.ecx = ((R.ebp >>> 0)) | 0; // 6c50fc: mov ecx, ebp
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) & 0xf7, 8)) & 0xff) << 0)) | 0; // 6c50fe: and bl, 0xf7
        R.m.w8(((R.edi + 0x8ea7) | 0) >>> 0, 0x4); // 6c5101: mov byte ptr [edi + 0x8ea7], 4
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), 0xa, 8)) & 0xff) << 0)) | 0; // 6c5108: add bl, 0xa
        R.push((R.ebx >>> 0)); // 6c510b: push ebx
        R.push(0x4); // 6c510c: push 4
        R.m.w8(((R.edi + 0x8ea8) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6c510e: mov byte ptr [edi + 0x8ea8], bl
        R.call(0x6f46b0, { n: 2, thisEcx: true, calleeClean: true }); // 6c5114: call 0x6f46b0
        R.esi = (((R.edi + 0x4899) | 0)) | 0; // 6c5119: lea esi, [edi + 0x4899]
        R.ebx = (0x14) | 0; // 6c511f: mov ebx, 0x14
        pc = 0x6c5124; continue;
      case 0x6c5124:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + -0xea) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c5124: mov al, byte ptr [esi - 0xea]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c512a: test al, al
        if (R.cL) { pc = 0x6c5169; continue; } // 6c512c: jl 0x6c5169
        pc = 0x6c512e; continue;
      case 0x6c512e:
        R.eax = (((R.esi + -0x103) | 0)) | 0; // 6c512e: lea eax, [esi - 0x103]
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 6c5134: cmp eax, ebp
        if (R.zf) { pc = 0x6c5169; continue; } // 6c5136: je 0x6c5169
        pc = 0x6c5138; continue;
      case 0x6c5138:
        R.sub((R.eax >>> 0), R.m.u32(((R.edi + 0xf59e) | 0) >>> 0), 32); // 6c5138: cmp eax, dword ptr [edi + 0xf59e]
        if (!R.zf) { pc = 0x6c5146; continue; } // 6c513e: jne 0x6c5146
        pc = 0x6c5140; continue;
      case 0x6c5140:
        R.push(0x0); // 6c5140: push 0
        R.push(0x4); // 6c5142: push 4
        pc = 0x6c515e; continue; // 6c5144: jmp 0x6c515e
      case 0x6c5146:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c5146: mov al, byte ptr [esi]
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 6c5148: cmp al, 2
        if (!R.cL) { pc = 0x6c5154; continue; } // 6c514a: jge 0x6c5154
        pc = 0x6c514c; continue;
      case 0x6c514c:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + -0x1) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c514c: mov cl, byte ptr [esi - 1]
        R.push(0x2); // 6c514f: push 2
        R.push((R.ecx >>> 0)); // 6c5151: push ecx
        pc = 0x6c515e; continue; // 6c5152: jmp 0x6c515e
      case 0x6c5154:
        R.sub(((R.eax >>> 0) & 0xff), 0x9, 8); // 6c5154: cmp al, 9
        if (R.cLE) { pc = 0x6c5169; continue; } // 6c5156: jle 0x6c5169
        pc = 0x6c5158; continue;
      case 0x6c5158:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + -0x1) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c5158: mov dl, byte ptr [esi - 1]
        R.push(0x9); // 6c515b: push 9
        R.push((R.edx >>> 0)); // 6c515d: push edx
        pc = 0x6c515e; continue;
      case 0x6c515e:
        R.ecx = (((R.esi + -0x103) | 0)) | 0; // 6c515e: lea ecx, [esi - 0x103]
        R.call(0x6f46b0, { n: 2, thisEcx: true, calleeClean: true }); // 6c5164: call 0x6f46b0
        pc = 0x6c5169; continue;
      case 0x6c5169:
        R.push(0x0); // 6c5169: push 0
        R.ecx = (((R.esi + -0x103) | 0)) | 0; // 6c516b: lea ecx, [esi - 0x103]
        R.call(0x7160e0, { n: 1, thisEcx: true, calleeClean: true }); // 6c5171: call 0x7160e0
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x21ee) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c5176: mov al, byte ptr [esi + 0x21ee]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c517c: test al, al
        if (R.cL) { pc = 0x6c51bf; continue; } // 6c517e: jl 0x6c51bf
        pc = 0x6c5180; continue;
      case 0x6c5180:
        R.ecx = (((R.esi + 0x21d5) | 0)) | 0; // 6c5180: lea ecx, [esi + 0x21d5]
        R.sub((R.ecx >>> 0), (R.ebp >>> 0), 32); // 6c5186: cmp ecx, ebp
        if (R.zf) { pc = 0x6c51bf; continue; } // 6c5188: je 0x6c51bf
        pc = 0x6c518a; continue;
      case 0x6c518a:
        R.sub((R.ecx >>> 0), R.m.u32(((R.edi + 0xf5a2) | 0) >>> 0), 32); // 6c518a: cmp ecx, dword ptr [edi + 0xf5a2]
        if (!R.zf) { pc = 0x6c5198; continue; } // 6c5190: jne 0x6c5198
        pc = 0x6c5192; continue;
      case 0x6c5192:
        R.push(0xb); // 6c5192: push 0xb
        R.push(0x4); // 6c5194: push 4
        pc = 0x6c51ba; continue; // 6c5196: jmp 0x6c51ba
      case 0x6c5198:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x22d8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c5198: mov al, byte ptr [esi + 0x22d8]
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 6c519e: cmp al, 2
        if (!R.cL) { pc = 0x6c51ad; continue; } // 6c51a0: jge 0x6c51ad
        pc = 0x6c51a2; continue;
      case 0x6c51a2:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x22d7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c51a2: mov al, byte ptr [esi + 0x22d7]
        R.push(0x2); // 6c51a8: push 2
        R.push((R.eax >>> 0)); // 6c51aa: push eax
        pc = 0x6c51ba; continue; // 6c51ab: jmp 0x6c51ba
      case 0x6c51ad:
        R.sub(((R.eax >>> 0) & 0xff), 0x9, 8); // 6c51ad: cmp al, 9
        if (R.cLE) { pc = 0x6c51bf; continue; } // 6c51af: jle 0x6c51bf
        pc = 0x6c51b1; continue;
      case 0x6c51b1:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x22d7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c51b1: mov dl, byte ptr [esi + 0x22d7]
        R.push(0x9); // 6c51b7: push 9
        R.push((R.edx >>> 0)); // 6c51b9: push edx
        pc = 0x6c51ba; continue;
      case 0x6c51ba:
        R.call(0x6f46b0, { n: 2, thisEcx: true, calleeClean: true }); // 6c51ba: call 0x6f46b0
        pc = 0x6c51bf; continue;
      case 0x6c51bf:
        R.push(0x0); // 6c51bf: push 0
        R.ecx = (((R.esi + 0x21d5) | 0)) | 0; // 6c51c1: lea ecx, [esi + 0x21d5]
        R.call(0x7160e0, { n: 1, thisEcx: true, calleeClean: true }); // 6c51c7: call 0x7160e0
        R.esi = (R.add((R.esi >>> 0), 0x1be, 32)) | 0; // 6c51cc: add esi, 0x1be
        R.ebx = (R.incdec((R.ebx >>> 0), -1, 32)) | 0; // 6c51d2: dec ebx
        if (!R.zf) { pc = 0x6c5124; continue; } // 6c51d3: jne 0x6c5124
        pc = 0x6c51d9; continue;
      case 0x6c51d9:
        R.edi = (R.pop()) | 0; // 6c51d9: pop edi
        R.esi = (R.pop()) | 0; // 6c51da: pop esi
        R.ebp = (R.pop()) | 0; // 6c51db: pop ebp
        R.ebx = (R.pop()) | 0; // 6c51dc: pop ebx
        R.ecx = (R.pop()) | 0; // 6c51dd: pop ecx
        return R.ret(0); // 6c51de: ret 
      default: throw new Error(`f_6c50d0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
