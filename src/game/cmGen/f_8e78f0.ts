// 0x8e78f0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4cf5a0=1tc, 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_8e78f0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x8e78f0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x8e78f0:
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 8e78f0: sub esp, 0x200
        R.push((R.ebx >>> 0)); // 8e78f6: push ebx
        R.push((R.ebp >>> 0)); // 8e78f7: push ebp
        R.push((R.esi >>> 0)); // 8e78f8: push esi
        R.push((R.edi >>> 0)); // 8e78f9: push edi
        R.edi = (R.m.u32(((R.esp + 0x214) | 0) >>> 0)) | 0; // 8e78fa: mov edi, dword ptr [esp + 0x214]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 8e7901: xor ebx, ebx
        R.sub((R.edi >>> 0), (R.ebx >>> 0), 32); // 8e7903: cmp edi, ebx
        R.esi = ((R.ecx >>> 0)) | 0; // 8e7905: mov esi, ecx
        if (R.zf) { pc = 0x8e7a05; continue; } // 8e7907: je 0x8e7a05
        pc = 0x8e790d; continue;
      case 0x8e790d:
        R.ebp = (R.m.u32(((R.esp + 0x218) | 0) >>> 0)) | 0; // 8e790d: mov ebp, dword ptr [esp + 0x218]
        R.sub((R.ebp >>> 0), (R.ebx >>> 0), 32); // 8e7914: cmp ebp, ebx
        if (R.zf) { pc = 0x8e7a05; continue; } // 8e7916: je 0x8e7a05
        pc = 0x8e791c; continue;
      case 0x8e791c:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8e791c: mov ecx, dword ptr [0xae1050]
        R.push((R.edi >>> 0)); // 8e7922: push edi
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 8e7923: call 0x4cf5a0
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 8e7928: cmp eax, ebx
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 8e792a: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x8e79a3; continue; } // 8e792f: je 0x8e79a3
        pc = 0x8e7931; continue;
      case 0x8e7931:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 8e7931: mov eax, dword ptr [eax + 4]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8e7934: mov edx, dword ptr [0xae23b4]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8e793a: add edx, eax
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 8e793c: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 8e793f: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8e7942: add ecx, eax
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 8e7944: lea eax, [edx + ecx*4]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 8e7947: cmp eax, ebx
        if (R.zf) { pc = 0x8e79a3; continue; } // 8e7949: je 0x8e79a3
        pc = 0x8e794b; continue;
      case 0x8e794b:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8e794b: mov ecx, dword ptr [0xae1050]
        R.push((R.edi >>> 0)); // 8e7951: push edi
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 8e7952: call 0x4cf5a0
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 8e7957: cmp eax, ebx
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 8e7959: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x8e7978; continue; } // 8e795e: je 0x8e7978
        pc = 0x8e7960; continue;
      case 0x8e7960:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 8e7960: mov eax, dword ptr [eax + 4]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8e7963: mov edx, dword ptr [0xae23b4]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 8e7969: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 8e796c: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8e796f: add ecx, eax
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8e7971: add edx, eax
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 8e7973: lea eax, [edx + ecx*4]
        pc = 0x8e797a; continue; // 8e7976: jmp 0x8e797a
      case 0x8e7978:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8e7978: xor eax, eax
        pc = 0x8e797a; continue;
      case 0x8e797a:
        R.eax = (R.m.u32(((R.eax + 0x57) | 0) >>> 0)) | 0; // 8e797a: mov eax, dword ptr [eax + 0x57]
        R.ecx = (R.m.u32(((R.ebp + 0x57) | 0) >>> 0)) | 0; // 8e797d: mov ecx, dword ptr [ebp + 0x57]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 8e7980: cmp eax, ecx
        if (!R.zf) { pc = 0x8e79a3; continue; } // 8e7982: jne 0x8e79a3
        pc = 0x8e7984; continue;
      case 0x8e7984:
        R.push(0x14); // 8e7984: push 0x14
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 8e7986: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8e798b: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8e798e: test eax, eax
        if (!R.zf) { pc = 0x8e79a3; continue; } // 8e7990: jne 0x8e79a3
        pc = 0x8e7992; continue;
      case 0x8e7992:
        R.ecx = (R.m.u32(((R.edi + 0x61) | 0) >>> 0)) | 0; // 8e7992: mov ecx, dword ptr [edi + 0x61]
        R.sub(R.m.u16(((R.ecx + 0xb) | 0) >>> 0), 0x1b58, 16); // 8e7995: cmp word ptr [ecx + 0xb], 0x1b58
        if (R.cLE) { pc = 0x8e79a3; continue; } // 8e799b: jle 0x8e79a3
        pc = 0x8e799d; continue;
      case 0x8e799d:
        R.m.w8(((R.esi + 0x2d) | 0) >>> 0, 0x1); // 8e799d: mov byte ptr [esi + 0x2d], 1
        pc = 0x8e79a6; continue; // 8e79a1: jmp 0x8e79a6
      case 0x8e79a3:
        R.m.w8(((R.esi + 0x2d) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 8e79a3: mov byte ptr [esi + 0x2d], bl
        pc = 0x8e79a6; continue;
      case 0x8e79a6:
        R.m.w32(((R.esi) | 0) >>> 0, (R.ebx >>> 0)); // 8e79a6: mov dword ptr [esi], ebx
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.ebx >>> 0)); // 8e79a8: mov dword ptr [esi + 4], ebx
        R.edx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 8e79ab: mov edx, dword ptr [ebp]
        R.ecx = (R.m.u32(((R.esp + 0x21c) | 0) >>> 0)) | 0; // 8e79ae: mov ecx, dword ptr [esp + 0x21c]
        R.m.w32(((R.esi + 0x8) | 0) >>> 0, (R.edx >>> 0)); // 8e79b5: mov dword ptr [esi + 8], edx
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 8e79b8: mov eax, dword ptr [edi]
        R.m.w32(((R.esi + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 8e79ba: mov dword ptr [esi + 0xc], eax
        R.eax = ((R.eax & 0xffffff00) | (((0xa) & 0xff) << 0)) | 0; // 8e79bd: mov al, 0xa
        R.m.w8(((R.esi + 0x39) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 8e79bf: mov byte ptr [esi + 0x39], al
        R.m.w8(((R.esi + 0x3e) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 8e79c2: mov byte ptr [esi + 0x3e], al
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 8e79c5: or eax, 0xffffffff
        R.m.w8(((R.esi + 0x11) | 0) >>> 0, 0xb); // 8e79c8: mov byte ptr [esi + 0x11], 0xb
        R.m.w32(((R.esi + 0x28) | 0) >>> 0, (R.eax >>> 0)); // 8e79cc: mov dword ptr [esi + 0x28], eax
        R.m.w32(((R.esi + 0x24) | 0) >>> 0, (R.eax >>> 0)); // 8e79cf: mov dword ptr [esi + 0x24], eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x30) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8e79d2: mov al, byte ptr [esi + 0x30]
        R.m.w32(((R.esi + 0x1b) | 0) >>> 0, (R.ecx >>> 0)); // 8e79d5: mov dword ptr [esi + 0x1b], ecx
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xf0, 8)) & 0xff) << 0)) | 0; // 8e79d8: and al, 0xf0
        R.m.w8(((R.esi + 0x1f) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 8e79da: mov byte ptr [esi + 0x1f], bl
        R.m.w32(((R.esi + 0x35) | 0) >>> 0, (R.ebx >>> 0)); // 8e79dd: mov dword ptr [esi + 0x35], ebx
        R.m.w32(((R.esi + 0x3a) | 0) >>> 0, (R.ebx >>> 0)); // 8e79e0: mov dword ptr [esi + 0x3a], ebx
        R.m.w8(((R.esi + 0x3f) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 8e79e3: mov byte ptr [esi + 0x3f], bl
        R.m.w8(((R.esi + 0x40) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 8e79e6: mov byte ptr [esi + 0x40], bl
        R.m.w8(((R.esi + 0x2c) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 8e79e9: mov byte ptr [esi + 0x2c], bl
        R.m.w8(((R.esi + 0x10) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 8e79ec: mov byte ptr [esi + 0x10], bl
        R.m.w8(((R.esi + 0x2e) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 8e79ef: mov byte ptr [esi + 0x2e], bl
        R.m.w8(((R.esi + 0x2f) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 8e79f2: mov byte ptr [esi + 0x2f], bl
        R.m.w8(((R.esi + 0x30) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 8e79f5: mov byte ptr [esi + 0x30], al
        R.edi = (R.pop()) | 0; // 8e79f8: pop edi
        R.esi = (R.pop()) | 0; // 8e79f9: pop esi
        R.ebp = (R.pop()) | 0; // 8e79fa: pop ebp
        R.ebx = (R.pop()) | 0; // 8e79fb: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 8e79fc: add esp, 0x200
        return R.ret(3); // 8e7a02: ret 0xc
      case 0x8e7a05:
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 8e7a05: lea edx, [esp + 0x10]
        R.eax = (((R.esp + 0x110) | 0)) | 0; // 8e7a09: lea eax, [esp + 0x110]
        R.push((R.edx >>> 0)); // 8e7a10: push edx
        R.push((R.eax >>> 0)); // 8e7a11: push eax
        R.push((R.ebx >>> 0)); // 8e7a12: push ebx
        R.push((R.ebx >>> 0)); // 8e7a13: push ebx
        R.push(0xa9e318); // 8e7a14: push 0xa9e318
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 8e7a19: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 8e7a1e: add esp, 0x14
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 8e7a21: lea ecx, [esp + 0x10]
        R.edx = (((R.esp + 0x110) | 0)) | 0; // 8e7a25: lea edx, [esp + 0x110]
        R.push(0x4b1); // 8e7a2c: push 0x4b1
        R.push((R.ecx >>> 0)); // 8e7a31: push ecx
        R.push((R.edx >>> 0)); // 8e7a32: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 8e7a33: call 0x90d130
        R.push((R.eax >>> 0)); // 8e7a38: push eax
        R.push(0x9870e8); // 8e7a39: push 0x9870e8
        R.push(0xae24d0); // 8e7a3e: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 8e7a43: call 0x944c9f
        R.push((R.ebx >>> 0)); // 8e7a48: push ebx
        R.push(0xae24d0); // 8e7a49: push 0xae24d0
        R.push(0x9870e0); // 8e7a4e: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 8e7a53: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 8e7a58: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 8e7a5b: mov dword ptr [0xb67a34], ebx
        R.edi = (R.pop()) | 0; // 8e7a61: pop edi
        R.esi = (R.pop()) | 0; // 8e7a62: pop esi
        R.ebp = (R.pop()) | 0; // 8e7a63: pop ebp
        R.ebx = (R.pop()) | 0; // 8e7a64: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 8e7a65: add esp, 0x200
        return R.ret(3); // 8e7a6b: ret 0xc
      default: throw new Error(`f_8e78f0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
