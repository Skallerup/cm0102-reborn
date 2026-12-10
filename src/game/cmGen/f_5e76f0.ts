// 0x5e76f0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 55f2c0=0t, 5e2eb0=4, 5e3b50=6, 5e5df0=16, 5e6d80=9, 68d520=0
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5e76f0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5e76f0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x5e76f0:
        R.eax = (R.m.u32(((0xaebe0c) | 0) >>> 0)) | 0; // 5e76f0: mov eax, dword ptr [0xaebe0c]
        R.push((R.ebx >>> 0)); // 5e76f5: push ebx
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5e76f6: test eax, eax
        if (R.zf) { pc = 0x5e76fe; continue; } // 5e76f8: je 0x5e76fe
        pc = 0x5e76fa; continue;
      case 0x5e76fa:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5e76fa: xor eax, eax
        R.ebx = (R.pop()) | 0; // 5e76fc: pop ebx
        return R.ret(0); // 5e76fd: ret 
      case 0x5e76fe:
        R.call(0x68d520, { n: 0, thisEcx: false, calleeClean: false }); // 5e76fe: call 0x68d520
        R.ebx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 5e7703: mov ebx, dword ptr [esp + 8]
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 5e7707: test ebx, ebx
        if (!R.zf) { pc = 0x5e770f; continue; } // 5e7709: jne 0x5e770f
        pc = 0x5e770b; continue;
      case 0x5e770b:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5e770b: xor eax, eax
        R.ebx = (R.pop()) | 0; // 5e770d: pop ebx
        return R.ret(0); // 5e770e: ret 
      case 0x5e770f:
        R.push((R.esi >>> 0)); // 5e770f: push esi
        R.esi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5e7710: mov esi, dword ptr [esp + 0x10]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 5e7714: test esi, esi
        R.push((R.edi >>> 0)); // 5e7716: push edi
        if (!R.zf) { pc = 0x5e7731; continue; } // 5e7717: jne 0x5e7731
        pc = 0x5e7719; continue;
      case 0x5e7719:
        R.eax = (((R.m.u16(((0xb77c7a) | 0) >>> 0)) << 16 >> 16)) | 0; // 5e7719: movsx eax, word ptr [0xb77c7a]
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 5e7720: lea eax, [eax + eax*2]
        R.eax = (R.shl((R.eax >>> 0), 0x8, 32)) | 0; // 5e7723: shl eax, 8
        R.ecx = (R.m.u32(((R.eax + 0xb74c4c) | 0) >>> 0)) | 0; // 5e7726: mov ecx, dword ptr [eax + 0xb74c4c]
        R.call(0x55f2c0, { n: 0, thisEcx: true, calleeClean: false }); // 5e772c: call 0x55f2c0
        pc = 0x5e7731; continue;
      case 0x5e7731:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((0xae317e) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5e7731: mov cx, word ptr [0xae317e]
        R.push(0x0); // 5e7738: push 0
        R.push((R.ecx >>> 0)); // 5e773a: push ecx
        R.push(0x30); // 5e773b: push 0x30
        R.push(0x24e); // 5e773d: push 0x24e
        R.push(0x316); // 5e7742: push 0x316
        R.push(0x22b); // 5e7747: push 0x22b
        R.push(0x64); // 5e774c: push 0x64
        R.call(0x5e5df0, { n: 7, thisEcx: false, calleeClean: false }); // 5e774e: call 0x5e5df0
        R.edi = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 5e7753: mov edi, dword ptr [esp + 0x34]
        R.esp = (R.add((R.esp >>> 0), 0x1c, 32)) | 0; // 5e7757: add esp, 0x1c
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 5e775a: test edi, edi
        if (R.cLE) { pc = 0x5e77ec; continue; } // 5e775c: jle 0x5e77ec
        pc = 0x5e7762; continue;
      case 0x5e7762:
        R.sub((R.esi >>> 0), (R.edi >>> 0), 32); // 5e7762: cmp esi, edi
        if (!R.cLE) { pc = 0x5e77ec; continue; } // 5e7764: jg 0x5e77ec
        pc = 0x5e776a; continue;
      case 0x5e776a:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xae3184) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5e776a: mov dx, word ptr [0xae3184]
        R.push(0xffffffff); // 5e7771: push -1
        R.push((R.ebx >>> 0)); // 5e7773: push ebx
        R.push((R.edx >>> 0)); // 5e7774: push edx
        R.push(0x1); // 5e7775: push 1
        R.push(0xc); // 5e7777: push 0xc
        R.push(0x244); // 5e7779: push 0x244
        R.push(0xfa); // 5e777e: push 0xfa
        R.push(0x235); // 5e7783: push 0x235
        R.push(0x78); // 5e7788: push 0x78
        R.call(0x5e6d80, { n: 0, thisEcx: false, calleeClean: false }); // 5e778a: call 0x5e6d80
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((0xae317e) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5e778f: mov ax, word ptr [0xae317e]
        R.push(0x0); // 5e7795: push 0
        R.push((R.eax >>> 0)); // 5e7797: push eax
        R.push(0x60); // 5e7798: push 0x60
        R.push(0x244); // 5e779a: push 0x244
        R.push(0x302); // 5e779f: push 0x302
        R.push(0x235); // 5e77a4: push 0x235
        R.push(0x10e); // 5e77a9: push 0x10e
        R.call(0x5e5df0, { n: 16, thisEcx: false, calleeClean: false }); // 5e77ae: call 0x5e5df0
        R.eax = ((R.esi >>> 0)) | 0; // 5e77b3: mov eax, esi
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((0xaebe04) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5e77b5: mov cx, word ptr [0xaebe04]
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 5e77bc: shl eax, 5
        R.eax = (R.sub((R.eax >>> 0), (R.esi >>> 0), 32)) | 0; // 5e77bf: sub eax, esi
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 5e77c1: add esp, 0x40
        R.eax = (R.shl((R.eax >>> 0), 0x4, 32)) | 0; // 5e77c4: shl eax, 4
        R.edx = R.eax < 0 ? -1 : 0; // 5e77c7: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.edi >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 5e77c8: idiv edi
        R.push((R.ecx >>> 0)); // 5e77ca: push ecx
        R.push(0x4); // 5e77cb: push 4
        R.push(0x242); // 5e77cd: push 0x242
        R.eax = (R.add((R.eax >>> 0), 0x110, 32)) | 0; // 5e77d2: add eax, 0x110
        R.push((R.eax >>> 0)); // 5e77d7: push eax
        R.push(0x237); // 5e77d8: push 0x237
        R.push(0x110); // 5e77dd: push 0x110
        R.call(0x5e3b50, { n: 6, thisEcx: false, calleeClean: false }); // 5e77e2: call 0x5e3b50
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 5e77e7: add esp, 0x18
        pc = 0x5e7814; continue; // 5e77ea: jmp 0x5e7814
      case 0x5e77ec:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xae3184) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5e77ec: mov dx, word ptr [0xae3184]
        R.push(0xffffffff); // 5e77f3: push -1
        R.push((R.ebx >>> 0)); // 5e77f5: push ebx
        R.push((R.edx >>> 0)); // 5e77f6: push edx
        R.push(0x1); // 5e77f7: push 1
        R.push(0xc); // 5e77f9: push 0xc
        R.push(0x244); // 5e77fb: push 0x244
        R.push(0x302); // 5e7800: push 0x302
        R.push(0x235); // 5e7805: push 0x235
        R.push(0x78); // 5e780a: push 0x78
        R.call(0x5e6d80, { n: 9, thisEcx: false, calleeClean: false }); // 5e780c: call 0x5e6d80
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5e7811: add esp, 0x24
        pc = 0x5e7814; continue;
      case 0x5e7814:
        R.push(0x24e); // 5e7814: push 0x24e
        R.push(0x316); // 5e7819: push 0x316
        R.push(0x22b); // 5e781e: push 0x22b
        R.push(0x64); // 5e7823: push 0x64
        R.call(0x5e2eb0, { n: 4, thisEcx: false, calleeClean: false }); // 5e7825: call 0x5e2eb0
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 5e782a: add esp, 0x10
        R.eax = (0x1) | 0; // 5e782d: mov eax, 1
        R.edi = (R.pop()) | 0; // 5e7832: pop edi
        R.esi = (R.pop()) | 0; // 5e7833: pop esi
        R.ebx = (R.pop()) | 0; // 5e7834: pop ebx
        return R.ret(0); // 5e7835: ret 
      default: throw new Error(`f_5e76f0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
