// 0x53b9a0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_53b9a0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x53b9a0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x53b9a0:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 53b9a0: mov eax, dword ptr [esp + 4]
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 53b9a4: sub esp, 0x200
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 53b9aa: test eax, eax
        R.push((R.esi >>> 0)); // 53b9ac: push esi
        R.push((R.edi >>> 0)); // 53b9ad: push edi
        if (!R.zf) { pc = 0x53b9e5; continue; } // 53b9ae: jne 0x53b9e5
        pc = 0x53b9b0; continue;
      case 0x53b9b0:
        R.eax = (((R.esp + 0x8) | 0)) | 0; // 53b9b0: lea eax, [esp + 8]
        R.ecx = (((R.esp + 0x108) | 0)) | 0; // 53b9b4: lea ecx, [esp + 0x108]
        R.push((R.eax >>> 0)); // 53b9bb: push eax
        R.push((R.ecx >>> 0)); // 53b9bc: push ecx
        R.push(0x0); // 53b9bd: push 0
        R.push(0x0); // 53b9bf: push 0
        R.push(0x9b5ac8); // 53b9c1: push 0x9b5ac8
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 53b9c6: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 53b9cb: add esp, 0x14
        R.edx = (((R.esp + 0x8) | 0)) | 0; // 53b9ce: lea edx, [esp + 8]
        R.eax = (((R.esp + 0x108) | 0)) | 0; // 53b9d2: lea eax, [esp + 0x108]
        R.push(0x34be); // 53b9d9: push 0x34be
        R.push((R.edx >>> 0)); // 53b9de: push edx
        R.push((R.eax >>> 0)); // 53b9df: push eax
        pc = 0x53bc87; continue; // 53b9e0: jmp 0x53bc87
      case 0x53b9e5:
        R.edi = (R.m.u32(((R.esp + 0x214) | 0) >>> 0)) | 0; // 53b9e5: mov edi, dword ptr [esp + 0x214]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 53b9ec: test edi, edi
        if (!R.zf) { pc = 0x53ba23; continue; } // 53b9ee: jne 0x53ba23
        pc = 0x53b9f0; continue;
      case 0x53b9f0:
        R.ecx = (((R.esp + 0x108) | 0)) | 0; // 53b9f0: lea ecx, [esp + 0x108]
        R.edx = (((R.esp + 0x8) | 0)) | 0; // 53b9f7: lea edx, [esp + 8]
        R.push((R.ecx >>> 0)); // 53b9fb: push ecx
        R.push((R.edx >>> 0)); // 53b9fc: push edx
        R.push((R.edi >>> 0)); // 53b9fd: push edi
        R.push((R.edi >>> 0)); // 53b9fe: push edi
        R.push(0x9b5ac8); // 53b9ff: push 0x9b5ac8
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 53ba04: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 53ba09: add esp, 0x14
        R.eax = (((R.esp + 0x108) | 0)) | 0; // 53ba0c: lea eax, [esp + 0x108]
        R.ecx = (((R.esp + 0x8) | 0)) | 0; // 53ba13: lea ecx, [esp + 8]
        R.push(0x34c5); // 53ba17: push 0x34c5
        R.push((R.eax >>> 0)); // 53ba1c: push eax
        R.push((R.ecx >>> 0)); // 53ba1d: push ecx
        pc = 0x53bc87; continue; // 53ba1e: jmp 0x53bc87
      case 0x53ba23:
        R.ecx = (((R.m.u8(((R.esp + 0x210) | 0) >>> 0)) << 24 >> 24)) | 0; // 53ba23: movsx ecx, byte ptr [esp + 0x210]
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 53ba2b: dec ecx
        R.sub((R.ecx >>> 0), 0xe, 32); // 53ba2c: cmp ecx, 0xe
        if (!R.cBE) { pc = 0x53bc57; continue; } // 53ba2f: ja 0x53bc57
        pc = 0x53ba35; continue;
      case 0x53ba35:
        pc = [0x53ba3c, 0x53ba5d, 0x53ba5d, 0x53ba5d, 0x53ba97, 0x53ba9f, 0x53ba9f, 0x53baa7, 0x53bae1, 0x53bb1b, 0x53bb49, 0x53bb77, 0x53bbaf, 0x53bc57, 0x53bbef][R.ecx >>> 0]; continue; // 53ba35: jmp dword ptr [ecx*4 + 0x53bcc8]
      case 0x53ba3c:
        R.eax = (R.m.u32(((R.eax + 0xbf) | 0) >>> 0)) | 0; // 53ba3c: mov eax, dword ptr [eax + 0xbf]
        pc = 0x53ba42; continue;
      case 0x53ba42:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 53ba42: test eax, eax
        if (R.zf) { pc = 0x53bc49; continue; } // 53ba44: je 0x53bc49
        pc = 0x53ba4a; continue;
      case 0x53ba4a:
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 53ba4a: cmp eax, edi
        if (R.zf) { pc = 0x53bc49; continue; } // 53ba4c: je 0x53bc49
        pc = 0x53ba52; continue;
      case 0x53ba52:
        R.edi = (R.pop()) | 0; // 53ba52: pop edi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 53ba53: xor eax, eax
        R.esi = (R.pop()) | 0; // 53ba55: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 53ba56: add esp, 0x200
        return R.ret(0); // 53ba5c: ret 
      case 0x53ba5d:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 53ba5d: xor ecx, ecx
        R.edx = (((R.eax + 0xc3) | 0)) | 0; // 53ba5f: lea edx, [eax + 0xc3]
        pc = 0x53ba65; continue;
      case 0x53ba65:
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 53ba65: mov eax, dword ptr [edx]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 53ba67: test eax, eax
        if (R.zf) { pc = 0x53ba83; continue; } // 53ba69: je 0x53ba83
        pc = 0x53ba6b; continue;
      case 0x53ba6b:
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 53ba6b: cmp eax, edi
        if (R.zf) { pc = 0x53ba83; continue; } // 53ba6d: je 0x53ba83
        pc = 0x53ba6f; continue;
      case 0x53ba6f:
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 53ba6f: inc ecx
        R.edx = (R.add((R.edx >>> 0), 0x4, 32)) | 0; // 53ba70: add edx, 4
        R.sub((R.ecx >>> 0), 0x3, 32); // 53ba73: cmp ecx, 3
        if (R.cL) { pc = 0x53ba65; continue; } // 53ba76: jl 0x53ba65
        pc = 0x53ba78; continue;
      case 0x53ba78:
        R.edi = (R.pop()) | 0; // 53ba78: pop edi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 53ba79: xor eax, eax
        R.esi = (R.pop()) | 0; // 53ba7b: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 53ba7c: add esp, 0x200
        return R.ret(0); // 53ba82: ret 
      case 0x53ba83:
        R.sub((R.ecx >>> 0), 0x3, 32); // 53ba83: cmp ecx, 3
        pc = 0x53ba86; continue;
      case 0x53ba86:
        if (R.cL) { pc = 0x53bc49; continue; } // 53ba86: jl 0x53bc49
        pc = 0x53ba8c; continue;
      case 0x53ba8c:
        R.edi = (R.pop()) | 0; // 53ba8c: pop edi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 53ba8d: xor eax, eax
        R.esi = (R.pop()) | 0; // 53ba8f: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 53ba90: add esp, 0x200
        return R.ret(0); // 53ba96: ret 
      case 0x53ba97:
        R.eax = (R.m.u32(((R.eax + 0xcf) | 0) >>> 0)) | 0; // 53ba97: mov eax, dword ptr [eax + 0xcf]
        pc = 0x53ba42; continue; // 53ba9d: jmp 0x53ba42
      case 0x53ba9f:
        R.eax = (R.m.u32(((R.eax + 0xd3) | 0) >>> 0)) | 0; // 53ba9f: mov eax, dword ptr [eax + 0xd3]
        pc = 0x53ba42; continue; // 53baa5: jmp 0x53ba42
      case 0x53baa7:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 53baa7: xor ecx, ecx
        R.edx = (((R.eax + 0x19f) | 0)) | 0; // 53baa9: lea edx, [eax + 0x19f]
        pc = 0x53baaf; continue;
      case 0x53baaf:
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 53baaf: mov eax, dword ptr [edx]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 53bab1: test eax, eax
        if (R.zf) { pc = 0x53bacd; continue; } // 53bab3: je 0x53bacd
        pc = 0x53bab5; continue;
      case 0x53bab5:
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 53bab5: cmp eax, edi
        if (R.zf) { pc = 0x53bacd; continue; } // 53bab7: je 0x53bacd
        pc = 0x53bab9; continue;
      case 0x53bab9:
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 53bab9: inc ecx
        R.edx = (R.add((R.edx >>> 0), 0x4, 32)) | 0; // 53baba: add edx, 4
        R.sub((R.ecx >>> 0), 0x5, 32); // 53babd: cmp ecx, 5
        if (R.cL) { pc = 0x53baaf; continue; } // 53bac0: jl 0x53baaf
        pc = 0x53bac2; continue;
      case 0x53bac2:
        R.edi = (R.pop()) | 0; // 53bac2: pop edi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 53bac3: xor eax, eax
        R.esi = (R.pop()) | 0; // 53bac5: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 53bac6: add esp, 0x200
        return R.ret(0); // 53bacc: ret 
      case 0x53bacd:
        R.sub((R.ecx >>> 0), 0x5, 32); // 53bacd: cmp ecx, 5
        if (R.cL) { pc = 0x53bc49; continue; } // 53bad0: jl 0x53bc49
        pc = 0x53bad6; continue;
      case 0x53bad6:
        R.edi = (R.pop()) | 0; // 53bad6: pop edi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 53bad7: xor eax, eax
        R.esi = (R.pop()) | 0; // 53bad9: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 53bada: add esp, 0x200
        return R.ret(0); // 53bae0: ret 
      case 0x53bae1:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 53bae1: xor ecx, ecx
        R.edx = (((R.eax + 0x1b3) | 0)) | 0; // 53bae3: lea edx, [eax + 0x1b3]
        pc = 0x53bae9; continue;
      case 0x53bae9:
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 53bae9: mov eax, dword ptr [edx]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 53baeb: test eax, eax
        if (R.zf) { pc = 0x53bb07; continue; } // 53baed: je 0x53bb07
        pc = 0x53baef; continue;
      case 0x53baef:
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 53baef: cmp eax, edi
        if (R.zf) { pc = 0x53bb07; continue; } // 53baf1: je 0x53bb07
        pc = 0x53baf3; continue;
      case 0x53baf3:
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 53baf3: inc ecx
        R.edx = (R.add((R.edx >>> 0), 0x4, 32)) | 0; // 53baf4: add edx, 4
        R.sub((R.ecx >>> 0), 0x7, 32); // 53baf7: cmp ecx, 7
        if (R.cL) { pc = 0x53bae9; continue; } // 53bafa: jl 0x53bae9
        pc = 0x53bafc; continue;
      case 0x53bafc:
        R.edi = (R.pop()) | 0; // 53bafc: pop edi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 53bafd: xor eax, eax
        R.esi = (R.pop()) | 0; // 53baff: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 53bb00: add esp, 0x200
        return R.ret(0); // 53bb06: ret 
      case 0x53bb07:
        R.sub((R.ecx >>> 0), 0x7, 32); // 53bb07: cmp ecx, 7
        if (R.cL) { pc = 0x53bc49; continue; } // 53bb0a: jl 0x53bc49
        pc = 0x53bb10; continue;
      case 0x53bb10:
        R.edi = (R.pop()) | 0; // 53bb10: pop edi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 53bb11: xor eax, eax
        R.esi = (R.pop()) | 0; // 53bb13: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 53bb14: add esp, 0x200
        return R.ret(0); // 53bb1a: ret 
      case 0x53bb1b:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 53bb1b: xor ecx, ecx
        R.edx = (((R.eax + 0x1cf) | 0)) | 0; // 53bb1d: lea edx, [eax + 0x1cf]
        pc = 0x53bb23; continue;
      case 0x53bb23:
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 53bb23: mov eax, dword ptr [edx]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 53bb25: test eax, eax
        if (R.zf) { pc = 0x53ba83; continue; } // 53bb27: je 0x53ba83
        pc = 0x53bb2d; continue;
      case 0x53bb2d:
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 53bb2d: cmp eax, edi
        if (R.zf) { pc = 0x53ba83; continue; } // 53bb2f: je 0x53ba83
        pc = 0x53bb35; continue;
      case 0x53bb35:
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 53bb35: inc ecx
        R.edx = (R.add((R.edx >>> 0), 0x4, 32)) | 0; // 53bb36: add edx, 4
        R.sub((R.ecx >>> 0), 0x3, 32); // 53bb39: cmp ecx, 3
        if (R.cL) { pc = 0x53bb23; continue; } // 53bb3c: jl 0x53bb23
        pc = 0x53bb3e; continue;
      case 0x53bb3e:
        R.edi = (R.pop()) | 0; // 53bb3e: pop edi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 53bb3f: xor eax, eax
        R.esi = (R.pop()) | 0; // 53bb41: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 53bb42: add esp, 0x200
        return R.ret(0); // 53bb48: ret 
      case 0x53bb49:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 53bb49: xor ecx, ecx
        R.edx = (((R.eax + 0xd7) | 0)) | 0; // 53bb4b: lea edx, [eax + 0xd7]
        pc = 0x53bb51; continue;
      case 0x53bb51:
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 53bb51: mov eax, dword ptr [edx]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 53bb53: test eax, eax
        if (R.zf) { pc = 0x53bbe7; continue; } // 53bb55: je 0x53bbe7
        pc = 0x53bb5b; continue;
      case 0x53bb5b:
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 53bb5b: cmp eax, edi
        if (R.zf) { pc = 0x53bbe7; continue; } // 53bb5d: je 0x53bbe7
        pc = 0x53bb63; continue;
      case 0x53bb63:
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 53bb63: inc ecx
        R.edx = (R.add((R.edx >>> 0), 0x4, 32)) | 0; // 53bb64: add edx, 4
        R.sub((R.ecx >>> 0), 0x32, 32); // 53bb67: cmp ecx, 0x32
        if (R.cL) { pc = 0x53bb51; continue; } // 53bb6a: jl 0x53bb51
        pc = 0x53bb6c; continue;
      case 0x53bb6c:
        R.edi = (R.pop()) | 0; // 53bb6c: pop edi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 53bb6d: xor eax, eax
        R.esi = (R.pop()) | 0; // 53bb6f: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 53bb70: add esp, 0x200
        return R.ret(0); // 53bb76: ret 
      case 0x53bb77:
        R.ecx = (R.m.u32(((R.eax + 0xcf) | 0) >>> 0)) | 0; // 53bb77: mov ecx, dword ptr [eax + 0xcf]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 53bb7d: test ecx, ecx
        if (R.zf) { pc = 0x53bb89; continue; } // 53bb7f: je 0x53bb89
        pc = 0x53bb81; continue;
      case 0x53bb81:
        R.sub((R.ecx >>> 0), (R.edi >>> 0), 32); // 53bb81: cmp ecx, edi
        if (!R.zf) { pc = 0x53bcba; continue; } // 53bb83: jne 0x53bcba
        pc = 0x53bb89; continue;
      case 0x53bb89:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 53bb89: xor ecx, ecx
        R.edx = (((R.eax + 0xd7) | 0)) | 0; // 53bb8b: lea edx, [eax + 0xd7]
        pc = 0x53bb91; continue;
      case 0x53bb91:
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 53bb91: mov eax, dword ptr [edx]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 53bb93: test eax, eax
        if (R.zf) { pc = 0x53bbe7; continue; } // 53bb95: je 0x53bbe7
        pc = 0x53bb97; continue;
      case 0x53bb97:
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 53bb97: cmp eax, edi
        if (R.zf) { pc = 0x53bbe7; continue; } // 53bb99: je 0x53bbe7
        pc = 0x53bb9b; continue;
      case 0x53bb9b:
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 53bb9b: inc ecx
        R.edx = (R.add((R.edx >>> 0), 0x4, 32)) | 0; // 53bb9c: add edx, 4
        R.sub((R.ecx >>> 0), 0x32, 32); // 53bb9f: cmp ecx, 0x32
        if (R.cL) { pc = 0x53bb91; continue; } // 53bba2: jl 0x53bb91
        pc = 0x53bba4; continue;
      case 0x53bba4:
        R.edi = (R.pop()) | 0; // 53bba4: pop edi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 53bba5: xor eax, eax
        R.esi = (R.pop()) | 0; // 53bba7: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 53bba8: add esp, 0x200
        return R.ret(0); // 53bbae: ret 
      case 0x53bbaf:
        R.ecx = (R.m.u32(((R.eax + 0xd3) | 0) >>> 0)) | 0; // 53bbaf: mov ecx, dword ptr [eax + 0xd3]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 53bbb5: test ecx, ecx
        if (R.zf) { pc = 0x53bbc1; continue; } // 53bbb7: je 0x53bbc1
        pc = 0x53bbb9; continue;
      case 0x53bbb9:
        R.sub((R.ecx >>> 0), (R.edi >>> 0), 32); // 53bbb9: cmp ecx, edi
        if (!R.zf) { pc = 0x53bcba; continue; } // 53bbbb: jne 0x53bcba
        pc = 0x53bbc1; continue;
      case 0x53bbc1:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 53bbc1: xor ecx, ecx
        R.edx = (((R.eax + 0xd7) | 0)) | 0; // 53bbc3: lea edx, [eax + 0xd7]
        pc = 0x53bbc9; continue;
      case 0x53bbc9:
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 53bbc9: mov eax, dword ptr [edx]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 53bbcb: test eax, eax
        if (R.zf) { pc = 0x53bbe7; continue; } // 53bbcd: je 0x53bbe7
        pc = 0x53bbcf; continue;
      case 0x53bbcf:
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 53bbcf: cmp eax, edi
        if (R.zf) { pc = 0x53bbe7; continue; } // 53bbd1: je 0x53bbe7
        pc = 0x53bbd3; continue;
      case 0x53bbd3:
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 53bbd3: inc ecx
        R.edx = (R.add((R.edx >>> 0), 0x4, 32)) | 0; // 53bbd4: add edx, 4
        R.sub((R.ecx >>> 0), 0x32, 32); // 53bbd7: cmp ecx, 0x32
        if (R.cL) { pc = 0x53bbc9; continue; } // 53bbda: jl 0x53bbc9
        pc = 0x53bbdc; continue;
      case 0x53bbdc:
        R.edi = (R.pop()) | 0; // 53bbdc: pop edi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 53bbdd: xor eax, eax
        R.esi = (R.pop()) | 0; // 53bbdf: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 53bbe0: add esp, 0x200
        return R.ret(0); // 53bbe6: ret 
      case 0x53bbe7:
        R.sub((R.ecx >>> 0), 0x32, 32); // 53bbe7: cmp ecx, 0x32
        pc = 0x53ba86; continue; // 53bbea: jmp 0x53ba86
      case 0x53bbef:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 53bbef: xor ecx, ecx
        R.esi = (((R.eax + 0x19f) | 0)) | 0; // 53bbf1: lea esi, [eax + 0x19f]
        pc = 0x53bbf7; continue;
      case 0x53bbf7:
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 53bbf7: mov edx, dword ptr [esi]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 53bbf9: test edx, edx
        if (R.zf) { pc = 0x53bc15; continue; } // 53bbfb: je 0x53bc15
        pc = 0x53bbfd; continue;
      case 0x53bbfd:
        R.sub((R.edx >>> 0), (R.edi >>> 0), 32); // 53bbfd: cmp edx, edi
        if (R.zf) { pc = 0x53bc15; continue; } // 53bbff: je 0x53bc15
        pc = 0x53bc01; continue;
      case 0x53bc01:
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 53bc01: inc ecx
        R.esi = (R.add((R.esi >>> 0), 0x4, 32)) | 0; // 53bc02: add esi, 4
        R.sub((R.ecx >>> 0), 0x5, 32); // 53bc05: cmp ecx, 5
        if (R.cL) { pc = 0x53bbf7; continue; } // 53bc08: jl 0x53bbf7
        pc = 0x53bc0a; continue;
      case 0x53bc0a:
        R.edi = (R.pop()) | 0; // 53bc0a: pop edi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 53bc0b: xor eax, eax
        R.esi = (R.pop()) | 0; // 53bc0d: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 53bc0e: add esp, 0x200
        return R.ret(0); // 53bc14: ret 
      case 0x53bc15:
        R.sub((R.ecx >>> 0), 0x5, 32); // 53bc15: cmp ecx, 5
        if (!R.cL) { pc = 0x53bcba; continue; } // 53bc18: jge 0x53bcba
        pc = 0x53bc1e; continue;
      case 0x53bc1e:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 53bc1e: xor ecx, ecx
        R.edx = (((R.eax + 0xd7) | 0)) | 0; // 53bc20: lea edx, [eax + 0xd7]
        pc = 0x53bc26; continue;
      case 0x53bc26:
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 53bc26: mov eax, dword ptr [edx]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 53bc28: test eax, eax
        if (R.zf) { pc = 0x53bc44; continue; } // 53bc2a: je 0x53bc44
        pc = 0x53bc2c; continue;
      case 0x53bc2c:
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 53bc2c: cmp eax, edi
        if (R.zf) { pc = 0x53bc44; continue; } // 53bc2e: je 0x53bc44
        pc = 0x53bc30; continue;
      case 0x53bc30:
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 53bc30: inc ecx
        R.edx = (R.add((R.edx >>> 0), 0x4, 32)) | 0; // 53bc31: add edx, 4
        R.sub((R.ecx >>> 0), 0x32, 32); // 53bc34: cmp ecx, 0x32
        if (R.cL) { pc = 0x53bc26; continue; } // 53bc37: jl 0x53bc26
        pc = 0x53bc39; continue;
      case 0x53bc39:
        R.edi = (R.pop()) | 0; // 53bc39: pop edi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 53bc3a: xor eax, eax
        R.esi = (R.pop()) | 0; // 53bc3c: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 53bc3d: add esp, 0x200
        return R.ret(0); // 53bc43: ret 
      case 0x53bc44:
        R.sub((R.ecx >>> 0), 0x32, 32); // 53bc44: cmp ecx, 0x32
        if (!R.cL) { pc = 0x53bcba; continue; } // 53bc47: jge 0x53bcba
        pc = 0x53bc49; continue;
      case 0x53bc49:
        R.edi = (R.pop()) | 0; // 53bc49: pop edi
        R.eax = (0x1) | 0; // 53bc4a: mov eax, 1
        R.esi = (R.pop()) | 0; // 53bc4f: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 53bc50: add esp, 0x200
        return R.ret(0); // 53bc56: ret 
      case 0x53bc57:
        R.edx = (((R.esp + 0x108) | 0)) | 0; // 53bc57: lea edx, [esp + 0x108]
        R.eax = (((R.esp + 0x8) | 0)) | 0; // 53bc5e: lea eax, [esp + 8]
        R.push((R.edx >>> 0)); // 53bc62: push edx
        R.push((R.eax >>> 0)); // 53bc63: push eax
        R.push(0x0); // 53bc64: push 0
        R.push(0x0); // 53bc66: push 0
        R.push(0x9b5ac8); // 53bc68: push 0x9b5ac8
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 53bc6d: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 53bc72: add esp, 0x14
        R.ecx = (((R.esp + 0x108) | 0)) | 0; // 53bc75: lea ecx, [esp + 0x108]
        R.edx = (((R.esp + 0x8) | 0)) | 0; // 53bc7c: lea edx, [esp + 8]
        R.push(0x3584); // 53bc80: push 0x3584
        R.push((R.ecx >>> 0)); // 53bc85: push ecx
        R.push((R.edx >>> 0)); // 53bc86: push edx
        pc = 0x53bc87; continue;
      case 0x53bc87:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 53bc87: call 0x90d130
        R.push((R.eax >>> 0)); // 53bc8c: push eax
        R.push(0x9870e8); // 53bc8d: push 0x9870e8
        R.push(0xae24d0); // 53bc92: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 53bc97: call 0x944c9f
        R.push(0x0); // 53bc9c: push 0
        R.push(0xae24d0); // 53bc9e: push 0xae24d0
        R.push(0x9870e0); // 53bca3: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 53bca8: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 53bcad: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 53bcb0: mov dword ptr [0xb67a34], 0
        pc = 0x53bcba; continue;
      case 0x53bcba:
        R.edi = (R.pop()) | 0; // 53bcba: pop edi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 53bcbb: xor eax, eax
        R.esi = (R.pop()) | 0; // 53bcbd: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 53bcbe: add esp, 0x200
        return R.ret(0); // 53bcc4: ret 
      default: throw new Error(`f_53b9a0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
