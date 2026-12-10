// 0x556270 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 556d00=2tc, 5e8290=9, 7e82e0=2tc, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_556270(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x556270;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x556270:
        R.esp = (R.sub((R.esp >>> 0), 0x208, 32)) | 0; // 556270: sub esp, 0x208
        R.push((R.ebx >>> 0)); // 556276: push ebx
        R.ebx = (R.m.u32(((R.esp + 0x210) | 0) >>> 0)) | 0; // 556277: mov ebx, dword ptr [esp + 0x210]
        R.push((R.ebp >>> 0)); // 55627e: push ebp
        R.push((R.esi >>> 0)); // 55627f: push esi
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 556280: mov eax, dword ptr [ebx]
        R.push((R.edi >>> 0)); // 556282: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 556283: mov edi, ecx
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, 0x4); // 556285: mov dword ptr [esp + 0x10], 4
        R.ecx = (((R.eax * 8) | 0)) | 0; // 55628d: lea ecx, [eax*8]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 556294: sub ecx, eax
        R.eax = (((R.eax + R.ecx * 4) | 0)) | 0; // 556296: lea eax, [eax + ecx*4]
        R.ecx = (R.m.u32(((R.edi + 0x14) | 0) >>> 0)) | 0; // 556299: mov ecx, dword ptr [edi + 0x14]
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 55629c: add eax, ecx
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 55629e: xor ebp, ebp
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 5562a0: mov dword ptr [esp + 0x14], eax
        pc = 0x5562aa; continue; // 5562a4: jmp 0x5562aa
      case 0x5562a6:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 5562a6: mov eax, dword ptr [esp + 0x14]
        pc = 0x5562aa; continue;
      case 0x5562aa:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + R.ebp) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5562aa: mov al, byte ptr [eax + ebp]
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 5562ad: cmp al, 0xff
        if (R.zf) { pc = 0x5563ce; continue; } // 5562af: je 0x5563ce
        pc = 0x5562b5; continue;
      case 0x5562b5:
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5562b5: movsx edx, al
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 5562b8: mov eax, dword ptr [edi]
        R.ecx = (R.m.u32(((R.eax + R.edx * 4) | 0) >>> 0)) | 0; // 5562ba: mov ecx, dword ptr [eax + edx*4]
        R.eax = (R.m.u32(((R.ecx + 0x17) | 0) >>> 0)) | 0; // 5562bd: mov eax, dword ptr [ecx + 0x17]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 5562c0: cmp eax, -1
        if (R.zf) { pc = 0x5562e1; continue; } // 5562c3: je 0x5562e1
        pc = 0x5562c5; continue;
      case 0x5562c5:
        R.edx = (R.m.u32(((R.esp + 0x224) | 0) >>> 0)) | 0; // 5562c5: mov edx, dword ptr [esp + 0x224]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 5562cc: test edx, edx
        if (R.zf) { pc = 0x55630e; continue; } // 5562ce: je 0x55630e
        pc = 0x5562d0; continue;
      case 0x5562d0:
        R.edx = (R.m.u32(((R.edx + 0x53) | 0) >>> 0)) | 0; // 5562d0: mov edx, dword ptr [edx + 0x53]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 5562d3: test edx, edx
        if (R.zf) { pc = 0x55630e; continue; } // 5562d5: je 0x55630e
        pc = 0x5562d7; continue;
      case 0x5562d7:
        R.sub(R.m.u32(((R.edx) | 0) >>> 0), (R.eax >>> 0), 32); // 5562d7: cmp dword ptr [edx], eax
        if (R.zf) { pc = 0x5563ce; continue; } // 5562d9: je 0x5563ce
        pc = 0x5562df; continue;
      case 0x5562df:
        pc = 0x55630e; continue; // 5562df: jmp 0x55630e
      case 0x5562e1:
        R.edx = (R.m.u32(((R.ecx + 0x1b) | 0) >>> 0)) | 0; // 5562e1: mov edx, dword ptr [ecx + 0x1b]
        R.sub((R.edx >>> 0), 0xffffffff, 32); // 5562e4: cmp edx, -1
        if (R.zf) { pc = 0x5563ce; continue; } // 5562e7: je 0x5563ce
        pc = 0x5562ed; continue;
      case 0x5562ed:
        R.eax = (R.m.u32(((R.esp + 0x224) | 0) >>> 0)) | 0; // 5562ed: mov eax, dword ptr [esp + 0x224]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5562f4: test eax, eax
        if (R.zf) { pc = 0x55630e; continue; } // 5562f6: je 0x55630e
        pc = 0x5562f8; continue;
      case 0x5562f8:
        R.eax = (R.m.u32(((R.eax + 0x53) | 0) >>> 0)) | 0; // 5562f8: mov eax, dword ptr [eax + 0x53]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5562fb: test eax, eax
        if (R.zf) { pc = 0x55630e; continue; } // 5562fd: je 0x55630e
        pc = 0x5562ff; continue;
      case 0x5562ff:
        R.eax = (R.m.u32(((R.eax + 0x71) | 0) >>> 0)) | 0; // 5562ff: mov eax, dword ptr [eax + 0x71]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 556302: test eax, eax
        if (R.zf) { pc = 0x55630e; continue; } // 556304: je 0x55630e
        pc = 0x556306; continue;
      case 0x556306:
        R.sub(R.m.u32(((R.eax) | 0) >>> 0), (R.edx >>> 0), 32); // 556306: cmp dword ptr [eax], edx
        if (R.zf) { pc = 0x5563ce; continue; } // 556308: je 0x5563ce
        pc = 0x55630e; continue;
      case 0x55630e:
        R.edx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 55630e: mov edx, dword ptr [ebx]
        R.push(0x0); // 556310: push 0
        R.push((R.edx >>> 0)); // 556312: push edx
        R.call(0x7e82e0, { n: 2, thisEcx: true, calleeClean: true }); // 556313: call 0x7e82e0
        R.esi = ((R.eax >>> 0)) | 0; // 556318: mov esi, eax
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 55631a: test esi, esi
        if (R.zf) { pc = 0x5563ce; continue; } // 55631c: je 0x5563ce
        pc = 0x556322; continue;
      case 0x556322:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x6) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 556322: mov ax, word ptr [esi + 6]
        R.sub(((R.eax >>> 0) & 0xffff), 0xffff, 16); // 556326: cmp ax, 0xffff
        if (R.cLE) { pc = 0x556337; continue; } // 55632a: jle 0x556337
        pc = 0x55632c; continue;
      case 0x55632c:
        R.push((R.eax >>> 0)); // 55632c: push eax
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 55632d: mov eax, dword ptr [ebx]
        R.push((R.eax >>> 0)); // 55632f: push eax
        R.ecx = ((R.edi >>> 0)) | 0; // 556330: mov ecx, edi
        R.call(0x556d00, { n: 2, thisEcx: true, calleeClean: true }); // 556332: call 0x556d00
        pc = 0x556337; continue;
      case 0x556337:
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 556337: mov ecx, dword ptr [esp + 0x14]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x1c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 55633b: mov al, byte ptr [ecx + 0x1c]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 55633e: test al, al
        if (R.zf) { pc = 0x5563a5; continue; } // 556340: je 0x5563a5
        pc = 0x556342; continue;
      case 0x556342:
        R.edx = (((R.esp + 0x18) | 0)) | 0; // 556342: lea edx, [esp + 0x18]
        R.eax = (((R.esp + 0x118) | 0)) | 0; // 556346: lea eax, [esp + 0x118]
        R.push((R.edx >>> 0)); // 55634d: push edx
        R.push((R.eax >>> 0)); // 55634e: push eax
        R.push(0x0); // 55634f: push 0
        R.push(0x0); // 556351: push 0
        R.push(0x9b8f18); // 556353: push 0x9b8f18
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 556358: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 55635d: add esp, 0x14
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 556360: lea ecx, [esp + 0x18]
        R.edx = (((R.esp + 0x118) | 0)) | 0; // 556364: lea edx, [esp + 0x118]
        R.push(0x239); // 55636b: push 0x239
        R.push((R.ecx >>> 0)); // 556370: push ecx
        R.push((R.edx >>> 0)); // 556371: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 556372: call 0x90d130
        R.push((R.eax >>> 0)); // 556377: push eax
        R.push(0x9870e8); // 556378: push 0x9870e8
        R.push(0xae24d0); // 55637d: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 556382: call 0x944c9f
        R.push(0x0); // 556387: push 0
        R.push(0xae24d0); // 556389: push 0xae24d0
        R.push(0x9870e0); // 55638e: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 556393: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 556398: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 55639b: mov dword ptr [0xb67a34], 0
        pc = 0x5563a5; continue;
      case 0x5563a5:
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 5563a5: mov eax, dword ptr [ebx]
        R.ecx = (((R.eax * 8) | 0)) | 0; // 5563a7: lea ecx, [eax*8]
        R.edx = (((R.eax + R.ebp) | 0)) | 0; // 5563ae: lea edx, [eax + ebp]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 5563b1: sub ecx, eax
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 5563b3: lea eax, [edx + ecx*4]
        R.ecx = (R.m.u32(((R.edi + 0x14) | 0) >>> 0)) | 0; // 5563b6: mov ecx, dword ptr [edi + 0x14]
        R.m.w8(((R.ecx + R.eax) | 0) >>> 0, 0xff); // 5563b9: mov byte ptr [ecx + eax], 0xff
        R.edx = (R.m.u32(((R.edi + 0x14) | 0) >>> 0)) | 0; // 5563bd: mov edx, dword ptr [edi + 0x14]
        R.m.w32(((R.edx + R.eax + 0x1) | 0) >>> 0, 0xffffffff); // 5563c0: mov dword ptr [edx + eax + 1], 0xffffffff
        R.m.w32(((R.esi) | 0) >>> 0, 0xffffffff); // 5563c8: mov dword ptr [esi], 0xffffffff
        pc = 0x5563ce; continue;
      case 0x5563ce:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5563ce: mov eax, dword ptr [esp + 0x10]
        R.ebp = (R.add((R.ebp >>> 0), 0x5, 32)) | 0; // 5563d2: add ebp, 5
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 5563d5: dec eax
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 5563d6: mov dword ptr [esp + 0x10], eax
        if (!R.zf) { pc = 0x5562a6; continue; } // 5563da: jne 0x5562a6
        pc = 0x5563e0; continue;
      case 0x5563e0:
        R.edi = (R.pop()) | 0; // 5563e0: pop edi
        R.esi = (R.pop()) | 0; // 5563e1: pop esi
        R.ebp = (R.pop()) | 0; // 5563e2: pop ebp
        R.ebx = (R.pop()) | 0; // 5563e3: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x208, 32)) | 0; // 5563e4: add esp, 0x208
        return R.ret(3); // 5563ea: ret 0xc
      default: throw new Error(`f_556270: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
