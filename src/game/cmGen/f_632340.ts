// 0x632340 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 521e60=0, 521eb0=16, 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t, 944e46=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_632340(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x632340;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x632340:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 632340: mov al, byte ptr [esp + 4]
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 632344: sub esp, 0x200
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 63234a: cmp al, 0xff
        R.push((R.ebx >>> 0)); // 63234c: push ebx
        R.push((R.esi >>> 0)); // 63234d: push esi
        R.push((R.edi >>> 0)); // 63234e: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 63234f: mov edi, ecx
        if (!R.zf) { pc = 0x6323e8; continue; } // 632351: jne 0x6323e8
        pc = 0x632357; continue;
      case 0x632357:
        R.eax = (R.m.u32(((R.esp + 0x21c) | 0) >>> 0)) | 0; // 632357: mov eax, dword ptr [esp + 0x21c]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 63235e: xor ebx, ebx
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 632360: cmp eax, ebx
        if (R.zf) { pc = 0x632366; continue; } // 632362: je 0x632366
        pc = 0x632364; continue;
      case 0x632364:
        R.m.w32(((R.eax) | 0) >>> 0, (R.ebx >>> 0)); // 632364: mov dword ptr [eax], ebx
        pc = 0x632366; continue;
      case 0x632366:
        R.eax = (R.m.u32(((R.esp + 0x214) | 0) >>> 0)) | 0; // 632366: mov eax, dword ptr [esp + 0x214]
        R.ecx = (R.m.u32(((R.esp + 0x218) | 0) >>> 0)) | 0; // 63236d: mov ecx, dword ptr [esp + 0x218]
        R.push(0x68); // 632374: push 0x68
        R.m.w16(((R.eax) | 0) >>> 0, 0x1); // 632376: mov word ptr [eax], 1
        R.m.w16(((R.ecx) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 63237b: mov word ptr [ecx], bx
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 63237e: call 0x944e46
        R.esi = ((R.eax >>> 0)) | 0; // 632383: mov esi, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 632385: add esp, 4
        R.sub((R.esi >>> 0), (R.ebx >>> 0), 32); // 632388: cmp esi, ebx
        if (!R.zf) { pc = 0x6323f6; continue; } // 63238a: jne 0x6323f6
        pc = 0x63238c; continue;
      case 0x63238c:
        R.edx = (((R.esp + 0xc) | 0)) | 0; // 63238c: lea edx, [esp + 0xc]
        R.eax = (((R.esp + 0x10c) | 0)) | 0; // 632390: lea eax, [esp + 0x10c]
        R.push((R.edx >>> 0)); // 632397: push edx
        R.push((R.eax >>> 0)); // 632398: push eax
        R.push((R.ebx >>> 0)); // 632399: push ebx
        R.push((R.ebx >>> 0)); // 63239a: push ebx
        R.push(0x9e9d94); // 63239b: push 0x9e9d94
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 6323a0: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 6323a5: add esp, 0x14
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 6323a8: lea ecx, [esp + 0xc]
        R.edx = (((R.esp + 0x10c) | 0)) | 0; // 6323ac: lea edx, [esp + 0x10c]
        R.push(0x9a); // 6323b3: push 0x9a
        R.push((R.ecx >>> 0)); // 6323b8: push ecx
        R.push((R.edx >>> 0)); // 6323b9: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 6323ba: call 0x90d130
        R.push((R.eax >>> 0)); // 6323bf: push eax
        R.push(0x9870e8); // 6323c0: push 0x9870e8
        R.push(0xae24d0); // 6323c5: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 6323ca: call 0x944c9f
        R.push((R.ebx >>> 0)); // 6323cf: push ebx
        R.push(0xae24d0); // 6323d0: push 0xae24d0
        R.push(0x9870e0); // 6323d5: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 6323da: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 6323df: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 6323e2: mov dword ptr [0xb67a34], ebx
        pc = 0x6323e8; continue;
      case 0x6323e8:
        R.edi = (R.pop()) | 0; // 6323e8: pop edi
        R.esi = (R.pop()) | 0; // 6323e9: pop esi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6323ea: xor eax, eax
        R.ebx = (R.pop()) | 0; // 6323ec: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 6323ed: add esp, 0x200
        return R.ret(4); // 6323f3: ret 0x10
      case 0x6323f6:
        R.eax = (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 6323f6: movsx eax, word ptr [edi + 0x40]
        R.push((R.eax >>> 0)); // 6323fa: push eax
        R.push(0x5); // 6323fb: push 5
        R.push((R.ebx >>> 0)); // 6323fd: push ebx
        R.push(0x9); // 6323fe: push 9
        R.push(0xa); // 632400: push 0xa
        R.push((R.ebx >>> 0)); // 632402: push ebx
        R.push((R.esi >>> 0)); // 632403: push esi
        R.call(0x521e60, { n: 0, thisEcx: false, calleeClean: false }); // 632404: call 0x521e60
        R.ecx = (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 632409: movsx ecx, word ptr [edi + 0x40]
        R.push((R.ebx >>> 0)); // 63240d: push ebx
        R.edi = (0x2) | 0; // 63240e: mov edi, 2
        R.push((R.ecx >>> 0)); // 632413: push ecx
        R.push((R.edi >>> 0)); // 632414: push edi
        R.push((R.edi >>> 0)); // 632415: push edi
        R.push(0x1); // 632416: push 1
        R.push((R.ebx >>> 0)); // 632418: push ebx
        R.push(0x1a); // 632419: push 0x1a
        R.push((R.ebx >>> 0)); // 63241b: push ebx
        R.push((R.esi >>> 0)); // 63241c: push esi
        R.call(0x521eb0, { n: 16, thisEcx: false, calleeClean: false }); // 63241d: call 0x521eb0
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 632422: add esp, 0x40
        R.m.w16(((R.esi + 0x18) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 632425: mov word ptr [esi + 0x18], di
        R.m.w16(((R.esi + 0x1c) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 632429: mov word ptr [esi + 0x1c], di
        R.m.w16(((R.esi + 0x7) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 63242d: mov word ptr [esi + 7], bx
        R.m.w16(((R.esi + 0x9) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 632431: mov word ptr [esi + 9], bx
        R.m.w16(((R.esi + 0xb) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 632435: mov word ptr [esi + 0xb], bx
        R.m.w16(((R.esi + 0xd) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 632439: mov word ptr [esi + 0xd], bx
        R.m.w8(((R.esi + 0x17) | 0) >>> 0, 0x8); // 63243d: mov byte ptr [esi + 0x17], 8
        R.m.w16(((R.esi + 0x1a) | 0) >>> 0, 0x1); // 632441: mov word ptr [esi + 0x1a], 1
        R.m.w16(((R.esi + 0xf) | 0) >>> 0, 0x3); // 632447: mov word ptr [esi + 0xf], 3
        R.m.w16(((R.esi + 0x1e) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 63244d: mov word ptr [esi + 0x1e], bx
        R.m.w8(((R.esi + 0x20) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 632451: mov byte ptr [esi + 0x20], bl
        R.m.w8(((R.esi + 0x21) | 0) >>> 0, 0x2); // 632454: mov byte ptr [esi + 0x21], 2
        R.m.w8(((R.esi + 0x22) | 0) >>> 0, 0x7); // 632458: mov byte ptr [esi + 0x22], 7
        R.m.w32(((R.esi + 0x5c) | 0) >>> 0, (R.ebx >>> 0)); // 63245c: mov dword ptr [esi + 0x5c], ebx
        R.m.w32(((R.esi + 0x60) | 0) >>> 0, (R.ebx >>> 0)); // 63245f: mov dword ptr [esi + 0x60], ebx
        R.m.w32(((R.esi + 0x64) | 0) >>> 0, (R.ebx >>> 0)); // 632462: mov dword ptr [esi + 0x64], ebx
        R.eax = ((R.esi >>> 0)) | 0; // 632465: mov eax, esi
        R.edi = (R.pop()) | 0; // 632467: pop edi
        R.esi = (R.pop()) | 0; // 632468: pop esi
        R.ebx = (R.pop()) | 0; // 632469: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 63246a: add esp, 0x200
        return R.ret(4); // 632470: ret 0x10
      default: throw new Error(`f_632340: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
