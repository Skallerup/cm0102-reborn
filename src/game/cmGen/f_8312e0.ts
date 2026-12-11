// 0x8312e0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 549f70=4tc, 57a100=2tc, 5837c0=2tc, 5e8290=6, 632fb0=2tc, 6699d0=1, 66f4e0=0, 9022e0=2tc, 90d130=0, 944c9f=7, 944cf1=1, 944cff=5t, 945501=2
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_8312e0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x8312e0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x8312e0:
        R.eax = (0) | 0; // 8312e0: mov eax, dword ptr fs:[0]
        R.push(0xffffffff); // 8312e6: push -1
        R.push(0x961988); // 8312e8: push 0x961988
        R.push((R.eax >>> 0)); // 8312ed: push eax
        /* fs */ // 8312ee: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x410, 32)) | 0; // 8312f5: sub esp, 0x410
        R.push((R.ebp >>> 0)); // 8312fb: push ebp
        R.push((R.esi >>> 0)); // 8312fc: push esi
        R.esi = (R.m.u32(((R.esp + 0x428) | 0) >>> 0)) | 0; // 8312fd: mov esi, dword ptr [esp + 0x428]
        R.push((R.edi >>> 0)); // 831304: push edi
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 831305: xor edi, edi
        R.sub((R.esi >>> 0), (R.edi >>> 0), 32); // 831307: cmp esi, edi
        if (!R.zf) { pc = 0x83136e; continue; } // 831309: jne 0x83136e
        pc = 0x83130b; continue;
      case 0x83130b:
        R.eax = (((R.esp + 0x1c) | 0)) | 0; // 83130b: lea eax, [esp + 0x1c]
        R.ecx = (((R.esp + 0x21c) | 0)) | 0; // 83130f: lea ecx, [esp + 0x21c]
        R.push((R.eax >>> 0)); // 831316: push eax
        R.push((R.ecx >>> 0)); // 831317: push ecx
        R.push((R.edi >>> 0)); // 831318: push edi
        R.push((R.edi >>> 0)); // 831319: push edi
        R.push(0xa801dc); // 83131a: push 0xa801dc
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 83131f: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 831324: add esp, 0x14
        R.edx = (((R.esp + 0x1c) | 0)) | 0; // 831327: lea edx, [esp + 0x1c]
        R.eax = (((R.esp + 0x21c) | 0)) | 0; // 83132b: lea eax, [esp + 0x21c]
        R.push(0x2fac); // 831332: push 0x2fac
        R.push((R.edx >>> 0)); // 831337: push edx
        R.push((R.eax >>> 0)); // 831338: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 831339: call 0x90d130
        R.push((R.eax >>> 0)); // 83133e: push eax
        R.push(0x9870e8); // 83133f: push 0x9870e8
        R.push(0xae24d0); // 831344: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 831349: call 0x944c9f
        R.push((R.edi >>> 0)); // 83134e: push edi
        R.push(0xae24d0); // 83134f: push 0xae24d0
        R.push(0x9870e0); // 831354: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 831359: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 83135e: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.edi >>> 0)); // 831361: mov dword ptr [0xb67a34], edi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 831367: xor eax, eax
        pc = 0x831634; continue; // 831369: jmp 0x831634
      case 0x83136e:
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 83136e: mov eax, dword ptr [esi + 4]
        R.m.w16(((R.esi + 0x32) | 0) >>> 0, 0x17); // 831371: mov word ptr [esi + 0x32], 0x17
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((0xae2c92) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 831377: mov cx, word ptr [0xae2c92]
        R.ebp = (R.logic((R.ebp >>> 0) | 0xffffffff, 32)) | 0; // 83137e: or ebp, 0xffffffff
        R.m.w16(((R.esi + 0x35) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 831381: mov word ptr [esi + 0x35], cx
        R.m.w8(((R.esi + 0x34) | 0) >>> 0, 0x5); // 831385: mov byte ptr [esi + 0x34], 5
        R.m.w16(((R.esi + 0x37) | 0) >>> 0, ((R.ebp >>> 0) & 0xffff)); // 831389: mov word ptr [esi + 0x37], bp
        R.m.w16(((R.esi + 0x41) | 0) >>> 0, 0x14); // 83138d: mov word ptr [esi + 0x41], 0x14
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xae2c92) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 831393: mov dx, word ptr [0xae2c92]
        R.push((R.eax >>> 0)); // 83139a: push eax
        R.m.w16(((R.esi + 0x44) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 83139b: mov word ptr [esi + 0x44], dx
        R.m.w8(((R.esi + 0x43) | 0) >>> 0, 0x4); // 83139f: mov byte ptr [esi + 0x43], 4
        R.m.w16(((R.esi + 0x46) | 0) >>> 0, 0x5); // 8313a3: mov word ptr [esi + 0x46], 5
        R.call(0x6699d0, { n: 1, thisEcx: false, calleeClean: false }); // 8313a9: call 0x6699d0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8313ae: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8313b1: test eax, eax
        if (R.zf) { pc = 0x831600; continue; } // 8313b3: je 0x831600
        pc = 0x8313b9; continue;
      case 0x8313b9:
        R.push(0x1); // 8313b9: push 1
        R.push(0x10); // 8313bb: push 0x10
        R.m.w32(((R.esi + 0xc) | 0) >>> 0, 0x4); // 8313bd: mov dword ptr [esi + 0xc], 4
        R.call(0x945501, { n: 2, thisEcx: false, calleeClean: false }); // 8313c4: call 0x945501
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 8313c9: add esp, 8
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 8313cc: cmp eax, edi
        R.m.w32(((R.esi + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 8313ce: mov dword ptr [esi + 0x10], eax
        if (!R.zf) { pc = 0x831468; continue; } // 8313d1: jne 0x831468
        pc = 0x8313d7; continue;
      case 0x8313d7:
        R.ecx = (((R.esp + 0x11c) | 0)) | 0; // 8313d7: lea ecx, [esp + 0x11c]
        R.edx = (((R.esp + 0x31c) | 0)) | 0; // 8313de: lea edx, [esp + 0x31c]
        R.push((R.ecx >>> 0)); // 8313e5: push ecx
        R.push((R.edx >>> 0)); // 8313e6: push edx
        R.push((R.edi >>> 0)); // 8313e7: push edi
        R.push((R.edi >>> 0)); // 8313e8: push edi
        R.push(0xa801dc); // 8313e9: push 0xa801dc
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 8313ee: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 8313f3: add esp, 0x14
        R.eax = (((R.esp + 0x11c) | 0)) | 0; // 8313f6: lea eax, [esp + 0x11c]
        R.ecx = (((R.esp + 0x31c) | 0)) | 0; // 8313fd: lea ecx, [esp + 0x31c]
        R.push(0xa81dac); // 831404: push 0xa81dac
        R.push(0x2fcd); // 831409: push 0x2fcd
        R.push((R.eax >>> 0)); // 83140e: push eax
        R.push((R.ecx >>> 0)); // 83140f: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 831410: call 0x90d130
        R.push((R.eax >>> 0)); // 831415: push eax
        R.push(0x9a8120); // 831416: push 0x9a8120
        R.push(0xae24d0); // 83141b: push 0xae24d0
        R.call(0x944c9f, { n: 7, thisEcx: false, calleeClean: false }); // 831420: call 0x944c9f
        R.esp = (R.add((R.esp >>> 0), 0x1c, 32)) | 0; // 831425: add esp, 0x1c
        R.push(0x9a8108); // 831428: push 0x9a8108
        R.push(0xae28bc); // 83142d: push 0xae28bc
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 831432: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 831437: add esp, 8
        R.push(0xae24d0); // 83143a: push 0xae24d0
        R.push(0x9a7ff8); // 83143f: push 0x9a7ff8
        R.push(0xae26c4); // 831444: push 0xae26c4
        R.call(0x66f4e0, { n: 0, thisEcx: false, calleeClean: false }); // 831449: call 0x66f4e0
        R.push((R.edi >>> 0)); // 83144e: push edi
        R.push(0xae26c4); // 83144f: push 0xae26c4
        R.push(0xae28bc); // 831454: push 0xae28bc
        R.call(0x5e8290, { n: 6, thisEcx: false, calleeClean: false }); // 831459: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 83145e: add esp, 0x18
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 831461: xor eax, eax
        pc = 0x831634; continue; // 831463: jmp 0x831634
      case 0x831468:
        R.push(0xb2); // 831468: push 0xb2
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 83146d: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 831472: add esp, 4
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 831475: mov dword ptr [esp + 0x10], eax
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 831479: cmp eax, edi
        R.m.w32(((R.esp + 0x424) | 0) >>> 0, (R.edi >>> 0)); // 83147b: mov dword ptr [esp + 0x424], edi
        if (R.zf) { pc = 0x8314ba; continue; } // 831482: je 0x8314ba
        pc = 0x831484; continue;
      case 0x831484:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xae2c92) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 831484: mov dx, word ptr [0xae2c92]
        R.m.w16(((R.esp + 0xc) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 83148b: mov word ptr [esp + 0xc], dx
        R.edx = (R.m.u32(((0x9cf6e8) | 0) >>> 0)) | 0; // 831490: mov edx, dword ptr [0x9cf6e8]
        R.edi = (((R.edx + R.edx * 2) | 0)) | 0; // 831496: lea edi, [edx + edx*2]
        R.ecx = (((R.edi + R.edi * 8) | 0)) | 0; // 831499: lea ecx, [edi + edi*8]
        R.edi = (R.m.u32(((0xae23d0) | 0) >>> 0)) | 0; // 83149c: mov edi, dword ptr [0xae23d0]
        R.ecx = (R.shl((R.ecx >>> 0), 0x2, 32)) | 0; // 8314a2: shl ecx, 2
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 8314a5: sub ecx, edx
        R.edx = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 8314a7: mov edx, dword ptr [esp + 0xc]
        R.ecx = (R.add((R.ecx >>> 0), (R.edi >>> 0), 32)) | 0; // 8314ab: add ecx, edi
        R.push((R.ecx >>> 0)); // 8314ad: push ecx
        R.push((R.edx >>> 0)); // 8314ae: push edx
        R.ecx = ((R.eax >>> 0)) | 0; // 8314af: mov ecx, eax
        R.call(0x5837c0, { n: 2, thisEcx: true, calleeClean: true }); // 8314b1: call 0x5837c0
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 8314b6: xor edi, edi
        pc = 0x8314bc; continue; // 8314b8: jmp 0x8314bc
      case 0x8314ba:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8314ba: xor eax, eax
        pc = 0x8314bc; continue;
      case 0x8314bc:
        R.ecx = (R.m.u32(((R.esi + 0x10) | 0) >>> 0)) | 0; // 8314bc: mov ecx, dword ptr [esi + 0x10]
        R.push(0xb3); // 8314bf: push 0xb3
        R.m.w32(((R.esp + 0x428) | 0) >>> 0, (R.ebp >>> 0)); // 8314c4: mov dword ptr [esp + 0x428], ebp
        R.m.w32(((R.ecx) | 0) >>> 0, (R.eax >>> 0)); // 8314cb: mov dword ptr [ecx], eax
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 8314cd: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8314d2: add esp, 4
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 8314d5: mov dword ptr [esp + 0x10], eax
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 8314d9: cmp eax, edi
        R.m.w32(((R.esp + 0x424) | 0) >>> 0, 0x1); // 8314db: mov dword ptr [esp + 0x424], 1
        if (R.zf) { pc = 0x83151c; continue; } // 8314e6: je 0x83151c
        pc = 0x8314e8; continue;
      case 0x8314e8:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xae2c92) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 8314e8: mov dx, word ptr [0xae2c92]
        R.m.w16(((R.esp + 0xc) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 8314ef: mov word ptr [esp + 0xc], dx
        R.edx = (R.m.u32(((0x9cf6f0) | 0) >>> 0)) | 0; // 8314f4: mov edx, dword ptr [0x9cf6f0]
        R.ecx = (((R.edx + R.edx * 2) | 0)) | 0; // 8314fa: lea ecx, [edx + edx*2]
        R.ecx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 8314fd: lea ecx, [ecx + ecx*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x2, 32)) | 0; // 831500: shl ecx, 2
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 831503: sub ecx, edx
        R.edx = (R.m.u32(((0xae23d0) | 0) >>> 0)) | 0; // 831505: mov edx, dword ptr [0xae23d0]
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 83150b: add ecx, edx
        R.edx = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 83150d: mov edx, dword ptr [esp + 0xc]
        R.push((R.ecx >>> 0)); // 831511: push ecx
        R.push((R.edx >>> 0)); // 831512: push edx
        R.ecx = ((R.eax >>> 0)) | 0; // 831513: mov ecx, eax
        R.call(0x9022e0, { n: 2, thisEcx: true, calleeClean: true }); // 831515: call 0x9022e0
        pc = 0x83151e; continue; // 83151a: jmp 0x83151e
      case 0x83151c:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 83151c: xor eax, eax
        pc = 0x83151e; continue;
      case 0x83151e:
        R.ecx = (R.m.u32(((R.esi + 0x10) | 0) >>> 0)) | 0; // 83151e: mov ecx, dword ptr [esi + 0x10]
        R.push(0xb6); // 831521: push 0xb6
        R.m.w32(((R.esp + 0x428) | 0) >>> 0, (R.ebp >>> 0)); // 831526: mov dword ptr [esp + 0x428], ebp
        R.m.w32(((R.ecx + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 83152d: mov dword ptr [ecx + 4], eax
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 831530: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 831535: add esp, 4
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 831538: mov dword ptr [esp + 0x10], eax
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 83153c: cmp eax, edi
        R.m.w32(((R.esp + 0x424) | 0) >>> 0, 0x2); // 83153e: mov dword ptr [esp + 0x424], 2
        if (R.zf) { pc = 0x83157f; continue; } // 831549: je 0x83157f
        pc = 0x83154b; continue;
      case 0x83154b:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xae2c92) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 83154b: mov dx, word ptr [0xae2c92]
        R.m.w16(((R.esp + 0xc) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 831552: mov word ptr [esp + 0xc], dx
        R.edx = (R.m.u32(((0x9cf6f8) | 0) >>> 0)) | 0; // 831557: mov edx, dword ptr [0x9cf6f8]
        R.ecx = (((R.edx + R.edx * 2) | 0)) | 0; // 83155d: lea ecx, [edx + edx*2]
        R.ecx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 831560: lea ecx, [ecx + ecx*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x2, 32)) | 0; // 831563: shl ecx, 2
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 831566: sub ecx, edx
        R.edx = (R.m.u32(((0xae23d0) | 0) >>> 0)) | 0; // 831568: mov edx, dword ptr [0xae23d0]
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 83156e: add ecx, edx
        R.edx = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 831570: mov edx, dword ptr [esp + 0xc]
        R.push((R.ecx >>> 0)); // 831574: push ecx
        R.push((R.edx >>> 0)); // 831575: push edx
        R.ecx = ((R.eax >>> 0)) | 0; // 831576: mov ecx, eax
        R.call(0x632fb0, { n: 2, thisEcx: true, calleeClean: true }); // 831578: call 0x632fb0
        pc = 0x831581; continue; // 83157d: jmp 0x831581
      case 0x83157f:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 83157f: xor eax, eax
        pc = 0x831581; continue;
      case 0x831581:
        R.ecx = (R.m.u32(((R.esi + 0x10) | 0) >>> 0)) | 0; // 831581: mov ecx, dword ptr [esi + 0x10]
        R.push(0xb2); // 831584: push 0xb2
        R.m.w32(((R.esp + 0x428) | 0) >>> 0, (R.ebp >>> 0)); // 831589: mov dword ptr [esp + 0x428], ebp
        R.m.w32(((R.ecx + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 831590: mov dword ptr [ecx + 8], eax
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 831593: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 831598: add esp, 4
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 83159b: mov dword ptr [esp + 0x10], eax
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 83159f: cmp eax, edi
        R.m.w32(((R.esp + 0x424) | 0) >>> 0, 0x3); // 8315a1: mov dword ptr [esp + 0x424], 3
        if (R.zf) { pc = 0x8315ef; continue; } // 8315ac: je 0x8315ef
        pc = 0x8315ae; continue;
      case 0x8315ae:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xae2c92) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 8315ae: mov dx, word ptr [0xae2c92]
        R.m.w16(((R.esp + 0xc) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 8315b5: mov word ptr [esp + 0xc], dx
        R.edx = (R.m.u32(((0x9cf6f4) | 0) >>> 0)) | 0; // 8315ba: mov edx, dword ptr [0x9cf6f4]
        R.ecx = (((R.edx + R.edx * 2) | 0)) | 0; // 8315c0: lea ecx, [edx + edx*2]
        R.ecx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 8315c3: lea ecx, [ecx + ecx*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x2, 32)) | 0; // 8315c6: shl ecx, 2
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 8315c9: sub ecx, edx
        R.edx = (R.m.u32(((0xae23d0) | 0) >>> 0)) | 0; // 8315cb: mov edx, dword ptr [0xae23d0]
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 8315d1: add ecx, edx
        R.edx = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 8315d3: mov edx, dword ptr [esp + 0xc]
        R.push((R.ecx >>> 0)); // 8315d7: push ecx
        R.push((R.edx >>> 0)); // 8315d8: push edx
        R.ecx = ((R.eax >>> 0)) | 0; // 8315d9: mov ecx, eax
        R.call(0x57a100, { n: 2, thisEcx: true, calleeClean: true }); // 8315db: call 0x57a100
        R.ecx = (R.m.u32(((R.esi + 0x10) | 0) >>> 0)) | 0; // 8315e0: mov ecx, dword ptr [esi + 0x10]
        R.m.w32(((R.esp + 0x424) | 0) >>> 0, (R.ebp >>> 0)); // 8315e3: mov dword ptr [esp + 0x424], ebp
        R.m.w32(((R.ecx + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 8315ea: mov dword ptr [ecx + 0xc], eax
        pc = 0x831606; continue; // 8315ed: jmp 0x831606
      case 0x8315ef:
        R.ecx = (R.m.u32(((R.esi + 0x10) | 0) >>> 0)) | 0; // 8315ef: mov ecx, dword ptr [esi + 0x10]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8315f2: xor eax, eax
        R.m.w32(((R.esp + 0x424) | 0) >>> 0, (R.ebp >>> 0)); // 8315f4: mov dword ptr [esp + 0x424], ebp
        R.m.w32(((R.ecx + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 8315fb: mov dword ptr [ecx + 0xc], eax
        pc = 0x831606; continue; // 8315fe: jmp 0x831606
      case 0x831600:
        R.m.w32(((R.esi + 0xc) | 0) >>> 0, (R.edi >>> 0)); // 831600: mov dword ptr [esi + 0xc], edi
        R.m.w32(((R.esi + 0x10) | 0) >>> 0, (R.edi >>> 0)); // 831603: mov dword ptr [esi + 0x10], edi
        pc = 0x831606; continue;
      case 0x831606:
        R.push((R.ebp >>> 0)); // 831606: push ebp
        R.push(0x7d1); // 831607: push 0x7d1
        R.push(0x5); // 83160c: push 5
        R.push(0x15); // 83160e: push 0x15
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 831610: lea ecx, [esp + 0x24]
        R.call(0x549f70, { n: 4, thisEcx: true, calleeClean: true }); // 831614: call 0x549f70
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x14) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 831619: mov dx, word ptr [esp + 0x14]
        R.m.w16(((R.esi + 0x1b) | 0) >>> 0, 0x7d1); // 83161e: mov word ptr [esi + 0x1b], 0x7d1
        R.m.w16(((R.esi + 0x15) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 831624: mov word ptr [esi + 0x15], dx
        R.m.w8(((R.esi + 0x1d) | 0) >>> 0, 0x1); // 831628: mov byte ptr [esi + 0x1d], 1
        R.m.w32(((R.esi + 0x26) | 0) >>> 0, (R.edi >>> 0)); // 83162c: mov dword ptr [esi + 0x26], edi
        R.eax = (0x1) | 0; // 83162f: mov eax, 1
        pc = 0x831634; continue;
      case 0x831634:
        R.ecx = (R.m.u32(((R.esp + 0x41c) | 0) >>> 0)) | 0; // 831634: mov ecx, dword ptr [esp + 0x41c]
        R.edi = (R.pop()) | 0; // 83163b: pop edi
        R.esi = (R.pop()) | 0; // 83163c: pop esi
        R.ebp = (R.pop()) | 0; // 83163d: pop ebp
        /* fs */ // 83163e: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x41c, 32)) | 0; // 831645: add esp, 0x41c
        return R.ret(0); // 83164b: ret 
      default: throw new Error(`f_8312e0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
