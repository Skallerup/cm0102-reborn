// 0x51f2f0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_51f2f0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x51f2f0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x51f2f0:
        R.esp = (R.sub((R.esp >>> 0), 0x208, 32)) | 0; // 51f2f0: sub esp, 0x208
        R.ecx = (R.m.u32(((R.esp + 0x20c) | 0) >>> 0)) | 0; // 51f2f6: mov ecx, dword ptr [esp + 0x20c]
        R.push((R.ebx >>> 0)); // 51f2fd: push ebx
        R.push((R.ebp >>> 0)); // 51f2fe: push ebp
        R.push((R.esi >>> 0)); // 51f2ff: push esi
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x33) | 0) >>> 0)) & 0xff) << 0)) | 0; // 51f300: mov dl, byte ptr [ecx + 0x33]
        R.push((R.edi >>> 0)); // 51f303: push edi
        R.edi = (R.m.u32(((R.esp + 0x220) | 0) >>> 0)) | 0; // 51f304: mov edi, dword ptr [esp + 0x220]
        R.ebx = ((R.ebx & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 51f30b: mov bl, 1
        R.sub(((R.edx >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 51f30d: cmp dl, bl
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x38) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51f30f: mov ax, word ptr [edi + 0x38]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 51f313: mov dword ptr [esp + 0x10], eax
        if (R.zf) { pc = 0x51f4a0; continue; } // 51f317: je 0x51f4a0
        pc = 0x51f31d; continue;
      case 0x51f31d:
        R.logic(((R.eax >>> 0) & 0xff) & 0x10, 8); // 51f31d: test al, 0x10
        if (R.zf) { pc = 0x51f3b0; continue; } // 51f31f: je 0x51f3b0
        pc = 0x51f325; continue;
      case 0x51f325:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 51f325: mov al, byte ptr [ecx + 0x14]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x15) | 0) >>> 0)) & 0xff) << 0)) | 0; // 51f328: mov dl, byte ptr [ecx + 0x15]
        R.sub(((R.eax >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8); // 51f32b: cmp al, dl
        if (R.cLE) { pc = 0x51f344; continue; } // 51f32d: jle 0x51f344
        pc = 0x51f32f; continue;
      case 0x51f32f:
        R.m.w8(((R.edi + 0x3d) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 51f32f: mov byte ptr [edi + 0x3d], bl
        R.edi = (R.pop()) | 0; // 51f332: pop edi
        R.esi = (R.pop()) | 0; // 51f333: pop esi
        R.ebp = (R.pop()) | 0; // 51f334: pop ebp
        R.eax = (0x3) | 0; // 51f335: mov eax, 3
        R.ebx = (R.pop()) | 0; // 51f33a: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x208, 32)) | 0; // 51f33b: add esp, 0x208
        return R.ret(2); // 51f341: ret 8
      case 0x51f344:
        if (!R.cL) { pc = 0x51f35b; continue; } // 51f344: jge 0x51f35b
        pc = 0x51f346; continue;
      case 0x51f346:
        R.m.w8(((R.edi + 0x3e) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 51f346: mov byte ptr [edi + 0x3e], bl
        R.edi = (R.pop()) | 0; // 51f349: pop edi
        R.esi = (R.pop()) | 0; // 51f34a: pop esi
        R.ebp = (R.pop()) | 0; // 51f34b: pop ebp
        R.eax = (0x3) | 0; // 51f34c: mov eax, 3
        R.ebx = (R.pop()) | 0; // 51f351: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x208, 32)) | 0; // 51f352: add esp, 0x208
        return R.ret(2); // 51f358: ret 8
      case 0x51f35b:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 51f35b: mov al, byte ptr [ecx + 0x18]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 51f35e: mov dl, byte ptr [ecx + 0x19]
        R.sub(((R.eax >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8); // 51f361: cmp al, dl
        if (R.cLE) { pc = 0x51f37a; continue; } // 51f363: jle 0x51f37a
        pc = 0x51f365; continue;
      case 0x51f365:
        R.m.w8(((R.edi + 0x3d) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 51f365: mov byte ptr [edi + 0x3d], bl
        R.edi = (R.pop()) | 0; // 51f368: pop edi
        R.esi = (R.pop()) | 0; // 51f369: pop esi
        R.ebp = (R.pop()) | 0; // 51f36a: pop ebp
        R.eax = (0x3) | 0; // 51f36b: mov eax, 3
        R.ebx = (R.pop()) | 0; // 51f370: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x208, 32)) | 0; // 51f371: add esp, 0x208
        return R.ret(2); // 51f377: ret 8
      case 0x51f37a:
        if (!R.cL) { pc = 0x51f391; continue; } // 51f37a: jge 0x51f391
        pc = 0x51f37c; continue;
      case 0x51f37c:
        R.m.w8(((R.edi + 0x3e) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 51f37c: mov byte ptr [edi + 0x3e], bl
        R.edi = (R.pop()) | 0; // 51f37f: pop edi
        R.esi = (R.pop()) | 0; // 51f380: pop esi
        R.ebp = (R.pop()) | 0; // 51f381: pop ebp
        R.eax = (0x3) | 0; // 51f382: mov eax, 3
        R.ebx = (R.pop()) | 0; // 51f387: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x208, 32)) | 0; // 51f388: add esp, 0x208
        return R.ret(2); // 51f38e: ret 8
      case 0x51f391:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x1a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 51f391: mov al, byte ptr [ecx + 0x1a]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x1b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 51f394: mov dl, byte ptr [ecx + 0x1b]
        R.sub(((R.eax >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8); // 51f397: cmp al, dl
        if (R.cLE) { pc = 0x51f37c; continue; } // 51f399: jle 0x51f37c
        pc = 0x51f39b; continue;
      case 0x51f39b:
        R.m.w8(((R.edi + 0x3d) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 51f39b: mov byte ptr [edi + 0x3d], bl
        R.edi = (R.pop()) | 0; // 51f39e: pop edi
        R.esi = (R.pop()) | 0; // 51f39f: pop esi
        R.ebp = (R.pop()) | 0; // 51f3a0: pop ebp
        R.eax = (0x3) | 0; // 51f3a1: mov eax, 3
        R.ebx = (R.pop()) | 0; // 51f3a6: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x208, 32)) | 0; // 51f3a7: add esp, 0x208
        return R.ret(2); // 51f3ad: ret 8
      case 0x51f3b0:
        R.eax = (R.logic((R.eax >>> 0) & 0x2000, 32)) | 0; // 51f3b0: and eax, 0x2000
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 51f3b5: test ax, ax
        if (R.zf) { pc = 0x51f48e; continue; } // 51f3b8: je 0x51f48e
        pc = 0x51f3be; continue;
      case 0x51f3be:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 51f3be: mov al, byte ptr [ecx + 0x14]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x15) | 0) >>> 0)) & 0xff) << 0)) | 0; // 51f3c1: mov dl, byte ptr [ecx + 0x15]
        R.sub(((R.eax >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8); // 51f3c4: cmp al, dl
        if (R.cLE) { pc = 0x51f3e2; continue; } // 51f3c6: jle 0x51f3e2
        pc = 0x51f3c8; continue;
      case 0x51f3c8:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x3d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 51f3c8: mov al, byte ptr [edi + 0x3d]
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0xfd, 8)) & 0xff) << 0)) | 0; // 51f3cb: add al, 0xfd
        R.m.w8(((R.edi + 0x3d) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 51f3cd: mov byte ptr [edi + 0x3d], al
        R.edi = (R.pop()) | 0; // 51f3d0: pop edi
        R.esi = (R.pop()) | 0; // 51f3d1: pop esi
        R.ebp = (R.pop()) | 0; // 51f3d2: pop ebp
        R.eax = (0x3) | 0; // 51f3d3: mov eax, 3
        R.ebx = (R.pop()) | 0; // 51f3d8: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x208, 32)) | 0; // 51f3d9: add esp, 0x208
        return R.ret(2); // 51f3df: ret 8
      case 0x51f3e2:
        if (!R.cL) { pc = 0x51f3fe; continue; } // 51f3e2: jge 0x51f3fe
        pc = 0x51f3e4; continue;
      case 0x51f3e4:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x3e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 51f3e4: mov al, byte ptr [edi + 0x3e]
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0xfd, 8)) & 0xff) << 0)) | 0; // 51f3e7: add al, 0xfd
        R.m.w8(((R.edi + 0x3e) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 51f3e9: mov byte ptr [edi + 0x3e], al
        R.edi = (R.pop()) | 0; // 51f3ec: pop edi
        R.esi = (R.pop()) | 0; // 51f3ed: pop esi
        R.ebp = (R.pop()) | 0; // 51f3ee: pop ebp
        R.eax = (0x3) | 0; // 51f3ef: mov eax, 3
        R.ebx = (R.pop()) | 0; // 51f3f4: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x208, 32)) | 0; // 51f3f5: add esp, 0x208
        return R.ret(2); // 51f3fb: ret 8
      case 0x51f3fe:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 51f3fe: mov al, byte ptr [ecx + 0x18]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 51f401: mov dl, byte ptr [ecx + 0x19]
        R.sub(((R.eax >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8); // 51f404: cmp al, dl
        if (R.cLE) { pc = 0x51f422; continue; } // 51f406: jle 0x51f422
        pc = 0x51f408; continue;
      case 0x51f408:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x3d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 51f408: mov al, byte ptr [edi + 0x3d]
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0xfd, 8)) & 0xff) << 0)) | 0; // 51f40b: add al, 0xfd
        R.m.w8(((R.edi + 0x3d) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 51f40d: mov byte ptr [edi + 0x3d], al
        R.edi = (R.pop()) | 0; // 51f410: pop edi
        R.esi = (R.pop()) | 0; // 51f411: pop esi
        R.ebp = (R.pop()) | 0; // 51f412: pop ebp
        R.eax = (0x3) | 0; // 51f413: mov eax, 3
        R.ebx = (R.pop()) | 0; // 51f418: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x208, 32)) | 0; // 51f419: add esp, 0x208
        return R.ret(2); // 51f41f: ret 8
      case 0x51f422:
        if (!R.cL) { pc = 0x51f43e; continue; } // 51f422: jge 0x51f43e
        pc = 0x51f424; continue;
      case 0x51f424:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x3e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 51f424: mov al, byte ptr [edi + 0x3e]
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0xfd, 8)) & 0xff) << 0)) | 0; // 51f427: add al, 0xfd
        R.m.w8(((R.edi + 0x3e) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 51f429: mov byte ptr [edi + 0x3e], al
        R.edi = (R.pop()) | 0; // 51f42c: pop edi
        R.esi = (R.pop()) | 0; // 51f42d: pop esi
        R.ebp = (R.pop()) | 0; // 51f42e: pop ebp
        R.eax = (0x3) | 0; // 51f42f: mov eax, 3
        R.ebx = (R.pop()) | 0; // 51f434: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x208, 32)) | 0; // 51f435: add esp, 0x208
        return R.ret(2); // 51f43b: ret 8
      case 0x51f43e:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x1a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 51f43e: mov al, byte ptr [ecx + 0x1a]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x1b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 51f441: mov cl, byte ptr [ecx + 0x1b]
        R.sub(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 51f444: cmp al, cl
        if (R.cLE) { pc = 0x51f462; continue; } // 51f446: jle 0x51f462
        pc = 0x51f448; continue;
      case 0x51f448:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x3d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 51f448: mov al, byte ptr [edi + 0x3d]
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0xfd, 8)) & 0xff) << 0)) | 0; // 51f44b: add al, 0xfd
        R.m.w8(((R.edi + 0x3d) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 51f44d: mov byte ptr [edi + 0x3d], al
        R.edi = (R.pop()) | 0; // 51f450: pop edi
        R.esi = (R.pop()) | 0; // 51f451: pop esi
        R.ebp = (R.pop()) | 0; // 51f452: pop ebp
        R.eax = (0x3) | 0; // 51f453: mov eax, 3
        R.ebx = (R.pop()) | 0; // 51f458: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x208, 32)) | 0; // 51f459: add esp, 0x208
        return R.ret(2); // 51f45f: ret 8
      case 0x51f462:
        if (!R.cL) { pc = 0x51f47e; continue; } // 51f462: jge 0x51f47e
        pc = 0x51f464; continue;
      case 0x51f464:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x3e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 51f464: mov al, byte ptr [edi + 0x3e]
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0xfd, 8)) & 0xff) << 0)) | 0; // 51f467: add al, 0xfd
        R.m.w8(((R.edi + 0x3e) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 51f469: mov byte ptr [edi + 0x3e], al
        R.edi = (R.pop()) | 0; // 51f46c: pop edi
        R.esi = (R.pop()) | 0; // 51f46d: pop esi
        R.ebp = (R.pop()) | 0; // 51f46e: pop ebp
        R.eax = (0x3) | 0; // 51f46f: mov eax, 3
        R.ebx = (R.pop()) | 0; // 51f474: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x208, 32)) | 0; // 51f475: add esp, 0x208
        return R.ret(2); // 51f47b: ret 8
      case 0x51f47e:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x3d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 51f47e: mov cl, byte ptr [edi + 0x3d]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x3e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 51f481: mov al, byte ptr [edi + 0x3e]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), -1, 8)) & 0xff) << 0)) | 0; // 51f484: dec cl
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), -1, 8)) & 0xff) << 0)) | 0; // 51f486: dec al
        R.m.w8(((R.edi + 0x3d) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 51f488: mov byte ptr [edi + 0x3d], cl
        R.m.w8(((R.edi + 0x3e) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 51f48b: mov byte ptr [edi + 0x3e], al
        pc = 0x51f48e; continue;
      case 0x51f48e:
        R.edi = (R.pop()) | 0; // 51f48e: pop edi
        R.esi = (R.pop()) | 0; // 51f48f: pop esi
        R.ebp = (R.pop()) | 0; // 51f490: pop ebp
        R.eax = (0x3) | 0; // 51f491: mov eax, 3
        R.ebx = (R.pop()) | 0; // 51f496: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x208, 32)) | 0; // 51f497: add esp, 0x208
        return R.ret(2); // 51f49d: ret 8
      case 0x51f4a0:
        R.eax = ((R.eax & 0xffff0000) | (((((R.m.u8(((R.ecx + 0x1f) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 51f4a0: movsx ax, byte ptr [ecx + 0x1f]
        R.edx = ((R.edx & 0xffff0000) | (((((R.m.u8(((R.ecx + 0x14) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 51f4a5: movsx dx, byte ptr [ecx + 0x14]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x15) | 0) >>> 0)) & 0xff) << 0)) | 0; // 51f4aa: mov bl, byte ptr [ecx + 0x15]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 51f4ad: add edx, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x1e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 51f4af: mov al, byte ptr [ecx + 0x1e]
        R.ebp = ((R.ebp & 0xffff0000) | (((((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 51f4b2: movsx bp, bl
        R.esi = ((R.esi & 0xffff0000) | (((((((R.eax >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 51f4b6: movsx si, al
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 51f4ba: mov eax, dword ptr [esp + 0x10]
        R.esi = (R.add((R.esi >>> 0), (R.ebp >>> 0), 32)) | 0; // 51f4be: add esi, ebp
        R.logic(((R.eax >>> 0) & 0xff) & 0x10, 8); // 51f4c0: test al, 0x10
        R.m.w16(((R.esp + 0x14) | 0) >>> 0, ((R.ebp >>> 0) & 0xffff)); // 51f4c2: mov word ptr [esp + 0x14], bp
        if (R.zf) { pc = 0x51f57d; continue; } // 51f4c7: je 0x51f57d
        pc = 0x51f4cd; continue;
      case 0x51f4cd:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 51f4cd: mov al, byte ptr [ecx + 0x14]
        R.sub(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 51f4d0: cmp al, bl
        if (R.cLE) { pc = 0x51f4d8; continue; } // 51f4d2: jle 0x51f4d8
        pc = 0x51f4d4; continue;
      case 0x51f4d4:
        R.ebx = ((R.ebx & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 51f4d4: mov bl, 1
        pc = 0x51f4fd; continue; // 51f4d6: jmp 0x51f4fd
      case 0x51f4d8:
        if (!R.cL) { pc = 0x51f4de; continue; } // 51f4d8: jge 0x51f4de
        pc = 0x51f4da; continue;
      case 0x51f4da:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 51f4da: xor bl, bl
        pc = 0x51f4fd; continue; // 51f4dc: jmp 0x51f4fd
      case 0x51f4de:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 51f4de: mov al, byte ptr [ecx + 0x18]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 51f4e1: mov dl, byte ptr [ecx + 0x19]
        R.sub(((R.eax >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8); // 51f4e4: cmp al, dl
        if (R.cLE) { pc = 0x51f4ec; continue; } // 51f4e6: jle 0x51f4ec
        pc = 0x51f4e8; continue;
      case 0x51f4e8:
        R.ebx = ((R.ebx & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 51f4e8: mov bl, 1
        pc = 0x51f4fd; continue; // 51f4ea: jmp 0x51f4fd
      case 0x51f4ec:
        if (!R.cL) { pc = 0x51f4f2; continue; } // 51f4ec: jge 0x51f4f2
        pc = 0x51f4ee; continue;
      case 0x51f4ee:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 51f4ee: xor bl, bl
        pc = 0x51f4fd; continue; // 51f4f0: jmp 0x51f4fd
      case 0x51f4f2:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x1a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 51f4f2: mov dl, byte ptr [ecx + 0x1a]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x1b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 51f4f5: mov al, byte ptr [ecx + 0x1b]
        R.sub(((R.edx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 51f4f8: cmp dl, al
        R.ebx = ((R.ebx & 0xffffff00) | (((!R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 51f4fa: setg bl
        pc = 0x51f4fd; continue;
      case 0x51f4fd:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x1f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 51f4fd: mov al, byte ptr [ecx + 0x1f]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x1e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 51f500: mov dl, byte ptr [ecx + 0x1e]
        R.sub(((R.edx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 51f503: cmp dl, al
        if (R.cLE) { pc = 0x51f50b; continue; } // 51f505: jle 0x51f50b
        pc = 0x51f507; continue;
      case 0x51f507:
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 51f507: mov al, 1
        pc = 0x51f530; continue; // 51f509: jmp 0x51f530
      case 0x51f50b:
        if (!R.cL) { pc = 0x51f511; continue; } // 51f50b: jge 0x51f511
        pc = 0x51f50d; continue;
      case 0x51f50d:
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 51f50d: xor al, al
        pc = 0x51f530; continue; // 51f50f: jmp 0x51f530
      case 0x51f511:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x22) | 0) >>> 0)) & 0xff) << 0)) | 0; // 51f511: mov al, byte ptr [ecx + 0x22]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x23) | 0) >>> 0)) & 0xff) << 0)) | 0; // 51f514: mov dl, byte ptr [ecx + 0x23]
        R.sub(((R.eax >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8); // 51f517: cmp al, dl
        if (R.cLE) { pc = 0x51f51f; continue; } // 51f519: jle 0x51f51f
        pc = 0x51f51b; continue;
      case 0x51f51b:
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 51f51b: mov al, 1
        pc = 0x51f530; continue; // 51f51d: jmp 0x51f530
      case 0x51f51f:
        if (!R.cL) { pc = 0x51f525; continue; } // 51f51f: jge 0x51f525
        pc = 0x51f521; continue;
      case 0x51f521:
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 51f521: xor al, al
        pc = 0x51f530; continue; // 51f523: jmp 0x51f530
      case 0x51f525:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x24) | 0) >>> 0)) & 0xff) << 0)) | 0; // 51f525: mov al, byte ptr [ecx + 0x24]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x25) | 0) >>> 0)) & 0xff) << 0)) | 0; // 51f528: mov dl, byte ptr [ecx + 0x25]
        R.sub(((R.eax >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8); // 51f52b: cmp al, dl
        R.eax = ((R.eax & 0xffffff00) | (((!R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 51f52d: setg al
        pc = 0x51f530; continue;
      case 0x51f530:
        R.sub(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 51f530: cmp bl, al
        if (!R.zf) { pc = 0x51f54e; continue; } // 51f532: jne 0x51f54e
        pc = 0x51f534; continue;
      case 0x51f534:
        R.m.w8(((R.edi + 0x3d) | 0) >>> 0, 0x1); // 51f534: mov byte ptr [edi + 0x3d], 1
        R.m.w8(((R.edi + 0x3e) | 0) >>> 0, 0x1); // 51f538: mov byte ptr [edi + 0x3e], 1
        R.edi = (R.pop()) | 0; // 51f53c: pop edi
        R.esi = (R.pop()) | 0; // 51f53d: pop esi
        R.ebp = (R.pop()) | 0; // 51f53e: pop ebp
        R.eax = (0x4) | 0; // 51f53f: mov eax, 4
        R.ebx = (R.pop()) | 0; // 51f544: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x208, 32)) | 0; // 51f545: add esp, 0x208
        return R.ret(2); // 51f54b: ret 8
      case 0x51f54e:
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 51f54e: test bl, bl
        if (R.zf) { pc = 0x51f567; continue; } // 51f550: je 0x51f567
        pc = 0x51f552; continue;
      case 0x51f552:
        R.eax = (0x2) | 0; // 51f552: mov eax, 2
        R.m.w8(((R.edi + 0x3e) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 51f557: mov byte ptr [edi + 0x3e], al
        R.edi = (R.pop()) | 0; // 51f55a: pop edi
        R.esi = (R.pop()) | 0; // 51f55b: pop esi
        R.ebp = (R.pop()) | 0; // 51f55c: pop ebp
        R.ebx = (R.pop()) | 0; // 51f55d: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x208, 32)) | 0; // 51f55e: add esp, 0x208
        return R.ret(2); // 51f564: ret 8
      case 0x51f567:
        R.m.w8(((R.edi + 0x3d) | 0) >>> 0, 0x2); // 51f567: mov byte ptr [edi + 0x3d], 2
        R.edi = (R.pop()) | 0; // 51f56b: pop edi
        R.esi = (R.pop()) | 0; // 51f56c: pop esi
        R.ebp = (R.pop()) | 0; // 51f56d: pop ebp
        R.eax = (0x1) | 0; // 51f56e: mov eax, 1
        R.ebx = (R.pop()) | 0; // 51f573: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x208, 32)) | 0; // 51f574: add esp, 0x208
        return R.ret(2); // 51f57a: ret 8
      case 0x51f57d:
        R.eax = (R.logic((R.eax >>> 0) & 0x2000, 32)) | 0; // 51f57d: and eax, 0x2000
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 51f582: test ax, ax
        if (R.zf) { pc = 0x51f621; continue; } // 51f585: je 0x51f621
        pc = 0x51f58b; continue;
      case 0x51f58b:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x43) | 0) >>> 0)) & 0xff) << 0)) | 0; // 51f58b: mov al, byte ptr [edi + 0x43]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 51f58e: mov cl, byte ptr [edi + 0x44]
        R.sub(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 51f591: cmp al, cl
        if (R.cLE) { pc = 0x51f59b; continue; } // 51f593: jle 0x51f59b
        pc = 0x51f595; continue;
      case 0x51f595:
        R.m.w8(((R.edi + 0x3d) | 0) >>> 0, R.add(R.m.u8(((R.edi + 0x3d) | 0) >>> 0), 0xfd, 8)); // 51f595: add byte ptr [edi + 0x3d], 0xfd
        pc = 0x51f5e6; continue; // 51f599: jmp 0x51f5e6
      case 0x51f59b:
        if (!R.cL) { pc = 0x51f5a4; continue; } // 51f59b: jge 0x51f5a4
        pc = 0x51f59d; continue;
      case 0x51f59d:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x3e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 51f59d: mov al, byte ptr [edi + 0x3e]
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0xfd, 8)) & 0xff) << 0)) | 0; // 51f5a0: add al, 0xfd
        pc = 0x51f5e3; continue; // 51f5a2: jmp 0x51f5e3
      case 0x51f5a4:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x47) | 0) >>> 0)) & 0xff) << 0)) | 0; // 51f5a4: mov al, byte ptr [edi + 0x47]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x48) | 0) >>> 0)) & 0xff) << 0)) | 0; // 51f5a7: mov cl, byte ptr [edi + 0x48]
        R.sub(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 51f5aa: cmp al, cl
        if (R.cLE) { pc = 0x51f5b4; continue; } // 51f5ac: jle 0x51f5b4
        pc = 0x51f5ae; continue;
      case 0x51f5ae:
        R.m.w8(((R.edi + 0x3d) | 0) >>> 0, R.add(R.m.u8(((R.edi + 0x3d) | 0) >>> 0), 0xfd, 8)); // 51f5ae: add byte ptr [edi + 0x3d], 0xfd
        pc = 0x51f5e6; continue; // 51f5b2: jmp 0x51f5e6
      case 0x51f5b4:
        if (!R.cL) { pc = 0x51f5bd; continue; } // 51f5b4: jge 0x51f5bd
        pc = 0x51f5b6; continue;
      case 0x51f5b6:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x3e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 51f5b6: mov al, byte ptr [edi + 0x3e]
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0xfd, 8)) & 0xff) << 0)) | 0; // 51f5b9: add al, 0xfd
        pc = 0x51f5e3; continue; // 51f5bb: jmp 0x51f5e3
      case 0x51f5bd:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x49) | 0) >>> 0)) & 0xff) << 0)) | 0; // 51f5bd: mov al, byte ptr [edi + 0x49]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x4a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 51f5c0: mov cl, byte ptr [edi + 0x4a]
        R.sub(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 51f5c3: cmp al, cl
        if (R.cLE) { pc = 0x51f5cd; continue; } // 51f5c5: jle 0x51f5cd
        pc = 0x51f5c7; continue;
      case 0x51f5c7:
        R.m.w8(((R.edi + 0x3d) | 0) >>> 0, R.add(R.m.u8(((R.edi + 0x3d) | 0) >>> 0), 0xfd, 8)); // 51f5c7: add byte ptr [edi + 0x3d], 0xfd
        pc = 0x51f5e6; continue; // 51f5cb: jmp 0x51f5e6
      case 0x51f5cd:
        if (!R.cL) { pc = 0x51f5d6; continue; } // 51f5cd: jge 0x51f5d6
        pc = 0x51f5cf; continue;
      case 0x51f5cf:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x3e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 51f5cf: mov al, byte ptr [edi + 0x3e]
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0xfd, 8)) & 0xff) << 0)) | 0; // 51f5d2: add al, 0xfd
        pc = 0x51f5e3; continue; // 51f5d4: jmp 0x51f5e3
      case 0x51f5d6:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x3d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 51f5d6: mov cl, byte ptr [edi + 0x3d]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x3e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 51f5d9: mov al, byte ptr [edi + 0x3e]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), -1, 8)) & 0xff) << 0)) | 0; // 51f5dc: dec cl
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), -1, 8)) & 0xff) << 0)) | 0; // 51f5de: dec al
        R.m.w8(((R.edi + 0x3d) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 51f5e0: mov byte ptr [edi + 0x3d], cl
        pc = 0x51f5e3; continue;
      case 0x51f5e3:
        R.m.w8(((R.edi + 0x3e) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 51f5e3: mov byte ptr [edi + 0x3e], al
        pc = 0x51f5e6; continue;
      case 0x51f5e6:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x3d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 51f5e6: mov cl, byte ptr [edi + 0x3d]
        R.eax = ((R.eax & 0xffffff00) | (((0xfb) & 0xff) << 0)) | 0; // 51f5e9: mov al, 0xfb
        R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 51f5eb: cmp cl, al
        if (!R.cL) { pc = 0x51f601; continue; } // 51f5ed: jge 0x51f601
        pc = 0x51f5ef; continue;
      case 0x51f5ef:
        R.edi = (R.pop()) | 0; // 51f5ef: pop edi
        R.esi = (R.pop()) | 0; // 51f5f0: pop esi
        R.ebp = (R.pop()) | 0; // 51f5f1: pop ebp
        R.eax = (0x1) | 0; // 51f5f2: mov eax, 1
        R.ebx = (R.pop()) | 0; // 51f5f7: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x208, 32)) | 0; // 51f5f8: add esp, 0x208
        return R.ret(2); // 51f5fe: ret 8
      case 0x51f601:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.edi + 0x3e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 51f601: mov bl, byte ptr [edi + 0x3e]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 51f604: xor ecx, ecx
        R.sub(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 51f606: cmp bl, al
        R.edi = (R.pop()) | 0; // 51f608: pop edi
        R.ecx = ((R.ecx & 0xffffff00) | (((!R.cL ? 1 : 0) & 0xff) << 0)) | 0; // 51f609: setge cl
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 51f60c: dec ecx
        R.esi = (R.pop()) | 0; // 51f60d: pop esi
        R.ecx = (R.logic((R.ecx >>> 0) & 0xfffffffe, 32)) | 0; // 51f60e: and ecx, 0xfffffffe
        R.ebp = (R.pop()) | 0; // 51f611: pop ebp
        R.ecx = (R.add((R.ecx >>> 0), 0x4, 32)) | 0; // 51f612: add ecx, 4
        R.ebx = (R.pop()) | 0; // 51f615: pop ebx
        R.eax = ((R.ecx >>> 0)) | 0; // 51f616: mov eax, ecx
        R.esp = (R.add((R.esp >>> 0), 0x208, 32)) | 0; // 51f618: add esp, 0x208
        return R.ret(2); // 51f61e: ret 8
      case 0x51f621:
        R.sub(((R.edx >>> 0) & 0xffff), ((R.esi >>> 0) & 0xffff), 16); // 51f621: cmp dx, si
        if (R.cLE) { pc = 0x51f638; continue; } // 51f624: jle 0x51f638
        pc = 0x51f626; continue;
      case 0x51f626:
        R.edi = (R.pop()) | 0; // 51f626: pop edi
        R.esi = (R.pop()) | 0; // 51f627: pop esi
        R.ebp = (R.pop()) | 0; // 51f628: pop ebp
        R.eax = (0x2) | 0; // 51f629: mov eax, 2
        R.ebx = (R.pop()) | 0; // 51f62e: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x208, 32)) | 0; // 51f62f: add esp, 0x208
        return R.ret(2); // 51f635: ret 8
      case 0x51f638:
        if (!R.cL) { pc = 0x51f64c; continue; } // 51f638: jge 0x51f64c
        pc = 0x51f63a; continue;
      case 0x51f63a:
        R.edi = (R.pop()) | 0; // 51f63a: pop edi
        R.esi = (R.pop()) | 0; // 51f63b: pop esi
        R.ebp = (R.pop()) | 0; // 51f63c: pop ebp
        R.eax = (0x1) | 0; // 51f63d: mov eax, 1
        R.ebx = (R.pop()) | 0; // 51f642: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x208, 32)) | 0; // 51f643: add esp, 0x208
        return R.ret(2); // 51f649: ret 8
      case 0x51f64c:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 51f64c: mov eax, dword ptr [esp + 0x10]
        R.edx = ((R.eax >>> 0)) | 0; // 51f650: mov edx, eax
        R.edx = (R.logic((R.edx >>> 0) & 0x800, 32)) | 0; // 51f652: and edx, 0x800
        R.logic(((R.edx >>> 0) & 0xffff) & ((R.edx >>> 0) & 0xffff), 16); // 51f658: test dx, dx
        if (R.zf) { pc = 0x51f673; continue; } // 51f65b: je 0x51f673
        pc = 0x51f65d; continue;
      case 0x51f65d:
        R.m.w8(((R.edi + 0x3d) | 0) >>> 0, 0x8); // 51f65d: mov byte ptr [edi + 0x3d], 8
        R.edi = (R.pop()) | 0; // 51f661: pop edi
        R.esi = (R.pop()) | 0; // 51f662: pop esi
        R.ebp = (R.pop()) | 0; // 51f663: pop ebp
        R.eax = (0x1) | 0; // 51f664: mov eax, 1
        R.ebx = (R.pop()) | 0; // 51f669: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x208, 32)) | 0; // 51f66a: add esp, 0x208
        return R.ret(2); // 51f670: ret 8
      case 0x51f673:
        R.edx = ((R.eax >>> 0)) | 0; // 51f673: mov edx, eax
        R.edx = (R.logic((R.edx >>> 0) & 0x1000, 32)) | 0; // 51f675: and edx, 0x1000
        R.logic(((R.edx >>> 0) & 0xffff) & ((R.edx >>> 0) & 0xffff), 16); // 51f67b: test dx, dx
        if (R.zf) { pc = 0x51f696; continue; } // 51f67e: je 0x51f696
        pc = 0x51f680; continue;
      case 0x51f680:
        R.m.w8(((R.edi + 0x3e) | 0) >>> 0, 0x8); // 51f680: mov byte ptr [edi + 0x3e], 8
        R.edi = (R.pop()) | 0; // 51f684: pop edi
        R.esi = (R.pop()) | 0; // 51f685: pop esi
        R.ebp = (R.pop()) | 0; // 51f686: pop ebp
        R.eax = (0x2) | 0; // 51f687: mov eax, 2
        R.ebx = (R.pop()) | 0; // 51f68c: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x208, 32)) | 0; // 51f68d: add esp, 0x208
        return R.ret(2); // 51f693: ret 8
      case 0x51f696:
        R.logic(((R.eax >>> 0) & 0xff) & 0x2, 8); // 51f696: test al, 2
        if (R.zf) { pc = 0x51f74c; continue; } // 51f698: je 0x51f74c
        pc = 0x51f69e; continue;
      case 0x51f69e:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x22) | 0) >>> 0)) & 0xff) << 0)) | 0; // 51f69e: mov dl, byte ptr [ecx + 0x22]
        R.sub(((R.edx >>> 0) & 0xff), 0xff, 8); // 51f6a1: cmp dl, 0xff
        if (R.zf) { pc = 0x51f74c; continue; } // 51f6a4: je 0x51f74c
        pc = 0x51f6aa; continue;
      case 0x51f6aa:
        R.eax = (R.logic((R.eax >>> 0) & 0x4000, 32)) | 0; // 51f6aa: and eax, 0x4000
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 51f6af: test ax, ax
        if (R.zf) { pc = 0x51f702; continue; } // 51f6b2: je 0x51f702
        pc = 0x51f6b4; continue;
      case 0x51f6b4:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x23) | 0) >>> 0)) & 0xff) << 0)) | 0; // 51f6b4: mov al, byte ptr [ecx + 0x23]
        R.ebp = (((R.m.u8(((R.ecx + 0x14) | 0) >>> 0)) << 24 >> 24)) | 0; // 51f6b7: movsx ebp, byte ptr [ecx + 0x14]
        R.edx = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 51f6bb: movsx edx, dl
        R.esi = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 51f6be: movsx esi, bl
        R.edx = (R.add((R.edx >>> 0), (R.esi >>> 0), 32)) | 0; // 51f6c1: add edx, esi
        R.esi = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 51f6c3: movsx esi, al
        R.esi = (R.add((R.esi >>> 0), (R.ebp >>> 0), 32)) | 0; // 51f6c6: add esi, ebp
        R.sub((R.edx >>> 0), (R.esi >>> 0), 32); // 51f6c8: cmp edx, esi
        if (!R.zf) { pc = 0x51f6fe; continue; } // 51f6ca: jne 0x51f6fe
        pc = 0x51f6cc; continue;
      case 0x51f6cc:
        R.sub(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 51f6cc: cmp al, bl
        if (R.cLE) { pc = 0x51f6e6; continue; } // 51f6ce: jle 0x51f6e6
        pc = 0x51f6d0; continue;
      case 0x51f6d0:
        R.m.w8(((R.edi + 0x3e) | 0) >>> 0, 0x6); // 51f6d0: mov byte ptr [edi + 0x3e], 6
        R.edi = (R.pop()) | 0; // 51f6d4: pop edi
        R.esi = (R.pop()) | 0; // 51f6d5: pop esi
        R.ebp = (R.pop()) | 0; // 51f6d6: pop ebp
        R.eax = (0x2) | 0; // 51f6d7: mov eax, 2
        R.ebx = (R.pop()) | 0; // 51f6dc: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x208, 32)) | 0; // 51f6dd: add esp, 0x208
        return R.ret(2); // 51f6e3: ret 8
      case 0x51f6e6:
        if (!R.cL) { pc = 0x51f6fe; continue; } // 51f6e6: jge 0x51f6fe
        pc = 0x51f6e8; continue;
      case 0x51f6e8:
        R.m.w8(((R.edi + 0x3d) | 0) >>> 0, 0x6); // 51f6e8: mov byte ptr [edi + 0x3d], 6
        R.edi = (R.pop()) | 0; // 51f6ec: pop edi
        R.esi = (R.pop()) | 0; // 51f6ed: pop esi
        R.ebp = (R.pop()) | 0; // 51f6ee: pop ebp
        R.eax = (0x1) | 0; // 51f6ef: mov eax, 1
        R.ebx = (R.pop()) | 0; // 51f6f4: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x208, 32)) | 0; // 51f6f5: add esp, 0x208
        return R.ret(2); // 51f6fb: ret 8
      case 0x51f6fe:
        R.ebp = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 51f6fe: mov ebp, dword ptr [esp + 0x14]
        pc = 0x51f702; continue;
      case 0x51f702:
        R.eax = (((R.m.u8(((R.ecx + 0x23) | 0) >>> 0)) << 24 >> 24)) | 0; // 51f702: movsx eax, byte ptr [ecx + 0x23]
        R.edx = (((R.m.u8(((R.ecx + 0x1f) | 0) >>> 0)) << 24 >> 24)) | 0; // 51f706: movsx edx, byte ptr [ecx + 0x1f]
        R.esi = (((R.m.u8(((R.ecx + 0x22) | 0) >>> 0)) << 24 >> 24)) | 0; // 51f70a: movsx esi, byte ptr [ecx + 0x22]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 51f70e: sub eax, edx
        R.edx = (((R.m.u8(((R.ecx + 0x1e) | 0) >>> 0)) << 24 >> 24)) | 0; // 51f710: movsx edx, byte ptr [ecx + 0x1e]
        R.esi = (R.sub((R.esi >>> 0), (R.edx >>> 0), 32)) | 0; // 51f714: sub esi, edx
        R.sub((R.esi >>> 0), (R.eax >>> 0), 32); // 51f716: cmp esi, eax
        if (R.cLE) { pc = 0x51f730; continue; } // 51f718: jle 0x51f730
        pc = 0x51f71a; continue;
      case 0x51f71a:
        R.m.w8(((R.edi + 0x3d) | 0) >>> 0, 0x3); // 51f71a: mov byte ptr [edi + 0x3d], 3
        R.edi = (R.pop()) | 0; // 51f71e: pop edi
        R.esi = (R.pop()) | 0; // 51f71f: pop esi
        R.ebp = (R.pop()) | 0; // 51f720: pop ebp
        R.eax = (0x1) | 0; // 51f721: mov eax, 1
        R.ebx = (R.pop()) | 0; // 51f726: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x208, 32)) | 0; // 51f727: add esp, 0x208
        return R.ret(2); // 51f72d: ret 8
      case 0x51f730:
        if (!R.cL) { pc = 0x51f748; continue; } // 51f730: jge 0x51f748
        pc = 0x51f732; continue;
      case 0x51f732:
        R.m.w8(((R.edi + 0x3e) | 0) >>> 0, 0x3); // 51f732: mov byte ptr [edi + 0x3e], 3
        R.edi = (R.pop()) | 0; // 51f736: pop edi
        R.esi = (R.pop()) | 0; // 51f737: pop esi
        R.ebp = (R.pop()) | 0; // 51f738: pop ebp
        R.eax = (0x2) | 0; // 51f739: mov eax, 2
        R.ebx = (R.pop()) | 0; // 51f73e: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x208, 32)) | 0; // 51f73f: add esp, 0x208
        return R.ret(2); // 51f745: ret 8
      case 0x51f748:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 51f748: mov eax, dword ptr [esp + 0x10]
        pc = 0x51f74c; continue;
      case 0x51f74c:
        R.ebx = (0x4) | 0; // 51f74c: mov ebx, 4
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 51f751: test bl, al
        if (!R.zf) { pc = 0x51f79e; continue; } // 51f753: jne 0x51f79e
        pc = 0x51f755; continue;
      case 0x51f755:
        R.edx = ((R.eax >>> 0)) | 0; // 51f755: mov edx, eax
        R.edx = (R.logic((R.edx >>> 0) & 0x4000, 32)) | 0; // 51f757: and edx, 0x4000
        R.logic(((R.edx >>> 0) & 0xffff) & ((R.edx >>> 0) & 0xffff), 16); // 51f75d: test dx, dx
        if (!R.zf) { pc = 0x51f79e; continue; } // 51f760: jne 0x51f79e
        pc = 0x51f762; continue;
      case 0x51f762:
        R.eax = ((R.eax & 0xffff0000) | (((((R.m.u8(((R.ecx + 0x1f) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 51f762: movsx ax, byte ptr [ecx + 0x1f]
        R.sub(((R.ebp >>> 0) & 0xffff), ((R.eax >>> 0) & 0xffff), 16); // 51f767: cmp bp, ax
        if (!R.cL) { pc = 0x51f782; continue; } // 51f76a: jge 0x51f782
        pc = 0x51f76c; continue;
      case 0x51f76c:
        R.m.w8(((R.edi + 0x3e) | 0) >>> 0, 0x6); // 51f76c: mov byte ptr [edi + 0x3e], 6
        R.edi = (R.pop()) | 0; // 51f770: pop edi
        R.esi = (R.pop()) | 0; // 51f771: pop esi
        R.ebp = (R.pop()) | 0; // 51f772: pop ebp
        R.eax = (0x2) | 0; // 51f773: mov eax, 2
        R.ebx = (R.pop()) | 0; // 51f778: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x208, 32)) | 0; // 51f779: add esp, 0x208
        return R.ret(2); // 51f77f: ret 8
      case 0x51f782:
        if (R.cLE) { pc = 0x51f79a; continue; } // 51f782: jle 0x51f79a
        pc = 0x51f784; continue;
      case 0x51f784:
        R.m.w8(((R.edi + 0x3d) | 0) >>> 0, 0x6); // 51f784: mov byte ptr [edi + 0x3d], 6
        R.edi = (R.pop()) | 0; // 51f788: pop edi
        R.esi = (R.pop()) | 0; // 51f789: pop esi
        R.ebp = (R.pop()) | 0; // 51f78a: pop ebp
        R.eax = (0x1) | 0; // 51f78b: mov eax, 1
        R.ebx = (R.pop()) | 0; // 51f790: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x208, 32)) | 0; // 51f791: add esp, 0x208
        return R.ret(2); // 51f797: ret 8
      case 0x51f79a:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 51f79a: mov eax, dword ptr [esp + 0x10]
        pc = 0x51f79e; continue;
      case 0x51f79e:
        R.logic(((R.eax >>> 0) & 0xff) & 0x21, 8); // 51f79e: test al, 0x21
        if (R.zf) { pc = 0x51f875; continue; } // 51f7a0: je 0x51f875
        pc = 0x51f7a6; continue;
      case 0x51f7a6:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x24) | 0) >>> 0)) & 0xff) << 0)) | 0; // 51f7a6: mov al, byte ptr [ecx + 0x24]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x25) | 0) >>> 0)) & 0xff) << 0)) | 0; // 51f7a9: mov cl, byte ptr [ecx + 0x25]
        R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 51f7ac: cmp cl, al
        if (!R.cL) { pc = 0x51f7de; continue; } // 51f7ae: jge 0x51f7de
        pc = 0x51f7b0; continue;
      case 0x51f7b0:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x10) | 0) >>> 0)) & 0xff) << 0)) | 0; // 51f7b0: mov cl, byte ptr [esp + 0x10]
        R.eax = (0x1) | 0; // 51f7b4: mov eax, 1
        R.logic(((R.eax >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 51f7b9: test al, cl
        if (R.zf) { pc = 0x51f7cd; continue; } // 51f7bb: je 0x51f7cd
        pc = 0x51f7bd; continue;
      case 0x51f7bd:
        R.m.w8(((R.edi + 0x3d) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 51f7bd: mov byte ptr [edi + 0x3d], bl
        R.edi = (R.pop()) | 0; // 51f7c0: pop edi
        R.esi = (R.pop()) | 0; // 51f7c1: pop esi
        R.ebp = (R.pop()) | 0; // 51f7c2: pop ebp
        R.ebx = (R.pop()) | 0; // 51f7c3: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x208, 32)) | 0; // 51f7c4: add esp, 0x208
        return R.ret(2); // 51f7ca: ret 8
      case 0x51f7cd:
        R.m.w8(((R.edi + 0x3d) | 0) >>> 0, 0x5); // 51f7cd: mov byte ptr [edi + 0x3d], 5
        R.edi = (R.pop()) | 0; // 51f7d1: pop edi
        R.esi = (R.pop()) | 0; // 51f7d2: pop esi
        R.ebp = (R.pop()) | 0; // 51f7d3: pop ebp
        R.ebx = (R.pop()) | 0; // 51f7d4: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x208, 32)) | 0; // 51f7d5: add esp, 0x208
        return R.ret(2); // 51f7db: ret 8
      case 0x51f7de:
        if (R.cLE) { pc = 0x51f812; continue; } // 51f7de: jle 0x51f812
        pc = 0x51f7e0; continue;
      case 0x51f7e0:
        R.logic(R.m.u8(((R.esp + 0x10) | 0) >>> 0) & 0x1, 8); // 51f7e0: test byte ptr [esp + 0x10], 1
        if (R.zf) { pc = 0x51f7fc; continue; } // 51f7e5: je 0x51f7fc
        pc = 0x51f7e7; continue;
      case 0x51f7e7:
        R.m.w8(((R.edi + 0x3e) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 51f7e7: mov byte ptr [edi + 0x3e], bl
        R.edi = (R.pop()) | 0; // 51f7ea: pop edi
        R.esi = (R.pop()) | 0; // 51f7eb: pop esi
        R.ebp = (R.pop()) | 0; // 51f7ec: pop ebp
        R.eax = (0x2) | 0; // 51f7ed: mov eax, 2
        R.ebx = (R.pop()) | 0; // 51f7f2: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x208, 32)) | 0; // 51f7f3: add esp, 0x208
        return R.ret(2); // 51f7f9: ret 8
      case 0x51f7fc:
        R.m.w8(((R.edi + 0x3e) | 0) >>> 0, 0x5); // 51f7fc: mov byte ptr [edi + 0x3e], 5
        R.edi = (R.pop()) | 0; // 51f800: pop edi
        R.esi = (R.pop()) | 0; // 51f801: pop esi
        R.ebp = (R.pop()) | 0; // 51f802: pop ebp
        R.eax = (0x2) | 0; // 51f803: mov eax, 2
        R.ebx = (R.pop()) | 0; // 51f808: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x208, 32)) | 0; // 51f809: add esp, 0x208
        return R.ret(2); // 51f80f: ret 8
      case 0x51f812:
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 51f812: lea eax, [esp + 0x18]
        R.ecx = (((R.esp + 0x118) | 0)) | 0; // 51f816: lea ecx, [esp + 0x118]
        R.push((R.eax >>> 0)); // 51f81d: push eax
        R.push((R.ecx >>> 0)); // 51f81e: push ecx
        R.push(0x0); // 51f81f: push 0
        R.push(0x0); // 51f821: push 0
        R.push(0x9b55ac); // 51f823: push 0x9b55ac
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 51f828: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 51f82d: add esp, 0x14
        R.edx = (((R.esp + 0x18) | 0)) | 0; // 51f830: lea edx, [esp + 0x18]
        R.eax = (((R.esp + 0x118) | 0)) | 0; // 51f834: lea eax, [esp + 0x118]
        R.push(0x11d1); // 51f83b: push 0x11d1
        R.push((R.edx >>> 0)); // 51f840: push edx
        R.push((R.eax >>> 0)); // 51f841: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 51f842: call 0x90d130
        R.push((R.eax >>> 0)); // 51f847: push eax
        R.push(0x9870e8); // 51f848: push 0x9870e8
        R.push(0xae24d0); // 51f84d: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 51f852: call 0x944c9f
        R.push(0x0); // 51f857: push 0
        R.push(0xae24d0); // 51f859: push 0xae24d0
        R.push(0x9870e0); // 51f85e: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 51f863: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 51f868: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 51f86b: mov dword ptr [0xb67a34], 0
        pc = 0x51f875; continue;
      case 0x51f875:
        R.edi = (R.pop()) | 0; // 51f875: pop edi
        R.esi = (R.pop()) | 0; // 51f876: pop esi
        R.eax = ((R.ebx >>> 0)) | 0; // 51f877: mov eax, ebx
        R.ebp = (R.pop()) | 0; // 51f879: pop ebp
        R.ebx = (R.pop()) | 0; // 51f87a: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x208, 32)) | 0; // 51f87b: add esp, 0x208
        return R.ret(2); // 51f881: ret 8
      default: throw new Error(`f_51f2f0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
