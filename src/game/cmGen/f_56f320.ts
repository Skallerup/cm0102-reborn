// 0x56f320 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 521e60=0, 521eb0=0, 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t, 944e46=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_56f320(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x56f320;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x56f320:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 56f320: mov al, byte ptr [esp + 4]
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 56f324: sub esp, 0x200
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 56f32a: cmp al, 0xff
        R.push((R.ebx >>> 0)); // 56f32c: push ebx
        R.push((R.esi >>> 0)); // 56f32d: push esi
        R.push((R.edi >>> 0)); // 56f32e: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 56f32f: mov edi, ecx
        if (!R.zf) { pc = 0x56f3cb; continue; } // 56f331: jne 0x56f3cb
        pc = 0x56f337; continue;
      case 0x56f337:
        R.eax = (R.m.u32(((R.esp + 0x21c) | 0) >>> 0)) | 0; // 56f337: mov eax, dword ptr [esp + 0x21c]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 56f33e: xor ebx, ebx
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 56f340: cmp eax, ebx
        if (R.zf) { pc = 0x56f346; continue; } // 56f342: je 0x56f346
        pc = 0x56f344; continue;
      case 0x56f344:
        R.m.w32(((R.eax) | 0) >>> 0, (R.ebx >>> 0)); // 56f344: mov dword ptr [eax], ebx
        pc = 0x56f346; continue;
      case 0x56f346:
        R.eax = (R.m.u32(((R.esp + 0x214) | 0) >>> 0)) | 0; // 56f346: mov eax, dword ptr [esp + 0x214]
        R.ecx = (R.m.u32(((R.esp + 0x218) | 0) >>> 0)) | 0; // 56f34d: mov ecx, dword ptr [esp + 0x218]
        R.push(0x3a8); // 56f354: push 0x3a8
        R.m.w16(((R.eax) | 0) >>> 0, 0x9); // 56f359: mov word ptr [eax], 9
        R.m.w16(((R.ecx) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 56f35e: mov word ptr [ecx], bx
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 56f361: call 0x944e46
        R.esi = ((R.eax >>> 0)) | 0; // 56f366: mov esi, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 56f368: add esp, 4
        R.sub((R.esi >>> 0), (R.ebx >>> 0), 32); // 56f36b: cmp esi, ebx
        if (!R.zf) { pc = 0x56f3d9; continue; } // 56f36d: jne 0x56f3d9
        pc = 0x56f36f; continue;
      case 0x56f36f:
        R.edx = (((R.esp + 0xc) | 0)) | 0; // 56f36f: lea edx, [esp + 0xc]
        R.eax = (((R.esp + 0x10c) | 0)) | 0; // 56f373: lea eax, [esp + 0x10c]
        R.push((R.edx >>> 0)); // 56f37a: push edx
        R.push((R.eax >>> 0)); // 56f37b: push eax
        R.push((R.ebx >>> 0)); // 56f37c: push ebx
        R.push((R.ebx >>> 0)); // 56f37d: push ebx
        R.push(0x9c42cc); // 56f37e: push 0x9c42cc
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 56f383: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 56f388: add esp, 0x14
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 56f38b: lea ecx, [esp + 0xc]
        R.edx = (((R.esp + 0x10c) | 0)) | 0; // 56f38f: lea edx, [esp + 0x10c]
        R.push(0xb6); // 56f396: push 0xb6
        R.push((R.ecx >>> 0)); // 56f39b: push ecx
        R.push((R.edx >>> 0)); // 56f39c: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 56f39d: call 0x90d130
        R.push((R.eax >>> 0)); // 56f3a2: push eax
        R.push(0x9870e8); // 56f3a3: push 0x9870e8
        R.push(0xae24d0); // 56f3a8: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 56f3ad: call 0x944c9f
        R.push((R.ebx >>> 0)); // 56f3b2: push ebx
        R.push(0xae24d0); // 56f3b3: push 0xae24d0
        R.push(0x9870e0); // 56f3b8: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 56f3bd: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 56f3c2: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 56f3c5: mov dword ptr [0xb67a34], ebx
        pc = 0x56f3cb; continue;
      case 0x56f3cb:
        R.edi = (R.pop()) | 0; // 56f3cb: pop edi
        R.esi = (R.pop()) | 0; // 56f3cc: pop esi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 56f3cd: xor eax, eax
        R.ebx = (R.pop()) | 0; // 56f3cf: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 56f3d0: add esp, 0x200
        return R.ret(4); // 56f3d6: ret 0x10
      case 0x56f3d9:
        R.eax = (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 56f3d9: movsx eax, word ptr [edi + 0x40]
        R.push((R.ebp >>> 0)); // 56f3dd: push ebp
        R.push((R.eax >>> 0)); // 56f3de: push eax
        R.push(0x5); // 56f3df: push 5
        R.push((R.ebx >>> 0)); // 56f3e1: push ebx
        R.push(0x9); // 56f3e2: push 9
        R.push(0x9); // 56f3e4: push 9
        R.push((R.ebx >>> 0)); // 56f3e6: push ebx
        R.push((R.esi >>> 0)); // 56f3e7: push esi
        R.call(0x521e60, { n: 0, thisEcx: false, calleeClean: false }); // 56f3e8: call 0x521e60
        R.ecx = (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 56f3ed: movsx ecx, word ptr [edi + 0x40]
        R.push((R.ebx >>> 0)); // 56f3f1: push ebx
        R.push((R.ecx >>> 0)); // 56f3f2: push ecx
        R.push(0x1); // 56f3f3: push 1
        R.push(0x5); // 56f3f5: push 5
        R.push((R.ebx >>> 0)); // 56f3f7: push ebx
        R.push(0x9); // 56f3f8: push 9
        R.push(0x10); // 56f3fa: push 0x10
        R.push((R.ebx >>> 0)); // 56f3fc: push ebx
        R.push((R.esi >>> 0)); // 56f3fd: push esi
        R.call(0x521eb0, { n: 0, thisEcx: false, calleeClean: false }); // 56f3fe: call 0x521eb0
        R.m.w16(((R.esi + 0x7) | 0) >>> 0, 0xdc); // 56f403: mov word ptr [esi + 7], 0xdc
        R.m.w16(((R.esi + 0x9) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 56f409: mov word ptr [esi + 9], bx
        R.m.w16(((R.esi + 0xb) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 56f40d: mov word ptr [esi + 0xb], bx
        R.m.w16(((R.esi + 0xd) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 56f411: mov word ptr [esi + 0xd], bx
        R.eax = (0x38) | 0; // 56f415: mov eax, 0x38
        R.m.w8(((R.esi + 0x17) | 0) >>> 0, 0x4); // 56f41a: mov byte ptr [esi + 0x17], 4
        R.m.w16(((R.esi + 0x18) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 56f41e: mov word ptr [esi + 0x18], ax
        R.m.w16(((R.esi + 0x1a) | 0) >>> 0, 0x1c); // 56f422: mov word ptr [esi + 0x1a], 0x1c
        R.ebp = (0x3) | 0; // 56f428: mov ebp, 3
        R.m.w16(((R.esi + 0x1c) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 56f42d: mov word ptr [esi + 0x1c], ax
        R.m.w16(((R.esi + 0xf) | 0) >>> 0, ((R.ebp >>> 0) & 0xffff)); // 56f431: mov word ptr [esi + 0xf], bp
        R.m.w32(((R.esi + 0x13) | 0) >>> 0, (R.ebx >>> 0)); // 56f435: mov dword ptr [esi + 0x13], ebx
        R.m.w16(((R.esi + 0x1e) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 56f438: mov word ptr [esi + 0x1e], bx
        R.m.w8(((R.esi + 0x20) | 0) >>> 0, 0x1); // 56f43c: mov byte ptr [esi + 0x20], 1
        R.m.w8(((R.esi + 0x21) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 56f440: mov byte ptr [esi + 0x21], bl
        R.m.w8(((R.esi + 0x22) | 0) >>> 0, 0xa); // 56f443: mov byte ptr [esi + 0x22], 0xa
        R.m.w32(((R.esi + 0x5c) | 0) >>> 0, (R.ebx >>> 0)); // 56f447: mov dword ptr [esi + 0x5c], ebx
        R.m.w32(((R.esi + 0x60) | 0) >>> 0, 0x2710); // 56f44a: mov dword ptr [esi + 0x60], 0x2710
        R.m.w32(((R.esi + 0x64) | 0) >>> 0, (R.ebx >>> 0)); // 56f451: mov dword ptr [esi + 0x64], ebx
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 56f454: add esp, 0x40
        R.edx = (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 56f457: movsx edx, word ptr [edi + 0x40]
        R.push((R.edx >>> 0)); // 56f45b: push edx
        R.push(0x6); // 56f45c: push 6
        R.push((R.ebx >>> 0)); // 56f45e: push ebx
        R.push(0x9); // 56f45f: push 9
        R.push(0x11); // 56f461: push 0x11
        R.push(0x1); // 56f463: push 1
        R.push((R.esi >>> 0)); // 56f465: push esi
        R.call(0x521e60, { n: 0, thisEcx: false, calleeClean: false }); // 56f466: call 0x521e60
        R.eax = (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 56f46b: movsx eax, word ptr [edi + 0x40]
        R.push((R.ebx >>> 0)); // 56f46f: push ebx
        R.push((R.eax >>> 0)); // 56f470: push eax
        R.push(0x1); // 56f471: push 1
        R.push(0x5); // 56f473: push 5
        R.push((R.ebx >>> 0)); // 56f475: push ebx
        R.push(0xa); // 56f476: push 0xa
        R.push(0x12); // 56f478: push 0x12
        R.push(0x1); // 56f47a: push 1
        R.push((R.esi >>> 0)); // 56f47c: push esi
        R.call(0x521eb0, { n: 0, thisEcx: false, calleeClean: false }); // 56f47d: call 0x521eb0
        R.m.w16(((R.esi + 0x6f) | 0) >>> 0, 0xa); // 56f482: mov word ptr [esi + 0x6f], 0xa
        R.m.w16(((R.esi + 0x71) | 0) >>> 0, 0x1); // 56f488: mov word ptr [esi + 0x71], 1
        R.m.w16(((R.esi + 0x73) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 56f48e: mov word ptr [esi + 0x73], bx
        R.m.w16(((R.esi + 0x75) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 56f492: mov word ptr [esi + 0x75], bx
        R.m.w8(((R.esi + 0x7f) | 0) >>> 0, 0x4); // 56f496: mov byte ptr [esi + 0x7f], 4
        R.m.w16(((R.esi + 0x80) | 0) >>> 0, 0x50); // 56f49a: mov word ptr [esi + 0x80], 0x50
        R.m.w16(((R.esi + 0x82) | 0) >>> 0, 0x28); // 56f4a3: mov word ptr [esi + 0x82], 0x28
        R.m.w16(((R.esi + 0x84) | 0) >>> 0, 0x34); // 56f4ac: mov word ptr [esi + 0x84], 0x34
        R.m.w16(((R.esi + 0x77) | 0) >>> 0, ((R.ebp >>> 0) & 0xffff)); // 56f4b5: mov word ptr [esi + 0x77], bp
        R.m.w32(((R.esi + 0x7b) | 0) >>> 0, (R.ebx >>> 0)); // 56f4b9: mov dword ptr [esi + 0x7b], ebx
        R.m.w16(((R.esi + 0x86) | 0) >>> 0, 0x38); // 56f4bc: mov word ptr [esi + 0x86], 0x38
        R.m.w8(((R.esi + 0x88) | 0) >>> 0, 0x1); // 56f4c5: mov byte ptr [esi + 0x88], 1
        R.m.w8(((R.esi + 0x89) | 0) >>> 0, 0x1); // 56f4cc: mov byte ptr [esi + 0x89], 1
        R.m.w8(((R.esi + 0x8a) | 0) >>> 0, 0xa); // 56f4d3: mov byte ptr [esi + 0x8a], 0xa
        R.m.w32(((R.esi + 0xc4) | 0) >>> 0, (R.ebx >>> 0)); // 56f4da: mov dword ptr [esi + 0xc4], ebx
        R.m.w32(((R.esi + 0xc8) | 0) >>> 0, 0x4e20); // 56f4e0: mov dword ptr [esi + 0xc8], 0x4e20
        R.m.w32(((R.esi + 0xcc) | 0) >>> 0, (R.ebx >>> 0)); // 56f4ea: mov dword ptr [esi + 0xcc], ebx
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 56f4f0: add esp, 0x40
        R.ecx = (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 56f4f3: movsx ecx, word ptr [edi + 0x40]
        R.push((R.ecx >>> 0)); // 56f4f7: push ecx
        R.push(0x6); // 56f4f8: push 6
        R.push((R.ebx >>> 0)); // 56f4fa: push ebx
        R.push(0xa); // 56f4fb: push 0xa
        R.push(0x13); // 56f4fd: push 0x13
        R.push(0x2); // 56f4ff: push 2
        R.push((R.esi >>> 0)); // 56f501: push esi
        R.call(0x521e60, { n: 0, thisEcx: false, calleeClean: false }); // 56f502: call 0x521e60
        R.edx = (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 56f507: movsx edx, word ptr [edi + 0x40]
        R.push((R.ebx >>> 0)); // 56f50b: push ebx
        R.push((R.edx >>> 0)); // 56f50c: push edx
        R.push(0x1); // 56f50d: push 1
        R.push(0x5); // 56f50f: push 5
        R.push((R.ebx >>> 0)); // 56f511: push ebx
        R.push(0xb); // 56f512: push 0xb
        R.push(0x9); // 56f514: push 9
        R.push(0x2); // 56f516: push 2
        R.push((R.esi >>> 0)); // 56f518: push esi
        R.call(0x521eb0, { n: 0, thisEcx: false, calleeClean: false }); // 56f519: call 0x521eb0
        R.m.w16(((R.esi + 0xd7) | 0) >>> 0, 0x14); // 56f51e: mov word ptr [esi + 0xd7], 0x14
        R.m.w16(((R.esi + 0xd9) | 0) >>> 0, 0x2); // 56f527: mov word ptr [esi + 0xd9], 2
        R.m.w16(((R.esi + 0xdb) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 56f530: mov word ptr [esi + 0xdb], bx
        R.m.w16(((R.esi + 0xdd) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 56f537: mov word ptr [esi + 0xdd], bx
        R.m.w16(((R.esi + 0xdf) | 0) >>> 0, ((R.ebp >>> 0) & 0xffff)); // 56f53e: mov word ptr [esi + 0xdf], bp
        R.m.w32(((R.esi + 0xe3) | 0) >>> 0, (R.ebx >>> 0)); // 56f545: mov dword ptr [esi + 0xe3], ebx
        R.m.w8(((R.esi + 0xe7) | 0) >>> 0, 0x4); // 56f54b: mov byte ptr [esi + 0xe7], 4
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0xb4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 56f552: mov al, byte ptr [edi + 0xb4]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 56f558: add esp, 0x40
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 56f55b: cmp al, 1
        if (!R.zf) { pc = 0x56f581; continue; } // 56f55d: jne 0x56f581
        pc = 0x56f55f; continue;
      case 0x56f55f:
        R.m.w16(((R.esi + 0xe8) | 0) >>> 0, 0x28); // 56f55f: mov word ptr [esi + 0xe8], 0x28
        R.m.w16(((R.esi + 0xea) | 0) >>> 0, 0x13); // 56f568: mov word ptr [esi + 0xea], 0x13
        R.m.w16(((R.esi + 0xec) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 56f571: mov word ptr [esi + 0xec], bx
        R.m.w16(((R.esi + 0xee) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 56f578: mov word ptr [esi + 0xee], bx
        pc = 0x56f5c7; continue; // 56f57f: jmp 0x56f5c7
      case 0x56f581:
        R.eax = ((R.eax & 0xffff0000) | (((((R.m.u8(((R.edi + 0xb3) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 56f581: movsx ax, byte ptr [edi + 0xb3]
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 56f589: lea eax, [eax + eax*2]
        R.ecx = (((R.eax + R.eax + 0x28) | 0)) | 0; // 56f58c: lea ecx, [eax + eax + 0x28]
        R.m.w16(((R.esi + 0xe8) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 56f590: mov word ptr [esi + 0xe8], cx
        R.eax = ((R.eax & 0xffff0000) | (((((R.m.u8(((R.edi + 0xb3) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 56f597: movsx ax, byte ptr [edi + 0xb3]
        R.edx = (((R.eax + R.eax * 2 + 0x14) | 0)) | 0; // 56f59f: lea edx, [eax + eax*2 + 0x14]
        R.m.w16(((R.esi + 0xea) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 56f5a3: mov word ptr [esi + 0xea], dx
        R.eax = ((R.eax & 0xffff0000) | (((((R.m.u8(((R.edi + 0xb3) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 56f5aa: movsx ax, byte ptr [edi + 0xb3]
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 56f5b2: lea eax, [eax + eax*2]
        R.eax = (R.shl((R.eax >>> 0), 0x1, 32)) | 0; // 56f5b5: shl eax, 1
        R.m.w16(((R.esi + 0xec) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 56f5b7: mov word ptr [esi + 0xec], ax
        R.m.w16(((R.esi + 0xee) | 0) >>> 0, 0x6c); // 56f5be: mov word ptr [esi + 0xee], 0x6c
        pc = 0x56f5c7; continue;
      case 0x56f5c7:
        R.m.w8(((R.esi + 0xf0) | 0) >>> 0, 0x1); // 56f5c7: mov byte ptr [esi + 0xf0], 1
        R.m.w8(((R.esi + 0xf1) | 0) >>> 0, 0x1); // 56f5ce: mov byte ptr [esi + 0xf1], 1
        R.m.w8(((R.esi + 0xf2) | 0) >>> 0, 0xa); // 56f5d5: mov byte ptr [esi + 0xf2], 0xa
        R.m.w32(((R.esi + 0x12c) | 0) >>> 0, (R.ebx >>> 0)); // 56f5dc: mov dword ptr [esi + 0x12c], ebx
        R.m.w32(((R.esi + 0x130) | 0) >>> 0, 0x4e20); // 56f5e2: mov dword ptr [esi + 0x130], 0x4e20
        R.m.w32(((R.esi + 0x134) | 0) >>> 0, (R.ebx >>> 0)); // 56f5ec: mov dword ptr [esi + 0x134], ebx
        R.ecx = (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 56f5f2: movsx ecx, word ptr [edi + 0x40]
        R.push((R.ecx >>> 0)); // 56f5f6: push ecx
        R.push(0x6); // 56f5f7: push 6
        R.push((R.ebx >>> 0)); // 56f5f9: push ebx
        R.push(0xb); // 56f5fa: push 0xb
        R.push(0xa); // 56f5fc: push 0xa
        R.push((R.ebp >>> 0)); // 56f5fe: push ebp
        R.push((R.esi >>> 0)); // 56f5ff: push esi
        R.call(0x521e60, { n: 0, thisEcx: false, calleeClean: false }); // 56f600: call 0x521e60
        R.edx = (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 56f605: movsx edx, word ptr [edi + 0x40]
        R.push((R.ebx >>> 0)); // 56f609: push ebx
        R.push((R.edx >>> 0)); // 56f60a: push edx
        R.push(0x1); // 56f60b: push 1
        R.push(0x5); // 56f60d: push 5
        R.push(0x1); // 56f60f: push 1
        R.push((R.ebx >>> 0)); // 56f611: push ebx
        R.push(0x6); // 56f612: push 6
        R.push((R.ebp >>> 0)); // 56f614: push ebp
        R.push((R.esi >>> 0)); // 56f615: push esi
        R.call(0x521eb0, { n: 0, thisEcx: false, calleeClean: false }); // 56f616: call 0x521eb0
        R.m.w16(((R.esi + 0x13f) | 0) >>> 0, 0x1e); // 56f61b: mov word ptr [esi + 0x13f], 0x1e
        R.m.w16(((R.esi + 0x141) | 0) >>> 0, ((R.ebp >>> 0) & 0xffff)); // 56f624: mov word ptr [esi + 0x141], bp
        R.m.w16(((R.esi + 0x143) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 56f62b: mov word ptr [esi + 0x143], bx
        R.m.w16(((R.esi + 0x145) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 56f632: mov word ptr [esi + 0x145], bx
        R.m.w16(((R.esi + 0x147) | 0) >>> 0, ((R.ebp >>> 0) & 0xffff)); // 56f639: mov word ptr [esi + 0x147], bp
        R.m.w32(((R.esi + 0x14b) | 0) >>> 0, (R.ebx >>> 0)); // 56f640: mov dword ptr [esi + 0x14b], ebx
        R.m.w8(((R.esi + 0x14f) | 0) >>> 0, 0x4); // 56f646: mov byte ptr [esi + 0x14f], 4
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0xb4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 56f64d: mov al, byte ptr [edi + 0xb4]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 56f653: add esp, 0x40
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 56f656: cmp al, 1
        if (!R.zf) { pc = 0x56f680; continue; } // 56f658: jne 0x56f680
        pc = 0x56f65a; continue;
      case 0x56f65a:
        R.m.w16(((R.esi + 0x150) | 0) >>> 0, 0x40); // 56f65a: mov word ptr [esi + 0x150], 0x40
        R.m.w16(((R.esi + 0x152) | 0) >>> 0, 0x20); // 56f663: mov word ptr [esi + 0x152], 0x20
        R.m.w16(((R.esi + 0x154) | 0) >>> 0, 0x2b); // 56f66c: mov word ptr [esi + 0x154], 0x2b
        R.m.w16(((R.esi + 0x156) | 0) >>> 0, 0x6c); // 56f675: mov word ptr [esi + 0x156], 0x6c
        pc = 0x56f6e7; continue; // 56f67e: jmp 0x56f6e7
      case 0x56f680:
        R.eax = ((R.eax & 0xffff0000) | (((((R.m.u8(((R.edi + 0xb3) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 56f680: movsx ax, byte ptr [edi + 0xb3]
        R.ecx = (0x10) | 0; // 56f688: mov ecx, 0x10
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 56f68d: sub ecx, eax
        R.eax = (0x10) | 0; // 56f68f: mov eax, 0x10
        R.ecx = (R.shl((R.ecx >>> 0), 0x2, 32)) | 0; // 56f694: shl ecx, 2
        R.m.w16(((R.esi + 0x150) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 56f697: mov word ptr [esi + 0x150], cx
        R.edx = ((R.edx & 0xffff0000) | (((((R.m.u8(((R.edi + 0xb3) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 56f69e: movsx dx, byte ptr [edi + 0xb3]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 56f6a6: sub eax, edx
        R.edx = (0x2c) | 0; // 56f6a8: mov edx, 0x2c
        R.eax = (R.shl((R.eax >>> 0), 0x1, 32)) | 0; // 56f6ad: shl eax, 1
        R.m.w16(((R.esi + 0x152) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 56f6af: mov word ptr [esi + 0x152], ax
        R.eax = ((R.eax & 0xffff0000) | (((((R.m.u8(((R.edi + 0xb3) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 56f6b6: movsx ax, byte ptr [edi + 0xb3]
        R.ecx = (((R.eax * 8) | 0)) | 0; // 56f6be: lea ecx, [eax*8]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 56f6c5: sub ecx, eax
        R.edx = (R.sub((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 56f6c7: sub edx, ecx
        R.m.w16(((R.esi + 0x154) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 56f6c9: mov word ptr [esi + 0x154], dx
        R.eax = ((R.eax & 0xffff0000) | (((((R.m.u8(((R.edi + 0xb3) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 56f6d0: movsx ax, byte ptr [edi + 0xb3]
        R.eax = (R.add((R.eax >>> 0), 0x12, 32)) | 0; // 56f6d8: add eax, 0x12
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 56f6db: lea eax, [eax + eax*2]
        R.eax = (R.shl((R.eax >>> 0), 0x1, 32)) | 0; // 56f6de: shl eax, 1
        R.m.w16(((R.esi + 0x156) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 56f6e0: mov word ptr [esi + 0x156], ax
        pc = 0x56f6e7; continue;
      case 0x56f6e7:
        R.m.w8(((R.esi + 0x158) | 0) >>> 0, 0x1); // 56f6e7: mov byte ptr [esi + 0x158], 1
        R.m.w8(((R.esi + 0x159) | 0) >>> 0, 0x1); // 56f6ee: mov byte ptr [esi + 0x159], 1
        R.m.w8(((R.esi + 0x15a) | 0) >>> 0, 0xa); // 56f6f5: mov byte ptr [esi + 0x15a], 0xa
        R.m.w32(((R.esi + 0x194) | 0) >>> 0, (R.ebx >>> 0)); // 56f6fc: mov dword ptr [esi + 0x194], ebx
        R.m.w32(((R.esi + 0x198) | 0) >>> 0, 0x7530); // 56f702: mov dword ptr [esi + 0x198], 0x7530
        R.m.w32(((R.esi + 0x19c) | 0) >>> 0, (R.ebx >>> 0)); // 56f70c: mov dword ptr [esi + 0x19c], ebx
        R.ecx = (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 56f712: movsx ecx, word ptr [edi + 0x40]
        R.push((R.ecx >>> 0)); // 56f716: push ecx
        R.push(0x6); // 56f717: push 6
        R.push(0x1); // 56f719: push 1
        R.push((R.ebx >>> 0)); // 56f71b: push ebx
        R.push(0x7); // 56f71c: push 7
        R.push(0x4); // 56f71e: push 4
        R.push((R.esi >>> 0)); // 56f720: push esi
        R.call(0x521e60, { n: 0, thisEcx: false, calleeClean: false }); // 56f721: call 0x521e60
        R.edx = (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 56f726: movsx edx, word ptr [edi + 0x40]
        R.push((R.ebx >>> 0)); // 56f72a: push ebx
        R.push((R.edx >>> 0)); // 56f72b: push edx
        R.push(0x1); // 56f72c: push 1
        R.push(0x5); // 56f72e: push 5
        R.push(0x1); // 56f730: push 1
        R.push((R.ebx >>> 0)); // 56f732: push ebx
        R.push(0x1b); // 56f733: push 0x1b
        R.push(0x4); // 56f735: push 4
        R.push((R.esi >>> 0)); // 56f737: push esi
        R.call(0x521eb0, { n: 0, thisEcx: false, calleeClean: false }); // 56f738: call 0x521eb0
        R.m.w16(((R.esi + 0x1a7) | 0) >>> 0, 0x28); // 56f73d: mov word ptr [esi + 0x1a7], 0x28
        R.m.w16(((R.esi + 0x1a9) | 0) >>> 0, 0x4); // 56f746: mov word ptr [esi + 0x1a9], 4
        R.m.w16(((R.esi + 0x1ab) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 56f74f: mov word ptr [esi + 0x1ab], bx
        R.m.w16(((R.esi + 0x1ad) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 56f756: mov word ptr [esi + 0x1ad], bx
        R.m.w8(((R.esi + 0x1b7) | 0) >>> 0, 0x4); // 56f75d: mov byte ptr [esi + 0x1b7], 4
        R.ecx = (0x10) | 0; // 56f764: mov ecx, 0x10
        R.eax = ((R.eax & 0xffff0000) | (((((R.m.u8(((R.edi + 0xb3) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 56f769: movsx ax, byte ptr [edi + 0xb3]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 56f771: sub ecx, eax
        R.eax = (0x10) | 0; // 56f773: mov eax, 0x10
        R.ecx = (R.shl((R.ecx >>> 0), 0x1, 32)) | 0; // 56f778: shl ecx, 1
        R.m.w16(((R.esi + 0x1b8) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 56f77a: mov word ptr [esi + 0x1b8], cx
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 56f781: add esp, 0x40
        R.edx = ((R.edx & 0xffff0000) | (((((R.m.u8(((R.edi + 0xb3) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 56f784: movsx dx, byte ptr [edi + 0xb3]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 56f78c: sub eax, edx
        R.m.w16(((R.esi + 0x1bc) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 56f78e: mov word ptr [esi + 0x1bc], bx
        R.m.w16(((R.esi + 0x1ba) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 56f795: mov word ptr [esi + 0x1ba], ax
        R.m.w16(((R.esi + 0x1af) | 0) >>> 0, ((R.ebp >>> 0) & 0xffff)); // 56f79c: mov word ptr [esi + 0x1af], bp
        R.m.w32(((R.esi + 0x1b3) | 0) >>> 0, (R.ebx >>> 0)); // 56f7a3: mov dword ptr [esi + 0x1b3], ebx
        R.m.w16(((R.esi + 0x1be) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 56f7a9: mov word ptr [esi + 0x1be], bx
        R.m.w8(((R.esi + 0x1c0) | 0) >>> 0, 0x1); // 56f7b0: mov byte ptr [esi + 0x1c0], 1
        R.m.w8(((R.esi + 0x1c1) | 0) >>> 0, 0x1); // 56f7b7: mov byte ptr [esi + 0x1c1], 1
        R.m.w8(((R.esi + 0x1c2) | 0) >>> 0, 0xa); // 56f7be: mov byte ptr [esi + 0x1c2], 0xa
        R.m.w32(((R.esi + 0x1fc) | 0) >>> 0, (R.ebx >>> 0)); // 56f7c5: mov dword ptr [esi + 0x1fc], ebx
        R.m.w32(((R.esi + 0x200) | 0) >>> 0, 0xc350); // 56f7cb: mov dword ptr [esi + 0x200], 0xc350
        R.m.w32(((R.esi + 0x204) | 0) >>> 0, (R.ebx >>> 0)); // 56f7d5: mov dword ptr [esi + 0x204], ebx
        R.ecx = (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 56f7db: movsx ecx, word ptr [edi + 0x40]
        R.push((R.ecx >>> 0)); // 56f7df: push ecx
        R.push(0x6); // 56f7e0: push 6
        R.push(0x1); // 56f7e2: push 1
        R.push((R.ebx >>> 0)); // 56f7e4: push ebx
        R.push(0x1c); // 56f7e5: push 0x1c
        R.push(0x5); // 56f7e7: push 5
        R.push((R.esi >>> 0)); // 56f7e9: push esi
        R.call(0x521e60, { n: 0, thisEcx: false, calleeClean: false }); // 56f7ea: call 0x521e60
        R.edx = (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 56f7ef: movsx edx, word ptr [edi + 0x40]
        R.push((R.ebx >>> 0)); // 56f7f3: push ebx
        R.push((R.edx >>> 0)); // 56f7f4: push edx
        R.push(0x1); // 56f7f5: push 1
        R.push(0x5); // 56f7f7: push 5
        R.push(0x1); // 56f7f9: push 1
        R.push(0x1); // 56f7fb: push 1
        R.push(0x11); // 56f7fd: push 0x11
        R.push(0x5); // 56f7ff: push 5
        R.push((R.esi >>> 0)); // 56f801: push esi
        R.call(0x521eb0, { n: 0, thisEcx: false, calleeClean: false }); // 56f802: call 0x521eb0
        R.m.w16(((R.esi + 0x20f) | 0) >>> 0, 0x32); // 56f807: mov word ptr [esi + 0x20f], 0x32
        R.m.w16(((R.esi + 0x211) | 0) >>> 0, 0x5); // 56f810: mov word ptr [esi + 0x211], 5
        R.m.w16(((R.esi + 0x213) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 56f819: mov word ptr [esi + 0x213], bx
        R.m.w16(((R.esi + 0x215) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 56f820: mov word ptr [esi + 0x215], bx
        R.m.w8(((R.esi + 0x21f) | 0) >>> 0, 0x4); // 56f827: mov byte ptr [esi + 0x21f], 4
        R.m.w16(((R.esi + 0x220) | 0) >>> 0, 0x10); // 56f82e: mov word ptr [esi + 0x220], 0x10
        R.m.w16(((R.esi + 0x222) | 0) >>> 0, 0x8); // 56f837: mov word ptr [esi + 0x222], 8
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 56f840: add esp, 0x40
        R.eax = ((R.eax & 0xffff0000) | (((((R.m.u8(((R.edi + 0xb3) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 56f843: movsx ax, byte ptr [edi + 0xb3]
        R.m.w16(((R.esi + 0x224) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 56f84b: mov word ptr [esi + 0x224], ax
        R.m.w16(((R.esi + 0x217) | 0) >>> 0, ((R.ebp >>> 0) & 0xffff)); // 56f852: mov word ptr [esi + 0x217], bp
        R.m.w32(((R.esi + 0x21b) | 0) >>> 0, (R.ebx >>> 0)); // 56f859: mov dword ptr [esi + 0x21b], ebx
        R.ecx = ((R.ecx & 0xffff0000) | (((((R.m.u8(((R.edi + 0xb3) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 56f85f: movsx cx, byte ptr [edi + 0xb3]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x3e) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 56f867: mov dx, word ptr [edi + 0x3e]
        R.edx = ((R.edx & 0xffff0000) | (((R.sub(((R.edx >>> 0) & 0xffff), ((R.ecx >>> 0) & 0xffff), 16)) & 0xffff) << 0)) | 0; // 56f86b: sub dx, cx
        R.m.w16(((R.esi + 0x226) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 56f86e: mov word ptr [esi + 0x226], dx
        R.m.w8(((R.esi + 0x228) | 0) >>> 0, 0x1); // 56f875: mov byte ptr [esi + 0x228], 1
        R.m.w8(((R.esi + 0x229) | 0) >>> 0, 0x1); // 56f87c: mov byte ptr [esi + 0x229], 1
        R.m.w8(((R.esi + 0x22a) | 0) >>> 0, 0xa); // 56f883: mov byte ptr [esi + 0x22a], 0xa
        R.m.w32(((R.esi + 0x264) | 0) >>> 0, (R.ebx >>> 0)); // 56f88a: mov dword ptr [esi + 0x264], ebx
        R.m.w32(((R.esi + 0x268) | 0) >>> 0, 0x124f8); // 56f890: mov dword ptr [esi + 0x268], 0x124f8
        R.m.w32(((R.esi + 0x26c) | 0) >>> 0, (R.ebx >>> 0)); // 56f89a: mov dword ptr [esi + 0x26c], ebx
        R.eax = (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 56f8a0: movsx eax, word ptr [edi + 0x40]
        R.push((R.eax >>> 0)); // 56f8a4: push eax
        R.push(0x6); // 56f8a5: push 6
        R.push(0x1); // 56f8a7: push 1
        R.push(0x1); // 56f8a9: push 1
        R.push(0x12); // 56f8ab: push 0x12
        R.push(0x6); // 56f8ad: push 6
        R.push((R.esi >>> 0)); // 56f8af: push esi
        R.call(0x521e60, { n: 0, thisEcx: false, calleeClean: false }); // 56f8b0: call 0x521e60
        R.ecx = (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 56f8b5: movsx ecx, word ptr [edi + 0x40]
        R.push((R.ebx >>> 0)); // 56f8b9: push ebx
        R.push((R.ecx >>> 0)); // 56f8ba: push ecx
        R.push(0x1); // 56f8bb: push 1
        R.push(0x5); // 56f8bd: push 5
        R.push(0x1); // 56f8bf: push 1
        R.push(0x2); // 56f8c1: push 2
        R.push(0xa); // 56f8c3: push 0xa
        R.push(0x6); // 56f8c5: push 6
        R.push((R.esi >>> 0)); // 56f8c7: push esi
        R.call(0x521eb0, { n: 0, thisEcx: false, calleeClean: false }); // 56f8c8: call 0x521eb0
        R.m.w16(((R.esi + 0x277) | 0) >>> 0, 0x78); // 56f8cd: mov word ptr [esi + 0x277], 0x78
        R.m.w16(((R.esi + 0x279) | 0) >>> 0, 0x6); // 56f8d6: mov word ptr [esi + 0x279], 6
        R.m.w16(((R.esi + 0x27b) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 56f8df: mov word ptr [esi + 0x27b], bx
        R.m.w16(((R.esi + 0x27d) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 56f8e6: mov word ptr [esi + 0x27d], bx
        R.m.w8(((R.esi + 0x287) | 0) >>> 0, 0x6); // 56f8ed: mov byte ptr [esi + 0x287], 6
        R.m.w16(((R.esi + 0x288) | 0) >>> 0, 0x8); // 56f8f4: mov word ptr [esi + 0x288], 8
        R.m.w16(((R.esi + 0x28a) | 0) >>> 0, 0x4); // 56f8fd: mov word ptr [esi + 0x28a], 4
        R.m.w16(((R.esi + 0x28c) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 56f906: mov word ptr [esi + 0x28c], bx
        R.m.w16(((R.esi + 0x27f) | 0) >>> 0, ((R.ebp >>> 0) & 0xffff)); // 56f90d: mov word ptr [esi + 0x27f], bp
        R.m.w32(((R.esi + 0x283) | 0) >>> 0, (R.ebx >>> 0)); // 56f914: mov dword ptr [esi + 0x283], ebx
        R.m.w16(((R.esi + 0x28e) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 56f91a: mov word ptr [esi + 0x28e], bx
        R.m.w8(((R.esi + 0x290) | 0) >>> 0, 0x1); // 56f921: mov byte ptr [esi + 0x290], 1
        R.m.w8(((R.esi + 0x291) | 0) >>> 0, 0x1); // 56f928: mov byte ptr [esi + 0x291], 1
        R.m.w8(((R.esi + 0x292) | 0) >>> 0, 0xa); // 56f92f: mov byte ptr [esi + 0x292], 0xa
        R.m.w32(((R.esi + 0x2cc) | 0) >>> 0, (R.ebx >>> 0)); // 56f936: mov dword ptr [esi + 0x2cc], ebx
        R.m.w32(((R.esi + 0x2d0) | 0) >>> 0, 0x249f0); // 56f93c: mov dword ptr [esi + 0x2d0], 0x249f0
        R.m.w32(((R.esi + 0x2d4) | 0) >>> 0, (R.ebx >>> 0)); // 56f946: mov dword ptr [esi + 0x2d4], ebx
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 56f94c: add esp, 0x40
        R.edx = (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 56f94f: movsx edx, word ptr [edi + 0x40]
        R.push((R.edx >>> 0)); // 56f953: push edx
        R.push(0x6); // 56f954: push 6
        R.push(0x1); // 56f956: push 1
        R.push(0x2); // 56f958: push 2
        R.push(0xb); // 56f95a: push 0xb
        R.push(0x7); // 56f95c: push 7
        R.push((R.esi >>> 0)); // 56f95e: push esi
        R.call(0x521e60, { n: 0, thisEcx: false, calleeClean: false }); // 56f95f: call 0x521e60
        R.eax = (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 56f964: movsx eax, word ptr [edi + 0x40]
        R.push(0x2a); // 56f968: push 0x2a
        R.push((R.eax >>> 0)); // 56f96a: push eax
        R.push(0x1); // 56f96b: push 1
        R.push(0x6); // 56f96d: push 6
        R.push(0x1); // 56f96f: push 1
        R.push((R.ebp >>> 0)); // 56f971: push ebp
        R.push(0x8); // 56f972: push 8
        R.push(0x7); // 56f974: push 7
        R.push((R.esi >>> 0)); // 56f976: push esi
        R.call(0x521eb0, { n: 0, thisEcx: false, calleeClean: false }); // 56f977: call 0x521eb0
        R.m.w16(((R.esi + 0x2df) | 0) >>> 0, 0x82); // 56f97c: mov word ptr [esi + 0x2df], 0x82
        R.m.w16(((R.esi + 0x2e1) | 0) >>> 0, 0x7); // 56f985: mov word ptr [esi + 0x2e1], 7
        R.m.w16(((R.esi + 0x2e3) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 56f98e: mov word ptr [esi + 0x2e3], bx
        R.m.w16(((R.esi + 0x2e5) | 0) >>> 0, ((R.ebp >>> 0) & 0xffff)); // 56f995: mov word ptr [esi + 0x2e5], bp
        R.m.w8(((R.esi + 0x2ef) | 0) >>> 0, 0x6); // 56f99c: mov byte ptr [esi + 0x2ef], 6
        R.m.w16(((R.esi + 0x2f0) | 0) >>> 0, 0x4); // 56f9a3: mov word ptr [esi + 0x2f0], 4
        R.m.w16(((R.esi + 0x2f2) | 0) >>> 0, 0x2); // 56f9ac: mov word ptr [esi + 0x2f2], 2
        R.m.w16(((R.esi + 0x2f4) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 56f9b5: mov word ptr [esi + 0x2f4], bx
        R.m.w16(((R.esi + 0x2e7) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 56f9bc: mov word ptr [esi + 0x2e7], bx
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 56f9c3: add esp, 0x40
        R.m.w16(((R.esi + 0x2f6) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 56f9c6: mov word ptr [esi + 0x2f6], bx
        R.m.w8(((R.esi + 0x2f8) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 56f9cd: mov byte ptr [esi + 0x2f8], bl
        R.m.w8(((R.esi + 0x2f9) | 0) >>> 0, 0x1); // 56f9d3: mov byte ptr [esi + 0x2f9], 1
        R.m.w8(((R.esi + 0x2fa) | 0) >>> 0, 0xa); // 56f9da: mov byte ptr [esi + 0x2fa], 0xa
        R.m.w32(((R.esi + 0x334) | 0) >>> 0, (R.ebx >>> 0)); // 56f9e1: mov dword ptr [esi + 0x334], ebx
        R.m.w32(((R.esi + 0x338) | 0) >>> 0, 0x61a80); // 56f9e7: mov dword ptr [esi + 0x338], 0x61a80
        R.m.w32(((R.esi + 0x33c) | 0) >>> 0, (R.ebx >>> 0)); // 56f9f1: mov dword ptr [esi + 0x33c], ebx
        R.ecx = (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 56f9f7: movsx ecx, word ptr [edi + 0x40]
        R.push((R.ecx >>> 0)); // 56f9fb: push ecx
        R.push((R.ebx >>> 0)); // 56f9fc: push ebx
        R.push(0x1); // 56f9fd: push 1
        R.push((R.ebp >>> 0)); // 56f9ff: push ebp
        R.push(0x9); // 56fa00: push 9
        R.push(0x8); // 56fa02: push 8
        R.push((R.esi >>> 0)); // 56fa04: push esi
        R.call(0x521e60, { n: 0, thisEcx: false, calleeClean: false }); // 56fa05: call 0x521e60
        R.edx = (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 56fa0a: movsx edx, word ptr [edi + 0x40]
        R.push(0x4); // 56fa0e: push 4
        R.push((R.edx >>> 0)); // 56fa10: push edx
        R.push(0x1); // 56fa11: push 1
        R.push(0x5); // 56fa13: push 5
        R.push(0x1); // 56fa15: push 1
        R.push(0x4); // 56fa17: push 4
        R.push(0xc); // 56fa19: push 0xc
        R.push(0x8); // 56fa1b: push 8
        R.push((R.esi >>> 0)); // 56fa1d: push esi
        R.call(0x521eb0, { n: 0, thisEcx: false, calleeClean: false }); // 56fa1e: call 0x521eb0
        R.m.w16(((R.esi + 0x347) | 0) >>> 0, 0x96); // 56fa23: mov word ptr [esi + 0x347], 0x96
        R.m.w16(((R.esi + 0x349) | 0) >>> 0, 0x8); // 56fa2c: mov word ptr [esi + 0x349], 8
        R.m.w16(((R.esi + 0x34b) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 56fa35: mov word ptr [esi + 0x34b], bx
        R.m.w16(((R.esi + 0x34d) | 0) >>> 0, ((R.ebp >>> 0) & 0xffff)); // 56fa3c: mov word ptr [esi + 0x34d], bp
        R.m.w8(((R.esi + 0x357) | 0) >>> 0, 0x6); // 56fa43: mov byte ptr [esi + 0x357], 6
        R.m.w16(((R.esi + 0x358) | 0) >>> 0, 0x2); // 56fa4a: mov word ptr [esi + 0x358], 2
        R.m.w16(((R.esi + 0x35a) | 0) >>> 0, 0x1); // 56fa53: mov word ptr [esi + 0x35a], 1
        R.m.w16(((R.esi + 0x35c) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 56fa5c: mov word ptr [esi + 0x35c], bx
        R.m.w16(((R.esi + 0x34f) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 56fa63: mov word ptr [esi + 0x34f], bx
        R.m.w16(((R.esi + 0x35e) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 56fa6a: mov word ptr [esi + 0x35e], bx
        R.m.w8(((R.esi + 0x360) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 56fa71: mov byte ptr [esi + 0x360], bl
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 56fa77: add esp, 0x40
        R.m.w8(((R.esi + 0x361) | 0) >>> 0, 0x1); // 56fa7a: mov byte ptr [esi + 0x361], 1
        R.m.w8(((R.esi + 0x362) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 56fa81: mov byte ptr [esi + 0x362], bl
        R.m.w32(((R.esi + 0x39c) | 0) >>> 0, (R.ebx >>> 0)); // 56fa87: mov dword ptr [esi + 0x39c], ebx
        R.m.w32(((R.esi + 0x3a0) | 0) >>> 0, 0x1e8480); // 56fa8d: mov dword ptr [esi + 0x3a0], 0x1e8480
        R.ebp = (R.pop()) | 0; // 56fa97: pop ebp
        R.m.w32(((R.esi + 0x3a4) | 0) >>> 0, 0xf4240); // 56fa98: mov dword ptr [esi + 0x3a4], 0xf4240
        R.eax = ((R.esi >>> 0)) | 0; // 56faa2: mov eax, esi
        R.edi = (R.pop()) | 0; // 56faa4: pop edi
        R.esi = (R.pop()) | 0; // 56faa5: pop esi
        R.ebx = (R.pop()) | 0; // 56faa6: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 56faa7: add esp, 0x200
        return R.ret(4); // 56faad: ret 0x10
      default: throw new Error(`f_56f320: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
