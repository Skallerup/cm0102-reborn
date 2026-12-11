// 0x5e2340 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4a2540=2tc, 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t, 944e46=1, 9452ca=1t, 945333=4
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5e2340(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5e2340;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x5e2340:
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 5e2340: sub esp, 0x200
        R.push((R.ebx >>> 0)); // 5e2346: push ebx
        R.ebx = ((R.ecx >>> 0)) | 0; // 5e2347: mov ebx, ecx
        R.push((R.ebp >>> 0)); // 5e2349: push ebp
        R.push((R.esi >>> 0)); // 5e234a: push esi
        R.eax = (R.m.u32(((R.ebx + 0x8) | 0) >>> 0)) | 0; // 5e234b: mov eax, dword ptr [ebx + 8]
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 5e234e: xor esi, esi
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 5e2350: cmp eax, esi
        if (!R.zf) { pc = 0x5e2384; continue; } // 5e2352: jne 0x5e2384
        pc = 0x5e2354; continue;
      case 0x5e2354:
        R.eax = (((R.esp + 0xc) | 0)) | 0; // 5e2354: lea eax, [esp + 0xc]
        R.ecx = (((R.esp + 0x10c) | 0)) | 0; // 5e2358: lea ecx, [esp + 0x10c]
        R.push((R.eax >>> 0)); // 5e235f: push eax
        R.push((R.ecx >>> 0)); // 5e2360: push ecx
        R.push((R.esi >>> 0)); // 5e2361: push esi
        R.push((R.esi >>> 0)); // 5e2362: push esi
        R.push(0x9cd640); // 5e2363: push 0x9cd640
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5e2368: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5e236d: add esp, 0x14
        R.edx = (((R.esp + 0xc) | 0)) | 0; // 5e2370: lea edx, [esp + 0xc]
        R.eax = (((R.esp + 0x10c) | 0)) | 0; // 5e2374: lea eax, [esp + 0x10c]
        R.push(0x419); // 5e237b: push 0x419
        R.push((R.edx >>> 0)); // 5e2380: push edx
        R.push((R.eax >>> 0)); // 5e2381: push eax
        pc = 0x5e23ca; continue; // 5e2382: jmp 0x5e23ca
      case 0x5e2384:
        R.ecx = (R.m.u32(((R.ebx + 0xf2) | 0) >>> 0)) | 0; // 5e2384: mov ecx, dword ptr [ebx + 0xf2]
        R.ecx = (R.shl((R.ecx >>> 0), 0x2, 32)) | 0; // 5e238a: shl ecx, 2
        R.push((R.ecx >>> 0)); // 5e238d: push ecx
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 5e238e: call 0x944e46
        R.ebp = ((R.eax >>> 0)) | 0; // 5e2393: mov ebp, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5e2395: add esp, 4
        R.sub((R.ebp >>> 0), (R.esi >>> 0), 32); // 5e2398: cmp ebp, esi
        if (!R.zf) { pc = 0x5e2402; continue; } // 5e239a: jne 0x5e2402
        pc = 0x5e239c; continue;
      case 0x5e239c:
        R.edx = (((R.esp + 0x10c) | 0)) | 0; // 5e239c: lea edx, [esp + 0x10c]
        R.eax = (((R.esp + 0xc) | 0)) | 0; // 5e23a3: lea eax, [esp + 0xc]
        R.push((R.edx >>> 0)); // 5e23a7: push edx
        R.push((R.eax >>> 0)); // 5e23a8: push eax
        R.push((R.esi >>> 0)); // 5e23a9: push esi
        R.push((R.esi >>> 0)); // 5e23aa: push esi
        R.push(0x9cd640); // 5e23ab: push 0x9cd640
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5e23b0: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5e23b5: add esp, 0x14
        R.ecx = (((R.esp + 0x10c) | 0)) | 0; // 5e23b8: lea ecx, [esp + 0x10c]
        R.edx = (((R.esp + 0xc) | 0)) | 0; // 5e23bf: lea edx, [esp + 0xc]
        R.push(0x421); // 5e23c3: push 0x421
        R.push((R.ecx >>> 0)); // 5e23c8: push ecx
        R.push((R.edx >>> 0)); // 5e23c9: push edx
        pc = 0x5e23ca; continue;
      case 0x5e23ca:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5e23ca: call 0x90d130
        R.push((R.eax >>> 0)); // 5e23cf: push eax
        R.push(0x9870e8); // 5e23d0: push 0x9870e8
        R.push(0xae24d0); // 5e23d5: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5e23da: call 0x944c9f
        R.push((R.esi >>> 0)); // 5e23df: push esi
        R.push(0xae24d0); // 5e23e0: push 0xae24d0
        R.push(0x9870e0); // 5e23e5: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 5e23ea: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5e23ef: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.esi >>> 0)); // 5e23f2: mov dword ptr [0xb67a34], esi
        R.esi = (R.pop()) | 0; // 5e23f8: pop esi
        R.ebp = (R.pop()) | 0; // 5e23f9: pop ebp
        R.ebx = (R.pop()) | 0; // 5e23fa: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 5e23fb: add esp, 0x200
        return R.ret(0); // 5e2401: ret 
      case 0x5e2402:
        R.ecx = (R.m.u32(((R.ebx + 0xf2) | 0) >>> 0)) | 0; // 5e2402: mov ecx, dword ptr [ebx + 0xf2]
        R.esi = (R.m.u32(((R.ebx + 0xee) | 0) >>> 0)) | 0; // 5e2408: mov esi, dword ptr [ebx + 0xee]
        R.ecx = (R.shl((R.ecx >>> 0), 0x2, 32)) | 0; // 5e240e: shl ecx, 2
        R.eax = ((R.ecx >>> 0)) | 0; // 5e2411: mov eax, ecx
        R.push((R.edi >>> 0)); // 5e2413: push edi
        R.edi = ((R.ebp >>> 0)) | 0; // 5e2414: mov edi, ebp
        R.push(0x4b07d0); // 5e2416: push 0x4b07d0
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 5e241b: shr ecx, 2
        R.str('rep movsd'); // 5e241e: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.eax >>> 0)) | 0; // 5e2420: mov ecx, eax
        R.push(0x4); // 5e2422: push 4
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 5e2424: and ecx, 3
        R.str('rep movsb'); // 5e2427: rep movsb byte ptr es:[edi], byte ptr [esi]
        R.ecx = (R.m.u32(((R.ebx + 0xf2) | 0) >>> 0)) | 0; // 5e2429: mov ecx, dword ptr [ebx + 0xf2]
        R.push((R.ecx >>> 0)); // 5e242f: push ecx
        R.push((R.ebp >>> 0)); // 5e2430: push ebp
        R.call(0x945333, { n: 4, thisEcx: false, calleeClean: false }); // 5e2431: call 0x945333
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 5e2436: mov eax, dword ptr [ebp]
        R.ecx = (R.m.u32(((R.ebx + 0x8) | 0) >>> 0)) | 0; // 5e2439: mov ecx, dword ptr [ebx + 8]
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 5e243c: add esp, 0x10
        R.push(0x1); // 5e243f: push 1
        R.push((R.eax >>> 0)); // 5e2441: push eax
        R.call(0x4a2540, { n: 2, thisEcx: true, calleeClean: true }); // 5e2442: call 0x4a2540
        R.eax = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 5e2447: mov eax, dword ptr [ebp + 4]
        R.ecx = (R.m.u32(((R.ebx + 0x8) | 0) >>> 0)) | 0; // 5e244a: mov ecx, dword ptr [ebx + 8]
        R.push(0x2); // 5e244d: push 2
        R.push((R.eax >>> 0)); // 5e244f: push eax
        R.call(0x4a2540, { n: 2, thisEcx: true, calleeClean: true }); // 5e2450: call 0x4a2540
        R.eax = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 5e2455: mov eax, dword ptr [ebp + 8]
        R.ecx = (R.m.u32(((R.ebx + 0x8) | 0) >>> 0)) | 0; // 5e2458: mov ecx, dword ptr [ebx + 8]
        R.push(0x3); // 5e245b: push 3
        R.push((R.eax >>> 0)); // 5e245d: push eax
        R.call(0x4a2540, { n: 2, thisEcx: true, calleeClean: true }); // 5e245e: call 0x4a2540
        R.eax = (R.m.u32(((R.ebp + 0xc) | 0) >>> 0)) | 0; // 5e2463: mov eax, dword ptr [ebp + 0xc]
        R.ecx = (R.m.u32(((R.ebx + 0x8) | 0) >>> 0)) | 0; // 5e2466: mov ecx, dword ptr [ebx + 8]
        R.push(0x3); // 5e2469: push 3
        R.push((R.eax >>> 0)); // 5e246b: push eax
        R.call(0x4a2540, { n: 2, thisEcx: true, calleeClean: true }); // 5e246c: call 0x4a2540
        R.eax = (R.m.u32(((R.ebp + 0x10) | 0) >>> 0)) | 0; // 5e2471: mov eax, dword ptr [ebp + 0x10]
        R.ecx = (R.m.u32(((R.ebx + 0x8) | 0) >>> 0)) | 0; // 5e2474: mov ecx, dword ptr [ebx + 8]
        R.push(0x5); // 5e2477: push 5
        R.push((R.eax >>> 0)); // 5e2479: push eax
        R.call(0x4a2540, { n: 2, thisEcx: true, calleeClean: true }); // 5e247a: call 0x4a2540
        R.eax = (R.m.u32(((R.ebp + 0x14) | 0) >>> 0)) | 0; // 5e247f: mov eax, dword ptr [ebp + 0x14]
        R.ecx = (R.m.u32(((R.ebx + 0x8) | 0) >>> 0)) | 0; // 5e2482: mov ecx, dword ptr [ebx + 8]
        R.push(0x5); // 5e2485: push 5
        R.push((R.eax >>> 0)); // 5e2487: push eax
        R.call(0x4a2540, { n: 2, thisEcx: true, calleeClean: true }); // 5e2488: call 0x4a2540
        R.eax = (R.m.u32(((R.ebp + 0x18) | 0) >>> 0)) | 0; // 5e248d: mov eax, dword ptr [ebp + 0x18]
        R.ecx = (R.m.u32(((R.ebx + 0x8) | 0) >>> 0)) | 0; // 5e2490: mov ecx, dword ptr [ebx + 8]
        R.push(0x5); // 5e2493: push 5
        R.push((R.eax >>> 0)); // 5e2495: push eax
        R.call(0x4a2540, { n: 2, thisEcx: true, calleeClean: true }); // 5e2496: call 0x4a2540
        R.eax = (R.m.u32(((R.ebp + 0x1c) | 0) >>> 0)) | 0; // 5e249b: mov eax, dword ptr [ebp + 0x1c]
        R.ecx = (R.m.u32(((R.ebx + 0x8) | 0) >>> 0)) | 0; // 5e249e: mov ecx, dword ptr [ebx + 8]
        R.push(0x5); // 5e24a1: push 5
        R.push((R.eax >>> 0)); // 5e24a3: push eax
        R.call(0x4a2540, { n: 2, thisEcx: true, calleeClean: true }); // 5e24a4: call 0x4a2540
        R.eax = (R.m.u32(((R.ebp + 0x20) | 0) >>> 0)) | 0; // 5e24a9: mov eax, dword ptr [ebp + 0x20]
        R.ecx = (R.m.u32(((R.ebx + 0x8) | 0) >>> 0)) | 0; // 5e24ac: mov ecx, dword ptr [ebx + 8]
        R.push(0x9); // 5e24af: push 9
        R.push((R.eax >>> 0)); // 5e24b1: push eax
        R.call(0x4a2540, { n: 2, thisEcx: true, calleeClean: true }); // 5e24b2: call 0x4a2540
        R.eax = (R.m.u32(((R.ebp + 0x24) | 0) >>> 0)) | 0; // 5e24b7: mov eax, dword ptr [ebp + 0x24]
        R.ecx = (R.m.u32(((R.ebx + 0x8) | 0) >>> 0)) | 0; // 5e24ba: mov ecx, dword ptr [ebx + 8]
        R.push(0xa); // 5e24bd: push 0xa
        R.push((R.eax >>> 0)); // 5e24bf: push eax
        R.call(0x4a2540, { n: 2, thisEcx: true, calleeClean: true }); // 5e24c0: call 0x4a2540
        R.eax = (R.m.u32(((R.ebp + 0x28) | 0) >>> 0)) | 0; // 5e24c5: mov eax, dword ptr [ebp + 0x28]
        R.ecx = (R.m.u32(((R.ebx + 0x8) | 0) >>> 0)) | 0; // 5e24c8: mov ecx, dword ptr [ebx + 8]
        R.push(0xa); // 5e24cb: push 0xa
        R.push((R.eax >>> 0)); // 5e24cd: push eax
        R.call(0x4a2540, { n: 2, thisEcx: true, calleeClean: true }); // 5e24ce: call 0x4a2540
        R.eax = (R.m.u32(((R.ebp + 0x2c) | 0) >>> 0)) | 0; // 5e24d3: mov eax, dword ptr [ebp + 0x2c]
        R.ecx = (R.m.u32(((R.ebx + 0x8) | 0) >>> 0)) | 0; // 5e24d6: mov ecx, dword ptr [ebx + 8]
        R.push(0xa); // 5e24d9: push 0xa
        R.push((R.eax >>> 0)); // 5e24db: push eax
        R.call(0x4a2540, { n: 2, thisEcx: true, calleeClean: true }); // 5e24dc: call 0x4a2540
        R.push((R.ebp >>> 0)); // 5e24e1: push ebp
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 5e24e2: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5e24e7: add esp, 4
        R.edi = (R.pop()) | 0; // 5e24ea: pop edi
        R.esi = (R.pop()) | 0; // 5e24eb: pop esi
        R.ebp = (R.pop()) | 0; // 5e24ec: pop ebp
        R.ebx = (R.pop()) | 0; // 5e24ed: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 5e24ee: add esp, 0x200
        return R.ret(0); // 5e24f4: ret 
      default: throw new Error(`f_5e2340: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
