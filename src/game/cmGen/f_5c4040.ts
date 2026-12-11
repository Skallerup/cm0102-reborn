// 0x5c4040 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 417c10=2tc, 54a110=0t, 54c5b0=2tc, 54c8e0=2tc, 5c5570=1tc, 5c6b70=3c, 5c6f00=4tc, 68d020=0t, 68d0d0=2tc, 68d1b0=0t, 944cf1=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5c4040(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5c4040;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x5c4040:
        R.push(0xffffffff); // 5c4040: push -1
        R.push(0x959f9e); // 5c4042: push 0x959f9e
        R.eax = (0) | 0; // 5c4047: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 5c404d: push eax
        /* fs */ // 5c404e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x5c, 32)) | 0; // 5c4055: sub esp, 0x5c
        R.eax = (R.m.u32(((R.esp + 0x70) | 0) >>> 0)) | 0; // 5c4058: mov eax, dword ptr [esp + 0x70]
        R.m.w32(((R.esp + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 5c405c: mov dword ptr [esp + 4], ecx
        R.push((R.ebp >>> 0)); // 5c4060: push ebp
        R.push((R.esi >>> 0)); // 5c4061: push esi
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5c4062: mov ecx, dword ptr [eax]
        R.esi = (R.m.u32(((R.esp + 0x74) | 0) >>> 0)) | 0; // 5c4064: mov esi, dword ptr [esp + 0x74]
        R.push((R.edi >>> 0)); // 5c4068: push edi
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ecx + 0xe) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5c4069: mov ax, word ptr [ecx + 0xe]
        R.ebp = ((R.ebp & 0xffff0000) | (((R.m.u16(((R.esi + 0xe) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5c406d: mov bp, word ptr [esi + 0xe]
        R.edi = ((R.edi & 0xffff0000) | (((R.m.u16(((R.esi + 0x10) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5c4071: mov di, word ptr [esi + 0x10]
        R.sub(((R.eax >>> 0) & 0xffff), 0xffff, 16); // 5c4075: cmp ax, 0xffff
        if (R.zf) { pc = 0x5c408d; continue; } // 5c4079: je 0x5c408d
        pc = 0x5c407b; continue;
      case 0x5c407b:
        R.sub(((R.eax >>> 0) & 0xffff), ((R.ebp >>> 0) & 0xffff), 16); // 5c407b: cmp ax, bp
        if (R.cLE) { pc = 0x5c4082; continue; } // 5c407e: jle 0x5c4082
        pc = 0x5c4080; continue;
      case 0x5c4080:
        R.ebp = ((R.eax >>> 0)) | 0; // 5c4080: mov ebp, eax
        pc = 0x5c4082; continue;
      case 0x5c4082:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.ecx + 0x10) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5c4082: mov cx, word ptr [ecx + 0x10]
        R.sub(((R.ecx >>> 0) & 0xffff), ((R.edi >>> 0) & 0xffff), 16); // 5c4086: cmp cx, di
        if (!R.cL) { pc = 0x5c408d; continue; } // 5c4089: jge 0x5c408d
        pc = 0x5c408b; continue;
      case 0x5c408b:
        R.edi = ((R.ecx >>> 0)) | 0; // 5c408b: mov edi, ecx
        pc = 0x5c408d; continue;
      case 0x5c408d:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x80) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5c408d: mov al, byte ptr [esp + 0x80]
        R.eax = ((R.eax & 0xffffff00) | (((R.shl(((R.eax >>> 0) & 0xff), 0x1, 8)) & 0xff) << 0)) | 0; // 5c4094: shl al, 1
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 5c4096: inc al
        R.eax = ((R.eax & 0xffff0000) | (((((((R.eax >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 5c4098: movsx ax, al
        R.edi = (R.sub((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 5c409c: sub edi, eax
        R.m.w16(((R.esp + 0x14) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 5c409e: mov word ptr [esp + 0x14], ax
        R.sub(((R.ebp >>> 0) & 0xffff), ((R.edi >>> 0) & 0xffff), 16); // 5c40a3: cmp bp, di
        if (R.cL) { pc = 0x5c40be; continue; } // 5c40a6: jl 0x5c40be
        pc = 0x5c40a8; continue;
      case 0x5c40a8:
        R.edi = (R.pop()) | 0; // 5c40a8: pop edi
        R.esi = (R.pop()) | 0; // 5c40a9: pop esi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5c40aa: xor eax, eax
        R.ebp = (R.pop()) | 0; // 5c40ac: pop ebp
        R.ecx = (R.m.u32(((R.esp + 0x5c) | 0) >>> 0)) | 0; // 5c40ad: mov ecx, dword ptr [esp + 0x5c]
        /* fs */ // 5c40b1: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x68, 32)) | 0; // 5c40b8: add esp, 0x68
        return R.ret(3); // 5c40bb: ret 0xc
      case 0x5c40be:
        R.push((R.ebx >>> 0)); // 5c40be: push ebx
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 5c40bf: lea ecx, [esp + 0x1c]
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, 0x0); // 5c40c3: mov byte ptr [esp + 0x13], 0
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 5c40c8: call 0x54a110
        R.ecx = (((R.esp + 0x2c) | 0)) | 0; // 5c40cd: lea ecx, [esp + 0x2c]
        R.m.w32(((R.esp + 0x74) | 0) >>> 0, 0x0); // 5c40d1: mov dword ptr [esp + 0x74], 0
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 5c40d9: call 0x54a110
        R.m.w8(((R.esp + 0x74) | 0) >>> 0, 0x1); // 5c40de: mov byte ptr [esp + 0x74], 1
        pc = 0x5c40e3; continue;
      case 0x5c40e3:
        R.sub(R.m.u8(((R.esp + 0x13) | 0) >>> 0), 0x5, 8); // 5c40e3: cmp byte ptr [esp + 0x13], 5
        if (!R.cL) { pc = 0x5c4225; continue; } // 5c40e8: jge 0x5c4225
        pc = 0x5c40ee; continue;
      case 0x5c40ee:
        R.ecx = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5c40ee: movsx ecx, di
        R.edx = (((((R.ebp >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5c40f1: movsx edx, bp
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 5c40f4: sub ecx, edx
        R.ebx = (0x1) | 0; // 5c40f6: mov ebx, 1
        R.push((R.ecx >>> 0)); // 5c40fb: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5c40fc: call 0x90cfc0
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 5c4101: mov ecx, dword ptr [esp + 0x18]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5c4105: add esp, 4
        R.ebp = (R.add((R.ebp >>> 0), (R.eax >>> 0), 32)) | 0; // 5c4108: add ebp, eax
        R.eax = (((R.esp + 0x3c) | 0)) | 0; // 5c410a: lea eax, [esp + 0x3c]
        R.push((R.ebp >>> 0)); // 5c410e: push ebp
        R.push((R.eax >>> 0)); // 5c410f: push eax
        R.ecx = (R.add((R.ecx >>> 0), 0xa7, 32)) | 0; // 5c4110: add ecx, 0xa7
        R.call(0x54c5b0, { n: 2, thisEcx: true, calleeClean: true }); // 5c4116: call 0x54c5b0
        R.edx = (((R.esp + 0x44) | 0)) | 0; // 5c411b: lea edx, [esp + 0x44]
        R.push((R.eax >>> 0)); // 5c411f: push eax
        R.push((R.edx >>> 0)); // 5c4120: push edx
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 5c4121: lea ecx, [esp + 0x24]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 5c4125: call 0x417c10
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 5c412a: mov eax, dword ptr [esp + 0x18]
        R.ecx = (((R.esp + 0x4c) | 0)) | 0; // 5c412e: lea ecx, [esp + 0x4c]
        R.push((R.eax >>> 0)); // 5c4132: push eax
        R.push((R.ecx >>> 0)); // 5c4133: push ecx
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 5c4134: lea ecx, [esp + 0x24]
        R.call(0x54c5b0, { n: 2, thisEcx: true, calleeClean: true }); // 5c4138: call 0x54c5b0
        R.edx = (((R.esp + 0x54) | 0)) | 0; // 5c413d: lea edx, [esp + 0x54]
        R.push((R.eax >>> 0)); // 5c4141: push eax
        R.push((R.edx >>> 0)); // 5c4142: push edx
        R.ecx = (((R.esp + 0x34) | 0)) | 0; // 5c4143: lea ecx, [esp + 0x34]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 5c4147: call 0x417c10
        R.eax = (R.m.u32(((R.esi + 0x12) | 0) >>> 0)) | 0; // 5c414c: mov eax, dword ptr [esi + 0x12]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c414f: test eax, eax
        if (R.zf) { pc = 0x5c4225; continue; } // 5c4151: je 0x5c4225
        pc = 0x5c4157; continue;
      case 0x5c4157:
        R.ecx = (R.m.u32(((R.eax + 0x2) | 0) >>> 0)) | 0; // 5c4157: mov ecx, dword ptr [eax + 2]
        R.m.w32(((R.eax + 0xa) | 0) >>> 0, (R.ecx >>> 0)); // 5c415a: mov dword ptr [eax + 0xa], ecx
        R.ecx = (R.m.u32(((R.esi + 0x12) | 0) >>> 0)) | 0; // 5c415d: mov ecx, dword ptr [esi + 0x12]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 5c4160: call 0x68d1b0
        R.esi = ((R.eax >>> 0)) | 0; // 5c4165: mov esi, eax
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 5c4167: test esi, esi
        if (R.zf) { pc = 0x5c420f; continue; } // 5c4169: je 0x5c420f
        pc = 0x5c416f; continue;
      case 0x5c416f:
        R.edx = (((R.esp + 0x5c) | 0)) | 0; // 5c416f: lea edx, [esp + 0x5c]
        R.push(0x2); // 5c4173: push 2
        R.push((R.edx >>> 0)); // 5c4175: push edx
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 5c4176: lea ecx, [esp + 0x24]
        R.call(0x54c8e0, { n: 2, thisEcx: true, calleeClean: true }); // 5c417a: call 0x54c8e0
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5c417f: mov ecx, dword ptr [eax]
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 5c4181: mov eax, dword ptr [eax + 4]
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.ecx >>> 0)); // 5c4184: mov dword ptr [esp + 0x24], ecx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x26) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5c4188: mov dx, word ptr [esp + 0x26]
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.eax >>> 0)); // 5c418d: mov dword ptr [esp + 0x28], eax
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5c4191: mov ax, word ptr [esi + 2]
        R.sub(((R.edx >>> 0) & 0xffff), ((R.eax >>> 0) & 0xffff), 16); // 5c4195: cmp dx, ax
        R.m.w8(((R.esp + 0x74) | 0) >>> 0, 0x2); // 5c4198: mov byte ptr [esp + 0x74], 2
        if (R.cf) { pc = 0x5c41ea; continue; } // 5c419d: jb 0x5c41ea
        pc = 0x5c419f; continue;
      case 0x5c419f:
        if (!R.cBE) { pc = 0x5c41ad; continue; } // 5c419f: ja 0x5c41ad
        pc = 0x5c41a1; continue;
      case 0x5c41a1:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5c41a1: xor eax, eax
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.esi) | 0) >>> 0), 16); // 5c41a3: cmp cx, word ptr [esi]
        R.eax = ((R.eax & 0xffffff00) | (((R.cL ? 1 : 0) & 0xff) << 0)) | 0; // 5c41a6: setl al
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c41a9: test eax, eax
        if (!R.zf) { pc = 0x5c41ea; continue; } // 5c41ab: jne 0x5c41ea
        pc = 0x5c41ad; continue;
      case 0x5c41ad:
        R.ecx = (((R.esp + 0x64) | 0)) | 0; // 5c41ad: lea ecx, [esp + 0x64]
        R.push(0x2); // 5c41b1: push 2
        R.push((R.ecx >>> 0)); // 5c41b3: push ecx
        R.ecx = (((R.esp + 0x34) | 0)) | 0; // 5c41b4: lea ecx, [esp + 0x34]
        R.call(0x54c5b0, { n: 2, thisEcx: true, calleeClean: true }); // 5c41b8: call 0x54c5b0
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5c41bd: mov ecx, dword ptr [eax]
        R.edx = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 5c41bf: mov edx, dword ptr [eax + 4]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5c41c2: mov ax, word ptr [esi + 2]
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.ecx >>> 0)); // 5c41c6: mov dword ptr [esp + 0x34], ecx
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, (R.edx >>> 0)); // 5c41ca: mov dword ptr [esp + 0x38], edx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x36) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5c41ce: mov dx, word ptr [esp + 0x36]
        R.sub(((R.edx >>> 0) & 0xffff), ((R.eax >>> 0) & 0xffff), 16); // 5c41d3: cmp dx, ax
        if (!R.cBE) { pc = 0x5c41ea; continue; } // 5c41d6: ja 0x5c41ea
        pc = 0x5c41d8; continue;
      case 0x5c41d8:
        if (R.cf) { pc = 0x5c41e6; continue; } // 5c41d8: jb 0x5c41e6
        pc = 0x5c41da; continue;
      case 0x5c41da:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5c41da: xor eax, eax
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.esi) | 0) >>> 0), 16); // 5c41dc: cmp cx, word ptr [esi]
        R.eax = ((R.eax & 0xffffff00) | (((!R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 5c41df: setg al
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c41e2: test eax, eax
        if (!R.zf) { pc = 0x5c41ea; continue; } // 5c41e4: jne 0x5c41ea
        pc = 0x5c41e6; continue;
      case 0x5c41e6:
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 5c41e6: xor al, al
        pc = 0x5c41ec; continue; // 5c41e8: jmp 0x5c41ec
      case 0x5c41ea:
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 5c41ea: mov al, 1
        pc = 0x5c41ec; continue;
      case 0x5c41ec:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 5c41ec: test al, al
        R.m.w8(((R.esp + 0x74) | 0) >>> 0, 0x1); // 5c41ee: mov byte ptr [esp + 0x74], 1
        if (!R.zf) { pc = 0x5c420d; continue; } // 5c41f3: jne 0x5c420d
        pc = 0x5c41f5; continue;
      case 0x5c41f5:
        R.eax = (R.m.u32(((R.esp + 0x7c) | 0) >>> 0)) | 0; // 5c41f5: mov eax, dword ptr [esp + 0x7c]
        R.ecx = (R.m.u32(((R.eax + 0x12) | 0) >>> 0)) | 0; // 5c41f9: mov ecx, dword ptr [eax + 0x12]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 5c41fc: call 0x68d1b0
        R.esi = ((R.eax >>> 0)) | 0; // 5c4201: mov esi, eax
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 5c4203: test esi, esi
        if (!R.zf) { pc = 0x5c416f; continue; } // 5c4205: jne 0x5c416f
        pc = 0x5c420b; continue;
      case 0x5c420b:
        pc = 0x5c420f; continue; // 5c420b: jmp 0x5c420f
      case 0x5c420d:
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 5c420d: xor ebx, ebx
        pc = 0x5c420f; continue;
      case 0x5c420f:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5c420f: mov cl, byte ptr [esp + 0x13]
        R.esi = (R.m.u32(((R.esp + 0x7c) | 0) >>> 0)) | 0; // 5c4213: mov esi, dword ptr [esp + 0x7c]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 5c4217: inc cl
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 5c4219: test ebx, ebx
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 5c421b: mov byte ptr [esp + 0x13], cl
        if (R.zf) { pc = 0x5c40e3; continue; } // 5c421f: je 0x5c40e3
        pc = 0x5c4225; continue;
      case 0x5c4225:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5c4225: mov eax, dword ptr [esi]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 5c4227: mov edx, dword ptr [0xae23b4]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 5c422d: add edx, eax
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 5c422f: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 5c4232: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 5c4235: add ecx, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x84) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5c4237: mov al, byte ptr [esp + 0x84]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 5c423e: test al, al
        R.ebx = (((R.edx + R.ecx * 4) | 0)) | 0; // 5c4240: lea ebx, [edx + ecx*4]
        if (R.cLE) { pc = 0x5c4360; continue; } // 5c4243: jle 0x5c4360
        pc = 0x5c4249; continue;
      case 0x5c4249:
        R.edi = (R.m.u32(((R.esp + 0x80) | 0) >>> 0)) | 0; // 5c4249: mov edi, dword ptr [esp + 0x80]
        R.ebp = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5c4250: movsx ebp, al
        pc = 0x5c4253; continue;
      case 0x5c4253:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 5c4253: mov eax, dword ptr [edi]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 5c4255: mov edx, dword ptr [0xae23b4]
        R.push(0x0); // 5c425b: push 0
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5c425d: mov eax, dword ptr [eax]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 5c425f: add edx, eax
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 5c4261: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 5c4264: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 5c4267: add ecx, eax
        R.eax = (((R.esp + 0x20) | 0)) | 0; // 5c4269: lea eax, [esp + 0x20]
        R.esi = (((R.edx + R.ecx * 4) | 0)) | 0; // 5c426d: lea esi, [edx + ecx*4]
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 5c4270: mov ecx, dword ptr [esp + 0x18]
        R.push((R.esi >>> 0)); // 5c4274: push esi
        R.push((R.eax >>> 0)); // 5c4275: push eax
        R.call(0x5c6b70, { n: 3, thisEcx: false, calleeClean: true }); // 5c4276: call 0x5c6b70
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c427b: test eax, eax
        if (R.zf) { pc = 0x5c4337; continue; } // 5c427d: je 0x5c4337
        pc = 0x5c4283; continue;
      case 0x5c4283:
        R.push(0x0); // 5c4283: push 0
        R.push((R.esi >>> 0)); // 5c4285: push esi
        R.esi = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 5c4286: mov esi, dword ptr [esp + 0x1c]
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 5c428a: lea ecx, [esp + 0x24]
        R.push((R.ecx >>> 0)); // 5c428e: push ecx
        R.push((R.ebx >>> 0)); // 5c428f: push ebx
        R.ecx = ((R.esi >>> 0)) | 0; // 5c4290: mov ecx, esi
        R.call(0x5c6f00, { n: 4, thisEcx: true, calleeClean: true }); // 5c4292: call 0x5c6f00
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c4297: test eax, eax
        if (R.zf) { pc = 0x5c4337; continue; } // 5c4299: je 0x5c4337
        pc = 0x5c429f; continue;
      case 0x5c429f:
        R.push((R.eax >>> 0)); // 5c429f: push eax
        R.ecx = ((R.esi >>> 0)) | 0; // 5c42a0: mov ecx, esi
        R.call(0x5c5570, { n: 1, thisEcx: true, calleeClean: true }); // 5c42a2: call 0x5c5570
        R.esi = (R.m.u32(((R.esp + 0x7c) | 0) >>> 0)) | 0; // 5c42a7: mov esi, dword ptr [esp + 0x7c]
        R.eax = (R.m.u32(((R.esi + 0x12) | 0) >>> 0)) | 0; // 5c42ab: mov eax, dword ptr [esi + 0x12]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c42ae: test eax, eax
        if (!R.zf) { pc = 0x5c42df; continue; } // 5c42b0: jne 0x5c42df
        pc = 0x5c42b2; continue;
      case 0x5c42b2:
        R.push(0xe); // 5c42b2: push 0xe
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 5c42b4: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5c42b9: add esp, 4
        R.m.w32(((R.esp + 0x84) | 0) >>> 0, (R.eax >>> 0)); // 5c42bc: mov dword ptr [esp + 0x84], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c42c3: test eax, eax
        R.m.w8(((R.esp + 0x74) | 0) >>> 0, 0x3); // 5c42c5: mov byte ptr [esp + 0x74], 3
        if (R.zf) { pc = 0x5c42d5; continue; } // 5c42ca: je 0x5c42d5
        pc = 0x5c42cc; continue;
      case 0x5c42cc:
        R.ecx = ((R.eax >>> 0)) | 0; // 5c42cc: mov ecx, eax
        R.call(0x68d020, { n: 0, thisEcx: true, calleeClean: false }); // 5c42ce: call 0x68d020
        pc = 0x5c42d7; continue; // 5c42d3: jmp 0x5c42d7
      case 0x5c42d5:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5c42d5: xor eax, eax
        pc = 0x5c42d7; continue;
      case 0x5c42d7:
        R.m.w8(((R.esp + 0x74) | 0) >>> 0, 0x1); // 5c42d7: mov byte ptr [esp + 0x74], 1
        R.m.w32(((R.esi + 0x12) | 0) >>> 0, (R.eax >>> 0)); // 5c42dc: mov dword ptr [esi + 0x12], eax
        pc = 0x5c42df; continue;
      case 0x5c42df:
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 5c42df: mov edx, dword ptr [edi]
        R.eax = (R.m.u32(((R.edx + 0x12) | 0) >>> 0)) | 0; // 5c42e1: mov eax, dword ptr [edx + 0x12]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c42e4: test eax, eax
        if (!R.zf) { pc = 0x5c4317; continue; } // 5c42e6: jne 0x5c4317
        pc = 0x5c42e8; continue;
      case 0x5c42e8:
        R.push(0xe); // 5c42e8: push 0xe
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 5c42ea: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5c42ef: add esp, 4
        R.m.w32(((R.esp + 0x84) | 0) >>> 0, (R.eax >>> 0)); // 5c42f2: mov dword ptr [esp + 0x84], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c42f9: test eax, eax
        R.m.w8(((R.esp + 0x74) | 0) >>> 0, 0x4); // 5c42fb: mov byte ptr [esp + 0x74], 4
        if (R.zf) { pc = 0x5c430b; continue; } // 5c4300: je 0x5c430b
        pc = 0x5c4302; continue;
      case 0x5c4302:
        R.ecx = ((R.eax >>> 0)) | 0; // 5c4302: mov ecx, eax
        R.call(0x68d020, { n: 0, thisEcx: true, calleeClean: false }); // 5c4304: call 0x68d020
        pc = 0x5c430d; continue; // 5c4309: jmp 0x5c430d
      case 0x5c430b:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5c430b: xor eax, eax
        pc = 0x5c430d; continue;
      case 0x5c430d:
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 5c430d: mov ecx, dword ptr [edi]
        R.m.w8(((R.esp + 0x74) | 0) >>> 0, 0x1); // 5c430f: mov byte ptr [esp + 0x74], 1
        R.m.w32(((R.ecx + 0x12) | 0) >>> 0, (R.eax >>> 0)); // 5c4314: mov dword ptr [ecx + 0x12], eax
        pc = 0x5c4317; continue;
      case 0x5c4317:
        R.ecx = (R.m.u32(((R.esi + 0x12) | 0) >>> 0)) | 0; // 5c4317: mov ecx, dword ptr [esi + 0x12]
        R.edx = (((R.esp + 0x1c) | 0)) | 0; // 5c431a: lea edx, [esp + 0x1c]
        R.push(0x8); // 5c431e: push 8
        R.push((R.edx >>> 0)); // 5c4320: push edx
        R.call(0x68d0d0, { n: 2, thisEcx: true, calleeClean: true }); // 5c4321: call 0x68d0d0
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 5c4326: mov ecx, dword ptr [edi]
        R.eax = (((R.esp + 0x1c) | 0)) | 0; // 5c4328: lea eax, [esp + 0x1c]
        R.push(0x8); // 5c432c: push 8
        R.push((R.eax >>> 0)); // 5c432e: push eax
        R.ecx = (R.m.u32(((R.ecx + 0x12) | 0) >>> 0)) | 0; // 5c432f: mov ecx, dword ptr [ecx + 0x12]
        R.call(0x68d0d0, { n: 2, thisEcx: true, calleeClean: true }); // 5c4332: call 0x68d0d0
        pc = 0x5c4337; continue;
      case 0x5c4337:
        R.edx = (((R.esp + 0x64) | 0)) | 0; // 5c4337: lea edx, [esp + 0x64]
        R.push(0x2); // 5c433b: push 2
        R.push((R.edx >>> 0)); // 5c433d: push edx
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 5c433e: lea ecx, [esp + 0x24]
        R.edi = (R.add((R.edi >>> 0), 0x4, 32)) | 0; // 5c4342: add edi, 4
        R.call(0x54c5b0, { n: 2, thisEcx: true, calleeClean: true }); // 5c4345: call 0x54c5b0
        R.push((R.eax >>> 0)); // 5c434a: push eax
        R.eax = (((R.esp + 0x60) | 0)) | 0; // 5c434b: lea eax, [esp + 0x60]
        R.push((R.eax >>> 0)); // 5c434f: push eax
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 5c4350: lea ecx, [esp + 0x24]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 5c4354: call 0x417c10
        R.ebp = (R.incdec((R.ebp >>> 0), -1, 32)) | 0; // 5c4359: dec ebp
        if (!R.zf) { pc = 0x5c4253; continue; } // 5c435a: jne 0x5c4253
        pc = 0x5c4360; continue;
      case 0x5c4360:
        R.ecx = (R.m.u32(((R.esp + 0x6c) | 0) >>> 0)) | 0; // 5c4360: mov ecx, dword ptr [esp + 0x6c]
        R.ebx = (R.pop()) | 0; // 5c4364: pop ebx
        R.edi = (R.pop()) | 0; // 5c4365: pop edi
        R.esi = (R.pop()) | 0; // 5c4366: pop esi
        R.eax = (0x1) | 0; // 5c4367: mov eax, 1
        R.ebp = (R.pop()) | 0; // 5c436c: pop ebp
        /* fs */ // 5c436d: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x68, 32)) | 0; // 5c4374: add esp, 0x68
        return R.ret(3); // 5c4377: ret 0xc
      default: throw new Error(`f_5c4040: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
