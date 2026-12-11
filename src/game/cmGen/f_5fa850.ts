// 0x5fa850 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 549f70=4tc, 5fad20=0t, 5faec0=1c, 68d020=0t, 68d040=22t, 68d0d0=2tc, 945333=4, 946464=5
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5fa850(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5fa850;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x5fa850:
        R.push(0xffffffff); // 5fa850: push -1
        R.push(0x95af78); // 5fa852: push 0x95af78
        R.eax = (0) | 0; // 5fa857: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 5fa85d: push eax
        /* fs */ // 5fa85e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x4c, 32)) | 0; // 5fa865: sub esp, 0x4c
        R.push((R.ebx >>> 0)); // 5fa868: push ebx
        R.push((R.esi >>> 0)); // 5fa869: push esi
        R.push((R.edi >>> 0)); // 5fa86a: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 5fa86b: mov edi, ecx
        R.eax = (((R.m.u16(((R.edi + 0x4) | 0) >>> 0)) << 16 >> 16)) | 0; // 5fa86d: movsx eax, word ptr [edi + 4]
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 5fa871: mov edx, dword ptr [edi]
        R.ecx = ((R.eax >>> 0)) | 0; // 5fa873: mov ecx, eax
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 5fa875: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 5fa878: add ecx, eax
        R.esi = (((R.edx + R.ecx * 2 + -0x22) | 0)) | 0; // 5fa87a: lea esi, [edx + ecx*2 - 0x22]
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 5fa87e: lea ecx, [esp + 0x24]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.esi >>> 0)); // 5fa882: mov dword ptr [esp + 0x10], esi
        R.call(0x68d020, { n: 0, thisEcx: true, calleeClean: false }); // 5fa886: call 0x68d020
        R.ebx = (R.m.u32(((R.esp + 0x68) | 0) >>> 0)) | 0; // 5fa88b: mov ebx, dword ptr [esp + 0x68]
        R.m.w32(((R.esp + 0x60) | 0) >>> 0, 0x0); // 5fa88f: mov dword ptr [esp + 0x60], 0
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ebx + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5fa897: mov ax, word ptr [ebx + 2]
        R.sub(((R.eax >>> 0) & 0xffff), 0x7d1, 16); // 5fa89b: cmp ax, 0x7d1
        if (R.zf) { pc = 0x5fa8d5; continue; } // 5fa89f: je 0x5fa8d5
        pc = 0x5fa8a1; continue;
      case 0x5fa8a1:
        R.push(0xffffffff); // 5fa8a1: push -1
        R.push((R.eax >>> 0)); // 5fa8a3: push eax
        R.push(0x6); // 5fa8a4: push 6
        R.push(0x1); // 5fa8a6: push 1
        R.ecx = (((R.esp + 0x2c) | 0)) | 0; // 5fa8a8: lea ecx, [esp + 0x2c]
        R.call(0x549f70, { n: 4, thisEcx: true, calleeClean: true }); // 5fa8ac: call 0x549f70
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5fa8b1: mov ecx, dword ptr [eax]
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 5fa8b3: mov eax, dword ptr [eax + 4]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 5fa8b6: mov dword ptr [esp + 0x14], ecx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x16) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5fa8ba: mov dx, word ptr [esp + 0x16]
        R.sub(((R.edx >>> 0) & 0xffff), R.m.u16(((R.ebx + 0x2) | 0) >>> 0), 16); // 5fa8bf: cmp dx, word ptr [ebx + 2]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 5fa8c3: mov dword ptr [esp + 0x18], eax
        if (!R.zf) { pc = 0x5fa8d5; continue; } // 5fa8c7: jne 0x5fa8d5
        pc = 0x5fa8c9; continue;
      case 0x5fa8c9:
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.ebx) | 0) >>> 0), 16); // 5fa8c9: cmp cx, word ptr [ebx]
        if (!R.zf) { pc = 0x5fa8d5; continue; } // 5fa8cc: jne 0x5fa8d5
        pc = 0x5fa8ce; continue;
      case 0x5fa8ce:
        R.ecx = ((R.edi >>> 0)) | 0; // 5fa8ce: mov ecx, edi
        R.call(0x5fad20, { n: 0, thisEcx: true, calleeClean: false }); // 5fa8d0: call 0x5fad20
        pc = 0x5fa8d5; continue;
      case 0x5fa8d5:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ebx + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5fa8d5: mov ax, word ptr [ebx + 2]
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 5fa8d9: mov ecx, dword ptr [edi]
        R.eax = (R.add((R.eax >>> 0), 0x8, 32)) | 0; // 5fa8db: add eax, 8
        R.push((R.ebp >>> 0)); // 5fa8de: push ebp
        R.m.w16(((R.esp + 0x3c) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 5fa8df: mov word ptr [esp + 0x3c], ax
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ebx) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5fa8e4: mov ax, word ptr [ebx]
        R.m.w16(((R.esp + 0x57) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 5fa8e7: mov word ptr [esp + 0x57], ax
        R.push(0x5fb3f0); // 5fa8ec: push 0x5fb3f0
        R.eax = (((R.m.u16(((R.edi + 0x4) | 0) >>> 0)) << 16 >> 16)) | 0; // 5fa8f1: movsx eax, word ptr [edi + 4]
        R.push(0x22); // 5fa8f5: push 0x22
        R.push((R.eax >>> 0)); // 5fa8f7: push eax
        R.edx = (((R.esp + 0x44) | 0)) | 0; // 5fa8f8: lea edx, [esp + 0x44]
        R.push((R.ecx >>> 0)); // 5fa8fc: push ecx
        R.push((R.edx >>> 0)); // 5fa8fd: push edx
        R.call(0x946464, { n: 5, thisEcx: false, calleeClean: false }); // 5fa8fe: call 0x946464
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5fa903: add esp, 0x14
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 5fa906: mov dword ptr [esp + 0x10], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5fa90a: test eax, eax
        if (R.zf) { pc = 0x5fa9bd; continue; } // 5fa90c: je 0x5fa9bd
        pc = 0x5fa912; continue;
      case 0x5fa912:
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 5fa912: mov edx, dword ptr [edi]
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 5fa914: cmp eax, edx
        if (R.cBE) { pc = 0x5fa959; continue; } // 5fa916: jbe 0x5fa959
        pc = 0x5fa918; continue;
      case 0x5fa918:
        R.eax = (R.sub((R.eax >>> 0), 0x22, 32)) | 0; // 5fa918: sub eax, 0x22
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 5fa91b: mov dword ptr [esp + 0x10], eax
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax + 0x4) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5fa91f: mov cx, word ptr [eax + 4]
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.esp + 0x3c) | 0) >>> 0), 16); // 5fa923: cmp cx, word ptr [esp + 0x3c]
        if (R.zf) { pc = 0x5fa936; continue; } // 5fa928: je 0x5fa936
        pc = 0x5fa92a; continue;
      case 0x5fa92a:
        R.ebp = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 5fa92a: mov ebp, dword ptr [esp + 0x3c]
        R.ecx = (R.logic((R.ecx >>> 0) & 0xffff, 32)) | 0; // 5fa92e: and ecx, 0xffff
        pc = 0x5fa940; continue; // 5fa934: jmp 0x5fa940
      case 0x5fa936:
        R.ebp = (R.m.u32(((R.esp + 0x57) | 0) >>> 0)) | 0; // 5fa936: mov ebp, dword ptr [esp + 0x57]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 5fa93a: xor ecx, ecx
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax + 0x1f) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5fa93c: mov cx, word ptr [eax + 0x1f]
        pc = 0x5fa940; continue;
      case 0x5fa940:
        R.ebp = (R.logic((R.ebp >>> 0) & 0xffff, 32)) | 0; // 5fa940: and ebp, 0xffff
        R.ecx = (R.sub((R.ecx >>> 0), (R.ebp >>> 0), 32)) | 0; // 5fa946: sub ecx, ebp
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 5fa948: test ecx, ecx
        if (!R.zf) { pc = 0x5fa952; continue; } // 5fa94a: jne 0x5fa952
        pc = 0x5fa94c; continue;
      case 0x5fa94c:
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 5fa94c: cmp eax, edx
        if (!R.cBE) { pc = 0x5fa918; continue; } // 5fa94e: ja 0x5fa918
        pc = 0x5fa950; continue;
      case 0x5fa950:
        pc = 0x5fa959; continue; // 5fa950: jmp 0x5fa959
      case 0x5fa952:
        R.eax = (R.add((R.eax >>> 0), 0x22, 32)) | 0; // 5fa952: add eax, 0x22
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 5fa955: mov dword ptr [esp + 0x10], eax
        pc = 0x5fa959; continue;
      case 0x5fa959:
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 5fa959: cmp eax, esi
        if (!R.cBE) { pc = 0x5fa9bd; continue; } // 5fa95b: ja 0x5fa9bd
        pc = 0x5fa95d; continue;
      case 0x5fa95d:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax + 0x4) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5fa95d: mov cx, word ptr [eax + 4]
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.esp + 0x3c) | 0) >>> 0), 16); // 5fa961: cmp cx, word ptr [esp + 0x3c]
        if (R.zf) { pc = 0x5fa974; continue; } // 5fa966: je 0x5fa974
        pc = 0x5fa968; continue;
      case 0x5fa968:
        R.edx = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 5fa968: mov edx, dword ptr [esp + 0x3c]
        R.ecx = (R.logic((R.ecx >>> 0) & 0xffff, 32)) | 0; // 5fa96c: and ecx, 0xffff
        pc = 0x5fa97e; continue; // 5fa972: jmp 0x5fa97e
      case 0x5fa974:
        R.edx = (R.m.u32(((R.esp + 0x57) | 0) >>> 0)) | 0; // 5fa974: mov edx, dword ptr [esp + 0x57]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 5fa978: xor ecx, ecx
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax + 0x1f) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5fa97a: mov cx, word ptr [eax + 0x1f]
        pc = 0x5fa97e; continue;
      case 0x5fa97e:
        R.edx = (R.logic((R.edx >>> 0) & 0xffff, 32)) | 0; // 5fa97e: and edx, 0xffff
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 5fa984: sub ecx, edx
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 5fa986: test ecx, ecx
        if (!R.zf) { pc = 0x5fa9bd; continue; } // 5fa988: jne 0x5fa9bd
        pc = 0x5fa98a; continue;
      case 0x5fa98a:
        R.sub(R.m.u8(((R.eax + 0x1e) | 0) >>> 0), 0xfe, 8); // 5fa98a: cmp byte ptr [eax + 0x1e], 0xfe
        if (!R.zf) { pc = 0x5fa998; continue; } // 5fa98e: jne 0x5fa998
        pc = 0x5fa990; continue;
      case 0x5fa990:
        R.m.w8(((R.eax + 0x1e) | 0) >>> 0, 0xff); // 5fa990: mov byte ptr [eax + 0x1e], 0xff
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5fa994: mov eax, dword ptr [esp + 0x10]
        pc = 0x5fa998; continue;
      case 0x5fa998:
        R.sub(R.m.u8(((R.eax + 0x1e) | 0) >>> 0), 0xff, 8); // 5fa998: cmp byte ptr [eax + 0x1e], 0xff
        if (!R.zf) { pc = 0x5fa9b2; continue; } // 5fa99c: jne 0x5fa9b2
        pc = 0x5fa99e; continue;
      case 0x5fa99e:
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 5fa99e: lea eax, [esp + 0x10]
        R.push(0x4); // 5fa9a2: push 4
        R.push((R.eax >>> 0)); // 5fa9a4: push eax
        R.ecx = (((R.esp + 0x30) | 0)) | 0; // 5fa9a5: lea ecx, [esp + 0x30]
        R.call(0x68d0d0, { n: 2, thisEcx: true, calleeClean: true }); // 5fa9a9: call 0x68d0d0
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5fa9ae: mov eax, dword ptr [esp + 0x10]
        pc = 0x5fa9b2; continue;
      case 0x5fa9b2:
        R.eax = (R.add((R.eax >>> 0), 0x22, 32)) | 0; // 5fa9b2: add eax, 0x22
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 5fa9b5: cmp eax, esi
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 5fa9b7: mov dword ptr [esp + 0x10], eax
        if (R.cBE) { pc = 0x5fa95d; continue; } // 5fa9bb: jbe 0x5fa95d
        pc = 0x5fa9bd; continue;
      case 0x5fa9bd:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ebx + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5fa9bd: mov ax, word ptr [ebx + 2]
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 5fa9c1: mov edx, dword ptr [edi]
        R.ecx = (((R.m.u16(((R.edi + 0x4) | 0) >>> 0)) << 16 >> 16)) | 0; // 5fa9c3: movsx ecx, word ptr [edi + 4]
        R.eax = (R.add((R.eax >>> 0), 0x5, 32)) | 0; // 5fa9c7: add eax, 5
        R.push(0x5fb3f0); // 5fa9ca: push 0x5fb3f0
        R.m.w16(((R.esp + 0x40) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 5fa9cf: mov word ptr [esp + 0x40], ax
        R.push(0x22); // 5fa9d4: push 0x22
        R.push((R.ecx >>> 0)); // 5fa9d6: push ecx
        R.eax = (((R.esp + 0x44) | 0)) | 0; // 5fa9d7: lea eax, [esp + 0x44]
        R.push((R.edx >>> 0)); // 5fa9db: push edx
        R.push((R.eax >>> 0)); // 5fa9dc: push eax
        R.call(0x946464, { n: 5, thisEcx: false, calleeClean: false }); // 5fa9dd: call 0x946464
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5fa9e2: add esp, 0x14
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 5fa9e5: mov dword ptr [esp + 0x10], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5fa9e9: test eax, eax
        if (R.zf) { pc = 0x5faac0; continue; } // 5fa9eb: je 0x5faac0
        pc = 0x5fa9f1; continue;
      case 0x5fa9f1:
        R.ebp = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 5fa9f1: mov ebp, dword ptr [edi]
        R.edx = (R.m.u32(((R.esp + 0x57) | 0) >>> 0)) | 0; // 5fa9f3: mov edx, dword ptr [esp + 0x57]
        R.esi = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 5fa9f7: mov esi, dword ptr [esp + 0x3c]
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 5fa9fb: cmp eax, ebp
        if (R.cBE) { pc = 0x5faa40; continue; } // 5fa9fd: jbe 0x5faa40
        pc = 0x5fa9ff; continue;
      case 0x5fa9ff:
        R.eax = (R.sub((R.eax >>> 0), 0x22, 32)) | 0; // 5fa9ff: sub eax, 0x22
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 5faa02: mov dword ptr [esp + 0x10], eax
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax + 0x4) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5faa06: mov cx, word ptr [eax + 4]
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.esp + 0x3c) | 0) >>> 0), 16); // 5faa0a: cmp cx, word ptr [esp + 0x3c]
        if (R.zf) { pc = 0x5faa1b; continue; } // 5faa0f: je 0x5faa1b
        pc = 0x5faa11; continue;
      case 0x5faa11:
        R.ecx = (R.logic((R.ecx >>> 0) & 0xffff, 32)) | 0; // 5faa11: and ecx, 0xffff
        R.ebx = ((R.esi >>> 0)) | 0; // 5faa17: mov ebx, esi
        pc = 0x5faa23; continue; // 5faa19: jmp 0x5faa23
      case 0x5faa1b:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 5faa1b: xor ecx, ecx
        R.ebx = ((R.edx >>> 0)) | 0; // 5faa1d: mov ebx, edx
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax + 0x1f) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5faa1f: mov cx, word ptr [eax + 0x1f]
        pc = 0x5faa23; continue;
      case 0x5faa23:
        R.ebx = (R.logic((R.ebx >>> 0) & 0xffff, 32)) | 0; // 5faa23: and ebx, 0xffff
        R.ecx = (R.sub((R.ecx >>> 0), (R.ebx >>> 0), 32)) | 0; // 5faa29: sub ecx, ebx
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 5faa2b: test ecx, ecx
        if (!R.zf) { pc = 0x5faa35; continue; } // 5faa2d: jne 0x5faa35
        pc = 0x5faa2f; continue;
      case 0x5faa2f:
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 5faa2f: cmp eax, ebp
        if (!R.cBE) { pc = 0x5fa9ff; continue; } // 5faa31: ja 0x5fa9ff
        pc = 0x5faa33; continue;
      case 0x5faa33:
        pc = 0x5faa3c; continue; // 5faa33: jmp 0x5faa3c
      case 0x5faa35:
        R.eax = (R.add((R.eax >>> 0), 0x22, 32)) | 0; // 5faa35: add eax, 0x22
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 5faa38: mov dword ptr [esp + 0x10], eax
        pc = 0x5faa3c; continue;
      case 0x5faa3c:
        R.ebx = (R.m.u32(((R.esp + 0x6c) | 0) >>> 0)) | 0; // 5faa3c: mov ebx, dword ptr [esp + 0x6c]
        pc = 0x5faa40; continue;
      case 0x5faa40:
        R.ebp = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 5faa40: mov ebp, dword ptr [esp + 0x14]
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 5faa44: cmp eax, ebp
        if (!R.cBE) { pc = 0x5faac0; continue; } // 5faa46: ja 0x5faac0
        pc = 0x5faa48; continue;
      case 0x5faa48:
        pc = 0x5faa52; continue; // 5faa48: jmp 0x5faa52
      case 0x5faa4a:
        R.edx = (R.m.u32(((R.esp + 0x57) | 0) >>> 0)) | 0; // 5faa4a: mov edx, dword ptr [esp + 0x57]
        R.esi = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 5faa4e: mov esi, dword ptr [esp + 0x3c]
        pc = 0x5faa52; continue;
      case 0x5faa52:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax + 0x4) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5faa52: mov cx, word ptr [eax + 4]
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.esp + 0x3c) | 0) >>> 0), 16); // 5faa56: cmp cx, word ptr [esp + 0x3c]
        if (R.zf) { pc = 0x5faa6d; continue; } // 5faa5b: je 0x5faa6d
        pc = 0x5faa5d; continue;
      case 0x5faa5d:
        R.ecx = (R.logic((R.ecx >>> 0) & 0xffff, 32)) | 0; // 5faa5d: and ecx, 0xffff
        R.esi = (R.logic((R.esi >>> 0) & 0xffff, 32)) | 0; // 5faa63: and esi, 0xffff
        R.ecx = (R.sub((R.ecx >>> 0), (R.esi >>> 0), 32)) | 0; // 5faa69: sub ecx, esi
        pc = 0x5faa7b; continue; // 5faa6b: jmp 0x5faa7b
      case 0x5faa6d:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 5faa6d: xor ecx, ecx
        R.edx = (R.logic((R.edx >>> 0) & 0xffff, 32)) | 0; // 5faa6f: and edx, 0xffff
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax + 0x1f) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5faa75: mov cx, word ptr [eax + 0x1f]
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 5faa79: sub ecx, edx
        pc = 0x5faa7b; continue;
      case 0x5faa7b:
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 5faa7b: test ecx, ecx
        if (!R.zf) { pc = 0x5faac0; continue; } // 5faa7d: jne 0x5faac0
        pc = 0x5faa7f; continue;
      case 0x5faa7f:
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 5faa7f: lea ecx, [esp + 0x10]
        R.push(0x4); // 5faa83: push 4
        R.push((R.ecx >>> 0)); // 5faa85: push ecx
        R.ecx = (((R.esp + 0x30) | 0)) | 0; // 5faa86: lea ecx, [esp + 0x30]
        R.call(0x68d0d0, { n: 2, thisEcx: true, calleeClean: true }); // 5faa8a: call 0x68d0d0
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5faa8f: mov eax, dword ptr [esp + 0x10]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x1e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5faa93: mov cl, byte ptr [eax + 0x1e]
        R.sub(((R.ecx >>> 0) & 0xff), 0xff, 8); // 5faa96: cmp cl, 0xff
        if (R.zf) { pc = 0x5faaa0; continue; } // 5faa99: je 0x5faaa0
        pc = 0x5faa9b; continue;
      case 0x5faa9b:
        R.sub(((R.ecx >>> 0) & 0xff), 0xfe, 8); // 5faa9b: cmp cl, 0xfe
        if (!R.zf) { pc = 0x5faab5; continue; } // 5faa9e: jne 0x5faab5
        pc = 0x5faaa0; continue;
      case 0x5faaa0:
        R.push(0x3); // 5faaa0: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5faaa2: call 0x90cfc0
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 5faaa7: mov edx, dword ptr [esp + 0x14]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5faaab: add esp, 4
        R.m.w8(((R.edx + 0x1e) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5faaae: mov byte ptr [edx + 0x1e], al
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5faab1: mov eax, dword ptr [esp + 0x10]
        pc = 0x5faab5; continue;
      case 0x5faab5:
        R.eax = (R.add((R.eax >>> 0), 0x22, 32)) | 0; // 5faab5: add eax, 0x22
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 5faab8: cmp eax, ebp
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 5faaba: mov dword ptr [esp + 0x10], eax
        if (R.cBE) { pc = 0x5faa4a; continue; } // 5faabe: jbe 0x5faa4a
        pc = 0x5faac0; continue;
      case 0x5faac0:
        R.sub(R.m.u16(((R.esp + 0x57) | 0) >>> 0), 0x0, 16); // 5faac0: cmp word ptr [esp + 0x57], 0
        R.ebp = (R.pop()) | 0; // 5faac6: pop ebp
        if (!R.zf) { pc = 0x5fab35; continue; } // 5faac7: jne 0x5fab35
        pc = 0x5faac9; continue;
      case 0x5faac9:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ebx + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5faac9: mov ax, word ptr [ebx + 2]
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 5faacd: xor esi, esi
        R.sub(R.m.u16(((R.edi + 0x4) | 0) >>> 0), ((R.esi >>> 0) & 0xffff), 16); // 5faacf: cmp word ptr [edi + 4], si
        R.m.w16(((R.esp + 0x38) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 5faad3: mov word ptr [esp + 0x38], ax
        if (R.cLE) { pc = 0x5fab1e; continue; } // 5faad8: jle 0x5fab1e
        pc = 0x5faada; continue;
      case 0x5faada:
        R.ecx = (((((R.esi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5faada: movsx ecx, si
        R.eax = ((R.ecx >>> 0)) | 0; // 5faadd: mov eax, ecx
        R.eax = (R.shl((R.eax >>> 0), 0x4, 32)) | 0; // 5faadf: shl eax, 4
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 5faae2: add eax, ecx
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 5faae4: mov ecx, dword ptr [edi]
        R.eax = (R.shl((R.eax >>> 0), 0x1, 32)) | 0; // 5faae6: shl eax, 1
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 5faae8: add ecx, eax
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.ecx + 0x4) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5faaea: mov dx, word ptr [ecx + 4]
        R.sub(((R.edx >>> 0) & 0xffff), R.m.u16(((R.esp + 0x38) | 0) >>> 0), 16); // 5faaee: cmp dx, word ptr [esp + 0x38]
        if (!R.cf) { pc = 0x5fab17; continue; } // 5faaf3: jae 0x5fab17
        pc = 0x5faaf5; continue;
      case 0x5faaf5:
        R.logic(((R.edx >>> 0) & 0xffff) & ((R.edx >>> 0) & 0xffff), 16); // 5faaf5: test dx, dx
        if (R.zf) { pc = 0x5fab17; continue; } // 5faaf8: je 0x5fab17
        pc = 0x5faafa; continue;
      case 0x5faafa:
        R.ebx = ((R.ebx & 0xffff0000) | (((((R.m.u8(((R.ecx + 0x21) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 5faafa: movsx bx, byte ptr [ecx + 0x21]
        R.ebx = (R.add((R.ebx >>> 0), (R.edx >>> 0), 32)) | 0; // 5faaff: add ebx, edx
        R.m.w16(((R.ecx + 0x4) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 5fab01: mov word ptr [ecx + 4], bx
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 5fab05: mov edx, dword ptr [edi]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + R.edx + 0x1e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5fab07: mov cl, byte ptr [eax + edx + 0x1e]
        R.eax = (((R.eax + R.edx + 0x1e) | 0)) | 0; // 5fab0b: lea eax, [eax + edx + 0x1e]
        R.sub(((R.ecx >>> 0) & 0xff), 0xfd, 8); // 5fab0f: cmp cl, 0xfd
        if (R.zf) { pc = 0x5fab17; continue; } // 5fab12: je 0x5fab17
        pc = 0x5fab14; continue;
      case 0x5fab14:
        R.m.w8(((R.eax) | 0) >>> 0, 0xfe); // 5fab14: mov byte ptr [eax], 0xfe
        pc = 0x5fab17; continue;
      case 0x5fab17:
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 5fab17: inc esi
        R.sub(((R.esi >>> 0) & 0xffff), R.m.u16(((R.edi + 0x4) | 0) >>> 0), 16); // 5fab18: cmp si, word ptr [edi + 4]
        if (R.cL) { pc = 0x5faada; continue; } // 5fab1c: jl 0x5faada
        pc = 0x5fab1e; continue;
      case 0x5fab1e:
        R.eax = (((R.m.u16(((R.edi + 0x4) | 0) >>> 0)) << 16 >> 16)) | 0; // 5fab1e: movsx eax, word ptr [edi + 4]
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 5fab22: mov ecx, dword ptr [edi]
        R.push(0x5fb3f0); // 5fab24: push 0x5fb3f0
        R.push(0x22); // 5fab29: push 0x22
        R.push((R.eax >>> 0)); // 5fab2b: push eax
        R.push((R.ecx >>> 0)); // 5fab2c: push ecx
        R.call(0x945333, { n: 4, thisEcx: false, calleeClean: false }); // 5fab2d: call 0x945333
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 5fab32: add esp, 0x10
        pc = 0x5fab35; continue;
      case 0x5fab35:
        R.edx = (((R.esp + 0x24) | 0)) | 0; // 5fab35: lea edx, [esp + 0x24]
        R.ecx = ((R.edi >>> 0)) | 0; // 5fab39: mov ecx, edi
        R.push((R.edx >>> 0)); // 5fab3b: push edx
        R.call(0x5faec0, { n: 1, thisEcx: false, calleeClean: true }); // 5fab3c: call 0x5faec0
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 5fab41: lea ecx, [esp + 0x24]
        R.m.w32(((R.esp + 0x60) | 0) >>> 0, 0xffffffff); // 5fab45: mov dword ptr [esp + 0x60], 0xffffffff
        R.call(0x68d040, { n: 22, thisEcx: true, calleeClean: false }); // 5fab4d: call 0x68d040
        R.ecx = (R.m.u32(((R.esp + 0x58) | 0) >>> 0)) | 0; // 5fab52: mov ecx, dword ptr [esp + 0x58]
        R.edi = (R.pop()) | 0; // 5fab56: pop edi
        R.esi = (R.pop()) | 0; // 5fab57: pop esi
        R.ebx = (R.pop()) | 0; // 5fab58: pop ebx
        /* fs */ // 5fab59: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x58, 32)) | 0; // 5fab60: add esp, 0x58
        return R.ret(1); // 5fab63: ret 4
      default: throw new Error(`f_5fa850: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
