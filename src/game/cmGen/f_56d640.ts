// 0x56d640 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 521e60=0, 521eb0=16, 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t, 944e46=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_56d640(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x56d640;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x56d640:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 56d640: mov al, byte ptr [esp + 4]
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 56d644: sub esp, 0x200
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 56d64a: cmp al, 0xff
        R.push((R.ebx >>> 0)); // 56d64c: push ebx
        R.push((R.esi >>> 0)); // 56d64d: push esi
        R.push((R.edi >>> 0)); // 56d64e: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 56d64f: mov edi, ecx
        if (!R.zf) { pc = 0x56d6e8; continue; } // 56d651: jne 0x56d6e8
        pc = 0x56d657; continue;
      case 0x56d657:
        R.eax = (R.m.u32(((R.esp + 0x21c) | 0) >>> 0)) | 0; // 56d657: mov eax, dword ptr [esp + 0x21c]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 56d65e: xor ebx, ebx
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 56d660: cmp eax, ebx
        if (R.zf) { pc = 0x56d666; continue; } // 56d662: je 0x56d666
        pc = 0x56d664; continue;
      case 0x56d664:
        R.m.w32(((R.eax) | 0) >>> 0, (R.ebx >>> 0)); // 56d664: mov dword ptr [eax], ebx
        pc = 0x56d666; continue;
      case 0x56d666:
        R.eax = (R.m.u32(((R.esp + 0x214) | 0) >>> 0)) | 0; // 56d666: mov eax, dword ptr [esp + 0x214]
        R.ecx = (R.m.u32(((R.esp + 0x218) | 0) >>> 0)) | 0; // 56d66d: mov ecx, dword ptr [esp + 0x218]
        R.push(0x68); // 56d674: push 0x68
        R.m.w16(((R.eax) | 0) >>> 0, 0x1); // 56d676: mov word ptr [eax], 1
        R.m.w16(((R.ecx) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 56d67b: mov word ptr [ecx], bx
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 56d67e: call 0x944e46
        R.esi = ((R.eax >>> 0)) | 0; // 56d683: mov esi, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 56d685: add esp, 4
        R.sub((R.esi >>> 0), (R.ebx >>> 0), 32); // 56d688: cmp esi, ebx
        if (!R.zf) { pc = 0x56d6f6; continue; } // 56d68a: jne 0x56d6f6
        pc = 0x56d68c; continue;
      case 0x56d68c:
        R.edx = (((R.esp + 0xc) | 0)) | 0; // 56d68c: lea edx, [esp + 0xc]
        R.eax = (((R.esp + 0x10c) | 0)) | 0; // 56d690: lea eax, [esp + 0x10c]
        R.push((R.edx >>> 0)); // 56d697: push edx
        R.push((R.eax >>> 0)); // 56d698: push eax
        R.push((R.ebx >>> 0)); // 56d699: push ebx
        R.push((R.ebx >>> 0)); // 56d69a: push ebx
        R.push(0x9c425c); // 56d69b: push 0x9c425c
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 56d6a0: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 56d6a5: add esp, 0x14
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 56d6a8: lea ecx, [esp + 0xc]
        R.edx = (((R.esp + 0x10c) | 0)) | 0; // 56d6ac: lea edx, [esp + 0x10c]
        R.push(0x9c); // 56d6b3: push 0x9c
        R.push((R.ecx >>> 0)); // 56d6b8: push ecx
        R.push((R.edx >>> 0)); // 56d6b9: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 56d6ba: call 0x90d130
        R.push((R.eax >>> 0)); // 56d6bf: push eax
        R.push(0x9870e8); // 56d6c0: push 0x9870e8
        R.push(0xae24d0); // 56d6c5: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 56d6ca: call 0x944c9f
        R.push((R.ebx >>> 0)); // 56d6cf: push ebx
        R.push(0xae24d0); // 56d6d0: push 0xae24d0
        R.push(0x9870e0); // 56d6d5: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 56d6da: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 56d6df: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 56d6e2: mov dword ptr [0xb67a34], ebx
        pc = 0x56d6e8; continue;
      case 0x56d6e8:
        R.edi = (R.pop()) | 0; // 56d6e8: pop edi
        R.esi = (R.pop()) | 0; // 56d6e9: pop esi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 56d6ea: xor eax, eax
        R.ebx = (R.pop()) | 0; // 56d6ec: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 56d6ed: add esp, 0x200
        return R.ret(4); // 56d6f3: ret 0x10
      case 0x56d6f6:
        R.eax = (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 56d6f6: movsx eax, word ptr [edi + 0x40]
        R.push((R.eax >>> 0)); // 56d6fa: push eax
        R.push(0x5); // 56d6fb: push 5
        R.push((R.ebx >>> 0)); // 56d6fd: push ebx
        R.push(0x6); // 56d6fe: push 6
        R.push(0x5); // 56d700: push 5
        R.push((R.ebx >>> 0)); // 56d702: push ebx
        R.push((R.esi >>> 0)); // 56d703: push esi
        R.call(0x521e60, { n: 0, thisEcx: false, calleeClean: false }); // 56d704: call 0x521e60
        R.ecx = (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 56d709: movsx ecx, word ptr [edi + 0x40]
        R.push(0x4); // 56d70d: push 4
        R.push((R.ecx >>> 0)); // 56d70f: push ecx
        R.push(0x1); // 56d710: push 1
        R.push(0x6); // 56d712: push 6
        R.push((R.ebx >>> 0)); // 56d714: push ebx
        R.push(0x7); // 56d715: push 7
        R.push(0xd); // 56d717: push 0xd
        R.push((R.ebx >>> 0)); // 56d719: push ebx
        R.push((R.esi >>> 0)); // 56d71a: push esi
        R.call(0x521eb0, { n: 16, thisEcx: false, calleeClean: false }); // 56d71b: call 0x521eb0
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 56d720: add esp, 0x40
        R.eax = (0x2) | 0; // 56d723: mov eax, 2
        R.m.w16(((R.esi + 0x18) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 56d728: mov word ptr [esi + 0x18], ax
        R.m.w16(((R.esi + 0x1c) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 56d72c: mov word ptr [esi + 0x1c], ax
        R.m.w16(((R.esi + 0x7) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 56d730: mov word ptr [esi + 7], bx
        R.m.w16(((R.esi + 0x9) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 56d734: mov word ptr [esi + 9], bx
        R.m.w16(((R.esi + 0xb) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 56d738: mov word ptr [esi + 0xb], bx
        R.m.w16(((R.esi + 0xd) | 0) >>> 0, 0x1); // 56d73c: mov word ptr [esi + 0xd], 1
        R.m.w8(((R.esi + 0x17) | 0) >>> 0, 0x6); // 56d742: mov byte ptr [esi + 0x17], 6
        R.m.w16(((R.esi + 0x1a) | 0) >>> 0, 0x1); // 56d746: mov word ptr [esi + 0x1a], 1
        R.m.w16(((R.esi + 0xf) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 56d74c: mov word ptr [esi + 0xf], bx
        R.m.w16(((R.esi + 0x1e) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 56d750: mov word ptr [esi + 0x1e], bx
        R.m.w8(((R.esi + 0x20) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 56d754: mov byte ptr [esi + 0x20], bl
        R.m.w8(((R.esi + 0x21) | 0) >>> 0, 0x1); // 56d757: mov byte ptr [esi + 0x21], 1
        R.m.w8(((R.esi + 0x22) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 56d75b: mov byte ptr [esi + 0x22], bl
        R.m.w32(((R.esi + 0x5c) | 0) >>> 0, (R.ebx >>> 0)); // 56d75e: mov dword ptr [esi + 0x5c], ebx
        R.m.w32(((R.esi + 0x60) | 0) >>> 0, (R.ebx >>> 0)); // 56d761: mov dword ptr [esi + 0x60], ebx
        R.m.w32(((R.esi + 0x64) | 0) >>> 0, (R.ebx >>> 0)); // 56d764: mov dword ptr [esi + 0x64], ebx
        R.eax = ((R.esi >>> 0)) | 0; // 56d767: mov eax, esi
        R.edi = (R.pop()) | 0; // 56d769: pop edi
        R.esi = (R.pop()) | 0; // 56d76a: pop esi
        R.ebx = (R.pop()) | 0; // 56d76b: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 56d76c: add esp, 0x200
        return R.ret(4); // 56d772: ret 0x10
      default: throw new Error(`f_56d640: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
