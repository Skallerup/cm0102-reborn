// 0x4528d0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 452fe0=1, 5a8f60=0, 5cc7d0=0, 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t, 945667=2t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_4528d0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x4528d0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x4528d0:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 4528d0: mov eax, dword ptr [esp + 4]
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 4528d4: sub esp, 0x200
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4528da: test eax, eax
        R.push((R.esi >>> 0)); // 4528dc: push esi
        R.push((R.edi >>> 0)); // 4528dd: push edi
        R.esi = ((R.ecx >>> 0)) | 0; // 4528de: mov esi, ecx
        if (!R.zf) { pc = 0x452952; continue; } // 4528e0: jne 0x452952
        pc = 0x4528e2; continue;
      case 0x4528e2:
        R.eax = (((R.esp + 0x8) | 0)) | 0; // 4528e2: lea eax, [esp + 8]
        R.ecx = (((R.esp + 0x108) | 0)) | 0; // 4528e6: lea ecx, [esp + 0x108]
        R.push((R.eax >>> 0)); // 4528ed: push eax
        R.push((R.ecx >>> 0)); // 4528ee: push ecx
        R.push(0x0); // 4528ef: push 0
        R.push(0x0); // 4528f1: push 0
        R.push(0x98b6a0); // 4528f3: push 0x98b6a0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 4528f8: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 4528fd: add esp, 0x14
        R.edx = (((R.esp + 0x8) | 0)) | 0; // 452900: lea edx, [esp + 8]
        R.eax = (((R.esp + 0x108) | 0)) | 0; // 452904: lea eax, [esp + 0x108]
        R.push(0x16b5); // 45290b: push 0x16b5
        R.push((R.edx >>> 0)); // 452910: push edx
        R.push((R.eax >>> 0)); // 452911: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 452912: call 0x90d130
        R.push((R.eax >>> 0)); // 452917: push eax
        R.push(0x9870e8); // 452918: push 0x9870e8
        R.push(0xae24d0); // 45291d: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 452922: call 0x944c9f
        R.push(0x0); // 452927: push 0
        R.push(0xae24d0); // 452929: push 0xae24d0
        R.push(0x9870e0); // 45292e: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 452933: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 452938: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 45293b: mov dword ptr [0xb67a34], 0
        pc = 0x452945; continue;
      case 0x452945:
        R.edi = (R.pop()) | 0; // 452945: pop edi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 452946: xor eax, eax
        R.esi = (R.pop()) | 0; // 452948: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 452949: add esp, 0x200
        return R.ret(2); // 45294f: ret 8
      case 0x452952:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 452952: mov eax, dword ptr [eax]
        R.edx = (R.m.u32(((R.esi + 0x1c) | 0) >>> 0)) | 0; // 452954: mov edx, dword ptr [esi + 0x1c]
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 452957: lea ecx, [eax + eax*2]
        R.ecx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 45295a: lea ecx, [ecx + ecx*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x1, 32)) | 0; // 45295d: shl ecx, 1
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 45295f: sub ecx, eax
        R.eax = (R.m.u32(((R.edx + R.ecx * 2 + 0x4) | 0) >>> 0)) | 0; // 452961: mov eax, dword ptr [edx + ecx*2 + 4]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 452965: cmp eax, -1
        R.edi = (((R.edx + R.ecx * 2) | 0)) | 0; // 452968: lea edi, [edx + ecx*2]
        if (!R.zf) { pc = 0x452a5e; continue; } // 45296b: jne 0x452a5e
        pc = 0x452971; continue;
      case 0x452971:
        R.eax = (R.m.u32(((R.esp + 0x210) | 0) >>> 0)) | 0; // 452971: mov eax, dword ptr [esp + 0x210]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 452978: test eax, eax
        if (R.zf) { pc = 0x452a5e; continue; } // 45297a: je 0x452a5e
        pc = 0x452980; continue;
      case 0x452980:
        R.eax = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 452980: mov eax, dword ptr [esi + 0x14]
        R.ecx = (R.m.u32(((R.esi + 0x18) | 0) >>> 0)) | 0; // 452983: mov ecx, dword ptr [esi + 0x18]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 452986: cmp ecx, eax
        if (!R.zf) { pc = 0x452a2e; continue; } // 452988: jne 0x452a2e
        pc = 0x45298e; continue;
      case 0x45298e:
        R.eax = (R.add((R.eax >>> 0), 0x32, 32)) | 0; // 45298e: add eax, 0x32
        R.m.w32(((R.esi + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 452991: mov dword ptr [esi + 0x14], eax
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 452994: lea ecx, [eax + eax*2]
        R.ecx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 452997: lea ecx, [ecx + ecx*4]
        R.ecx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 45299a: lea ecx, [ecx + ecx*4]
        R.ecx = (((R.eax + R.ecx * 2) | 0)) | 0; // 45299d: lea ecx, [eax + ecx*2]
        R.edx = (((R.ecx + R.ecx * 2) | 0)) | 0; // 4529a0: lea edx, [ecx + ecx*2]
        R.ecx = (R.m.u32(((R.esi + 0x10) | 0) >>> 0)) | 0; // 4529a3: mov ecx, dword ptr [esi + 0x10]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 4529a6: lea eax, [eax + edx*2]
        R.push((R.eax >>> 0)); // 4529a9: push eax
        R.push((R.ecx >>> 0)); // 4529aa: push ecx
        R.call(0x945667, { n: 2, thisEcx: true, calleeClean: false }); // 4529ab: call 0x945667
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4529b0: add esp, 8
        R.m.w32(((R.esi + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 4529b3: mov dword ptr [esi + 0x10], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4529b6: test eax, eax
        if (!R.zf) { pc = 0x452a2e; continue; } // 4529b8: jne 0x452a2e
        pc = 0x4529ba; continue;
      case 0x4529ba:
        R.edx = (((R.esp + 0x108) | 0)) | 0; // 4529ba: lea edx, [esp + 0x108]
        R.eax = (((R.esp + 0x8) | 0)) | 0; // 4529c1: lea eax, [esp + 8]
        R.push((R.edx >>> 0)); // 4529c5: push edx
        R.push((R.eax >>> 0)); // 4529c6: push eax
        R.push(0x0); // 4529c7: push 0
        R.push(0x0); // 4529c9: push 0
        R.push(0x98b6a0); // 4529cb: push 0x98b6a0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 4529d0: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 4529d5: add esp, 0x14
        R.ecx = (((R.esp + 0x108) | 0)) | 0; // 4529d8: lea ecx, [esp + 0x108]
        R.edx = (((R.esp + 0x8) | 0)) | 0; // 4529df: lea edx, [esp + 8]
        R.push(0x16c9); // 4529e3: push 0x16c9
        R.push((R.ecx >>> 0)); // 4529e8: push ecx
        R.push((R.edx >>> 0)); // 4529e9: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 4529ea: call 0x90d130
        R.push((R.eax >>> 0)); // 4529ef: push eax
        R.push(0x9870e8); // 4529f0: push 0x9870e8
        R.push(0xae24d0); // 4529f5: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 4529fa: call 0x944c9f
        R.push(0x0); // 4529ff: push 0
        R.push(0xae24d0); // 452a01: push 0xae24d0
        R.push(0x9870e0); // 452a06: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 452a0b: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 452a10: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 452a13: mov dword ptr [0xb67a34], 0
        R.call(0x5cc7d0, { n: 0, thisEcx: false, calleeClean: false }); // 452a1d: call 0x5cc7d0
        R.call(0x5a8f60, { n: 0, thisEcx: false, calleeClean: false }); // 452a22: call 0x5a8f60
        R.push(0xffffffff); // 452a27: push -1
        throw new Error('C++-undtagelse (0x945934)'); // 452a29: call 0x945934
        pc = 0x452a2e; continue;
      case 0x452a2e:
        R.eax = (R.m.u32(((R.esi + 0x18) | 0) >>> 0)) | 0; // 452a2e: mov eax, dword ptr [esi + 0x18]
        R.m.w32(((R.edi + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 452a31: mov dword ptr [edi + 4], eax
        R.eax = (R.m.u32(((R.esi + 0x18) | 0) >>> 0)) | 0; // 452a34: mov eax, dword ptr [esi + 0x18]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 452a37: inc eax
        R.m.w32(((R.esi + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 452a38: mov dword ptr [esi + 0x18], eax
        R.eax = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 452a3b: mov eax, dword ptr [edi + 4]
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 452a3e: lea ecx, [eax + eax*2]
        R.ecx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 452a41: lea ecx, [ecx + ecx*4]
        R.ecx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 452a44: lea ecx, [ecx + ecx*4]
        R.ecx = (((R.eax + R.ecx * 2) | 0)) | 0; // 452a47: lea ecx, [eax + ecx*2]
        R.edx = (((R.ecx + R.ecx * 2) | 0)) | 0; // 452a4a: lea edx, [ecx + ecx*2]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 452a4d: lea eax, [eax + edx*2]
        R.edx = (R.m.u32(((R.esi + 0x10) | 0) >>> 0)) | 0; // 452a50: mov edx, dword ptr [esi + 0x10]
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 452a53: add eax, edx
        R.push((R.eax >>> 0)); // 452a55: push eax
        R.call(0x452fe0, { n: 1, thisEcx: false, calleeClean: false }); // 452a56: call 0x452fe0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 452a5b: add esp, 4
        pc = 0x452a5e; continue;
      case 0x452a5e:
        R.eax = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 452a5e: mov eax, dword ptr [edi + 4]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 452a61: cmp eax, -1
        if (R.cLE) { pc = 0x452945; continue; } // 452a64: jle 0x452945
        pc = 0x452a6a; continue;
      case 0x452a6a:
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 452a6a: lea ecx, [eax + eax*2]
        R.edi = (R.pop()) | 0; // 452a6d: pop edi
        R.ecx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 452a6e: lea ecx, [ecx + ecx*4]
        R.ecx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 452a71: lea ecx, [ecx + ecx*4]
        R.ecx = (((R.eax + R.ecx * 2) | 0)) | 0; // 452a74: lea ecx, [eax + ecx*2]
        R.edx = (((R.ecx + R.ecx * 2) | 0)) | 0; // 452a77: lea edx, [ecx + ecx*2]
        R.ecx = (R.m.u32(((R.esi + 0x10) | 0) >>> 0)) | 0; // 452a7a: mov ecx, dword ptr [esi + 0x10]
        R.esi = (R.pop()) | 0; // 452a7d: pop esi
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 452a7e: lea eax, [eax + edx*2]
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 452a81: add eax, ecx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 452a83: add esp, 0x200
        return R.ret(2); // 452a89: ret 8
      default: throw new Error(`f_4528d0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
