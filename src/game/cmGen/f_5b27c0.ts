// 0x5b27c0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5b2ba0=3tc, 5b7160=0t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5b27c0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5b27c0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x5b27c0:
        R.push((R.ebx >>> 0)); // 5b27c0: push ebx
        R.push((R.ebp >>> 0)); // 5b27c1: push ebp
        R.push((R.esi >>> 0)); // 5b27c2: push esi
        R.ebp = ((R.ecx >>> 0)) | 0; // 5b27c3: mov ebp, ecx
        R.push((R.edi >>> 0)); // 5b27c5: push edi
        R.ecx = (0x638) | 0; // 5b27c6: mov ecx, 0x638
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5b27cb: xor eax, eax
        R.edi = ((R.ebp >>> 0)) | 0; // 5b27cd: mov edi, ebp
        R.str('rep stosd'); // 5b27cf: rep stosd dword ptr es:[edi], eax
        R.str('stosw'); // 5b27d1: stosw word ptr es:[edi], ax
        R.str('stosb'); // 5b27d3: stosb byte ptr es:[edi], al
        R.edi = (0x9cc3a8) | 0; // 5b27d4: mov edi, 0x9cc3a8
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 5b27d9: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5b27dc: xor eax, eax
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 5b27de: xor ebx, ebx
        R.str('repne scasb'); // 5b27e0: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 5b27e2: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 5b27e4: sub edi, ecx
        R.edx = (((R.ebp + 0x143) | 0)) | 0; // 5b27e6: lea edx, [ebp + 0x143]
        R.eax = ((R.ecx >>> 0)) | 0; // 5b27ec: mov eax, ecx
        R.esi = ((R.edi >>> 0)) | 0; // 5b27ee: mov esi, edi
        R.edi = ((R.ebp >>> 0)) | 0; // 5b27f0: mov edi, ebp
        R.push((R.ebx >>> 0)); // 5b27f2: push ebx
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 5b27f3: shr ecx, 2
        R.str('rep movsd'); // 5b27f6: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.eax >>> 0)) | 0; // 5b27f8: mov ecx, eax
        R.push(0x1); // 5b27fa: push 1
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 5b27fc: and ecx, 3
        R.push((R.ebx >>> 0)); // 5b27ff: push ebx
        R.str('rep movsb'); // 5b2800: rep movsb byte ptr es:[edi], byte ptr [esi]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 5b2802: xor ecx, ecx
        R.m.w8(((R.ebp + 0x33) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5b2804: mov byte ptr [ebp + 0x33], bl
        R.m.w8(((R.ebp + 0x65) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5b2807: mov byte ptr [ebp + 0x65], bl
        R.m.w32(((R.edx) | 0) >>> 0, (R.ecx >>> 0)); // 5b280a: mov dword ptr [edx], ecx
        R.m.w32(((R.edx + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 5b280c: mov dword ptr [edx + 4], ecx
        R.m.w16(((R.edx + 0x8) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 5b280f: mov word ptr [edx + 8], cx
        R.m.w8(((R.edx + 0xa) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 5b2813: mov byte ptr [edx + 0xa], cl
        R.ecx = ((R.ebp >>> 0)) | 0; // 5b2816: mov ecx, ebp
        R.call(0x5b2ba0, { n: 3, thisEcx: true, calleeClean: true }); // 5b2818: call 0x5b2ba0
        R.push((R.ebx >>> 0)); // 5b281d: push ebx
        R.push(0x804); // 5b281e: push 0x804
        R.push(0x1); // 5b2823: push 1
        R.ecx = ((R.ebp >>> 0)) | 0; // 5b2825: mov ecx, ebp
        R.call(0x5b2ba0, { n: 3, thisEcx: true, calleeClean: true }); // 5b2827: call 0x5b2ba0
        R.push((R.ebx >>> 0)); // 5b282c: push ebx
        R.push(0x84); // 5b282d: push 0x84
        R.push(0x2); // 5b2832: push 2
        R.ecx = ((R.ebp >>> 0)) | 0; // 5b2834: mov ecx, ebp
        R.call(0x5b2ba0, { n: 3, thisEcx: true, calleeClean: true }); // 5b2836: call 0x5b2ba0
        R.push((R.ebx >>> 0)); // 5b283b: push ebx
        R.push(0x104); // 5b283c: push 0x104
        R.push(0x3); // 5b2841: push 3
        R.ecx = ((R.ebp >>> 0)) | 0; // 5b2843: mov ecx, ebp
        R.call(0x5b2ba0, { n: 3, thisEcx: true, calleeClean: true }); // 5b2845: call 0x5b2ba0
        R.push((R.ebx >>> 0)); // 5b284a: push ebx
        R.push(0x404); // 5b284b: push 0x404
        R.push(0x4); // 5b2850: push 4
        R.ecx = ((R.ebp >>> 0)) | 0; // 5b2852: mov ecx, ebp
        R.call(0x5b2ba0, { n: 3, thisEcx: true, calleeClean: true }); // 5b2854: call 0x5b2ba0
        R.push((R.ebx >>> 0)); // 5b2859: push ebx
        R.push(0x110); // 5b285a: push 0x110
        R.push(0x5); // 5b285f: push 5
        R.ecx = ((R.ebp >>> 0)) | 0; // 5b2861: mov ecx, ebp
        R.call(0x5b2ba0, { n: 3, thisEcx: true, calleeClean: true }); // 5b2863: call 0x5b2ba0
        R.push((R.ebx >>> 0)); // 5b2868: push ebx
        R.push(0x810); // 5b2869: push 0x810
        R.push(0x6); // 5b286e: push 6
        R.ecx = ((R.ebp >>> 0)) | 0; // 5b2870: mov ecx, ebp
        R.call(0x5b2ba0, { n: 3, thisEcx: true, calleeClean: true }); // 5b2872: call 0x5b2ba0
        R.push((R.ebx >>> 0)); // 5b2877: push ebx
        R.push(0x410); // 5b2878: push 0x410
        R.push(0x7); // 5b287d: push 7
        R.ecx = ((R.ebp >>> 0)) | 0; // 5b287f: mov ecx, ebp
        R.call(0x5b2ba0, { n: 3, thisEcx: true, calleeClean: true }); // 5b2881: call 0x5b2ba0
        R.push((R.ebx >>> 0)); // 5b2886: push ebx
        R.push(0x140); // 5b2887: push 0x140
        R.push(0x8); // 5b288c: push 8
        R.ecx = ((R.ebp >>> 0)) | 0; // 5b288e: mov ecx, ebp
        R.call(0x5b2ba0, { n: 3, thisEcx: true, calleeClean: true }); // 5b2890: call 0x5b2ba0
        R.push((R.ebx >>> 0)); // 5b2895: push ebx
        R.push(0x440); // 5b2896: push 0x440
        R.push(0x9); // 5b289b: push 9
        R.ecx = ((R.ebp >>> 0)) | 0; // 5b289d: mov ecx, ebp
        R.call(0x5b2ba0, { n: 3, thisEcx: true, calleeClean: true }); // 5b289f: call 0x5b2ba0
        R.push((R.ebx >>> 0)); // 5b28a4: push ebx
        R.push(0x90); // 5b28a5: push 0x90
        R.push(0xa); // 5b28aa: push 0xa
        R.ecx = ((R.ebp >>> 0)) | 0; // 5b28ac: mov ecx, ebp
        R.call(0x5b2ba0, { n: 3, thisEcx: true, calleeClean: true }); // 5b28ae: call 0x5b2ba0
        R.esi = (((R.ebp + 0x188b) | 0)) | 0; // 5b28b3: lea esi, [ebp + 0x188b]
        R.m.w32(((R.ebp + 0x584) | 0) >>> 0, 0x22a91); // 5b28b9: mov dword ptr [ebp + 0x584], 0x22a91
        R.ecx = (0x14) | 0; // 5b28c3: mov ecx, 0x14
        R.eax = (0x12121212) | 0; // 5b28c8: mov eax, 0x12121212
        R.m.w32(((R.esi) | 0) >>> 0, 0x15552221); // 5b28cd: mov dword ptr [esi], 0x15552221
        R.edi = (((R.esi + 0x8) | 0)) | 0; // 5b28d3: lea edi, [esi + 8]
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, 0xa); // 5b28d6: mov dword ptr [esi + 4], 0xa
        R.str('rep movsd'); // 5b28dd: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.m.w32(((R.ebp + 0x5b4) | 0) >>> 0, (R.eax >>> 0)); // 5b28df: mov dword ptr [ebp + 0x5b4], eax
        R.edi = (((R.ebp + 0x5bf) | 0)) | 0; // 5b28e5: lea edi, [ebp + 0x5bf]
        R.m.w32(((R.ebp + 0x5b8) | 0) >>> 0, (R.eax >>> 0)); // 5b28eb: mov dword ptr [ebp + 0x5b8], eax
        R.ecx = (0xb) | 0; // 5b28f1: mov ecx, 0xb
        R.m.w16(((R.ebp + 0x5bc) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 5b28f6: mov word ptr [ebp + 0x5bc], ax
        R.m.w8(((R.ebp + 0x5be) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5b28fd: mov byte ptr [ebp + 0x5be], al
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 5b2903: or eax, 0xffffffff
        R.str('rep stosd'); // 5b2906: rep stosd dword ptr es:[edi], eax
        R.ecx = ((R.ebp >>> 0)) | 0; // 5b2908: mov ecx, ebp
        R.call(0x5b7160, { n: 0, thisEcx: true, calleeClean: false }); // 5b290a: call 0x5b7160
        R.edi = (R.pop()) | 0; // 5b290f: pop edi
        R.m.w32(((R.ebp + 0x187f) | 0) >>> 0, 0x1); // 5b2910: mov dword ptr [ebp + 0x187f], 1
        R.m.w32(((R.ebp + 0x1883) | 0) >>> 0, (R.ebx >>> 0)); // 5b291a: mov dword ptr [ebp + 0x1883], ebx
        R.m.w32(((R.ebp + 0x1887) | 0) >>> 0, (R.ebx >>> 0)); // 5b2920: mov dword ptr [ebp + 0x1887], ebx
        R.eax = ((R.ebp >>> 0)) | 0; // 5b2926: mov eax, ebp
        R.esi = (R.pop()) | 0; // 5b2928: pop esi
        R.ebp = (R.pop()) | 0; // 5b2929: pop ebp
        R.ebx = (R.pop()) | 0; // 5b292a: pop ebx
        return R.ret(0); // 5b292b: ret 
      default: throw new Error(`f_5b27c0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
