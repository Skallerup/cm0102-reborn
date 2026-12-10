// 0x5ee150 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e5ad0=2, 5e5cd0=1, 90ba90=3, 944c9f=0
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5ee150(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5ee150;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x5ee150:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 5ee150: mov eax, dword ptr [esp + 4]
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 5ee154: mov edx, dword ptr [esp + 0x14]
        R.push((R.ebp >>> 0)); // 5ee158: push ebp
        R.ebp = ((R.ecx >>> 0)) | 0; // 5ee159: mov ebp, ecx
        R.ecx = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 5ee15b: mov ecx, dword ptr [esp + 0xc]
        R.push((R.esi >>> 0)); // 5ee15f: push esi
        R.esi = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 5ee160: mov esi, dword ptr [esp + 0x34]
        R.m.w32(((R.ebp) | 0) >>> 0, (R.eax >>> 0)); // 5ee164: mov dword ptr [ebp], eax
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 5ee167: mov eax, dword ptr [esp + 0x24]
        R.m.w32(((R.ebp + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 5ee16b: mov dword ptr [ebp + 4], ecx
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 5ee16e: cmp edx, eax
        R.push((R.edi >>> 0)); // 5ee170: push edi
        R.m.w32(((R.ebp + 0x184) | 0) >>> 0, 0x0); // 5ee171: mov dword ptr [ebp + 0x184], 0
        if (R.cLE) { pc = 0x5ee1a1; continue; } // 5ee17b: jle 0x5ee1a1
        pc = 0x5ee17d; continue;
      case 0x5ee17d:
        R.logic((R.esi >>> 0) & 0x400, 32); // 5ee17d: test esi, 0x400
        if (R.zf) { pc = 0x5ee18d; continue; } // 5ee183: je 0x5ee18d
        pc = 0x5ee185; continue;
      case 0x5ee185:
        R.logic((R.esi >>> 0) & 0x4000, 32); // 5ee185: test esi, 0x4000
        if (R.zf) { pc = 0x5ee1a1; continue; } // 5ee18b: je 0x5ee1a1
        pc = 0x5ee18d; continue;
      case 0x5ee18d:
        R.eax = (((R.esp + 0x28) | 0)) | 0; // 5ee18d: lea eax, [esp + 0x28]
        R.push(0x4); // 5ee191: push 4
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 5ee193: lea ecx, [esp + 0x24]
        R.push((R.eax >>> 0)); // 5ee197: push eax
        R.push((R.ecx >>> 0)); // 5ee198: push ecx
        R.call(0x90ba90, { n: 3, thisEcx: false, calleeClean: false }); // 5ee199: call 0x90ba90
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 5ee19e: add esp, 0xc
        pc = 0x5ee1a1; continue;
      case 0x5ee1a1:
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 5ee1a1: mov eax, dword ptr [esp + 0x24]
        R.ecx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 5ee1a5: mov ecx, dword ptr [esp + 0x2c]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 5ee1a9: cmp eax, ecx
        if (R.cLE) { pc = 0x5ee1d5; continue; } // 5ee1ab: jle 0x5ee1d5
        pc = 0x5ee1ad; continue;
      case 0x5ee1ad:
        R.logic((R.esi >>> 0) & 0x400, 32); // 5ee1ad: test esi, 0x400
        if (R.zf) { pc = 0x5ee1bd; continue; } // 5ee1b3: je 0x5ee1bd
        pc = 0x5ee1b5; continue;
      case 0x5ee1b5:
        R.logic((R.esi >>> 0) & 0x4000, 32); // 5ee1b5: test esi, 0x4000
        if (R.zf) { pc = 0x5ee1d5; continue; } // 5ee1bb: je 0x5ee1d5
        pc = 0x5ee1bd; continue;
      case 0x5ee1bd:
        R.edx = (((R.esp + 0x2c) | 0)) | 0; // 5ee1bd: lea edx, [esp + 0x2c]
        R.push(0x4); // 5ee1c1: push 4
        R.eax = (((R.esp + 0x28) | 0)) | 0; // 5ee1c3: lea eax, [esp + 0x28]
        R.push((R.edx >>> 0)); // 5ee1c7: push edx
        R.push((R.eax >>> 0)); // 5ee1c8: push eax
        R.call(0x90ba90, { n: 3, thisEcx: false, calleeClean: false }); // 5ee1c9: call 0x90ba90
        R.eax = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 5ee1ce: mov eax, dword ptr [esp + 0x30]
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 5ee1d2: add esp, 0xc
        pc = 0x5ee1d5; continue;
      case 0x5ee1d5:
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 5ee1d5: mov ecx, dword ptr [esp + 0x20]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 5ee1d9: xor edx, edx
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 5ee1db: test ecx, ecx
        R.edx = ((R.edx & 0xffffff00) | (((R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 5ee1dd: setle dl
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 5ee1e0: dec edx
        R.edx = (R.logic((R.edx >>> 0) & (R.ecx >>> 0), 32)) | 0; // 5ee1e1: and edx, ecx
        R.ecx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 5ee1e3: mov ecx, dword ptr [esp + 0x28]
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.edx >>> 0)); // 5ee1e7: mov dword ptr [esp + 0x20], edx
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 5ee1eb: xor edx, edx
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5ee1ed: test eax, eax
        R.edx = ((R.edx & 0xffffff00) | (((R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 5ee1ef: setle dl
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 5ee1f2: dec edx
        R.edx = (R.logic((R.edx >>> 0) & (R.eax >>> 0), 32)) | 0; // 5ee1f3: and edx, eax
        R.eax = (0x31f) | 0; // 5ee1f5: mov eax, 0x31f
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 5ee1fa: cmp ecx, eax
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.edx >>> 0)); // 5ee1fc: mov dword ptr [esp + 0x24], edx
        if (R.cL) { pc = 0x5ee206; continue; } // 5ee200: jl 0x5ee206
        pc = 0x5ee202; continue;
      case 0x5ee202:
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.eax >>> 0)); // 5ee202: mov dword ptr [esp + 0x28], eax
        pc = 0x5ee206; continue;
      case 0x5ee206:
        R.ecx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 5ee206: mov ecx, dword ptr [esp + 0x2c]
        R.eax = (0x257) | 0; // 5ee20a: mov eax, 0x257
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 5ee20f: cmp ecx, eax
        if (R.cL) { pc = 0x5ee217; continue; } // 5ee211: jl 0x5ee217
        pc = 0x5ee213; continue;
      case 0x5ee213:
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.eax >>> 0)); // 5ee213: mov dword ptr [esp + 0x2c], eax
        pc = 0x5ee217; continue;
      case 0x5ee217:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x60) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5ee217: mov ax, word ptr [esp + 0x60]
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 5ee21c: or ecx, 0xffffffff
        R.sub(((R.eax >>> 0) & 0xffff), ((R.ecx >>> 0) & 0xffff), 16); // 5ee21f: cmp ax, cx
        R.push((R.ebx >>> 0)); // 5ee222: push ebx
        if (R.zf) { pc = 0x5ee373; continue; } // 5ee223: je 0x5ee373
        pc = 0x5ee229; continue;
      case 0x5ee229:
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5ee229: movsx eax, ax
        R.esi = (((R.eax + R.eax * 2) | 0)) | 0; // 5ee22c: lea esi, [eax + eax*2]
        R.esi = (R.shl((R.esi >>> 0), 0x6, 32)) | 0; // 5ee22f: shl esi, 6
        R.esi = (R.sub((R.esi >>> 0), (R.eax >>> 0), 32)) | 0; // 5ee232: sub esi, eax
        R.esi = (R.shl((R.esi >>> 0), 0x4, 32)) | 0; // 5ee234: shl esi, 4
        R.esi = (R.add((R.esi >>> 0), (R.eax >>> 0), 32)) | 0; // 5ee237: add esi, eax
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 5ee239: mov eax, dword ptr [ebp]
        R.sub(R.m.u16(((R.esi + R.eax + 0x20e) | 0) >>> 0), ((R.ecx >>> 0) & 0xffff), 16); // 5ee23c: cmp word ptr [esi + eax + 0x20e], cx
        if (R.zf) { pc = 0x5ee373; continue; } // 5ee244: je 0x5ee373
        pc = 0x5ee24a; continue;
      case 0x5ee24a:
        R.eax = (R.m.u32(((R.esp + 0x54) | 0) >>> 0)) | 0; // 5ee24a: mov eax, dword ptr [esp + 0x54]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5ee24e: test eax, eax
        if (!R.zf) { pc = 0x5ee257; continue; } // 5ee250: jne 0x5ee257
        pc = 0x5ee252; continue;
      case 0x5ee252:
        R.eax = (0xad9c64) | 0; // 5ee252: mov eax, 0xad9c64
        pc = 0x5ee257; continue;
      case 0x5ee257:
        R.ebx = (((R.ebp + 0x80) | 0)) | 0; // 5ee257: lea ebx, [ebp + 0x80]
        R.push((R.eax >>> 0)); // 5ee25d: push eax
        R.push(0x9cdc58); // 5ee25e: push 0x9cdc58
        R.push((R.ebx >>> 0)); // 5ee263: push ebx
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5ee264: call 0x944c9f
        R.edi = (R.m.u32(((R.esp + 0x58) | 0) >>> 0)) | 0; // 5ee269: mov edi, dword ptr [esp + 0x58]
        R.push((R.ebx >>> 0)); // 5ee26d: push ebx
        R.push((R.edi >>> 0)); // 5ee26e: push edi
        R.call(0x5e5ad0, { n: 5, thisEcx: false, calleeClean: false }); // 5ee26f: call 0x5e5ad0
        R.eax = (R.add((R.eax >>> 0), 0xf, 32)) | 0; // 5ee274: add eax, 0xf
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5ee277: add esp, 0x14
        R.sub((R.eax >>> 0), 0x7d, 32); // 5ee27a: cmp eax, 0x7d
        if (R.cLE) { pc = 0x5ee28e; continue; } // 5ee27d: jle 0x5ee28e
        pc = 0x5ee27f; continue;
      case 0x5ee27f:
        R.push((R.ebx >>> 0)); // 5ee27f: push ebx
        R.push((R.edi >>> 0)); // 5ee280: push edi
        R.call(0x5e5ad0, { n: 2, thisEcx: false, calleeClean: false }); // 5ee281: call 0x5e5ad0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5ee286: add esp, 8
        R.eax = (R.add((R.eax >>> 0), 0xf, 32)) | 0; // 5ee289: add eax, 0xf
        pc = 0x5ee293; continue; // 5ee28c: jmp 0x5ee293
      case 0x5ee28e:
        R.eax = (0x7d) | 0; // 5ee28e: mov eax, 0x7d
        pc = 0x5ee293; continue;
      case 0x5ee293:
        R.ecx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 5ee293: mov ecx, dword ptr [ebp]
        R.edx = (R.m.u32(((R.esi + R.ecx + 0x8) | 0) >>> 0)) | 0; // 5ee296: mov edx, dword ptr [esi + ecx + 8]
        R.ecx = (((R.esi + R.ecx + 0x8) | 0)) | 0; // 5ee29a: lea ecx, [esi + ecx + 8]
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 5ee29e: cmp eax, edx
        if (R.cLE) { pc = 0x5ee2a4; continue; } // 5ee2a0: jle 0x5ee2a4
        pc = 0x5ee2a2; continue;
      case 0x5ee2a2:
        R.m.w32(((R.ecx) | 0) >>> 0, (R.eax >>> 0)); // 5ee2a2: mov dword ptr [ecx], eax
        pc = 0x5ee2a4; continue;
      case 0x5ee2a4:
        R.edx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 5ee2a4: mov edx, dword ptr [ebp]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + R.edx + 0xbab) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5ee2a7: mov al, byte ptr [esi + edx + 0xbab]
        R.ecx = (((R.esi + R.edx) | 0)) | 0; // 5ee2ae: lea ecx, [esi + edx]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 5ee2b1: cmp al, 1
        if (!R.zf) { pc = 0x5ee2bf; continue; } // 5ee2b3: jne 0x5ee2bf
        pc = 0x5ee2b5; continue;
      case 0x5ee2b5:
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, 0x0); // 5ee2b5: mov dword ptr [esp + 0x34], 0
        pc = 0x5ee319; continue; // 5ee2bd: jmp 0x5ee319
      case 0x5ee2bf:
        R.ebx = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 5ee2bf: mov ebx, dword ptr [ebp + 4]
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 5ee2c2: xor edi, edi
        R.m.w16(((R.ecx + 0xb78) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 5ee2c4: mov word ptr [ecx + 0xb78], di
        pc = 0x5ee2cb; continue;
      case 0x5ee2cb:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ecx + 0xb78) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5ee2cb: mov ax, word ptr [ecx + 0xb78]
        R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((R.ecx + 0xb74) | 0) >>> 0), 16); // 5ee2d2: cmp ax, word ptr [ecx + 0xb74]
        if (!R.cL) { pc = 0x5ee307; continue; } // 5ee2d9: jge 0x5ee307
        pc = 0x5ee2db; continue;
      case 0x5ee2db:
        R.edx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5ee2db: movsx edx, ax
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 5ee2de: inc eax
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.ecx + R.edx * 2 + 0x212) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5ee2df: mov dx, word ptr [ecx + edx*2 + 0x212]
        R.m.w16(((R.ecx + 0xb78) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 5ee2e7: mov word ptr [ecx + 0xb78], ax
        R.sub(((R.edx >>> 0) & 0xffff), 0xffff, 16); // 5ee2ee: cmp dx, -1
        if (R.zf) { pc = 0x5ee307; continue; } // 5ee2f2: je 0x5ee307
        pc = 0x5ee2f4; continue;
      case 0x5ee2f4:
        R.edx = (((((R.edx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5ee2f4: movsx edx, dx
        R.eax = ((R.edx >>> 0)) | 0; // 5ee2f7: mov eax, edx
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 5ee2f9: shl eax, 5
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 5ee2fc: add eax, edx
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 5ee2fe: lea eax, [eax + eax*2]
        R.edi = (R.m.u32(((R.ebx + R.eax * 4 + 0x20) | 0) >>> 0)) | 0; // 5ee301: mov edi, dword ptr [ebx + eax*4 + 0x20]
        pc = 0x5ee2cb; continue; // 5ee305: jmp 0x5ee2cb
      case 0x5ee307:
        R.eax = (((R.edi + 0x1) | 0)) | 0; // 5ee307: lea eax, [edi + 1]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 5ee30a: xor ebx, ebx
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.ecx + 0xbab) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5ee30c: mov bl, byte ptr [ecx + 0xbab]
        R.edx = R.eax < 0 ? -1 : 0; // 5ee312: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ebx >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 5ee313: idiv ebx
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.edx >>> 0)); // 5ee315: mov dword ptr [esp + 0x34], edx
        pc = 0x5ee319; continue;
      case 0x5ee319:
        R.ecx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 5ee319: mov ecx, dword ptr [ebp]
        R.edx = (R.m.u32(((R.esp + 0x4c) | 0) >>> 0)) | 0; // 5ee31c: mov edx, dword ptr [esp + 0x4c]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 5ee320: xor ebx, ebx
        R.push((R.edx >>> 0)); // 5ee322: push edx
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi + R.ecx + 0xbac) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5ee323: mov bl, byte ptr [esi + ecx + 0xbac]
        R.edi = (R.m.u32(((R.esi + R.ecx + 0xc) | 0) >>> 0)) | 0; // 5ee32a: mov edi, dword ptr [esi + ecx + 0xc]
        R.eax = (((R.esi + R.ecx) | 0)) | 0; // 5ee32e: lea eax, [esi + ecx]
        R.call(0x5e5cd0, { n: 1, thisEcx: false, calleeClean: false }); // 5ee331: call 0x5e5cd0
        R.ecx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 5ee336: mov ecx, dword ptr [ebp]
        R.edx = ((R.ebx >>> 0)) | 0; // 5ee339: mov edx, ebx
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5ee33b: add esp, 4
        R.eax = (((R.eax + R.edi + 0x6) | 0)) | 0; // 5ee33e: lea eax, [eax + edi + 6]
        R.edx = (R.logic((R.edx >>> 0) & 0x80000001, 32)) | 0; // 5ee342: and edx, 0x80000001
        R.m.w32(((R.esi + R.ecx + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 5ee348: mov dword ptr [esi + ecx + 0xc], eax
        if (!R.sf) { pc = 0x5ee353; continue; } // 5ee34c: jns 0x5ee353
        pc = 0x5ee34e; continue;
      case 0x5ee34e:
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 5ee34e: dec edx
        R.edx = (R.logic((R.edx >>> 0) | 0xfffffffe, 32)) | 0; // 5ee34f: or edx, 0xfffffffe
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 5ee352: inc edx
        pc = 0x5ee353; continue;
      case 0x5ee353:
        if (R.zf) { pc = 0x5ee35f; continue; } // 5ee353: je 0x5ee35f
        pc = 0x5ee355; continue;
      case 0x5ee355:
        R.m.w32(((R.ebp + 0x184) | 0) >>> 0, 0x1); // 5ee355: mov dword ptr [ebp + 0x184], 1
        pc = 0x5ee35f; continue;
      case 0x5ee35f:
        R.ecx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 5ee35f: mov ecx, dword ptr [ebp]
        R.eax = ((R.eax & 0xffffff00) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 5ee362: mov al, bl
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 5ee364: inc al
        R.m.w8(((R.esi + R.ecx + 0xbac) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5ee366: mov byte ptr [esi + ecx + 0xbac], al
        R.edx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 5ee36d: mov edx, dword ptr [esp + 0x28]
        pc = 0x5ee3a4; continue; // 5ee371: jmp 0x5ee3a4
      case 0x5ee373:
        R.edi = (R.m.u32(((R.esp + 0x54) | 0) >>> 0)) | 0; // 5ee373: mov edi, dword ptr [esp + 0x54]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 5ee377: test edi, edi
        if (!R.zf) { pc = 0x5ee380; continue; } // 5ee379: jne 0x5ee380
        pc = 0x5ee37b; continue;
      case 0x5ee37b:
        R.edi = (0xad9c64) | 0; // 5ee37b: mov edi, 0xad9c64
        pc = 0x5ee380; continue;
      case 0x5ee380:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5ee380: xor eax, eax
        R.ebx = (((R.ebp + 0x80) | 0)) | 0; // 5ee382: lea ebx, [ebp + 0x80]
        R.str('repne scasb'); // 5ee388: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 5ee38a: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 5ee38c: sub edi, ecx
        R.eax = ((R.ecx >>> 0)) | 0; // 5ee38e: mov eax, ecx
        R.esi = ((R.edi >>> 0)) | 0; // 5ee390: mov esi, edi
        R.edi = ((R.ebx >>> 0)) | 0; // 5ee392: mov edi, ebx
        R.ebx = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 5ee394: mov ebx, dword ptr [esp + 0x38]
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 5ee398: shr ecx, 2
        R.str('rep movsd'); // 5ee39b: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.eax >>> 0)) | 0; // 5ee39d: mov ecx, eax
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 5ee39f: and ecx, 3
        R.str('rep movsb'); // 5ee3a2: rep movsb byte ptr es:[edi], byte ptr [esi]
        pc = 0x5ee3a4; continue;
      case 0x5ee3a4:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x1c) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5ee3a4: mov cx, word ptr [esp + 0x1c]
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 5ee3a9: mov eax, dword ptr [esp + 0x20]
        R.m.w16(((R.ebp + 0x70) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 5ee3ad: mov word ptr [ebp + 0x70], cx
        R.ecx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 5ee3b1: mov ecx, dword ptr [esp + 0x24]
        R.m.w32(((R.ebp + 0x14) | 0) >>> 0, (R.edx >>> 0)); // 5ee3b5: mov dword ptr [ebp + 0x14], edx
        R.m.w32(((R.ebp + 0x30) | 0) >>> 0, (R.edx >>> 0)); // 5ee3b8: mov dword ptr [ebp + 0x30], edx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5ee3bb: mov dx, word ptr [esp + 0x40]
        R.m.w32(((R.ebp + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 5ee3c0: mov dword ptr [ebp + 0xc], eax
        R.eax = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 5ee3c3: mov eax, dword ptr [esp + 0x30]
        R.m.w32(((R.ebp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 5ee3c7: mov dword ptr [ebp + 0x10], ecx
        R.m.w32(((R.ebp + 0x28) | 0) >>> 0, (R.ecx >>> 0)); // 5ee3ca: mov dword ptr [ebp + 0x28], ecx
        R.ecx = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 5ee3cd: mov ecx, dword ptr [esp + 0x3c]
        R.m.w16(((R.ebp + 0x72) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 5ee3d1: mov word ptr [ebp + 0x72], dx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x4c) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5ee3d5: mov dx, word ptr [esp + 0x4c]
        R.esi = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 5ee3da: mov esi, dword ptr [esp + 0x2c]
        R.edi = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 5ee3de: mov edi, dword ptr [esp + 0x34]
        R.m.w32(((R.ebp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 5ee3e2: mov dword ptr [ebp + 0x1c], eax
        R.m.w32(((R.ebp + 0x34) | 0) >>> 0, (R.eax >>> 0)); // 5ee3e5: mov dword ptr [ebp + 0x34], eax
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x44) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5ee3e8: mov ax, word ptr [esp + 0x44]
        R.m.w32(((R.ebp + 0x38) | 0) >>> 0, (R.ecx >>> 0)); // 5ee3ed: mov dword ptr [ebp + 0x38], ecx
        R.ecx = (R.m.u32(((R.esp + 0x48) | 0) >>> 0)) | 0; // 5ee3f0: mov ecx, dword ptr [esp + 0x48]
        R.m.w16(((R.ebp + 0x76) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 5ee3f4: mov word ptr [ebp + 0x76], dx
        R.edx = (R.m.u32(((R.esp + 0x5c) | 0) >>> 0)) | 0; // 5ee3f8: mov edx, dword ptr [esp + 0x5c]
        R.m.w16(((R.ebp + 0x74) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 5ee3fc: mov word ptr [ebp + 0x74], ax
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x50) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5ee400: mov ax, word ptr [esp + 0x50]
        R.m.w32(((R.ebp + 0x3c) | 0) >>> 0, (R.ecx >>> 0)); // 5ee405: mov dword ptr [ebp + 0x3c], ecx
        R.ecx = (R.m.u32(((R.esp + 0x58) | 0) >>> 0)) | 0; // 5ee408: mov ecx, dword ptr [esp + 0x58]
        R.m.w32(((R.ebp + 0x8) | 0) >>> 0, (R.edx >>> 0)); // 5ee40c: mov dword ptr [ebp + 8], edx
        R.edx = (R.m.u32(((R.esp + 0x60) | 0) >>> 0)) | 0; // 5ee40f: mov edx, dword ptr [esp + 0x60]
        R.m.w16(((R.ebp + 0x78) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 5ee413: mov word ptr [ebp + 0x78], ax
        R.m.w32(((R.ebp + 0x40) | 0) >>> 0, (R.ecx >>> 0)); // 5ee417: mov dword ptr [ebp + 0x40], ecx
        R.m.w32(((R.ebp + 0x48) | 0) >>> 0, (R.edx >>> 0)); // 5ee41a: mov dword ptr [ebp + 0x48], edx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x64) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5ee41d: mov dx, word ptr [esp + 0x64]
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 5ee422: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5ee425: xor eax, eax
        R.m.w32(((R.ebp + 0x18) | 0) >>> 0, (R.esi >>> 0)); // 5ee427: mov dword ptr [ebp + 0x18], esi
        R.m.w32(((R.ebp + 0x20) | 0) >>> 0, (R.edi >>> 0)); // 5ee42a: mov dword ptr [ebp + 0x20], edi
        R.m.w32(((R.ebp + 0x24) | 0) >>> 0, (R.ebx >>> 0)); // 5ee42d: mov dword ptr [ebp + 0x24], ebx
        R.m.w32(((R.ebp + 0x2c) | 0) >>> 0, (R.esi >>> 0)); // 5ee430: mov dword ptr [ebp + 0x2c], esi
        R.esi = (R.m.u32(((R.esp + 0x54) | 0) >>> 0)) | 0; // 5ee433: mov esi, dword ptr [esp + 0x54]
        R.m.w32(((R.ebp + 0x44) | 0) >>> 0, (R.ecx >>> 0)); // 5ee437: mov dword ptr [ebp + 0x44], ecx
        R.m.w32(((R.ebp + 0x180) | 0) >>> 0, (R.eax >>> 0)); // 5ee43a: mov dword ptr [ebp + 0x180], eax
        R.m.w32(((R.ebp + 0x4c) | 0) >>> 0, (R.eax >>> 0)); // 5ee440: mov dword ptr [ebp + 0x4c], eax
        R.m.w16(((R.ebp + 0x7a) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 5ee443: mov word ptr [ebp + 0x7a], dx
        R.m.w16(((R.ebp + 0x7c) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 5ee447: mov word ptr [ebp + 0x7c], cx
        R.m.w32(((R.ebp + 0x188) | 0) >>> 0, (R.eax >>> 0)); // 5ee44b: mov dword ptr [ebp + 0x188], eax
        R.edx = (R.m.u32(((0xb67a08) | 0) >>> 0)) | 0; // 5ee451: mov edx, dword ptr [0xb67a08]
        R.sub((R.esi >>> 0), (R.eax >>> 0), 32); // 5ee457: cmp esi, eax
        R.m.w32(((R.ebp + 0x50) | 0) >>> 0, (R.edx >>> 0)); // 5ee459: mov dword ptr [ebp + 0x50], edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x20) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5ee45c: mov dl, byte ptr [esp + 0x20]
        R.m.w16(((R.ebp + 0x7e) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 5ee460: mov word ptr [ebp + 0x7e], cx
        R.m.w32(((R.ebp + 0x5c) | 0) >>> 0, (R.eax >>> 0)); // 5ee464: mov dword ptr [ebp + 0x5c], eax
        R.ebx = (R.pop()) | 0; // 5ee467: pop ebx
        if (R.zf) { pc = 0x5ee474; continue; } // 5ee468: je 0x5ee474
        pc = 0x5ee46a; continue;
      case 0x5ee46a:
        R.logic(((R.edx >>> 0) & 0xff) & 0x8, 8); // 5ee46a: test dl, 8
        if (R.zf) { pc = 0x5ee474; continue; } // 5ee46d: je 0x5ee474
        pc = 0x5ee46f; continue;
      case 0x5ee46f:
        R.m.w32(((R.ebp + 0x54) | 0) >>> 0, (R.esi >>> 0)); // 5ee46f: mov dword ptr [ebp + 0x54], esi
        pc = 0x5ee477; continue; // 5ee472: jmp 0x5ee477
      case 0x5ee474:
        R.m.w32(((R.ebp + 0x54) | 0) >>> 0, (R.eax >>> 0)); // 5ee474: mov dword ptr [ebp + 0x54], eax
        pc = 0x5ee477; continue;
      case 0x5ee477:
        R.logic(((R.edx >>> 0) & 0xff) & 0x8, 8); // 5ee477: test dl, 8
        if (R.zf) { pc = 0x5ee491; continue; } // 5ee47a: je 0x5ee491
        pc = 0x5ee47c; continue;
      case 0x5ee47c:
        R.logic(((R.edx >>> 0) & 0xff) & 0x10, 8); // 5ee47c: test dl, 0x10
        if (R.zf) { pc = 0x5ee491; continue; } // 5ee47f: je 0x5ee491
        pc = 0x5ee481; continue;
      case 0x5ee481:
        R.edi = (((R.ebp + 0x80) | 0)) | 0; // 5ee481: lea edi, [ebp + 0x80]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5ee487: xor eax, eax
        R.str('repne scasb'); // 5ee489: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 5ee48b: not ecx
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 5ee48d: dec ecx
        R.m.w32(((R.ebp + 0x44) | 0) >>> 0, (R.ecx >>> 0)); // 5ee48e: mov dword ptr [ebp + 0x44], ecx
        pc = 0x5ee491; continue;
      case 0x5ee491:
        R.edi = (R.pop()) | 0; // 5ee491: pop edi
        R.esi = (R.pop()) | 0; // 5ee492: pop esi
        R.ebp = (R.pop()) | 0; // 5ee493: pop ebp
        return R.ret(21); // 5ee494: ret 0x54
      default: throw new Error(`f_5ee150: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
