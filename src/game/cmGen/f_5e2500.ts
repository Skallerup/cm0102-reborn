// 0x5e2500 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4a4850=1tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5e2500(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5e2500;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x5e2500:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 5e2500: mov eax, dword ptr [esp + 4]
        R.ecx = (R.m.u32(((R.ecx + 0x8) | 0) >>> 0)) | 0; // 5e2504: mov ecx, dword ptr [ecx + 8]
        R.push((R.ebx >>> 0)); // 5e2507: push ebx
        R.push((R.eax >>> 0)); // 5e2508: push eax
        R.call(0x4a4850, { n: 1, thisEcx: true, calleeClean: true }); // 5e2509: call 0x4a4850
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0xc) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5e250e: mov cl, byte ptr [esp + 0xc]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5e2512: mov bl, byte ptr [esp + 0x14]
        R.sub(((R.ecx >>> 0) & 0xff), 0x2, 8); // 5e2516: cmp cl, 2
        if (!R.cL) { pc = 0x5e259a; continue; } // 5e2519: jge 0x5e259a
        pc = 0x5e251b; continue;
      case 0x5e251b:
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 5e251b: test bl, bl
        if (R.cBE) { pc = 0x5e252f; continue; } // 5e251d: jbe 0x5e252f
        pc = 0x5e251f; continue;
      case 0x5e251f:
        R.sub(((R.ebx >>> 0) & 0xff), 0x3, 8); // 5e251f: cmp bl, 3
        if (R.cBE) { pc = 0x5e252d; continue; } // 5e2522: jbe 0x5e252d
        pc = 0x5e2524; continue;
      case 0x5e2524:
        R.sub(((R.ebx >>> 0) & 0xff), 0x4, 8); // 5e2524: cmp bl, 4
        if (!R.zf) { pc = 0x5e252f; continue; } // 5e2527: jne 0x5e252f
        pc = 0x5e2529; continue;
      case 0x5e2529:
        R.ebx = ((R.ebx & 0xffffff00) | (((0xa) & 0xff) << 0)) | 0; // 5e2529: mov bl, 0xa
        pc = 0x5e252f; continue; // 5e252b: jmp 0x5e252f
      case 0x5e252d:
        R.ebx = ((R.ebx & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 5e252d: mov bl, 1
        pc = 0x5e252f; continue;
      case 0x5e252f:
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 5e252f: mov ecx, dword ptr [esp + 0x18]
        R.ecx = (R.logic((R.ecx >>> 0) & 0xff, 32)) | 0; // 5e2533: and ecx, 0xff
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 5e2539: dec ecx
        R.sub((R.ecx >>> 0), 0x3, 32); // 5e253a: cmp ecx, 3
        if (!R.cBE) { pc = 0x5e2552; continue; } // 5e253d: ja 0x5e2552
        pc = 0x5e253f; continue;
      case 0x5e253f:
        pc = [0x5e2546, 0x5e2546, 0x5e254a, 0x5e254e][R.ecx >>> 0]; continue; // 5e253f: jmp dword ptr [ecx*4 + 0x5e25b0]
      case 0x5e2546:
        R.edx = ((R.edx & 0xffffff00) | (((0x5) & 0xff) << 0)) | 0; // 5e2546: mov dl, 5
        pc = 0x5e2556; continue; // 5e2548: jmp 0x5e2556
      case 0x5e254a:
        R.edx = ((R.edx & 0xffffff00) | (((0x9) & 0xff) << 0)) | 0; // 5e254a: mov dl, 9
        pc = 0x5e2556; continue; // 5e254c: jmp 0x5e2556
      case 0x5e254e:
        R.edx = ((R.edx & 0xffffff00) | (((0xa) & 0xff) << 0)) | 0; // 5e254e: mov dl, 0xa
        pc = 0x5e2556; continue; // 5e2550: jmp 0x5e2556
      case 0x5e2552:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5e2552: mov dl, byte ptr [esp + 0x18]
        pc = 0x5e2556; continue;
      case 0x5e2556:
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5e2556: mov ecx, dword ptr [esp + 0x10]
        R.ecx = (R.logic((R.ecx >>> 0) & 0xff, 32)) | 0; // 5e255a: and ecx, 0xff
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 5e2560: dec ecx
        R.sub((R.ecx >>> 0), 0x3, 32); // 5e2561: cmp ecx, 3
        if (!R.cBE) { pc = 0x5e259e; continue; } // 5e2564: ja 0x5e259e
        pc = 0x5e2566; continue;
      case 0x5e2566:
        pc = [0x5e256d, 0x5e256d, 0x5e257c, 0x5e258b][R.ecx >>> 0]; continue; // 5e2566: jmp dword ptr [ecx*4 + 0x5e25c0]
      case 0x5e256d:
        R.ecx = ((R.ecx & 0xffffff00) | (((0x5) & 0xff) << 0)) | 0; // 5e256d: mov cl, 5
        R.m.w8(((R.eax + 0x74) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5e256f: mov byte ptr [eax + 0x74], bl
        R.m.w8(((R.eax + 0x73) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 5e2572: mov byte ptr [eax + 0x73], cl
        R.m.w8(((R.eax + 0x75) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 5e2575: mov byte ptr [eax + 0x75], dl
        R.ebx = (R.pop()) | 0; // 5e2578: pop ebx
        return R.ret(5); // 5e2579: ret 0x14
      case 0x5e257c:
        R.ecx = ((R.ecx & 0xffffff00) | (((0x9) & 0xff) << 0)) | 0; // 5e257c: mov cl, 9
        R.m.w8(((R.eax + 0x74) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5e257e: mov byte ptr [eax + 0x74], bl
        R.m.w8(((R.eax + 0x73) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 5e2581: mov byte ptr [eax + 0x73], cl
        R.m.w8(((R.eax + 0x75) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 5e2584: mov byte ptr [eax + 0x75], dl
        R.ebx = (R.pop()) | 0; // 5e2587: pop ebx
        return R.ret(5); // 5e2588: ret 0x14
      case 0x5e258b:
        R.ecx = ((R.ecx & 0xffffff00) | (((0xa) & 0xff) << 0)) | 0; // 5e258b: mov cl, 0xa
        R.m.w8(((R.eax + 0x74) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5e258d: mov byte ptr [eax + 0x74], bl
        R.m.w8(((R.eax + 0x73) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 5e2590: mov byte ptr [eax + 0x73], cl
        R.m.w8(((R.eax + 0x75) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 5e2593: mov byte ptr [eax + 0x75], dl
        R.ebx = (R.pop()) | 0; // 5e2596: pop ebx
        return R.ret(5); // 5e2597: ret 0x14
      case 0x5e259a:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5e259a: mov dl, byte ptr [esp + 0x18]
        pc = 0x5e259e; continue;
      case 0x5e259e:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x10) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5e259e: mov cl, byte ptr [esp + 0x10]
        R.m.w8(((R.eax + 0x74) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5e25a2: mov byte ptr [eax + 0x74], bl
        R.m.w8(((R.eax + 0x73) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 5e25a5: mov byte ptr [eax + 0x73], cl
        R.m.w8(((R.eax + 0x75) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 5e25a8: mov byte ptr [eax + 0x75], dl
        R.ebx = (R.pop()) | 0; // 5e25ab: pop ebx
        return R.ret(5); // 5e25ac: ret 0x14
      default: throw new Error(`f_5e2500: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
