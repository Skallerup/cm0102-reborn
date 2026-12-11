// 0x830fe0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 549f70=4tc, 5e8290=6, 632080=2tc, 66f4e0=0, 90d130=0, 929140=2tc, 92b4b0=2tc, 944c9f=7, 944cf1=1, 944cff=5t, 945501=2
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_830fe0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x830fe0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x830fe0:
        R.eax = (0) | 0; // 830fe0: mov eax, dword ptr fs:[0]
        R.push(0xffffffff); // 830fe6: push -1
        R.push(0x96193a); // 830fe8: push 0x96193a
        R.push((R.eax >>> 0)); // 830fed: push eax
        /* fs */ // 830fee: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x410, 32)) | 0; // 830ff5: sub esp, 0x410
        R.push((R.ebx >>> 0)); // 830ffb: push ebx
        R.push((R.ebp >>> 0)); // 830ffc: push ebp
        R.push((R.esi >>> 0)); // 830ffd: push esi
        R.esi = (R.m.u32(((R.esp + 0x42c) | 0) >>> 0)) | 0; // 830ffe: mov esi, dword ptr [esp + 0x42c]
        R.push((R.edi >>> 0)); // 831005: push edi
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 831006: xor edi, edi
        R.sub((R.esi >>> 0), (R.edi >>> 0), 32); // 831008: cmp esi, edi
        if (!R.zf) { pc = 0x83106f; continue; } // 83100a: jne 0x83106f
        pc = 0x83100c; continue;
      case 0x83100c:
        R.eax = (((R.esp + 0x20) | 0)) | 0; // 83100c: lea eax, [esp + 0x20]
        R.ecx = (((R.esp + 0x220) | 0)) | 0; // 831010: lea ecx, [esp + 0x220]
        R.push((R.eax >>> 0)); // 831017: push eax
        R.push((R.ecx >>> 0)); // 831018: push ecx
        R.push((R.edi >>> 0)); // 831019: push edi
        R.push((R.edi >>> 0)); // 83101a: push edi
        R.push(0xa801dc); // 83101b: push 0xa801dc
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 831020: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 831025: add esp, 0x14
        R.edx = (((R.esp + 0x20) | 0)) | 0; // 831028: lea edx, [esp + 0x20]
        R.eax = (((R.esp + 0x220) | 0)) | 0; // 83102c: lea eax, [esp + 0x220]
        R.push(0x2f69); // 831033: push 0x2f69
        R.push((R.edx >>> 0)); // 831038: push edx
        R.push((R.eax >>> 0)); // 831039: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 83103a: call 0x90d130
        R.push((R.eax >>> 0)); // 83103f: push eax
        R.push(0x9870e8); // 831040: push 0x9870e8
        R.push(0xae24d0); // 831045: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 83104a: call 0x944c9f
        R.push((R.edi >>> 0)); // 83104f: push edi
        R.push(0xae24d0); // 831050: push 0xae24d0
        R.push(0x9870e0); // 831055: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 83105a: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 83105f: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.edi >>> 0)); // 831062: mov dword ptr [0xb67a34], edi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 831068: xor eax, eax
        pc = 0x8312c6; continue; // 83106a: jmp 0x8312c6
      case 0x83106f:
        R.ebx = (0x1) | 0; // 83106f: mov ebx, 1
        R.eax = ((R.eax & 0xffffff00) | (((0x6) & 0xff) << 0)) | 0; // 831074: mov al, 6
        R.m.w16(((R.esi + 0x32) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 831076: mov word ptr [esi + 0x32], bx
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((0xae2c92) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 83107a: mov cx, word ptr [0xae2c92]
        R.m.w16(((R.esi + 0x35) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 831081: mov word ptr [esi + 0x35], cx
        R.ecx = (0x5) | 0; // 831085: mov ecx, 5
        R.m.w8(((R.esi + 0x34) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 83108a: mov byte ptr [esi + 0x34], al
        R.m.w16(((R.esi + 0x37) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 83108d: mov word ptr [esi + 0x37], cx
        R.m.w16(((R.esi + 0x41) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 831091: mov word ptr [esi + 0x41], bx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xae2c92) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 831095: mov dx, word ptr [0xae2c92]
        R.m.w16(((R.esi + 0x44) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 83109c: mov word ptr [esi + 0x44], dx
        R.m.w8(((R.esi + 0x43) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 8310a0: mov byte ptr [esi + 0x43], al
        R.m.w16(((R.esi + 0x46) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 8310a3: mov word ptr [esi + 0x46], cx
        R.eax = (R.m.u32(((0x9cf95c) | 0) >>> 0)) | 0; // 8310a7: mov eax, dword ptr [0x9cf95c]
        R.ebp = (R.logic((R.ebp >>> 0) | 0xffffffff, 32)) | 0; // 8310ac: or ebp, 0xffffffff
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 8310af: cmp eax, ebp
        if (!R.zf) { pc = 0x8310bc; continue; } // 8310b1: jne 0x8310bc
        pc = 0x8310b3; continue;
      case 0x8310b3:
        R.m.w32(((R.esi + 0xc) | 0) >>> 0, 0x2); // 8310b3: mov dword ptr [esi + 0xc], 2
        pc = 0x8310c3; continue; // 8310ba: jmp 0x8310c3
      case 0x8310bc:
        R.m.w32(((R.esi + 0xc) | 0) >>> 0, 0x3); // 8310bc: mov dword ptr [esi + 0xc], 3
        pc = 0x8310c3; continue;
      case 0x8310c3:
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 8310c3: mov eax, dword ptr [esi + 0xc]
        R.push((R.ebx >>> 0)); // 8310c6: push ebx
        R.eax = (R.shl((R.eax >>> 0), 0x2, 32)) | 0; // 8310c7: shl eax, 2
        R.push((R.eax >>> 0)); // 8310ca: push eax
        R.call(0x945501, { n: 2, thisEcx: false, calleeClean: false }); // 8310cb: call 0x945501
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 8310d0: add esp, 8
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 8310d3: cmp eax, edi
        R.m.w32(((R.esi + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 8310d5: mov dword ptr [esi + 0x10], eax
        if (!R.zf) { pc = 0x83116f; continue; } // 8310d8: jne 0x83116f
        pc = 0x8310de; continue;
      case 0x8310de:
        R.ecx = (((R.esp + 0x120) | 0)) | 0; // 8310de: lea ecx, [esp + 0x120]
        R.edx = (((R.esp + 0x320) | 0)) | 0; // 8310e5: lea edx, [esp + 0x320]
        R.push((R.ecx >>> 0)); // 8310ec: push ecx
        R.push((R.edx >>> 0)); // 8310ed: push edx
        R.push((R.edi >>> 0)); // 8310ee: push edi
        R.push((R.edi >>> 0)); // 8310ef: push edi
        R.push(0xa801dc); // 8310f0: push 0xa801dc
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 8310f5: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 8310fa: add esp, 0x14
        R.eax = (((R.esp + 0x120) | 0)) | 0; // 8310fd: lea eax, [esp + 0x120]
        R.ecx = (((R.esp + 0x320) | 0)) | 0; // 831104: lea ecx, [esp + 0x320]
        R.push(0xa81d74); // 83110b: push 0xa81d74
        R.push(0x2f88); // 831110: push 0x2f88
        R.push((R.eax >>> 0)); // 831115: push eax
        R.push((R.ecx >>> 0)); // 831116: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 831117: call 0x90d130
        R.push((R.eax >>> 0)); // 83111c: push eax
        R.push(0x9a8120); // 83111d: push 0x9a8120
        R.push(0xae24d0); // 831122: push 0xae24d0
        R.call(0x944c9f, { n: 7, thisEcx: false, calleeClean: false }); // 831127: call 0x944c9f
        R.esp = (R.add((R.esp >>> 0), 0x1c, 32)) | 0; // 83112c: add esp, 0x1c
        R.push(0x9a8108); // 83112f: push 0x9a8108
        R.push(0xae28bc); // 831134: push 0xae28bc
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 831139: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 83113e: add esp, 8
        R.push(0xae24d0); // 831141: push 0xae24d0
        R.push(0x9a7ff8); // 831146: push 0x9a7ff8
        R.push(0xae26c4); // 83114b: push 0xae26c4
        R.call(0x66f4e0, { n: 0, thisEcx: false, calleeClean: false }); // 831150: call 0x66f4e0
        R.push((R.edi >>> 0)); // 831155: push edi
        R.push(0xae26c4); // 831156: push 0xae26c4
        R.push(0xae28bc); // 83115b: push 0xae28bc
        R.call(0x5e8290, { n: 6, thisEcx: false, calleeClean: false }); // 831160: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 831165: add esp, 0x18
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 831168: xor eax, eax
        pc = 0x8312c6; continue; // 83116a: jmp 0x8312c6
      case 0x83116f:
        R.push(0xf6); // 83116f: push 0xf6
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 831174: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 831179: add esp, 4
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 83117c: mov dword ptr [esp + 0x14], eax
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 831180: cmp eax, edi
        R.m.w32(((R.esp + 0x428) | 0) >>> 0, (R.edi >>> 0)); // 831182: mov dword ptr [esp + 0x428], edi
        if (R.zf) { pc = 0x8311bf; continue; } // 831189: je 0x8311bf
        pc = 0x83118b; continue;
      case 0x83118b:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xae2c92) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 83118b: mov dx, word ptr [0xae2c92]
        R.m.w16(((R.esp + 0x10) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 831192: mov word ptr [esp + 0x10], dx
        R.edx = (R.m.u32(((0x9cf7bc) | 0) >>> 0)) | 0; // 831197: mov edx, dword ptr [0x9cf7bc]
        R.edi = (((R.edx + R.edx * 2) | 0)) | 0; // 83119d: lea edi, [edx + edx*2]
        R.ecx = (((R.edi + R.edi * 8) | 0)) | 0; // 8311a0: lea ecx, [edi + edi*8]
        R.edi = (R.m.u32(((0xae23d0) | 0) >>> 0)) | 0; // 8311a3: mov edi, dword ptr [0xae23d0]
        R.ecx = (R.shl((R.ecx >>> 0), 0x2, 32)) | 0; // 8311a9: shl ecx, 2
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 8311ac: sub ecx, edx
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 8311ae: mov edx, dword ptr [esp + 0x10]
        R.ecx = (R.add((R.ecx >>> 0), (R.edi >>> 0), 32)) | 0; // 8311b2: add ecx, edi
        R.push((R.ecx >>> 0)); // 8311b4: push ecx
        R.push((R.edx >>> 0)); // 8311b5: push edx
        R.ecx = ((R.eax >>> 0)) | 0; // 8311b6: mov ecx, eax
        R.call(0x929140, { n: 2, thisEcx: true, calleeClean: true }); // 8311b8: call 0x929140
        pc = 0x8311c1; continue; // 8311bd: jmp 0x8311c1
      case 0x8311bf:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8311bf: xor eax, eax
        pc = 0x8311c1; continue;
      case 0x8311c1:
        R.ecx = (R.m.u32(((R.esi + 0x10) | 0) >>> 0)) | 0; // 8311c1: mov ecx, dword ptr [esi + 0x10]
        R.push(0xb2); // 8311c4: push 0xb2
        R.m.w32(((R.esp + 0x42c) | 0) >>> 0, (R.ebp >>> 0)); // 8311c9: mov dword ptr [esp + 0x42c], ebp
        R.m.w32(((R.ecx) | 0) >>> 0, (R.eax >>> 0)); // 8311d0: mov dword ptr [ecx], eax
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 8311d2: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8311d7: add esp, 4
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 8311da: mov dword ptr [esp + 0x14], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8311de: test eax, eax
        R.m.w32(((R.esp + 0x428) | 0) >>> 0, (R.ebx >>> 0)); // 8311e0: mov dword ptr [esp + 0x428], ebx
        if (R.zf) { pc = 0x83121d; continue; } // 8311e7: je 0x83121d
        pc = 0x8311e9; continue;
      case 0x8311e9:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xae2c92) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 8311e9: mov dx, word ptr [0xae2c92]
        R.ecx = (R.m.u32(((0x9cf6e4) | 0) >>> 0)) | 0; // 8311f0: mov ecx, dword ptr [0x9cf6e4]
        R.m.w16(((R.esp + 0x10) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 8311f6: mov word ptr [esp + 0x10], dx
        R.edx = (((R.ecx + R.ecx * 2) | 0)) | 0; // 8311fb: lea edx, [ecx + ecx*2]
        R.edx = (((R.edx + R.edx * 8) | 0)) | 0; // 8311fe: lea edx, [edx + edx*8]
        R.edx = (R.shl((R.edx >>> 0), 0x2, 32)) | 0; // 831201: shl edx, 2
        R.edx = (R.sub((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 831204: sub edx, ecx
        R.ecx = (R.m.u32(((0xae23d0) | 0) >>> 0)) | 0; // 831206: mov ecx, dword ptr [0xae23d0]
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 83120c: add edx, ecx
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 83120e: mov ecx, dword ptr [esp + 0x10]
        R.push((R.edx >>> 0)); // 831212: push edx
        R.push((R.ecx >>> 0)); // 831213: push ecx
        R.ecx = ((R.eax >>> 0)) | 0; // 831214: mov ecx, eax
        R.call(0x92b4b0, { n: 2, thisEcx: true, calleeClean: true }); // 831216: call 0x92b4b0
        pc = 0x83121f; continue; // 83121b: jmp 0x83121f
      case 0x83121d:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 83121d: xor eax, eax
        pc = 0x83121f; continue;
      case 0x83121f:
        R.edx = (R.m.u32(((R.esi + 0x10) | 0) >>> 0)) | 0; // 83121f: mov edx, dword ptr [esi + 0x10]
        R.m.w32(((R.esp + 0x428) | 0) >>> 0, (R.ebp >>> 0)); // 831222: mov dword ptr [esp + 0x428], ebp
        R.m.w32(((R.edx + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 831229: mov dword ptr [edx + 4], eax
        R.eax = (R.m.u32(((0x9cf95c) | 0) >>> 0)) | 0; // 83122c: mov eax, dword ptr [0x9cf95c]
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 831231: cmp eax, ebp
        if (R.zf) { pc = 0x831298; continue; } // 831233: je 0x831298
        pc = 0x831235; continue;
      case 0x831235:
        R.push(0xb2); // 831235: push 0xb2
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 83123a: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 83123f: add esp, 4
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 831242: mov dword ptr [esp + 0x14], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 831246: test eax, eax
        R.m.w32(((R.esp + 0x428) | 0) >>> 0, 0x2); // 831248: mov dword ptr [esp + 0x428], 2
        if (R.zf) { pc = 0x831289; continue; } // 831253: je 0x831289
        pc = 0x831255; continue;
      case 0x831255:
        R.edx = (R.m.u32(((0x9cf95c) | 0) >>> 0)) | 0; // 831255: mov edx, dword ptr [0x9cf95c]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((0xae2c92) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 83125b: mov cx, word ptr [0xae2c92]
        R.m.w16(((R.esp + 0x10) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 831262: mov word ptr [esp + 0x10], cx
        R.edi = (((R.edx + R.edx * 2) | 0)) | 0; // 831267: lea edi, [edx + edx*2]
        R.ecx = (((R.edi + R.edi * 8) | 0)) | 0; // 83126a: lea ecx, [edi + edi*8]
        R.edi = (R.m.u32(((0xae23d0) | 0) >>> 0)) | 0; // 83126d: mov edi, dword ptr [0xae23d0]
        R.ecx = (R.shl((R.ecx >>> 0), 0x2, 32)) | 0; // 831273: shl ecx, 2
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 831276: sub ecx, edx
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 831278: mov edx, dword ptr [esp + 0x10]
        R.ecx = (R.add((R.ecx >>> 0), (R.edi >>> 0), 32)) | 0; // 83127c: add ecx, edi
        R.push((R.ecx >>> 0)); // 83127e: push ecx
        R.push((R.edx >>> 0)); // 83127f: push edx
        R.ecx = ((R.eax >>> 0)) | 0; // 831280: mov ecx, eax
        R.call(0x632080, { n: 2, thisEcx: true, calleeClean: true }); // 831282: call 0x632080
        pc = 0x83128b; continue; // 831287: jmp 0x83128b
      case 0x831289:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 831289: xor eax, eax
        pc = 0x83128b; continue;
      case 0x83128b:
        R.ecx = (R.m.u32(((R.esi + 0x10) | 0) >>> 0)) | 0; // 83128b: mov ecx, dword ptr [esi + 0x10]
        R.m.w32(((R.esp + 0x428) | 0) >>> 0, (R.ebp >>> 0)); // 83128e: mov dword ptr [esp + 0x428], ebp
        R.m.w32(((R.ecx + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 831295: mov dword ptr [ecx + 8], eax
        pc = 0x831298; continue;
      case 0x831298:
        R.push((R.ebp >>> 0)); // 831298: push ebp
        R.push(0x7d1); // 831299: push 0x7d1
        R.push(0x5); // 83129e: push 5
        R.push(0x14); // 8312a0: push 0x14
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 8312a2: lea ecx, [esp + 0x28]
        R.call(0x549f70, { n: 4, thisEcx: true, calleeClean: true }); // 8312a6: call 0x549f70
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x18) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 8312ab: mov dx, word ptr [esp + 0x18]
        R.m.w16(((R.esi + 0x1b) | 0) >>> 0, 0x7d1); // 8312b0: mov word ptr [esi + 0x1b], 0x7d1
        R.m.w16(((R.esi + 0x15) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 8312b6: mov word ptr [esi + 0x15], dx
        R.m.w8(((R.esi + 0x1d) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 8312ba: mov byte ptr [esi + 0x1d], bl
        R.m.w32(((R.esi + 0x26) | 0) >>> 0, 0x0); // 8312bd: mov dword ptr [esi + 0x26], 0
        R.eax = ((R.ebx >>> 0)) | 0; // 8312c4: mov eax, ebx
        pc = 0x8312c6; continue;
      case 0x8312c6:
        R.ecx = (R.m.u32(((R.esp + 0x420) | 0) >>> 0)) | 0; // 8312c6: mov ecx, dword ptr [esp + 0x420]
        R.edi = (R.pop()) | 0; // 8312cd: pop edi
        R.esi = (R.pop()) | 0; // 8312ce: pop esi
        R.ebp = (R.pop()) | 0; // 8312cf: pop ebp
        R.ebx = (R.pop()) | 0; // 8312d0: pop ebx
        /* fs */ // 8312d1: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x41c, 32)) | 0; // 8312d8: add esp, 0x41c
        return R.ret(0); // 8312de: ret 
      default: throw new Error(`f_830fe0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
