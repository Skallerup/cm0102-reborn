// 0x7a6f10 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 417c10=2tc, 4c7950=2tc, 4cc0f0=2tc, 4cf5a0=1tc, 4d0c60=5c, 4d45f0=1c, 540980=0, 547d90=3, 549f70=4tc, 600a50=5, 85a470=2tc, 85add0=2c, 8626e0=1tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7a6f10(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7a6f10;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x7a6f10:
        R.eax = (0) | 0; // 7a6f10: mov eax, dword ptr fs:[0]
        R.push(0xffffffff); // 7a6f16: push -1
        R.push(0x95f1d0); // 7a6f18: push 0x95f1d0
        R.push((R.eax >>> 0)); // 7a6f1d: push eax
        /* fs */ // 7a6f1e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x20, 32)) | 0; // 7a6f25: sub esp, 0x20
        R.push((R.ebx >>> 0)); // 7a6f28: push ebx
        R.push((R.edi >>> 0)); // 7a6f29: push edi
        R.edi = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 7a6f2a: mov edi, dword ptr [esp + 0x3c]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 7a6f2e: xor ebx, ebx
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 7a6f30: xor eax, eax
        R.ecx = (((R.edi + 0xd7) | 0)) | 0; // 7a6f32: lea ecx, [edi + 0xd7]
        pc = 0x7a6f38; continue;
      case 0x7a6f38:
        R.sub(R.m.u32(((R.ecx) | 0) >>> 0), (R.ebx >>> 0), 32); // 7a6f38: cmp dword ptr [ecx], ebx
        if (R.zf) { pc = 0x7a6f45; continue; } // 7a6f3a: je 0x7a6f45
        pc = 0x7a6f3c; continue;
      case 0x7a6f3c:
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 7a6f3c: inc eax
        R.ecx = (R.add((R.ecx >>> 0), 0x4, 32)) | 0; // 7a6f3d: add ecx, 4
        R.sub((R.eax >>> 0), 0x32, 32); // 7a6f40: cmp eax, 0x32
        if (R.cL) { pc = 0x7a6f38; continue; } // 7a6f43: jl 0x7a6f38
        pc = 0x7a6f45; continue;
      case 0x7a6f45:
        R.sub((R.eax >>> 0), 0x32, 32); // 7a6f45: cmp eax, 0x32
        if (!R.zf) { pc = 0x7a6f5f; continue; } // 7a6f48: jne 0x7a6f5f
        pc = 0x7a6f4a; continue;
      case 0x7a6f4a:
        R.edi = (R.pop()) | 0; // 7a6f4a: pop edi
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 7a6f4b: xor al, al
        R.ebx = (R.pop()) | 0; // 7a6f4d: pop ebx
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 7a6f4e: mov ecx, dword ptr [esp + 0x20]
        /* fs */ // 7a6f52: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x2c, 32)) | 0; // 7a6f59: add esp, 0x2c
        return R.ret(2); // 7a6f5c: ret 8
      case 0x7a6f5f:
        R.push((R.ebp >>> 0)); // 7a6f5f: push ebp
        R.push((R.esi >>> 0)); // 7a6f60: push esi
        R.esi = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 7a6f61: mov esi, dword ptr [esp + 0x40]
        R.ebp = (R.logic((R.ebp >>> 0) | 0xffffffff, 32)) | 0; // 7a6f65: or ebp, 0xffffffff
        R.push((R.ebx >>> 0)); // 7a6f68: push ebx
        R.push((R.ebp >>> 0)); // 7a6f69: push ebp
        R.m.w32(((R.edi + R.eax * 4 + 0xd7) | 0) >>> 0, (R.esi >>> 0)); // 7a6f6a: mov dword ptr [edi + eax*4 + 0xd7], esi
        R.push(0x1); // 7a6f71: push 1
        R.m.w32(((R.esi + 0x39) | 0) >>> 0, (R.edi >>> 0)); // 7a6f73: mov dword ptr [esi + 0x39], edi
        R.m.w32(((R.esi + 0x4e) | 0) >>> 0, (R.ebx >>> 0)); // 7a6f76: mov dword ptr [esi + 0x4e], ebx
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 7a6f79: mov ecx, dword ptr [0xae1050]
        R.push((R.edi >>> 0)); // 7a6f7f: push edi
        R.push((R.esi >>> 0)); // 7a6f80: push esi
        R.call(0x4d0c60, { n: 5, thisEcx: false, calleeClean: true }); // 7a6f81: call 0x4d0c60
        R.push(0x1); // 7a6f86: push 1
        R.push((R.esi >>> 0)); // 7a6f88: push esi
        R.m.w32(((R.esi + 0x52) | 0) >>> 0, (R.eax >>> 0)); // 7a6f89: mov dword ptr [esi + 0x52], eax
        R.call(0x540980, { n: 0, thisEcx: false, calleeClean: false }); // 7a6f8c: call 0x540980
        R.push(0x4); // 7a6f91: push 4
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7a6f93: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7a6f98: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a6f9b: test eax, eax
        if (!R.zf) { pc = 0x7a6faa; continue; } // 7a6f9d: jne 0x7a6faa
        pc = 0x7a6f9f; continue;
      case 0x7a6f9f:
        R.push((R.ebx >>> 0)); // 7a6f9f: push ebx
        R.push((R.edi >>> 0)); // 7a6fa0: push edi
        R.push((R.esi >>> 0)); // 7a6fa1: push esi
        R.call(0x547d90, { n: 3, thisEcx: false, calleeClean: false }); // 7a6fa2: call 0x547d90
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7a6fa7: add esp, 0xc
        pc = 0x7a6faa; continue;
      case 0x7a6faa:
        R.sub(R.m.u8(((R.edi + 0x64) | 0) >>> 0), 0x3, 8); // 7a6faa: cmp byte ptr [edi + 0x64], 3
        if (!R.zf) { pc = 0x7a6fbf; continue; } // 7a6fae: jne 0x7a6fbf
        pc = 0x7a6fb0; continue;
      case 0x7a6fb0:
        R.ecx = (R.m.u32(((R.esi + 0x52) | 0) >>> 0)) | 0; // 7a6fb0: mov ecx, dword ptr [esi + 0x52]
        R.eax = (0x1388) | 0; // 7a6fb3: mov eax, 0x1388
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 7a6fb8: cmp ecx, eax
        if (R.cLE) { pc = 0x7a6fbf; continue; } // 7a6fba: jle 0x7a6fbf
        pc = 0x7a6fbc; continue;
      case 0x7a6fbc:
        R.m.w32(((R.esi + 0x52) | 0) >>> 0, (R.eax >>> 0)); // 7a6fbc: mov dword ptr [esi + 0x52], eax
        pc = 0x7a6fbf; continue;
      case 0x7a6fbf:
        R.sub(R.m.u8(((R.esi + 0x18) | 0) >>> 0), 0x13, 8); // 7a6fbf: cmp byte ptr [esi + 0x18], 0x13
        if (!R.cL) { pc = 0x7a700c; continue; } // 7a6fc3: jge 0x7a700c
        pc = 0x7a6fc5; continue;
      case 0x7a6fc5:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((0xae2c92) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7a6fc5: mov ax, word ptr [0xae2c92]
        R.push((R.ebp >>> 0)); // 7a6fcb: push ebp
        R.m.w16(((R.esp + 0x48) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 7a6fcc: mov word ptr [esp + 0x48], ax
        R.ecx = (R.m.u32(((R.esp + 0x48) | 0) >>> 0)) | 0; // 7a6fd1: mov ecx, dword ptr [esp + 0x48]
        R.ecx = (R.add((R.ecx >>> 0), 0x2, 32)) | 0; // 7a6fd5: add ecx, 2
        R.push((R.ecx >>> 0)); // 7a6fd8: push ecx
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 7a6fd9: mov ecx, dword ptr [0xae1050]
        R.push((R.edi >>> 0)); // 7a6fdf: push edi
        R.call(0x4d45f0, { n: 1, thisEcx: false, calleeClean: true }); // 7a6fe0: call 0x4d45f0
        R.push((R.eax >>> 0)); // 7a6fe5: push eax
        R.push(0x1c); // 7a6fe6: push 0x1c
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7a6fe8: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7a6fed: add esp, 4
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 7a6ff0: inc al
        R.edx = ((R.edx & 0xffff0000) | (((((((R.eax >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 7a6ff2: movsx dx, al
        R.push((R.edx >>> 0)); // 7a6ff6: push edx
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 7a6ff7: lea ecx, [esp + 0x20]
        R.call(0x549f70, { n: 4, thisEcx: true, calleeClean: true }); // 7a6ffb: call 0x549f70
        R.push((R.eax >>> 0)); // 7a7000: push eax
        R.eax = (((R.esp + 0x1c) | 0)) | 0; // 7a7001: lea eax, [esp + 0x1c]
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.ebx >>> 0)); // 7a7005: mov dword ptr [esp + 0x3c], ebx
        R.push((R.eax >>> 0)); // 7a7009: push eax
        pc = 0x7a7061; continue; // 7a700a: jmp 0x7a7061
      case 0x7a700c:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((0xae2c92) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7a700c: mov cx, word ptr [0xae2c92]
        R.push((R.ebp >>> 0)); // 7a7013: push ebp
        R.push(0x6); // 7a7014: push 6
        R.m.w16(((R.esp + 0x4c) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 7a7016: mov word ptr [esp + 0x4c], cx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7a701b: call 0x90cfc0
        R.edx = (R.m.u32(((R.esp + 0x4c) | 0) >>> 0)) | 0; // 7a7020: mov edx, dword ptr [esp + 0x4c]
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 7a7024: mov ecx, dword ptr [0xae1050]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7a702a: add esp, 4
        R.eax = (((R.eax + R.edx + 0x1) | 0)) | 0; // 7a702d: lea eax, [eax + edx + 1]
        R.push((R.eax >>> 0)); // 7a7031: push eax
        R.push((R.edi >>> 0)); // 7a7032: push edi
        R.call(0x4d45f0, { n: 1, thisEcx: false, calleeClean: true }); // 7a7033: call 0x4d45f0
        R.push((R.eax >>> 0)); // 7a7038: push eax
        R.push(0x1c); // 7a7039: push 0x1c
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7a703b: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7a7040: add esp, 4
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 7a7043: inc al
        R.ecx = ((R.ecx & 0xffff0000) | (((((((R.eax >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 7a7045: movsx cx, al
        R.push((R.ecx >>> 0)); // 7a7049: push ecx
        R.ecx = (((R.esp + 0x30) | 0)) | 0; // 7a704a: lea ecx, [esp + 0x30]
        R.call(0x549f70, { n: 4, thisEcx: true, calleeClean: true }); // 7a704e: call 0x549f70
        R.edx = (((R.esp + 0x28) | 0)) | 0; // 7a7053: lea edx, [esp + 0x28]
        R.push((R.eax >>> 0)); // 7a7057: push eax
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, 0x1); // 7a7058: mov dword ptr [esp + 0x3c], 1
        R.push((R.edx >>> 0)); // 7a7060: push edx
        pc = 0x7a7061; continue;
      case 0x7a7061:
        R.ecx = (((R.esi + 0x46) | 0)) | 0; // 7a7061: lea ecx, [esi + 0x46]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 7a7064: call 0x417c10
        R.eax = (R.m.u32(((R.esi + 0x52) | 0) >>> 0)) | 0; // 7a7069: mov eax, dword ptr [esi + 0x52]
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 7a706c: mov ecx, dword ptr [0xae1050]
        R.push((R.eax >>> 0)); // 7a7072: push eax
        R.push((R.esi >>> 0)); // 7a7073: push esi
        R.m.w32(((R.esp + 0x40) | 0) >>> 0, (R.ebp >>> 0)); // 7a7074: mov dword ptr [esp + 0x40], ebp
        R.call(0x4c7950, { n: 2, thisEcx: true, calleeClean: true }); // 7a7078: call 0x4c7950
        R.push((R.ebx >>> 0)); // 7a707d: push ebx
        R.push((R.ebx >>> 0)); // 7a707e: push ebx
        R.push(0x1); // 7a707f: push 1
        R.push(0x1); // 7a7081: push 1
        R.push((R.edi >>> 0)); // 7a7083: push edi
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 7a7084: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7a7089: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a708c: test eax, eax
        if (R.zf) { pc = 0x7a70cf; continue; } // 7a708e: je 0x7a70cf
        pc = 0x7a7090; continue;
      case 0x7a7090:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 7a7090: mov ecx, dword ptr [0xae1050]
        R.push((R.edi >>> 0)); // 7a7096: push edi
        R.push((R.esi >>> 0)); // 7a7097: push esi
        R.call(0x4cc0f0, { n: 2, thisEcx: true, calleeClean: true }); // 7a7098: call 0x4cc0f0
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 7a709d: mov ecx, dword ptr [0xae1050]
        R.push((R.esi >>> 0)); // 7a70a3: push esi
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 7a70a4: call 0x4cf5a0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x4f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7a70a9: mov cl, byte ptr [eax + 0x4f]
        R.push((R.esi >>> 0)); // 7a70ac: push esi
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) & 0xf, 8)) & 0xff) << 0)) | 0; // 7a70ad: and cl, 0xf
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) | 0x60, 8)) & 0xff) << 0)) | 0; // 7a70b0: or cl, 0x60
        R.m.w8(((R.eax + 0x4f) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 7a70b3: mov byte ptr [eax + 0x4f], cl
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 7a70b6: mov ecx, dword ptr [0xae1050]
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 7a70bc: call 0x4cf5a0
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7a70c1: mov dl, byte ptr [eax + 0x35]
        R.eax = (R.add((R.eax >>> 0), 0x35, 32)) | 0; // 7a70c4: add eax, 0x35
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) & 0xc1, 8)) & 0xff) << 0)) | 0; // 7a70c7: and dl, 0xc1
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) | 0x1, 8)) & 0xff) << 0)) | 0; // 7a70ca: or dl, 1
        R.m.w8(((R.eax) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 7a70cd: mov byte ptr [eax], dl
        pc = 0x7a70cf; continue;
      case 0x7a70cf:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 7a70cf: mov ecx, dword ptr [0xae1050]
        R.push((R.esi >>> 0)); // 7a70d5: push esi
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 7a70d6: call 0x4cf5a0
        R.ebp = ((R.eax >>> 0)) | 0; // 7a70db: mov ebp, eax
        R.sub((R.ebp >>> 0), (R.ebx >>> 0), 32); // 7a70dd: cmp ebp, ebx
        if (R.zf) { pc = 0x7a7117; continue; } // 7a70df: je 0x7a7117
        pc = 0x7a70e1; continue;
      case 0x7a70e1:
        R.push((R.esi >>> 0)); // 7a70e1: push esi
        R.ecx = ((R.ebp >>> 0)) | 0; // 7a70e2: mov ecx, ebp
        R.call(0x8626e0, { n: 1, thisEcx: true, calleeClean: true }); // 7a70e4: call 0x8626e0
        R.push((R.ebx >>> 0)); // 7a70e9: push ebx
        R.push((R.ebx >>> 0)); // 7a70ea: push ebx
        R.push(0x1); // 7a70eb: push 1
        R.push(0x1); // 7a70ed: push 1
        R.push((R.edi >>> 0)); // 7a70ef: push edi
        R.m.w8(((R.ebp + 0x3a) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 7a70f0: mov byte ptr [ebp + 0x3a], bl
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 7a70f3: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7a70f8: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a70fb: test eax, eax
        if (!R.zf) { pc = 0x7a7117; continue; } // 7a70fd: jne 0x7a7117
        pc = 0x7a70ff; continue;
      case 0x7a70ff:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((0xae2c92) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7a70ff: mov ax, word ptr [0xae2c92]
        R.eax = ((R.eax & 0xffff0000) | (((R.add(((R.eax >>> 0) & 0xffff), 0x5, 16)) & 0xffff) << 0)) | 0; // 7a7105: add ax, 5
        R.sub(R.m.u16(((R.ebp + 0x2f) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16); // 7a7109: cmp word ptr [ebp + 0x2f], ax
        if (R.cBE) { pc = 0x7a7117; continue; } // 7a710d: jbe 0x7a7117
        pc = 0x7a710f; continue;
      case 0x7a710f:
        R.m.w16(((R.ebp + 0x2f) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 7a710f: mov word ptr [ebp + 0x2f], ax
        R.m.w16(((R.ebp + 0x2d) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 7a7113: mov word ptr [ebp + 0x2d], bx
        pc = 0x7a7117; continue;
      case 0x7a7117:
        R.ecx = (R.m.u32(((0xdd7ef0) | 0) >>> 0)) | 0; // 7a7117: mov ecx, dword ptr [0xdd7ef0]
        R.push((R.ebx >>> 0)); // 7a711d: push ebx
        R.push((R.edi >>> 0)); // 7a711e: push edi
        R.call(0x85add0, { n: 2, thisEcx: false, calleeClean: true }); // 7a711f: call 0x85add0
        R.esi = (R.pop()) | 0; // 7a7124: pop esi
        R.ebp = (R.pop()) | 0; // 7a7125: pop ebp
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a7126: test eax, eax
        if (R.zf) { pc = 0x7a7137; continue; } // 7a7128: je 0x7a7137
        pc = 0x7a712a; continue;
      case 0x7a712a:
        R.ecx = (R.m.u32(((0xdd7ef0) | 0) >>> 0)) | 0; // 7a712a: mov ecx, dword ptr [0xdd7ef0]
        R.push((R.ebx >>> 0)); // 7a7130: push ebx
        R.push((R.edi >>> 0)); // 7a7131: push edi
        R.call(0x85a470, { n: 2, thisEcx: true, calleeClean: true }); // 7a7132: call 0x85a470
        pc = 0x7a7137; continue;
      case 0x7a7137:
        R.ecx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 7a7137: mov ecx, dword ptr [esp + 0x28]
        R.edi = (R.pop()) | 0; // 7a713b: pop edi
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 7a713c: mov al, 1
        R.ebx = (R.pop()) | 0; // 7a713e: pop ebx
        /* fs */ // 7a713f: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x2c, 32)) | 0; // 7a7146: add esp, 0x2c
        return R.ret(2); // 7a7149: ret 8
      default: throw new Error(`f_7a6f10: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
