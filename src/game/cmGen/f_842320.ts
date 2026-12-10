// 0x842320 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4cf5a0=1tc, 4d71b0=2tc, 5444a0=2, 547af0=3, 547d60=2, 842c00=2tc, 8cca10=2tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_842320(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x842320;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x842320:
        R.push((R.ebx >>> 0)); // 842320: push ebx
        R.push((R.ebp >>> 0)); // 842321: push ebp
        R.push((R.esi >>> 0)); // 842322: push esi
        R.push((R.edi >>> 0)); // 842323: push edi
        R.edi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 842324: mov edi, dword ptr [esp + 0x14]
        R.push(0x0); // 842328: push 0
        R.ebp = ((R.ecx >>> 0)) | 0; // 84232a: mov ebp, ecx
        R.push((R.edi >>> 0)); // 84232c: push edi
        R.call(0x5444a0, { n: 2, thisEcx: false, calleeClean: false }); // 84232d: call 0x5444a0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 842332: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 842335: test eax, eax
        if (!R.zf) { pc = 0x8423df; continue; } // 842337: jne 0x8423df
        pc = 0x84233d; continue;
      case 0x84233d:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 84233d: mov ecx, dword ptr [0xae1050]
        R.push((R.edi >>> 0)); // 842343: push edi
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 842344: call 0x4cf5a0
        R.esi = ((R.eax >>> 0)) | 0; // 842349: mov esi, eax
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 84234b: test esi, esi
        if (R.zf) { pc = 0x8423df; continue; } // 84234d: je 0x8423df
        pc = 0x842353; continue;
      case 0x842353:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x4f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 842353: mov al, byte ptr [esi + 0x4f]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi + 0x4e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 842356: mov bl, byte ptr [esi + 0x4e]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xf, 8)) & 0xff) << 0)) | 0; // 842359: and al, 0xf
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) | 0x1, 8)) & 0xff) << 0)) | 0; // 84235b: or bl, 1
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) | 0x70, 8)) & 0xff) << 0)) | 0; // 84235e: or al, 0x70
        R.m.w8(((R.esi + 0x4e) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 842360: mov byte ptr [esi + 0x4e], bl
        R.m.w8(((R.esi + 0x4f) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 842363: mov byte ptr [esi + 0x4f], al
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 842366: mov ecx, dword ptr [0xde1f54]
        R.push(0x0); // 84236c: push 0
        R.push((R.edi >>> 0)); // 84236e: push edi
        R.call(0x8cca10, { n: 2, thisEcx: true, calleeClean: true }); // 84236f: call 0x8cca10
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 842374: test eax, eax
        if (!R.zf) { pc = 0x8423df; continue; } // 842376: jne 0x8423df
        pc = 0x842378; continue;
      case 0x842378:
        R.ecx = (R.m.u32(((R.edi + 0x39) | 0) >>> 0)) | 0; // 842378: mov ecx, dword ptr [edi + 0x39]
        R.push((R.ecx >>> 0)); // 84237b: push ecx
        R.push((R.edi >>> 0)); // 84237c: push edi
        R.call(0x547d60, { n: 2, thisEcx: false, calleeClean: false }); // 84237d: call 0x547d60
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 842382: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 842385: test eax, eax
        if (!R.zf) { pc = 0x8423a8; continue; } // 842387: jne 0x8423a8
        pc = 0x842389; continue;
      case 0x842389:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 842389: mov bl, byte ptr [esi + 0x44]
        R.push(0x64); // 84238c: push 0x64
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 84238e: call 0x90cfc0
        R.push(0x64); // 842393: push 0x64
        R.esi = ((R.eax >>> 0)) | 0; // 842395: mov esi, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 842397: call 0x90cfc0
        R.edx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 84239c: movsx edx, bl
        R.esi = (R.sub((R.esi >>> 0), (R.eax >>> 0), 32)) | 0; // 84239f: sub esi, eax
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 8423a1: add esp, 8
        R.sub((R.edx >>> 0), (R.esi >>> 0), 32); // 8423a4: cmp edx, esi
        if (R.cLE) { pc = 0x8423bd; continue; } // 8423a6: jle 0x8423bd
        pc = 0x8423a8; continue;
      case 0x8423a8:
        R.eax = (R.m.u32(((R.edi + 0x39) | 0) >>> 0)) | 0; // 8423a8: mov eax, dword ptr [edi + 0x39]
        R.push(0x1); // 8423ab: push 1
        R.ecx = (R.m.u32(((R.eax + 0xcf) | 0) >>> 0)) | 0; // 8423ad: mov ecx, dword ptr [eax + 0xcf]
        R.push((R.ecx >>> 0)); // 8423b3: push ecx
        R.push((R.edi >>> 0)); // 8423b4: push edi
        R.call(0x547af0, { n: 3, thisEcx: false, calleeClean: false }); // 8423b5: call 0x547af0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 8423ba: add esp, 0xc
        pc = 0x8423bd; continue;
      case 0x8423bd:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 8423bd: mov eax, dword ptr [esp + 0x18]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8423c1: test eax, eax
        if (R.zf) { pc = 0x8423df; continue; } // 8423c3: je 0x8423df
        pc = 0x8423c5; continue;
      case 0x8423c5:
        R.push(0x1); // 8423c5: push 1
        R.push((R.edi >>> 0)); // 8423c7: push edi
        R.ecx = ((R.ebp >>> 0)) | 0; // 8423c8: mov ecx, ebp
        R.call(0x842c00, { n: 2, thisEcx: true, calleeClean: true }); // 8423ca: call 0x842c00
        R.edx = (R.m.u32(((R.edi + 0x39) | 0) >>> 0)) | 0; // 8423cf: mov edx, dword ptr [edi + 0x39]
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8423d2: mov ecx, dword ptr [0xae1050]
        R.push((R.edx >>> 0)); // 8423d8: push edx
        R.push((R.edi >>> 0)); // 8423d9: push edi
        R.call(0x4d71b0, { n: 2, thisEcx: true, calleeClean: true }); // 8423da: call 0x4d71b0
        pc = 0x8423df; continue;
      case 0x8423df:
        R.edi = (R.pop()) | 0; // 8423df: pop edi
        R.esi = (R.pop()) | 0; // 8423e0: pop esi
        R.ebp = (R.pop()) | 0; // 8423e1: pop ebp
        R.ebx = (R.pop()) | 0; // 8423e2: pop ebx
        return R.ret(2); // 8423e3: ret 8
      default: throw new Error(`f_842320: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
