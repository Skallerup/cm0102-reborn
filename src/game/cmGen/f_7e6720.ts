// 0x7e6720 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 53b4f0=2, 542740=1, 549ef0=2tc, 549f70=4tc, 54c8e0=2tc, 5aa680=2tc, 5ac7a0=1tc, 5ae870=4tc, 5c6710=1tc, 85c260=3tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7e6720(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7e6720;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x7e6720:
        R.eax = (0) | 0; // 7e6720: mov eax, dword ptr fs:[0]
        R.push(0xffffffff); // 7e6726: push -1
        R.push(0x9607b0); // 7e6728: push 0x9607b0
        R.push((R.eax >>> 0)); // 7e672d: push eax
        /* fs */ // 7e672e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x6c, 32)) | 0; // 7e6735: sub esp, 0x6c
        R.eax = (0x9c4) | 0; // 7e6738: mov eax, 0x9c4
        R.push((R.ebx >>> 0)); // 7e673d: push ebx
        R.push((R.ebp >>> 0)); // 7e673e: push ebp
        R.ebp = (R.m.u32(((R.esp + 0x84) | 0) >>> 0)) | 0; // 7e673f: mov ebp, dword ptr [esp + 0x84]
        R.push((R.esi >>> 0)); // 7e6746: push esi
        R.ecx = (R.m.u32(((R.ebp + 0x1c) | 0) >>> 0)) | 0; // 7e6747: mov ecx, dword ptr [ebp + 0x1c]
        R.sub(R.m.u16(((R.ecx + 0x80) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16); // 7e674a: cmp word ptr [ecx + 0x80], ax
        if (R.cL) { pc = 0x7e6a4d; continue; } // 7e6751: jl 0x7e6a4d
        pc = 0x7e6757; continue;
      case 0x7e6757:
        R.edx = (R.m.u32(((R.ebp + 0x20) | 0) >>> 0)) | 0; // 7e6757: mov edx, dword ptr [ebp + 0x20]
        R.sub(R.m.u16(((R.edx + 0x80) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16); // 7e675a: cmp word ptr [edx + 0x80], ax
        if (R.cL) { pc = 0x7e6a4d; continue; } // 7e6761: jl 0x7e6a4d
        pc = 0x7e6767; continue;
      case 0x7e6767:
        R.push((R.edi >>> 0)); // 7e6767: push edi
        R.ecx = (0x13) | 0; // 7e6768: mov ecx, 0x13
        R.esi = ((R.ebp >>> 0)) | 0; // 7e676d: mov esi, ebp
        R.edi = (((R.esp + 0x28) | 0)) | 0; // 7e676f: lea edi, [esp + 0x28]
        R.str('rep movsd'); // 7e6773: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ebp + 0x28) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7e6775: mov ax, word ptr [ebp + 0x28]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.ebp + 0x2a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7e6779: mov cx, word ptr [ebp + 0x2a]
        R.str('movsw'); // 7e677d: movsw word ptr es:[edi], word ptr [esi]
        R.push((R.eax >>> 0)); // 7e677f: push eax
        R.push((R.ecx >>> 0)); // 7e6780: push ecx
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 7e6781: lea ecx, [esp + 0x20]
        R.str('movsb'); // 7e6785: movsb byte ptr es:[edi], byte ptr [esi]
        R.call(0x549ef0, { n: 2, thisEcx: true, calleeClean: true }); // 7e6786: call 0x549ef0
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 7e678b: lea edx, [esp + 0x10]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 7e678f: xor ebx, ebx
        R.push(0x1); // 7e6791: push 1
        R.push((R.edx >>> 0)); // 7e6793: push edx
        R.ecx = ((R.eax >>> 0)) | 0; // 7e6794: mov ecx, eax
        R.m.w32(((R.esp + 0x8c) | 0) >>> 0, (R.ebx >>> 0)); // 7e6796: mov dword ptr [esp + 0x8c], ebx
        R.call(0x54c8e0, { n: 2, thisEcx: true, calleeClean: true }); // 7e679d: call 0x54c8e0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x12) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7e67a2: mov cx, word ptr [esp + 0x12]
        R.edx = (R.m.u32(((R.ebp + 0x14) | 0) >>> 0)) | 0; // 7e67a7: mov edx, dword ptr [ebp + 0x14]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x10) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7e67aa: mov ax, word ptr [esp + 0x10]
        R.m.w16(((R.esp + 0x75) | 0) >>> 0, R.logic(R.m.u16(((R.esp + 0x75) | 0) >>> 0) & 0xfbff, 16)); // 7e67af: and word ptr [esp + 0x75], 0xfbff
        R.m.w16(((R.esp + 0x50) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 7e67b6: mov word ptr [esp + 0x50], cx
        R.ecx = (R.m.u32(((0xae2c74) | 0) >>> 0)) | 0; // 7e67bb: mov ecx, dword ptr [0xae2c74]
        R.push((R.edx >>> 0)); // 7e67c1: push edx
        R.m.w8(((R.esp + 0x88) | 0) >>> 0, 0x2); // 7e67c2: mov byte ptr [esp + 0x88], 2
        R.m.w16(((R.esp + 0x56) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 7e67ca: mov word ptr [esp + 0x56], ax
        R.m.w8(((R.esp + 0x67) | 0) >>> 0, 0xff); // 7e67cf: mov byte ptr [esp + 0x67], 0xff
        R.m.w8(((R.esp + 0x66) | 0) >>> 0, 0x9); // 7e67d4: mov byte ptr [esp + 0x66], 9
        R.m.w8(((R.esp + 0x6e) | 0) >>> 0, 0xff); // 7e67d9: mov byte ptr [esp + 0x6e], 0xff
        R.m.w16(((R.esp + 0x60) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 7e67de: mov word ptr [esp + 0x60], bx
        R.m.w16(((R.esp + 0x5e) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 7e67e3: mov word ptr [esp + 0x5e], bx
        R.m.w16(((R.esp + 0x5c) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 7e67e8: mov word ptr [esp + 0x5c], bx
        R.call(0x5c6710, { n: 1, thisEcx: true, calleeClean: true }); // 7e67ed: call 0x5c6710
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7e67f2: test eax, eax
        R.edi = (R.pop()) | 0; // 7e67f4: pop edi
        if (R.zf) { pc = 0x7e68d6; continue; } // 7e67f5: je 0x7e68d6
        pc = 0x7e67fb; continue;
      case 0x7e67fb:
        R.eax = (R.m.u32(((R.esp + 0xe) | 0) >>> 0)) | 0; // 7e67fb: mov eax, dword ptr [esp + 0xe]
        R.eax = (R.logic((R.eax >>> 0) & 0xffff, 32)) | 0; // 7e67ff: and eax, 0xffff
        R.eax = (R.logic((R.eax >>> 0) & 0x80000001, 32)) | 0; // 7e6804: and eax, 0x80000001
        if (!R.sf) { pc = 0x7e6810; continue; } // 7e6809: jns 0x7e6810
        pc = 0x7e680b; continue;
      case 0x7e680b:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 7e680b: dec eax
        R.eax = (R.logic((R.eax >>> 0) | 0xfffffffe, 32)) | 0; // 7e680c: or eax, 0xfffffffe
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 7e680f: inc eax
        pc = 0x7e6810; continue;
      case 0x7e6810:
        if (!R.zf) { pc = 0x7e68d6; continue; } // 7e6810: jne 0x7e68d6
        pc = 0x7e6816; continue;
      case 0x7e6816:
        R.push(0xffffffff); // 7e6816: push -1
        R.push(0x7ce); // 7e6818: push 0x7ce
        R.push(0x5); // 7e681d: push 5
        R.push(0x14); // 7e681f: push 0x14
        R.ecx = (((R.esp + 0x2c) | 0)) | 0; // 7e6821: lea ecx, [esp + 0x2c]
        R.call(0x549f70, { n: 4, thisEcx: true, calleeClean: true }); // 7e6825: call 0x549f70
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0xc) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7e682a: mov cx, word ptr [esp + 0xc]
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.eax) | 0) >>> 0), 16); // 7e682f: cmp cx, word ptr [eax]
        if (!R.cLE) { pc = 0x7e68d6; continue; } // 7e6832: jg 0x7e68d6
        pc = 0x7e6838; continue;
      case 0x7e6838:
        R.eax = (R.m.u32(((R.ebp + 0x1c) | 0) >>> 0)) | 0; // 7e6838: mov eax, dword ptr [ebp + 0x1c]
        R.ecx = (0x46) | 0; // 7e683b: mov ecx, 0x46
        R.edx = (R.m.u32(((R.eax + 0x53) | 0) >>> 0)) | 0; // 7e6840: mov edx, dword ptr [eax + 0x53]
        R.sub(R.m.u32(((R.edx + 0x88) | 0) >>> 0), (R.ecx >>> 0), 32); // 7e6843: cmp dword ptr [edx + 0x88], ecx
        if (R.cL) { pc = 0x7e68d6; continue; } // 7e6849: jl 0x7e68d6
        pc = 0x7e684f; continue;
      case 0x7e684f:
        R.edx = (R.m.u32(((R.ebp + 0x20) | 0) >>> 0)) | 0; // 7e684f: mov edx, dword ptr [ebp + 0x20]
        R.edx = (R.m.u32(((R.edx + 0x53) | 0) >>> 0)) | 0; // 7e6852: mov edx, dword ptr [edx + 0x53]
        R.sub(R.m.u32(((R.edx + 0x88) | 0) >>> 0), (R.ecx >>> 0), 32); // 7e6855: cmp dword ptr [edx + 0x88], ecx
        if (R.cL) { pc = 0x7e68d6; continue; } // 7e685b: jl 0x7e68d6
        pc = 0x7e685d; continue;
      case 0x7e685d:
        R.push((R.eax >>> 0)); // 7e685d: push eax
        R.call(0x542740, { n: 1, thisEcx: false, calleeClean: false }); // 7e685e: call 0x542740
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7e6863: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7e6866: test eax, eax
        if (R.zf) { pc = 0x7e68d6; continue; } // 7e6868: je 0x7e68d6
        pc = 0x7e686a; continue;
      case 0x7e686a:
        R.eax = (R.m.u32(((R.ebp + 0x20) | 0) >>> 0)) | 0; // 7e686a: mov eax, dword ptr [ebp + 0x20]
        R.push((R.eax >>> 0)); // 7e686d: push eax
        R.call(0x542740, { n: 1, thisEcx: false, calleeClean: false }); // 7e686e: call 0x542740
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7e6873: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7e6876: test eax, eax
        if (R.zf) { pc = 0x7e68d6; continue; } // 7e6878: je 0x7e68d6
        pc = 0x7e687a; continue;
      case 0x7e687a:
        R.ecx = (R.m.u32(((0xae2a58) | 0) >>> 0)) | 0; // 7e687a: mov ecx, dword ptr [0xae2a58]
        R.push((R.ebp >>> 0)); // 7e6880: push ebp
        R.call(0x5ac7a0, { n: 1, thisEcx: true, calleeClean: true }); // 7e6881: call 0x5ac7a0
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 7e6886: cmp eax, ebx
        if (R.zf) { pc = 0x7e688c; continue; } // 7e6888: je 0x7e688c
        pc = 0x7e688a; continue;
      case 0x7e688a:
        R.ebp = ((R.eax >>> 0)) | 0; // 7e688a: mov ebp, eax
        pc = 0x7e688c; continue;
      case 0x7e688c:
        R.eax = (R.m.u32(((0x9cf794) | 0) >>> 0)) | 0; // 7e688c: mov eax, dword ptr [0x9cf794]
        R.edx = (R.m.u32(((R.esp + 0x71) | 0) >>> 0)) | 0; // 7e6891: mov edx, dword ptr [esp + 0x71]
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.eax >>> 0)); // 7e6895: mov dword ptr [esp + 0x24], eax
        R.edx = (R.logic((R.edx >>> 0) & 0xfdff, 32)) | 0; // 7e6899: and edx, 0xfdff
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 7e689f: lea ecx, [eax + eax*2]
        R.edx = ((R.edx & 0xffff00ff) | (((R.logic(((R.edx >>> 8) & 0xff) | 0x1, 8)) & 0xff) << 8)) | 0; // 7e68a2: or dh, 1
        R.m.w8(((R.esp + 0x64) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 7e68a5: mov byte ptr [esp + 0x64], bl
        R.m.w8(((R.esp + 0x65) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 7e68a9: mov byte ptr [esp + 0x65], bl
        R.ecx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 7e68ad: lea ecx, [ecx + ecx*8]
        R.m.w16(((R.esp + 0x71) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 7e68b0: mov word ptr [esp + 0x71], dx
        R.ecx = (R.shl((R.ecx >>> 0), 0x2, 32)) | 0; // 7e68b5: shl ecx, 2
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 7e68b8: sub ecx, eax
        R.eax = (R.m.u32(((0xae23d0) | 0) >>> 0)) | 0; // 7e68ba: mov eax, dword ptr [0xae23d0]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 7e68bf: add ecx, eax
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, (R.ecx >>> 0)); // 7e68c1: mov dword ptr [esp + 0x38], ecx
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ebp + 0x4d) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7e68c5: mov ax, word ptr [ebp + 0x4d]
        R.eax = (R.logic((R.eax >>> 0) & 0xfdff, 32)) | 0; // 7e68c9: and eax, 0xfdff
        R.eax = ((R.eax & 0xffff00ff) | (((R.logic(((R.eax >>> 8) & 0xff) | 0x1, 8)) & 0xff) << 8)) | 0; // 7e68ce: or ah, 1
        pc = 0x7e69c5; continue; // 7e68d1: jmp 0x7e69c5
      case 0x7e68d6:
        R.sub(R.m.u16(((R.ebp + 0x32) | 0) >>> 0), ((R.ebx >>> 0) & 0xffff), 16); // 7e68d6: cmp word ptr [ebp + 0x32], bx
        if (R.zf) { pc = 0x7e68e6; continue; } // 7e68da: je 0x7e68e6
        pc = 0x7e68dc; continue;
      case 0x7e68dc:
        R.sub(R.m.u16(((R.ebp + 0x30) | 0) >>> 0), ((R.ebx >>> 0) & 0xffff), 16); // 7e68dc: cmp word ptr [ebp + 0x30], bx
        if (!R.zf) { pc = 0x7e6a4d; continue; } // 7e68e0: jne 0x7e6a4d
        pc = 0x7e68e6; continue;
      case 0x7e68e6:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 7e68e6: xor ecx, ecx
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.ebp + 0x28) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7e68e8: mov cx, word ptr [ebp + 0x28]
        R.ecx = (R.logic((R.ecx >>> 0) & 0x80000003, 32)) | 0; // 7e68ec: and ecx, 0x80000003
        if (!R.sf) { pc = 0x7e68f9; continue; } // 7e68f2: jns 0x7e68f9
        pc = 0x7e68f4; continue;
      case 0x7e68f4:
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 7e68f4: dec ecx
        R.ecx = (R.logic((R.ecx >>> 0) | 0xfffffffc, 32)) | 0; // 7e68f5: or ecx, 0xfffffffc
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 7e68f8: inc ecx
        pc = 0x7e68f9; continue;
      case 0x7e68f9:
        if (!R.zf) { pc = 0x7e6941; continue; } // 7e68f9: jne 0x7e6941
        pc = 0x7e68fb; continue;
      case 0x7e68fb:
        R.push(0xffffffff); // 7e68fb: push -1
        R.push(0x7d0); // 7e68fd: push 0x7d0
        R.push(0x2); // 7e6902: push 2
        R.push(0x1); // 7e6904: push 1
        R.ecx = (((R.esp + 0x2c) | 0)) | 0; // 7e6906: lea ecx, [esp + 0x2c]
        R.call(0x549f70, { n: 4, thisEcx: true, calleeClean: true }); // 7e690a: call 0x549f70
        R.eax = (((R.m.u16(((R.eax) | 0) >>> 0)) << 16 >> 16)) | 0; // 7e690f: movsx eax, word ptr [eax]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 7e6912: xor edx, edx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.ebp + 0x2a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7e6914: mov dx, word ptr [ebp + 0x2a]
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 7e6918: cmp edx, eax
        if (R.cLE) { pc = 0x7e6941; continue; } // 7e691a: jle 0x7e6941
        pc = 0x7e691c; continue;
      case 0x7e691c:
        R.push(0xffffffff); // 7e691c: push -1
        R.push(0x7d0); // 7e691e: push 0x7d0
        R.push(0x8); // 7e6923: push 8
        R.push(0x1); // 7e6925: push 1
        R.ecx = (((R.esp + 0x2c) | 0)) | 0; // 7e6927: lea ecx, [esp + 0x2c]
        R.call(0x549f70, { n: 4, thisEcx: true, calleeClean: true }); // 7e692b: call 0x549f70
        R.edx = (((R.m.u16(((R.eax) | 0) >>> 0)) << 16 >> 16)) | 0; // 7e6930: movsx edx, word ptr [eax]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 7e6933: xor ecx, ecx
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.ebp + 0x2a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7e6935: mov cx, word ptr [ebp + 0x2a]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 7e6939: cmp ecx, edx
        if (R.cL) { pc = 0x7e6a4d; continue; } // 7e693b: jl 0x7e6a4d
        pc = 0x7e6941; continue;
      case 0x7e6941:
        R.ecx = (R.m.u32(((0xae2a58) | 0) >>> 0)) | 0; // 7e6941: mov ecx, dword ptr [0xae2a58]
        R.push((R.ebp >>> 0)); // 7e6947: push ebp
        R.call(0x5ac7a0, { n: 1, thisEcx: true, calleeClean: true }); // 7e6948: call 0x5ac7a0
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 7e694d: cmp eax, ebx
        if (R.zf) { pc = 0x7e6953; continue; } // 7e694f: je 0x7e6953
        pc = 0x7e6951; continue;
      case 0x7e6951:
        R.ebp = ((R.eax >>> 0)) | 0; // 7e6951: mov ebp, eax
        pc = 0x7e6953; continue;
      case 0x7e6953:
        R.eax = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 7e6953: mov eax, dword ptr [esp + 0x40]
        R.ecx = (R.m.u32(((R.eax + 0x53) | 0) >>> 0)) | 0; // 7e6957: mov ecx, dword ptr [eax + 0x53]
        R.push((R.ecx >>> 0)); // 7e695a: push ecx
        R.call(0x53b4f0, { n: 0, thisEcx: false, calleeClean: false }); // 7e695b: call 0x53b4f0
        R.edx = (R.m.u32(((R.esp + 0x48) | 0) >>> 0)) | 0; // 7e6960: mov edx, dword ptr [esp + 0x48]
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, (R.eax >>> 0)); // 7e6964: mov dword ptr [esp + 0x44], eax
        R.eax = (R.m.u32(((R.edx + 0x53) | 0) >>> 0)) | 0; // 7e6968: mov eax, dword ptr [edx + 0x53]
        R.push((R.eax >>> 0)); // 7e696b: push eax
        R.call(0x53b4f0, { n: 2, thisEcx: false, calleeClean: false }); // 7e696c: call 0x53b4f0
        R.ecx = (R.m.u32(((R.esp + 0x48) | 0) >>> 0)) | 0; // 7e6971: mov ecx, dword ptr [esp + 0x48]
        R.m.w32(((R.esp + 0x4c) | 0) >>> 0, (R.eax >>> 0)); // 7e6975: mov dword ptr [esp + 0x4c], eax
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 7e6979: add esp, 8
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 7e697c: mov edx, dword ptr [ecx]
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.edx >>> 0)); // 7e697e: mov dword ptr [esp + 0x30], edx
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 7e6982: mov eax, dword ptr [eax]
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.eax >>> 0)); // 7e6984: mov dword ptr [esp + 0x34], eax
        R.eax = (R.m.u32(((0x9cf798) | 0) >>> 0)) | 0; // 7e6988: mov eax, dword ptr [0x9cf798]
        R.edx = (R.m.u32(((R.esp + 0x71) | 0) >>> 0)) | 0; // 7e698d: mov edx, dword ptr [esp + 0x71]
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.eax >>> 0)); // 7e6991: mov dword ptr [esp + 0x24], eax
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 7e6995: lea ecx, [eax + eax*2]
        R.edx = (R.logic((R.edx >>> 0) & 0xfeff, 32)) | 0; // 7e6998: and edx, 0xfeff
        R.edx = ((R.edx & 0xffff00ff) | (((R.logic(((R.edx >>> 8) & 0xff) | 0x2, 8)) & 0xff) << 8)) | 0; // 7e699e: or dh, 2
        R.ecx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 7e69a1: lea ecx, [ecx + ecx*8]
        R.m.w16(((R.esp + 0x71) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 7e69a4: mov word ptr [esp + 0x71], dx
        R.ecx = (R.shl((R.ecx >>> 0), 0x2, 32)) | 0; // 7e69a9: shl ecx, 2
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 7e69ac: sub ecx, eax
        R.eax = (R.m.u32(((0xae23d0) | 0) >>> 0)) | 0; // 7e69ae: mov eax, dword ptr [0xae23d0]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 7e69b3: add ecx, eax
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, (R.ecx >>> 0)); // 7e69b5: mov dword ptr [esp + 0x38], ecx
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ebp + 0x4d) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7e69b9: mov ax, word ptr [ebp + 0x4d]
        R.eax = (R.logic((R.eax >>> 0) & 0xfeff, 32)) | 0; // 7e69bd: and eax, 0xfeff
        R.eax = ((R.eax & 0xffff00ff) | (((R.logic(((R.eax >>> 8) & 0xff) | 0x2, 8)) & 0xff) << 8)) | 0; // 7e69c2: or ah, 2
        pc = 0x7e69c5; continue;
      case 0x7e69c5:
        R.m.w16(((R.ebp + 0x4d) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 7e69c5: mov word ptr [ebp + 0x4d], ax
        R.ecx = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 7e69c9: mov ecx, dword ptr [esp + 0x40]
        R.eax = (R.m.u32(((R.ecx + 0x6e) | 0) >>> 0)) | 0; // 7e69cd: mov eax, dword ptr [ecx + 0x6e]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 7e69d0: cmp eax, ebx
        if (R.zf) { pc = 0x7e69fb; continue; } // 7e69d2: je 0x7e69fb
        pc = 0x7e69d4; continue;
      case 0x7e69d4:
        R.edx = (R.m.u32(((R.esp + 0x4c) | 0) >>> 0)) | 0; // 7e69d4: mov edx, dword ptr [esp + 0x4c]
        R.ecx = (R.m.u32(((R.esp + 0x4e) | 0) >>> 0)) | 0; // 7e69d8: mov ecx, dword ptr [esp + 0x4e]
        R.push(0xffffffff); // 7e69dc: push -1
        R.push((R.edx >>> 0)); // 7e69de: push edx
        R.push((R.ecx >>> 0)); // 7e69df: push ecx
        R.ecx = (R.m.u32(((0xae2a58) | 0) >>> 0)) | 0; // 7e69e0: mov ecx, dword ptr [0xae2a58]
        R.push((R.eax >>> 0)); // 7e69e6: push eax
        R.call(0x5ae870, { n: 4, thisEcx: true, calleeClean: true }); // 7e69e7: call 0x5ae870
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7e69ec: test eax, eax
        if (!R.zf) { pc = 0x7e69fb; continue; } // 7e69ee: jne 0x7e69fb
        pc = 0x7e69f0; continue;
      case 0x7e69f0:
        R.edx = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 7e69f0: mov edx, dword ptr [esp + 0x40]
        R.eax = (R.m.u32(((R.edx + 0x6e) | 0) >>> 0)) | 0; // 7e69f4: mov eax, dword ptr [edx + 0x6e]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 7e69f7: cmp eax, ebx
        if (!R.zf) { pc = 0x7e6a11; continue; } // 7e69f9: jne 0x7e6a11
        pc = 0x7e69fb; continue;
      case 0x7e69fb:
        R.ecx = (R.m.u32(((0xdd7ef4) | 0) >>> 0)) | 0; // 7e69fb: mov ecx, dword ptr [0xdd7ef4]
        R.eax = (((R.esp + 0x24) | 0)) | 0; // 7e6a01: lea eax, [esp + 0x24]
        R.push(0xffffffff); // 7e6a05: push -1
        R.push((R.eax >>> 0)); // 7e6a07: push eax
        R.push(0x20); // 7e6a08: push 0x20
        R.call(0x85c260, { n: 3, thisEcx: true, calleeClean: true }); // 7e6a0a: call 0x85c260
        pc = 0x7e6a1b; continue; // 7e6a0f: jmp 0x7e6a1b
      case 0x7e6a11:
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 7e6a11: mov ecx, dword ptr [eax]
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.eax >>> 0)); // 7e6a13: mov dword ptr [esp + 0x3c], eax
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.ecx >>> 0)); // 7e6a17: mov dword ptr [esp + 0x28], ecx
        pc = 0x7e6a1b; continue;
      case 0x7e6a1b:
        R.sub(R.m.u32(((R.esp + 0x3c) | 0) >>> 0), (R.ebx >>> 0), 32); // 7e6a1b: cmp dword ptr [esp + 0x3c], ebx
        if (!R.zf) { pc = 0x7e6a3b; continue; } // 7e6a1f: jne 0x7e6a3b
        pc = 0x7e6a21; continue;
      case 0x7e6a21:
        R.m.w16(((R.ebp + 0x4d) | 0) >>> 0, R.logic(R.m.u16(((R.ebp + 0x4d) | 0) >>> 0) & 0xfcff, 16)); // 7e6a21: and word ptr [ebp + 0x4d], 0xfcff
        R.esi = (R.pop()) | 0; // 7e6a27: pop esi
        R.ebp = (R.pop()) | 0; // 7e6a28: pop ebp
        R.ebx = (R.pop()) | 0; // 7e6a29: pop ebx
        R.ecx = (R.m.u32(((R.esp + 0x6c) | 0) >>> 0)) | 0; // 7e6a2a: mov ecx, dword ptr [esp + 0x6c]
        /* fs */ // 7e6a2e: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x78, 32)) | 0; // 7e6a35: add esp, 0x78
        return R.ret(1); // 7e6a38: ret 4
      case 0x7e6a3b:
        R.ecx = (R.m.u32(((0xae2a58) | 0) >>> 0)) | 0; // 7e6a3b: mov ecx, dword ptr [0xae2a58]
        R.edx = (((R.esp + 0x24) | 0)) | 0; // 7e6a41: lea edx, [esp + 0x24]
        R.push(0x1); // 7e6a45: push 1
        R.push((R.edx >>> 0)); // 7e6a47: push edx
        R.call(0x5aa680, { n: 2, thisEcx: true, calleeClean: true }); // 7e6a48: call 0x5aa680
        pc = 0x7e6a4d; continue;
      case 0x7e6a4d:
        R.ecx = (R.m.u32(((R.esp + 0x78) | 0) >>> 0)) | 0; // 7e6a4d: mov ecx, dword ptr [esp + 0x78]
        R.esi = (R.pop()) | 0; // 7e6a51: pop esi
        R.ebp = (R.pop()) | 0; // 7e6a52: pop ebp
        R.ebx = (R.pop()) | 0; // 7e6a53: pop ebx
        /* fs */ // 7e6a54: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x78, 32)) | 0; // 7e6a5b: add esp, 0x78
        return R.ret(1); // 7e6a5e: ret 4
      default: throw new Error(`f_7e6720: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
