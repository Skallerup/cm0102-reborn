// 0x6618f0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 54cfb0=0t, 6181d0=4t, 66f4e0=5, 8e8c40=2c
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6618f0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6618f0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x6618f0:
        R.esp = (R.sub((R.esp >>> 0), 0x64, 32)) | 0; // 6618f0: sub esp, 0x64
        R.push((R.esi >>> 0)); // 6618f3: push esi
        R.push((R.edi >>> 0)); // 6618f4: push edi
        R.edi = (R.m.u32(((R.esp + 0x7c) | 0) >>> 0)) | 0; // 6618f5: mov edi, dword ptr [esp + 0x7c]
        R.esi = ((R.ecx >>> 0)) | 0; // 6618f9: mov esi, ecx
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 6618fb: test edi, edi
        if (!R.zf) { pc = 0x661904; continue; } // 6618fd: jne 0x661904
        pc = 0x6618ff; continue;
      case 0x6618ff:
        R.edi = (0xae2c90) | 0; // 6618ff: mov edi, 0xae2c90
        pc = 0x661904; continue;
      case 0x661904:
        R.eax = (R.m.u32(((R.esp + 0x80) | 0) >>> 0)) | 0; // 661904: mov eax, dword ptr [esp + 0x80]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 66190b: test eax, eax
        if (R.zf) { pc = 0x66191e; continue; } // 66190d: je 0x66191e
        pc = 0x66190f; continue;
      case 0x66190f:
        R.ecx = ((R.edi >>> 0)) | 0; // 66190f: mov ecx, edi
        R.call(0x54cfb0, { n: 0, thisEcx: true, calleeClean: false }); // 661911: call 0x54cfb0
        R.sub(((R.eax >>> 0) & 0xff), 0x5, 8); // 661916: cmp al, 5
        if (R.zf) { pc = 0x6619ce; continue; } // 661918: je 0x6619ce
        pc = 0x66191e; continue;
      case 0x66191e:
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 66191e: mov eax, dword ptr [esi + 4]
        R.ecx = ((R.esi >>> 0)) | 0; // 661921: mov ecx, esi
        R.push((R.eax >>> 0)); // 661923: push eax
        R.push((R.edi >>> 0)); // 661924: push edi
        R.call(0x8e8c40, { n: 2, thisEcx: false, calleeClean: true }); // 661925: call 0x8e8c40
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 66192a: test eax, eax
        if (!R.zf) { pc = 0x6619ce; continue; } // 66192c: jne 0x6619ce
        pc = 0x661932; continue;
      case 0x661932:
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 661932: mov ecx, dword ptr [esi + 4]
        R.ecx = (R.add((R.ecx >>> 0), 0xc, 32)) | 0; // 661935: add ecx, 0xc
        R.push((R.ecx >>> 0)); // 661938: push ecx
        R.push((R.edi >>> 0)); // 661939: push edi
        R.ecx = ((R.esi >>> 0)) | 0; // 66193a: mov ecx, esi
        R.call(0x8e8c40, { n: 2, thisEcx: false, calleeClean: true }); // 66193c: call 0x8e8c40
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 661941: test eax, eax
        if (!R.zf) { pc = 0x6619ce; continue; } // 661943: jne 0x6619ce
        pc = 0x661949; continue;
      case 0x661949:
        R.esi = (R.m.u32(((R.esp + 0x78) | 0) >>> 0)) | 0; // 661949: mov esi, dword ptr [esp + 0x78]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 66194d: test esi, esi
        if (R.zf) { pc = 0x6619c4; continue; } // 66194f: je 0x6619c4
        pc = 0x661951; continue;
      case 0x661951:
        R.eax = (R.m.u32(((0x9cf360) | 0) >>> 0)) | 0; // 661951: mov eax, dword ptr [0x9cf360]
        R.push(0xa); // 661956: push 0xa
        R.edx = (((R.esp + 0xc) | 0)) | 0; // 661958: lea edx, [esp + 0xc]
        R.push(0x64); // 66195c: push 0x64
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 66195e: lea ecx, [eax + eax*8]
        R.push((R.edx >>> 0)); // 661961: push edx
        R.edx = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 661962: mov edx, dword ptr [0xae23a8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 661968: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 66196b: add ecx, eax
        R.eax = (((R.edx + R.ecx * 2) | 0)) | 0; // 66196d: lea eax, [edx + ecx*2]
        R.push((R.eax >>> 0)); // 661970: push eax
        R.call(0x6181d0, { n: 4, thisEcx: true, calleeClean: false }); // 661971: call 0x6181d0
        R.ecx = (R.m.u32(((R.esp + 0x84) | 0) >>> 0)) | 0; // 661976: mov ecx, dword ptr [esp + 0x84]
        R.edx = (R.m.u32(((R.esp + 0x80) | 0) >>> 0)) | 0; // 66197d: mov edx, dword ptr [esp + 0x80]
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 661984: add esp, 0x10
        R.sub((R.edx >>> 0), R.m.u32(((R.ecx + 0x39) | 0) >>> 0), 32); // 661987: cmp edx, dword ptr [ecx + 0x39]
        if (!R.zf) { pc = 0x6619ad; continue; } // 66198a: jne 0x6619ad
        pc = 0x66198c; continue;
      case 0x66198c:
        R.eax = (((R.esp + 0x8) | 0)) | 0; // 66198c: lea eax, [esp + 8]
        R.push((R.eax >>> 0)); // 661990: push eax
        R.push(0x64); // 661991: push 0x64
        R.push(0x64); // 661993: push 0x64
        R.push(0x9cd030); // 661995: push 0x9cd030
        R.push((R.esi >>> 0)); // 66199a: push esi
        R.call(0x66f4e0, { n: 5, thisEcx: false, calleeClean: false }); // 66199b: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 6619a0: add esp, 0x14
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6619a3: xor eax, eax
        R.edi = (R.pop()) | 0; // 6619a5: pop edi
        R.esi = (R.pop()) | 0; // 6619a6: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x64, 32)) | 0; // 6619a7: add esp, 0x64
        return R.ret(5); // 6619aa: ret 0x14
      case 0x6619ad:
        R.ecx = (((R.esp + 0x8) | 0)) | 0; // 6619ad: lea ecx, [esp + 8]
        R.push((R.ecx >>> 0)); // 6619b1: push ecx
        R.push(0x64); // 6619b2: push 0x64
        R.push(0x64); // 6619b4: push 0x64
        R.push(0x9ccfbc); // 6619b6: push 0x9ccfbc
        R.push((R.esi >>> 0)); // 6619bb: push esi
        R.call(0x66f4e0, { n: 5, thisEcx: false, calleeClean: false }); // 6619bc: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 6619c1: add esp, 0x14
        pc = 0x6619c4; continue;
      case 0x6619c4:
        R.edi = (R.pop()) | 0; // 6619c4: pop edi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6619c5: xor eax, eax
        R.esi = (R.pop()) | 0; // 6619c7: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x64, 32)) | 0; // 6619c8: add esp, 0x64
        return R.ret(5); // 6619cb: ret 0x14
      case 0x6619ce:
        R.edi = (R.pop()) | 0; // 6619ce: pop edi
        R.eax = (0x1) | 0; // 6619cf: mov eax, 1
        R.esi = (R.pop()) | 0; // 6619d4: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x64, 32)) | 0; // 6619d5: add esp, 0x64
        return R.ret(5); // 6619d8: ret 0x14
      default: throw new Error(`f_6618f0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
