// 0x5e2120 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 549ef0=2tc, 5e11e0=0t, 5e16b0=1tc, 5e1cd0=0t, 5e8290=9, 6827d0=1tc, 6835c0=0t, 6847c0=2tc, 90d130=0, 944c9f=0, 944cff=5t, 9452ca=1t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5e2120(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5e2120;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x5e2120:
        R.push(0xffffffff); // 5e2120: push -1
        R.push(0x95a8e6); // 5e2122: push 0x95a8e6
        R.eax = (0) | 0; // 5e2127: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 5e212d: push eax
        /* fs */ // 5e212e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x218, 32)) | 0; // 5e2135: sub esp, 0x218
        R.push((R.ebx >>> 0)); // 5e213b: push ebx
        R.push((R.ebp >>> 0)); // 5e213c: push ebp
        R.push((R.esi >>> 0)); // 5e213d: push esi
        R.push((R.edi >>> 0)); // 5e213e: push edi
        R.edi = (R.m.u32(((R.esp + 0x238) | 0) >>> 0)) | 0; // 5e213f: mov edi, dword ptr [esp + 0x238]
        R.esi = ((R.ecx >>> 0)) | 0; // 5e2146: mov esi, ecx
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 5e2148: mov eax, dword ptr [edi]
        R.ecx = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 5e214a: mov ecx, dword ptr [edi + 4]
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 5e214d: mov dword ptr [esp + 0x20], eax
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.ecx >>> 0)); // 5e2151: mov dword ptr [esp + 0x24], ecx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esi + 0xb8) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5e2155: mov dx, word ptr [esi + 0xb8]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0xb6) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5e215c: mov ax, word ptr [esi + 0xb6]
        R.edx = ((R.edx & 0xffff0000) | (((R.add(((R.edx >>> 0) & 0xffff), R.m.u16(((R.esi + 0x40) | 0) >>> 0), 16)) & 0xffff) << 0)) | 0; // 5e2163: add dx, word ptr [esi + 0x40]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 5e2167: xor ebx, ebx
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 5e2169: lea ecx, [esp + 0x18]
        R.m.w32(((R.esp + 0x230) | 0) >>> 0, (R.ebx >>> 0)); // 5e216d: mov dword ptr [esp + 0x230], ebx
        R.push((R.edx >>> 0)); // 5e2174: push edx
        R.push((R.eax >>> 0)); // 5e2175: push eax
        R.call(0x549ef0, { n: 2, thisEcx: true, calleeClean: true }); // 5e2176: call 0x549ef0
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 5e217b: mov edx, dword ptr [edi]
        R.ecx = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 5e217d: mov ecx, dword ptr [edi + 4]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x1a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5e2180: mov ax, word ptr [esp + 0x1a]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edx >>> 0)); // 5e2185: mov dword ptr [esp + 0x10], edx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 5e2189: mov dword ptr [esp + 0x14], ecx
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x12) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5e218d: mov cx, word ptr [esp + 0x12]
        R.sub(((R.ecx >>> 0) & 0xffff), ((R.eax >>> 0) & 0xffff), 16); // 5e2192: cmp cx, ax
        R.m.w8(((R.esp + 0x230) | 0) >>> 0, 0x1); // 5e2195: mov byte ptr [esp + 0x230], 1
        if (R.cf) { pc = 0x5e22dc; continue; } // 5e219d: jb 0x5e22dc
        pc = 0x5e21a3; continue;
      case 0x5e21a3:
        R.ebp = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 5e21a3: mov ebp, dword ptr [esp + 0x18]
        if (!R.cBE) { pc = 0x5e21b9; continue; } // 5e21a7: ja 0x5e21b9
        pc = 0x5e21a9; continue;
      case 0x5e21a9:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 5e21a9: xor ecx, ecx
        R.sub(((R.edx >>> 0) & 0xffff), ((R.ebp >>> 0) & 0xffff), 16); // 5e21ab: cmp dx, bp
        R.ecx = ((R.ecx & 0xffffff00) | (((R.cL ? 1 : 0) & 0xff) << 0)) | 0; // 5e21ae: setl cl
        R.sub((R.ecx >>> 0), (R.ebx >>> 0), 32); // 5e21b1: cmp ecx, ebx
        if (!R.zf) { pc = 0x5e22dc; continue; } // 5e21b3: jne 0x5e22dc
        pc = 0x5e21b9; continue;
      case 0x5e21b9:
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 5e21b9: mov ecx, dword ptr [edi]
        R.edx = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 5e21bb: mov edx, dword ptr [edi + 4]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 5e21be: mov dword ptr [esp + 0x10], ecx
        R.sub(R.m.u16(((R.esp + 0x12) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16); // 5e21c2: cmp word ptr [esp + 0x12], ax
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edx >>> 0)); // 5e21c7: mov dword ptr [esp + 0x14], edx
        if (!R.zf) { pc = 0x5e2312; continue; } // 5e21cb: jne 0x5e2312
        pc = 0x5e21d1; continue;
      case 0x5e21d1:
        R.sub(((R.ecx >>> 0) & 0xffff), ((R.ebp >>> 0) & 0xffff), 16); // 5e21d1: cmp cx, bp
        if (!R.zf) { pc = 0x5e2312; continue; } // 5e21d4: jne 0x5e2312
        pc = 0x5e21da; continue;
      case 0x5e21da:
        R.sub(R.m.u32(((R.esi + 0x45) | 0) >>> 0), (R.ebx >>> 0), 32); // 5e21da: cmp dword ptr [esi + 0x45], ebx
        if (!R.zf) { pc = 0x5e2312; continue; } // 5e21dd: jne 0x5e2312
        pc = 0x5e21e3; continue;
      case 0x5e21e3:
        R.sub(R.m.u32(((R.esp + 0x23c) | 0) >>> 0), (R.ebx >>> 0), 32); // 5e21e3: cmp dword ptr [esp + 0x23c], ebx
        if (!R.zf) { pc = 0x5e2312; continue; } // 5e21ea: jne 0x5e2312
        pc = 0x5e21f0; continue;
      case 0x5e21f0:
        R.ecx = ((R.esi >>> 0)) | 0; // 5e21f0: mov ecx, esi
        R.call(0x5e1cd0, { n: 0, thisEcx: true, calleeClean: false }); // 5e21f2: call 0x5e1cd0
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5e21f7: mov eax, dword ptr [esi]
        R.ecx = ((R.esi >>> 0)) | 0; // 5e21f9: mov ecx, esi
        R.callInd(R.m.u32(((R.eax + 0x5c) | 0) >>> 0)); // 5e21fb: call dword ptr [eax + 0x5c]
        R.ecx = ((R.esi >>> 0)) | 0; // 5e21fe: mov ecx, esi
        R.call(0x5e11e0, { n: 0, thisEcx: true, calleeClean: false }); // 5e2200: call 0x5e11e0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5e2205: test eax, eax
        if (!R.zf) { pc = 0x5e2239; continue; } // 5e2207: jne 0x5e2239
        pc = 0x5e2209; continue;
      case 0x5e2209:
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 5e2209: lea ecx, [esp + 0x28]
        R.edx = (((R.esp + 0x128) | 0)) | 0; // 5e220d: lea edx, [esp + 0x128]
        R.push((R.ecx >>> 0)); // 5e2214: push ecx
        R.push((R.edx >>> 0)); // 5e2215: push edx
        R.push((R.ebx >>> 0)); // 5e2216: push ebx
        R.push((R.ebx >>> 0)); // 5e2217: push ebx
        R.push(0x9cd640); // 5e2218: push 0x9cd640
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5e221d: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5e2222: add esp, 0x14
        R.eax = (((R.esp + 0x28) | 0)) | 0; // 5e2225: lea eax, [esp + 0x28]
        R.ecx = (((R.esp + 0x128) | 0)) | 0; // 5e2229: lea ecx, [esp + 0x128]
        R.push(0x3e7); // 5e2230: push 0x3e7
        R.push((R.eax >>> 0)); // 5e2235: push eax
        R.push((R.ecx >>> 0)); // 5e2236: push ecx
        pc = 0x5e22ae; continue; // 5e2237: jmp 0x5e22ae
      case 0x5e2239:
        R.ecx = ((R.esi >>> 0)) | 0; // 5e2239: mov ecx, esi
        R.call(0x6835c0, { n: 0, thisEcx: true, calleeClean: false }); // 5e223b: call 0x6835c0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5e2240: test eax, eax
        if (!R.zf) { pc = 0x5e2274; continue; } // 5e2242: jne 0x5e2274
        pc = 0x5e2244; continue;
      case 0x5e2244:
        R.edx = (((R.esp + 0x128) | 0)) | 0; // 5e2244: lea edx, [esp + 0x128]
        R.eax = (((R.esp + 0x28) | 0)) | 0; // 5e224b: lea eax, [esp + 0x28]
        R.push((R.edx >>> 0)); // 5e224f: push edx
        R.push((R.eax >>> 0)); // 5e2250: push eax
        R.push((R.ebx >>> 0)); // 5e2251: push ebx
        R.push((R.ebx >>> 0)); // 5e2252: push ebx
        R.push(0x9cd640); // 5e2253: push 0x9cd640
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5e2258: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5e225d: add esp, 0x14
        R.ecx = (((R.esp + 0x128) | 0)) | 0; // 5e2260: lea ecx, [esp + 0x128]
        R.edx = (((R.esp + 0x28) | 0)) | 0; // 5e2267: lea edx, [esp + 0x28]
        R.push(0x3ed); // 5e226b: push 0x3ed
        R.push((R.ecx >>> 0)); // 5e2270: push ecx
        R.push((R.edx >>> 0)); // 5e2271: push edx
        pc = 0x5e22ae; continue; // 5e2272: jmp 0x5e22ae
      case 0x5e2274:
        R.push((R.ebx >>> 0)); // 5e2274: push ebx
        R.ecx = ((R.esi >>> 0)) | 0; // 5e2275: mov ecx, esi
        R.call(0x6827d0, { n: 1, thisEcx: true, calleeClean: true }); // 5e2277: call 0x6827d0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5e227c: test eax, eax
        if (!R.zf) { pc = 0x5e22e0; continue; } // 5e227e: jne 0x5e22e0
        pc = 0x5e2280; continue;
      case 0x5e2280:
        R.eax = (((R.esp + 0x128) | 0)) | 0; // 5e2280: lea eax, [esp + 0x128]
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 5e2287: lea ecx, [esp + 0x28]
        R.push((R.eax >>> 0)); // 5e228b: push eax
        R.push((R.ecx >>> 0)); // 5e228c: push ecx
        R.push((R.ebx >>> 0)); // 5e228d: push ebx
        R.push((R.ebx >>> 0)); // 5e228e: push ebx
        R.push(0x9cd640); // 5e228f: push 0x9cd640
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5e2294: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5e2299: add esp, 0x14
        R.edx = (((R.esp + 0x128) | 0)) | 0; // 5e229c: lea edx, [esp + 0x128]
        R.eax = (((R.esp + 0x28) | 0)) | 0; // 5e22a3: lea eax, [esp + 0x28]
        R.push(0x3f4); // 5e22a7: push 0x3f4
        R.push((R.edx >>> 0)); // 5e22ac: push edx
        R.push((R.eax >>> 0)); // 5e22ad: push eax
        pc = 0x5e22ae; continue;
      case 0x5e22ae:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5e22ae: call 0x90d130
        R.push((R.eax >>> 0)); // 5e22b3: push eax
        R.push(0x9870e8); // 5e22b4: push 0x9870e8
        R.push(0xae24d0); // 5e22b9: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5e22be: call 0x944c9f
        R.push((R.ebx >>> 0)); // 5e22c3: push ebx
        R.push(0xae24d0); // 5e22c4: push 0xae24d0
        R.push(0x9870e0); // 5e22c9: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 5e22ce: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5e22d3: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 5e22d6: mov dword ptr [0xb67a34], ebx
        pc = 0x5e22dc; continue;
      case 0x5e22dc:
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 5e22dc: xor al, al
        pc = 0x5e2322; continue; // 5e22de: jmp 0x5e2322
      case 0x5e22e0:
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 5e22e0: xor ebp, ebp
        pc = 0x5e22e2; continue;
      case 0x5e22e2:
        R.push((R.ebp >>> 0)); // 5e22e2: push ebp
        R.ecx = ((R.esi >>> 0)) | 0; // 5e22e3: mov ecx, esi
        R.call(0x5e16b0, { n: 1, thisEcx: true, calleeClean: true }); // 5e22e5: call 0x5e16b0
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 5e22ea: inc ebp
        R.sub((R.ebp >>> 0), 0x2, 32); // 5e22eb: cmp ebp, 2
        if (R.cL) { pc = 0x5e22e2; continue; } // 5e22ee: jl 0x5e22e2
        pc = 0x5e22f0; continue;
      case 0x5e22f0:
        R.ecx = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 5e22f0: mov ecx, dword ptr [esi + 0xee]
        R.push((R.ecx >>> 0)); // 5e22f6: push ecx
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 5e22f7: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5e22fc: add esp, 4
        R.m.w32(((R.esi + 0xee) | 0) >>> 0, (R.ebx >>> 0)); // 5e22ff: mov dword ptr [esi + 0xee], ebx
        R.m.w32(((R.esi + 0xf2) | 0) >>> 0, (R.ebx >>> 0)); // 5e2305: mov dword ptr [esi + 0xf2], ebx
        R.m.w32(((R.esi + 0x45) | 0) >>> 0, 0x1); // 5e230b: mov dword ptr [esi + 0x45], 1
        pc = 0x5e2312; continue;
      case 0x5e2312:
        R.edx = (R.m.u32(((R.esp + 0x23c) | 0) >>> 0)) | 0; // 5e2312: mov edx, dword ptr [esp + 0x23c]
        R.ecx = ((R.esi >>> 0)) | 0; // 5e2319: mov ecx, esi
        R.push((R.edx >>> 0)); // 5e231b: push edx
        R.push((R.edi >>> 0)); // 5e231c: push edi
        R.call(0x6847c0, { n: 2, thisEcx: true, calleeClean: true }); // 5e231d: call 0x6847c0
        pc = 0x5e2322; continue;
      case 0x5e2322:
        R.ecx = (R.m.u32(((R.esp + 0x228) | 0) >>> 0)) | 0; // 5e2322: mov ecx, dword ptr [esp + 0x228]
        R.edi = (R.pop()) | 0; // 5e2329: pop edi
        R.esi = (R.pop()) | 0; // 5e232a: pop esi
        R.ebp = (R.pop()) | 0; // 5e232b: pop ebp
        R.ebx = (R.pop()) | 0; // 5e232c: pop ebx
        /* fs */ // 5e232d: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x224, 32)) | 0; // 5e2334: add esp, 0x224
        return R.ret(2); // 5e233a: ret 8
      default: throw new Error(`f_5e2120: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
