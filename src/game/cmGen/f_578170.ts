// 0x578170 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4a1c50=1tc, 577f70=0t, 5e8290=9, 6827d0=1tc, 6835c0=0t, 687970=1tc, 68aa80=0t, 79cee0=1tc, 90d130=0, 944c9f=0, 944cff=5t, 9452ca=1t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_578170(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x578170;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x578170:
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 578170: sub esp, 0x200
        R.push((R.ebx >>> 0)); // 578176: push ebx
        R.push((R.esi >>> 0)); // 578177: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 578178: mov esi, ecx
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 57817a: xor ebx, ebx
        R.push((R.ebx >>> 0)); // 57817c: push ebx
        R.m.w32(((R.esi + 0x4c) | 0) >>> 0, (R.ebx >>> 0)); // 57817d: mov dword ptr [esi + 0x4c], ebx
        R.call(0x687970, { n: 1, thisEcx: true, calleeClean: true }); // 578180: call 0x687970
        R.eax = (R.m.u32(((R.esi + 0xba) | 0) >>> 0)) | 0; // 578185: mov eax, dword ptr [esi + 0xba]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 57818b: cmp eax, ebx
        if (R.zf) { pc = 0x57819e; continue; } // 57818d: je 0x57819e
        pc = 0x57818f; continue;
      case 0x57818f:
        R.push((R.eax >>> 0)); // 57818f: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 578190: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 578195: add esp, 4
        R.m.w32(((R.esi + 0xba) | 0) >>> 0, (R.ebx >>> 0)); // 578198: mov dword ptr [esi + 0xba], ebx
        pc = 0x57819e; continue;
      case 0x57819e:
        R.ecx = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 57819e: mov ecx, dword ptr [esi + 8]
        R.sub((R.ecx >>> 0), (R.ebx >>> 0), 32); // 5781a1: cmp ecx, ebx
        if (R.zf) { pc = 0x5781ac; continue; } // 5781a3: je 0x5781ac
        pc = 0x5781a5; continue;
      case 0x5781a5:
        R.push(0x1); // 5781a5: push 1
        R.call(0x4a1c50, { n: 1, thisEcx: true, calleeClean: true }); // 5781a7: call 0x4a1c50
        pc = 0x5781ac; continue;
      case 0x5781ac:
        R.eax = (R.m.u32(((R.esi + 0x30) | 0) >>> 0)) | 0; // 5781ac: mov eax, dword ptr [esi + 0x30]
        R.push((R.edi >>> 0)); // 5781af: push edi
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 5781b0: xor edi, edi
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 5781b2: cmp eax, ebx
        if (R.cL) { pc = 0x5781ce; continue; } // 5781b4: jl 0x5781ce
        pc = 0x5781b6; continue;
      case 0x5781b6:
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 5781b6: mov eax, dword ptr [esi + 0xc]
        R.ecx = (R.m.u32(((R.eax + R.edi * 4) | 0) >>> 0)) | 0; // 5781b9: mov ecx, dword ptr [eax + edi*4]
        R.sub((R.ecx >>> 0), (R.ebx >>> 0), 32); // 5781bc: cmp ecx, ebx
        if (R.zf) { pc = 0x5781c6; continue; } // 5781be: je 0x5781c6
        pc = 0x5781c0; continue;
      case 0x5781c0:
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 5781c0: mov edx, dword ptr [ecx]
        R.push(0x1); // 5781c2: push 1
        R.callInd(R.m.u32(((R.edx) | 0) >>> 0)); // 5781c4: call dword ptr [edx]
        pc = 0x5781c6; continue;
      case 0x5781c6:
        R.eax = (R.m.u32(((R.esi + 0x30) | 0) >>> 0)) | 0; // 5781c6: mov eax, dword ptr [esi + 0x30]
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 5781c9: inc edi
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 5781ca: cmp edi, eax
        if (R.cLE) { pc = 0x5781b6; continue; } // 5781cc: jle 0x5781b6
        pc = 0x5781ce; continue;
      case 0x5781ce:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5781ce: mov eax, dword ptr [esi]
        R.m.w16(((R.esi + 0x40) | 0) >>> 0, R.incdec(R.m.u16(((R.esi + 0x40) | 0) >>> 0), 1, 16)); // 5781d0: inc word ptr [esi + 0x40]
        R.ecx = ((R.esi >>> 0)) | 0; // 5781d4: mov ecx, esi
        R.m.w32(((R.esi + 0x30) | 0) >>> 0, 0xffffffff); // 5781d6: mov dword ptr [esi + 0x30], 0xffffffff
        R.callInd(R.m.u32(((R.eax + 0x8c) | 0) >>> 0)); // 5781dd: call dword ptr [eax + 0x8c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5781e3: test eax, eax
        R.edi = (R.pop()) | 0; // 5781e5: pop edi
        if (!R.zf) { pc = 0x57821a; continue; } // 5781e6: jne 0x57821a
        pc = 0x5781e8; continue;
      case 0x5781e8:
        R.ecx = (((R.esp + 0x8) | 0)) | 0; // 5781e8: lea ecx, [esp + 8]
        R.edx = (((R.esp + 0x108) | 0)) | 0; // 5781ec: lea edx, [esp + 0x108]
        R.push((R.ecx >>> 0)); // 5781f3: push ecx
        R.push((R.edx >>> 0)); // 5781f4: push edx
        R.push((R.ebx >>> 0)); // 5781f5: push ebx
        R.push((R.ebx >>> 0)); // 5781f6: push ebx
        R.push(0x9c4424); // 5781f7: push 0x9c4424
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5781fc: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 578201: add esp, 0x14
        R.eax = (((R.esp + 0x8) | 0)) | 0; // 578204: lea eax, [esp + 8]
        R.ecx = (((R.esp + 0x108) | 0)) | 0; // 578208: lea ecx, [esp + 0x108]
        R.push(0x26c); // 57820f: push 0x26c
        R.push((R.eax >>> 0)); // 578214: push eax
        pc = 0x5782c9; continue; // 578215: jmp 0x5782c9
      case 0x57821a:
        R.ecx = ((R.esi >>> 0)) | 0; // 57821a: mov ecx, esi
        R.call(0x577f70, { n: 0, thisEcx: true, calleeClean: false }); // 57821c: call 0x577f70
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 578221: test eax, eax
        if (!R.zf) { pc = 0x578255; continue; } // 578223: jne 0x578255
        pc = 0x578225; continue;
      case 0x578225:
        R.edx = (((R.esp + 0x108) | 0)) | 0; // 578225: lea edx, [esp + 0x108]
        R.eax = (((R.esp + 0x8) | 0)) | 0; // 57822c: lea eax, [esp + 8]
        R.push((R.edx >>> 0)); // 578230: push edx
        R.push((R.eax >>> 0)); // 578231: push eax
        R.push((R.ebx >>> 0)); // 578232: push ebx
        R.push((R.ebx >>> 0)); // 578233: push ebx
        R.push(0x9c4424); // 578234: push 0x9c4424
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 578239: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 57823e: add esp, 0x14
        R.ecx = (((R.esp + 0x108) | 0)) | 0; // 578241: lea ecx, [esp + 0x108]
        R.edx = (((R.esp + 0x8) | 0)) | 0; // 578248: lea edx, [esp + 8]
        R.push(0x273); // 57824c: push 0x273
        R.push((R.ecx >>> 0)); // 578251: push ecx
        R.push((R.edx >>> 0)); // 578252: push edx
        pc = 0x5782ca; continue; // 578253: jmp 0x5782ca
      case 0x578255:
        R.ecx = ((R.esi >>> 0)) | 0; // 578255: mov ecx, esi
        R.call(0x6835c0, { n: 0, thisEcx: true, calleeClean: false }); // 578257: call 0x6835c0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 57825c: test eax, eax
        if (!R.zf) { pc = 0x578290; continue; } // 57825e: jne 0x578290
        pc = 0x578260; continue;
      case 0x578260:
        R.eax = (((R.esp + 0x108) | 0)) | 0; // 578260: lea eax, [esp + 0x108]
        R.ecx = (((R.esp + 0x8) | 0)) | 0; // 578267: lea ecx, [esp + 8]
        R.push((R.eax >>> 0)); // 57826b: push eax
        R.push((R.ecx >>> 0)); // 57826c: push ecx
        R.push((R.ebx >>> 0)); // 57826d: push ebx
        R.push((R.ebx >>> 0)); // 57826e: push ebx
        R.push(0x9c4424); // 57826f: push 0x9c4424
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 578274: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 578279: add esp, 0x14
        R.edx = (((R.esp + 0x108) | 0)) | 0; // 57827c: lea edx, [esp + 0x108]
        R.eax = (((R.esp + 0x8) | 0)) | 0; // 578283: lea eax, [esp + 8]
        R.push(0x279); // 578287: push 0x279
        R.push((R.edx >>> 0)); // 57828c: push edx
        R.push((R.eax >>> 0)); // 57828d: push eax
        pc = 0x5782ca; continue; // 57828e: jmp 0x5782ca
      case 0x578290:
        R.push((R.ebx >>> 0)); // 578290: push ebx
        R.ecx = ((R.esi >>> 0)) | 0; // 578291: mov ecx, esi
        R.call(0x6827d0, { n: 1, thisEcx: true, calleeClean: true }); // 578293: call 0x6827d0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 578298: test eax, eax
        if (!R.zf) { pc = 0x578301; continue; } // 57829a: jne 0x578301
        pc = 0x57829c; continue;
      case 0x57829c:
        R.ecx = (((R.esp + 0x108) | 0)) | 0; // 57829c: lea ecx, [esp + 0x108]
        R.edx = (((R.esp + 0x8) | 0)) | 0; // 5782a3: lea edx, [esp + 8]
        R.push((R.ecx >>> 0)); // 5782a7: push ecx
        R.push((R.edx >>> 0)); // 5782a8: push edx
        R.push((R.ebx >>> 0)); // 5782a9: push ebx
        R.push((R.ebx >>> 0)); // 5782aa: push ebx
        R.push(0x9c4424); // 5782ab: push 0x9c4424
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5782b0: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5782b5: add esp, 0x14
        R.eax = (((R.esp + 0x108) | 0)) | 0; // 5782b8: lea eax, [esp + 0x108]
        R.ecx = (((R.esp + 0x8) | 0)) | 0; // 5782bf: lea ecx, [esp + 8]
        R.push(0x280); // 5782c3: push 0x280
        R.push((R.eax >>> 0)); // 5782c8: push eax
        pc = 0x5782c9; continue;
      case 0x5782c9:
        R.push((R.ecx >>> 0)); // 5782c9: push ecx
        pc = 0x5782ca; continue;
      case 0x5782ca:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5782ca: call 0x90d130
        R.push((R.eax >>> 0)); // 5782cf: push eax
        R.push(0x9870e8); // 5782d0: push 0x9870e8
        R.push(0xae24d0); // 5782d5: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5782da: call 0x944c9f
        R.push((R.ebx >>> 0)); // 5782df: push ebx
        R.push(0xae24d0); // 5782e0: push 0xae24d0
        R.push(0x9870e0); // 5782e5: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 5782ea: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5782ef: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 5782f2: mov dword ptr [0xb67a34], ebx
        R.esi = (R.pop()) | 0; // 5782f8: pop esi
        R.ebx = (R.pop()) | 0; // 5782f9: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 5782fa: add esp, 0x200
        return R.ret(0); // 578300: ret 
      case 0x578301:
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 578301: mov edx, dword ptr [esi]
        R.ecx = ((R.esi >>> 0)) | 0; // 578303: mov ecx, esi
        R.callInd(R.m.u32(((R.edx + 0x5c) | 0) >>> 0)); // 578305: call dword ptr [edx + 0x5c]
        R.ecx = ((R.esi >>> 0)) | 0; // 578308: mov ecx, esi
        R.call(0x68aa80, { n: 0, thisEcx: true, calleeClean: false }); // 57830a: call 0x68aa80
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 57830f: mov eax, dword ptr [esi + 4]
        R.ecx = (R.m.u32(((0xb74340) | 0) >>> 0)) | 0; // 578312: mov ecx, dword ptr [0xb74340]
        R.push((R.eax >>> 0)); // 578318: push eax
        R.call(0x79cee0, { n: 1, thisEcx: true, calleeClean: true }); // 578319: call 0x79cee0
        R.esi = (R.pop()) | 0; // 57831e: pop esi
        R.ebx = (R.pop()) | 0; // 57831f: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 578320: add esp, 0x200
        return R.ret(0); // 578326: ret 
      default: throw new Error(`f_578170: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
