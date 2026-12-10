// 0x5ab230 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 48dd70=2, 5a9cf0=3tc, 5aa2d0=1tc, 5e8290=9, 68d0d0=2tc, 90d130=0, 944c9f=0, 944cf1=1, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5ab230(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5ab230;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x5ab230:
        R.eax = (0) | 0; // 5ab230: mov eax, dword ptr fs:[0]
        R.push(0xffffffff); // 5ab236: push -1
        R.push(0x95968e); // 5ab238: push 0x95968e
        R.push((R.eax >>> 0)); // 5ab23d: push eax
        /* fs */ // 5ab23e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x404, 32)) | 0; // 5ab245: sub esp, 0x404
        R.push((R.ebx >>> 0)); // 5ab24b: push ebx
        R.push((R.esi >>> 0)); // 5ab24c: push esi
        R.push((R.edi >>> 0)); // 5ab24d: push edi
        R.edi = (R.m.u32(((R.esp + 0x420) | 0) >>> 0)) | 0; // 5ab24e: mov edi, dword ptr [esp + 0x420]
        R.esi = ((R.ecx >>> 0)) | 0; // 5ab255: mov esi, ecx
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 5ab257: xor ebx, ebx
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x28) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5ab259: mov ax, word ptr [edi + 0x28]
        R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((R.esi + 0x1130) | 0) >>> 0), 16); // 5ab25d: cmp ax, word ptr [esi + 0x1130]
        if (R.zf) { pc = 0x5ab2db; continue; } // 5ab264: je 0x5ab2db
        pc = 0x5ab266; continue;
      case 0x5ab266:
        R.ecx = (R.m.u32(((R.esi + 0x112c) | 0) >>> 0)) | 0; // 5ab266: mov ecx, dword ptr [esi + 0x112c]
        R.sub((R.ecx >>> 0), (R.ebx >>> 0), 32); // 5ab26c: cmp ecx, ebx
        if (R.zf) { pc = 0x5ab285; continue; } // 5ab26e: je 0x5ab285
        pc = 0x5ab270; continue;
      case 0x5ab270:
        R.sub(R.m.u16(((R.ecx + 0x1130) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16); // 5ab270: cmp word ptr [ecx + 0x1130], ax
        if (R.zf) { pc = 0x5ab2c8; continue; } // 5ab277: je 0x5ab2c8
        pc = 0x5ab279; continue;
      case 0x5ab279:
        R.sub((R.ecx >>> 0), (R.ebx >>> 0), 32); // 5ab279: cmp ecx, ebx
        if (R.zf) { pc = 0x5ab285; continue; } // 5ab27b: je 0x5ab285
        pc = 0x5ab27d; continue;
      case 0x5ab27d:
        R.push((R.eax >>> 0)); // 5ab27d: push eax
        R.call(0x5aa2d0, { n: 1, thisEcx: true, calleeClean: true }); // 5ab27e: call 0x5aa2d0
        pc = 0x5ab2c8; continue; // 5ab283: jmp 0x5ab2c8
      case 0x5ab285:
        R.push(0x1184); // 5ab285: push 0x1184
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 5ab28a: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5ab28f: add esp, 4
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 5ab292: mov dword ptr [esp + 0xc], eax
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 5ab296: cmp eax, ebx
        R.m.w32(((R.esp + 0x418) | 0) >>> 0, (R.ebx >>> 0)); // 5ab298: mov dword ptr [esp + 0x418], ebx
        if (R.zf) { pc = 0x5ab2b1; continue; } // 5ab29f: je 0x5ab2b1
        pc = 0x5ab2a1; continue;
      case 0x5ab2a1:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x28) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5ab2a1: mov cx, word ptr [edi + 0x28]
        R.push((R.ebx >>> 0)); // 5ab2a5: push ebx
        R.push((R.esi >>> 0)); // 5ab2a6: push esi
        R.push((R.ecx >>> 0)); // 5ab2a7: push ecx
        R.ecx = ((R.eax >>> 0)) | 0; // 5ab2a8: mov ecx, eax
        R.call(0x5a9cf0, { n: 3, thisEcx: true, calleeClean: true }); // 5ab2aa: call 0x5a9cf0
        pc = 0x5ab2b3; continue; // 5ab2af: jmp 0x5ab2b3
      case 0x5ab2b1:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5ab2b1: xor eax, eax
        pc = 0x5ab2b3; continue;
      case 0x5ab2b3:
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 5ab2b3: cmp eax, ebx
        R.m.w32(((R.esp + 0x418) | 0) >>> 0, 0xffffffff); // 5ab2b5: mov dword ptr [esp + 0x418], 0xffffffff
        R.m.w32(((R.esi + 0x112c) | 0) >>> 0, (R.eax >>> 0)); // 5ab2c0: mov dword ptr [esi + 0x112c], eax
        if (R.zf) { pc = 0x5ab341; continue; } // 5ab2c6: je 0x5ab341
        pc = 0x5ab2c8; continue;
      case 0x5ab2c8:
        R.esi = (R.m.u32(((R.esi + 0x112c) | 0) >>> 0)) | 0; // 5ab2c8: mov esi, dword ptr [esi + 0x112c]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x28) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5ab2ce: mov ax, word ptr [edi + 0x28]
        R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((R.esi + 0x1130) | 0) >>> 0), 16); // 5ab2d2: cmp ax, word ptr [esi + 0x1130]
        if (!R.zf) { pc = 0x5ab266; continue; } // 5ab2d9: jne 0x5ab266
        pc = 0x5ab2db; continue;
      case 0x5ab2db:
        R.edx = (R.m.u32(((R.edi + 0x14) | 0) >>> 0)) | 0; // 5ab2db: mov edx, dword ptr [edi + 0x14]
        R.push(0x4f); // 5ab2de: push 0x4f
        R.push((R.edi >>> 0)); // 5ab2e0: push edi
        R.push((R.edi >>> 0)); // 5ab2e1: push edi
        R.push((R.edx >>> 0)); // 5ab2e2: push edx
        R.call(0x48dd70, { n: 2, thisEcx: false, calleeClean: false }); // 5ab2e3: call 0x48dd70
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5ab2e8: movsx ecx, al
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5ab2eb: xor eax, eax
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5ab2ed: add esp, 8
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x2a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5ab2f0: mov ax, word ptr [edi + 0x2a]
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 5ab2f4: lea edx, [eax + eax*2]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5ab2f7: xor eax, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x3f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5ab2f9: mov al, byte ptr [edi + 0x3f]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 5ab2fc: add edx, eax
        R.edx = (R.m.u32(((R.esi + R.edx * 4) | 0) >>> 0)) | 0; // 5ab2fe: mov edx, dword ptr [esi + edx*4]
        R.ecx = (R.m.u32(((R.edx + R.ecx * 4) | 0) >>> 0)) | 0; // 5ab301: mov ecx, dword ptr [edx + ecx*4]
        R.call(0x68d0d0, { n: 2, thisEcx: true, calleeClean: true }); // 5ab304: call 0x68d0d0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5ab309: test eax, eax
        if (!R.zf) { pc = 0x5ab3a3; continue; } // 5ab30b: jne 0x5ab3a3
        pc = 0x5ab311; continue;
      case 0x5ab311:
        R.eax = (((R.esp + 0x210) | 0)) | 0; // 5ab311: lea eax, [esp + 0x210]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 5ab318: lea ecx, [esp + 0x10]
        R.push((R.eax >>> 0)); // 5ab31c: push eax
        R.push((R.ecx >>> 0)); // 5ab31d: push ecx
        R.push((R.ebx >>> 0)); // 5ab31e: push ebx
        R.push((R.ebx >>> 0)); // 5ab31f: push ebx
        R.push(0x9cc208); // 5ab320: push 0x9cc208
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5ab325: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5ab32a: add esp, 0x14
        R.edx = (((R.esp + 0x210) | 0)) | 0; // 5ab32d: lea edx, [esp + 0x210]
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 5ab334: lea eax, [esp + 0x10]
        R.push(0x3eb); // 5ab338: push 0x3eb
        R.push((R.edx >>> 0)); // 5ab33d: push edx
        R.push((R.eax >>> 0)); // 5ab33e: push eax
        pc = 0x5ab375; continue; // 5ab33f: jmp 0x5ab375
      case 0x5ab341:
        R.ecx = (((R.esp + 0x110) | 0)) | 0; // 5ab341: lea ecx, [esp + 0x110]
        R.edx = (((R.esp + 0x310) | 0)) | 0; // 5ab348: lea edx, [esp + 0x310]
        R.push((R.ecx >>> 0)); // 5ab34f: push ecx
        R.push((R.edx >>> 0)); // 5ab350: push edx
        R.push((R.ebx >>> 0)); // 5ab351: push ebx
        R.push((R.ebx >>> 0)); // 5ab352: push ebx
        R.push(0x9cc208); // 5ab353: push 0x9cc208
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5ab358: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5ab35d: add esp, 0x14
        R.eax = (((R.esp + 0x110) | 0)) | 0; // 5ab360: lea eax, [esp + 0x110]
        R.ecx = (((R.esp + 0x310) | 0)) | 0; // 5ab367: lea ecx, [esp + 0x310]
        R.push(0x3ff); // 5ab36e: push 0x3ff
        R.push((R.eax >>> 0)); // 5ab373: push eax
        R.push((R.ecx >>> 0)); // 5ab374: push ecx
        pc = 0x5ab375; continue;
      case 0x5ab375:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5ab375: call 0x90d130
        R.push((R.eax >>> 0)); // 5ab37a: push eax
        R.push(0x9870e8); // 5ab37b: push 0x9870e8
        R.push(0xae24d0); // 5ab380: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5ab385: call 0x944c9f
        R.push((R.ebx >>> 0)); // 5ab38a: push ebx
        R.push(0xae24d0); // 5ab38b: push 0xae24d0
        R.push(0x9870e0); // 5ab390: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 5ab395: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5ab39a: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 5ab39d: mov dword ptr [0xb67a34], ebx
        pc = 0x5ab3a3; continue;
      case 0x5ab3a3:
        R.ecx = (R.m.u32(((R.esp + 0x410) | 0) >>> 0)) | 0; // 5ab3a3: mov ecx, dword ptr [esp + 0x410]
        R.edi = (R.pop()) | 0; // 5ab3aa: pop edi
        R.esi = (R.pop()) | 0; // 5ab3ab: pop esi
        R.ebx = (R.pop()) | 0; // 5ab3ac: pop ebx
        /* fs */ // 5ab3ad: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x410, 32)) | 0; // 5ab3b4: add esp, 0x410
        return R.ret(1); // 5ab3ba: ret 4
      default: throw new Error(`f_5ab230: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
