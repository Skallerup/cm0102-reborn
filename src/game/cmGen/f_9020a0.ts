// 0x9020a0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 8e84a0=5tc, 90d130=0, 944c9f=0, 944cff=5t, 944e46=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_9020a0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x9020a0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x9020a0:
        R.push(0xffffffff); // 9020a0: push -1
        R.push(0x9651ab); // 9020a2: push 0x9651ab
        R.eax = (0) | 0; // 9020a7: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 9020ad: push eax
        /* fs */ // 9020ae: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x204, 32)) | 0; // 9020b5: sub esp, 0x204
        R.eax = (R.m.u32(((R.esp + 0x224) | 0) >>> 0)) | 0; // 9020bb: mov eax, dword ptr [esp + 0x224]
        R.edx = (R.m.u32(((R.esp + 0x21c) | 0) >>> 0)) | 0; // 9020c2: mov edx, dword ptr [esp + 0x21c]
        R.push((R.ebx >>> 0)); // 9020c9: push ebx
        R.push((R.esi >>> 0)); // 9020ca: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 9020cb: mov esi, ecx
        R.push((R.eax >>> 0)); // 9020cd: push eax
        R.ecx = (R.m.u32(((R.esp + 0x22c) | 0) >>> 0)) | 0; // 9020ce: mov ecx, dword ptr [esp + 0x22c]
        R.eax = (R.m.u32(((R.esp + 0x224) | 0) >>> 0)) | 0; // 9020d5: mov eax, dword ptr [esp + 0x224]
        R.push((R.ecx >>> 0)); // 9020dc: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x224) | 0) >>> 0)) | 0; // 9020dd: mov ecx, dword ptr [esp + 0x224]
        R.push((R.edx >>> 0)); // 9020e4: push edx
        R.push((R.eax >>> 0)); // 9020e5: push eax
        R.push((R.ecx >>> 0)); // 9020e6: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 9020e7: mov ecx, esi
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.esi >>> 0)); // 9020e9: mov dword ptr [esp + 0x1c], esi
        R.call(0x8e84a0, { n: 5, thisEcx: true, calleeClean: true }); // 9020ed: call 0x8e84a0
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 9020f2: xor ebx, ebx
        R.push(0xc); // 9020f4: push 0xc
        R.m.w32(((R.esp + 0x218) | 0) >>> 0, (R.ebx >>> 0)); // 9020f6: mov dword ptr [esp + 0x218], ebx
        R.m.w32(((R.esi) | 0) >>> 0, 0x97075c); // 9020fd: mov dword ptr [esi], 0x97075c
        R.m.w8(((R.esi + 0x8) | 0) >>> 0, 0x1); // 902103: mov byte ptr [esi + 8], 1
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 902107: call 0x944e46
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 90210c: add esp, 4
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 90210f: cmp eax, ebx
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 902111: mov dword ptr [esi + 4], eax
        if (!R.zf) { pc = 0x902171; continue; } // 902114: jne 0x902171
        pc = 0x902116; continue;
      case 0x902116:
        R.edx = (((R.esp + 0xc) | 0)) | 0; // 902116: lea edx, [esp + 0xc]
        R.eax = (((R.esp + 0x10c) | 0)) | 0; // 90211a: lea eax, [esp + 0x10c]
        R.push((R.edx >>> 0)); // 902121: push edx
        R.push((R.eax >>> 0)); // 902122: push eax
        R.push((R.ebx >>> 0)); // 902123: push ebx
        R.push((R.ebx >>> 0)); // 902124: push ebx
        R.push(0xaa19a8); // 902125: push 0xaa19a8
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 90212a: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 90212f: add esp, 0x14
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 902132: lea ecx, [esp + 0xc]
        R.edx = (((R.esp + 0x10c) | 0)) | 0; // 902136: lea edx, [esp + 0x10c]
        R.push(0x52); // 90213d: push 0x52
        R.push((R.ecx >>> 0)); // 90213f: push ecx
        R.push((R.edx >>> 0)); // 902140: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 902141: call 0x90d130
        R.push((R.eax >>> 0)); // 902146: push eax
        R.push(0x9870e8); // 902147: push 0x9870e8
        R.push(0xae24d0); // 90214c: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 902151: call 0x944c9f
        R.push((R.ebx >>> 0)); // 902156: push ebx
        R.push(0xae24d0); // 902157: push 0xae24d0
        R.push(0x9870e0); // 90215c: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 902161: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 902166: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 902169: mov dword ptr [0xb67a34], ebx
        pc = 0x9021a2; continue; // 90216f: jmp 0x9021a2
      case 0x902171:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) | 0xff, 8)) & 0xff) << 0)) | 0; // 902171: or cl, 0xff
        R.m.w8(((R.eax) | 0) >>> 0, 0x18); // 902174: mov byte ptr [eax], 0x18
        R.m.w8(((R.eax + 0x1) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 902177: mov byte ptr [eax + 1], bl
        R.m.w8(((R.eax + 0x2) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 90217a: mov byte ptr [eax + 2], cl
        R.m.w8(((R.eax + 0x3) | 0) >>> 0, 0x1); // 90217d: mov byte ptr [eax + 3], 1
        R.m.w8(((R.eax + 0x4) | 0) >>> 0, 0x5); // 902181: mov byte ptr [eax + 4], 5
        R.m.w8(((R.eax + 0x5) | 0) >>> 0, 0x1); // 902185: mov byte ptr [eax + 5], 1
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 902189: mov eax, dword ptr [esi + 4]
        R.eax = (R.add((R.eax >>> 0), 0x6, 32)) | 0; // 90218c: add eax, 6
        R.m.w8(((R.eax) | 0) >>> 0, 0x18); // 90218f: mov byte ptr [eax], 0x18
        R.m.w8(((R.eax + 0x1) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 902192: mov byte ptr [eax + 1], bl
        R.m.w8(((R.eax + 0x2) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 902195: mov byte ptr [eax + 2], cl
        R.m.w8(((R.eax + 0x3) | 0) >>> 0, 0x1f); // 902198: mov byte ptr [eax + 3], 0x1f
        R.m.w8(((R.eax + 0x4) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 90219c: mov byte ptr [eax + 4], bl
        R.m.w8(((R.eax + 0x5) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 90219f: mov byte ptr [eax + 5], bl
        pc = 0x9021a2; continue;
      case 0x9021a2:
        R.ecx = (R.m.u32(((R.esp + 0x20c) | 0) >>> 0)) | 0; // 9021a2: mov ecx, dword ptr [esp + 0x20c]
        R.eax = ((R.eax & 0xffffff00) | (((0x8) & 0xff) << 0)) | 0; // 9021a9: mov al, 8
        R.m.w8(((R.esi + 0x13) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 9021ab: mov byte ptr [esi + 0x13], al
        R.m.w8(((R.esi + 0x14) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 9021ae: mov byte ptr [esi + 0x14], al
        R.eax = ((R.esi >>> 0)) | 0; // 9021b1: mov eax, esi
        R.esi = (R.pop()) | 0; // 9021b3: pop esi
        R.ebx = (R.pop()) | 0; // 9021b4: pop ebx
        /* fs */ // 9021b5: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x210, 32)) | 0; // 9021bc: add esp, 0x210
        return R.ret(5); // 9021c2: ret 0x14
      default: throw new Error(`f_9020a0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
