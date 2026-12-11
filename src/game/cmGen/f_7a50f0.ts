// 0x7a50f0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 545880=1t, 946fa0=3
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7a50f0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7a50f0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x7a50f0:
        R.push((R.ebx >>> 0)); // 7a50f0: push ebx
        R.ebx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 7a50f1: mov ebx, dword ptr [esp + 0x14]
        R.push((R.ebp >>> 0)); // 7a50f5: push ebp
        R.push((R.esi >>> 0)); // 7a50f6: push esi
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 7a50f7: test ebx, ebx
        R.push((R.edi >>> 0)); // 7a50f9: push edi
        if (R.zf) { pc = 0x7a52e1; continue; } // 7a50fa: je 0x7a52e1
        pc = 0x7a5100; continue;
      case 0x7a5100:
        R.sub(R.m.u8(((R.ebx) | 0) >>> 0), 0x0, 8); // 7a5100: cmp byte ptr [ebx], 0
        if (R.zf) { pc = 0x7a52e1; continue; } // 7a5103: je 0x7a52e1
        pc = 0x7a5109; continue;
      case 0x7a5109:
        R.eax = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 7a5109: mov eax, dword ptr [0xae235c]
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 7a510e: xor esi, esi
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a5110: test eax, eax
        if (R.cLE) { pc = 0x7a5147; continue; } // 7a5112: jle 0x7a5147
        pc = 0x7a5114; continue;
      case 0x7a5114:
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 7a5114: xor edi, edi
        pc = 0x7a5116; continue;
      case 0x7a5116:
        R.eax = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 7a5116: mov eax, dword ptr [0xae23b4]
        R.push(0x33); // 7a511b: push 0x33
        R.push((R.ebx >>> 0)); // 7a511d: push ebx
        R.ecx = (((R.edi + R.eax) | 0)) | 0; // 7a511e: lea ecx, [edi + eax]
        R.push((R.ecx >>> 0)); // 7a5121: push ecx
        R.call(0x545880, { n: 1, thisEcx: true, calleeClean: false }); // 7a5122: call 0x545880
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7a5127: add esp, 4
        R.push((R.eax >>> 0)); // 7a512a: push eax
        R.call(0x946fa0, { n: 3, thisEcx: false, calleeClean: false }); // 7a512b: call 0x946fa0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7a5130: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a5133: test eax, eax
        if (R.zf) { pc = 0x7a514e; continue; } // 7a5135: je 0x7a514e
        pc = 0x7a5137; continue;
      case 0x7a5137:
        R.eax = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 7a5137: mov eax, dword ptr [0xae235c]
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 7a513c: inc esi
        R.edi = (R.add((R.edi >>> 0), 0x245, 32)) | 0; // 7a513d: add edi, 0x245
        R.sub((R.esi >>> 0), (R.eax >>> 0), 32); // 7a5143: cmp esi, eax
        if (R.cL) { pc = 0x7a5116; continue; } // 7a5145: jl 0x7a5116
        pc = 0x7a5147; continue;
      case 0x7a5147:
        R.edi = (R.pop()) | 0; // 7a5147: pop edi
        R.esi = (R.pop()) | 0; // 7a5148: pop esi
        R.ebp = (R.pop()) | 0; // 7a5149: pop ebp
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 7a514a: xor eax, eax
        R.ebx = (R.pop()) | 0; // 7a514c: pop ebx
        return R.ret(0); // 7a514d: ret 
      case 0x7a514e:
        R.eax = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 7a514e: mov eax, dword ptr [0xae23b4]
        R.edx = (((R.esi + R.esi * 8) | 0)) | 0; // 7a5153: lea edx, [esi + esi*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 7a5156: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.esi >>> 0), 32)) | 0; // 7a5159: add edx, esi
        R.eax = (R.add((R.eax >>> 0), (R.esi >>> 0), 32)) | 0; // 7a515b: add eax, esi
        R.ebx = (((R.eax + R.edx * 4) | 0)) | 0; // 7a515d: lea ebx, [eax + edx*4]
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 7a5160: test ebx, ebx
        if (R.zf) { pc = 0x7a5147; continue; } // 7a5162: je 0x7a5147
        pc = 0x7a5164; continue;
      case 0x7a5164:
        R.sub(R.m.u8(((R.esp + 0x24) | 0) >>> 0), 0x1, 8); // 7a5164: cmp byte ptr [esp + 0x24], 1
        if (!R.zf) { pc = 0x7a525c; continue; } // 7a5169: jne 0x7a525c
        pc = 0x7a516f; continue;
      case 0x7a516f:
        R.ebp = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 7a516f: mov ebp, dword ptr [esp + 0x14]
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 7a5173: xor edi, edi
        R.esi = (((R.ebx + 0xd7) | 0)) | 0; // 7a5175: lea esi, [ebx + 0xd7]
        pc = 0x7a517b; continue;
      case 0x7a517b:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 7a517b: mov eax, dword ptr [esi]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a517d: test eax, eax
        if (R.zf) { pc = 0x7a51da; continue; } // 7a517f: je 0x7a51da
        pc = 0x7a5181; continue;
      case 0x7a5181:
        R.sub(R.m.u8(((R.ebp) | 0) >>> 0), 0x0, 8); // 7a5181: cmp byte ptr [ebp], 0
        if (R.zf) { pc = 0x7a519a; continue; } // 7a5185: je 0x7a519a
        pc = 0x7a5187; continue;
      case 0x7a5187:
        R.ecx = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 7a5187: mov ecx, dword ptr [eax + 4]
        R.push(0x1a); // 7a518a: push 0x1a
        R.push((R.ebp >>> 0)); // 7a518c: push ebp
        R.push((R.ecx >>> 0)); // 7a518d: push ecx
        R.call(0x946fa0, { n: 3, thisEcx: false, calleeClean: false }); // 7a518e: call 0x946fa0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7a5193: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a5196: test eax, eax
        if (!R.zf) { pc = 0x7a51da; continue; } // 7a5198: jne 0x7a51da
        pc = 0x7a519a; continue;
      case 0x7a519a:
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 7a519a: mov eax, dword ptr [esp + 0x1c]
        R.sub(R.m.u8(((R.eax) | 0) >>> 0), 0x0, 8); // 7a519e: cmp byte ptr [eax], 0
        if (R.zf) { pc = 0x7a51b8; continue; } // 7a51a1: je 0x7a51b8
        pc = 0x7a51a3; continue;
      case 0x7a51a3:
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 7a51a3: mov edx, dword ptr [esi]
        R.push(0x1a); // 7a51a5: push 0x1a
        R.push((R.eax >>> 0)); // 7a51a7: push eax
        R.eax = (R.m.u32(((R.edx + 0x8) | 0) >>> 0)) | 0; // 7a51a8: mov eax, dword ptr [edx + 8]
        R.push((R.eax >>> 0)); // 7a51ab: push eax
        R.call(0x946fa0, { n: 3, thisEcx: false, calleeClean: false }); // 7a51ac: call 0x946fa0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7a51b1: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a51b4: test eax, eax
        if (!R.zf) { pc = 0x7a51da; continue; } // 7a51b6: jne 0x7a51da
        pc = 0x7a51b8; continue;
      case 0x7a51b8:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 7a51b8: mov eax, dword ptr [esp + 0x18]
        R.sub(R.m.u8(((R.eax) | 0) >>> 0), 0x0, 8); // 7a51bc: cmp byte ptr [eax], 0
        if (R.zf) { pc = 0x7a5250; continue; } // 7a51bf: je 0x7a5250
        pc = 0x7a51c5; continue;
      case 0x7a51c5:
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 7a51c5: mov ecx, dword ptr [esi]
        R.push(0x1a); // 7a51c7: push 0x1a
        R.push((R.eax >>> 0)); // 7a51c9: push eax
        R.edx = (R.m.u32(((R.ecx + 0xc) | 0) >>> 0)) | 0; // 7a51ca: mov edx, dword ptr [ecx + 0xc]
        R.push((R.edx >>> 0)); // 7a51cd: push edx
        R.call(0x946fa0, { n: 3, thisEcx: false, calleeClean: false }); // 7a51ce: call 0x946fa0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7a51d3: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a51d6: test eax, eax
        if (R.zf) { pc = 0x7a5250; continue; } // 7a51d8: je 0x7a5250
        pc = 0x7a51da; continue;
      case 0x7a51da:
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 7a51da: inc edi
        R.esi = (R.add((R.esi >>> 0), 0x4, 32)) | 0; // 7a51db: add esi, 4
        R.sub((R.edi >>> 0), 0x32, 32); // 7a51de: cmp edi, 0x32
        if (R.cL) { pc = 0x7a517b; continue; } // 7a51e1: jl 0x7a517b
        pc = 0x7a51e3; continue;
      case 0x7a51e3:
        R.eax = (R.m.u32(((R.ebx + 0xcf) | 0) >>> 0)) | 0; // 7a51e3: mov eax, dword ptr [ebx + 0xcf]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a51e9: test eax, eax
        if (R.zf) { pc = 0x7a5147; continue; } // 7a51eb: je 0x7a5147
        pc = 0x7a51f1; continue;
      case 0x7a51f1:
        R.sub(R.m.u8(((R.ebp) | 0) >>> 0), 0x0, 8); // 7a51f1: cmp byte ptr [ebp], 0
        if (R.zf) { pc = 0x7a520e; continue; } // 7a51f5: je 0x7a520e
        pc = 0x7a51f7; continue;
      case 0x7a51f7:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 7a51f7: mov eax, dword ptr [eax + 4]
        R.push(0x1a); // 7a51fa: push 0x1a
        R.push((R.ebp >>> 0)); // 7a51fc: push ebp
        R.push((R.eax >>> 0)); // 7a51fd: push eax
        R.call(0x946fa0, { n: 3, thisEcx: false, calleeClean: false }); // 7a51fe: call 0x946fa0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7a5203: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a5206: test eax, eax
        if (!R.zf) { pc = 0x7a5147; continue; } // 7a5208: jne 0x7a5147
        pc = 0x7a520e; continue;
      case 0x7a520e:
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 7a520e: mov eax, dword ptr [esp + 0x1c]
        R.sub(R.m.u8(((R.eax) | 0) >>> 0), 0x0, 8); // 7a5212: cmp byte ptr [eax], 0
        if (R.zf) { pc = 0x7a5234; continue; } // 7a5215: je 0x7a5234
        pc = 0x7a5217; continue;
      case 0x7a5217:
        R.ecx = (R.m.u32(((R.ebx + 0xcf) | 0) >>> 0)) | 0; // 7a5217: mov ecx, dword ptr [ebx + 0xcf]
        R.push(0x1a); // 7a521d: push 0x1a
        R.push((R.eax >>> 0)); // 7a521f: push eax
        R.edx = (R.m.u32(((R.ecx + 0x8) | 0) >>> 0)) | 0; // 7a5220: mov edx, dword ptr [ecx + 8]
        R.push((R.edx >>> 0)); // 7a5223: push edx
        R.call(0x946fa0, { n: 3, thisEcx: false, calleeClean: false }); // 7a5224: call 0x946fa0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7a5229: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a522c: test eax, eax
        if (!R.zf) { pc = 0x7a5147; continue; } // 7a522e: jne 0x7a5147
        pc = 0x7a5234; continue;
      case 0x7a5234:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 7a5234: mov eax, dword ptr [esp + 0x18]
        R.sub(R.m.u8(((R.eax) | 0) >>> 0), 0x0, 8); // 7a5238: cmp byte ptr [eax], 0
        if (R.zf) { pc = 0x7a52d6; continue; } // 7a523b: je 0x7a52d6
        pc = 0x7a5241; continue;
      case 0x7a5241:
        R.push(0x1a); // 7a5241: push 0x1a
        R.push((R.eax >>> 0)); // 7a5243: push eax
        R.eax = (R.m.u32(((R.ebx + 0xcf) | 0) >>> 0)) | 0; // 7a5244: mov eax, dword ptr [ebx + 0xcf]
        R.ecx = (R.m.u32(((R.eax + 0xc) | 0) >>> 0)) | 0; // 7a524a: mov ecx, dword ptr [eax + 0xc]
        R.push((R.ecx >>> 0)); // 7a524d: push ecx
        pc = 0x7a52c6; continue; // 7a524e: jmp 0x7a52c6
      case 0x7a5250:
        R.eax = (R.m.u32(((R.ebx + R.edi * 4 + 0xd7) | 0) >>> 0)) | 0; // 7a5250: mov eax, dword ptr [ebx + edi*4 + 0xd7]
        R.edi = (R.pop()) | 0; // 7a5257: pop edi
        R.esi = (R.pop()) | 0; // 7a5258: pop esi
        R.ebp = (R.pop()) | 0; // 7a5259: pop ebp
        R.ebx = (R.pop()) | 0; // 7a525a: pop ebx
        return R.ret(0); // 7a525b: ret 
      case 0x7a525c:
        R.eax = (R.m.u32(((R.ebx + 0xcf) | 0) >>> 0)) | 0; // 7a525c: mov eax, dword ptr [ebx + 0xcf]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a5262: test eax, eax
        if (R.zf) { pc = 0x7a5147; continue; } // 7a5264: je 0x7a5147
        pc = 0x7a526a; continue;
      case 0x7a526a:
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 7a526a: mov ecx, dword ptr [esp + 0x14]
        R.sub(R.m.u8(((R.ecx) | 0) >>> 0), 0x0, 8); // 7a526e: cmp byte ptr [ecx], 0
        if (R.zf) { pc = 0x7a528a; continue; } // 7a5271: je 0x7a528a
        pc = 0x7a5273; continue;
      case 0x7a5273:
        R.edx = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 7a5273: mov edx, dword ptr [eax + 4]
        R.push(0x1a); // 7a5276: push 0x1a
        R.push((R.ecx >>> 0)); // 7a5278: push ecx
        R.push((R.edx >>> 0)); // 7a5279: push edx
        R.call(0x946fa0, { n: 3, thisEcx: false, calleeClean: false }); // 7a527a: call 0x946fa0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7a527f: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a5282: test eax, eax
        if (!R.zf) { pc = 0x7a5147; continue; } // 7a5284: jne 0x7a5147
        pc = 0x7a528a; continue;
      case 0x7a528a:
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 7a528a: mov eax, dword ptr [esp + 0x1c]
        R.sub(R.m.u8(((R.eax) | 0) >>> 0), 0x0, 8); // 7a528e: cmp byte ptr [eax], 0
        if (R.zf) { pc = 0x7a52b0; continue; } // 7a5291: je 0x7a52b0
        pc = 0x7a5293; continue;
      case 0x7a5293:
        R.push(0x1a); // 7a5293: push 0x1a
        R.push((R.eax >>> 0)); // 7a5295: push eax
        R.eax = (R.m.u32(((R.ebx + 0xcf) | 0) >>> 0)) | 0; // 7a5296: mov eax, dword ptr [ebx + 0xcf]
        R.ecx = (R.m.u32(((R.eax + 0x8) | 0) >>> 0)) | 0; // 7a529c: mov ecx, dword ptr [eax + 8]
        R.push((R.ecx >>> 0)); // 7a529f: push ecx
        R.call(0x946fa0, { n: 3, thisEcx: false, calleeClean: false }); // 7a52a0: call 0x946fa0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7a52a5: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a52a8: test eax, eax
        if (!R.zf) { pc = 0x7a5147; continue; } // 7a52aa: jne 0x7a5147
        pc = 0x7a52b0; continue;
      case 0x7a52b0:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 7a52b0: mov eax, dword ptr [esp + 0x18]
        R.sub(R.m.u8(((R.eax) | 0) >>> 0), 0x0, 8); // 7a52b4: cmp byte ptr [eax], 0
        if (R.zf) { pc = 0x7a52d6; continue; } // 7a52b7: je 0x7a52d6
        pc = 0x7a52b9; continue;
      case 0x7a52b9:
        R.edx = (R.m.u32(((R.ebx + 0xcf) | 0) >>> 0)) | 0; // 7a52b9: mov edx, dword ptr [ebx + 0xcf]
        R.push(0x1a); // 7a52bf: push 0x1a
        R.push((R.eax >>> 0)); // 7a52c1: push eax
        R.eax = (R.m.u32(((R.edx + 0xc) | 0) >>> 0)) | 0; // 7a52c2: mov eax, dword ptr [edx + 0xc]
        R.push((R.eax >>> 0)); // 7a52c5: push eax
        pc = 0x7a52c6; continue;
      case 0x7a52c6:
        R.call(0x946fa0, { n: 3, thisEcx: false, calleeClean: false }); // 7a52c6: call 0x946fa0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7a52cb: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a52ce: test eax, eax
        if (!R.zf) { pc = 0x7a5147; continue; } // 7a52d0: jne 0x7a5147
        pc = 0x7a52d6; continue;
      case 0x7a52d6:
        R.eax = (R.m.u32(((R.ebx + 0xcf) | 0) >>> 0)) | 0; // 7a52d6: mov eax, dword ptr [ebx + 0xcf]
        R.edi = (R.pop()) | 0; // 7a52dc: pop edi
        R.esi = (R.pop()) | 0; // 7a52dd: pop esi
        R.ebp = (R.pop()) | 0; // 7a52de: pop ebp
        R.ebx = (R.pop()) | 0; // 7a52df: pop ebx
        return R.ret(0); // 7a52e0: ret 
      case 0x7a52e1:
        R.eax = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 7a52e1: mov eax, dword ptr [0xae2364]
        R.esi = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 7a52e6: mov esi, dword ptr [0xae23bc]
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 7a52ec: xor edi, edi
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a52ee: test eax, eax
        if (R.cLE) { pc = 0x7a5147; continue; } // 7a52f0: jle 0x7a5147
        pc = 0x7a52f6; continue;
      case 0x7a52f6:
        R.ebx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 7a52f6: mov ebx, dword ptr [esp + 0x1c]
        R.ebp = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 7a52fa: mov ebp, dword ptr [esp + 0x18]
        pc = 0x7a52fe; continue;
      case 0x7a52fe:
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 7a52fe: mov ecx, dword ptr [esp + 0x14]
        R.sub(R.m.u8(((R.ecx) | 0) >>> 0), 0x0, 8); // 7a5302: cmp byte ptr [ecx], 0
        if (R.zf) { pc = 0x7a531e; continue; } // 7a5305: je 0x7a531e
        pc = 0x7a5307; continue;
      case 0x7a5307:
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 7a5307: mov eax, dword ptr [esi + 4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a530a: test eax, eax
        if (R.zf) { pc = 0x7a531e; continue; } // 7a530c: je 0x7a531e
        pc = 0x7a530e; continue;
      case 0x7a530e:
        R.push(0x1a); // 7a530e: push 0x1a
        R.push((R.ecx >>> 0)); // 7a5310: push ecx
        R.push((R.eax >>> 0)); // 7a5311: push eax
        R.call(0x946fa0, { n: 3, thisEcx: false, calleeClean: false }); // 7a5312: call 0x946fa0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7a5317: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a531a: test eax, eax
        if (!R.zf) { pc = 0x7a5357; continue; } // 7a531c: jne 0x7a5357
        pc = 0x7a531e; continue;
      case 0x7a531e:
        R.sub(R.m.u8(((R.ebx) | 0) >>> 0), 0x0, 8); // 7a531e: cmp byte ptr [ebx], 0
        if (R.zf) { pc = 0x7a533a; continue; } // 7a5321: je 0x7a533a
        pc = 0x7a5323; continue;
      case 0x7a5323:
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 7a5323: mov eax, dword ptr [esi + 8]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a5326: test eax, eax
        if (R.zf) { pc = 0x7a533a; continue; } // 7a5328: je 0x7a533a
        pc = 0x7a532a; continue;
      case 0x7a532a:
        R.push(0x1a); // 7a532a: push 0x1a
        R.push((R.ebx >>> 0)); // 7a532c: push ebx
        R.push((R.eax >>> 0)); // 7a532d: push eax
        R.call(0x946fa0, { n: 3, thisEcx: false, calleeClean: false }); // 7a532e: call 0x946fa0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7a5333: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a5336: test eax, eax
        if (!R.zf) { pc = 0x7a5357; continue; } // 7a5338: jne 0x7a5357
        pc = 0x7a533a; continue;
      case 0x7a533a:
        R.sub(R.m.u8(((R.ebp) | 0) >>> 0), 0x0, 8); // 7a533a: cmp byte ptr [ebp], 0
        if (R.zf) { pc = 0x7a536b; continue; } // 7a533e: je 0x7a536b
        pc = 0x7a5340; continue;
      case 0x7a5340:
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 7a5340: mov eax, dword ptr [esi + 0xc]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a5343: test eax, eax
        if (R.zf) { pc = 0x7a536b; continue; } // 7a5345: je 0x7a536b
        pc = 0x7a5347; continue;
      case 0x7a5347:
        R.push(0x1a); // 7a5347: push 0x1a
        R.push((R.ebp >>> 0)); // 7a5349: push ebp
        R.push((R.eax >>> 0)); // 7a534a: push eax
        R.call(0x946fa0, { n: 3, thisEcx: false, calleeClean: false }); // 7a534b: call 0x946fa0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7a5350: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a5353: test eax, eax
        if (R.zf) { pc = 0x7a536b; continue; } // 7a5355: je 0x7a536b
        pc = 0x7a5357; continue;
      case 0x7a5357:
        R.eax = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 7a5357: mov eax, dword ptr [0xae2364]
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 7a535c: inc edi
        R.esi = (R.add((R.esi >>> 0), 0x6e, 32)) | 0; // 7a535d: add esi, 0x6e
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 7a5360: cmp edi, eax
        if (R.cL) { pc = 0x7a52fe; continue; } // 7a5362: jl 0x7a52fe
        pc = 0x7a5364; continue;
      case 0x7a5364:
        R.edi = (R.pop()) | 0; // 7a5364: pop edi
        R.esi = (R.pop()) | 0; // 7a5365: pop esi
        R.ebp = (R.pop()) | 0; // 7a5366: pop ebp
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 7a5367: xor eax, eax
        R.ebx = (R.pop()) | 0; // 7a5369: pop ebx
        return R.ret(0); // 7a536a: ret 
      case 0x7a536b:
        R.eax = ((R.esi >>> 0)) | 0; // 7a536b: mov eax, esi
        R.edi = (R.pop()) | 0; // 7a536d: pop edi
        R.esi = (R.pop()) | 0; // 7a536e: pop esi
        R.ebp = (R.pop()) | 0; // 7a536f: pop ebp
        R.ebx = (R.pop()) | 0; // 7a5370: pop ebx
        return R.ret(0); // 7a5371: ret 
      default: throw new Error(`f_7a50f0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
