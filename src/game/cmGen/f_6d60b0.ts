// 0x6d60b0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 6cb960=3c, 6d58f0=0t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6d60b0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6d60b0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6d60b0:
        R.esp = (R.sub((R.esp >>> 0), 0x8, 32)) | 0; // 6d60b0: sub esp, 8
        R.push((R.ebx >>> 0)); // 6d60b3: push ebx
        R.push((R.ebp >>> 0)); // 6d60b4: push ebp
        R.ebp = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 6d60b5: mov ebp, dword ptr [esp + 0x18]
        R.push((R.esi >>> 0)); // 6d60b9: push esi
        R.esi = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 6d60ba: mov esi, dword ptr [esp + 0x18]
        R.push((R.edi >>> 0)); // 6d60be: push edi
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 6d60bf: test ebp, ebp
        R.ebx = ((R.ebx & 0xffff0000) | (((R.m.u16(((R.esi) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6d60c1: mov bx, word ptr [esi]
        R.edi = ((R.ecx >>> 0)) | 0; // 6d60c4: mov edi, ecx
        if (R.zf) { pc = 0x6d6131; continue; } // 6d60c6: je 0x6d6131
        pc = 0x6d60c8; continue;
      case 0x6d60c8:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x8eab) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d60c8: mov al, byte ptr [ebp + 0x8eab]
        R.ecx = ((R.ebp >>> 0)) | 0; // 6d60ce: mov ecx, ebp
        R.m.w8(((R.esp + 0x20) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6d60d0: mov byte ptr [esp + 0x20], al
        R.call(0x6d58f0, { n: 0, thisEcx: true, calleeClean: false }); // 6d60d4: call 0x6d58f0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x8ea6) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d60d9: mov cl, byte ptr [ebp + 0x8ea6]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x8eb9) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d60df: mov dl, byte ptr [ebp + 0x8eb9]
        R.m.w8(((R.esp + 0x10) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6d60e5: mov byte ptr [esp + 0x10], cl
        R.m.w8(((R.esp + 0x1c) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6d60e9: mov byte ptr [esp + 0x1c], al
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 6d60ed: mov eax, dword ptr [esp + 0x10]
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6d60f1: mov byte ptr [esp + 0x14], dl
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 6d60f5: mov ecx, dword ptr [esp + 0x14]
        R.push((R.eax >>> 0)); // 6d60f9: push eax
        R.push((R.ecx >>> 0)); // 6d60fa: push ecx
        R.push(0x0); // 6d60fb: push 0
        R.ecx = ((R.ebp >>> 0)) | 0; // 6d60fd: mov ecx, ebp
        R.call(0x6cb960, { n: 3, thisEcx: false, calleeClean: true }); // 6d60ff: call 0x6cb960
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x8ea6) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d6104: mov dl, byte ptr [ebp + 0x8ea6]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x8eb9) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d610a: mov al, byte ptr [ebp + 0x8eb9]
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6d6110: mov byte ptr [esp + 0x14], dl
        R.m.w8(((R.esp + 0x10) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6d6114: mov byte ptr [esp + 0x10], al
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 6d6118: mov ecx, dword ptr [esp + 0x14]
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 6d611c: mov edx, dword ptr [esp + 0x10]
        R.push((R.ecx >>> 0)); // 6d6120: push ecx
        R.push((R.edx >>> 0)); // 6d6121: push edx
        R.push(0x1); // 6d6122: push 1
        R.ecx = ((R.ebp >>> 0)) | 0; // 6d6124: mov ecx, ebp
        R.call(0x6cb960, { n: 3, thisEcx: false, calleeClean: true }); // 6d6126: call 0x6cb960
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x1c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d612b: mov cl, byte ptr [esp + 0x1c]
        pc = 0x6d6133; continue; // 6d612f: jmp 0x6d6133
      case 0x6d6131:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) ^ ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6d6131: xor cl, cl
        pc = 0x6d6133; continue;
      case 0x6d6133:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x8) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6d6133: mov ax, word ptr [edi + 8]
        R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((R.edi + 0x6) | 0) >>> 0), 16); // 6d6137: cmp ax, word ptr [edi + 6]
        if (!R.zf) { pc = 0x6d614a; continue; } // 6d613b: jne 0x6d614a
        pc = 0x6d613d; continue;
      case 0x6d613d:
        R.edi = (R.pop()) | 0; // 6d613d: pop edi
        R.esi = (R.pop()) | 0; // 6d613e: pop esi
        R.ebp = (R.pop()) | 0; // 6d613f: pop ebp
        R.eax = ((R.eax & 0xffff0000) | (((R.logic(((R.eax >>> 0) & 0xffff) ^ ((R.eax >>> 0) & 0xffff), 16)) & 0xffff) << 0)) | 0; // 6d6140: xor ax, ax
        R.ebx = (R.pop()) | 0; // 6d6143: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6d6144: add esp, 8
        return R.ret(2); // 6d6147: ret 8
      case 0x6d614a:
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 6d614a: test ax, ax
        if (!R.zf) { pc = 0x6d6153; continue; } // 6d614d: jne 0x6d6153
        pc = 0x6d614f; continue;
      case 0x6d614f:
        R.eax = ((R.eax & 0xffffff00) | (((0xb) & 0xff) << 0)) | 0; // 6d614f: mov al, 0xb
        pc = 0x6d6158; continue; // 6d6151: jmp 0x6d6158
      case 0x6d6153:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d6153: mov al, byte ptr [edi + 8]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), -1, 8)) & 0xff) << 0)) | 0; // 6d6156: dec al
        pc = 0x6d6158; continue;
      case 0x6d6158:
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6d6158: movsx eax, al
        R.edx = (((R.eax * 8) | 0)) | 0; // 6d615b: lea edx, [eax*8]
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6d6162: sub edx, eax
        R.sub(((R.ebx >>> 0) & 0xffff), 0x1f6f, 16); // 6d6164: cmp bx, 0x1f6f
        R.ebp = ((R.ebp & 0xffff0000) | (((R.m.u16(((R.edi + R.edx * 2 + 0x30) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6d6169: mov bp, word ptr [edi + edx*2 + 0x30]
        R.edi = (((R.edi + R.edx * 2 + 0x30) | 0)) | 0; // 6d616e: lea edi, [edi + edx*2 + 0x30]
        if (!R.zf) { pc = 0x6d618d; continue; } // 6d6172: jne 0x6d618d
        pc = 0x6d6174; continue;
      case 0x6d6174:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x20) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d6174: mov al, byte ptr [esp + 0x20]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x6) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d6178: mov dl, byte ptr [esi + 6]
        R.sub(((R.eax >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8); // 6d617b: cmp al, dl
        if (!R.zf) { pc = 0x6d61b0; continue; } // 6d617d: jne 0x6d61b0
        pc = 0x6d617f; continue;
      case 0x6d617f:
        R.edi = (R.pop()) | 0; // 6d617f: pop edi
        R.esi = (R.pop()) | 0; // 6d6180: pop esi
        R.ebp = (R.pop()) | 0; // 6d6181: pop ebp
        R.eax = ((R.eax & 0xffff0000) | (((0x21bb) & 0xffff) << 0)) | 0; // 6d6182: mov ax, 0x21bb
        R.ebx = (R.pop()) | 0; // 6d6186: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6d6187: add esp, 8
        return R.ret(2); // 6d618a: ret 8
      case 0x6d618d:
        R.sub(((R.ebx >>> 0) & 0xffff), 0x1f92, 16); // 6d618d: cmp bx, 0x1f92
        if (!R.zf) { pc = 0x6d61b0; continue; } // 6d6192: jne 0x6d61b0
        pc = 0x6d6194; continue;
      case 0x6d6194:
        R.sub(((R.ebp >>> 0) & 0xffff), 0x1f6c, 16); // 6d6194: cmp bp, 0x1f6c
        if (R.zf) { pc = 0x6d61a2; continue; } // 6d6199: je 0x6d61a2
        pc = 0x6d619b; continue;
      case 0x6d619b:
        R.sub(((R.ebp >>> 0) & 0xffff), 0x1f6e, 16); // 6d619b: cmp bp, 0x1f6e
        if (!R.zf) { pc = 0x6d61b0; continue; } // 6d61a0: jne 0x6d61b0
        pc = 0x6d61a2; continue;
      case 0x6d61a2:
        R.edi = (R.pop()) | 0; // 6d61a2: pop edi
        R.esi = (R.pop()) | 0; // 6d61a3: pop esi
        R.ebp = (R.pop()) | 0; // 6d61a4: pop ebp
        R.eax = ((R.eax & 0xffff0000) | (((0xe064) & 0xffff) << 0)) | 0; // 6d61a5: mov ax, 0xe064
        R.ebx = (R.pop()) | 0; // 6d61a9: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6d61aa: add esp, 8
        return R.ret(2); // 6d61ad: ret 8
      case 0x6d61b0:
        R.sub(((R.ebp >>> 0) & 0xffff), 0x1f7d, 16); // 6d61b0: cmp bp, 0x1f7d
        if (!R.zf) { pc = 0x6d61d6; continue; } // 6d61b5: jne 0x6d61d6
        pc = 0x6d61b7; continue;
      case 0x6d61b7:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x6) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d61b7: mov dl, byte ptr [esi + 6]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x6) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d61ba: mov al, byte ptr [edi + 6]
        R.sub(((R.edx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 6d61bd: cmp dl, al
        if (R.zf) { pc = 0x6d61d6; continue; } // 6d61bf: je 0x6d61d6
        pc = 0x6d61c1; continue;
      case 0x6d61c1:
        R.sub(((R.ebx >>> 0) & 0xffff), 0x1f46, 16); // 6d61c1: cmp bx, 0x1f46
        if (!R.zf) { pc = 0x6d61d6; continue; } // 6d61c6: jne 0x6d61d6
        pc = 0x6d61c8; continue;
      case 0x6d61c8:
        R.edi = (R.pop()) | 0; // 6d61c8: pop edi
        R.esi = (R.pop()) | 0; // 6d61c9: pop esi
        R.ebp = (R.pop()) | 0; // 6d61ca: pop ebp
        R.eax = ((R.eax & 0xffff0000) | (((0xde63) & 0xffff) << 0)) | 0; // 6d61cb: mov ax, 0xde63
        R.ebx = (R.pop()) | 0; // 6d61cf: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6d61d0: add esp, 8
        return R.ret(2); // 6d61d3: ret 8
      case 0x6d61d6:
        R.sub(((R.ebx >>> 0) & 0xffff), 0x1f86, 16); // 6d61d6: cmp bx, 0x1f86
        if (R.cLE) { pc = 0x6d61e4; continue; } // 6d61db: jle 0x6d61e4
        pc = 0x6d61dd; continue;
      case 0x6d61dd:
        R.sub(((R.ebx >>> 0) & 0xffff), 0x1fbe, 16); // 6d61dd: cmp bx, 0x1fbe
        if (R.cL) { pc = 0x6d61ef; continue; } // 6d61e2: jl 0x6d61ef
        pc = 0x6d61e4; continue;
      case 0x6d61e4:
        R.sub(((R.ebx >>> 0) & 0xffff), 0x1f5f, 16); // 6d61e4: cmp bx, 0x1f5f
        if (!R.zf) { pc = 0x6d6216; continue; } // 6d61e9: jne 0x6d6216
        pc = 0x6d61eb; continue;
      case 0x6d61eb:
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6d61eb: test cl, cl
        if (R.zf) { pc = 0x6d623d; continue; } // 6d61ed: je 0x6d623d
        pc = 0x6d61ef; continue;
      case 0x6d61ef:
        R.sub(((R.ebp >>> 0) & 0xffff), 0x1f7e, 16); // 6d61ef: cmp bp, 0x1f7e
        if (!R.zf) { pc = 0x6d6216; continue; } // 6d61f4: jne 0x6d6216
        pc = 0x6d61f6; continue;
      case 0x6d61f6:
        R.push(0x2); // 6d61f6: push 2
        R.m.w16(((R.edi) | 0) >>> 0, 0x219c); // 6d61f8: mov word ptr [edi], 0x219c
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6d61fd: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6d6202: add esp, 4
        R.m.w16(((R.edi + 0x2) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 6d6205: mov word ptr [edi + 2], ax
        R.eax = ((R.eax & 0xffff0000) | (((R.logic(((R.eax >>> 0) & 0xffff) ^ ((R.eax >>> 0) & 0xffff), 16)) & 0xffff) << 0)) | 0; // 6d6209: xor ax, ax
        R.edi = (R.pop()) | 0; // 6d620c: pop edi
        R.esi = (R.pop()) | 0; // 6d620d: pop esi
        R.ebp = (R.pop()) | 0; // 6d620e: pop ebp
        R.ebx = (R.pop()) | 0; // 6d620f: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6d6210: add esp, 8
        return R.ret(2); // 6d6213: ret 8
      case 0x6d6216:
        R.sub(((R.ebx >>> 0) & 0xffff), 0x1f86, 16); // 6d6216: cmp bx, 0x1f86
        if (R.cLE) { pc = 0x6d623d; continue; } // 6d621b: jle 0x6d623d
        pc = 0x6d621d; continue;
      case 0x6d621d:
        R.sub(((R.ebx >>> 0) & 0xffff), 0x1fbe, 16); // 6d621d: cmp bx, 0x1fbe
        if (!R.cL) { pc = 0x6d623d; continue; } // 6d6222: jge 0x6d623d
        pc = 0x6d6224; continue;
      case 0x6d6224:
        R.sub(((R.ebp >>> 0) & 0xffff), 0x1f40, 16); // 6d6224: cmp bp, 0x1f40
        if (!R.zf) { pc = 0x6d623d; continue; } // 6d6229: jne 0x6d623d
        pc = 0x6d622b; continue;
      case 0x6d622b:
        R.m.w16(((R.edi) | 0) >>> 0, 0x219b); // 6d622b: mov word ptr [edi], 0x219b
        R.edi = (R.pop()) | 0; // 6d6230: pop edi
        R.esi = (R.pop()) | 0; // 6d6231: pop esi
        R.ebp = (R.pop()) | 0; // 6d6232: pop ebp
        R.eax = ((R.eax & 0xffff0000) | (((R.logic(((R.eax >>> 0) & 0xffff) ^ ((R.eax >>> 0) & 0xffff), 16)) & 0xffff) << 0)) | 0; // 6d6233: xor ax, ax
        R.ebx = (R.pop()) | 0; // 6d6236: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6d6237: add esp, 8
        return R.ret(2); // 6d623a: ret 8
      case 0x6d623d:
        R.sub(((R.ebp >>> 0) & 0xffff), 0x1f44, 16); // 6d623d: cmp bp, 0x1f44
        if (!R.zf) { pc = 0x6d627b; continue; } // 6d6242: jne 0x6d627b
        pc = 0x6d6244; continue;
      case 0x6d6244:
        R.sub(((R.ebx >>> 0) & 0xffff), 0x1f43, 16); // 6d6244: cmp bx, 0x1f43
        if (!R.zf) { pc = 0x6d6cde; continue; } // 6d6249: jne 0x6d6cde
        pc = 0x6d624f; continue;
      case 0x6d624f:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d624f: mov al, byte ptr [edi + 5]
        R.m.w8(((R.esi + 0x5) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6d6252: mov byte ptr [esi + 5], al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x6) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d6255: mov cl, byte ptr [edi + 6]
        R.m.w8(((R.esi + 0x6) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6d6258: mov byte ptr [esi + 6], cl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d625b: mov dl, byte ptr [edi + 7]
        R.m.w8(((R.esi + 0x7) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6d625e: mov byte ptr [esi + 7], dl
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d6261: mov al, byte ptr [edi + 8]
        R.m.w8(((R.esi + 0x8) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6d6264: mov byte ptr [esi + 8], al
        R.ecx = (R.m.u32(((R.edi + 0x9) | 0) >>> 0)) | 0; // 6d6267: mov ecx, dword ptr [edi + 9]
        R.m.w32(((R.esi + 0x9) | 0) >>> 0, (R.ecx >>> 0)); // 6d626a: mov dword ptr [esi + 9], ecx
        R.edi = (R.pop()) | 0; // 6d626d: pop edi
        R.esi = (R.pop()) | 0; // 6d626e: pop esi
        R.ebp = (R.pop()) | 0; // 6d626f: pop ebp
        R.eax = ((R.eax & 0xffff0000) | (((0x213f) & 0xffff) << 0)) | 0; // 6d6270: mov ax, 0x213f
        R.ebx = (R.pop()) | 0; // 6d6274: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6d6275: add esp, 8
        return R.ret(2); // 6d6278: ret 8
      case 0x6d627b:
        R.sub(((R.ebp >>> 0) & 0xffff), 0x1f69, 16); // 6d627b: cmp bp, 0x1f69
        if (!R.zf) { pc = 0x6d62ad; continue; } // 6d6280: jne 0x6d62ad
        pc = 0x6d6282; continue;
      case 0x6d6282:
        R.sub(((R.ebx >>> 0) & 0xffff), 0x1f9d, 16); // 6d6282: cmp bx, 0x1f9d
        if (!R.zf) { pc = 0x6d6cde; continue; } // 6d6287: jne 0x6d6cde
        pc = 0x6d628d; continue;
      case 0x6d628d:
        R.push(0x3); // 6d628d: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6d628f: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6d6294: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6d6297: test eax, eax
        if (!R.zf) { pc = 0x6d6f2c; continue; } // 6d6299: jne 0x6d6f2c
        pc = 0x6d629f; continue;
      case 0x6d629f:
        R.edi = (R.pop()) | 0; // 6d629f: pop edi
        R.esi = (R.pop()) | 0; // 6d62a0: pop esi
        R.ebp = (R.pop()) | 0; // 6d62a1: pop ebp
        R.eax = ((R.eax & 0xffff0000) | (((0x2198) & 0xffff) << 0)) | 0; // 6d62a2: mov ax, 0x2198
        R.ebx = (R.pop()) | 0; // 6d62a6: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6d62a7: add esp, 8
        return R.ret(2); // 6d62aa: ret 8
      case 0x6d62ad:
        R.sub(((R.ebp >>> 0) & 0xffff), 0x2021, 16); // 6d62ad: cmp bp, 0x2021
        if (R.cL) { pc = 0x6d62ea; continue; } // 6d62b2: jl 0x6d62ea
        pc = 0x6d62b4; continue;
      case 0x6d62b4:
        R.sub(((R.ebp >>> 0) & 0xffff), 0x20d0, 16); // 6d62b4: cmp bp, 0x20d0
        if (!R.cLE) { pc = 0x6d62ea; continue; } // 6d62b9: jg 0x6d62ea
        pc = 0x6d62bb; continue;
      case 0x6d62bb:
        R.sub(((R.ebx >>> 0) & 0xffff), 0x1f46, 16); // 6d62bb: cmp bx, 0x1f46
        if (R.zf) { pc = 0x6d62d7; continue; } // 6d62c0: je 0x6d62d7
        pc = 0x6d62c2; continue;
      case 0x6d62c2:
        R.sub(((R.ebx >>> 0) & 0xffff), 0x213e, 16); // 6d62c2: cmp bx, 0x213e
        if (R.zf) { pc = 0x6d62d7; continue; } // 6d62c7: je 0x6d62d7
        pc = 0x6d62c9; continue;
      case 0x6d62c9:
        R.sub(((R.ebx >>> 0) & 0xffff), 0x1f60, 16); // 6d62c9: cmp bx, 0x1f60
        if (R.zf) { pc = 0x6d62d7; continue; } // 6d62ce: je 0x6d62d7
        pc = 0x6d62d0; continue;
      case 0x6d62d0:
        R.sub(((R.ebx >>> 0) & 0xffff), 0x1f5f, 16); // 6d62d0: cmp bx, 0x1f5f
        if (!R.zf) { pc = 0x6d62ea; continue; } // 6d62d5: jne 0x6d62ea
        pc = 0x6d62d7; continue;
      case 0x6d62d7:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x6) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d62d7: mov al, byte ptr [edi + 6]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x6) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d62da: mov dl, byte ptr [esi + 6]
        R.sub(((R.edx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 6d62dd: cmp dl, al
        if (R.zf) { pc = 0x6d62ea; continue; } // 6d62df: je 0x6d62ea
        pc = 0x6d62e1; continue;
      case 0x6d62e1:
        R.sub(((R.ecx >>> 0) & 0xff), 0xff, 8); // 6d62e1: cmp cl, 0xff
        if (!R.zf) { pc = 0x6d6335; continue; } // 6d62e4: jne 0x6d6335
        pc = 0x6d62e6; continue;
      case 0x6d62e6:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 6d62e6: cmp al, 1
        if (R.zf) { pc = 0x6d633e; continue; } // 6d62e8: je 0x6d633e
        pc = 0x6d62ea; continue;
      case 0x6d62ea:
        R.sub(((R.ebp >>> 0) & 0xffff), 0x1f6f, 16); // 6d62ea: cmp bp, 0x1f6f
        if (!R.zf) { pc = 0x6d634c; continue; } // 6d62ef: jne 0x6d634c
        pc = 0x6d62f1; continue;
      case 0x6d62f1:
        R.sub(((R.ebx >>> 0) & 0xffff), 0x1f46, 16); // 6d62f1: cmp bx, 0x1f46
        if (!R.zf) { pc = 0x6d6cde; continue; } // 6d62f6: jne 0x6d6cde
        pc = 0x6d62fc; continue;
      case 0x6d62fc:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x6) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d62fc: mov al, byte ptr [esi + 6]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x6) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d62ff: mov dl, byte ptr [edi + 6]
        R.sub(((R.eax >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8); // 6d6302: cmp al, dl
        if (R.zf) { pc = 0x6d6f2c; continue; } // 6d6304: je 0x6d6f2c
        pc = 0x6d630a; continue;
      case 0x6d630a:
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6d630a: test cl, cl
        if (R.zf) { pc = 0x6d6f2c; continue; } // 6d630c: je 0x6d6f2c
        pc = 0x6d6312; continue;
      case 0x6d6312:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d6312: mov dl, byte ptr [esi + 5]
        R.m.w8(((R.esi + 0x8) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6d6315: mov byte ptr [esi + 8], al
        R.m.w8(((R.esi + 0x7) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6d6318: mov byte ptr [esi + 7], dl
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d631b: mov al, byte ptr [edi + 5]
        R.m.w8(((R.esi + 0x5) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6d631e: mov byte ptr [esi + 5], al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x6) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d6321: mov cl, byte ptr [edi + 6]
        R.m.w8(((R.esi + 0x6) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6d6324: mov byte ptr [esi + 6], cl
        R.edi = (R.pop()) | 0; // 6d6327: pop edi
        R.esi = (R.pop()) | 0; // 6d6328: pop esi
        R.ebp = (R.pop()) | 0; // 6d6329: pop ebp
        R.eax = ((R.eax & 0xffff0000) | (((0x2177) & 0xffff) << 0)) | 0; // 6d632a: mov ax, 0x2177
        R.ebx = (R.pop()) | 0; // 6d632e: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6d632f: add esp, 8
        return R.ret(2); // 6d6332: ret 8
      case 0x6d6335:
        R.sub(((R.ecx >>> 0) & 0xff), 0x1, 8); // 6d6335: cmp cl, 1
        if (!R.zf) { pc = 0x6d62ea; continue; } // 6d6338: jne 0x6d62ea
        pc = 0x6d633a; continue;
      case 0x6d633a:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6d633a: test al, al
        if (!R.zf) { pc = 0x6d62ea; continue; } // 6d633c: jne 0x6d62ea
        pc = 0x6d633e; continue;
      case 0x6d633e:
        R.edi = (R.pop()) | 0; // 6d633e: pop edi
        R.esi = (R.pop()) | 0; // 6d633f: pop esi
        R.ebp = (R.pop()) | 0; // 6d6340: pop ebp
        R.eax = ((R.eax & 0xffff0000) | (((0xde88) & 0xffff) << 0)) | 0; // 6d6341: mov ax, 0xde88
        R.ebx = (R.pop()) | 0; // 6d6345: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6d6346: add esp, 8
        return R.ret(2); // 6d6349: ret 8
      case 0x6d634c:
        R.sub(((R.ebp >>> 0) & 0xffff), 0x2111, 16); // 6d634c: cmp bp, 0x2111
        if (!R.zf) { pc = 0x6d63a3; continue; } // 6d6351: jne 0x6d63a3
        pc = 0x6d6353; continue;
      case 0x6d6353:
        R.sub(((R.ebx >>> 0) & 0xffff), 0x1f46, 16); // 6d6353: cmp bx, 0x1f46
        if (!R.zf) { pc = 0x6d6cde; continue; } // 6d6358: jne 0x6d6cde
        pc = 0x6d635e; continue;
      case 0x6d635e:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d635e: mov al, byte ptr [edi + 5]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d6361: mov cl, byte ptr [esi + 5]
        R.sub(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 6d6364: cmp al, cl
        if (!R.zf) { pc = 0x6d6f2c; continue; } // 6d6366: jne 0x6d6f2c
        pc = 0x6d636c; continue;
      case 0x6d636c:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x6) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d636c: mov dl, byte ptr [edi + 6]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x6) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d636f: mov cl, byte ptr [esi + 6]
        R.sub(((R.edx >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 6d6372: cmp dl, cl
        if (!R.zf) { pc = 0x6d6f2c; continue; } // 6d6374: jne 0x6d6f2c
        pc = 0x6d637a; continue;
      case 0x6d637a:
        R.m.w8(((R.esi + 0x5) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6d637a: mov byte ptr [esi + 5], al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x6) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d637d: mov al, byte ptr [edi + 6]
        R.m.w8(((R.esi + 0x6) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6d6380: mov byte ptr [esi + 6], al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d6383: mov cl, byte ptr [edi + 7]
        R.m.w8(((R.esi + 0x7) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6d6386: mov byte ptr [esi + 7], cl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d6389: mov dl, byte ptr [edi + 8]
        R.m.w8(((R.esi + 0x8) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6d638c: mov byte ptr [esi + 8], dl
        R.eax = (R.m.u32(((R.edi + 0x9) | 0) >>> 0)) | 0; // 6d638f: mov eax, dword ptr [edi + 9]
        R.m.w32(((R.esi + 0x9) | 0) >>> 0, (R.eax >>> 0)); // 6d6392: mov dword ptr [esi + 9], eax
        R.edi = (R.pop()) | 0; // 6d6395: pop edi
        R.esi = (R.pop()) | 0; // 6d6396: pop esi
        R.ebp = (R.pop()) | 0; // 6d6397: pop ebp
        R.eax = ((R.eax & 0xffff0000) | (((0x2140) & 0xffff) << 0)) | 0; // 6d6398: mov ax, 0x2140
        R.ebx = (R.pop()) | 0; // 6d639c: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6d639d: add esp, 8
        return R.ret(2); // 6d63a0: ret 8
      case 0x6d63a3:
        R.sub(((R.ebp >>> 0) & 0xffff), 0x210f, 16); // 6d63a3: cmp bp, 0x210f
        if (!R.zf) { pc = 0x6d63fa; continue; } // 6d63a8: jne 0x6d63fa
        pc = 0x6d63aa; continue;
      case 0x6d63aa:
        R.sub(((R.ebx >>> 0) & 0xffff), 0x1f46, 16); // 6d63aa: cmp bx, 0x1f46
        if (!R.zf) { pc = 0x6d6cde; continue; } // 6d63af: jne 0x6d6cde
        pc = 0x6d63b5; continue;
      case 0x6d63b5:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d63b5: mov al, byte ptr [edi + 5]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d63b8: mov cl, byte ptr [esi + 5]
        R.sub(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 6d63bb: cmp al, cl
        if (!R.zf) { pc = 0x6d6f2c; continue; } // 6d63bd: jne 0x6d6f2c
        pc = 0x6d63c3; continue;
      case 0x6d63c3:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x6) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d63c3: mov cl, byte ptr [edi + 6]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x6) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d63c6: mov dl, byte ptr [esi + 6]
        R.sub(((R.ecx >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8); // 6d63c9: cmp cl, dl
        if (!R.zf) { pc = 0x6d6f2c; continue; } // 6d63cb: jne 0x6d6f2c
        pc = 0x6d63d1; continue;
      case 0x6d63d1:
        R.m.w8(((R.esi + 0x5) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6d63d1: mov byte ptr [esi + 5], al
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x6) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d63d4: mov dl, byte ptr [edi + 6]
        R.m.w8(((R.esi + 0x6) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6d63d7: mov byte ptr [esi + 6], dl
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d63da: mov al, byte ptr [edi + 7]
        R.m.w8(((R.esi + 0x7) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6d63dd: mov byte ptr [esi + 7], al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d63e0: mov cl, byte ptr [edi + 8]
        R.m.w8(((R.esi + 0x8) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6d63e3: mov byte ptr [esi + 8], cl
        R.edx = (R.m.u32(((R.edi + 0x9) | 0) >>> 0)) | 0; // 6d63e6: mov edx, dword ptr [edi + 9]
        R.m.w32(((R.esi + 0x9) | 0) >>> 0, (R.edx >>> 0)); // 6d63e9: mov dword ptr [esi + 9], edx
        R.edi = (R.pop()) | 0; // 6d63ec: pop edi
        R.esi = (R.pop()) | 0; // 6d63ed: pop esi
        R.ebp = (R.pop()) | 0; // 6d63ee: pop ebp
        R.eax = ((R.eax & 0xffff0000) | (((0x2141) & 0xffff) << 0)) | 0; // 6d63ef: mov ax, 0x2141
        R.ebx = (R.pop()) | 0; // 6d63f3: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6d63f4: add esp, 8
        return R.ret(2); // 6d63f7: ret 8
      case 0x6d63fa:
        R.sub(((R.ebp >>> 0) & 0xffff), 0x1fe6, 16); // 6d63fa: cmp bp, 0x1fe6
        if (R.zf) { pc = 0x6d6408; continue; } // 6d63ff: je 0x6d6408
        pc = 0x6d6401; continue;
      case 0x6d6401:
        R.sub(((R.ebp >>> 0) & 0xffff), 0x1fe7, 16); // 6d6401: cmp bp, 0x1fe7
        if (!R.zf) { pc = 0x6d6458; continue; } // 6d6406: jne 0x6d6458
        pc = 0x6d6408; continue;
      case 0x6d6408:
        R.sub(((R.ebx >>> 0) & 0xffff), 0x1f46, 16); // 6d6408: cmp bx, 0x1f46
        if (!R.zf) { pc = 0x6d6cde; continue; } // 6d640d: jne 0x6d6cde
        pc = 0x6d6413; continue;
      case 0x6d6413:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d6413: mov al, byte ptr [edi + 5]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d6416: mov cl, byte ptr [esi + 5]
        R.sub(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 6d6419: cmp al, cl
        if (!R.zf) { pc = 0x6d6f2c; continue; } // 6d641b: jne 0x6d6f2c
        pc = 0x6d6421; continue;
      case 0x6d6421:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x6) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d6421: mov cl, byte ptr [edi + 6]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x6) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d6424: mov dl, byte ptr [esi + 6]
        R.sub(((R.ecx >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8); // 6d6427: cmp cl, dl
        if (!R.zf) { pc = 0x6d6f2c; continue; } // 6d6429: jne 0x6d6f2c
        pc = 0x6d642f; continue;
      case 0x6d642f:
        R.m.w8(((R.esi + 0x5) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6d642f: mov byte ptr [esi + 5], al
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x6) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d6432: mov dl, byte ptr [edi + 6]
        R.m.w8(((R.esi + 0x6) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6d6435: mov byte ptr [esi + 6], dl
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d6438: mov al, byte ptr [edi + 7]
        R.m.w8(((R.esi + 0x7) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6d643b: mov byte ptr [esi + 7], al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d643e: mov cl, byte ptr [edi + 8]
        R.m.w8(((R.esi + 0x8) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6d6441: mov byte ptr [esi + 8], cl
        R.edx = (R.m.u32(((R.edi + 0x9) | 0) >>> 0)) | 0; // 6d6444: mov edx, dword ptr [edi + 9]
        R.m.w32(((R.esi + 0x9) | 0) >>> 0, (R.edx >>> 0)); // 6d6447: mov dword ptr [esi + 9], edx
        R.edi = (R.pop()) | 0; // 6d644a: pop edi
        R.esi = (R.pop()) | 0; // 6d644b: pop esi
        R.ebp = (R.pop()) | 0; // 6d644c: pop ebp
        R.eax = ((R.eax & 0xffff0000) | (((0x2142) & 0xffff) << 0)) | 0; // 6d644d: mov ax, 0x2142
        R.ebx = (R.pop()) | 0; // 6d6451: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6d6452: add esp, 8
        return R.ret(2); // 6d6455: ret 8
      case 0x6d6458:
        R.sub(((R.ebp >>> 0) & 0xffff), 0x213e, 16); // 6d6458: cmp bp, 0x213e
        if (R.zf) { pc = 0x6d6466; continue; } // 6d645d: je 0x6d6466
        pc = 0x6d645f; continue;
      case 0x6d645f:
        R.sub(((R.ebp >>> 0) & 0xffff), 0x1f71, 16); // 6d645f: cmp bp, 0x1f71
        if (!R.zf) { pc = 0x6d64a9; continue; } // 6d6464: jne 0x6d64a9
        pc = 0x6d6466; continue;
      case 0x6d6466:
        R.sub(((R.ebx >>> 0) & 0xffff), 0x1f46, 16); // 6d6466: cmp bx, 0x1f46
        if (!R.zf) { pc = 0x6d64a9; continue; } // 6d646b: jne 0x6d64a9
        pc = 0x6d646d; continue;
      case 0x6d646d:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d646d: mov al, byte ptr [edi + 5]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d6470: mov cl, byte ptr [esi + 5]
        R.sub(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 6d6473: cmp al, cl
        if (!R.zf) { pc = 0x6d64a9; continue; } // 6d6475: jne 0x6d64a9
        pc = 0x6d6477; continue;
      case 0x6d6477:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x6) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d6477: mov cl, byte ptr [edi + 6]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x6) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d647a: mov dl, byte ptr [esi + 6]
        R.sub(((R.ecx >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8); // 6d647d: cmp cl, dl
        if (!R.zf) { pc = 0x6d64a9; continue; } // 6d647f: jne 0x6d64a9
        pc = 0x6d6481; continue;
      case 0x6d6481:
        R.m.w8(((R.esi + 0x5) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6d6481: mov byte ptr [esi + 5], al
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x6) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d6484: mov dl, byte ptr [edi + 6]
        R.m.w8(((R.esi + 0x6) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6d6487: mov byte ptr [esi + 6], dl
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d648a: mov al, byte ptr [edi + 7]
        R.m.w8(((R.esi + 0x7) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6d648d: mov byte ptr [esi + 7], al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d6490: mov cl, byte ptr [edi + 8]
        R.m.w8(((R.esi + 0x8) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6d6493: mov byte ptr [esi + 8], cl
        R.edx = (R.m.u32(((R.edi + 0x9) | 0) >>> 0)) | 0; // 6d6496: mov edx, dword ptr [edi + 9]
        R.m.w32(((R.esi + 0x9) | 0) >>> 0, (R.edx >>> 0)); // 6d6499: mov dword ptr [esi + 9], edx
        R.edi = (R.pop()) | 0; // 6d649c: pop edi
        R.esi = (R.pop()) | 0; // 6d649d: pop esi
        R.eax = ((R.eax & 0xffff0000) | (((((R.ebx >>> 0) & 0xffff)) & 0xffff) << 0)) | 0; // 6d649e: mov ax, bx
        R.ebp = (R.pop()) | 0; // 6d64a1: pop ebp
        R.ebx = (R.pop()) | 0; // 6d64a2: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6d64a3: add esp, 8
        return R.ret(2); // 6d64a6: ret 8
      case 0x6d64a9:
        R.sub(((R.ebp >>> 0) & 0xffff), 0x213e, 16); // 6d64a9: cmp bp, 0x213e
        if (!R.zf) { pc = 0x6d64e6; continue; } // 6d64ae: jne 0x6d64e6
        pc = 0x6d64b0; continue;
      case 0x6d64b0:
        R.sub(((R.ebx >>> 0) & 0xffff), 0x1f41, 16); // 6d64b0: cmp bx, 0x1f41
        if (!R.zf) { pc = 0x6d69a6; continue; } // 6d64b5: jne 0x6d69a6
        pc = 0x6d64bb; continue;
      case 0x6d64bb:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d64bb: mov al, byte ptr [edi + 5]
        R.m.w8(((R.esi + 0x5) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6d64be: mov byte ptr [esi + 5], al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x6) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d64c1: mov cl, byte ptr [edi + 6]
        R.m.w8(((R.esi + 0x6) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6d64c4: mov byte ptr [esi + 6], cl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d64c7: mov dl, byte ptr [edi + 7]
        R.m.w8(((R.esi + 0x7) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6d64ca: mov byte ptr [esi + 7], dl
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d64cd: mov al, byte ptr [edi + 8]
        R.m.w8(((R.esi + 0x8) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6d64d0: mov byte ptr [esi + 8], al
        R.ecx = (R.m.u32(((R.edi + 0x9) | 0) >>> 0)) | 0; // 6d64d3: mov ecx, dword ptr [edi + 9]
        R.m.w32(((R.esi + 0x9) | 0) >>> 0, (R.ecx >>> 0)); // 6d64d6: mov dword ptr [esi + 9], ecx
        R.edi = (R.pop()) | 0; // 6d64d9: pop edi
        R.eax = ((R.eax & 0xffff0000) | (((((R.ebp >>> 0) & 0xffff)) & 0xffff) << 0)) | 0; // 6d64da: mov ax, bp
        R.esi = (R.pop()) | 0; // 6d64dd: pop esi
        R.ebp = (R.pop()) | 0; // 6d64de: pop ebp
        R.ebx = (R.pop()) | 0; // 6d64df: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6d64e0: add esp, 8
        return R.ret(2); // 6d64e3: ret 8
      case 0x6d64e6:
        R.sub(((R.ebp >>> 0) & 0xffff), 0x1f41, 16); // 6d64e6: cmp bp, 0x1f41
        if (!R.zf) { pc = 0x6d6523; continue; } // 6d64eb: jne 0x6d6523
        pc = 0x6d64ed; continue;
      case 0x6d64ed:
        R.sub(((R.ebx >>> 0) & 0xffff), 0x1f46, 16); // 6d64ed: cmp bx, 0x1f46
        if (!R.zf) { pc = 0x6d6cde; continue; } // 6d64f2: jne 0x6d6cde
        pc = 0x6d64f8; continue;
      case 0x6d64f8:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d64f8: mov dl, byte ptr [edi + 5]
        R.m.w8(((R.esi + 0x5) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6d64fb: mov byte ptr [esi + 5], dl
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x6) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d64fe: mov al, byte ptr [edi + 6]
        R.m.w8(((R.esi + 0x6) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6d6501: mov byte ptr [esi + 6], al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d6504: mov cl, byte ptr [edi + 7]
        R.m.w8(((R.esi + 0x7) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6d6507: mov byte ptr [esi + 7], cl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d650a: mov dl, byte ptr [edi + 8]
        R.m.w8(((R.esi + 0x8) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6d650d: mov byte ptr [esi + 8], dl
        R.eax = (R.m.u32(((R.edi + 0x9) | 0) >>> 0)) | 0; // 6d6510: mov eax, dword ptr [edi + 9]
        R.m.w32(((R.esi + 0x9) | 0) >>> 0, (R.eax >>> 0)); // 6d6513: mov dword ptr [esi + 9], eax
        R.edi = (R.pop()) | 0; // 6d6516: pop edi
        R.esi = (R.pop()) | 0; // 6d6517: pop esi
        R.eax = ((R.eax & 0xffff0000) | (((((R.ebx >>> 0) & 0xffff)) & 0xffff) << 0)) | 0; // 6d6518: mov ax, bx
        R.ebp = (R.pop()) | 0; // 6d651b: pop ebp
        R.ebx = (R.pop()) | 0; // 6d651c: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6d651d: add esp, 8
        return R.ret(2); // 6d6520: ret 8
      case 0x6d6523:
        R.sub(((R.ebp >>> 0) & 0xffff), 0x2113, 16); // 6d6523: cmp bp, 0x2113
        if (!R.zf) { pc = 0x6d6596; continue; } // 6d6528: jne 0x6d6596
        pc = 0x6d652a; continue;
      case 0x6d652a:
        R.sub(((R.ebx >>> 0) & 0xffff), 0x1f86, 16); // 6d652a: cmp bx, 0x1f86
        if (R.cL) { pc = 0x6d6c95; continue; } // 6d652f: jl 0x6d6c95
        pc = 0x6d6535; continue;
      case 0x6d6535:
        R.sub(((R.ebx >>> 0) & 0xffff), 0x1fbe, 16); // 6d6535: cmp bx, 0x1fbe
        if (!R.cLE) { pc = 0x6d6c95; continue; } // 6d653a: jg 0x6d6c95
        pc = 0x6d6540; continue;
      case 0x6d6540:
        R.push(0x3); // 6d6540: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6d6542: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6d6547: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6d654a: test eax, eax
        if (!R.zf) { pc = 0x6d6c95; continue; } // 6d654c: jne 0x6d6c95
        pc = 0x6d6552; continue;
      case 0x6d6552:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d6552: mov al, byte ptr [edi + 5]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d6555: mov cl, byte ptr [esi + 5]
        R.sub(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 6d6558: cmp al, cl
        if (!R.zf) { pc = 0x6d6c95; continue; } // 6d655a: jne 0x6d6c95
        pc = 0x6d6560; continue;
      case 0x6d6560:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x6) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d6560: mov cl, byte ptr [edi + 6]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x6) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d6563: mov dl, byte ptr [esi + 6]
        R.sub(((R.ecx >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8); // 6d6566: cmp cl, dl
        if (!R.zf) { pc = 0x6d6c95; continue; } // 6d6568: jne 0x6d6c95
        pc = 0x6d656e; continue;
      case 0x6d656e:
        R.m.w8(((R.esi + 0x5) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6d656e: mov byte ptr [esi + 5], al
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x6) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d6571: mov dl, byte ptr [edi + 6]
        R.m.w8(((R.esi + 0x6) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6d6574: mov byte ptr [esi + 6], dl
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d6577: mov al, byte ptr [edi + 7]
        R.m.w8(((R.esi + 0x7) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6d657a: mov byte ptr [esi + 7], al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d657d: mov cl, byte ptr [edi + 8]
        R.m.w8(((R.esi + 0x8) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6d6580: mov byte ptr [esi + 8], cl
        R.edx = (R.m.u32(((R.edi + 0x9) | 0) >>> 0)) | 0; // 6d6583: mov edx, dword ptr [edi + 9]
        R.m.w32(((R.esi + 0x9) | 0) >>> 0, (R.edx >>> 0)); // 6d6586: mov dword ptr [esi + 9], edx
        R.edi = (R.pop()) | 0; // 6d6589: pop edi
        R.esi = (R.pop()) | 0; // 6d658a: pop esi
        R.eax = ((R.eax & 0xffff0000) | (((((R.ebx >>> 0) & 0xffff)) & 0xffff) << 0)) | 0; // 6d658b: mov ax, bx
        R.ebp = (R.pop()) | 0; // 6d658e: pop ebp
        R.ebx = (R.pop()) | 0; // 6d658f: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6d6590: add esp, 8
        return R.ret(2); // 6d6593: ret 8
      case 0x6d6596:
        R.sub(((R.ebp >>> 0) & 0xffff), 0x1f47, 16); // 6d6596: cmp bp, 0x1f47
        if (!R.zf) { pc = 0x6d663b; continue; } // 6d659b: jne 0x6d663b
        pc = 0x6d65a1; continue;
      case 0x6d65a1:
        R.sub(((R.ebx >>> 0) & 0xffff), 0x1f44, 16); // 6d65a1: cmp bx, 0x1f44
        if (!R.zf) { pc = 0x6d65ec; continue; } // 6d65a6: jne 0x6d65ec
        pc = 0x6d65a8; continue;
      case 0x6d65a8:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d65a8: mov al, byte ptr [edi + 5]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d65ab: mov cl, byte ptr [esi + 5]
        R.sub(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 6d65ae: cmp al, cl
        if (!R.zf) { pc = 0x6d6f2c; continue; } // 6d65b0: jne 0x6d6f2c
        pc = 0x6d65b6; continue;
      case 0x6d65b6:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x6) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d65b6: mov cl, byte ptr [edi + 6]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x6) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d65b9: mov dl, byte ptr [esi + 6]
        R.sub(((R.ecx >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8); // 6d65bc: cmp cl, dl
        if (!R.zf) { pc = 0x6d6f2c; continue; } // 6d65be: jne 0x6d6f2c
        pc = 0x6d65c4; continue;
      case 0x6d65c4:
        R.m.w8(((R.esi + 0x5) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6d65c4: mov byte ptr [esi + 5], al
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x6) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d65c7: mov dl, byte ptr [edi + 6]
        R.m.w8(((R.esi + 0x6) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6d65ca: mov byte ptr [esi + 6], dl
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d65cd: mov al, byte ptr [edi + 7]
        R.m.w8(((R.esi + 0x7) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6d65d0: mov byte ptr [esi + 7], al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d65d3: mov cl, byte ptr [edi + 8]
        R.m.w8(((R.esi + 0x8) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6d65d6: mov byte ptr [esi + 8], cl
        R.edx = (R.m.u32(((R.edi + 0x9) | 0) >>> 0)) | 0; // 6d65d9: mov edx, dword ptr [edi + 9]
        R.m.w32(((R.esi + 0x9) | 0) >>> 0, (R.edx >>> 0)); // 6d65dc: mov dword ptr [esi + 9], edx
        R.edi = (R.pop()) | 0; // 6d65df: pop edi
        R.esi = (R.pop()) | 0; // 6d65e0: pop esi
        R.eax = ((R.eax & 0xffff0000) | (((((R.ebx >>> 0) & 0xffff)) & 0xffff) << 0)) | 0; // 6d65e1: mov ax, bx
        R.ebp = (R.pop()) | 0; // 6d65e4: pop ebp
        R.ebx = (R.pop()) | 0; // 6d65e5: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6d65e6: add esp, 8
        return R.ret(2); // 6d65e9: ret 8
      case 0x6d65ec:
        R.sub(((R.ebx >>> 0) & 0xffff), 0x1f43, 16); // 6d65ec: cmp bx, 0x1f43
        if (!R.zf) { pc = 0x6d6731; continue; } // 6d65f1: jne 0x6d6731
        pc = 0x6d65f7; continue;
      case 0x6d65f7:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d65f7: mov al, byte ptr [edi + 5]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d65fa: mov cl, byte ptr [esi + 5]
        R.sub(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 6d65fd: cmp al, cl
        if (!R.zf) { pc = 0x6d6f2c; continue; } // 6d65ff: jne 0x6d6f2c
        pc = 0x6d6605; continue;
      case 0x6d6605:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x6) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d6605: mov cl, byte ptr [edi + 6]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x6) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d6608: mov dl, byte ptr [esi + 6]
        R.sub(((R.ecx >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8); // 6d660b: cmp cl, dl
        if (!R.zf) { pc = 0x6d6f2c; continue; } // 6d660d: jne 0x6d6f2c
        pc = 0x6d6613; continue;
      case 0x6d6613:
        R.m.w8(((R.esi + 0x5) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6d6613: mov byte ptr [esi + 5], al
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x6) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d6616: mov dl, byte ptr [edi + 6]
        R.m.w8(((R.esi + 0x6) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6d6619: mov byte ptr [esi + 6], dl
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d661c: mov al, byte ptr [edi + 7]
        R.m.w8(((R.esi + 0x7) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6d661f: mov byte ptr [esi + 7], al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d6622: mov cl, byte ptr [edi + 8]
        R.m.w8(((R.esi + 0x8) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6d6625: mov byte ptr [esi + 8], cl
        R.edx = (R.m.u32(((R.edi + 0x9) | 0) >>> 0)) | 0; // 6d6628: mov edx, dword ptr [edi + 9]
        R.m.w32(((R.esi + 0x9) | 0) >>> 0, (R.edx >>> 0)); // 6d662b: mov dword ptr [esi + 9], edx
        R.edi = (R.pop()) | 0; // 6d662e: pop edi
        R.esi = (R.pop()) | 0; // 6d662f: pop esi
        R.eax = ((R.eax & 0xffff0000) | (((((R.ebx >>> 0) & 0xffff)) & 0xffff) << 0)) | 0; // 6d6630: mov ax, bx
        R.ebp = (R.pop()) | 0; // 6d6633: pop ebp
        R.ebx = (R.pop()) | 0; // 6d6634: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6d6635: add esp, 8
        return R.ret(2); // 6d6638: ret 8
      case 0x6d663b:
        R.sub(((R.ebp >>> 0) & 0xffff), 0x1f4d, 16); // 6d663b: cmp bp, 0x1f4d
        if (!R.zf) { pc = 0x6d66de; continue; } // 6d6640: jne 0x6d66de
        pc = 0x6d6646; continue;
      case 0x6d6646:
        R.sub(((R.ebx >>> 0) & 0xffff), 0x1f4a, 16); // 6d6646: cmp bx, 0x1f4a
        if (!R.zf) { pc = 0x6d6cde; continue; } // 6d664b: jne 0x6d6cde
        pc = 0x6d6651; continue;
      case 0x6d6651:
        R.push(0x2); // 6d6651: push 2
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6d6653: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6d6658: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6d665b: test eax, eax
        if (R.zf) { pc = 0x6d6f2c; continue; } // 6d665d: je 0x6d6f2c
        pc = 0x6d6663; continue;
      case 0x6d6663:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d6663: mov al, byte ptr [edi + 5]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d6666: mov cl, byte ptr [esi + 5]
        R.sub(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 6d6669: cmp al, cl
        if (!R.zf) { pc = 0x6d6f2c; continue; } // 6d666b: jne 0x6d6f2c
        pc = 0x6d6671; continue;
      case 0x6d6671:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x6) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d6671: mov dl, byte ptr [edi + 6]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi + 0x6) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d6674: mov bl, byte ptr [esi + 6]
        R.sub(((R.edx >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 6d6677: cmp dl, bl
        if (!R.zf) { pc = 0x6d668f; continue; } // 6d6679: jne 0x6d668f
        pc = 0x6d667b; continue;
      case 0x6d667b:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d667b: mov dl, byte ptr [edi + 7]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi + 0x7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d667e: mov bl, byte ptr [esi + 7]
        R.sub(((R.edx >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 6d6681: cmp dl, bl
        if (!R.zf) { pc = 0x6d668f; continue; } // 6d6683: jne 0x6d668f
        pc = 0x6d6685; continue;
      case 0x6d6685:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d6685: mov dl, byte ptr [edi + 8]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi + 0x8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d6688: mov bl, byte ptr [esi + 8]
        R.sub(((R.edx >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 6d668b: cmp dl, bl
        if (R.zf) { pc = 0x6d66b5; continue; } // 6d668d: je 0x6d66b5
        pc = 0x6d668f; continue;
      case 0x6d668f:
        R.sub(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 6d668f: cmp al, cl
        if (!R.zf) { pc = 0x6d6f2c; continue; } // 6d6691: jne 0x6d6f2c
        pc = 0x6d6697; continue;
      case 0x6d6697:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x6) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d6697: mov cl, byte ptr [edi + 6]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x6) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d669a: mov dl, byte ptr [esi + 6]
        R.sub(((R.ecx >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8); // 6d669d: cmp cl, dl
        if (!R.zf) { pc = 0x6d6f2c; continue; } // 6d669f: jne 0x6d6f2c
        pc = 0x6d66a5; continue;
      case 0x6d66a5:
        R.sub(R.m.u8(((R.edi + 0x7) | 0) >>> 0), 0xff, 8); // 6d66a5: cmp byte ptr [edi + 7], 0xff
        if (R.zf) { pc = 0x6d66b5; continue; } // 6d66a9: je 0x6d66b5
        pc = 0x6d66ab; continue;
      case 0x6d66ab:
        R.sub(R.m.u8(((R.esi + 0x7) | 0) >>> 0), 0xff, 8); // 6d66ab: cmp byte ptr [esi + 7], 0xff
        if (!R.zf) { pc = 0x6d6f2c; continue; } // 6d66af: jne 0x6d6f2c
        pc = 0x6d66b5; continue;
      case 0x6d66b5:
        R.m.w8(((R.esi + 0x5) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6d66b5: mov byte ptr [esi + 5], al
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x6) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d66b8: mov dl, byte ptr [edi + 6]
        R.m.w8(((R.esi + 0x6) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6d66bb: mov byte ptr [esi + 6], dl
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d66be: mov al, byte ptr [edi + 7]
        R.m.w8(((R.esi + 0x7) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6d66c1: mov byte ptr [esi + 7], al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d66c4: mov cl, byte ptr [edi + 8]
        R.m.w8(((R.esi + 0x8) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6d66c7: mov byte ptr [esi + 8], cl
        R.edx = (R.m.u32(((R.edi + 0x9) | 0) >>> 0)) | 0; // 6d66ca: mov edx, dword ptr [edi + 9]
        R.m.w32(((R.esi + 0x9) | 0) >>> 0, (R.edx >>> 0)); // 6d66cd: mov dword ptr [esi + 9], edx
        R.edi = (R.pop()) | 0; // 6d66d0: pop edi
        R.esi = (R.pop()) | 0; // 6d66d1: pop esi
        R.ebp = (R.pop()) | 0; // 6d66d2: pop ebp
        R.eax = ((R.eax & 0xffff0000) | (((0x1f4a) & 0xffff) << 0)) | 0; // 6d66d3: mov ax, 0x1f4a
        R.ebx = (R.pop()) | 0; // 6d66d7: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6d66d8: add esp, 8
        return R.ret(2); // 6d66db: ret 8
      case 0x6d66de:
        R.sub(((R.ebp >>> 0) & 0xffff), 0x1f43, 16); // 6d66de: cmp bp, 0x1f43
        if (!R.zf) { pc = 0x6d6787; continue; } // 6d66e3: jne 0x6d6787
        pc = 0x6d66e9; continue;
      case 0x6d66e9:
        R.sub(((R.ebx >>> 0) & 0xffff), 0x1f9d, 16); // 6d66e9: cmp bx, 0x1f9d
        if (!R.zf) { pc = 0x6d6cde; continue; } // 6d66ee: jne 0x6d6cde
        pc = 0x6d66f4; continue;
      case 0x6d66f4:
        R.push(0x2); // 6d66f4: push 2
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6d66f6: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6d66fb: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6d66fe: test eax, eax
        if (R.zf) { pc = 0x6d6f2c; continue; } // 6d6700: je 0x6d6f2c
        pc = 0x6d6706; continue;
      case 0x6d6706:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d6706: mov al, byte ptr [edi + 5]
        R.m.w8(((R.esi + 0x5) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6d6709: mov byte ptr [esi + 5], al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x6) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d670c: mov cl, byte ptr [edi + 6]
        R.m.w8(((R.esi + 0x6) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6d670f: mov byte ptr [esi + 6], cl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d6712: mov dl, byte ptr [edi + 7]
        R.m.w8(((R.esi + 0x7) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6d6715: mov byte ptr [esi + 7], dl
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d6718: mov al, byte ptr [edi + 8]
        R.m.w8(((R.esi + 0x8) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6d671b: mov byte ptr [esi + 8], al
        R.ecx = (R.m.u32(((R.edi + 0x9) | 0) >>> 0)) | 0; // 6d671e: mov ecx, dword ptr [edi + 9]
        R.m.w32(((R.esi + 0x9) | 0) >>> 0, (R.ecx >>> 0)); // 6d6721: mov dword ptr [esi + 9], ecx
        R.edi = (R.pop()) | 0; // 6d6724: pop edi
        R.eax = ((R.eax & 0xffff0000) | (((((R.ebp >>> 0) & 0xffff)) & 0xffff) << 0)) | 0; // 6d6725: mov ax, bp
        R.esi = (R.pop()) | 0; // 6d6728: pop esi
        R.ebp = (R.pop()) | 0; // 6d6729: pop ebp
        R.ebx = (R.pop()) | 0; // 6d672a: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6d672b: add esp, 8
        return R.ret(2); // 6d672e: ret 8
      case 0x6d6731:
        R.sub(((R.ebx >>> 0) & 0xffff), 0x1f45, 16); // 6d6731: cmp bx, 0x1f45
        if (R.zf) { pc = 0x6d6743; continue; } // 6d6736: je 0x6d6743
        pc = 0x6d6738; continue;
      case 0x6d6738:
        R.sub(((R.ebx >>> 0) & 0xffff), 0x20de, 16); // 6d6738: cmp bx, 0x20de
        if (!R.zf) { pc = 0x6d6cde; continue; } // 6d673d: jne 0x6d6cde
        pc = 0x6d6743; continue;
      case 0x6d6743:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d6743: mov al, byte ptr [edi + 5]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d6746: mov cl, byte ptr [esi + 5]
        R.sub(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 6d6749: cmp al, cl
        if (!R.zf) { pc = 0x6d6cde; continue; } // 6d674b: jne 0x6d6cde
        pc = 0x6d6751; continue;
      case 0x6d6751:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x6) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d6751: mov dl, byte ptr [edi + 6]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x6) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d6754: mov cl, byte ptr [esi + 6]
        R.sub(((R.edx >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 6d6757: cmp dl, cl
        if (!R.zf) { pc = 0x6d6cde; continue; } // 6d6759: jne 0x6d6cde
        pc = 0x6d675f; continue;
      case 0x6d675f:
        R.m.w8(((R.esi + 0x5) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6d675f: mov byte ptr [esi + 5], al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x6) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d6762: mov al, byte ptr [edi + 6]
        R.m.w8(((R.esi + 0x6) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6d6765: mov byte ptr [esi + 6], al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d6768: mov cl, byte ptr [edi + 7]
        R.m.w8(((R.esi + 0x7) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6d676b: mov byte ptr [esi + 7], cl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d676e: mov dl, byte ptr [edi + 8]
        R.m.w8(((R.esi + 0x8) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6d6771: mov byte ptr [esi + 8], dl
        R.eax = (R.m.u32(((R.edi + 0x9) | 0) >>> 0)) | 0; // 6d6774: mov eax, dword ptr [edi + 9]
        R.m.w32(((R.esi + 0x9) | 0) >>> 0, (R.eax >>> 0)); // 6d6777: mov dword ptr [esi + 9], eax
        R.edi = (R.pop()) | 0; // 6d677a: pop edi
        R.esi = (R.pop()) | 0; // 6d677b: pop esi
        R.eax = ((R.eax & 0xffff0000) | (((((R.ebx >>> 0) & 0xffff)) & 0xffff) << 0)) | 0; // 6d677c: mov ax, bx
        R.ebp = (R.pop()) | 0; // 6d677f: pop ebp
        R.ebx = (R.pop()) | 0; // 6d6780: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6d6781: add esp, 8
        return R.ret(2); // 6d6784: ret 8
      case 0x6d6787:
        R.sub(((R.ebp >>> 0) & 0xffff), 0x1f62, 16); // 6d6787: cmp bp, 0x1f62
        if (R.zf) { pc = 0x6d679c; continue; } // 6d678c: je 0x6d679c
        pc = 0x6d678e; continue;
      case 0x6d678e:
        R.sub(((R.ebp >>> 0) & 0xffff), 0x1f63, 16); // 6d678e: cmp bp, 0x1f63
        if (R.zf) { pc = 0x6d679c; continue; } // 6d6793: je 0x6d679c
        pc = 0x6d6795; continue;
      case 0x6d6795:
        R.sub(((R.ebp >>> 0) & 0xffff), 0x2150, 16); // 6d6795: cmp bp, 0x2150
        if (!R.zf) { pc = 0x6d67bf; continue; } // 6d679a: jne 0x6d67bf
        pc = 0x6d679c; continue;
      case 0x6d679c:
        R.sub(((R.ebx >>> 0) & 0xffff), 0x1f46, 16); // 6d679c: cmp bx, 0x1f46
        if (!R.zf) { pc = 0x6d67bf; continue; } // 6d67a1: jne 0x6d67bf
        pc = 0x6d67a3; continue;
      case 0x6d67a3:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d67a3: mov al, byte ptr [edi + 5]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d67a6: mov cl, byte ptr [esi + 5]
        R.sub(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 6d67a9: cmp al, cl
        if (!R.zf) { pc = 0x6d67bf; continue; } // 6d67ab: jne 0x6d67bf
        pc = 0x6d67ad; continue;
      case 0x6d67ad:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x6) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d67ad: mov cl, byte ptr [edi + 6]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x6) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d67b0: mov dl, byte ptr [esi + 6]
        R.sub(((R.ecx >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8); // 6d67b3: cmp cl, dl
        if (!R.zf) { pc = 0x6d67bf; continue; } // 6d67b5: jne 0x6d67bf
        pc = 0x6d67b7; continue;
      case 0x6d67b7:
        R.m.w8(((R.esi + 0x5) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6d67b7: mov byte ptr [esi + 5], al
        pc = 0x6d6f3f; continue; // 6d67ba: jmp 0x6d6f3f
      case 0x6d67bf:
        R.sub(((R.ebp >>> 0) & 0xffff), 0x1f5d, 16); // 6d67bf: cmp bp, 0x1f5d
        if (!R.zf) { pc = 0x6d67fd; continue; } // 6d67c4: jne 0x6d67fd
        pc = 0x6d67c6; continue;
      case 0x6d67c6:
        R.sub(((R.ebx >>> 0) & 0xffff), 0x1f6f, 16); // 6d67c6: cmp bx, 0x1f6f
        if (!R.zf) { pc = 0x6d6cde; continue; } // 6d67cb: jne 0x6d6cde
        pc = 0x6d67d1; continue;
      case 0x6d67d1:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d67d1: mov al, byte ptr [edi + 5]
        R.m.w8(((R.esi + 0x5) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6d67d4: mov byte ptr [esi + 5], al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x6) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d67d7: mov cl, byte ptr [edi + 6]
        R.m.w8(((R.esi + 0x6) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6d67da: mov byte ptr [esi + 6], cl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d67dd: mov dl, byte ptr [edi + 7]
        R.m.w8(((R.esi + 0x7) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6d67e0: mov byte ptr [esi + 7], dl
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d67e3: mov al, byte ptr [edi + 8]
        R.m.w8(((R.esi + 0x8) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6d67e6: mov byte ptr [esi + 8], al
        R.ecx = (R.m.u32(((R.edi + 0x9) | 0) >>> 0)) | 0; // 6d67e9: mov ecx, dword ptr [edi + 9]
        R.m.w32(((R.esi + 0x9) | 0) >>> 0, (R.ecx >>> 0)); // 6d67ec: mov dword ptr [esi + 9], ecx
        R.edi = (R.pop()) | 0; // 6d67ef: pop edi
        R.esi = (R.pop()) | 0; // 6d67f0: pop esi
        R.ebp = (R.pop()) | 0; // 6d67f1: pop ebp
        R.eax = ((R.eax & 0xffff0000) | (((0x2143) & 0xffff) << 0)) | 0; // 6d67f2: mov ax, 0x2143
        R.ebx = (R.pop()) | 0; // 6d67f6: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6d67f7: add esp, 8
        return R.ret(2); // 6d67fa: ret 8
      case 0x6d67fd:
        R.sub(((R.ebp >>> 0) & 0xffff), 0x2021, 16); // 6d67fd: cmp bp, 0x2021
        if (R.cL) { pc = 0x6d682a; continue; } // 6d6802: jl 0x6d682a
        pc = 0x6d6804; continue;
      case 0x6d6804:
        R.sub(((R.ebp >>> 0) & 0xffff), 0x20d0, 16); // 6d6804: cmp bp, 0x20d0
        if (!R.cLE) { pc = 0x6d682a; continue; } // 6d6809: jg 0x6d682a
        pc = 0x6d680b; continue;
      case 0x6d680b:
        R.sub(((R.ebx >>> 0) & 0xffff), 0x1f46, 16); // 6d680b: cmp bx, 0x1f46
        if (!R.zf) { pc = 0x6d682a; continue; } // 6d6810: jne 0x6d682a
        pc = 0x6d6812; continue;
      case 0x6d6812:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d6812: mov dl, byte ptr [edi + 7]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d6815: mov al, byte ptr [esi + 5]
        R.sub(((R.edx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 6d6818: cmp dl, al
        if (!R.zf) { pc = 0x6d682a; continue; } // 6d681a: jne 0x6d682a
        pc = 0x6d681c; continue;
      case 0x6d681c:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d681c: mov al, byte ptr [edi + 8]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x6) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d681f: mov cl, byte ptr [esi + 6]
        R.sub(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 6d6822: cmp al, cl
        if (R.zf) { pc = 0x6d6f39; continue; } // 6d6824: je 0x6d6f39
        pc = 0x6d682a; continue;
      case 0x6d682a:
        R.sub(((R.ebp >>> 0) & 0xffff), 0x1f60, 16); // 6d682a: cmp bp, 0x1f60
        if (!R.zf) { pc = 0x6d6867; continue; } // 6d682f: jne 0x6d6867
        pc = 0x6d6831; continue;
      case 0x6d6831:
        R.sub(((R.ebx >>> 0) & 0xffff), 0x1f6f, 16); // 6d6831: cmp bx, 0x1f6f
        if (!R.zf) { pc = 0x6d6cde; continue; } // 6d6836: jne 0x6d6cde
        pc = 0x6d683c; continue;
      case 0x6d683c:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d683c: mov al, byte ptr [edi + 5]
        R.m.w8(((R.esi + 0x5) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6d683f: mov byte ptr [esi + 5], al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x6) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d6842: mov cl, byte ptr [edi + 6]
        R.m.w8(((R.esi + 0x6) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6d6845: mov byte ptr [esi + 6], cl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d6848: mov dl, byte ptr [edi + 7]
        R.m.w8(((R.esi + 0x7) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6d684b: mov byte ptr [esi + 7], dl
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d684e: mov al, byte ptr [edi + 8]
        R.m.w8(((R.esi + 0x8) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6d6851: mov byte ptr [esi + 8], al
        R.ecx = (R.m.u32(((R.edi + 0x9) | 0) >>> 0)) | 0; // 6d6854: mov ecx, dword ptr [edi + 9]
        R.m.w32(((R.esi + 0x9) | 0) >>> 0, (R.ecx >>> 0)); // 6d6857: mov dword ptr [esi + 9], ecx
        R.edi = (R.pop()) | 0; // 6d685a: pop edi
        R.esi = (R.pop()) | 0; // 6d685b: pop esi
        R.eax = ((R.eax & 0xffff0000) | (((((R.ebx >>> 0) & 0xffff)) & 0xffff) << 0)) | 0; // 6d685c: mov ax, bx
        R.ebp = (R.pop()) | 0; // 6d685f: pop ebp
        R.ebx = (R.pop()) | 0; // 6d6860: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6d6861: add esp, 8
        return R.ret(2); // 6d6864: ret 8
      case 0x6d6867:
        R.sub(((R.ebp >>> 0) & 0xffff), 0x1f46, 16); // 6d6867: cmp bp, 0x1f46
        if (!R.zf) { pc = 0x6d68a4; continue; } // 6d686c: jne 0x6d68a4
        pc = 0x6d686e; continue;
      case 0x6d686e:
        R.sub(((R.ebx >>> 0) & 0xffff), 0x1f70, 16); // 6d686e: cmp bx, 0x1f70
        if (!R.zf) { pc = 0x6d6cde; continue; } // 6d6873: jne 0x6d6cde
        pc = 0x6d6879; continue;
      case 0x6d6879:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d6879: mov dl, byte ptr [edi + 5]
        R.m.w8(((R.esi + 0x5) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6d687c: mov byte ptr [esi + 5], dl
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x6) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d687f: mov al, byte ptr [edi + 6]
        R.m.w8(((R.esi + 0x6) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6d6882: mov byte ptr [esi + 6], al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d6885: mov cl, byte ptr [edi + 7]
        R.m.w8(((R.esi + 0x7) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6d6888: mov byte ptr [esi + 7], cl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d688b: mov dl, byte ptr [edi + 8]
        R.m.w8(((R.esi + 0x8) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6d688e: mov byte ptr [esi + 8], dl
        R.eax = (R.m.u32(((R.edi + 0x9) | 0) >>> 0)) | 0; // 6d6891: mov eax, dword ptr [edi + 9]
        R.m.w32(((R.esi + 0x9) | 0) >>> 0, (R.eax >>> 0)); // 6d6894: mov dword ptr [esi + 9], eax
        R.edi = (R.pop()) | 0; // 6d6897: pop edi
        R.esi = (R.pop()) | 0; // 6d6898: pop esi
        R.eax = ((R.eax & 0xffff0000) | (((((R.ebx >>> 0) & 0xffff)) & 0xffff) << 0)) | 0; // 6d6899: mov ax, bx
        R.ebp = (R.pop()) | 0; // 6d689c: pop ebp
        R.ebx = (R.pop()) | 0; // 6d689d: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6d689e: add esp, 8
        return R.ret(2); // 6d68a1: ret 8
      case 0x6d68a4:
        R.sub(((R.ebp >>> 0) & 0xffff), 0x1f84, 16); // 6d68a4: cmp bp, 0x1f84
        if (!R.zf) { pc = 0x6d68f4; continue; } // 6d68a9: jne 0x6d68f4
        pc = 0x6d68ab; continue;
      case 0x6d68ab:
        R.sub(((R.ebx >>> 0) & 0xffff), 0x1f75, 16); // 6d68ab: cmp bx, 0x1f75
        if (!R.zf) { pc = 0x6d6cde; continue; } // 6d68b0: jne 0x6d6cde
        pc = 0x6d68b6; continue;
      case 0x6d68b6:
        R.push(0x3); // 6d68b6: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6d68b8: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6d68bd: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6d68c0: test eax, eax
        if (R.zf) { pc = 0x6d6f2c; continue; } // 6d68c2: je 0x6d6f2c
        pc = 0x6d68c8; continue;
      case 0x6d68c8:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d68c8: mov cl, byte ptr [edi + 5]
        R.m.w8(((R.esi + 0x5) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6d68cb: mov byte ptr [esi + 5], cl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x6) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d68ce: mov dl, byte ptr [edi + 6]
        R.m.w8(((R.esi + 0x6) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6d68d1: mov byte ptr [esi + 6], dl
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d68d4: mov al, byte ptr [edi + 7]
        R.m.w8(((R.esi + 0x7) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6d68d7: mov byte ptr [esi + 7], al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d68da: mov cl, byte ptr [edi + 8]
        R.m.w8(((R.esi + 0x8) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6d68dd: mov byte ptr [esi + 8], cl
        R.edx = (R.m.u32(((R.edi + 0x9) | 0) >>> 0)) | 0; // 6d68e0: mov edx, dword ptr [edi + 9]
        R.m.w32(((R.esi + 0x9) | 0) >>> 0, (R.edx >>> 0)); // 6d68e3: mov dword ptr [esi + 9], edx
        R.edi = (R.pop()) | 0; // 6d68e6: pop edi
        R.esi = (R.pop()) | 0; // 6d68e7: pop esi
        R.ebp = (R.pop()) | 0; // 6d68e8: pop ebp
        R.eax = ((R.eax & 0xffff0000) | (((0x2144) & 0xffff) << 0)) | 0; // 6d68e9: mov ax, 0x2144
        R.ebx = (R.pop()) | 0; // 6d68ed: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6d68ee: add esp, 8
        return R.ret(2); // 6d68f1: ret 8
      case 0x6d68f4:
        R.sub(((R.ebp >>> 0) & 0xffff), 0x1f85, 16); // 6d68f4: cmp bp, 0x1f85
        if (!R.zf) { pc = 0x6d6944; continue; } // 6d68f9: jne 0x6d6944
        pc = 0x6d68fb; continue;
      case 0x6d68fb:
        R.sub(((R.ebx >>> 0) & 0xffff), 0x1f75, 16); // 6d68fb: cmp bx, 0x1f75
        if (!R.zf) { pc = 0x6d6cde; continue; } // 6d6900: jne 0x6d6cde
        pc = 0x6d6906; continue;
      case 0x6d6906:
        R.push(0x3); // 6d6906: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6d6908: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6d690d: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6d6910: test eax, eax
        if (R.zf) { pc = 0x6d6f2c; continue; } // 6d6912: je 0x6d6f2c
        pc = 0x6d6918; continue;
      case 0x6d6918:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d6918: mov al, byte ptr [edi + 5]
        R.m.w8(((R.esi + 0x5) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6d691b: mov byte ptr [esi + 5], al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x6) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d691e: mov cl, byte ptr [edi + 6]
        R.m.w8(((R.esi + 0x6) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6d6921: mov byte ptr [esi + 6], cl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d6924: mov dl, byte ptr [edi + 7]
        R.m.w8(((R.esi + 0x7) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6d6927: mov byte ptr [esi + 7], dl
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d692a: mov al, byte ptr [edi + 8]
        R.m.w8(((R.esi + 0x8) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6d692d: mov byte ptr [esi + 8], al
        R.ecx = (R.m.u32(((R.edi + 0x9) | 0) >>> 0)) | 0; // 6d6930: mov ecx, dword ptr [edi + 9]
        R.m.w32(((R.esi + 0x9) | 0) >>> 0, (R.ecx >>> 0)); // 6d6933: mov dword ptr [esi + 9], ecx
        R.edi = (R.pop()) | 0; // 6d6936: pop edi
        R.esi = (R.pop()) | 0; // 6d6937: pop esi
        R.ebp = (R.pop()) | 0; // 6d6938: pop ebp
        R.eax = ((R.eax & 0xffff0000) | (((0x2145) & 0xffff) << 0)) | 0; // 6d6939: mov ax, 0x2145
        R.ebx = (R.pop()) | 0; // 6d693d: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6d693e: add esp, 8
        return R.ret(2); // 6d6941: ret 8
      case 0x6d6944:
        R.sub(((R.ebp >>> 0) & 0xffff), 0x1f80, 16); // 6d6944: cmp bp, 0x1f80
        if (!R.zf) { pc = 0x6d699f; continue; } // 6d6949: jne 0x6d699f
        pc = 0x6d694b; continue;
      case 0x6d694b:
        R.sub(((R.ebx >>> 0) & 0xffff), 0x1f46, 16); // 6d694b: cmp bx, 0x1f46
        if (!R.zf) { pc = 0x6d6cde; continue; } // 6d6950: jne 0x6d6cde
        pc = 0x6d6956; continue;
      case 0x6d6956:
        R.push(0x2); // 6d6956: push 2
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6d6958: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6d695d: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6d6960: test eax, eax
        if (R.zf) { pc = 0x6d6ec9; continue; } // 6d6962: je 0x6d6ec9
        pc = 0x6d6968; continue;
      case 0x6d6968:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x6) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d6968: mov al, byte ptr [esi + 6]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x6) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d696b: mov cl, byte ptr [edi + 6]
        R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 6d696e: cmp cl, al
        if (R.zf) { pc = 0x6d6ec9; continue; } // 6d6970: je 0x6d6ec9
        pc = 0x6d6976; continue;
      case 0x6d6976:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d6976: mov dl, byte ptr [esi + 5]
        R.m.w8(((R.esi + 0x8) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6d6979: mov byte ptr [esi + 8], al
        R.m.w8(((R.esi + 0x7) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6d697c: mov byte ptr [esi + 7], dl
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d697f: mov al, byte ptr [edi + 5]
        R.m.w8(((R.esi + 0x5) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6d6982: mov byte ptr [esi + 5], al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x6) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d6985: mov cl, byte ptr [edi + 6]
        R.m.w8(((R.esi + 0x6) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6d6988: mov byte ptr [esi + 6], cl
        R.edx = (R.m.u32(((R.edi + 0x9) | 0) >>> 0)) | 0; // 6d698b: mov edx, dword ptr [edi + 9]
        R.m.w32(((R.esi + 0x9) | 0) >>> 0, (R.edx >>> 0)); // 6d698e: mov dword ptr [esi + 9], edx
        R.edi = (R.pop()) | 0; // 6d6991: pop edi
        R.esi = (R.pop()) | 0; // 6d6992: pop esi
        R.ebp = (R.pop()) | 0; // 6d6993: pop ebp
        R.eax = ((R.eax & 0xffff0000) | (((0x2146) & 0xffff) << 0)) | 0; // 6d6994: mov ax, 0x2146
        R.ebx = (R.pop()) | 0; // 6d6998: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6d6999: add esp, 8
        return R.ret(2); // 6d699c: ret 8
      case 0x6d699f:
        R.sub(((R.ebp >>> 0) & 0xffff), 0x1f5e, 16); // 6d699f: cmp bp, 0x1f5e
        if (!R.zf) { pc = 0x6d69f5; continue; } // 6d69a4: jne 0x6d69f5
        pc = 0x6d69a6; continue;
      case 0x6d69a6:
        R.sub(((R.ebx >>> 0) & 0xffff), 0x1f46, 16); // 6d69a6: cmp bx, 0x1f46
        if (!R.zf) { pc = 0x6d69f5; continue; } // 6d69ab: jne 0x6d69f5
        pc = 0x6d69ad; continue;
      case 0x6d69ad:
        R.push(0x5); // 6d69ad: push 5
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6d69af: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6d69b4: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6d69b7: test eax, eax
        if (R.zf) { pc = 0x6d69f5; continue; } // 6d69b9: je 0x6d69f5
        pc = 0x6d69bb; continue;
      case 0x6d69bb:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x6) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d69bb: mov cl, byte ptr [esi + 6]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x6) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d69be: mov al, byte ptr [edi + 6]
        R.sub(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 6d69c1: cmp al, cl
        if (!R.zf) { pc = 0x6d69f5; continue; } // 6d69c3: jne 0x6d69f5
        pc = 0x6d69c5; continue;
      case 0x6d69c5:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d69c5: mov al, byte ptr [esi + 5]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d69c8: mov dl, byte ptr [edi + 5]
        R.sub(((R.edx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 6d69cb: cmp dl, al
        if (R.zf) { pc = 0x6d69f5; continue; } // 6d69cd: je 0x6d69f5
        pc = 0x6d69cf; continue;
      case 0x6d69cf:
        R.m.w8(((R.esi + 0x7) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6d69cf: mov byte ptr [esi + 7], al
        R.m.w8(((R.esi + 0x8) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6d69d2: mov byte ptr [esi + 8], cl
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d69d5: mov al, byte ptr [edi + 5]
        R.m.w8(((R.esi + 0x5) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6d69d8: mov byte ptr [esi + 5], al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x6) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d69db: mov cl, byte ptr [edi + 6]
        R.m.w8(((R.esi + 0x6) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6d69de: mov byte ptr [esi + 6], cl
        R.edx = (R.m.u32(((R.edi + 0x9) | 0) >>> 0)) | 0; // 6d69e1: mov edx, dword ptr [edi + 9]
        R.m.w32(((R.esi + 0x9) | 0) >>> 0, (R.edx >>> 0)); // 6d69e4: mov dword ptr [esi + 9], edx
        R.edi = (R.pop()) | 0; // 6d69e7: pop edi
        R.esi = (R.pop()) | 0; // 6d69e8: pop esi
        R.ebp = (R.pop()) | 0; // 6d69e9: pop ebp
        R.eax = ((R.eax & 0xffff0000) | (((0x2147) & 0xffff) << 0)) | 0; // 6d69ea: mov ax, 0x2147
        R.ebx = (R.pop()) | 0; // 6d69ee: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6d69ef: add esp, 8
        return R.ret(2); // 6d69f2: ret 8
      case 0x6d69f5:
        R.sub(((R.ebp >>> 0) & 0xffff), 0x2148, 16); // 6d69f5: cmp bp, 0x2148
        if (!R.zf) { pc = 0x6d6a3a; continue; } // 6d69fa: jne 0x6d6a3a
        pc = 0x6d69fc; continue;
      case 0x6d69fc:
        R.sub(((R.ebx >>> 0) & 0xffff), 0x1f60, 16); // 6d69fc: cmp bx, 0x1f60
        if (R.zf) { pc = 0x6d6a0e; continue; } // 6d6a01: je 0x6d6a0e
        pc = 0x6d6a03; continue;
      case 0x6d6a03:
        R.sub(((R.ebx >>> 0) & 0xffff), 0x1f5f, 16); // 6d6a03: cmp bx, 0x1f5f
        if (!R.zf) { pc = 0x6d6cde; continue; } // 6d6a08: jne 0x6d6cde
        pc = 0x6d6a0e; continue;
      case 0x6d6a0e:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d6a0e: mov al, byte ptr [edi + 5]
        R.m.w8(((R.esi + 0x5) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6d6a11: mov byte ptr [esi + 5], al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x6) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d6a14: mov cl, byte ptr [edi + 6]
        R.m.w8(((R.esi + 0x6) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6d6a17: mov byte ptr [esi + 6], cl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d6a1a: mov dl, byte ptr [edi + 7]
        R.m.w8(((R.esi + 0x7) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6d6a1d: mov byte ptr [esi + 7], dl
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d6a20: mov al, byte ptr [edi + 8]
        R.m.w8(((R.esi + 0x8) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6d6a23: mov byte ptr [esi + 8], al
        R.ecx = (R.m.u32(((R.edi + 0x9) | 0) >>> 0)) | 0; // 6d6a26: mov ecx, dword ptr [edi + 9]
        R.m.w32(((R.esi + 0x9) | 0) >>> 0, (R.ecx >>> 0)); // 6d6a29: mov dword ptr [esi + 9], ecx
        R.edi = (R.pop()) | 0; // 6d6a2c: pop edi
        R.esi = (R.pop()) | 0; // 6d6a2d: pop esi
        R.ebp = (R.pop()) | 0; // 6d6a2e: pop ebp
        R.eax = ((R.eax & 0xffff0000) | (((0x2149) & 0xffff) << 0)) | 0; // 6d6a2f: mov ax, 0x2149
        R.ebx = (R.pop()) | 0; // 6d6a33: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6d6a34: add esp, 8
        return R.ret(2); // 6d6a37: ret 8
      case 0x6d6a3a:
        R.sub(((R.ebp >>> 0) & 0xffff), 0x214a, 16); // 6d6a3a: cmp bp, 0x214a
        if (!R.zf) { pc = 0x6d6a7f; continue; } // 6d6a3f: jne 0x6d6a7f
        pc = 0x6d6a41; continue;
      case 0x6d6a41:
        R.sub(((R.ebx >>> 0) & 0xffff), 0x1f60, 16); // 6d6a41: cmp bx, 0x1f60
        if (R.zf) { pc = 0x6d6a53; continue; } // 6d6a46: je 0x6d6a53
        pc = 0x6d6a48; continue;
      case 0x6d6a48:
        R.sub(((R.ebx >>> 0) & 0xffff), 0x1f5f, 16); // 6d6a48: cmp bx, 0x1f5f
        if (!R.zf) { pc = 0x6d6cde; continue; } // 6d6a4d: jne 0x6d6cde
        pc = 0x6d6a53; continue;
      case 0x6d6a53:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d6a53: mov dl, byte ptr [edi + 5]
        R.m.w8(((R.esi + 0x5) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6d6a56: mov byte ptr [esi + 5], dl
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x6) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d6a59: mov al, byte ptr [edi + 6]
        R.m.w8(((R.esi + 0x6) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6d6a5c: mov byte ptr [esi + 6], al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d6a5f: mov cl, byte ptr [edi + 7]
        R.m.w8(((R.esi + 0x7) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6d6a62: mov byte ptr [esi + 7], cl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d6a65: mov dl, byte ptr [edi + 8]
        R.m.w8(((R.esi + 0x8) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6d6a68: mov byte ptr [esi + 8], dl
        R.eax = (R.m.u32(((R.edi + 0x9) | 0) >>> 0)) | 0; // 6d6a6b: mov eax, dword ptr [edi + 9]
        R.m.w32(((R.esi + 0x9) | 0) >>> 0, (R.eax >>> 0)); // 6d6a6e: mov dword ptr [esi + 9], eax
        R.edi = (R.pop()) | 0; // 6d6a71: pop edi
        R.esi = (R.pop()) | 0; // 6d6a72: pop esi
        R.ebp = (R.pop()) | 0; // 6d6a73: pop ebp
        R.eax = ((R.eax & 0xffff0000) | (((0x214b) & 0xffff) << 0)) | 0; // 6d6a74: mov ax, 0x214b
        R.ebx = (R.pop()) | 0; // 6d6a78: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6d6a79: add esp, 8
        return R.ret(2); // 6d6a7c: ret 8
      case 0x6d6a7f:
        R.sub(((R.ebp >>> 0) & 0xffff), 0x214c, 16); // 6d6a7f: cmp bp, 0x214c
        if (!R.zf) { pc = 0x6d6ac4; continue; } // 6d6a84: jne 0x6d6ac4
        pc = 0x6d6a86; continue;
      case 0x6d6a86:
        R.sub(((R.ebx >>> 0) & 0xffff), 0x1f60, 16); // 6d6a86: cmp bx, 0x1f60
        if (R.zf) { pc = 0x6d6a98; continue; } // 6d6a8b: je 0x6d6a98
        pc = 0x6d6a8d; continue;
      case 0x6d6a8d:
        R.sub(((R.ebx >>> 0) & 0xffff), 0x1f5f, 16); // 6d6a8d: cmp bx, 0x1f5f
        if (!R.zf) { pc = 0x6d6cde; continue; } // 6d6a92: jne 0x6d6cde
        pc = 0x6d6a98; continue;
      case 0x6d6a98:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d6a98: mov cl, byte ptr [edi + 5]
        R.m.w8(((R.esi + 0x5) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6d6a9b: mov byte ptr [esi + 5], cl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x6) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d6a9e: mov dl, byte ptr [edi + 6]
        R.m.w8(((R.esi + 0x6) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6d6aa1: mov byte ptr [esi + 6], dl
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d6aa4: mov al, byte ptr [edi + 7]
        R.m.w8(((R.esi + 0x7) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6d6aa7: mov byte ptr [esi + 7], al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d6aaa: mov cl, byte ptr [edi + 8]
        R.m.w8(((R.esi + 0x8) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6d6aad: mov byte ptr [esi + 8], cl
        R.edx = (R.m.u32(((R.edi + 0x9) | 0) >>> 0)) | 0; // 6d6ab0: mov edx, dword ptr [edi + 9]
        R.m.w32(((R.esi + 0x9) | 0) >>> 0, (R.edx >>> 0)); // 6d6ab3: mov dword ptr [esi + 9], edx
        R.edi = (R.pop()) | 0; // 6d6ab6: pop edi
        R.esi = (R.pop()) | 0; // 6d6ab7: pop esi
        R.ebp = (R.pop()) | 0; // 6d6ab8: pop ebp
        R.eax = ((R.eax & 0xffff0000) | (((0x214d) & 0xffff) << 0)) | 0; // 6d6ab9: mov ax, 0x214d
        R.ebx = (R.pop()) | 0; // 6d6abd: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6d6abe: add esp, 8
        return R.ret(2); // 6d6ac1: ret 8
      case 0x6d6ac4:
        R.sub(((R.ebp >>> 0) & 0xffff), 0x2021, 16); // 6d6ac4: cmp bp, 0x2021
        if (R.cL) { pc = 0x6d6b86; continue; } // 6d6ac9: jl 0x6d6b86
        pc = 0x6d6acf; continue;
      case 0x6d6acf:
        R.sub(((R.ebp >>> 0) & 0xffff), 0x20d0, 16); // 6d6acf: cmp bp, 0x20d0
        if (!R.cLE) { pc = 0x6d6b86; continue; } // 6d6ad4: jg 0x6d6b86
        pc = 0x6d6ada; continue;
      case 0x6d6ada:
        R.sub(((R.ebx >>> 0) & 0xffff), 0x2021, 16); // 6d6ada: cmp bx, 0x2021
        if (R.cL) { pc = 0x6d6b3f; continue; } // 6d6adf: jl 0x6d6b3f
        pc = 0x6d6ae1; continue;
      case 0x6d6ae1:
        R.sub(((R.ebx >>> 0) & 0xffff), 0x20d0, 16); // 6d6ae1: cmp bx, 0x20d0
        if (!R.cLE) { pc = 0x6d6b3f; continue; } // 6d6ae6: jg 0x6d6b3f
        pc = 0x6d6ae8; continue;
      case 0x6d6ae8:
        R.eax = (R.m.u32(((R.esi + 0x9) | 0) >>> 0)) | 0; // 6d6ae8: mov eax, dword ptr [esi + 9]
        R.sub((R.eax >>> 0), 0x1, 32); // 6d6aeb: cmp eax, 1
        if (R.cL) { pc = 0x6d6b3f; continue; } // 6d6aee: jl 0x6d6b3f
        pc = 0x6d6af0; continue;
      case 0x6d6af0:
        R.sub((R.eax >>> 0), 0x14, 32); // 6d6af0: cmp eax, 0x14
        if (!R.cLE) { pc = 0x6d6b3f; continue; } // 6d6af3: jg 0x6d6b3f
        pc = 0x6d6af5; continue;
      case 0x6d6af5:
        R.eax = (R.m.u32(((R.edi + 0x9) | 0) >>> 0)) | 0; // 6d6af5: mov eax, dword ptr [edi + 9]
        R.sub((R.eax >>> 0), 0x1, 32); // 6d6af8: cmp eax, 1
        if (R.cL) { pc = 0x6d6b3f; continue; } // 6d6afb: jl 0x6d6b3f
        pc = 0x6d6afd; continue;
      case 0x6d6afd:
        R.sub((R.eax >>> 0), 0x14, 32); // 6d6afd: cmp eax, 0x14
        if (!R.cLE) { pc = 0x6d6b3f; continue; } // 6d6b00: jg 0x6d6b3f
        pc = 0x6d6b02; continue;
      case 0x6d6b02:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d6b02: mov al, byte ptr [esi + 5]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d6b05: mov cl, byte ptr [edi + 7]
        R.sub(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 6d6b08: cmp al, cl
        if (!R.zf) { pc = 0x6d6b3f; continue; } // 6d6b0a: jne 0x6d6b3f
        pc = 0x6d6b0c; continue;
      case 0x6d6b0c:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d6b0c: mov al, byte ptr [edi + 5]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d6b0f: mov cl, byte ptr [esi + 7]
        R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 6d6b12: cmp cl, al
        if (!R.zf) { pc = 0x6d6b3f; continue; } // 6d6b14: jne 0x6d6b3f
        pc = 0x6d6b16; continue;
      case 0x6d6b16:
        R.m.w8(((R.esi + 0x5) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6d6b16: mov byte ptr [esi + 5], al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x6) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d6b19: mov cl, byte ptr [edi + 6]
        R.m.w8(((R.esi + 0x6) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6d6b1c: mov byte ptr [esi + 6], cl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d6b1f: mov dl, byte ptr [edi + 7]
        R.m.w8(((R.esi + 0x7) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6d6b22: mov byte ptr [esi + 7], dl
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d6b25: mov al, byte ptr [edi + 8]
        R.m.w8(((R.esi + 0x8) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6d6b28: mov byte ptr [esi + 8], al
        R.ecx = (R.m.u32(((R.edi + 0x9) | 0) >>> 0)) | 0; // 6d6b2b: mov ecx, dword ptr [edi + 9]
        R.m.w32(((R.esi + 0x9) | 0) >>> 0, (R.ecx >>> 0)); // 6d6b2e: mov dword ptr [esi + 9], ecx
        R.edi = (R.pop()) | 0; // 6d6b31: pop edi
        R.esi = (R.pop()) | 0; // 6d6b32: pop esi
        R.ebp = (R.pop()) | 0; // 6d6b33: pop ebp
        R.eax = ((R.eax & 0xffff0000) | (((0x214e) & 0xffff) << 0)) | 0; // 6d6b34: mov ax, 0x214e
        R.ebx = (R.pop()) | 0; // 6d6b38: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6d6b39: add esp, 8
        return R.ret(2); // 6d6b3c: ret 8
      case 0x6d6b3f:
        R.sub(((R.ebp >>> 0) & 0xffff), 0x20d0, 16); // 6d6b3f: cmp bp, 0x20d0
        if (!R.cLE) { pc = 0x6d6b86; continue; } // 6d6b44: jg 0x6d6b86
        pc = 0x6d6b46; continue;
      case 0x6d6b46:
        R.sub(((R.ebx >>> 0) & 0xffff), 0x1f47, 16); // 6d6b46: cmp bx, 0x1f47
        if (!R.zf) { pc = 0x6d6b86; continue; } // 6d6b4b: jne 0x6d6b86
        pc = 0x6d6b4d; continue;
      case 0x6d6b4d:
        R.eax = (R.m.u32(((R.edi + 0x9) | 0) >>> 0)) | 0; // 6d6b4d: mov eax, dword ptr [edi + 9]
        R.sub((R.eax >>> 0), 0x1, 32); // 6d6b50: cmp eax, 1
        if (R.cL) { pc = 0x6d6b86; continue; } // 6d6b53: jl 0x6d6b86
        pc = 0x6d6b55; continue;
      case 0x6d6b55:
        R.sub((R.eax >>> 0), 0x14, 32); // 6d6b55: cmp eax, 0x14
        if (!R.cLE) { pc = 0x6d6b86; continue; } // 6d6b58: jg 0x6d6b86
        pc = 0x6d6b5a; continue;
      case 0x6d6b5a:
        R.edx = (0x16) | 0; // 6d6b5a: mov edx, 0x16
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6d6b5f: sub edx, eax
        R.push((R.edx >>> 0)); // 6d6b61: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6d6b62: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6d6b67: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6d6b6a: test eax, eax
        if (R.zf) { pc = 0x6d6b86; continue; } // 6d6b6c: je 0x6d6b86
        pc = 0x6d6b6e; continue;
      case 0x6d6b6e:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d6b6e: mov al, byte ptr [edi + 7]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d6b71: mov cl, byte ptr [esi + 5]
        R.sub(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 6d6b74: cmp al, cl
        if (!R.zf) { pc = 0x6d6b86; continue; } // 6d6b76: jne 0x6d6b86
        pc = 0x6d6b78; continue;
      case 0x6d6b78:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d6b78: mov cl, byte ptr [edi + 8]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x6) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d6b7b: mov al, byte ptr [esi + 6]
        R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 6d6b7e: cmp cl, al
        if (R.zf) { pc = 0x6d6ec9; continue; } // 6d6b80: je 0x6d6ec9
        pc = 0x6d6b86; continue;
      case 0x6d6b86:
        R.sub(((R.ebp >>> 0) & 0xffff), 0x214f, 16); // 6d6b86: cmp bp, 0x214f
        if (!R.zf) { pc = 0x6d6bc3; continue; } // 6d6b8b: jne 0x6d6bc3
        pc = 0x6d6b8d; continue;
      case 0x6d6b8d:
        R.sub(((R.ebx >>> 0) & 0xffff), 0x1f92, 16); // 6d6b8d: cmp bx, 0x1f92
        if (!R.zf) { pc = 0x6d6cde; continue; } // 6d6b92: jne 0x6d6cde
        pc = 0x6d6b98; continue;
      case 0x6d6b98:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d6b98: mov cl, byte ptr [edi + 5]
        R.m.w8(((R.esi + 0x5) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6d6b9b: mov byte ptr [esi + 5], cl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x6) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d6b9e: mov dl, byte ptr [edi + 6]
        R.m.w8(((R.esi + 0x6) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6d6ba1: mov byte ptr [esi + 6], dl
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d6ba4: mov al, byte ptr [edi + 7]
        R.m.w8(((R.esi + 0x7) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6d6ba7: mov byte ptr [esi + 7], al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d6baa: mov cl, byte ptr [edi + 8]
        R.m.w8(((R.esi + 0x8) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6d6bad: mov byte ptr [esi + 8], cl
        R.edx = (R.m.u32(((R.edi + 0x9) | 0) >>> 0)) | 0; // 6d6bb0: mov edx, dword ptr [edi + 9]
        R.m.w32(((R.esi + 0x9) | 0) >>> 0, (R.edx >>> 0)); // 6d6bb3: mov dword ptr [esi + 9], edx
        R.edi = (R.pop()) | 0; // 6d6bb6: pop edi
        R.eax = ((R.eax & 0xffff0000) | (((((R.ebp >>> 0) & 0xffff)) & 0xffff) << 0)) | 0; // 6d6bb7: mov ax, bp
        R.esi = (R.pop()) | 0; // 6d6bba: pop esi
        R.ebp = (R.pop()) | 0; // 6d6bbb: pop ebp
        R.ebx = (R.pop()) | 0; // 6d6bbc: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6d6bbd: add esp, 8
        return R.ret(2); // 6d6bc0: ret 8
      case 0x6d6bc3:
        R.sub(((R.ebp >>> 0) & 0xffff), 0x213e, 16); // 6d6bc3: cmp bp, 0x213e
        if (R.zf) { pc = 0x6d6bd8; continue; } // 6d6bc8: je 0x6d6bd8
        pc = 0x6d6bca; continue;
      case 0x6d6bca:
        R.sub(((R.ebp >>> 0) & 0xffff), 0x1f71, 16); // 6d6bca: cmp bp, 0x1f71
        if (R.zf) { pc = 0x6d6bd8; continue; } // 6d6bcf: je 0x6d6bd8
        pc = 0x6d6bd1; continue;
      case 0x6d6bd1:
        R.sub(((R.ebp >>> 0) & 0xffff), 0x1f72, 16); // 6d6bd1: cmp bp, 0x1f72
        if (!R.zf) { pc = 0x6d6c0b; continue; } // 6d6bd6: jne 0x6d6c0b
        pc = 0x6d6bd8; continue;
      case 0x6d6bd8:
        R.sub(((R.ebx >>> 0) & 0xffff), 0x1f75, 16); // 6d6bd8: cmp bx, 0x1f75
        if (!R.zf) { pc = 0x6d6c0b; continue; } // 6d6bdd: jne 0x6d6c0b
        pc = 0x6d6bdf; continue;
      case 0x6d6bdf:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d6bdf: mov al, byte ptr [edi + 5]
        R.m.w8(((R.esi + 0x5) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6d6be2: mov byte ptr [esi + 5], al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x6) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d6be5: mov cl, byte ptr [edi + 6]
        R.m.w8(((R.esi + 0x6) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6d6be8: mov byte ptr [esi + 6], cl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d6beb: mov dl, byte ptr [edi + 7]
        R.m.w8(((R.esi + 0x7) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6d6bee: mov byte ptr [esi + 7], dl
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d6bf1: mov al, byte ptr [edi + 8]
        R.m.w8(((R.esi + 0x8) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6d6bf4: mov byte ptr [esi + 8], al
        R.ecx = (R.m.u32(((R.edi + 0x9) | 0) >>> 0)) | 0; // 6d6bf7: mov ecx, dword ptr [edi + 9]
        R.m.w32(((R.esi + 0x9) | 0) >>> 0, (R.ecx >>> 0)); // 6d6bfa: mov dword ptr [esi + 9], ecx
        R.edi = (R.pop()) | 0; // 6d6bfd: pop edi
        R.esi = (R.pop()) | 0; // 6d6bfe: pop esi
        R.ebp = (R.pop()) | 0; // 6d6bff: pop ebp
        R.eax = ((R.eax & 0xffff0000) | (((0x2151) & 0xffff) << 0)) | 0; // 6d6c00: mov ax, 0x2151
        R.ebx = (R.pop()) | 0; // 6d6c04: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6d6c05: add esp, 8
        return R.ret(2); // 6d6c08: ret 8
      case 0x6d6c0b:
        R.sub(((R.ebp >>> 0) & 0xffff), 0x1f40, 16); // 6d6c0b: cmp bp, 0x1f40
        if (!R.zf) { pc = 0x6d6c48; continue; } // 6d6c10: jne 0x6d6c48
        pc = 0x6d6c12; continue;
      case 0x6d6c12:
        R.sub(((R.ebx >>> 0) & 0xffff), 0x1f9d, 16); // 6d6c12: cmp bx, 0x1f9d
        if (!R.zf) { pc = 0x6d6cde; continue; } // 6d6c17: jne 0x6d6cde
        pc = 0x6d6c1d; continue;
      case 0x6d6c1d:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d6c1d: mov dl, byte ptr [edi + 5]
        R.m.w8(((R.esi + 0x5) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6d6c20: mov byte ptr [esi + 5], dl
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x6) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d6c23: mov al, byte ptr [edi + 6]
        R.m.w8(((R.esi + 0x6) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6d6c26: mov byte ptr [esi + 6], al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d6c29: mov cl, byte ptr [edi + 7]
        R.m.w8(((R.esi + 0x7) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6d6c2c: mov byte ptr [esi + 7], cl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d6c2f: mov dl, byte ptr [edi + 8]
        R.m.w8(((R.esi + 0x8) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6d6c32: mov byte ptr [esi + 8], dl
        R.eax = (R.m.u32(((R.edi + 0x9) | 0) >>> 0)) | 0; // 6d6c35: mov eax, dword ptr [edi + 9]
        R.m.w32(((R.esi + 0x9) | 0) >>> 0, (R.eax >>> 0)); // 6d6c38: mov dword ptr [esi + 9], eax
        R.edi = (R.pop()) | 0; // 6d6c3b: pop edi
        R.esi = (R.pop()) | 0; // 6d6c3c: pop esi
        R.eax = ((R.eax & 0xffff0000) | (((((R.ebx >>> 0) & 0xffff)) & 0xffff) << 0)) | 0; // 6d6c3d: mov ax, bx
        R.ebp = (R.pop()) | 0; // 6d6c40: pop ebp
        R.ebx = (R.pop()) | 0; // 6d6c41: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6d6c42: add esp, 8
        return R.ret(2); // 6d6c45: ret 8
      case 0x6d6c48:
        R.sub(((R.ebp >>> 0) & 0xffff), 0x2021, 16); // 6d6c48: cmp bp, 0x2021
        if (!R.zf) { pc = 0x6d6c72; continue; } // 6d6c4d: jne 0x6d6c72
        pc = 0x6d6c4f; continue;
      case 0x6d6c4f:
        R.sub(((R.ebx >>> 0) & 0xffff), 0x1f62, 16); // 6d6c4f: cmp bx, 0x1f62
        if (R.zf) { pc = 0x6d6c64; continue; } // 6d6c54: je 0x6d6c64
        pc = 0x6d6c56; continue;
      case 0x6d6c56:
        R.sub(((R.ebx >>> 0) & 0xffff), 0x1f63, 16); // 6d6c56: cmp bx, 0x1f63
        if (R.zf) { pc = 0x6d6c64; continue; } // 6d6c5b: je 0x6d6c64
        pc = 0x6d6c5d; continue;
      case 0x6d6c5d:
        R.sub(((R.ebx >>> 0) & 0xffff), 0x2150, 16); // 6d6c5d: cmp bx, 0x2150
        if (!R.zf) { pc = 0x6d6cbf; continue; } // 6d6c62: jne 0x6d6cbf
        pc = 0x6d6c64; continue;
      case 0x6d6c64:
        R.edi = (R.pop()) | 0; // 6d6c64: pop edi
        R.esi = (R.pop()) | 0; // 6d6c65: pop esi
        R.ebp = (R.pop()) | 0; // 6d6c66: pop ebp
        R.eax = ((R.eax & 0xffff0000) | (((0xdead) & 0xffff) << 0)) | 0; // 6d6c67: mov ax, 0xdead
        R.ebx = (R.pop()) | 0; // 6d6c6b: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6d6c6c: add esp, 8
        return R.ret(2); // 6d6c6f: ret 8
      case 0x6d6c72:
        R.sub(((R.ebp >>> 0) & 0xffff), 0x1f55, 16); // 6d6c72: cmp bp, 0x1f55
        if (!R.zf) { pc = 0x6d6c8e; continue; } // 6d6c77: jne 0x6d6c8e
        pc = 0x6d6c79; continue;
      case 0x6d6c79:
        R.sub(((R.ebx >>> 0) & 0xffff), 0x1f40, 16); // 6d6c79: cmp bx, 0x1f40
        if (!R.zf) { pc = 0x6d6cde; continue; } // 6d6c7e: jne 0x6d6cde
        pc = 0x6d6c80; continue;
      case 0x6d6c80:
        R.edi = (R.pop()) | 0; // 6d6c80: pop edi
        R.esi = (R.pop()) | 0; // 6d6c81: pop esi
        R.ebp = (R.pop()) | 0; // 6d6c82: pop ebp
        R.eax = ((R.eax & 0xffff0000) | (((0xdeae) & 0xffff) << 0)) | 0; // 6d6c83: mov ax, 0xdeae
        R.ebx = (R.pop()) | 0; // 6d6c87: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6d6c88: add esp, 8
        return R.ret(2); // 6d6c8b: ret 8
      case 0x6d6c8e:
        R.sub(((R.ebp >>> 0) & 0xffff), 0x2113, 16); // 6d6c8e: cmp bp, 0x2113
        if (!R.zf) { pc = 0x6d6cb1; continue; } // 6d6c93: jne 0x6d6cb1
        pc = 0x6d6c95; continue;
      case 0x6d6c95:
        R.sub(((R.ebx >>> 0) & 0xffff), 0x1f62, 16); // 6d6c95: cmp bx, 0x1f62
        if (R.zf) { pc = 0x6d6ca3; continue; } // 6d6c9a: je 0x6d6ca3
        pc = 0x6d6c9c; continue;
      case 0x6d6c9c:
        R.sub(((R.ebx >>> 0) & 0xffff), 0x2150, 16); // 6d6c9c: cmp bx, 0x2150
        if (!R.zf) { pc = 0x6d6cde; continue; } // 6d6ca1: jne 0x6d6cde
        pc = 0x6d6ca3; continue;
      case 0x6d6ca3:
        R.edi = (R.pop()) | 0; // 6d6ca3: pop edi
        R.esi = (R.pop()) | 0; // 6d6ca4: pop esi
        R.ebp = (R.pop()) | 0; // 6d6ca5: pop ebp
        R.eax = ((R.eax & 0xffff0000) | (((0xdead) & 0xffff) << 0)) | 0; // 6d6ca6: mov ax, 0xdead
        R.ebx = (R.pop()) | 0; // 6d6caa: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6d6cab: add esp, 8
        return R.ret(2); // 6d6cae: ret 8
      case 0x6d6cb1:
        R.sub(((R.ebp >>> 0) & 0xffff), 0x2021, 16); // 6d6cb1: cmp bp, 0x2021
        if (R.cL) { pc = 0x6d6cde; continue; } // 6d6cb6: jl 0x6d6cde
        pc = 0x6d6cb8; continue;
      case 0x6d6cb8:
        R.sub(((R.ebp >>> 0) & 0xffff), 0x20d0, 16); // 6d6cb8: cmp bp, 0x20d0
        if (!R.cLE) { pc = 0x6d6cde; continue; } // 6d6cbd: jg 0x6d6cde
        pc = 0x6d6cbf; continue;
      case 0x6d6cbf:
        R.sub(((R.ebx >>> 0) & 0xffff), 0x1f70, 16); // 6d6cbf: cmp bx, 0x1f70
        if (!R.zf) { pc = 0x6d6cde; continue; } // 6d6cc4: jne 0x6d6cde
        pc = 0x6d6cc6; continue;
      case 0x6d6cc6:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x6) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d6cc6: mov cl, byte ptr [edi + 6]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x6) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d6cc9: mov al, byte ptr [esi + 6]
        R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 6d6ccc: cmp cl, al
        if (!R.zf) { pc = 0x6d6d1d; continue; } // 6d6cce: jne 0x6d6d1d
        pc = 0x6d6cd0; continue;
      case 0x6d6cd0:
        R.edi = (R.pop()) | 0; // 6d6cd0: pop edi
        R.esi = (R.pop()) | 0; // 6d6cd1: pop esi
        R.ebp = (R.pop()) | 0; // 6d6cd2: pop ebp
        R.eax = ((R.eax & 0xffff0000) | (((0xdea9) & 0xffff) << 0)) | 0; // 6d6cd3: mov ax, 0xdea9
        R.ebx = (R.pop()) | 0; // 6d6cd7: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6d6cd8: add esp, 8
        return R.ret(2); // 6d6cdb: ret 8
      case 0x6d6cde:
        R.sub(((R.ebx >>> 0) & 0xffff), 0x2076, 16); // 6d6cde: cmp bx, 0x2076
        if (R.cL) { pc = 0x6d6d1d; continue; } // 6d6ce3: jl 0x6d6d1d
        pc = 0x6d6ce5; continue;
      case 0x6d6ce5:
        R.sub(((R.ebx >>> 0) & 0xffff), 0x20d0, 16); // 6d6ce5: cmp bx, 0x20d0
        if (!R.cLE) { pc = 0x6d6d1d; continue; } // 6d6cea: jg 0x6d6d1d
        pc = 0x6d6cec; continue;
      case 0x6d6cec:
        R.sub(((R.ebp >>> 0) & 0xffff), 0x2113, 16); // 6d6cec: cmp bp, 0x2113
        if (!R.zf) { pc = 0x6d6d1d; continue; } // 6d6cf1: jne 0x6d6d1d
        pc = 0x6d6cf3; continue;
      case 0x6d6cf3:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d6cf3: mov dl, byte ptr [edi + 5]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d6cf6: mov al, byte ptr [esi + 5]
        R.sub(((R.edx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 6d6cf9: cmp dl, al
        if (!R.zf) { pc = 0x6d6f2c; continue; } // 6d6cfb: jne 0x6d6f2c
        pc = 0x6d6d01; continue;
      case 0x6d6d01:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x6) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d6d01: mov al, byte ptr [edi + 6]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x6) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d6d04: mov cl, byte ptr [esi + 6]
        R.sub(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 6d6d07: cmp al, cl
        if (!R.zf) { pc = 0x6d6f2c; continue; } // 6d6d09: jne 0x6d6f2c
        pc = 0x6d6d0f; continue;
      case 0x6d6d0f:
        R.edi = (R.pop()) | 0; // 6d6d0f: pop edi
        R.esi = (R.pop()) | 0; // 6d6d10: pop esi
        R.ebp = (R.pop()) | 0; // 6d6d11: pop ebp
        R.eax = ((R.eax & 0xffff0000) | (((0xdea7) & 0xffff) << 0)) | 0; // 6d6d12: mov ax, 0xdea7
        R.ebx = (R.pop()) | 0; // 6d6d16: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6d6d17: add esp, 8
        return R.ret(2); // 6d6d1a: ret 8
      case 0x6d6d1d:
        R.sub(((R.ebp >>> 0) & 0xffff), 0x215b, 16); // 6d6d1d: cmp bp, 0x215b
        if (R.zf) { pc = 0x6d6d47; continue; } // 6d6d22: je 0x6d6d47
        pc = 0x6d6d24; continue;
      case 0x6d6d24:
        R.sub(((R.ebp >>> 0) & 0xffff), 0x215c, 16); // 6d6d24: cmp bp, 0x215c
        if (R.zf) { pc = 0x6d6d47; continue; } // 6d6d29: je 0x6d6d47
        pc = 0x6d6d2b; continue;
      case 0x6d6d2b:
        R.sub(((R.ebp >>> 0) & 0xffff), 0x215a, 16); // 6d6d2b: cmp bp, 0x215a
        if (R.zf) { pc = 0x6d6d47; continue; } // 6d6d30: je 0x6d6d47
        pc = 0x6d6d32; continue;
      case 0x6d6d32:
        R.sub(((R.ebp >>> 0) & 0xffff), 0x215e, 16); // 6d6d32: cmp bp, 0x215e
        if (R.zf) { pc = 0x6d6d47; continue; } // 6d6d37: je 0x6d6d47
        pc = 0x6d6d39; continue;
      case 0x6d6d39:
        R.sub(((R.ebp >>> 0) & 0xffff), 0x215f, 16); // 6d6d39: cmp bp, 0x215f
        if (R.zf) { pc = 0x6d6d47; continue; } // 6d6d3e: je 0x6d6d47
        pc = 0x6d6d40; continue;
      case 0x6d6d40:
        R.sub(((R.ebp >>> 0) & 0xffff), 0x215d, 16); // 6d6d40: cmp bp, 0x215d
        if (!R.zf) { pc = 0x6d6d5c; continue; } // 6d6d45: jne 0x6d6d5c
        pc = 0x6d6d47; continue;
      case 0x6d6d47:
        R.sub(((R.ebx >>> 0) & 0xffff), 0x1f70, 16); // 6d6d47: cmp bx, 0x1f70
        if (!R.zf) { pc = 0x6d6d5c; continue; } // 6d6d4c: jne 0x6d6d5c
        pc = 0x6d6d4e; continue;
      case 0x6d6d4e:
        R.edi = (R.pop()) | 0; // 6d6d4e: pop edi
        R.esi = (R.pop()) | 0; // 6d6d4f: pop esi
        R.ebp = (R.pop()) | 0; // 6d6d50: pop ebp
        R.eax = ((R.eax & 0xffff0000) | (((0xdea9) & 0xffff) << 0)) | 0; // 6d6d51: mov ax, 0xdea9
        R.ebx = (R.pop()) | 0; // 6d6d55: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6d6d56: add esp, 8
        return R.ret(2); // 6d6d59: ret 8
      case 0x6d6d5c:
        R.sub(((R.ebp >>> 0) & 0xffff), 0x1f70, 16); // 6d6d5c: cmp bp, 0x1f70
        if (!R.zf) { pc = 0x6d6da8; continue; } // 6d6d61: jne 0x6d6da8
        pc = 0x6d6d63; continue;
      case 0x6d6d63:
        R.sub(((R.ebx >>> 0) & 0xffff), 0x1f76, 16); // 6d6d63: cmp bx, 0x1f76
        if (!R.zf) { pc = 0x6d6f2c; continue; } // 6d6d68: jne 0x6d6f2c
        pc = 0x6d6d6e; continue;
      case 0x6d6d6e:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x6) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d6d6e: mov cl, byte ptr [edi + 6]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x6) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d6d71: mov al, byte ptr [esi + 6]
        R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 6d6d74: cmp cl, al
        if (R.zf) { pc = 0x6d6f2c; continue; } // 6d6d76: je 0x6d6f2c
        pc = 0x6d6d7c; continue;
      case 0x6d6d7c:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d6d7c: mov dl, byte ptr [edi + 5]
        R.m.w8(((R.esi + 0x5) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6d6d7f: mov byte ptr [esi + 5], dl
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x6) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d6d82: mov al, byte ptr [edi + 6]
        R.m.w8(((R.esi + 0x6) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6d6d85: mov byte ptr [esi + 6], al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d6d88: mov cl, byte ptr [edi + 7]
        R.m.w8(((R.esi + 0x7) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6d6d8b: mov byte ptr [esi + 7], cl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d6d8e: mov dl, byte ptr [edi + 8]
        R.m.w8(((R.esi + 0x8) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6d6d91: mov byte ptr [esi + 8], dl
        R.eax = (R.m.u32(((R.edi + 0x9) | 0) >>> 0)) | 0; // 6d6d94: mov eax, dword ptr [edi + 9]
        R.m.w32(((R.esi + 0x9) | 0) >>> 0, (R.eax >>> 0)); // 6d6d97: mov dword ptr [esi + 9], eax
        R.edi = (R.pop()) | 0; // 6d6d9a: pop edi
        R.esi = (R.pop()) | 0; // 6d6d9b: pop esi
        R.ebp = (R.pop()) | 0; // 6d6d9c: pop ebp
        R.eax = ((R.eax & 0xffff0000) | (((0x2165) & 0xffff) << 0)) | 0; // 6d6d9d: mov ax, 0x2165
        R.ebx = (R.pop()) | 0; // 6d6da1: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6d6da2: add esp, 8
        return R.ret(2); // 6d6da5: ret 8
      case 0x6d6da8:
        R.sub(((R.ebp >>> 0) & 0xffff), 0x2150, 16); // 6d6da8: cmp bp, 0x2150
        if (!R.zf) { pc = 0x6d6de6; continue; } // 6d6dad: jne 0x6d6de6
        pc = 0x6d6daf; continue;
      case 0x6d6daf:
        R.sub(((R.ebx >>> 0) & 0xffff), 0x1f75, 16); // 6d6daf: cmp bx, 0x1f75
        if (!R.zf) { pc = 0x6d6f2c; continue; } // 6d6db4: jne 0x6d6f2c
        pc = 0x6d6dba; continue;
      case 0x6d6dba:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d6dba: mov cl, byte ptr [edi + 5]
        R.m.w8(((R.esi + 0x5) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6d6dbd: mov byte ptr [esi + 5], cl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x6) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d6dc0: mov dl, byte ptr [edi + 6]
        R.m.w8(((R.esi + 0x6) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6d6dc3: mov byte ptr [esi + 6], dl
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d6dc6: mov al, byte ptr [edi + 7]
        R.m.w8(((R.esi + 0x7) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6d6dc9: mov byte ptr [esi + 7], al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d6dcc: mov cl, byte ptr [edi + 8]
        R.m.w8(((R.esi + 0x8) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6d6dcf: mov byte ptr [esi + 8], cl
        R.edx = (R.m.u32(((R.edi + 0x9) | 0) >>> 0)) | 0; // 6d6dd2: mov edx, dword ptr [edi + 9]
        R.m.w32(((R.esi + 0x9) | 0) >>> 0, (R.edx >>> 0)); // 6d6dd5: mov dword ptr [esi + 9], edx
        R.edi = (R.pop()) | 0; // 6d6dd8: pop edi
        R.esi = (R.pop()) | 0; // 6d6dd9: pop esi
        R.ebp = (R.pop()) | 0; // 6d6dda: pop ebp
        R.eax = ((R.eax & 0xffff0000) | (((0x2151) & 0xffff) << 0)) | 0; // 6d6ddb: mov ax, 0x2151
        R.ebx = (R.pop()) | 0; // 6d6ddf: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6d6de0: add esp, 8
        return R.ret(2); // 6d6de3: ret 8
      case 0x6d6de6:
        R.sub(((R.ebp >>> 0) & 0xffff), 0x1f4b, 16); // 6d6de6: cmp bp, 0x1f4b
        if (R.zf) { pc = 0x6d6e1e; continue; } // 6d6deb: je 0x6d6e1e
        pc = 0x6d6ded; continue;
      case 0x6d6ded:
        R.sub(((R.ebp >>> 0) & 0xffff), 0x1f4c, 16); // 6d6ded: cmp bp, 0x1f4c
        if (R.zf) { pc = 0x6d6e1e; continue; } // 6d6df2: je 0x6d6e1e
        pc = 0x6d6df4; continue;
      case 0x6d6df4:
        R.sub(((R.ebp >>> 0) & 0xffff), 0x1f4e, 16); // 6d6df4: cmp bp, 0x1f4e
        if (R.zf) { pc = 0x6d6e1e; continue; } // 6d6df9: je 0x6d6e1e
        pc = 0x6d6dfb; continue;
      case 0x6d6dfb:
        R.sub(((R.ebp >>> 0) & 0xffff), 0x1f4f, 16); // 6d6dfb: cmp bp, 0x1f4f
        if (R.zf) { pc = 0x6d6e1e; continue; } // 6d6e00: je 0x6d6e1e
        pc = 0x6d6e02; continue;
      case 0x6d6e02:
        R.sub(((R.ebp >>> 0) & 0xffff), 0x1f50, 16); // 6d6e02: cmp bp, 0x1f50
        if (R.zf) { pc = 0x6d6e1e; continue; } // 6d6e07: je 0x6d6e1e
        pc = 0x6d6e09; continue;
      case 0x6d6e09:
        R.sub(((R.ebp >>> 0) & 0xffff), 0x1f51, 16); // 6d6e09: cmp bp, 0x1f51
        if (R.zf) { pc = 0x6d6e1e; continue; } // 6d6e0e: je 0x6d6e1e
        pc = 0x6d6e10; continue;
      case 0x6d6e10:
        R.sub(((R.ebp >>> 0) & 0xffff), 0x1f52, 16); // 6d6e10: cmp bp, 0x1f52
        if (R.zf) { pc = 0x6d6e1e; continue; } // 6d6e15: je 0x6d6e1e
        pc = 0x6d6e17; continue;
      case 0x6d6e17:
        R.sub(((R.ebp >>> 0) & 0xffff), 0x1f53, 16); // 6d6e17: cmp bp, 0x1f53
        if (!R.zf) { pc = 0x6d6e72; continue; } // 6d6e1c: jne 0x6d6e72
        pc = 0x6d6e1e; continue;
      case 0x6d6e1e:
        R.sub(((R.ebx >>> 0) & 0xffff), 0x1f4b, 16); // 6d6e1e: cmp bx, 0x1f4b
        if (R.zf) { pc = 0x6d6e56; continue; } // 6d6e23: je 0x6d6e56
        pc = 0x6d6e25; continue;
      case 0x6d6e25:
        R.sub(((R.ebx >>> 0) & 0xffff), 0x1f4c, 16); // 6d6e25: cmp bx, 0x1f4c
        if (R.zf) { pc = 0x6d6e56; continue; } // 6d6e2a: je 0x6d6e56
        pc = 0x6d6e2c; continue;
      case 0x6d6e2c:
        R.sub(((R.ebx >>> 0) & 0xffff), 0x1f4e, 16); // 6d6e2c: cmp bx, 0x1f4e
        if (R.zf) { pc = 0x6d6e56; continue; } // 6d6e31: je 0x6d6e56
        pc = 0x6d6e33; continue;
      case 0x6d6e33:
        R.sub(((R.ebx >>> 0) & 0xffff), 0x1f4f, 16); // 6d6e33: cmp bx, 0x1f4f
        if (R.zf) { pc = 0x6d6e56; continue; } // 6d6e38: je 0x6d6e56
        pc = 0x6d6e3a; continue;
      case 0x6d6e3a:
        R.sub(((R.ebx >>> 0) & 0xffff), 0x1f50, 16); // 6d6e3a: cmp bx, 0x1f50
        if (R.zf) { pc = 0x6d6e56; continue; } // 6d6e3f: je 0x6d6e56
        pc = 0x6d6e41; continue;
      case 0x6d6e41:
        R.sub(((R.ebx >>> 0) & 0xffff), 0x1f51, 16); // 6d6e41: cmp bx, 0x1f51
        if (R.zf) { pc = 0x6d6e56; continue; } // 6d6e46: je 0x6d6e56
        pc = 0x6d6e48; continue;
      case 0x6d6e48:
        R.sub(((R.ebx >>> 0) & 0xffff), 0x1f52, 16); // 6d6e48: cmp bx, 0x1f52
        if (R.zf) { pc = 0x6d6e56; continue; } // 6d6e4d: je 0x6d6e56
        pc = 0x6d6e4f; continue;
      case 0x6d6e4f:
        R.sub(((R.ebx >>> 0) & 0xffff), 0x1f53, 16); // 6d6e4f: cmp bx, 0x1f53
        if (!R.zf) { pc = 0x6d6e72; continue; } // 6d6e54: jne 0x6d6e72
        pc = 0x6d6e56; continue;
      case 0x6d6e56:
        R.push(0x2); // 6d6e56: push 2
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6d6e58: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6d6e5d: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6d6e60: test eax, eax
        if (R.zf) { pc = 0x6d6e72; continue; } // 6d6e62: je 0x6d6e72
        pc = 0x6d6e64; continue;
      case 0x6d6e64:
        R.edi = (R.pop()) | 0; // 6d6e64: pop edi
        R.esi = (R.pop()) | 0; // 6d6e65: pop esi
        R.ebp = (R.pop()) | 0; // 6d6e66: pop ebp
        R.eax = ((R.eax & 0xffff0000) | (((0xde97) & 0xffff) << 0)) | 0; // 6d6e67: mov ax, 0xde97
        R.ebx = (R.pop()) | 0; // 6d6e6b: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6d6e6c: add esp, 8
        return R.ret(2); // 6d6e6f: ret 8
      case 0x6d6e72:
        R.sub(((R.ebp >>> 0) & 0xffff), 0x216e, 16); // 6d6e72: cmp bp, 0x216e
        if (!R.zf) { pc = 0x6d6ead; continue; } // 6d6e77: jne 0x6d6ead
        pc = 0x6d6e79; continue;
      case 0x6d6e79:
        R.sub(((R.ebx >>> 0) & 0xffff), 0x1f44, 16); // 6d6e79: cmp bx, 0x1f44
        if (!R.zf) { pc = 0x6d6f2c; continue; } // 6d6e7e: jne 0x6d6f2c
        pc = 0x6d6e84; continue;
      case 0x6d6e84:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d6e84: mov al, byte ptr [edi + 5]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d6e87: mov cl, byte ptr [esi + 5]
        R.sub(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 6d6e8a: cmp al, cl
        if (!R.zf) { pc = 0x6d6f2c; continue; } // 6d6e8c: jne 0x6d6f2c
        pc = 0x6d6e92; continue;
      case 0x6d6e92:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x6) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d6e92: mov cl, byte ptr [edi + 6]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x6) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d6e95: mov al, byte ptr [esi + 6]
        R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 6d6e98: cmp cl, al
        if (!R.zf) { pc = 0x6d6f2c; continue; } // 6d6e9a: jne 0x6d6f2c
        pc = 0x6d6ea0; continue;
      case 0x6d6ea0:
        R.edi = (R.pop()) | 0; // 6d6ea0: pop edi
        R.eax = ((R.eax & 0xffff0000) | (((((R.ebp >>> 0) & 0xffff)) & 0xffff) << 0)) | 0; // 6d6ea1: mov ax, bp
        R.esi = (R.pop()) | 0; // 6d6ea4: pop esi
        R.ebp = (R.pop()) | 0; // 6d6ea5: pop ebp
        R.ebx = (R.pop()) | 0; // 6d6ea6: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6d6ea7: add esp, 8
        return R.ret(2); // 6d6eaa: ret 8
      case 0x6d6ead:
        R.sub(((R.ebp >>> 0) & 0xffff), 0x1f80, 16); // 6d6ead: cmp bp, 0x1f80
        if (R.zf) { pc = 0x6d6ec2; continue; } // 6d6eb2: je 0x6d6ec2
        pc = 0x6d6eb4; continue;
      case 0x6d6eb4:
        R.sub(((R.ebp >>> 0) & 0xffff), 0x2131, 16); // 6d6eb4: cmp bp, 0x2131
        if (R.zf) { pc = 0x6d6ec2; continue; } // 6d6eb9: je 0x6d6ec2
        pc = 0x6d6ebb; continue;
      case 0x6d6ebb:
        R.sub(((R.ebp >>> 0) & 0xffff), 0x2130, 16); // 6d6ebb: cmp bp, 0x2130
        if (!R.zf) { pc = 0x6d6ef4; continue; } // 6d6ec0: jne 0x6d6ef4
        pc = 0x6d6ec2; continue;
      case 0x6d6ec2:
        R.sub(((R.ebx >>> 0) & 0xffff), 0x1f46, 16); // 6d6ec2: cmp bx, 0x1f46
        if (!R.zf) { pc = 0x6d6ef4; continue; } // 6d6ec7: jne 0x6d6ef4
        pc = 0x6d6ec9; continue;
      case 0x6d6ec9:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d6ec9: mov dl, byte ptr [edi + 5]
        R.m.w8(((R.esi + 0x5) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6d6ecc: mov byte ptr [esi + 5], dl
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x6) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d6ecf: mov al, byte ptr [edi + 6]
        R.m.w8(((R.esi + 0x6) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6d6ed2: mov byte ptr [esi + 6], al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d6ed5: mov cl, byte ptr [edi + 7]
        R.m.w8(((R.esi + 0x7) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6d6ed8: mov byte ptr [esi + 7], cl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d6edb: mov dl, byte ptr [edi + 8]
        R.m.w8(((R.esi + 0x8) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6d6ede: mov byte ptr [esi + 8], dl
        R.eax = (R.m.u32(((R.edi + 0x9) | 0) >>> 0)) | 0; // 6d6ee1: mov eax, dword ptr [edi + 9]
        R.m.w32(((R.esi + 0x9) | 0) >>> 0, (R.eax >>> 0)); // 6d6ee4: mov dword ptr [esi + 9], eax
        R.edi = (R.pop()) | 0; // 6d6ee7: pop edi
        R.eax = ((R.eax & 0xffff0000) | (((((R.ebp >>> 0) & 0xffff)) & 0xffff) << 0)) | 0; // 6d6ee8: mov ax, bp
        R.esi = (R.pop()) | 0; // 6d6eeb: pop esi
        R.ebp = (R.pop()) | 0; // 6d6eec: pop ebp
        R.ebx = (R.pop()) | 0; // 6d6eed: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6d6eee: add esp, 8
        return R.ret(2); // 6d6ef1: ret 8
      case 0x6d6ef4:
        R.sub(((R.ebp >>> 0) & 0xffff), 0x1f73, 16); // 6d6ef4: cmp bp, 0x1f73
        if (R.zf) { pc = 0x6d6f1e; continue; } // 6d6ef9: je 0x6d6f1e
        pc = 0x6d6efb; continue;
      case 0x6d6efb:
        R.sub(((R.ebp >>> 0) & 0xffff), 0x20b9, 16); // 6d6efb: cmp bp, 0x20b9
        if (R.cL) { pc = 0x6d6f09; continue; } // 6d6f00: jl 0x6d6f09
        pc = 0x6d6f02; continue;
      case 0x6d6f02:
        R.sub(((R.ebp >>> 0) & 0xffff), 0x20c4, 16); // 6d6f02: cmp bp, 0x20c4
        if (R.cLE) { pc = 0x6d6f1e; continue; } // 6d6f07: jle 0x6d6f1e
        pc = 0x6d6f09; continue;
      case 0x6d6f09:
        R.sub(((R.ebp >>> 0) & 0xffff), 0x20c5, 16); // 6d6f09: cmp bp, 0x20c5
        if (R.cL) { pc = 0x6d6f17; continue; } // 6d6f0e: jl 0x6d6f17
        pc = 0x6d6f10; continue;
      case 0x6d6f10:
        R.sub(((R.ebp >>> 0) & 0xffff), 0x20d0, 16); // 6d6f10: cmp bp, 0x20d0
        if (R.zf) { pc = 0x6d6f1e; continue; } // 6d6f15: je 0x6d6f1e
        pc = 0x6d6f17; continue;
      case 0x6d6f17:
        R.sub(((R.ebp >>> 0) & 0xffff), 0x1f80, 16); // 6d6f17: cmp bp, 0x1f80
        if (!R.zf) { pc = 0x6d6f2c; continue; } // 6d6f1c: jne 0x6d6f2c
        pc = 0x6d6f1e; continue;
      case 0x6d6f1e:
        R.sub(((R.ebx >>> 0) & 0xffff), 0x1f46, 16); // 6d6f1e: cmp bx, 0x1f46
        if (R.zf) { pc = 0x6d6f39; continue; } // 6d6f23: je 0x6d6f39
        pc = 0x6d6f25; continue;
      case 0x6d6f25:
        R.sub(((R.ebx >>> 0) & 0xffff), 0x1f47, 16); // 6d6f25: cmp bx, 0x1f47
        if (R.zf) { pc = 0x6d6f39; continue; } // 6d6f2a: je 0x6d6f39
        pc = 0x6d6f2c; continue;
      case 0x6d6f2c:
        R.edi = (R.pop()) | 0; // 6d6f2c: pop edi
        R.esi = (R.pop()) | 0; // 6d6f2d: pop esi
        R.ebp = (R.pop()) | 0; // 6d6f2e: pop ebp
        R.eax = ((R.eax & 0xffff0000) | (((R.logic(((R.eax >>> 0) & 0xffff) ^ ((R.eax >>> 0) & 0xffff), 16)) & 0xffff) << 0)) | 0; // 6d6f2f: xor ax, ax
        R.ebx = (R.pop()) | 0; // 6d6f32: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6d6f33: add esp, 8
        return R.ret(2); // 6d6f36: ret 8
      case 0x6d6f39:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d6f39: mov cl, byte ptr [edi + 5]
        R.m.w8(((R.esi + 0x5) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6d6f3c: mov byte ptr [esi + 5], cl
        pc = 0x6d6f3f; continue;
      case 0x6d6f3f:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x6) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d6f3f: mov dl, byte ptr [edi + 6]
        R.m.w8(((R.esi + 0x6) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6d6f42: mov byte ptr [esi + 6], dl
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d6f45: mov al, byte ptr [edi + 7]
        R.m.w8(((R.esi + 0x7) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6d6f48: mov byte ptr [esi + 7], al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6d6f4b: mov cl, byte ptr [edi + 8]
        R.m.w8(((R.esi + 0x8) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6d6f4e: mov byte ptr [esi + 8], cl
        R.edx = (R.m.u32(((R.edi + 0x9) | 0) >>> 0)) | 0; // 6d6f51: mov edx, dword ptr [edi + 9]
        R.m.w32(((R.esi + 0x9) | 0) >>> 0, (R.edx >>> 0)); // 6d6f54: mov dword ptr [esi + 9], edx
        R.edi = (R.pop()) | 0; // 6d6f57: pop edi
        R.eax = ((R.eax & 0xffff0000) | (((((R.ebp >>> 0) & 0xffff)) & 0xffff) << 0)) | 0; // 6d6f58: mov ax, bp
        R.esi = (R.pop()) | 0; // 6d6f5b: pop esi
        R.ebp = (R.pop()) | 0; // 6d6f5c: pop ebp
        R.ebx = (R.pop()) | 0; // 6d6f5d: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6d6f5e: add esp, 8
        return R.ret(2); // 6d6f61: ret 8
      default: throw new Error(`f_6d60b0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
