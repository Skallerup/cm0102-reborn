// 0x54d3b0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 66f4e0=2
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_54d3b0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x54d3b0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x54d3b0:
        R.eax = (((R.m.u8(((R.esp + 0x4) | 0) >>> 0)) << 24 >> 24)) | 0; // 54d3b0: movsx eax, byte ptr [esp + 4]
        R.sub((R.eax >>> 0), 0xb, 32); // 54d3b5: cmp eax, 0xb
        if (!R.cBE) { pc = 0x54d4ea; continue; } // 54d3b8: ja 0x54d4ea
        pc = 0x54d3be; continue;
      case 0x54d3be:
        pc = [0x54d3c5, 0x54d3dd, 0x54d3f5, 0x54d40d, 0x54d425, 0x54d442, 0x54d45a, 0x54d472, 0x54d48a, 0x54d4a2, 0x54d4ba, 0x54d4d2][R.eax >>> 0]; continue; // 54d3be: jmp dword ptr [eax*4 + 0x54d51c]
      case 0x54d3c5:
        R.push(0x9b8db8); // 54d3c5: push 0x9b8db8
        R.push(0xae2450); // 54d3ca: push 0xae2450
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 54d3cf: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 54d3d4: add esp, 8
        R.eax = (0xae2450) | 0; // 54d3d7: mov eax, 0xae2450
        return R.ret(0); // 54d3dc: ret 
      case 0x54d3dd:
        R.push(0x9b8dac); // 54d3dd: push 0x9b8dac
        R.push(0xae2450); // 54d3e2: push 0xae2450
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 54d3e7: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 54d3ec: add esp, 8
        R.eax = (0xae2450) | 0; // 54d3ef: mov eax, 0xae2450
        return R.ret(0); // 54d3f4: ret 
      case 0x54d3f5:
        R.push(0x9b8da4); // 54d3f5: push 0x9b8da4
        R.push(0xae2450); // 54d3fa: push 0xae2450
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 54d3ff: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 54d404: add esp, 8
        R.eax = (0xae2450) | 0; // 54d407: mov eax, 0xae2450
        return R.ret(0); // 54d40c: ret 
      case 0x54d40d:
        R.push(0x9b8d9c); // 54d40d: push 0x9b8d9c
        R.push(0xae2450); // 54d412: push 0xae2450
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 54d417: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 54d41c: add esp, 8
        R.eax = (0xae2450) | 0; // 54d41f: mov eax, 0xae2450
        return R.ret(0); // 54d424: ret 
      case 0x54d425:
        R.push(0xad9c64); // 54d425: push 0xad9c64
        R.push(0x9b8d74); // 54d42a: push 0x9b8d74
        R.push(0xae2450); // 54d42f: push 0xae2450
        R.call(0x66f4e0, { n: 3, thisEcx: false, calleeClean: false }); // 54d434: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 54d439: add esp, 0xc
        R.eax = (0xae2450) | 0; // 54d43c: mov eax, 0xae2450
        return R.ret(0); // 54d441: ret 
      case 0x54d442:
        R.push(0x9b8d6c); // 54d442: push 0x9b8d6c
        R.push(0xae2450); // 54d447: push 0xae2450
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 54d44c: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 54d451: add esp, 8
        R.eax = (0xae2450) | 0; // 54d454: mov eax, 0xae2450
        return R.ret(0); // 54d459: ret 
      case 0x54d45a:
        R.push(0x9b8d64); // 54d45a: push 0x9b8d64
        R.push(0xae2450); // 54d45f: push 0xae2450
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 54d464: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 54d469: add esp, 8
        R.eax = (0xae2450) | 0; // 54d46c: mov eax, 0xae2450
        return R.ret(0); // 54d471: ret 
      case 0x54d472:
        R.push(0x9b8d5c); // 54d472: push 0x9b8d5c
        R.push(0xae2450); // 54d477: push 0xae2450
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 54d47c: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 54d481: add esp, 8
        R.eax = (0xae2450) | 0; // 54d484: mov eax, 0xae2450
        return R.ret(0); // 54d489: ret 
      case 0x54d48a:
        R.push(0x9b8d50); // 54d48a: push 0x9b8d50
        R.push(0xae2450); // 54d48f: push 0xae2450
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 54d494: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 54d499: add esp, 8
        R.eax = (0xae2450) | 0; // 54d49c: mov eax, 0xae2450
        return R.ret(0); // 54d4a1: ret 
      case 0x54d4a2:
        R.push(0x9b8d48); // 54d4a2: push 0x9b8d48
        R.push(0xae2450); // 54d4a7: push 0xae2450
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 54d4ac: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 54d4b1: add esp, 8
        R.eax = (0xae2450) | 0; // 54d4b4: mov eax, 0xae2450
        return R.ret(0); // 54d4b9: ret 
      case 0x54d4ba:
        R.push(0x9b8d3c); // 54d4ba: push 0x9b8d3c
        R.push(0xae2450); // 54d4bf: push 0xae2450
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 54d4c4: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 54d4c9: add esp, 8
        R.eax = (0xae2450) | 0; // 54d4cc: mov eax, 0xae2450
        return R.ret(0); // 54d4d1: ret 
      case 0x54d4d2:
        R.push(0x9b8d30); // 54d4d2: push 0x9b8d30
        R.push(0xae2450); // 54d4d7: push 0xae2450
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 54d4dc: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 54d4e1: add esp, 8
        R.eax = (0xae2450) | 0; // 54d4e4: mov eax, 0xae2450
        return R.ret(0); // 54d4e9: ret 
      case 0x54d4ea:
        R.push((R.esi >>> 0)); // 54d4ea: push esi
        R.push((R.edi >>> 0)); // 54d4eb: push edi
        R.edi = (0xad9c64) | 0; // 54d4ec: mov edi, 0xad9c64
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 54d4f1: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 54d4f4: xor eax, eax
        R.str('repne scasb'); // 54d4f6: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 54d4f8: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 54d4fa: sub edi, ecx
        R.eax = ((R.ecx >>> 0)) | 0; // 54d4fc: mov eax, ecx
        R.esi = ((R.edi >>> 0)) | 0; // 54d4fe: mov esi, edi
        R.edi = (0xae2450) | 0; // 54d500: mov edi, 0xae2450
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 54d505: shr ecx, 2
        R.str('rep movsd'); // 54d508: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.eax >>> 0)) | 0; // 54d50a: mov ecx, eax
        R.eax = (0xae2450) | 0; // 54d50c: mov eax, 0xae2450
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 54d511: and ecx, 3
        R.str('rep movsb'); // 54d514: rep movsb byte ptr es:[edi], byte ptr [esi]
        R.edi = (R.pop()) | 0; // 54d516: pop edi
        R.esi = (R.pop()) | 0; // 54d517: pop esi
        return R.ret(0); // 54d518: ret 
      default: throw new Error(`f_54d3b0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
