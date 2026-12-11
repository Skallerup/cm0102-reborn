// 0x767fa0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t, 944e46=1, 945667=2t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_767fa0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x767fa0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x767fa0:
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 767fa0: sub esp, 0x200
        R.push((R.ebx >>> 0)); // 767fa6: push ebx
        R.push((R.ebp >>> 0)); // 767fa7: push ebp
        R.ebp = (R.m.u32(((R.esp + 0x20c) | 0) >>> 0)) | 0; // 767fa8: mov ebp, dword ptr [esp + 0x20c]
        R.push((R.esi >>> 0)); // 767faf: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 767fb0: mov esi, ecx
        R.push((R.edi >>> 0)); // 767fb2: push edi
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 767fb3: xor edi, edi
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 767fb5: mov ecx, dword ptr [esi + 4]
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 767fb8: mov edx, dword ptr [esi]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 767fba: test ecx, ecx
        R.eax = ((R.edx >>> 0)) | 0; // 767fbc: mov eax, edx
        if (R.cLE) { pc = 0x767fd3; continue; } // 767fbe: jle 0x767fd3
        pc = 0x767fc0; continue;
      case 0x767fc0:
        R.ebx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 767fc0: mov ebx, dword ptr [ebp]
        pc = 0x767fc3; continue;
      case 0x767fc3:
        R.sub(R.m.u32(((R.eax) | 0) >>> 0), (R.ebx >>> 0), 32); // 767fc3: cmp dword ptr [eax], ebx
        if (R.zf) { pc = 0x768110; continue; } // 767fc5: je 0x768110
        pc = 0x767fcb; continue;
      case 0x767fcb:
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 767fcb: inc edi
        R.eax = (R.add((R.eax >>> 0), 0xc, 32)) | 0; // 767fcc: add eax, 0xc
        R.sub((R.edi >>> 0), (R.ecx >>> 0), 32); // 767fcf: cmp edi, ecx
        if (R.cL) { pc = 0x767fc3; continue; } // 767fd1: jl 0x767fc3
        pc = 0x767fd3; continue;
      case 0x767fd3:
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 767fd3: mov eax, dword ptr [esi + 8]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 767fd6: cmp ecx, eax
        if (!R.zf) { pc = 0x768083; continue; } // 767fd8: jne 0x768083
        pc = 0x767fde; continue;
      case 0x767fde:
        R.eax = (R.add((R.eax >>> 0), 0x12c, 32)) | 0; // 767fde: add eax, 0x12c
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 767fe3: test edx, edx
        R.m.w32(((R.esi + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 767fe5: mov dword ptr [esi + 8], eax
        if (!R.zf) { pc = 0x767ffb; continue; } // 767fe8: jne 0x767ffb
        pc = 0x767fea; continue;
      case 0x767fea:
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 767fea: lea eax, [eax + eax*2]
        R.eax = (R.shl((R.eax >>> 0), 0x2, 32)) | 0; // 767fed: shl eax, 2
        R.push((R.eax >>> 0)); // 767ff0: push eax
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 767ff1: call 0x944e46
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 767ff6: add esp, 4
        pc = 0x76800b; continue; // 767ff9: jmp 0x76800b
      case 0x767ffb:
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 767ffb: lea ecx, [eax + eax*2]
        R.ecx = (R.shl((R.ecx >>> 0), 0x2, 32)) | 0; // 767ffe: shl ecx, 2
        R.push((R.ecx >>> 0)); // 768001: push ecx
        R.push((R.edx >>> 0)); // 768002: push edx
        R.call(0x945667, { n: 2, thisEcx: true, calleeClean: false }); // 768003: call 0x945667
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 768008: add esp, 8
        pc = 0x76800b; continue;
      case 0x76800b:
        R.edx = ((R.eax >>> 0)) | 0; // 76800b: mov edx, eax
        R.m.w32(((R.esi) | 0) >>> 0, (R.eax >>> 0)); // 76800d: mov dword ptr [esi], eax
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 76800f: test edx, edx
        if (!R.zf) { pc = 0x768083; continue; } // 768011: jne 0x768083
        pc = 0x768013; continue;
      case 0x768013:
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 768013: lea edx, [esp + 0x10]
        R.eax = (((R.esp + 0x110) | 0)) | 0; // 768017: lea eax, [esp + 0x110]
        R.push((R.edx >>> 0)); // 76801e: push edx
        R.push((R.eax >>> 0)); // 76801f: push eax
        R.push(0x0); // 768020: push 0
        R.push(0x0); // 768022: push 0
        R.push(0xa5b234); // 768024: push 0xa5b234
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 768029: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 76802e: add esp, 0x14
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 768031: lea ecx, [esp + 0x10]
        R.edx = (((R.esp + 0x110) | 0)) | 0; // 768035: lea edx, [esp + 0x110]
        R.push(0x115); // 76803c: push 0x115
        R.push((R.ecx >>> 0)); // 768041: push ecx
        R.push((R.edx >>> 0)); // 768042: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 768043: call 0x90d130
        R.push((R.eax >>> 0)); // 768048: push eax
        R.push(0x9870e8); // 768049: push 0x9870e8
        R.push(0xae24d0); // 76804e: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 768053: call 0x944c9f
        R.push(0x0); // 768058: push 0
        R.push(0xae24d0); // 76805a: push 0xae24d0
        R.push(0x9870e0); // 76805f: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 768064: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 768069: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 76806c: mov dword ptr [0xb67a34], 0
        R.edi = (R.pop()) | 0; // 768076: pop edi
        R.esi = (R.pop()) | 0; // 768077: pop esi
        R.ebp = (R.pop()) | 0; // 768078: pop ebp
        R.ebx = (R.pop()) | 0; // 768079: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 76807a: add esp, 0x200
        return R.ret(1); // 768080: ret 4
      case 0x768083:
        R.ecx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 768083: mov ecx, dword ptr [ebp]
        R.ebx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 768086: mov ebx, dword ptr [0xae23bc]
        R.edi = (R.logic((R.edi >>> 0) | 0xffffffff, 32)) | 0; // 76808c: or edi, 0xffffffff
        R.eax = (((R.ecx + R.ecx * 4) | 0)) | 0; // 76808f: lea eax, [ecx + ecx*4]
        R.eax = (((R.ecx + R.eax * 2) | 0)) | 0; // 768092: lea eax, [ecx + eax*2]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 768095: lea eax, [eax + eax*4]
        R.eax = (R.m.u32(((R.ebx + R.eax * 2 + 0x39) | 0) >>> 0)) | 0; // 768098: mov eax, dword ptr [ebx + eax*2 + 0x39]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 76809c: xor ebx, ebx
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 76809e: cmp eax, ebx
        if (!R.zf) { pc = 0x7680a7; continue; } // 7680a0: jne 0x7680a7
        pc = 0x7680a2; continue;
      case 0x7680a2:
        R.edi = (R.logic((R.edi >>> 0) | 0xffffffff, 32)) | 0; // 7680a2: or edi, 0xffffffff
        pc = 0x7680b0; continue; // 7680a5: jmp 0x7680b0
      case 0x7680a7:
        R.eax = (R.m.u32(((R.eax + 0x57) | 0) >>> 0)) | 0; // 7680a7: mov eax, dword ptr [eax + 0x57]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 7680aa: cmp eax, ebx
        if (R.zf) { pc = 0x7680b0; continue; } // 7680ac: je 0x7680b0
        pc = 0x7680ae; continue;
      case 0x7680ae:
        R.edi = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 7680ae: mov edi, dword ptr [eax]
        pc = 0x7680b0; continue;
      case 0x7680b0:
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 7680b0: mov eax, dword ptr [esi + 4]
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 7680b3: lea eax, [eax + eax*2]
        R.m.w32(((R.edx + R.eax * 4) | 0) >>> 0, (R.ecx >>> 0)); // 7680b6: mov dword ptr [edx + eax*4], ecx
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 7680b9: mov eax, dword ptr [esi + 4]
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 7680bc: mov edx, dword ptr [esi]
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 7680be: lea ecx, [eax + eax*2]
        R.m.w32(((R.edx + R.ecx * 4 + 0x4) | 0) >>> 0, (R.edi >>> 0)); // 7680c1: mov dword ptr [edx + ecx*4 + 4], edi
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 7680c5: mov eax, dword ptr [esi + 4]
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 7680c8: mov ecx, dword ptr [esi]
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 7680ca: lea eax, [eax + eax*2]
        R.m.w16(((R.ecx + R.eax * 4 + 0x8) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 7680cd: mov word ptr [ecx + eax*4 + 8], bx
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 7680d2: mov eax, dword ptr [ebp]
        R.edi = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 7680d5: mov edi, dword ptr [0xae23bc]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 7680db: lea edx, [eax + eax*4]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 7680de: lea eax, [eax + edx*2]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 7680e1: lea ecx, [eax + eax*4]
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 7680e4: mov eax, dword ptr [esi + 4]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + R.ecx * 2 + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7680e7: mov cl, byte ptr [edi + ecx*2 + 0x18]
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 7680eb: lea edx, [eax + eax*2]
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 7680ee: mov eax, dword ptr [esi]
        R.m.w8(((R.eax + R.edx * 4 + 0xb) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 7680f0: mov byte ptr [eax + edx*4 + 0xb], cl
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 7680f4: mov eax, dword ptr [esi + 4]
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 7680f7: lea edx, [eax + eax*2]
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 7680fa: mov eax, dword ptr [esi]
        R.m.w8(((R.eax + R.edx * 4 + 0xa) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 7680fc: mov byte ptr [eax + edx*4 + 0xa], bl
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 768100: mov eax, dword ptr [esi + 4]
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 768103: mov edx, dword ptr [esi]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 768105: inc eax
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 768106: mov dword ptr [esi + 4], eax
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 768109: lea ecx, [eax + eax*2]
        R.eax = (((R.edx + R.ecx * 4 + -0xc) | 0)) | 0; // 76810c: lea eax, [edx + ecx*4 - 0xc]
        pc = 0x768110; continue;
      case 0x768110:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u8(((R.ebp + 0x35) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 768110: movzx cx, byte ptr [ebp + 0x35]
        R.m.w16(((R.eax + 0x8) | 0) >>> 0, R.add(R.m.u16(((R.eax + 0x8) | 0) >>> 0), ((R.ecx >>> 0) & 0xffff), 16)); // 768115: add word ptr [eax + 8], cx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0xa) | 0) >>> 0)) & 0xff) << 0)) | 0; // 768119: mov cl, byte ptr [eax + 0xa]
        R.edi = (R.pop()) | 0; // 76811c: pop edi
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 76811d: inc cl
        R.esi = (R.pop()) | 0; // 76811f: pop esi
        R.ebp = (R.pop()) | 0; // 768120: pop ebp
        R.m.w8(((R.eax + 0xa) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 768121: mov byte ptr [eax + 0xa], cl
        R.ebx = (R.pop()) | 0; // 768124: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 768125: add esp, 0x200
        return R.ret(1); // 76812b: ret 4
      default: throw new Error(`f_767fa0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
