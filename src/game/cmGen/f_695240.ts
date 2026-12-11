// 0x695240 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 48f150=1tc, 4a4850=1tc, 4b02e0=2, 53b900=1, 53d980=3, 5409b0=1, 544820=1, 5c6710=1tc, 600a50=5, 68d1b0=0t, 68d1f0=1tc, 69aba0=2tc, 6a5d10=1c, 6a5fa0=8tc, 6a69c0=15tc, 6a9e60=2tc, 74b060=6tc, 7875e0=1c, 7a7eb0=1c
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';
import { ROT } from './x86';

const RO_696550_1u = [0x0, 0x0, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x0, 0x0, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x1, 0x0, 0x0, 0x83, 0xec, 0x8, 0x89, 0x4c, 0x24, 0x0, 0x53, 0x8b, 0x4c, 0x24, 0x10, 0x55, 0x56, 0x57, 0x80, 0x79, 0x1f, 0x1, 0xf, 0x84, 0xa3, 0x3, 0x0, 0x0, 0x8b, 0x44, 0x24, 0x24, 0x8b, 0x6c, 0x24, 0x20, 0x66, 0xc7, 0x0, 0x0, 0x0, 0x66, 0xc7, 0x45, 0x0, 0x0, 0x0, 0x8b, 0x41, 0xc, 0x8d, 0x14, 0x80, 0x8d, 0x4, 0x50, 0x8b, 0x15, 0xbc, 0x23, 0xae, 0x0, 0x8d, 0x4, 0x80, 0x8d, 0x34, 0x42, 0x8b, 0x44, 0x42, 0x61, 0x85, 0xc0, 0xf, 0x84, 0x6f, 0x3, 0x0, 0x0, 0x8b, 0x41, 0x8, 0x8b, 0x15, 0xb4, 0x23, 0xae, 0x0, 0x3, 0xd0, 0x6a, 0x0, 0x8d, 0xc, 0xc0, 0x6a, 0x0, 0xc1, 0xe1, 0x4, 0x3, 0xc8, 0x6a, 0x1, 0x6a, 0x0, 0x8d, 0x3c, 0x8a, 0x57, 0xe8, 0x6f, 0xa4, 0xf6, 0xff, 0x83, 0xc4, 0x14, 0x85, 0xc0, 0x8b, 0x46, 0x39, 0x74, 0xd, 0x6a, 0x1, 0x6a, 0xff, 0x85, 0xc0, 0x6a, 0x0, 0x74, 0x16, 0x50, 0xeb, 0x14, 0x85, 0xc0, 0x74, 0x9, 0x6a, 0x1, 0x6a, 0xff, 0x6a, 0x0, 0x50, 0xeb, 0x7, 0x6a, 0x0, 0x6a, 0xff, 0x6a, 0x0, 0x57, 0x8b, 0xd, 0x50, 0x10, 0xae, 0x0, 0x56, 0xe8, 0x48, 0xa6, 0xe3, 0xff, 0x8b, 0xd8, 0x85, 0xdb, 0x89, 0x5c, 0x24, 0x20, 0x75, 0x9, 0xbb, 0x1, 0x0, 0x0, 0x0, 0x89, 0x5c, 0x24, 0x20, 0x8b, 0x4c, 0x24, 0x1c, 0x6a, 0x1, 0x6a, 0x0, 0x6a, 0x0, 0x6a, 0x0, 0xe8, 0x34, 0x14, 0x25, 0x0, 0x85, 0xff, 0x89, 0x44, 0x24, 0x1c, 0xf, 0x84, 0x38, 0x1, 0x0, 0x0, 0x8b, 0x7, 0xdb, 0x44, 0x24, 0x20, 0x8d, 0xc];

export function f_695240(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x695240;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x695240:
        R.esp = (R.sub((R.esp >>> 0), 0x2c, 32)) | 0; // 695240: sub esp, 0x2c
        R.eax = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 695243: mov eax, dword ptr [esp + 0x3c]
        R.push((R.ebx >>> 0)); // 695247: push ebx
        R.push((R.ebp >>> 0)); // 695248: push ebp
        R.push((R.esi >>> 0)); // 695249: push esi
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 69524a: xor esi, esi
        R.push((R.edi >>> 0)); // 69524c: push edi
        R.edi = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 69524d: mov edi, dword ptr [esp + 0x44]
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 695251: cmp eax, esi
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.ecx >>> 0)); // 695253: mov dword ptr [esp + 0x28], ecx
        if (R.zf) { pc = 0x69525e; continue; } // 695257: je 0x69525e
        pc = 0x695259; continue;
      case 0x695259:
        R.ebp = (R.m.u32(((R.edi + 0x20) | 0) >>> 0)) | 0; // 695259: mov ebp, dword ptr [edi + 0x20]
        pc = 0x695261; continue; // 69525c: jmp 0x695261
      case 0x69525e:
        R.ebp = (R.m.u32(((R.edi + 0x1c) | 0) >>> 0)) | 0; // 69525e: mov ebp, dword ptr [edi + 0x1c]
        pc = 0x695261; continue;
      case 0x695261:
        R.ebx = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 695261: mov ebx, dword ptr [esp + 0x40]
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 695265: cmp eax, esi
        R.eax = (R.m.u32(((R.edi + 0x14) | 0) >>> 0)) | 0; // 695267: mov eax, dword ptr [edi + 0x14]
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.ebp >>> 0)); // 69526a: mov dword ptr [esp + 0x20], ebp
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, R.zf ? 1 : 0); // 69526e: sete byte ptr [esp + 0x13]
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 695273: cmp eax, esi
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, 0x0); // 695275: mov dword ptr [esp + 0x34], 0
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, 0x3fe00000); // 69527d: mov dword ptr [esp + 0x38], 0x3fe00000
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.esi >>> 0)); // 695285: mov dword ptr [esp + 0x1c], esi
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.esi >>> 0)); // 695289: mov dword ptr [esp + 0x18], esi
        if (!R.zf) { pc = 0x69529a; continue; } // 69528d: jne 0x69529a
        pc = 0x69528f; continue;
      case 0x69528f:
        R.fpush(0.01); // 69528f: fld qword ptr [0x967898]
        pc = 0x6953b4; continue; // 695295: jmp 0x6953b4
      case 0x69529a:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 69529a: mov eax, dword ptr [edi]
        R.ecx = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 69529c: mov ecx, dword ptr [0xadadfc]
        R.push((R.ebx >>> 0)); // 6952a2: push ebx
        R.ecx = (R.m.u32(((R.ecx + R.eax * 4) | 0) >>> 0)) | 0; // 6952a3: mov ecx, dword ptr [ecx + eax*4]
        R.call(0x48f150, { n: 1, thisEcx: true, calleeClean: true }); // 6952a6: call 0x48f150
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6952ab: test eax, eax
        if (!R.zf) { pc = 0x6952ba; continue; } // 6952ad: jne 0x6952ba
        pc = 0x6952af; continue;
      case 0x6952af:
        R.fpush(0.2); // 6952af: fld qword ptr [0x968918]
        pc = 0x6953b4; continue; // 6952b5: jmp 0x6953b4
      case 0x6952ba:
        R.edx = (R.m.u32(((R.edi + 0x14) | 0) >>> 0)) | 0; // 6952ba: mov edx, dword ptr [edi + 0x14]
        R.ecx = (R.m.u32(((0xae2c74) | 0) >>> 0)) | 0; // 6952bd: mov ecx, dword ptr [0xae2c74]
        R.push((R.edx >>> 0)); // 6952c3: push edx
        R.call(0x5c6710, { n: 1, thisEcx: true, calleeClean: true }); // 6952c4: call 0x5c6710
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6952c9: test eax, eax
        if (R.zf) { pc = 0x6952f3; continue; } // 6952cb: je 0x6952f3
        pc = 0x6952cd; continue;
      case 0x6952cd:
        R.eax = (R.m.u32(((R.edi + 0x1c) | 0) >>> 0)) | 0; // 6952cd: mov eax, dword ptr [edi + 0x1c]
        R.push((R.eax >>> 0)); // 6952d0: push eax
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 6952d1: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6952d6: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6952d9: test eax, eax
        if (R.zf) { pc = 0x6952e8; continue; } // 6952db: je 0x6952e8
        pc = 0x6952dd; continue;
      case 0x6952dd:
        R.fpush(0.67); // 6952dd: fld qword ptr [0x968f80]
        pc = 0x6953b4; continue; // 6952e3: jmp 0x6953b4
      case 0x6952e8:
        R.fpush(0.05); // 6952e8: fld qword ptr [0x967888]
        pc = 0x6953b4; continue; // 6952ee: jmp 0x6953b4
      case 0x6952f3:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x40) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6952f3: mov al, byte ptr [edi + 0x40]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6952f6: test al, al
        if (R.zf) { pc = 0x6953ae; continue; } // 6952f8: je 0x6953ae
        pc = 0x6952fe; continue;
      case 0x6952fe:
        R.ecx = (R.m.u32(((R.edi + 0x1c) | 0) >>> 0)) | 0; // 6952fe: mov ecx, dword ptr [edi + 0x1c]
        R.eax = (R.m.u32(((R.edi + 0x14) | 0) >>> 0)) | 0; // 695301: mov eax, dword ptr [edi + 0x14]
        R.sub((R.eax >>> 0), R.m.u32(((R.ecx + 0x57) | 0) >>> 0), 32); // 695304: cmp eax, dword ptr [ecx + 0x57]
        if (!R.zf) { pc = 0x695330; continue; } // 695307: jne 0x695330
        pc = 0x695309; continue;
      case 0x695309:
        R.edx = (((R.m.u16(((R.eax + 0x69) | 0) >>> 0)) << 16 >> 16)) | 0; // 695309: movsx edx, word ptr [eax + 0x69]
        R.fpush(1.0); // 69530d: fld qword ptr [0x967890]
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.edx >>> 0)); // 695313: mov dword ptr [esp + 0x24], edx
        R.fpush(R.m.s32(((R.esp + 0x24) | 0) >>> 0)); // 695317: fild dword ptr [esp + 0x24]
        R.st[0] = R.st[0] * 0.06; // 69531b: fmul qword ptr [0x96d1e0]
        R.st[0] = R.st[0] + 0.27; // 695321: fadd qword ptr [0x96d1d8]
        R.m.wf64(((R.esp + 0x34) | 0) >>> 0, R.st[0]); R.fpop(); // 695327: fstp qword ptr [esp + 0x34]
        pc = 0x6953b4; continue; // 69532b: jmp 0x6953b4
      case 0x695330:
        R.eax = (((R.m.u16(((R.eax + 0x69) | 0) >>> 0)) << 16 >> 16)) | 0; // 695330: movsx eax, word ptr [eax + 0x69]
        R.ecx = (((R.m.u16(((R.ebx + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 695334: movsx ecx, word ptr [ebx + 0x80]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 69533b: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 69533e: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 695341: lea eax, [eax + eax*4]
        R.eax = (R.shl((R.eax >>> 0), 0x2, 32)) | 0; // 695344: shl eax, 2
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 695347: sub eax, ecx
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.eax >>> 0)); // 695349: mov dword ptr [esp + 0x24], eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x3a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 69534d: mov al, byte ptr [edi + 0x3a]
        R.fpush(R.m.s32(((R.esp + 0x24) | 0) >>> 0)); // 695350: fild dword ptr [esp + 0x24]
        R.sub(((R.eax >>> 0) & 0xff), 0x8, 8); // 695354: cmp al, 8
        R.st[0] = Math.abs(R.st[0]); // 695356: fabs 
        R.st[0] = R.st[0] * 6.666666666666667e-05; // 695358: fmul qword ptr [0x968d78]
        R.st[0] = 1.0 - R.st[0]; // 69535e: fsubr qword ptr [0x967890]
        if (!R.zf) { pc = 0x69536c; continue; } // 695364: jne 0x69536c
        pc = 0x695366; continue;
      case 0x695366:
        R.st[0] = R.st[0] * 1.25; // 695366: fmul qword ptr [0x968928]
        pc = 0x69536c; continue;
      case 0x69536c:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x30) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 69536c: mov ax, word ptr [edi + 0x30]
        R.sub(((R.eax >>> 0) & 0xffff), 0x78, 16); // 695370: cmp ax, 0x78
        if (!R.zf) { pc = 0x69537e; continue; } // 695374: jne 0x69537e
        pc = 0x695376; continue;
      case 0x695376:
        R.st[0] = R.st[0] * 1.25; // 695376: fmul qword ptr [0x968928]
        pc = 0x6953b4; continue; // 69537c: jmp 0x6953b4
      case 0x69537e:
        R.sub(((R.eax >>> 0) & 0xffff), 0x82, 16); // 69537e: cmp ax, 0x82
        if (!R.zf) { pc = 0x69538c; continue; } // 695382: jne 0x69538c
        pc = 0x695384; continue;
      case 0x695384:
        R.st[0] = R.st[0] * 1.5; // 695384: fmul qword ptr [0x968940]
        pc = 0x6953b4; continue; // 69538a: jmp 0x6953b4
      case 0x69538c:
        R.sub(((R.eax >>> 0) & 0xffff), 0x8c, 16); // 69538c: cmp ax, 0x8c
        if (!R.zf) { pc = 0x69539a; continue; } // 695390: jne 0x69539a
        pc = 0x695392; continue;
      case 0x695392:
        R.st[0] = R.st[0] * 0.75; // 695392: fmul qword ptr [0x969040]
        pc = 0x6953b4; continue; // 695398: jmp 0x6953b4
      case 0x69539a:
        R.sub(((R.eax >>> 0) & 0xffff), 0x96, 16); // 69539a: cmp ax, 0x96
        if (!R.zf) { pc = 0x6953a4; continue; } // 69539e: jne 0x6953a4
        pc = 0x6953a0; continue;
      case 0x6953a0:
        R.st[0] = R.st[0] + R.st[0]; // 6953a0: fadd st(0), st(0)
        pc = 0x6953b4; continue; // 6953a2: jmp 0x6953b4
      case 0x6953a4:
        R.sub(((R.eax >>> 0) & 0xffff), 0xa0, 16); // 6953a4: cmp ax, 0xa0
        if (!R.zf) { pc = 0x6953b4; continue; } // 6953a8: jne 0x6953b4
        pc = 0x6953aa; continue;
      case 0x6953aa:
        R.st[0] = R.st[0] + R.st[0]; // 6953aa: fadd st(0), st(0)
        pc = 0x6953b4; continue; // 6953ac: jmp 0x6953b4
      case 0x6953ae:
        R.fpush(0.1); // 6953ae: fld qword ptr [0x967880]
        pc = 0x6953b4; continue;
      case 0x6953b4:
        R.m.wf64(((R.esp + 0x2c) | 0) >>> 0, R.st[0]); R.fpop(); // 6953b4: fstp qword ptr [esp + 0x2c]
        R.push((R.ebx >>> 0)); // 6953b8: push ebx
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.esi >>> 0)); // 6953b9: mov dword ptr [esp + 0x18], esi
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 6953bd: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6953c2: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6953c5: test eax, eax
        R.eax = (R.m.u32(((R.edi + 0x18) | 0) >>> 0)) | 0; // 6953c7: mov eax, dword ptr [edi + 0x18]
        if (R.zf) { pc = 0x69540e; continue; } // 6953ca: je 0x69540e
        pc = 0x6953cc; continue;
      case 0x6953cc:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6953cc: test eax, eax
        if (R.zf) { pc = 0x6953e1; continue; } // 6953ce: je 0x6953e1
        pc = 0x6953d0; continue;
      case 0x6953d0:
        R.ecx = (R.m.u32(((R.eax + 0x38) | 0) >>> 0)) | 0; // 6953d0: mov ecx, dword ptr [eax + 0x38]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6953d3: test ecx, ecx
        if (R.zf) { pc = 0x6953e1; continue; } // 6953d5: je 0x6953e1
        pc = 0x6953d7; continue;
      case 0x6953d7:
        R.edx = (R.m.u32(((R.ecx + 0x1f) | 0) >>> 0)) | 0; // 6953d7: mov edx, dword ptr [ecx + 0x1f]
        R.ecx = (R.m.u32(((R.ebx + 0x53) | 0) >>> 0)) | 0; // 6953da: mov ecx, dword ptr [ebx + 0x53]
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 6953dd: cmp edx, ecx
        if (R.zf) { pc = 0x69542c; continue; } // 6953df: je 0x69542c
        pc = 0x6953e1; continue;
      case 0x6953e1:
        R.sub(R.m.u32(((R.ebx + 0x69) | 0) >>> 0), (R.eax >>> 0), 32); // 6953e1: cmp dword ptr [ebx + 0x69], eax
        if (R.zf) { pc = 0x69542c; continue; } // 6953e4: je 0x69542c
        pc = 0x6953e6; continue;
      case 0x6953e6:
        R.sub(R.m.u32(((R.ebp + 0x69) | 0) >>> 0), (R.eax >>> 0), 32); // 6953e6: cmp dword ptr [ebp + 0x69], eax
        if (!R.zf) { pc = 0x6953f2; continue; } // 6953e9: jne 0x6953f2
        pc = 0x6953eb; continue;
      case 0x6953eb:
        R.esi = (0x14) | 0; // 6953eb: mov esi, 0x14
        pc = 0x695431; continue; // 6953f0: jmp 0x695431
      case 0x6953f2:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6953f2: test eax, eax
        if (R.zf) { pc = 0x695435; continue; } // 6953f4: je 0x695435
        pc = 0x6953f6; continue;
      case 0x6953f6:
        R.eax = (R.m.u32(((R.eax + 0x38) | 0) >>> 0)) | 0; // 6953f6: mov eax, dword ptr [eax + 0x38]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6953f9: test eax, eax
        if (R.zf) { pc = 0x695435; continue; } // 6953fb: je 0x695435
        pc = 0x6953fd; continue;
      case 0x6953fd:
        R.eax = (R.m.u32(((R.eax + 0x1f) | 0) >>> 0)) | 0; // 6953fd: mov eax, dword ptr [eax + 0x1f]
        R.ecx = (R.m.u32(((R.ebp + 0x53) | 0) >>> 0)) | 0; // 695400: mov ecx, dword ptr [ebp + 0x53]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 695403: cmp eax, ecx
        if (!R.zf) { pc = 0x695435; continue; } // 695405: jne 0x695435
        pc = 0x695407; continue;
      case 0x695407:
        R.esi = (0x14) | 0; // 695407: mov esi, 0x14
        pc = 0x695431; continue; // 69540c: jmp 0x695431
      case 0x69540e:
        R.sub(R.m.u32(((R.ebx + 0x69) | 0) >>> 0), (R.eax >>> 0), 32); // 69540e: cmp dword ptr [ebx + 0x69], eax
        if (R.zf) { pc = 0x69542c; continue; } // 695411: je 0x69542c
        pc = 0x695413; continue;
      case 0x695413:
        R.sub(R.m.u32(((R.ebp + 0x69) | 0) >>> 0), (R.eax >>> 0), 32); // 695413: cmp dword ptr [ebp + 0x69], eax
        if (!R.zf) { pc = 0x695435; continue; } // 695416: jne 0x695435
        pc = 0x695418; continue;
      case 0x695418:
        R.esi = (R.m.u32(((R.ebp + 0x53) | 0) >>> 0)) | 0; // 695418: mov esi, dword ptr [ebp + 0x53]
        R.edi = (R.m.u32(((R.ebx + 0x53) | 0) >>> 0)) | 0; // 69541b: mov edi, dword ptr [ebx + 0x53]
        R.esi = (R.sub((R.esi >>> 0), (R.edi >>> 0), 32)) | 0; // 69541e: sub esi, edi
        R.esi = (R.neg((R.esi >>> 0), 32)) | 0; // 695420: neg esi
        R.esi = (R.sub((R.esi >>> 0), (R.esi >>> 0), 32, R.cf ? 1 : 0)) | 0; // 695422: sbb esi, esi
        R.esi = (R.logic((R.esi >>> 0) & 0xa, 32)) | 0; // 695424: and esi, 0xa
        R.esi = (R.add((R.esi >>> 0), 0x14, 32)) | 0; // 695427: add esi, 0x14
        pc = 0x695431; continue; // 69542a: jmp 0x695431
      case 0x69542c:
        R.esi = (0xffffffec) | 0; // 69542c: mov esi, 0xffffffec
        pc = 0x695431; continue;
      case 0x695431:
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.esi >>> 0)); // 695431: mov dword ptr [esp + 0x14], esi
        pc = 0x695435; continue;
      case 0x695435:
        R.eax = (R.m.u32(((R.esp + 0x48) | 0) >>> 0)) | 0; // 695435: mov eax, dword ptr [esp + 0x48]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 695439: test eax, eax
        if (R.zf) { pc = 0x69571d; continue; } // 69543b: je 0x69571d
        pc = 0x695441; continue;
      case 0x695441:
        R.eax = (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) << 24 >> 24)) | 0; // 695441: movsx eax, byte ptr [esp + 0x13]
        R.ecx = ((R.eax >>> 0)) | 0; // 695446: mov ecx, eax
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 695448: xor edi, edi
        R.ecx = (R.shl((R.ecx >>> 0), 0x6, 32)) | 0; // 69544a: shl ecx, 6
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 69544d: add ecx, eax
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 69544f: xor ebx, ebx
        R.ecx = (((R.eax + R.ecx * 2) | 0)) | 0; // 695451: lea ecx, [eax + ecx*2]
        R.edx = (((R.ecx + R.ecx * 2) | 0)) | 0; // 695454: lea edx, [ecx + ecx*2]
        R.ecx = (R.m.u32(((R.esp + 0x48) | 0) >>> 0)) | 0; // 695457: mov ecx, dword ptr [esp + 0x48]
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 69545b: add eax, ecx
        R.ebp = (((R.eax + R.edx * 4) | 0)) | 0; // 69545d: lea ebp, [eax + edx*4]
        R.esi = (((R.ebp + 0x1c4) | 0)) | 0; // 695460: lea esi, [ebp + 0x1c4]
        pc = 0x69546c; continue; // 695466: jmp 0x69546c
      case 0x695468:
        R.ecx = (R.m.u32(((R.esp + 0x48) | 0) >>> 0)) | 0; // 695468: mov ecx, dword ptr [esp + 0x48]
        pc = 0x69546c; continue;
      case 0x69546c:
        R.sub(R.m.u32(((R.esi + -0x34) | 0) >>> 0), 0xffffffff, 32); // 69546c: cmp dword ptr [esi - 0x34], -1
        if (R.zf) { pc = 0x6954ff; continue; } // 695470: je 0x6954ff
        pc = 0x695476; continue;
      case 0x695476:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x4c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 695476: mov al, byte ptr [ecx + 0x4c]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 695479: test al, al
        if (R.zf) { pc = 0x695486; continue; } // 69547b: je 0x695486
        pc = 0x69547d; continue;
      case 0x69547d:
        R.sub((R.ebx >>> 0), 0xb, 32); // 69547d: cmp ebx, 0xb
        if (!R.cL) { pc = 0x6954ac; continue; } // 695480: jge 0x6954ac
        pc = 0x695482; continue;
      case 0x695482:
        R.eax = ((R.eax & 0xffffff00) | (((0x5a) & 0xff) << 0)) | 0; // 695482: mov al, 0x5a
        pc = 0x6954e6; continue; // 695484: jmp 0x6954e6
      case 0x695486:
        R.sub((R.ebx >>> 0), 0xb, 32); // 695486: cmp ebx, 0xb
        if (!R.cL) { pc = 0x6954ac; continue; } // 695489: jge 0x6954ac
        pc = 0x69548b; continue;
      case 0x69548b:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 69548b: mov al, byte ptr [esi]
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 69548d: cmp al, 0xff
        if (R.cLE) { pc = 0x6954a0; continue; } // 69548f: jle 0x6954a0
        pc = 0x695491; continue;
      case 0x695491:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.ecx + 0x4d) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 695491: mov cx, word ptr [ecx + 0x4d]
        R.edx = ((R.edx & 0xffff0000) | (((((((R.eax >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 695495: movsx dx, al
        R.ecx = ((R.ecx & 0xffff0000) | (((R.sub(((R.ecx >>> 0) & 0xffff), ((R.edx >>> 0) & 0xffff), 16)) & 0xffff) << 0)) | 0; // 695499: sub cx, dx
        R.edi = (R.add((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 69549c: add edi, ecx
        pc = 0x6954e2; continue; // 69549e: jmp 0x6954e2
      case 0x6954a0:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + -0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6954a0: mov al, byte ptr [esi - 4]
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 6954a3: cmp al, 0xff
        if (!R.cLE) { pc = 0x6954e2; continue; } // 6954a5: jg 0x6954e2
        pc = 0x6954a7; continue;
      case 0x6954a7:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x4d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6954a7: mov al, byte ptr [ecx + 0x4d]
        pc = 0x6954e2; continue; // 6954aa: jmp 0x6954e2
      case 0x6954ac:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + -0x2) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6954ac: mov dl, byte ptr [esi - 2]
        R.sub(((R.edx >>> 0) & 0xff), 0xff, 8); // 6954af: cmp dl, 0xff
        if (R.zf) { pc = 0x6954ff; continue; } // 6954b2: je 0x6954ff
        pc = 0x6954b4; continue;
      case 0x6954b4:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6954b4: mov cl, byte ptr [esi]
        R.sub(((R.ecx >>> 0) & 0xff), 0xff, 8); // 6954b6: cmp cl, 0xff
        if (R.cLE) { pc = 0x6954d2; continue; } // 6954b9: jle 0x6954d2
        pc = 0x6954bb; continue;
      case 0x6954bb:
        R.eax = ((R.eax & 0xffffff00) | (((((R.ecx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6954bb: mov al, cl
        R.eax = ((R.eax & 0xffffff00) | (((R.sub(((R.eax >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6954bd: sub al, dl
        R.edx = ((R.edx & 0xffff0000) | (((((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 6954bf: movsx dx, cl
        R.ecx = (R.m.u32(((R.esp + 0x48) | 0) >>> 0)) | 0; // 6954c3: mov ecx, dword ptr [esp + 0x48]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.ecx + 0x4d) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6954c7: mov cx, word ptr [ecx + 0x4d]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.sub(((R.ecx >>> 0) & 0xffff), ((R.edx >>> 0) & 0xffff), 16)) & 0xffff) << 0)) | 0; // 6954cb: sub cx, dx
        R.edi = (R.add((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 6954ce: add edi, ecx
        pc = 0x6954e2; continue; // 6954d0: jmp 0x6954e2
      case 0x6954d2:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + -0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6954d2: mov al, byte ptr [esi - 4]
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 6954d5: cmp al, 0xff
        if (!R.cLE) { pc = 0x6954e0; continue; } // 6954d7: jg 0x6954e0
        pc = 0x6954d9; continue;
      case 0x6954d9:
        R.eax = (R.m.u32(((R.esp + 0x48) | 0) >>> 0)) | 0; // 6954d9: mov eax, dword ptr [esp + 0x48]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + 0x4d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6954dd: mov al, byte ptr [eax + 0x4d]
        pc = 0x6954e0; continue;
      case 0x6954e0:
        R.eax = ((R.eax & 0xffffff00) | (((R.sub(((R.eax >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6954e0: sub al, dl
        pc = 0x6954e2; continue;
      case 0x6954e2:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6954e2: test al, al
        if (R.zf) { pc = 0x6954ff; continue; } // 6954e4: je 0x6954ff
        pc = 0x6954e6; continue;
      case 0x6954e6:
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 6954e6: mov ecx, dword ptr [esp + 0x18]
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6954ea: movsx eax, al
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6954ed: add ecx, eax
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ecx >>> 0)); // 6954ef: mov dword ptr [esp + 0x18], ecx
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 6954f3: xor ecx, ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x1) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6954f5: mov cl, byte ptr [esi + 1]
        { const p = BigInt((((R.eax >>> 0)) | 0)) * BigInt((((R.ecx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.ecx = (Number(BigInt.asIntN(32, p))) | 0; } // 6954f8: imul ecx, eax
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, R.add(R.m.u32(((R.esp + 0x1c) | 0) >>> 0), (R.ecx >>> 0), 32)); // 6954fb: add dword ptr [esp + 0x1c], ecx
        pc = 0x6954ff; continue;
      case 0x6954ff:
        R.ebx = (R.incdec((R.ebx >>> 0), 1, 32)) | 0; // 6954ff: inc ebx
        R.esi = (R.add((R.esi >>> 0), 0x49, 32)) | 0; // 695500: add esi, 0x49
        R.sub((R.ebx >>> 0), 0x14, 32); // 695503: cmp ebx, 0x14
        if (R.cL) { pc = 0x695468; continue; } // 695506: jl 0x695468
        pc = 0x69550c; continue;
      case 0x69550c:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 69550c: mov eax, dword ptr [esp + 0x18]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 695510: test eax, eax
        if (R.zf) { pc = 0x69551e; continue; } // 695512: je 0x69551e
        pc = 0x695514; continue;
      case 0x695514:
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 695514: fild dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] / R.m.s32(((R.esp + 0x18) | 0) >>> 0); // 695518: fidiv dword ptr [esp + 0x18]
        pc = 0x695522; continue; // 69551c: jmp 0x695522
      case 0x69551e:
        R.fpush(R.f64(((R.esp + 0x34) | 0))); // 69551e: fld qword ptr [esp + 0x34]
        pc = 0x695522; continue;
      case 0x695522:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 695522: mov dl, byte ptr [esp + 0x13]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 695526: xor eax, eax
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 695528: xor ecx, ecx
        R.ebx = (R.m.u32(((R.esp + 0x48) | 0) >>> 0)) | 0; // 69552a: mov ebx, dword ptr [esp + 0x48]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 69552e: test dl, dl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 695530: sete cl
        R.edx = ((R.ecx >>> 0)) | 0; // 695533: mov edx, ecx
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x127) | 0) >>> 0)) & 0xff) << 0)) | 0; // 695535: mov al, byte ptr [ebp + 0x127]
        R.edx = (R.shl((R.edx >>> 0), 0x6, 32)) | 0; // 69553b: shl edx, 6
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 69553e: add edx, ecx
        R.edx = (((R.ecx + R.edx * 2) | 0)) | 0; // 695540: lea edx, [ecx + edx*2]
        R.ecx = (R.add((R.ecx >>> 0), (R.ebx >>> 0), 32)) | 0; // 695543: add ecx, ebx
        R.edx = (((R.edx + R.edx * 2) | 0)) | 0; // 695545: lea edx, [edx + edx*2]
        R.esi = (((R.ecx + R.edx * 4) | 0)) | 0; // 695548: lea esi, [ecx + edx*4]
        R.edx = (((R.eax + -0xa) | 0)) | 0; // 69554b: lea edx, [eax - 0xa]
        R.m.w32(((R.esp + 0x48) | 0) >>> 0, (R.edx >>> 0)); // 69554e: mov dword ptr [esp + 0x48], edx
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 695552: xor ecx, ecx
        R.fpush(R.m.s32(((R.esp + 0x48) | 0) >>> 0)); // 695554: fild dword ptr [esp + 0x48]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x128) | 0) >>> 0)) & 0xff) << 0)) | 0; // 695558: mov cl, byte ptr [ebp + 0x128]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 69555e: xor edx, edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x127) | 0) >>> 0)) & 0xff) << 0)) | 0; // 695560: mov dl, byte ptr [esi + 0x127]
        R.ecx = (R.sub((R.ecx >>> 0), 0xa, 32)) | 0; // 695566: sub ecx, 0xa
        R.st[0] = R.st[0] * 0.03333333333333333; // 695569: fmul qword ptr [0x969020]
        R.m.w32(((R.esp + 0x48) | 0) >>> 0, (R.ecx >>> 0)); // 69556f: mov dword ptr [esp + 0x48], ecx
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 695573: sub eax, edx
        R.st[0] = R.st[0] + R.st[1]; // 695575: fadd st(1)
        R.fpush(R.m.s32(((R.esp + 0x48) | 0) >>> 0)); // 695577: fild dword ptr [esp + 0x48]
        R.m.w32(((R.esp + 0x48) | 0) >>> 0, (R.eax >>> 0)); // 69557b: mov dword ptr [esp + 0x48], eax
        R.st[0] = R.st[0] * 0.03333333333333333; // 69557f: fmul qword ptr [0x969020]
        R.eax = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 695585: movsx eax, di
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 695588: faddp st(1)
        R.fpush(R.m.s32(((R.esp + 0x48) | 0) >>> 0)); // 69558a: fild dword ptr [esp + 0x48]
        R.m.w32(((R.esp + 0x48) | 0) >>> 0, (R.eax >>> 0)); // 69558e: mov dword ptr [esp + 0x48], eax
        R.st[0] = R.st[0] * 0.02; // 695592: fmul qword ptr [0x968a98]
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 695598: faddp st(1)
        R.fpush(R.m.s32(((R.esp + 0x48) | 0) >>> 0)); // 69559a: fild dword ptr [esp + 0x48]
        R.st[0] = R.st[0] * 0.006666666666666667; // 69559e: fmul qword ptr [0x96d1d0]
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 6955a4: faddp st(1)
        R.st[0] = R.st[0] + 0.1; // 6955a6: fadd qword ptr [0x967880]
        R.st[0] = R.st[0] * 67.0; // 6955ac: fmul qword ptr [0x96d1c8]
        R.st[0] = R.st[0] - 470.0; // 6955b2: fsub qword ptr [0x96d1c0]
        R.st[0] = R.st[0] * R.f64(((R.esp + 0x34) | 0)); // 6955b8: fmul qword ptr [esp + 0x34]
        R.ftol(); // 6955bc: call 0x945640
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 6955c1: mov ecx, dword ptr [esp + 0x14]
        R.edi = (((R.esi + 0x1c0) | 0)) | 0; // 6955c5: lea edi, [esi + 0x1c0]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6955cb: add ecx, eax
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 6955cd: xor ebp, ebp
        R.fpop(); // 6955cf: fstp st(0)
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 6955d1: mov dword ptr [esp + 0x14], ecx
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ebp >>> 0)); // 6955d5: mov dword ptr [esp + 0x18], ebp
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ebp >>> 0)); // 6955d9: mov dword ptr [esp + 0x1c], ebp
        pc = 0x6955dd; continue;
      case 0x6955dd:
        R.eax = (R.m.u32(((R.edi + -0x30) | 0) >>> 0)) | 0; // 6955dd: mov eax, dword ptr [edi - 0x30]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 6955e0: cmp eax, -1
        if (R.zf) { pc = 0x69569d; continue; } // 6955e3: je 0x69569d
        pc = 0x6955e9; continue;
      case 0x6955e9:
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 6955e9: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 6955ec: lea eax, [eax + ecx*2]
        R.ecx = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 6955ef: mov ecx, dword ptr [esp + 0x40]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 6955f3: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 6955f6: mov eax, dword ptr [0xae23bc]
        R.esi = (((R.eax + R.edx * 2) | 0)) | 0; // 6955fb: lea esi, [eax + edx*2]
        R.edx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 6955fe: mov edx, dword ptr [esp + 0x20]
        R.eax = (R.m.u32(((R.ecx + 0x53) | 0) >>> 0)) | 0; // 695602: mov eax, dword ptr [ecx + 0x53]
        R.sub(R.m.u32(((R.edx + 0x53) | 0) >>> 0), (R.eax >>> 0), 32); // 695605: cmp dword ptr [edx + 0x53], eax
        if (!R.zf) { pc = 0x695613; continue; } // 695608: jne 0x695613
        pc = 0x69560a; continue;
      case 0x69560a:
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 69560a: mov eax, dword ptr [esi + 0x61]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.eax + 0xb) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 69560d: mov dx, word ptr [eax + 0xb]
        pc = 0x695641; continue; // 695611: jmp 0x695641
      case 0x695613:
        R.sub(R.m.u32(((R.esi + 0x1a) | 0) >>> 0), (R.eax >>> 0), 32); // 695613: cmp dword ptr [esi + 0x1a], eax
        if (!R.zf) { pc = 0x695621; continue; } // 695616: jne 0x695621
        pc = 0x695618; continue;
      case 0x695618:
        R.ecx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 695618: mov ecx, dword ptr [esi + 0x61]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.ecx + 0x9) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 69561b: mov dx, word ptr [ecx + 9]
        pc = 0x695641; continue; // 69561f: jmp 0x695641
      case 0x695621:
        R.push(0x1); // 695621: push 1
        R.push((R.eax >>> 0)); // 695623: push eax
        R.push((R.esi >>> 0)); // 695624: push esi
        R.call(0x53d980, { n: 3, thisEcx: false, calleeClean: false }); // 695625: call 0x53d980
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 69562a: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 69562d: test eax, eax
        if (!R.zf) { pc = 0x69563a; continue; } // 69562f: jne 0x69563a
        pc = 0x695631; continue;
      case 0x695631:
        R.edx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 695631: mov edx, dword ptr [esi + 0x61]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edx + 0x9) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 695634: mov dx, word ptr [edx + 9]
        pc = 0x695641; continue; // 695638: jmp 0x695641
      case 0x69563a:
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 69563a: mov eax, dword ptr [esi + 0x61]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.eax + 0xd) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 69563d: mov dx, word ptr [eax + 0xd]
        pc = 0x695641; continue;
      case 0x695641:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebx + 0x4c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 695641: mov al, byte ptr [ebx + 0x4c]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 695644: test al, al
        if (R.zf) { pc = 0x695651; continue; } // 695646: je 0x695651
        pc = 0x695648; continue;
      case 0x695648:
        R.sub((R.ebp >>> 0), 0xb, 32); // 695648: cmp ebp, 0xb
        if (!R.cL) { pc = 0x695668; continue; } // 69564b: jge 0x695668
        pc = 0x69564d; continue;
      case 0x69564d:
        R.eax = ((R.eax & 0xffffff00) | (((0x5a) & 0xff) << 0)) | 0; // 69564d: mov al, 0x5a
        pc = 0x695686; continue; // 69564f: jmp 0x695686
      case 0x695651:
        R.sub((R.ebp >>> 0), 0xb, 32); // 695651: cmp ebp, 0xb
        if (!R.cL) { pc = 0x695668; continue; } // 695654: jge 0x695668
        pc = 0x695656; continue;
      case 0x695656:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 695656: mov al, byte ptr [edi + 4]
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 695659: cmp al, 0xff
        if (!R.cLE) { pc = 0x695682; continue; } // 69565b: jg 0x695682
        pc = 0x69565d; continue;
      case 0x69565d:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 69565d: mov al, byte ptr [edi]
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 69565f: cmp al, 0xff
        if (!R.cLE) { pc = 0x695682; continue; } // 695661: jg 0x695682
        pc = 0x695663; continue;
      case 0x695663:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebx + 0x4d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 695663: mov al, byte ptr [ebx + 0x4d]
        pc = 0x695682; continue; // 695666: jmp 0x695682
      case 0x695668:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2) | 0) >>> 0)) & 0xff) << 0)) | 0; // 695668: mov cl, byte ptr [edi + 2]
        R.sub(((R.ecx >>> 0) & 0xff), 0xff, 8); // 69566b: cmp cl, 0xff
        if (R.zf) { pc = 0x69569d; continue; } // 69566e: je 0x69569d
        pc = 0x695670; continue;
      case 0x695670:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 695670: mov al, byte ptr [edi + 4]
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 695673: cmp al, 0xff
        if (!R.cLE) { pc = 0x695680; continue; } // 695675: jg 0x695680
        pc = 0x695677; continue;
      case 0x695677:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 695677: mov al, byte ptr [edi]
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 695679: cmp al, 0xff
        if (!R.cLE) { pc = 0x695680; continue; } // 69567b: jg 0x695680
        pc = 0x69567d; continue;
      case 0x69567d:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebx + 0x4d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 69567d: mov al, byte ptr [ebx + 0x4d]
        pc = 0x695680; continue;
      case 0x695680:
        R.eax = ((R.eax & 0xffffff00) | (((R.sub(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 695680: sub al, cl
        pc = 0x695682; continue;
      case 0x695682:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 695682: test al, al
        if (R.zf) { pc = 0x69569d; continue; } // 695684: je 0x69569d
        pc = 0x695686; continue;
      case 0x695686:
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 695686: mov ecx, dword ptr [esp + 0x18]
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 69568a: movsx eax, al
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 69568d: add ecx, eax
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ecx >>> 0)); // 69568f: mov dword ptr [esp + 0x18], ecx
        R.ecx = (((((R.edx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 695693: movsx ecx, dx
        { const p = BigInt((((R.eax >>> 0)) | 0)) * BigInt((((R.ecx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.ecx = (Number(BigInt.asIntN(32, p))) | 0; } // 695696: imul ecx, eax
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, R.add(R.m.u32(((R.esp + 0x1c) | 0) >>> 0), (R.ecx >>> 0), 32)); // 695699: add dword ptr [esp + 0x1c], ecx
        pc = 0x69569d; continue;
      case 0x69569d:
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 69569d: inc ebp
        R.edi = (R.add((R.edi >>> 0), 0x49, 32)) | 0; // 69569e: add edi, 0x49
        R.sub((R.ebp >>> 0), 0x14, 32); // 6956a1: cmp ebp, 0x14
        if (R.cL) { pc = 0x6955dd; continue; } // 6956a4: jl 0x6955dd
        pc = 0x6956aa; continue;
      case 0x6956aa:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 6956aa: mov eax, dword ptr [esp + 0x18]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6956ae: test eax, eax
        if (R.zf) { pc = 0x6956bf; continue; } // 6956b0: je 0x6956bf
        pc = 0x6956b2; continue;
      case 0x6956b2:
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 6956b2: mov eax, dword ptr [esp + 0x1c]
        R.edx = R.eax < 0 ? -1 : 0; // 6956b6: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt(((R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 6956b7: idiv dword ptr [esp + 0x18]
        R.ecx = ((R.eax >>> 0)) | 0; // 6956bb: mov ecx, eax
        pc = 0x6956c3; continue; // 6956bd: jmp 0x6956c3
      case 0x6956bf:
        R.ecx = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 6956bf: mov ecx, dword ptr [esp + 0x44]
        pc = 0x6956c3; continue;
      case 0x6956c3:
        R.edx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 6956c3: mov edx, dword ptr [esp + 0x20]
        R.eax = (((R.m.u16(((R.edx + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 6956c7: movsx eax, word ptr [edx + 0x80]
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6956ce: add eax, ecx
        R.ecx = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 6956d0: mov ecx, dword ptr [esp + 0x40]
        R.edx = R.eax < 0 ? -1 : 0; // 6956d4: cdq 
        R.ecx = (((R.m.u16(((R.ecx + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 6956d5: movsx ecx, word ptr [ecx + 0x80]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6956dc: sub eax, edx
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 6956de: sar eax, 1
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6956e0: sub ecx, eax
        R.eax = (0x99999999) | 0; // 6956e2: mov eax, 0x99999999
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 6956e7: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x4, 32)) | 0; // 6956e9: sar edx, 4
        R.eax = ((R.edx >>> 0)) | 0; // 6956ec: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 6956ee: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6956f1: add edx, eax
        R.sub(((R.edx >>> 0) & 0xffff), 0xff9c, 16); // 6956f3: cmp dx, -0x64
        if (!R.cL) { pc = 0x69570a; continue; } // 6956f7: jge 0x69570a
        pc = 0x6956f9; continue;
      case 0x6956f9:
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 6956f9: mov ecx, dword ptr [esp + 0x14]
        R.eax = (0xffffff9c) | 0; // 6956fd: mov eax, 0xffffff9c
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 695702: add ecx, eax
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 695704: mov dword ptr [esp + 0x14], ecx
        pc = 0x695760; continue; // 695708: jmp 0x695760
      case 0x69570a:
        R.sub(((R.edx >>> 0) & 0xffff), 0x64, 16); // 69570a: cmp dx, 0x64
        R.eax = (0x64) | 0; // 69570e: mov eax, 0x64
        if (!R.cLE) { pc = 0x695717; continue; } // 695713: jg 0x695717
        pc = 0x695715; continue;
      case 0x695715:
        R.eax = ((R.edx >>> 0)) | 0; // 695715: mov eax, edx
        pc = 0x695717; continue;
      case 0x695717:
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, R.add(R.m.u32(((R.esp + 0x14) | 0) >>> 0), (R.eax >>> 0), 32)); // 695717: add dword ptr [esp + 0x14], eax
        pc = 0x695760; continue; // 69571b: jmp 0x695760
      case 0x69571d:
        R.edx = (((R.m.u16(((R.ebp + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 69571d: movsx edx, word ptr [ebp + 0x80]
        R.ecx = (((R.m.u16(((R.ebx + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 695724: movsx ecx, word ptr [ebx + 0x80]
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 69572b: sub ecx, edx
        R.eax = (0x15f15f15) | 0; // 69572d: mov eax, 0x15f15f15
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 695732: imul ecx
        R.edx = (R.sub((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 695734: sub edx, ecx
        R.edx = (R.sar((R.edx >>> 0), 0x5, 32)) | 0; // 695736: sar edx, 5
        R.eax = ((R.edx >>> 0)) | 0; // 695739: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 69573b: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 69573e: add edx, eax
        R.sub(((R.edx >>> 0) & 0xffff), 0xff9c, 16); // 695740: cmp dx, -0x64
        if (!R.cL) { pc = 0x69574d; continue; } // 695744: jge 0x69574d
        pc = 0x695746; continue;
      case 0x695746:
        R.eax = (0xffffff9c) | 0; // 695746: mov eax, 0xffffff9c
        pc = 0x69575a; continue; // 69574b: jmp 0x69575a
      case 0x69574d:
        R.sub(((R.edx >>> 0) & 0xffff), 0x64, 16); // 69574d: cmp dx, 0x64
        R.eax = (0x64) | 0; // 695751: mov eax, 0x64
        if (!R.cLE) { pc = 0x69575a; continue; } // 695756: jg 0x69575a
        pc = 0x695758; continue;
      case 0x695758:
        R.eax = ((R.edx >>> 0)) | 0; // 695758: mov eax, edx
        pc = 0x69575a; continue;
      case 0x69575a:
        R.esi = (R.add((R.esi >>> 0), (R.eax >>> 0), 32)) | 0; // 69575a: add esi, eax
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.esi >>> 0)); // 69575c: mov dword ptr [esp + 0x14], esi
        pc = 0x695760; continue;
      case 0x695760:
        R.edx = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 695760: mov edx, dword ptr [esp + 0x44]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edx + 0x47) | 0) >>> 0)) & 0xff) << 0)) | 0; // 695764: mov cl, byte ptr [edx + 0x47]
        R.sub(((R.ecx >>> 0) & 0xff), 0xff, 8); // 695767: cmp cl, 0xff
        if (R.cLE) { pc = 0x69579e; continue; } // 69576a: jle 0x69579e
        pc = 0x69576c; continue;
      case 0x69576c:
        R.esi = (R.m.u32(((R.esp + 0x4c) | 0) >>> 0)) | 0; // 69576c: mov esi, dword ptr [esp + 0x4c]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 695770: test esi, esi
        if (R.zf) { pc = 0x695791; continue; } // 695772: je 0x695791
        pc = 0x695774; continue;
      case 0x695774:
        R.ecx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 695774: movsx ecx, cl
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ecx >>> 0)); // 695777: mov dword ptr [esp + 0x18], ecx
        R.ecx = (((R.m.u8(((R.edx + 0x48) | 0) >>> 0)) << 24 >> 24)) | 0; // 69577b: movsx ecx, byte ptr [edx + 0x48]
        R.m.w32(((R.esp + 0x48) | 0) >>> 0, (R.ecx >>> 0)); // 69577f: mov dword ptr [esp + 0x48], ecx
        R.ecx = (((R.m.u8(((R.edx + 0x4b) | 0) >>> 0)) << 24 >> 24)) | 0; // 695783: movsx ecx, byte ptr [edx + 0x4b]
        R.edx = (((R.m.u8(((R.edx + 0x4c) | 0) >>> 0)) << 24 >> 24)) | 0; // 695787: movsx edx, byte ptr [edx + 0x4c]
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.ecx >>> 0)); // 69578b: mov dword ptr [esp + 0x24], ecx
        pc = 0x6957e4; continue; // 69578f: jmp 0x6957e4
      case 0x695791:
        R.esi = (((R.m.u8(((R.edx + 0x48) | 0) >>> 0)) << 24 >> 24)) | 0; // 695791: movsx esi, byte ptr [edx + 0x48]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.esi >>> 0)); // 695795: mov dword ptr [esp + 0x18], esi
        R.ecx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 695799: movsx ecx, cl
        pc = 0x6957d4; continue; // 69579c: jmp 0x6957d4
      case 0x69579e:
        R.ecx = (R.m.u32(((R.esp + 0x4c) | 0) >>> 0)) | 0; // 69579e: mov ecx, dword ptr [esp + 0x4c]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6957a2: test ecx, ecx
        if (R.zf) { pc = 0x6957c8; continue; } // 6957a4: je 0x6957c8
        pc = 0x6957a6; continue;
      case 0x6957a6:
        R.esi = (((R.m.u8(((R.edx + 0x43) | 0) >>> 0)) << 24 >> 24)) | 0; // 6957a6: movsx esi, byte ptr [edx + 0x43]
        R.edi = (((R.m.u8(((R.edx + 0x44) | 0) >>> 0)) << 24 >> 24)) | 0; // 6957aa: movsx edi, byte ptr [edx + 0x44]
        R.ecx = (((R.m.u8(((R.edx + 0x4b) | 0) >>> 0)) << 24 >> 24)) | 0; // 6957ae: movsx ecx, byte ptr [edx + 0x4b]
        R.edx = (((R.m.u8(((R.edx + 0x4c) | 0) >>> 0)) << 24 >> 24)) | 0; // 6957b2: movsx edx, byte ptr [edx + 0x4c]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.esi >>> 0)); // 6957b6: mov dword ptr [esp + 0x18], esi
        R.m.w32(((R.esp + 0x48) | 0) >>> 0, (R.edi >>> 0)); // 6957ba: mov dword ptr [esp + 0x48], edi
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.ecx >>> 0)); // 6957be: mov dword ptr [esp + 0x24], ecx
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edx >>> 0)); // 6957c2: mov dword ptr [esp + 0x1c], edx
        pc = 0x6957f0; continue; // 6957c6: jmp 0x6957f0
      case 0x6957c8:
        R.ecx = (((R.m.u8(((R.edx + 0x44) | 0) >>> 0)) << 24 >> 24)) | 0; // 6957c8: movsx ecx, byte ptr [edx + 0x44]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ecx >>> 0)); // 6957cc: mov dword ptr [esp + 0x18], ecx
        R.ecx = (((R.m.u8(((R.edx + 0x43) | 0) >>> 0)) << 24 >> 24)) | 0; // 6957d0: movsx ecx, byte ptr [edx + 0x43]
        pc = 0x6957d4; continue;
      case 0x6957d4:
        R.m.w32(((R.esp + 0x48) | 0) >>> 0, (R.ecx >>> 0)); // 6957d4: mov dword ptr [esp + 0x48], ecx
        R.ecx = (((R.m.u8(((R.edx + 0x4c) | 0) >>> 0)) << 24 >> 24)) | 0; // 6957d8: movsx ecx, byte ptr [edx + 0x4c]
        R.edx = (((R.m.u8(((R.edx + 0x4b) | 0) >>> 0)) << 24 >> 24)) | 0; // 6957dc: movsx edx, byte ptr [edx + 0x4b]
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.ecx >>> 0)); // 6957e0: mov dword ptr [esp + 0x24], ecx
        pc = 0x6957e4; continue;
      case 0x6957e4:
        R.edi = (R.m.u32(((R.esp + 0x48) | 0) >>> 0)) | 0; // 6957e4: mov edi, dword ptr [esp + 0x48]
        R.esi = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 6957e8: mov esi, dword ptr [esp + 0x18]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edx >>> 0)); // 6957ec: mov dword ptr [esp + 0x1c], edx
        pc = 0x6957f0; continue;
      case 0x6957f0:
        R.sub((R.esi >>> 0), (R.edi >>> 0), 32); // 6957f0: cmp esi, edi
        if (R.cLE) { pc = 0x69581f; continue; } // 6957f2: jle 0x69581f
        pc = 0x6957f4; continue;
      case 0x6957f4:
        R.ecx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6957f4: movsx ecx, ax
        R.eax = (0x66666667) | 0; // 6957f7: mov eax, 0x66666667
        R.esi = (R.sub((R.esi >>> 0), (R.edi >>> 0), 32)) | 0; // 6957fc: sub esi, edi
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 6957fe: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x2, 32)) | 0; // 695800: sar edx, 2
        R.eax = ((R.edx >>> 0)) | 0; // 695803: mov eax, edx
        R.ebx = (0x800) | 0; // 695805: mov ebx, 0x800
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 69580a: shr eax, 0x1f
        R.ecx = (((R.edx + R.eax + 0x14) | 0)) | 0; // 69580d: lea ecx, [edx + eax + 0x14]
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 695811: mov eax, dword ptr [esp + 0x14]
        { const p = BigInt((((R.esi >>> 0)) | 0)) * BigInt((((R.ecx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.ecx = (Number(BigInt.asIntN(32, p))) | 0; } // 695815: imul ecx, esi
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 695818: add eax, ecx
        pc = 0x6959c5; continue; // 69581a: jmp 0x6959c5
      case 0x69581f:
        if (!R.cL) { pc = 0x695955; continue; } // 69581f: jge 0x695955
        pc = 0x695825; continue;
      case 0x695825:
        R.ecx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 695825: movsx ecx, ax
        R.eax = (0x66666667) | 0; // 695828: mov eax, 0x66666667
        R.ebp = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 69582d: mov ebp, dword ptr [esp + 0x14]
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 695831: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x2, 32)) | 0; // 695833: sar edx, 2
        R.eax = ((R.edx >>> 0)) | 0; // 695836: mov eax, edx
        R.ecx = (0x14) | 0; // 695838: mov ecx, 0x14
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 69583d: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 695840: add edx, eax
        R.eax = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 695842: mov eax, dword ptr [esp + 0x44]
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 695846: sub ecx, edx
        R.edx = ((R.esi >>> 0)) | 0; // 695848: mov edx, esi
        R.edx = (R.sub((R.edx >>> 0), (R.edi >>> 0), 32)) | 0; // 69584a: sub edx, edi
        R.eax = (R.m.u32(((R.eax + 0x14) | 0) >>> 0)) | 0; // 69584c: mov eax, dword ptr [eax + 0x14]
        { const p = BigInt((((R.edx >>> 0)) | 0)) * BigInt((((R.ecx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.ecx = (Number(BigInt.asIntN(32, p))) | 0; } // 69584f: imul ecx, edx
        R.ebp = (R.add((R.ebp >>> 0), (R.ecx >>> 0), 32)) | 0; // 695852: add ebp, ecx
        R.ebx = (0x1000) | 0; // 695854: mov ebx, 0x1000
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 695859: test eax, eax
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ebp >>> 0)); // 69585b: mov dword ptr [esp + 0x14], ebp
        if (R.zf) { pc = 0x6958a1; continue; } // 69585f: je 0x6958a1
        pc = 0x695861; continue;
      case 0x695861:
        R.ecx = (R.m.u32(((0xae2c74) | 0) >>> 0)) | 0; // 695861: mov ecx, dword ptr [0xae2c74]
        R.push((R.eax >>> 0)); // 695867: push eax
        R.call(0x5c6710, { n: 1, thisEcx: true, calleeClean: true }); // 695868: call 0x5c6710
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 69586d: test eax, eax
        if (!R.zf) { pc = 0x6958a1; continue; } // 69586f: jne 0x6958a1
        pc = 0x695871; continue;
      case 0x695871:
        R.eax = ((R.edi >>> 0)) | 0; // 695871: mov eax, edi
        R.eax = (R.sub((R.eax >>> 0), (R.esi >>> 0), 32)) | 0; // 695873: sub eax, esi
        R.sub((R.eax >>> 0), 0xa, 32); // 695875: cmp eax, 0xa
        if (R.cLE) { pc = 0x695896; continue; } // 695878: jle 0x695896
        pc = 0x69587a; continue;
      case 0x69587a:
        R.ebp = (((R.ebp + R.ebp * 4) | 0)) | 0; // 69587a: lea ebp, [ebp + ebp*4]
        R.sub(((R.ebp >>> 0) & 0xffff), 0x4e2, 16); // 69587e: cmp bp, 0x4e2
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ebp >>> 0)); // 695883: mov dword ptr [esp + 0x14], ebp
        if (!R.cL) { pc = 0x6958a1; continue; } // 695887: jge 0x6958a1
        pc = 0x695889; continue;
      case 0x695889:
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, 0x4e2); // 695889: mov dword ptr [esp + 0x14], 0x4e2
        pc = 0x6959c9; continue; // 695891: jmp 0x6959c9
      case 0x695896:
        R.sub((R.eax >>> 0), 0x5, 32); // 695896: cmp eax, 5
        if (R.cLE) { pc = 0x6958a1; continue; } // 695899: jle 0x6958a1
        pc = 0x69589b; continue;
      case 0x69589b:
        R.ebp = (R.add((R.ebp >>> 0), (R.ebp >>> 0), 32)) | 0; // 69589b: add ebp, ebp
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ebp >>> 0)); // 69589d: mov dword ptr [esp + 0x14], ebp
        pc = 0x6958a1; continue;
      case 0x6958a1:
        R.sub(((R.ebp >>> 0) & 0xffff), 0xffce, 16); // 6958a1: cmp bp, -0x32
        if (!R.cL) { pc = 0x6959c9; continue; } // 6958a5: jge 0x6959c9
        pc = 0x6958ab; continue;
      case 0x6958ab:
        R.eax = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 6958ab: mov eax, dword ptr [esp + 0x40]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6958af: test eax, eax
        if (R.zf) { pc = 0x6959c9; continue; } // 6958b1: je 0x6959c9
        pc = 0x6958b7; continue;
      case 0x6958b7:
        R.ecx = ((R.eax >>> 0)) | 0; // 6958b7: mov ecx, eax
        R.eax = (R.m.u32(((R.ecx + 0xcf) | 0) >>> 0)) | 0; // 6958b9: mov eax, dword ptr [ecx + 0xcf]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6958bf: test eax, eax
        if (R.zf) { pc = 0x6959c9; continue; } // 6958c1: je 0x6959c9
        pc = 0x6958c7; continue;
      case 0x6958c7:
        R.ecx = (R.m.u32(((R.eax + 0x69) | 0) >>> 0)) | 0; // 6958c7: mov ecx, dword ptr [eax + 0x69]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6958ca: test ecx, ecx
        if (R.zf) { pc = 0x6959c9; continue; } // 6958cc: je 0x6959c9
        pc = 0x6958d2; continue;
      case 0x6958d2:
        R.edx = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 6958d2: mov edx, dword ptr [esp + 0x40]
        R.push(0x0); // 6958d6: push 0
        R.push(0x0); // 6958d8: push 0
        R.push(0x1); // 6958da: push 1
        R.push(0x0); // 6958dc: push 0
        R.push((R.edx >>> 0)); // 6958de: push edx
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 6958df: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 6958e4: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6958e7: test eax, eax
        if (!R.zf) { pc = 0x6959c9; continue; } // 6958e9: jne 0x6959c9
        pc = 0x6958ef; continue;
      case 0x6958ef:
        R.eax = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 6958ef: mov eax, dword ptr [esp + 0x40]
        R.push(0x6); // 6958f3: push 6
        R.esi = (R.m.u32(((R.eax + 0xcf) | 0) >>> 0)) | 0; // 6958f5: mov esi, dword ptr [eax + 0xcf]
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6958fb: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x5d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 695900: mov cl, byte ptr [esi + 0x5d]
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0x6, 8)) & 0xff) << 0)) | 0; // 695903: add al, 6
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 695905: add esp, 4
        R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 695908: cmp cl, al
        if (!R.cL) { pc = 0x6959c9; continue; } // 69590a: jge 0x6959c9
        pc = 0x695910; continue;
      case 0x695910:
        R.ecx = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 695910: mov ecx, dword ptr [esp + 0x40]
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 695914: mov eax, dword ptr [ecx]
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 695916: lea edx, [eax + eax*2]
        R.eax = (R.m.u32(((0xae2d14) | 0) >>> 0)) | 0; // 695919: mov eax, dword ptr [0xae2d14]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + R.edx * 2 + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 69591e: mov cl, byte ptr [eax + edx*2 + 4]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 695922: test cl, cl
        if (!R.cL) { pc = 0x6959c9; continue; } // 695924: jge 0x6959c9
        pc = 0x69592a; continue;
      case 0x69592a:
        R.ecx = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 69592a: mov ecx, dword ptr [esi + 0x69]
        R.edx = (((R.m.u8(((R.ecx + 0x1d) | 0) >>> 0)) << 24 >> 24)) | 0; // 69592d: movsx edx, byte ptr [ecx + 0x1d]
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 695931: inc edx
        R.push((R.edx >>> 0)); // 695932: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 695933: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 695938: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 69593b: test eax, eax
        if (!R.zf) { pc = 0x6959c9; continue; } // 69593d: jne 0x6959c9
        pc = 0x695943; continue;
      case 0x695943:
        R.eax = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 695943: mov eax, dword ptr [esp + 0x40]
        R.ecx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 695947: mov ecx, dword ptr [esp + 0x28]
        R.push(0x1); // 69594b: push 1
        R.push((R.eax >>> 0)); // 69594d: push eax
        R.call(0x6a9e60, { n: 2, thisEcx: true, calleeClean: true }); // 69594e: call 0x6a9e60
        pc = 0x6959c9; continue; // 695953: jmp 0x6959c9
      case 0x695955:
        R.ecx = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 695955: mov ecx, dword ptr [esp + 0x44]
        R.ebx = (0x400) | 0; // 695959: mov ebx, 0x400
        R.sub(R.m.u8(((R.ecx + 0x3a) | 0) >>> 0), 0x8, 8); // 69595e: cmp byte ptr [ecx + 0x3a], 8
        if (!R.zf) { pc = 0x6959c9; continue; } // 695962: jne 0x6959c9
        pc = 0x695964; continue;
      case 0x695964:
        R.eax = (((R.m.u16(((R.ecx + 0x32) | 0) >>> 0)) << 16 >> 16)) | 0; // 695964: movsx eax, word ptr [ecx + 0x32]
        R.sub((R.eax >>> 0), 0x41f, 32); // 695968: cmp eax, 0x41f
        if (R.cL) { pc = 0x695983; continue; } // 69596d: jl 0x695983
        pc = 0x69596f; continue;
      case 0x69596f:
        R.sub((R.eax >>> 0), 0x426, 32); // 69596f: cmp eax, 0x426
        if (!R.cLE) { pc = 0x695983; continue; } // 695974: jg 0x695983
        pc = 0x695976; continue;
      case 0x695976:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 695976: mov al, byte ptr [esp + 0x13]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 69597a: test al, al
        if (R.zf) { pc = 0x695983; continue; } // 69597c: je 0x695983
        pc = 0x69597e; continue;
      case 0x69597e:
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, R.add(R.m.u32(((R.esp + 0x14) | 0) >>> 0), 0xf, 32)); // 69597e: add dword ptr [esp + 0x14], 0xf
        pc = 0x695983; continue;
      case 0x695983:
        R.eax = (((R.m.u16(((R.ecx + 0x30) | 0) >>> 0)) << 16 >> 16)) | 0; // 695983: movsx eax, word ptr [ecx + 0x30]
        R.eax = (R.add((R.eax >>> 0), 0xffffff85, 32)) | 0; // 695987: add eax, -0x7b
        R.sub((R.eax >>> 0), 0x1f, 32); // 69598a: cmp eax, 0x1f
        if (!R.cBE) { pc = 0x6959c9; continue; } // 69598d: ja 0x6959c9
        pc = 0x69598f; continue;
      case 0x69598f:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 69598f: xor ecx, ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((ROT(RO_696550_1u, 0x696550, 1, ((R.eax + 0x696550) | 0))) & 0xff) << 0)) | 0; // 695991: mov cl, byte ptr [eax + 0x696550]
        pc = [0x69599e, 0x6959c9][R.ecx >>> 0]; continue; // 695997: jmp dword ptr [ecx*4 + 0x696548]
      case 0x69599e:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 69599e: mov al, byte ptr [esp + 0x13]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6959a2: test al, al
        if (R.zf) { pc = 0x6959b6; continue; } // 6959a4: je 0x6959b6
        pc = 0x6959a6; continue;
      case 0x6959a6:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 6959a6: mov eax, dword ptr [esp + 0x14]
        R.edx = (((R.esi + R.esi * 4) | 0)) | 0; // 6959aa: lea edx, [esi + esi*4]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 6959ad: lea ecx, [eax + edx*2]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 6959b0: mov dword ptr [esp + 0x14], ecx
        pc = 0x6959c9; continue; // 6959b4: jmp 0x6959c9
      case 0x6959b6:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 6959b6: mov eax, dword ptr [esp + 0x14]
        R.edx = ((R.edi >>> 0)) | 0; // 6959ba: mov edx, edi
        R.edx = (R.neg((R.edx >>> 0), 32)) | 0; // 6959bc: neg edx
        R.edx = (R.shl((R.edx >>> 0), 0x2, 32)) | 0; // 6959be: shl edx, 2
        R.edx = (R.sub((R.edx >>> 0), (R.edi >>> 0), 32)) | 0; // 6959c1: sub edx, edi
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6959c3: add eax, edx
        pc = 0x6959c5; continue;
      case 0x6959c5:
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 6959c5: mov dword ptr [esp + 0x14], eax
        pc = 0x6959c9; continue;
      case 0x6959c9:
        R.ebp = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 6959c9: mov ebp, dword ptr [esp + 0x44]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x4b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6959cd: mov al, byte ptr [ebp + 0x4b]
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 6959d0: cmp al, 0xff
        if (R.zf) { pc = 0x695a83; continue; } // 6959d2: je 0x695a83
        pc = 0x6959d8; continue;
      case 0x6959d8:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x4c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6959d8: mov cl, byte ptr [ebp + 0x4c]
        R.sub(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 6959db: cmp al, cl
        if (R.cLE) { pc = 0x6959fa; continue; } // 6959dd: jle 0x6959fa
        pc = 0x6959df; continue;
      case 0x6959df:
        R.eax = (R.m.u32(((R.esp + 0x4c) | 0) >>> 0)) | 0; // 6959df: mov eax, dword ptr [esp + 0x4c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6959e3: test eax, eax
        if (R.zf) { pc = 0x695a77; continue; } // 6959e5: je 0x695a77
        pc = 0x6959eb; continue;
      case 0x6959eb:
        R.esi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 6959eb: mov esi, dword ptr [esp + 0x14]
        R.ebx = ((R.ebx & 0xffff00ff) | (((R.logic(((R.ebx >>> 8) & 0xff) | 0x2, 8)) & 0xff) << 8)) | 0; // 6959ef: or bh, 2
        R.esi = (R.add((R.esi >>> 0), 0x14, 32)) | 0; // 6959f2: add esi, 0x14
        pc = 0x695a87; continue; // 6959f5: jmp 0x695a87
      case 0x6959fa:
        if (!R.zf) { pc = 0x695a6b; continue; } // 6959fa: jne 0x695a6b
        pc = 0x6959fc; continue;
      case 0x6959fc:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x49) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6959fc: mov cl, byte ptr [ebp + 0x49]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x4a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6959ff: mov dl, byte ptr [ebp + 0x4a]
        R.sub(((R.ecx >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8); // 695a02: cmp cl, dl
        if (R.cLE) { pc = 0x695a1a; continue; } // 695a04: jle 0x695a1a
        pc = 0x695a06; continue;
      case 0x695a06:
        R.eax = (R.m.u32(((R.esp + 0x4c) | 0) >>> 0)) | 0; // 695a06: mov eax, dword ptr [esp + 0x4c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 695a0a: test eax, eax
        if (R.zf) { pc = 0x695a24; continue; } // 695a0c: je 0x695a24
        pc = 0x695a0e; continue;
      case 0x695a0e:
        R.esi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 695a0e: mov esi, dword ptr [esp + 0x14]
        R.ebx = ((R.ebx & 0xffff00ff) | (((R.logic(((R.ebx >>> 8) & 0xff) | 0x2, 8)) & 0xff) << 8)) | 0; // 695a12: or bh, 2
        R.esi = (R.add((R.esi >>> 0), 0xa, 32)) | 0; // 695a15: add esi, 0xa
        pc = 0x695a87; continue; // 695a18: jmp 0x695a87
      case 0x695a1a:
        if (!R.cL) { pc = 0x695a30; continue; } // 695a1a: jge 0x695a30
        pc = 0x695a1c; continue;
      case 0x695a1c:
        R.eax = (R.m.u32(((R.esp + 0x4c) | 0) >>> 0)) | 0; // 695a1c: mov eax, dword ptr [esp + 0x4c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 695a20: test eax, eax
        if (R.zf) { pc = 0x695a0e; continue; } // 695a22: je 0x695a0e
        pc = 0x695a24; continue;
      case 0x695a24:
        R.esi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 695a24: mov esi, dword ptr [esp + 0x14]
        R.ebx = ((R.ebx & 0xffff00ff) | (((R.logic(((R.ebx >>> 8) & 0xff) | 0x1, 8)) & 0xff) << 8)) | 0; // 695a28: or bh, 1
        R.esi = (R.sub((R.esi >>> 0), 0xa, 32)) | 0; // 695a2b: sub esi, 0xa
        pc = 0x695a87; continue; // 695a2e: jmp 0x695a87
      case 0x695a30:
        R.logic(R.m.u8(((R.ebp + 0x38) | 0) >>> 0) & 0x4, 8); // 695a30: test byte ptr [ebp + 0x38], 4
        if (!R.zf) { pc = 0x695a83; continue; } // 695a34: jne 0x695a83
        pc = 0x695a36; continue;
      case 0x695a36:
        R.ecx = (((R.m.u8(((R.ebp + 0x43) | 0) >>> 0)) << 24 >> 24)) | 0; // 695a36: movsx ecx, byte ptr [ebp + 0x43]
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 695a3a: movsx edx, al
        R.eax = (((R.m.u8(((R.ebp + 0x44) | 0) >>> 0)) << 24 >> 24)) | 0; // 695a3d: movsx eax, byte ptr [ebp + 0x44]
        R.edx = (R.sub((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 695a41: sub edx, ecx
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 695a43: cmp edx, eax
        R.eax = (R.m.u32(((R.esp + 0x4c) | 0) >>> 0)) | 0; // 695a45: mov eax, dword ptr [esp + 0x4c]
        if (R.cLE) { pc = 0x695a5b; continue; } // 695a49: jle 0x695a5b
        pc = 0x695a4b; continue;
      case 0x695a4b:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 695a4b: test eax, eax
        if (R.zf) { pc = 0x695a5f; continue; } // 695a4d: je 0x695a5f
        pc = 0x695a4f; continue;
      case 0x695a4f:
        R.esi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 695a4f: mov esi, dword ptr [esp + 0x14]
        R.ebx = ((R.ebx & 0xffff00ff) | (((R.logic(((R.ebx >>> 8) & 0xff) | 0x1, 8)) & 0xff) << 8)) | 0; // 695a53: or bh, 1
        R.esi = (R.sub((R.esi >>> 0), 0xf, 32)) | 0; // 695a56: sub esi, 0xf
        pc = 0x695a87; continue; // 695a59: jmp 0x695a87
      case 0x695a5b:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 695a5b: test eax, eax
        if (R.zf) { pc = 0x695a4f; continue; } // 695a5d: je 0x695a4f
        pc = 0x695a5f; continue;
      case 0x695a5f:
        R.esi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 695a5f: mov esi, dword ptr [esp + 0x14]
        R.ebx = ((R.ebx & 0xffff00ff) | (((R.logic(((R.ebx >>> 8) & 0xff) | 0x2, 8)) & 0xff) << 8)) | 0; // 695a63: or bh, 2
        R.esi = (R.add((R.esi >>> 0), 0xf, 32)) | 0; // 695a66: add esi, 0xf
        pc = 0x695a87; continue; // 695a69: jmp 0x695a87
      case 0x695a6b:
        R.eax = (R.m.u32(((R.esp + 0x4c) | 0) >>> 0)) | 0; // 695a6b: mov eax, dword ptr [esp + 0x4c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 695a6f: test eax, eax
        if (R.zf) { pc = 0x6959eb; continue; } // 695a71: je 0x6959eb
        pc = 0x695a77; continue;
      case 0x695a77:
        R.esi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 695a77: mov esi, dword ptr [esp + 0x14]
        R.ebx = ((R.ebx & 0xffff00ff) | (((R.logic(((R.ebx >>> 8) & 0xff) | 0x1, 8)) & 0xff) << 8)) | 0; // 695a7b: or bh, 1
        R.esi = (R.sub((R.esi >>> 0), 0x14, 32)) | 0; // 695a7e: sub esi, 0x14
        pc = 0x695a87; continue; // 695a81: jmp 0x695a87
      case 0x695a83:
        R.esi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 695a83: mov esi, dword ptr [esp + 0x14]
        pc = 0x695a87; continue;
      case 0x695a87:
        R.edi = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 695a87: mov edi, dword ptr [esp + 0x40]
        R.edx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 695a8b: mov edx, dword ptr [esp + 0x20]
        R.eax = (R.m.u32(((R.edi + 0x69) | 0) >>> 0)) | 0; // 695a8f: mov eax, dword ptr [edi + 0x69]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 695a92: test eax, eax
        if (R.zf) { pc = 0x695ad6; continue; } // 695a94: je 0x695ad6
        pc = 0x695a96; continue;
      case 0x695a96:
        R.ecx = (R.m.u32(((R.edx + 0x69) | 0) >>> 0)) | 0; // 695a96: mov ecx, dword ptr [edx + 0x69]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 695a99: test ecx, ecx
        if (R.zf) { pc = 0x695ad6; continue; } // 695a9b: je 0x695ad6
        pc = 0x695a9d; continue;
      case 0x695a9d:
        R.ebp = (R.m.u32(((R.eax + 0x38) | 0) >>> 0)) | 0; // 695a9d: mov ebp, dword ptr [eax + 0x38]
        R.sub((R.ebp >>> 0), R.m.u32(((R.ecx + 0x38) | 0) >>> 0), 32); // 695aa0: cmp ebp, dword ptr [ecx + 0x38]
        if (!R.zf) { pc = 0x695ad2; continue; } // 695aa3: jne 0x695ad2
        pc = 0x695aa5; continue;
      case 0x695aa5:
        R.sub(R.m.u32(((R.edi + 0xb3) | 0) >>> 0), (R.edx >>> 0), 32); // 695aa5: cmp dword ptr [edi + 0xb3], edx
        if (R.zf) { pc = 0x695ac9; continue; } // 695aab: je 0x695ac9
        pc = 0x695aad; continue;
      case 0x695aad:
        R.sub(R.m.u32(((R.edi + 0xb7) | 0) >>> 0), (R.edx >>> 0), 32); // 695aad: cmp dword ptr [edi + 0xb7], edx
        if (R.zf) { pc = 0x695ac9; continue; } // 695ab3: je 0x695ac9
        pc = 0x695ab5; continue;
      case 0x695ab5:
        R.sub(R.m.u32(((R.edi + 0xbb) | 0) >>> 0), (R.edx >>> 0), 32); // 695ab5: cmp dword ptr [edi + 0xbb], edx
        if (R.zf) { pc = 0x695ac9; continue; } // 695abb: je 0x695ac9
        pc = 0x695abd; continue;
      case 0x695abd:
        R.ebp = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 695abd: mov ebp, dword ptr [esp + 0x44]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) | 0x80, 8)) & 0xff) << 0)) | 0; // 695ac1: or bl, 0x80
        pc = 0x695b4f; continue; // 695ac4: jmp 0x695b4f
      case 0x695ac9:
        R.ebp = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 695ac9: mov ebp, dword ptr [esp + 0x44]
        R.ebx = (R.logic((R.ebx >>> 0) | 0x40, 32)) | 0; // 695acd: or ebx, 0x40
        pc = 0x695b4f; continue; // 695ad0: jmp 0x695b4f
      case 0x695ad2:
        R.ebp = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 695ad2: mov ebp, dword ptr [esp + 0x44]
        pc = 0x695ad6; continue;
      case 0x695ad6:
        R.sub(R.m.u32(((R.edi + 0xb3) | 0) >>> 0), (R.edx >>> 0), 32); // 695ad6: cmp dword ptr [edi + 0xb3], edx
        if (R.zf) { pc = 0x695b01; continue; } // 695adc: je 0x695b01
        pc = 0x695ade; continue;
      case 0x695ade:
        R.sub(R.m.u32(((R.edi + 0xb7) | 0) >>> 0), (R.edx >>> 0), 32); // 695ade: cmp dword ptr [edi + 0xb7], edx
        if (R.zf) { pc = 0x695b01; continue; } // 695ae4: je 0x695b01
        pc = 0x695ae6; continue;
      case 0x695ae6:
        R.sub(R.m.u32(((R.edi + 0xbb) | 0) >>> 0), (R.edx >>> 0), 32); // 695ae6: cmp dword ptr [edi + 0xbb], edx
        if (R.zf) { pc = 0x695b01; continue; } // 695aec: je 0x695b01
        pc = 0x695aee; continue;
      case 0x695aee:
        R.push((R.edx >>> 0)); // 695aee: push edx
        R.push((R.edi >>> 0)); // 695aef: push edi
        R.call(0x4b02e0, { n: 2, thisEcx: false, calleeClean: false }); // 695af0: call 0x4b02e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 695af5: add esp, 8
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 695af8: test al, al
        if (R.zf) { pc = 0x695b4f; continue; } // 695afa: je 0x695b4f
        pc = 0x695afc; continue;
      case 0x695afc:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) | 0x80, 8)) & 0xff) << 0)) | 0; // 695afc: or bl, 0x80
        pc = 0x695b4f; continue; // 695aff: jmp 0x695b4f
      case 0x695b01:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) | 0x80, 8)) & 0xff) << 0)) | 0; // 695b01: or bl, 0x80
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 695b04: test eax, eax
        if (R.zf) { pc = 0x695b4f; continue; } // 695b06: je 0x695b4f
        pc = 0x695b08; continue;
      case 0x695b08:
        R.eax = (R.m.u32(((R.eax + 0x38) | 0) >>> 0)) | 0; // 695b08: mov eax, dword ptr [eax + 0x38]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 695b0b: test eax, eax
        if (R.zf) { pc = 0x695b4f; continue; } // 695b0d: je 0x695b4f
        pc = 0x695b0f; continue;
      case 0x695b0f:
        R.ecx = (R.m.u32(((R.edx + 0x69) | 0) >>> 0)) | 0; // 695b0f: mov ecx, dword ptr [edx + 0x69]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 695b12: test ecx, ecx
        if (R.zf) { pc = 0x695b4f; continue; } // 695b14: je 0x695b4f
        pc = 0x695b16; continue;
      case 0x695b16:
        R.ecx = (R.m.u32(((R.ecx + 0x38) | 0) >>> 0)) | 0; // 695b16: mov ecx, dword ptr [ecx + 0x38]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 695b19: test ecx, ecx
        if (R.zf) { pc = 0x695b4f; continue; } // 695b1b: je 0x695b4f
        pc = 0x695b1d; continue;
      case 0x695b1d:
        R.fpush(R.f64(((R.eax + 0x2b) | 0))); // 695b1d: fld qword ptr [eax + 0x2b]
        R.st[0] = R.st[0] - R.f64(((R.ecx + 0x2b) | 0)); // 695b20: fsub qword ptr [ecx + 0x2b]
        R.fpush(R.f64(((R.eax + 0x23) | 0))); // 695b23: fld qword ptr [eax + 0x23]
        R.st[0] = R.st[0] - R.f64(((R.ecx + 0x23) | 0)); // 695b26: fsub qword ptr [ecx + 0x23]
        R.fpush(R.st[0]); // 695b29: fld st(0)
        R.st[0] = R.st[0] * R.st[1]; // 695b2b: fmul st(1)
        R.fpush(R.st[2]); // 695b2d: fld st(2)
        R.st[0] = R.st[0] * R.st[3]; // 695b2f: fmul st(3)
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 695b31: faddp st(1)
        R.st[0] = Math.sqrt(R.st[0]); // 695b33: fsqrt 
        R.st[0] = R.st[0] * 55.0; // 695b35: fmul qword ptr [0x96d1b8]
        R.fcom(R.st[0], 25.0); R.fpop(); // 695b3b: fcomp qword ptr [0x968890]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 695b41: fnstsw ax
        R.fpop(); // 695b43: fstp st(0)
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 695b45: test ah, 0x41
        R.fpop(); // 695b48: fstp st(0)
        if (R.zf) { pc = 0x695b4f; continue; } // 695b4a: je 0x695b4f
        pc = 0x695b4c; continue;
      case 0x695b4c:
        R.ebx = (R.logic((R.ebx >>> 0) | 0x40, 32)) | 0; // 695b4c: or ebx, 0x40
        pc = 0x695b4f; continue;
      case 0x695b4f:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x40, 8); // 695b4f: test bl, 0x40
        if (R.zf) { pc = 0x695b86; continue; } // 695b52: je 0x695b86
        pc = 0x695b54; continue;
      case 0x695b54:
        R.fpush(R.f64(((R.esp + 0x2c) | 0))); // 695b54: fld qword ptr [esp + 0x2c]
        R.st[0] = R.st[0] * 2.25; // 695b58: fmul qword ptr [0x968ec8]
        R.ecx = ((R.ebx >>> 0)) | 0; // 695b5e: mov ecx, ebx
        R.ecx = (R.logic((R.ecx >>> 0) & 0x800, 32)) | 0; // 695b60: and ecx, 0x800
        R.logic(((R.ecx >>> 0) & 0xffff) & ((R.ecx >>> 0) & 0xffff), 16); // 695b66: test cx, cx
        R.m.wf64(((R.esp + 0x2c) | 0) >>> 0, R.st[0]); R.fpop(); // 695b69: fstp qword ptr [esp + 0x2c]
        if (R.zf) { pc = 0x695b74; continue; } // 695b6d: je 0x695b74
        pc = 0x695b6f; continue;
      case 0x695b6f:
        R.esi = (R.add((R.esi >>> 0), 0xc, 32)) | 0; // 695b6f: add esi, 0xc
        pc = 0x695bba; continue; // 695b72: jmp 0x695bba
      case 0x695b74:
        R.edx = ((R.ebx >>> 0)) | 0; // 695b74: mov edx, ebx
        R.edx = (R.logic((R.edx >>> 0) & 0x1000, 32)) | 0; // 695b76: and edx, 0x1000
        R.logic(((R.edx >>> 0) & 0xffff) & ((R.edx >>> 0) & 0xffff), 16); // 695b7c: test dx, dx
        if (R.zf) { pc = 0x695bba; continue; } // 695b7f: je 0x695bba
        pc = 0x695b81; continue;
      case 0x695b81:
        R.esi = (R.sub((R.esi >>> 0), 0xc, 32)) | 0; // 695b81: sub esi, 0xc
        pc = 0x695bba; continue; // 695b84: jmp 0x695bba
      case 0x695b86:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x80, 8); // 695b86: test bl, 0x80
        if (R.zf) { pc = 0x695bba; continue; } // 695b89: je 0x695bba
        pc = 0x695b8b; continue;
      case 0x695b8b:
        R.fpush(R.f64(((R.esp + 0x2c) | 0))); // 695b8b: fld qword ptr [esp + 0x2c]
        R.st[0] = R.st[0] * 1.5; // 695b8f: fmul qword ptr [0x968940]
        R.eax = ((R.ebx >>> 0)) | 0; // 695b95: mov eax, ebx
        R.eax = (R.logic((R.eax >>> 0) & 0x800, 32)) | 0; // 695b97: and eax, 0x800
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 695b9c: test ax, ax
        R.m.wf64(((R.esp + 0x2c) | 0) >>> 0, R.st[0]); R.fpop(); // 695b9f: fstp qword ptr [esp + 0x2c]
        if (R.zf) { pc = 0x695baa; continue; } // 695ba3: je 0x695baa
        pc = 0x695ba5; continue;
      case 0x695ba5:
        R.esi = (R.add((R.esi >>> 0), 0x5, 32)) | 0; // 695ba5: add esi, 5
        pc = 0x695bba; continue; // 695ba8: jmp 0x695bba
      case 0x695baa:
        R.ecx = ((R.ebx >>> 0)) | 0; // 695baa: mov ecx, ebx
        R.ecx = (R.logic((R.ecx >>> 0) & 0x1000, 32)) | 0; // 695bac: and ecx, 0x1000
        R.logic(((R.ecx >>> 0) & 0xffff) & ((R.ecx >>> 0) & 0xffff), 16); // 695bb2: test cx, cx
        if (R.zf) { pc = 0x695bba; continue; } // 695bb5: je 0x695bba
        pc = 0x695bb7; continue;
      case 0x695bb7:
        R.esi = (R.sub((R.esi >>> 0), 0x5, 32)) | 0; // 695bb7: sub esi, 5
        pc = 0x695bba; continue;
      case 0x695bba:
        R.push((R.edi >>> 0)); // 695bba: push edi
        R.call(0x5409b0, { n: 1, thisEcx: false, calleeClean: false }); // 695bbb: call 0x5409b0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 695bc0: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 695bc3: test eax, eax
        if (R.zf) { pc = 0x695bd3; continue; } // 695bc5: je 0x695bd3
        pc = 0x695bc7; continue;
      case 0x695bc7:
        R.fpush(R.f64(((R.esp + 0x2c) | 0))); // 695bc7: fld qword ptr [esp + 0x2c]
        R.st[0] = R.st[0] * 0.5; // 695bcb: fmul qword ptr [0x968968]
        pc = 0x695be6; continue; // 695bd1: jmp 0x695be6
      case 0x695bd3:
        R.push((R.edi >>> 0)); // 695bd3: push edi
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 695bd4: call 0x53b900
        R.fpush(R.f64(((R.esp + 0x30) | 0))); // 695bd9: fld qword ptr [esp + 0x30]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 695bdd: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 695be0: test eax, eax
        if (R.zf) { pc = 0x695be6; continue; } // 695be2: je 0x695be6
        pc = 0x695be4; continue;
      case 0x695be4:
        R.st[0] = R.st[0] + R.st[0]; // 695be4: fadd st(0), st(0)
        pc = 0x695be6; continue;
      case 0x695be6:
        R.sub(R.m.u8(((R.ebp + 0x3a) | 0) >>> 0), 0x8, 8); // 695be6: cmp byte ptr [ebp + 0x3a], 8
        if (!R.zf) { pc = 0x695c34; continue; } // 695bea: jne 0x695c34
        pc = 0x695bec; continue;
      case 0x695bec:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 695bec: mov eax, dword ptr [edi]
        R.ebp = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 695bee: mov ebp, dword ptr [esp + 0x28]
        R.ecx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 695bf2: mov ecx, dword ptr [ebp]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 695bf5: lea edx, [eax + eax*8]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 695bf8: lea eax, [eax + edx*8]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.eax + R.ecx + 0xe) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 695bfb: mov dx, word ptr [eax + ecx + 0xe]
        R.edx = (R.logic((R.edx >>> 0) & 0x400, 32)) | 0; // 695c00: and edx, 0x400
        R.logic(((R.edx >>> 0) & 0xffff) & ((R.edx >>> 0) & 0xffff), 16); // 695c06: test dx, dx
        if (R.zf) { pc = 0x695c2c; continue; } // 695c09: je 0x695c2c
        pc = 0x695c0b; continue;
      case 0x695c0b:
        R.logic(((R.esi >>> 0) & 0xffff) & ((R.esi >>> 0) & 0xffff), 16); // 695c0b: test si, si
        R.st[0] = R.st[0] + R.st[0]; // 695c0e: fadd st(0), st(0)
        if (!R.cL) { pc = 0x695c38; continue; } // 695c10: jge 0x695c38
        pc = 0x695c12; continue;
      case 0x695c12:
        R.eax = (((((R.esi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 695c12: movsx eax, si
        R.m.w32(((R.esp + 0x40) | 0) >>> 0, (R.eax >>> 0)); // 695c15: mov dword ptr [esp + 0x40], eax
        R.fpush(R.m.s32(((R.esp + 0x40) | 0) >>> 0)); // 695c19: fild dword ptr [esp + 0x40]
        R.st[0] = R.st[0] * 1.5; // 695c1d: fmul qword ptr [0x968940]
        R.ftol(); // 695c23: call 0x945640
        R.esi = ((R.eax >>> 0)) | 0; // 695c28: mov esi, eax
        pc = 0x695c38; continue; // 695c2a: jmp 0x695c38
      case 0x695c2c:
        R.st[0] = R.st[0] * 1.5; // 695c2c: fmul qword ptr [0x968940]
        pc = 0x695c38; continue; // 695c32: jmp 0x695c38
      case 0x695c34:
        R.ebp = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 695c34: mov ebp, dword ptr [esp + 0x28]
        pc = 0x695c38; continue;
      case 0x695c38:
        R.ecx = (((((R.esi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 695c38: movsx ecx, si
        R.m.w32(((R.esp + 0x40) | 0) >>> 0, (R.ecx >>> 0)); // 695c3b: mov dword ptr [esp + 0x40], ecx
        R.fpush(R.m.s32(((R.esp + 0x40) | 0) >>> 0)); // 695c3f: fild dword ptr [esp + 0x40]
        R.st[0] = R.st[0] * R.st[1]; // 695c43: fmul st(1)
        R.ftol(); // 695c45: call 0x945640
        R.edx = ((R.eax >>> 0)) | 0; // 695c4a: mov edx, eax
        R.eax = ((R.ebx >>> 0)) | 0; // 695c4c: mov eax, ebx
        R.eax = (R.logic((R.eax >>> 0) & 0x800, 32)) | 0; // 695c4e: and eax, 0x800
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edx >>> 0)); // 695c53: mov dword ptr [esp + 0x14], edx
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 695c57: test ax, ax
        R.fpop(); // 695c5a: fstp st(0)
        if (R.zf) { pc = 0x695c78; continue; } // 695c5c: je 0x695c78
        pc = 0x695c5e; continue;
      case 0x695c5e:
        R.logic(((R.edx >>> 0) & 0xffff) & ((R.edx >>> 0) & 0xffff), 16); // 695c5e: test dx, dx
        if (!R.cL) { pc = 0x695c78; continue; } // 695c61: jge 0x695c78
        pc = 0x695c63; continue;
      case 0x695c63:
        R.ecx = (((((R.edx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 695c63: movsx ecx, dx
        R.eax = (0x55555556) | 0; // 695c66: mov eax, 0x55555556
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 695c6b: imul ecx
        R.ecx = ((R.edx >>> 0)) | 0; // 695c6d: mov ecx, edx
        R.ecx = (R.shr((R.ecx >>> 0), 0x1f, 32)) | 0; // 695c6f: shr ecx, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 695c72: add edx, ecx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edx >>> 0)); // 695c74: mov dword ptr [esp + 0x14], edx
        pc = 0x695c78; continue;
      case 0x695c78:
        R.eax = ((R.ebx >>> 0)) | 0; // 695c78: mov eax, ebx
        R.eax = (R.logic((R.eax >>> 0) & 0x1000, 32)) | 0; // 695c7a: and eax, 0x1000
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 695c7f: test ax, ax
        if (R.zf) { pc = 0x695c9e; continue; } // 695c82: je 0x695c9e
        pc = 0x695c84; continue;
      case 0x695c84:
        R.logic(((R.edx >>> 0) & 0xffff) & ((R.edx >>> 0) & 0xffff), 16); // 695c84: test dx, dx
        if (R.cLE) { pc = 0x695c9e; continue; } // 695c87: jle 0x695c9e
        pc = 0x695c89; continue;
      case 0x695c89:
        R.ecx = (((((R.edx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 695c89: movsx ecx, dx
        R.eax = (0x55555556) | 0; // 695c8c: mov eax, 0x55555556
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 695c91: imul ecx
        R.ecx = ((R.edx >>> 0)) | 0; // 695c93: mov ecx, edx
        R.ecx = (R.shr((R.ecx >>> 0), 0x1f, 32)) | 0; // 695c95: shr ecx, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 695c98: add edx, ecx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edx >>> 0)); // 695c9a: mov dword ptr [esp + 0x14], edx
        pc = 0x695c9e; continue;
      case 0x695c9e:
        R.eax = ((R.ebx >>> 0)) | 0; // 695c9e: mov eax, ebx
        R.eax = (R.logic((R.eax >>> 0) & 0x200, 32)) | 0; // 695ca0: and eax, 0x200
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 695ca5: test ax, ax
        if (R.zf) { pc = 0x695cbd; continue; } // 695ca8: je 0x695cbd
        pc = 0x695caa; continue;
      case 0x695caa:
        R.logic(((R.edx >>> 0) & 0xffff) & ((R.edx >>> 0) & 0xffff), 16); // 695caa: test dx, dx
        if (!R.cL) { pc = 0x695cbd; continue; } // 695cad: jge 0x695cbd
        pc = 0x695caf; continue;
      case 0x695caf:
        R.eax = (((((R.edx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 695caf: movsx eax, dx
        R.edx = R.eax < 0 ? -1 : 0; // 695cb2: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 695cb3: sub eax, edx
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 695cb5: sar eax, 1
        R.edx = ((R.eax >>> 0)) | 0; // 695cb7: mov edx, eax
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edx >>> 0)); // 695cb9: mov dword ptr [esp + 0x14], edx
        pc = 0x695cbd; continue;
      case 0x695cbd:
        R.ecx = ((R.ebx >>> 0)) | 0; // 695cbd: mov ecx, ebx
        R.ecx = (R.logic((R.ecx >>> 0) & 0x100, 32)) | 0; // 695cbf: and ecx, 0x100
        R.logic(((R.ecx >>> 0) & 0xffff) & ((R.ecx >>> 0) & 0xffff), 16); // 695cc5: test cx, cx
        if (R.zf) { pc = 0x695cdd; continue; } // 695cc8: je 0x695cdd
        pc = 0x695cca; continue;
      case 0x695cca:
        R.logic(((R.edx >>> 0) & 0xffff) & ((R.edx >>> 0) & 0xffff), 16); // 695cca: test dx, dx
        if (R.cLE) { pc = 0x695cdd; continue; } // 695ccd: jle 0x695cdd
        pc = 0x695ccf; continue;
      case 0x695ccf:
        R.eax = (((((R.edx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 695ccf: movsx eax, dx
        R.edx = R.eax < 0 ? -1 : 0; // 695cd2: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 695cd3: sub eax, edx
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 695cd5: sar eax, 1
        R.edx = ((R.eax >>> 0)) | 0; // 695cd7: mov edx, eax
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edx >>> 0)); // 695cd9: mov dword ptr [esp + 0x14], edx
        pc = 0x695cdd; continue;
      case 0x695cdd:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 695cdd: mov eax, dword ptr [esp + 0x18]
        R.ecx = (R.m.u32(((R.esp + 0x48) | 0) >>> 0)) | 0; // 695ce1: mov ecx, dword ptr [esp + 0x48]
        R.esi = (((R.eax + 0x5) | 0)) | 0; // 695ce5: lea esi, [eax + 5]
        R.sub((R.esi >>> 0), (R.ecx >>> 0), 32); // 695ce8: cmp esi, ecx
        if (!R.cL) { pc = 0x695d0c; continue; } // 695cea: jge 0x695d0c
        pc = 0x695cec; continue;
      case 0x695cec:
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 695cec: test edi, edi
        if (R.zf) { pc = 0x695d04; continue; } // 695cee: je 0x695d04
        pc = 0x695cf0; continue;
      case 0x695cf0:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 695cf0: mov eax, dword ptr [edi]
        R.ecx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 695cf2: mov ecx, dword ptr [ebp]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 695cf5: lea edx, [eax + eax*8]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 695cf8: lea eax, [eax + edx*8]
        R.sub(R.m.u16(((R.eax + R.ecx + 0x6) | 0) >>> 0), 0x10b3, 16); // 695cfb: cmp word ptr [eax + ecx + 6], 0x10b3
        if (!R.cL) { pc = 0x695d5c; continue; } // 695d02: jge 0x695d5c
        pc = 0x695d04; continue;
      case 0x695d04:
        R.ebx = (R.logic((R.ebx >>> 0) | 0x1, 32)) | 0; // 695d04: or ebx, 1
        pc = 0x695da3; continue; // 695d07: jmp 0x695da3
      case 0x695d0c:
        R.eax = (R.add((R.eax >>> 0), 0xfffffffb, 32)) | 0; // 695d0c: add eax, -5
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 695d0f: cmp eax, ecx
        if (R.cLE) { pc = 0x695d1b; continue; } // 695d11: jle 0x695d1b
        pc = 0x695d13; continue;
      case 0x695d13:
        R.ebx = (R.logic((R.ebx >>> 0) | 0x8, 32)) | 0; // 695d13: or ebx, 8
        pc = 0x695da3; continue; // 695d16: jmp 0x695da3
      case 0x695d1b:
        R.sub(((R.edx >>> 0) & 0xffff), 0xff88, 16); // 695d1b: cmp dx, -0x78
        if (!R.cL) { pc = 0x695d3e; continue; } // 695d1f: jge 0x695d3e
        pc = 0x695d21; continue;
      case 0x695d21:
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 695d21: test edi, edi
        if (R.zf) { pc = 0x695d39; continue; } // 695d23: je 0x695d39
        pc = 0x695d25; continue;
      case 0x695d25:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 695d25: mov eax, dword ptr [edi]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 695d27: lea ecx, [eax + eax*8]
        R.eax = (((R.eax + R.ecx * 8) | 0)) | 0; // 695d2a: lea eax, [eax + ecx*8]
        R.ecx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 695d2d: mov ecx, dword ptr [ebp]
        R.sub(R.m.u16(((R.eax + R.ecx + 0x6) | 0) >>> 0), 0x10b3, 16); // 695d30: cmp word ptr [eax + ecx + 6], 0x10b3
        if (!R.cL) { pc = 0x695d3e; continue; } // 695d37: jge 0x695d3e
        pc = 0x695d39; continue;
      case 0x695d39:
        R.ebx = (R.logic((R.ebx >>> 0) | 0x1, 32)) | 0; // 695d39: or ebx, 1
        pc = 0x695da3; continue; // 695d3c: jmp 0x695da3
      case 0x695d3e:
        R.sub(((R.edx >>> 0) & 0xffff), 0xffb5, 16); // 695d3e: cmp dx, -0x4b
        if (!R.cL) { pc = 0x695d61; continue; } // 695d42: jge 0x695d61
        pc = 0x695d44; continue;
      case 0x695d44:
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 695d44: test edi, edi
        if (R.zf) { pc = 0x695d5c; continue; } // 695d46: je 0x695d5c
        pc = 0x695d48; continue;
      case 0x695d48:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 695d48: mov eax, dword ptr [edi]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 695d4a: lea ecx, [eax + eax*8]
        R.eax = (((R.eax + R.ecx * 8) | 0)) | 0; // 695d4d: lea eax, [eax + ecx*8]
        R.ecx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 695d50: mov ecx, dword ptr [ebp]
        R.sub(R.m.u16(((R.eax + R.ecx + 0x6) | 0) >>> 0), 0x1964, 16); // 695d53: cmp word ptr [eax + ecx + 6], 0x1964
        if (!R.cL) { pc = 0x695d61; continue; } // 695d5a: jge 0x695d61
        pc = 0x695d5c; continue;
      case 0x695d5c:
        R.ebx = (R.logic((R.ebx >>> 0) | 0x2, 32)) | 0; // 695d5c: or ebx, 2
        pc = 0x695da3; continue; // 695d5f: jmp 0x695da3
      case 0x695d61:
        R.sub(((R.edx >>> 0) & 0xffff), 0xffe2, 16); // 695d61: cmp dx, -0x1e
        if (!R.cL) { pc = 0x695d6c; continue; } // 695d65: jge 0x695d6c
        pc = 0x695d67; continue;
      case 0x695d67:
        R.ebx = (R.logic((R.ebx >>> 0) | 0x4, 32)) | 0; // 695d67: or ebx, 4
        pc = 0x695da3; continue; // 695d6a: jmp 0x695da3
      case 0x695d6c:
        R.sub(((R.edx >>> 0) & 0xffff), 0x78, 16); // 695d6c: cmp dx, 0x78
        if (R.cLE) { pc = 0x695d8f; continue; } // 695d70: jle 0x695d8f
        pc = 0x695d72; continue;
      case 0x695d72:
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 695d72: test edi, edi
        if (R.zf) { pc = 0x695d8f; continue; } // 695d74: je 0x695d8f
        pc = 0x695d76; continue;
      case 0x695d76:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 695d76: mov eax, dword ptr [edi]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 695d78: lea ecx, [eax + eax*8]
        R.eax = (((R.eax + R.ecx * 8) | 0)) | 0; // 695d7b: lea eax, [eax + ecx*8]
        R.ecx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 695d7e: mov ecx, dword ptr [ebp]
        R.sub(R.m.u16(((R.eax + R.ecx + 0x6) | 0) >>> 0), 0x1964, 16); // 695d81: cmp word ptr [eax + ecx + 6], 0x1964
        if (R.cLE) { pc = 0x695d8f; continue; } // 695d88: jle 0x695d8f
        pc = 0x695d8a; continue;
      case 0x695d8a:
        R.ebx = (R.logic((R.ebx >>> 0) | 0x8, 32)) | 0; // 695d8a: or ebx, 8
        pc = 0x695da3; continue; // 695d8d: jmp 0x695da3
      case 0x695d8f:
        R.sub(((R.edx >>> 0) & 0xffff), 0x4b, 16); // 695d8f: cmp dx, 0x4b
        if (R.cLE) { pc = 0x695d9a; continue; } // 695d93: jle 0x695d9a
        pc = 0x695d95; continue;
      case 0x695d95:
        R.ebx = (R.logic((R.ebx >>> 0) | 0x20, 32)) | 0; // 695d95: or ebx, 0x20
        pc = 0x695da3; continue; // 695d98: jmp 0x695da3
      case 0x695d9a:
        R.sub(((R.edx >>> 0) & 0xffff), 0x1e, 16); // 695d9a: cmp dx, 0x1e
        if (R.cLE) { pc = 0x695da3; continue; } // 695d9e: jle 0x695da3
        pc = 0x695da0; continue;
      case 0x695da0:
        R.ebx = (R.logic((R.ebx >>> 0) | 0x10, 32)) | 0; // 695da0: or ebx, 0x10
        pc = 0x695da3; continue;
      case 0x695da3:
        R.edx = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 695da3: mov edx, dword ptr [esp + 0x44]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edx + 0x38) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 695da7: mov ax, word ptr [edx + 0x38]
        R.logic(((R.eax >>> 0) & 0xff) & 0x10, 8); // 695dab: test al, 0x10
        if (!R.zf) { pc = 0x695ec9; continue; } // 695dad: jne 0x695ec9
        pc = 0x695db3; continue;
      case 0x695db3:
        R.ecx = ((R.eax >>> 0)) | 0; // 695db3: mov ecx, eax
        R.ecx = (R.logic((R.ecx >>> 0) & 0x800, 32)) | 0; // 695db5: and ecx, 0x800
        R.logic(((R.ecx >>> 0) & 0xffff) & ((R.ecx >>> 0) & 0xffff), 16); // 695dbb: test cx, cx
        if (!R.zf) { pc = 0x695ec9; continue; } // 695dbe: jne 0x695ec9
        pc = 0x695dc4; continue;
      case 0x695dc4:
        R.eax = (R.logic((R.eax >>> 0) & 0x2000, 32)) | 0; // 695dc4: and eax, 0x2000
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 695dc9: test ax, ax
        if (!R.zf) { pc = 0x695ec9; continue; } // 695dcc: jne 0x695ec9
        pc = 0x695dd2; continue;
      case 0x695dd2:
        R.eax = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 695dd2: mov eax, dword ptr [esp + 0x44]
        R.push(0x0); // 695dd6: push 0
        R.push(0x0); // 695dd8: push 0
        R.push(0x0); // 695dda: push 0
        R.ecx = (R.m.u32(((R.eax + 0x14) | 0) >>> 0)) | 0; // 695ddc: mov ecx, dword ptr [eax + 0x14]
        R.push(0x0); // 695ddf: push 0
        R.esi = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 695de1: mov esi, dword ptr [esp + 0x30]
        R.push(0x0); // 695de5: push 0
        R.push(0x0); // 695de7: push 0
        R.push(0x0); // 695de9: push 0
        R.push(0x0); // 695deb: push 0
        R.push(0xffffffff); // 695ded: push -1
        R.edx = (((((R.ebx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 695def: movsx edx, bx
        R.push(0xffffffff); // 695df2: push -1
        R.push(0xad9c64); // 695df4: push 0xad9c64
        R.push((R.edx >>> 0)); // 695df9: push edx
        R.push((R.ecx >>> 0)); // 695dfa: push ecx
        R.push((R.esi >>> 0)); // 695dfb: push esi
        R.push((R.edi >>> 0)); // 695dfc: push edi
        R.ecx = ((R.ebp >>> 0)) | 0; // 695dfd: mov ecx, ebp
        R.call(0x6a69c0, { n: 15, thisEcx: true, calleeClean: true }); // 695dff: call 0x6a69c0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 695e04: test eax, eax
        if (R.zf) { pc = 0x695ec9; continue; } // 695e06: je 0x695ec9
        pc = 0x695e0c; continue;
      case 0x695e0c:
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 695e0c: mov ecx, dword ptr [0xb7431c]
        R.push((R.edi >>> 0)); // 695e12: push edi
        R.call(0x7875e0, { n: 1, thisEcx: false, calleeClean: true }); // 695e13: call 0x7875e0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 695e18: test eax, eax
        if (R.zf) { pc = 0x695ec9; continue; } // 695e1a: je 0x695ec9
        pc = 0x695e20; continue;
      case 0x695e20:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 695e20: mov eax, dword ptr [edi]
        R.ecx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 695e22: mov ecx, dword ptr [ebp]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 695e25: lea edx, [eax + eax*8]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 695e28: lea eax, [eax + edx*8]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.eax + R.ecx + 0x6) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 695e2b: mov ax, word ptr [eax + ecx + 6]
        R.sub(((R.eax >>> 0) & 0xffff), 0x1a5e, 16); // 695e30: cmp ax, 0x1a5e
        if (R.cLE) { pc = 0x695e4a; continue; } // 695e34: jle 0x695e4a
        pc = 0x695e36; continue;
      case 0x695e36:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x1, 8); // 695e36: test bl, 1
        if (R.zf) { pc = 0x695e40; continue; } // 695e39: je 0x695e40
        pc = 0x695e3b; continue;
      case 0x695e3b:
        R.ebx = (R.logic((R.ebx >>> 0) ^ 0x5, 32)) | 0; // 695e3b: xor ebx, 5
        pc = 0x695e64; continue; // 695e3e: jmp 0x695e64
      case 0x695e40:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x2, 8); // 695e40: test bl, 2
        if (R.zf) { pc = 0x695e64; continue; } // 695e43: je 0x695e64
        pc = 0x695e45; continue;
      case 0x695e45:
        R.ebx = (R.logic((R.ebx >>> 0) ^ 0x6, 32)) | 0; // 695e45: xor ebx, 6
        pc = 0x695e64; continue; // 695e48: jmp 0x695e64
      case 0x695e4a:
        R.sub(((R.eax >>> 0) & 0xffff), 0x1482, 16); // 695e4a: cmp ax, 0x1482
        if (R.cLE) { pc = 0x695e5a; continue; } // 695e4e: jle 0x695e5a
        pc = 0x695e50; continue;
      case 0x695e50:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x1, 8); // 695e50: test bl, 1
        if (R.zf) { pc = 0x695e64; continue; } // 695e53: je 0x695e64
        pc = 0x695e55; continue;
      case 0x695e55:
        R.ebx = (R.logic((R.ebx >>> 0) ^ 0x3, 32)) | 0; // 695e55: xor ebx, 3
        pc = 0x695e64; continue; // 695e58: jmp 0x695e64
      case 0x695e5a:
        if (!R.cL) { pc = 0x695e64; continue; } // 695e5a: jge 0x695e64
        pc = 0x695e5c; continue;
      case 0x695e5c:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x8, 8); // 695e5c: test bl, 8
        if (R.zf) { pc = 0x695e64; continue; } // 695e5f: je 0x695e64
        pc = 0x695e61; continue;
      case 0x695e61:
        R.ebx = (R.logic((R.ebx >>> 0) ^ 0x28, 32)) | 0; // 695e61: xor ebx, 0x28
        pc = 0x695e64; continue;
      case 0x695e64:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x7, 8); // 695e64: test bl, 7
        if (R.zf) { pc = 0x695ea6; continue; } // 695e67: je 0x695ea6
        pc = 0x695e69; continue;
      case 0x695e69:
        R.edx = (R.m.u32(((R.esp + 0x4c) | 0) >>> 0)) | 0; // 695e69: mov edx, dword ptr [esp + 0x4c]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 695e6d: xor eax, eax
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 695e6f: test edx, edx
        R.eax = ((R.eax & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 695e71: sete al
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 695e74: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 695e77: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 695e7a: lea eax, [eax + eax*4]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 695e7d: lea edx, [eax + eax*4]
        R.edx = (R.shl((R.edx >>> 0), 0x1, 32)) | 0; // 695e80: shl edx, 1
        R.edx = ((R.edx & 0xffff0000) | (((R.add(((R.edx >>> 0) & 0xffff), R.m.u16(((R.esi + 0x80) | 0) >>> 0), 16)) & 0xffff) << 0)) | 0; // 695e82: add dx, word ptr [esi + 0x80]
        R.edx = (R.add((R.edx >>> 0), 0x1f4, 32)) | 0; // 695e89: add edx, 0x1f4
        R.sub(R.m.u16(((R.edi + 0x80) | 0) >>> 0), ((R.edx >>> 0) & 0xffff), 16); // 695e8f: cmp word ptr [edi + 0x80], dx
        if (!R.cL) { pc = 0x695ea6; continue; } // 695e96: jge 0x695ea6
        pc = 0x695e98; continue;
      case 0x695e98:
        R.eax = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 695e98: mov eax, dword ptr [esp + 0x44]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x43) | 0) >>> 0)) & 0xff) << 0)) | 0; // 695e9c: mov cl, byte ptr [eax + 0x43]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 695e9f: mov dl, byte ptr [eax + 0x44]
        R.sub(((R.ecx >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8); // 695ea2: cmp cl, dl
        if (R.zf) { pc = 0x695ec9; continue; } // 695ea4: je 0x695ec9
        pc = 0x695ea6; continue;
      case 0x695ea6:
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 695ea6: mov edx, dword ptr [esp + 0x1c]
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 695eaa: mov eax, dword ptr [esp + 0x24]
        R.ecx = (R.m.u32(((R.esp + 0x48) | 0) >>> 0)) | 0; // 695eae: mov ecx, dword ptr [esp + 0x48]
        R.push((R.edx >>> 0)); // 695eb2: push edx
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 695eb3: mov edx, dword ptr [esp + 0x1c]
        R.push((R.eax >>> 0)); // 695eb7: push eax
        R.eax = (R.m.u32(((R.esp + 0x4c) | 0) >>> 0)) | 0; // 695eb8: mov eax, dword ptr [esp + 0x4c]
        R.push((R.ecx >>> 0)); // 695ebc: push ecx
        R.push((R.edx >>> 0)); // 695ebd: push edx
        R.push((R.ebx >>> 0)); // 695ebe: push ebx
        R.push((R.eax >>> 0)); // 695ebf: push eax
        R.push((R.esi >>> 0)); // 695ec0: push esi
        R.push((R.edi >>> 0)); // 695ec1: push edi
        R.ecx = ((R.ebp >>> 0)) | 0; // 695ec2: mov ecx, ebp
        R.call(0x6a5fa0, { n: 8, thisEcx: true, calleeClean: true }); // 695ec4: call 0x6a5fa0
        pc = 0x695ec9; continue;
      case 0x695ec9:
        R.ecx = ((R.ebx >>> 0)) | 0; // 695ec9: mov ecx, ebx
        R.ecx = (R.logic((R.ecx >>> 0) & 0x800, 32)) | 0; // 695ecb: and ecx, 0x800
        R.logic(((R.ecx >>> 0) & 0xffff) & ((R.ecx >>> 0) & 0xffff), 16); // 695ed1: test cx, cx
        if (!R.zf) { pc = 0x695fd5; continue; } // 695ed4: jne 0x695fd5
        pc = 0x695eda; continue;
      case 0x695eda:
        R.edx = ((R.ebx >>> 0)) | 0; // 695eda: mov edx, ebx
        R.edx = (R.logic((R.edx >>> 0) & 0x200, 32)) | 0; // 695edc: and edx, 0x200
        R.logic(((R.edx >>> 0) & 0xffff) & ((R.edx >>> 0) & 0xffff), 16); // 695ee2: test dx, dx
        if (!R.zf) { pc = 0x695fd5; continue; } // 695ee5: jne 0x695fd5
        pc = 0x695eeb; continue;
      case 0x695eeb:
        R.eax = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 695eeb: mov eax, dword ptr [esp + 0x44]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.eax + 0x38) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 695eef: mov ax, word ptr [eax + 0x38]
        R.logic(((R.eax >>> 0) & 0xff) & 0x10, 8); // 695ef3: test al, 0x10
        if (!R.zf) { pc = 0x695fd5; continue; } // 695ef5: jne 0x695fd5
        pc = 0x695efb; continue;
      case 0x695efb:
        R.ecx = ((R.eax >>> 0)) | 0; // 695efb: mov ecx, eax
        R.ecx = (R.logic((R.ecx >>> 0) & 0x800, 32)) | 0; // 695efd: and ecx, 0x800
        R.logic(((R.ecx >>> 0) & 0xffff) & ((R.ecx >>> 0) & 0xffff), 16); // 695f03: test cx, cx
        if (!R.zf) { pc = 0x695fd5; continue; } // 695f06: jne 0x695fd5
        pc = 0x695f0c; continue;
      case 0x695f0c:
        R.eax = (R.logic((R.eax >>> 0) & 0x2000, 32)) | 0; // 695f0c: and eax, 0x2000
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 695f11: test ax, ax
        if (!R.zf) { pc = 0x695fd5; continue; } // 695f14: jne 0x695fd5
        pc = 0x695f1a; continue;
      case 0x695f1a:
        R.push((R.edi >>> 0)); // 695f1a: push edi
        R.call(0x544820, { n: 1, thisEcx: false, calleeClean: false }); // 695f1b: call 0x544820
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 695f20: add esp, 4
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 695f23: test al, al
        if (R.zf) { pc = 0x695fd5; continue; } // 695f25: je 0x695fd5
        pc = 0x695f2b; continue;
      case 0x695f2b:
        R.esi = (((R.m.u16(((R.esp + 0x14) | 0) >>> 0)) << 16 >> 16)) | 0; // 695f2b: movsx esi, word ptr [esp + 0x14]
        R.push(0x5a); // 695f30: push 0x5a
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 695f32: call 0x90cfc0
        R.edx = (0xffffffa6) | 0; // 695f37: mov edx, 0xffffffa6
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 695f3c: add esp, 4
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 695f3f: sub edx, eax
        R.sub((R.esi >>> 0), (R.edx >>> 0), 32); // 695f41: cmp esi, edx
        if (!R.cL) { pc = 0x695f73; continue; } // 695f43: jge 0x695f73
        pc = 0x695f45; continue;
      case 0x695f45:
        R.push(0x7d0); // 695f45: push 0x7d0
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 695f4a: call 0x90cfc0
        R.ecx = (0xfa0) | 0; // 695f4f: mov ecx, 0xfa0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 695f54: add esp, 4
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 695f57: sub ecx, eax
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 695f59: mov eax, dword ptr [edi]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 695f5b: lea edx, [eax + eax*8]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 695f5e: lea eax, [eax + edx*8]
        R.edx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 695f61: mov edx, dword ptr [ebp]
        R.eax = (((R.m.u16(((R.eax + R.edx + 0x8) | 0) >>> 0)) << 16 >> 16)) | 0; // 695f64: movsx eax, word ptr [eax + edx + 8]
        R.edx = (((R.esi + R.esi * 4) | 0)) | 0; // 695f69: lea edx, [esi + esi*4]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 695f6c: lea eax, [eax + edx*2]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 695f6f: cmp eax, ecx
        if (R.cL) { pc = 0x695fa6; continue; } // 695f71: jl 0x695fa6
        pc = 0x695f73; continue;
      case 0x695f73:
        R.push(0x78); // 695f73: push 0x78
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 695f75: call 0x90cfc0
        R.ecx = (0xffffffe2) | 0; // 695f7a: mov ecx, 0xffffffe2
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 695f7f: add esp, 4
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 695f82: sub ecx, eax
        R.sub((R.esi >>> 0), (R.ecx >>> 0), 32); // 695f84: cmp esi, ecx
        if (!R.cL) { pc = 0x695fd5; continue; } // 695f86: jge 0x695fd5
        pc = 0x695f88; continue;
      case 0x695f88:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 695f88: mov eax, dword ptr [edi]
        R.ecx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 695f8a: mov ecx, dword ptr [ebp]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 695f8d: lea edx, [eax + eax*8]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 695f90: lea eax, [eax + edx*8]
        R.edx = (((R.m.u16(((R.eax + R.ecx + 0x8) | 0) >>> 0)) << 16 >> 16)) | 0; // 695f93: movsx edx, word ptr [eax + ecx + 8]
        R.eax = (((R.esi + R.esi * 4) | 0)) | 0; // 695f98: lea eax, [esi + esi*4]
        R.ecx = (((R.edx + R.eax * 2) | 0)) | 0; // 695f9b: lea ecx, [edx + eax*2]
        R.sub((R.ecx >>> 0), 0x898, 32); // 695f9e: cmp ecx, 0x898
        if (!R.cL) { pc = 0x695fd5; continue; } // 695fa4: jge 0x695fd5
        pc = 0x695fa6; continue;
      case 0x695fa6:
        R.edx = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 695fa6: mov edx, dword ptr [esp + 0x44]
        R.ecx = (R.m.u32(((0xb6b7c8) | 0) >>> 0)) | 0; // 695faa: mov ecx, dword ptr [0xb6b7c8]
        R.push(0xffffffff); // 695fb0: push -1
        R.push(0x0); // 695fb2: push 0
        R.push((R.edx >>> 0)); // 695fb4: push edx
        R.push(0x0); // 695fb5: push 0
        R.push(0x3d); // 695fb7: push 0x3d
        R.push((R.edi >>> 0)); // 695fb9: push edi
        R.call(0x74b060, { n: 6, thisEcx: true, calleeClean: true }); // 695fba: call 0x74b060
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 695fbf: mov eax, dword ptr [edi]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 695fc1: lea ecx, [eax + eax*8]
        R.edx = (((R.eax + R.ecx * 8) | 0)) | 0; // 695fc4: lea edx, [eax + ecx*8]
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 695fc7: mov eax, dword ptr [ebp]
        R.m.w16(((R.edx + R.eax + 0x16) | 0) >>> 0, R.add(R.m.u16(((R.edx + R.eax + 0x16) | 0) >>> 0), 0xff06, 16)); // 695fca: add word ptr [edx + eax + 0x16], 0xff06
        R.eax = (((R.edx + R.eax + 0x16) | 0)) | 0; // 695fd1: lea eax, [edx + eax + 0x16]
        pc = 0x695fd5; continue;
      case 0x695fd5:
        R.ecx = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 695fd5: mov ecx, dword ptr [esp + 0x44]
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 695fd9: mov eax, dword ptr [ecx]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 695fdb: cmp eax, -1
        if (R.cLE) { pc = 0x696095; continue; } // 695fde: jle 0x696095
        pc = 0x695fe4; continue;
      case 0x695fe4:
        R.esi = (R.m.u32(((R.edi + 0x1db) | 0) >>> 0)) | 0; // 695fe4: mov esi, dword ptr [edi + 0x1db]
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 695fea: cmp eax, esi
        if (!R.zf) { pc = 0x696095; continue; } // 695fec: jne 0x696095
        pc = 0x695ff2; continue;
      case 0x695ff2:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf6f8) | 0) >>> 0), 32); // 695ff2: cmp eax, dword ptr [0x9cf6f8]
        if (R.zf) { pc = 0x696095; continue; } // 695ff8: je 0x696095
        pc = 0x695ffe; continue;
      case 0x695ffe:
        R.sub(R.m.u8(((R.ecx + 0x3a) | 0) >>> 0), 0x8, 8); // 695ffe: cmp byte ptr [ecx + 0x3a], 8
        if (!R.zf) { pc = 0x696095; continue; } // 696002: jne 0x696095
        pc = 0x696008; continue;
      case 0x696008:
        R.ecx = (((R.m.u16(((R.ecx + 0x30) | 0) >>> 0)) << 16 >> 16)) | 0; // 696008: movsx ecx, word ptr [ecx + 0x30]
        R.eax = (0x66666667) | 0; // 69600c: mov eax, 0x66666667
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 696011: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x2, 32)) | 0; // 696013: sar edx, 2
        R.eax = ((R.edx >>> 0)) | 0; // 696016: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 696018: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 69601b: add edx, eax
        R.ecx = (((R.edx + R.edx * 4) | 0)) | 0; // 69601d: lea ecx, [edx + edx*4]
        R.ecx = (R.shl((R.ecx >>> 0), 0x1, 32)) | 0; // 696020: shl ecx, 1
        R.sub((R.ecx >>> 0), 0x96, 32); // 696022: cmp ecx, 0x96
        if (R.zf) { pc = 0x696095; continue; } // 696028: je 0x696095
        pc = 0x69602a; continue;
      case 0x69602a:
        R.edx = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 69602a: mov edx, dword ptr [0xadadfc]
        R.eax = (R.m.u32(((R.edx + R.esi * 4) | 0) >>> 0)) | 0; // 696030: mov eax, dword ptr [edx + esi*4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 696033: test eax, eax
        if (R.zf) { pc = 0x696095; continue; } // 696035: je 0x696095
        pc = 0x696037; continue;
      case 0x696037:
        R.ecx = (R.m.u32(((R.eax + 0x8) | 0) >>> 0)) | 0; // 696037: mov ecx, dword ptr [eax + 8]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 69603a: test ecx, ecx
        if (R.zf) { pc = 0x696095; continue; } // 69603c: je 0x696095
        pc = 0x69603e; continue;
      case 0x69603e:
        R.push((R.edi >>> 0)); // 69603e: push edi
        R.call(0x4a4850, { n: 1, thisEcx: true, calleeClean: true }); // 69603f: call 0x4a4850
        R.ebx = (R.logic((R.ebx >>> 0) & 0x100, 32)) | 0; // 696044: and ebx, 0x100
        R.logic(((R.ebx >>> 0) & 0xffff) & ((R.ebx >>> 0) & 0xffff), 16); // 69604a: test bx, bx
        if (!R.zf) { pc = 0x696095; continue; } // 69604d: jne 0x696095
        pc = 0x69604f; continue;
      case 0x69604f:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x72) | 0) >>> 0)) & 0xff) << 0)) | 0; // 69604f: mov cl, byte ptr [eax + 0x72]
        R.sub(((R.ecx >>> 0) & 0xff), 0x9, 8); // 696052: cmp cl, 9
        if (!R.cf) { pc = 0x696095; continue; } // 696055: jae 0x696095
        pc = 0x696057; continue;
      case 0x696057:
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 696057: test cl, cl
        if (R.cBE) { pc = 0x696095; continue; } // 696059: jbe 0x696095
        pc = 0x69605b; continue;
      case 0x69605b:
        R.sub(R.m.u8(((R.eax + 0x74) | 0) >>> 0), 0x1, 8); // 69605b: cmp byte ptr [eax + 0x74], 1
        if (!R.zf) { pc = 0x696095; continue; } // 69605f: jne 0x696095
        pc = 0x696061; continue;
      case 0x696061:
        R.eax = ((R.ecx >>> 0)) | 0; // 696061: mov eax, ecx
        R.eax = (R.logic((R.eax >>> 0) & 0xff, 32)) | 0; // 696063: and eax, 0xff
        { const p = BigInt((((R.eax >>> 0)) | 0)) * BigInt((((R.eax >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.eax = (Number(BigInt.asIntN(32, p))) | 0; } // 696068: imul eax, eax
        R.ecx = (((R.m.u16(((R.esp + 0x14) | 0) >>> 0)) << 16 >> 16)) | 0; // 69606b: movsx ecx, word ptr [esp + 0x14]
        R.edx = R.eax < 0 ? -1 : 0; // 696070: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 696071: sub eax, edx
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 696073: sar eax, 1
        R.eax = (R.add((R.eax >>> 0), 0x32, 32)) | 0; // 696075: add eax, 0x32
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 696078: cmp ecx, eax
        if (R.cLE) { pc = 0x696095; continue; } // 69607a: jle 0x696095
        pc = 0x69607c; continue;
      case 0x69607c:
        R.edx = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 69607c: mov edx, dword ptr [esp + 0x44]
        R.ecx = (R.m.u32(((0xb6b7c8) | 0) >>> 0)) | 0; // 696080: mov ecx, dword ptr [0xb6b7c8]
        R.push(0xffffffff); // 696086: push -1
        R.push(0x0); // 696088: push 0
        R.push((R.edx >>> 0)); // 69608a: push edx
        R.push(0x0); // 69608b: push 0
        R.push(0x5c); // 69608d: push 0x5c
        R.push((R.edi >>> 0)); // 69608f: push edi
        R.call(0x74b060, { n: 6, thisEcx: true, calleeClean: true }); // 696090: call 0x74b060
        pc = 0x696095; continue;
      case 0x696095:
        R.sub(R.m.u16(((R.esp + 0x14) | 0) >>> 0), 0x0, 16); // 696095: cmp word ptr [esp + 0x14], 0
        if (!R.cL) { pc = 0x6960d3; continue; } // 69609b: jge 0x6960d3
        pc = 0x69609d; continue;
      case 0x69609d:
        R.eax = (R.m.u32(((R.edi + 0xcf) | 0) >>> 0)) | 0; // 69609d: mov eax, dword ptr [edi + 0xcf]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6960a3: test eax, eax
        if (R.zf) { pc = 0x6960d3; continue; } // 6960a5: je 0x6960d3
        pc = 0x6960a7; continue;
      case 0x6960a7:
        R.ecx = (R.m.u32(((0xb7434c) | 0) >>> 0)) | 0; // 6960a7: mov ecx, dword ptr [0xb7434c]
        R.push((R.eax >>> 0)); // 6960ad: push eax
        R.call(0x7a7eb0, { n: 1, thisEcx: false, calleeClean: true }); // 6960ae: call 0x7a7eb0
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6960b3: test al, al
        if (R.zf) { pc = 0x6960d3; continue; } // 6960b5: je 0x6960d3
        pc = 0x6960b7; continue;
      case 0x6960b7:
        R.eax = (((R.m.u16(((R.esp + 0x14) | 0) >>> 0)) << 16 >> 16)) | 0; // 6960b7: movsx eax, word ptr [esp + 0x14]
        R.m.w32(((R.esp + 0x40) | 0) >>> 0, (R.eax >>> 0)); // 6960bc: mov dword ptr [esp + 0x40], eax
        R.fpush(R.m.s32(((R.esp + 0x40) | 0) >>> 0)); // 6960c0: fild dword ptr [esp + 0x40]
        R.st[0] = R.st[0] * 0.5; // 6960c4: fmul qword ptr [0x968968]
        R.ftol(); // 6960ca: call 0x945640
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 6960cf: mov dword ptr [esp + 0x14], eax
        pc = 0x6960d3; continue;
      case 0x6960d3:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 6960d3: mov eax, dword ptr [edi]
        R.ebx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 6960d5: mov ebx, dword ptr [esp + 0x14]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 6960d9: lea ecx, [eax + eax*8]
        R.edx = (((R.eax + R.ecx * 8) | 0)) | 0; // 6960dc: lea edx, [eax + ecx*8]
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 6960df: mov eax, dword ptr [ebp]
        R.ecx = (((((R.ebx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6960e2: movsx ecx, bx
        R.m.w32(((R.esp + 0x40) | 0) >>> 0, (R.ecx >>> 0)); // 6960e5: mov dword ptr [esp + 0x40], ecx
        R.esi = (((R.edx + R.eax + 0x6) | 0)) | 0; // 6960e9: lea esi, [edx + eax + 6]
        R.fpush(R.m.s32(((R.esp + 0x40) | 0) >>> 0)); // 6960ed: fild dword ptr [esp + 0x40]
        R.fpush(R.st[0]); // 6960f1: fld st(0)
        R.st[0] = R.st[0] * 0.7; // 6960f3: fmul qword ptr [0x968e40]
        R.ftol(); // 6960f9: call 0x945640
        R.m.w16(((R.esi) | 0) >>> 0, R.add(R.m.u16(((R.esi) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16)); // 6960fe: add word ptr [esi], ax
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 696101: mov eax, dword ptr [edi]
        R.ecx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 696103: mov ecx, dword ptr [ebp]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 696106: lea edx, [eax + eax*8]
        R.fpush(R.st[0]); // 696109: fld st(0)
        R.st[0] = R.st[0] * 0.5; // 69610b: fmul qword ptr [0x968968]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 696111: lea eax, [eax + edx*8]
        R.esi = (((R.eax + R.ecx + 0xa) | 0)) | 0; // 696114: lea esi, [eax + ecx + 0xa]
        R.ftol(); // 696118: call 0x945640
        R.m.w16(((R.esi) | 0) >>> 0, R.add(R.m.u16(((R.esi) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16)); // 69611d: add word ptr [esi], ax
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 696120: mov eax, dword ptr [edi]
        R.ecx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 696122: mov ecx, dword ptr [ebp]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 696125: lea edx, [eax + eax*8]
        R.fpush(R.st[0]); // 696128: fld st(0)
        R.st[0] = R.st[0] * 1.15; // 69612a: fmul qword ptr [0x968980]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 696130: lea eax, [eax + edx*8]
        R.esi = (((R.eax + R.ecx + 0x8) | 0)) | 0; // 696133: lea esi, [eax + ecx + 8]
        R.ftol(); // 696137: call 0x945640
        R.m.w16(((R.esi) | 0) >>> 0, R.add(R.m.u16(((R.esi) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16)); // 69613c: add word ptr [esi], ax
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 69613f: mov eax, dword ptr [edi]
        R.ecx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 696141: mov ecx, dword ptr [ebp]
        R.st[0] = R.st[0] * 0.2; // 696144: fmul qword ptr [0x968918]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 69614a: lea edx, [eax + eax*8]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 69614d: lea eax, [eax + edx*8]
        R.esi = (((R.eax + R.ecx + 0xc) | 0)) | 0; // 696150: lea esi, [eax + ecx + 0xc]
        R.ftol(); // 696154: call 0x945640
        R.m.w16(((R.esi) | 0) >>> 0, R.add(R.m.u16(((R.esi) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16)); // 696159: add word ptr [esi], ax
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 69615c: mov eax, dword ptr [edi]
        R.ecx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 69615e: mov ecx, dword ptr [ebp]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 696161: lea edx, [eax + eax*8]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 696164: lea eax, [eax + edx*8]
        R.eax = (((R.eax + R.ecx + 0x6) | 0)) | 0; // 696167: lea eax, [eax + ecx + 6]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 69616b: mov cx, word ptr [eax]
        R.sub(((R.ecx >>> 0) & 0xffff), 0x2710, 16); // 69616e: cmp cx, 0x2710
        if (R.cLE) { pc = 0x69617c; continue; } // 696173: jle 0x69617c
        pc = 0x696175; continue;
      case 0x696175:
        R.m.w16(((R.eax) | 0) >>> 0, 0x2710); // 696175: mov word ptr [eax], 0x2710
        pc = 0x696187; continue; // 69617a: jmp 0x696187
      case 0x69617c:
        R.sub(((R.ecx >>> 0) & 0xffff), 0x1, 16); // 69617c: cmp cx, 1
        if (!R.cL) { pc = 0x696187; continue; } // 696180: jge 0x696187
        pc = 0x696182; continue;
      case 0x696182:
        R.m.w16(((R.eax) | 0) >>> 0, 0x1); // 696182: mov word ptr [eax], 1
        pc = 0x696187; continue;
      case 0x696187:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 696187: mov eax, dword ptr [edi]
        R.ecx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 696189: mov ecx, dword ptr [ebp]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 69618c: lea edx, [eax + eax*8]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 69618f: lea eax, [eax + edx*8]
        R.eax = (((R.eax + R.ecx + 0xa) | 0)) | 0; // 696192: lea eax, [eax + ecx + 0xa]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 696196: mov cx, word ptr [eax]
        R.sub(((R.ecx >>> 0) & 0xffff), 0x2710, 16); // 696199: cmp cx, 0x2710
        if (R.cLE) { pc = 0x6961a7; continue; } // 69619e: jle 0x6961a7
        pc = 0x6961a0; continue;
      case 0x6961a0:
        R.m.w16(((R.eax) | 0) >>> 0, 0x2710); // 6961a0: mov word ptr [eax], 0x2710
        pc = 0x6961b2; continue; // 6961a5: jmp 0x6961b2
      case 0x6961a7:
        R.sub(((R.ecx >>> 0) & 0xffff), 0x1, 16); // 6961a7: cmp cx, 1
        if (!R.cL) { pc = 0x6961b2; continue; } // 6961ab: jge 0x6961b2
        pc = 0x6961ad; continue;
      case 0x6961ad:
        R.m.w16(((R.eax) | 0) >>> 0, 0x1); // 6961ad: mov word ptr [eax], 1
        pc = 0x6961b2; continue;
      case 0x6961b2:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 6961b2: mov eax, dword ptr [edi]
        R.ecx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 6961b4: mov ecx, dword ptr [ebp]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 6961b7: lea edx, [eax + eax*8]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 6961ba: lea eax, [eax + edx*8]
        R.eax = (((R.eax + R.ecx + 0x8) | 0)) | 0; // 6961bd: lea eax, [eax + ecx + 8]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6961c1: mov cx, word ptr [eax]
        R.sub(((R.ecx >>> 0) & 0xffff), 0x2710, 16); // 6961c4: cmp cx, 0x2710
        if (R.cLE) { pc = 0x6961d2; continue; } // 6961c9: jle 0x6961d2
        pc = 0x6961cb; continue;
      case 0x6961cb:
        R.m.w16(((R.eax) | 0) >>> 0, 0x2710); // 6961cb: mov word ptr [eax], 0x2710
        pc = 0x6961dd; continue; // 6961d0: jmp 0x6961dd
      case 0x6961d2:
        R.sub(((R.ecx >>> 0) & 0xffff), 0x1, 16); // 6961d2: cmp cx, 1
        if (!R.cL) { pc = 0x6961dd; continue; } // 6961d6: jge 0x6961dd
        pc = 0x6961d8; continue;
      case 0x6961d8:
        R.m.w16(((R.eax) | 0) >>> 0, 0x1); // 6961d8: mov word ptr [eax], 1
        pc = 0x6961dd; continue;
      case 0x6961dd:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 6961dd: mov eax, dword ptr [edi]
        R.ecx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 6961df: mov ecx, dword ptr [ebp]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 6961e2: lea edx, [eax + eax*8]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 6961e5: lea eax, [eax + edx*8]
        R.eax = (((R.eax + R.ecx + 0xc) | 0)) | 0; // 6961e8: lea eax, [eax + ecx + 0xc]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6961ec: mov cx, word ptr [eax]
        R.sub(((R.ecx >>> 0) & 0xffff), 0x2710, 16); // 6961ef: cmp cx, 0x2710
        if (R.cLE) { pc = 0x6961fd; continue; } // 6961f4: jle 0x6961fd
        pc = 0x6961f6; continue;
      case 0x6961f6:
        R.m.w16(((R.eax) | 0) >>> 0, 0x2710); // 6961f6: mov word ptr [eax], 0x2710
        pc = 0x696208; continue; // 6961fb: jmp 0x696208
      case 0x6961fd:
        R.sub(((R.ecx >>> 0) & 0xffff), 0x1, 16); // 6961fd: cmp cx, 1
        if (!R.cL) { pc = 0x696208; continue; } // 696201: jge 0x696208
        pc = 0x696203; continue;
      case 0x696203:
        R.m.w16(((R.eax) | 0) >>> 0, 0x1); // 696203: mov word ptr [eax], 1
        pc = 0x696208; continue;
      case 0x696208:
        R.logic(((R.ebx >>> 0) & 0xffff) & ((R.ebx >>> 0) & 0xffff), 16); // 696208: test bx, bx
        if (R.cLE) { pc = 0x696402; continue; } // 69620b: jle 0x696402
        pc = 0x696211; continue;
      case 0x696211:
        R.eax = (R.m.u32(((R.edi + 0xcf) | 0) >>> 0)) | 0; // 696211: mov eax, dword ptr [edi + 0xcf]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 696217: test eax, eax
        if (R.zf) { pc = 0x696402; continue; } // 696219: je 0x696402
        pc = 0x69621f; continue;
      case 0x69621f:
        R.ebx = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 69621f: mov ebx, dword ptr [esp + 0x44]
        R.edx = (R.m.u32(((R.ebx + 0x14) | 0) >>> 0)) | 0; // 696223: mov edx, dword ptr [ebx + 0x14]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 696226: test edx, edx
        if (R.zf) { pc = 0x696406; continue; } // 696228: je 0x696406
        pc = 0x69622e; continue;
      case 0x69622e:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edx + 0x69) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 69622e: mov ax, word ptr [edx + 0x69]
        R.sub(((R.eax >>> 0) & 0xffff), 0x5, 16); // 696232: cmp ax, 5
        if (R.cLE) { pc = 0x69647a; continue; } // 696236: jle 0x69647a
        pc = 0x69623c; continue;
      case 0x69623c:
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 69623c: movsx eax, ax
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x80) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 69623f: mov cx, word ptr [edi + 0x80]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 696246: lea eax, [eax + eax*4]
        R.esi = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 696249: movsx esi, cx
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 69624c: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 69624f: lea eax, [eax + eax*4]
        R.eax = (R.shl((R.eax >>> 0), 0x2, 32)) | 0; // 696252: shl eax, 2
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 696255: cmp eax, esi
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ebx + 0x30) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 696257: mov ax, word ptr [ebx + 0x30]
        if (R.cLE) { pc = 0x69635e; continue; } // 69625b: jle 0x69635e
        pc = 0x696261; continue;
      case 0x696261:
        R.sub(((R.eax >>> 0) & 0xffff), 0x82, 16); // 696261: cmp ax, 0x82
        if (R.zf) { pc = 0x69631b; continue; } // 696265: je 0x69631b
        pc = 0x69626b; continue;
      case 0x69626b:
        R.sub(((R.eax >>> 0) & 0xffff), 0x78, 16); // 69626b: cmp ax, 0x78
        if (R.zf) { pc = 0x69631b; continue; } // 69626f: je 0x69631b
        pc = 0x696275; continue;
      case 0x696275:
        R.sub(((R.eax >>> 0) & 0xffff), 0x96, 16); // 696275: cmp ax, 0x96
        if (!R.zf) { pc = 0x6962be; continue; } // 696279: jne 0x6962be
        pc = 0x69627b; continue;
      case 0x69627b:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 69627b: mov eax, dword ptr [edi]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 69627d: lea ecx, [eax + eax*8]
        R.edx = (((R.eax + R.ecx * 8) | 0)) | 0; // 696280: lea edx, [eax + ecx*8]
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 696283: mov eax, dword ptr [ebp]
        R.sub(R.m.u16(((R.edx + R.eax + 0x6) | 0) >>> 0), 0x2134, 16); // 696286: cmp word ptr [edx + eax + 6], 0x2134
        R.eax = (((R.edx + R.eax + 0x6) | 0)) | 0; // 69628d: lea eax, [edx + eax + 6]
        if (!R.cL) { pc = 0x696298; continue; } // 696291: jge 0x696298
        pc = 0x696293; continue;
      case 0x696293:
        R.m.w16(((R.eax) | 0) >>> 0, 0x2134); // 696293: mov word ptr [eax], 0x2134
        pc = 0x696298; continue;
      case 0x696298:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 696298: mov eax, dword ptr [edi]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 69629a: lea ecx, [eax + eax*8]
        R.edx = (((R.eax + R.ecx * 8) | 0)) | 0; // 69629d: lea edx, [eax + ecx*8]
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 6962a0: mov eax, dword ptr [ebp]
        R.sub(R.m.u16(((R.edx + R.eax + 0x8) | 0) >>> 0), 0x2134, 16); // 6962a3: cmp word ptr [edx + eax + 8], 0x2134
        R.eax = (((R.edx + R.eax + 0x8) | 0)) | 0; // 6962aa: lea eax, [edx + eax + 8]
        if (!R.cL) { pc = 0x69647a; continue; } // 6962ae: jge 0x69647a
        pc = 0x6962b4; continue;
      case 0x6962b4:
        R.m.w16(((R.eax) | 0) >>> 0, 0x2134); // 6962b4: mov word ptr [eax], 0x2134
        pc = 0x69647a; continue; // 6962b9: jmp 0x69647a
      case 0x6962be:
        R.sub((R.edx >>> 0), R.m.u32(((R.edi + 0x57) | 0) >>> 0), 32); // 6962be: cmp edx, dword ptr [edi + 0x57]
        if (R.zf) { pc = 0x69647a; continue; } // 6962c1: je 0x69647a
        pc = 0x6962c7; continue;
      case 0x6962c7:
        R.sub(((R.ecx >>> 0) & 0xffff), 0xea6, 16); // 6962c7: cmp cx, 0xea6
        if (R.cL) { pc = 0x6962d8; continue; } // 6962cc: jl 0x6962d8
        pc = 0x6962ce; continue;
      case 0x6962ce:
        R.sub(R.m.u8(((R.ebx + 0x3a) | 0) >>> 0), 0x8, 8); // 6962ce: cmp byte ptr [ebx + 0x3a], 8
        if (!R.zf) { pc = 0x69647a; continue; } // 6962d2: jne 0x69647a
        pc = 0x6962d8; continue;
      case 0x6962d8:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 6962d8: mov eax, dword ptr [edi]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 6962da: lea ecx, [eax + eax*8]
        R.edx = (((R.eax + R.ecx * 8) | 0)) | 0; // 6962dd: lea edx, [eax + ecx*8]
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 6962e0: mov eax, dword ptr [ebp]
        R.sub(R.m.u16(((R.edx + R.eax + 0x6) | 0) >>> 0), 0x10b3, 16); // 6962e3: cmp word ptr [edx + eax + 6], 0x10b3
        R.eax = (((R.edx + R.eax + 0x6) | 0)) | 0; // 6962ea: lea eax, [edx + eax + 6]
        if (!R.cL) { pc = 0x6962f5; continue; } // 6962ee: jge 0x6962f5
        pc = 0x6962f0; continue;
      case 0x6962f0:
        R.m.w16(((R.eax) | 0) >>> 0, 0x10b3); // 6962f0: mov word ptr [eax], 0x10b3
        pc = 0x6962f5; continue;
      case 0x6962f5:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 6962f5: mov eax, dword ptr [edi]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 6962f7: lea ecx, [eax + eax*8]
        R.edx = (((R.eax + R.ecx * 8) | 0)) | 0; // 6962fa: lea edx, [eax + ecx*8]
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 6962fd: mov eax, dword ptr [ebp]
        R.sub(R.m.u16(((R.edx + R.eax + 0x8) | 0) >>> 0), 0x1964, 16); // 696300: cmp word ptr [edx + eax + 8], 0x1964
        R.eax = (((R.edx + R.eax + 0x8) | 0)) | 0; // 696307: lea eax, [edx + eax + 8]
        if (!R.cL) { pc = 0x69647a; continue; } // 69630b: jge 0x69647a
        pc = 0x696311; continue;
      case 0x696311:
        R.m.w16(((R.eax) | 0) >>> 0, 0x1964); // 696311: mov word ptr [eax], 0x1964
        pc = 0x69647a; continue; // 696316: jmp 0x69647a
      case 0x69631b:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 69631b: mov eax, dword ptr [edi]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 69631d: lea ecx, [eax + eax*8]
        R.edx = (((R.eax + R.ecx * 8) | 0)) | 0; // 696320: lea edx, [eax + ecx*8]
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 696323: mov eax, dword ptr [ebp]
        R.sub(R.m.u16(((R.edx + R.eax + 0x6) | 0) >>> 0), 0x1964, 16); // 696326: cmp word ptr [edx + eax + 6], 0x1964
        R.eax = (((R.edx + R.eax + 0x6) | 0)) | 0; // 69632d: lea eax, [edx + eax + 6]
        if (!R.cL) { pc = 0x696338; continue; } // 696331: jge 0x696338
        pc = 0x696333; continue;
      case 0x696333:
        R.m.w16(((R.eax) | 0) >>> 0, 0x1964); // 696333: mov word ptr [eax], 0x1964
        pc = 0x696338; continue;
      case 0x696338:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 696338: mov eax, dword ptr [edi]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 69633a: lea ecx, [eax + eax*8]
        R.edx = (((R.eax + R.ecx * 8) | 0)) | 0; // 69633d: lea edx, [eax + ecx*8]
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 696340: mov eax, dword ptr [ebp]
        R.sub(R.m.u16(((R.edx + R.eax + 0x8) | 0) >>> 0), 0x1964, 16); // 696343: cmp word ptr [edx + eax + 8], 0x1964
        R.eax = (((R.edx + R.eax + 0x8) | 0)) | 0; // 69634a: lea eax, [edx + eax + 8]
        if (!R.cL) { pc = 0x69647a; continue; } // 69634e: jge 0x69647a
        pc = 0x696354; continue;
      case 0x696354:
        R.m.w16(((R.eax) | 0) >>> 0, 0x1964); // 696354: mov word ptr [eax], 0x1964
        pc = 0x69647a; continue; // 696359: jmp 0x69647a
      case 0x69635e:
        R.sub(((R.eax >>> 0) & 0xffff), 0x82, 16); // 69635e: cmp ax, 0x82
        if (R.zf) { pc = 0x6963c6; continue; } // 696362: je 0x6963c6
        pc = 0x696364; continue;
      case 0x696364:
        R.sub(((R.eax >>> 0) & 0xffff), 0x96, 16); // 696364: cmp ax, 0x96
        if (R.zf) { pc = 0x6963c6; continue; } // 696368: je 0x6963c6
        pc = 0x69636a; continue;
      case 0x69636a:
        R.sub((R.edx >>> 0), R.m.u32(((R.edi + 0x57) | 0) >>> 0), 32); // 69636a: cmp edx, dword ptr [edi + 0x57]
        if (R.zf) { pc = 0x69647a; continue; } // 69636d: je 0x69647a
        pc = 0x696373; continue;
      case 0x696373:
        R.sub(((R.eax >>> 0) & 0xffff), 0x78, 16); // 696373: cmp ax, 0x78
        if (R.zf) { pc = 0x696383; continue; } // 696377: je 0x696383
        pc = 0x696379; continue;
      case 0x696379:
        R.sub(R.m.u8(((R.ebx + 0x3a) | 0) >>> 0), 0x8, 8); // 696379: cmp byte ptr [ebx + 0x3a], 8
        if (!R.zf) { pc = 0x69647a; continue; } // 69637d: jne 0x69647a
        pc = 0x696383; continue;
      case 0x696383:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 696383: mov eax, dword ptr [edi]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 696385: lea ecx, [eax + eax*8]
        R.edx = (((R.eax + R.ecx * 8) | 0)) | 0; // 696388: lea edx, [eax + ecx*8]
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 69638b: mov eax, dword ptr [ebp]
        R.sub(R.m.u16(((R.edx + R.eax + 0x6) | 0) >>> 0), 0x10b3, 16); // 69638e: cmp word ptr [edx + eax + 6], 0x10b3
        R.eax = (((R.edx + R.eax + 0x6) | 0)) | 0; // 696395: lea eax, [edx + eax + 6]
        if (!R.cL) { pc = 0x6963a0; continue; } // 696399: jge 0x6963a0
        pc = 0x69639b; continue;
      case 0x69639b:
        R.m.w16(((R.eax) | 0) >>> 0, 0x10b3); // 69639b: mov word ptr [eax], 0x10b3
        pc = 0x6963a0; continue;
      case 0x6963a0:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 6963a0: mov eax, dword ptr [edi]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 6963a2: lea ecx, [eax + eax*8]
        R.edx = (((R.eax + R.ecx * 8) | 0)) | 0; // 6963a5: lea edx, [eax + ecx*8]
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 6963a8: mov eax, dword ptr [ebp]
        R.sub(R.m.u16(((R.edx + R.eax + 0x8) | 0) >>> 0), 0x10b3, 16); // 6963ab: cmp word ptr [edx + eax + 8], 0x10b3
        R.eax = (((R.edx + R.eax + 0x8) | 0)) | 0; // 6963b2: lea eax, [edx + eax + 8]
        if (!R.cL) { pc = 0x69647a; continue; } // 6963b6: jge 0x69647a
        pc = 0x6963bc; continue;
      case 0x6963bc:
        R.m.w16(((R.eax) | 0) >>> 0, 0x10b3); // 6963bc: mov word ptr [eax], 0x10b3
        pc = 0x69647a; continue; // 6963c1: jmp 0x69647a
      case 0x6963c6:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 6963c6: mov eax, dword ptr [edi]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 6963c8: lea ecx, [eax + eax*8]
        R.edx = (((R.eax + R.ecx * 8) | 0)) | 0; // 6963cb: lea edx, [eax + ecx*8]
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 6963ce: mov eax, dword ptr [ebp]
        R.sub(R.m.u16(((R.edx + R.eax + 0x6) | 0) >>> 0), 0x1964, 16); // 6963d1: cmp word ptr [edx + eax + 6], 0x1964
        R.eax = (((R.edx + R.eax + 0x6) | 0)) | 0; // 6963d8: lea eax, [edx + eax + 6]
        if (!R.cL) { pc = 0x6963e3; continue; } // 6963dc: jge 0x6963e3
        pc = 0x6963de; continue;
      case 0x6963de:
        R.m.w16(((R.eax) | 0) >>> 0, 0x1964); // 6963de: mov word ptr [eax], 0x1964
        pc = 0x6963e3; continue;
      case 0x6963e3:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 6963e3: mov eax, dword ptr [edi]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 6963e5: lea ecx, [eax + eax*8]
        R.edx = (((R.eax + R.ecx * 8) | 0)) | 0; // 6963e8: lea edx, [eax + ecx*8]
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 6963eb: mov eax, dword ptr [ebp]
        R.sub(R.m.u16(((R.edx + R.eax + 0x8) | 0) >>> 0), 0x1964, 16); // 6963ee: cmp word ptr [edx + eax + 8], 0x1964
        R.eax = (((R.edx + R.eax + 0x8) | 0)) | 0; // 6963f5: lea eax, [edx + eax + 8]
        if (!R.cL) { pc = 0x69647a; continue; } // 6963f9: jge 0x69647a
        pc = 0x6963fb; continue;
      case 0x6963fb:
        R.m.w16(((R.eax) | 0) >>> 0, 0x1964); // 6963fb: mov word ptr [eax], 0x1964
        pc = 0x69647a; continue; // 696400: jmp 0x69647a
      case 0x696402:
        R.ebx = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 696402: mov ebx, dword ptr [esp + 0x44]
        pc = 0x696406; continue;
      case 0x696406:
        R.sub(R.m.u16(((R.esp + 0x14) | 0) >>> 0), 0x0, 16); // 696406: cmp word ptr [esp + 0x14], 0
        if (!R.cL) { pc = 0x69647a; continue; } // 69640c: jge 0x69647a
        pc = 0x69640e; continue;
      case 0x69640e:
        R.eax = (R.m.u32(((R.ebx + 0x14) | 0) >>> 0)) | 0; // 69640e: mov eax, dword ptr [ebx + 0x14]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 696411: test eax, eax
        if (R.zf) { pc = 0x69647a; continue; } // 696413: je 0x69647a
        pc = 0x696415; continue;
      case 0x696415:
        R.sub(R.m.u16(((R.ebx + 0x30) | 0) >>> 0), 0x96, 16); // 696415: cmp word ptr [ebx + 0x30], 0x96
        if (!R.zf) { pc = 0x69647a; continue; } // 69641b: jne 0x69647a
        pc = 0x69641d; continue;
      case 0x69641d:
        R.sub(R.m.u8(((R.ebx + 0x3a) | 0) >>> 0), 0x5, 8); // 69641d: cmp byte ptr [ebx + 0x3a], 5
        if (!R.zf) { pc = 0x69647a; continue; } // 696421: jne 0x69647a
        pc = 0x696423; continue;
      case 0x696423:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 696423: mov eax, dword ptr [edi]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 696425: lea ecx, [eax + eax*8]
        R.edx = (((R.eax + R.ecx * 8) | 0)) | 0; // 696428: lea edx, [eax + ecx*8]
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 69642b: mov eax, dword ptr [ebp]
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 69642e: add eax, edx
        R.logic(R.m.u8(((R.eax + 0xe) | 0) >>> 0) & 0x4, 8); // 696430: test byte ptr [eax + 0xe], 4
        if (R.zf) { pc = 0x69647a; continue; } // 696434: je 0x69647a
        pc = 0x696436; continue;
      case 0x696436:
        R.esi = (0x10b3) | 0; // 696436: mov esi, 0x10b3
        R.edx = (0xdac) | 0; // 69643b: mov edx, 0xdac
        R.sub(R.m.u16(((R.eax + 0x6) | 0) >>> 0), ((R.esi >>> 0) & 0xffff), 16); // 696440: cmp word ptr [eax + 6], si
        if (R.cLE) { pc = 0x69644c; continue; } // 696444: jle 0x69644c
        pc = 0x696446; continue;
      case 0x696446:
        R.m.w16(((R.eax + 0x6) | 0) >>> 0, ((R.esi >>> 0) & 0xffff)); // 696446: mov word ptr [eax + 6], si
        pc = 0x696456; continue; // 69644a: jmp 0x696456
      case 0x69644c:
        R.sub(R.m.u16(((R.eax + 0x8) | 0) >>> 0), ((R.edx >>> 0) & 0xffff), 16); // 69644c: cmp word ptr [eax + 8], dx
        if (R.cLE) { pc = 0x696456; continue; } // 696450: jle 0x696456
        pc = 0x696452; continue;
      case 0x696452:
        R.m.w16(((R.eax + 0x6) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 696452: mov word ptr [eax + 6], dx
        pc = 0x696456; continue;
      case 0x696456:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 696456: mov eax, dword ptr [edi]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 696458: lea ecx, [eax + eax*8]
        R.eax = (((R.eax + R.ecx * 8) | 0)) | 0; // 69645b: lea eax, [eax + ecx*8]
        R.ecx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 69645e: mov ecx, dword ptr [ebp]
        R.eax = (((R.eax + R.ecx + 0x8) | 0)) | 0; // 696461: lea eax, [eax + ecx + 8]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 696465: mov cx, word ptr [eax]
        R.sub(((R.ecx >>> 0) & 0xffff), ((R.esi >>> 0) & 0xffff), 16); // 696468: cmp cx, si
        if (R.cLE) { pc = 0x696472; continue; } // 69646b: jle 0x696472
        pc = 0x69646d; continue;
      case 0x69646d:
        R.m.w16(((R.eax) | 0) >>> 0, ((R.esi >>> 0) & 0xffff)); // 69646d: mov word ptr [eax], si
        pc = 0x69647a; continue; // 696470: jmp 0x69647a
      case 0x696472:
        R.sub(((R.ecx >>> 0) & 0xffff), ((R.edx >>> 0) & 0xffff), 16); // 696472: cmp cx, dx
        if (R.cLE) { pc = 0x69647a; continue; } // 696475: jle 0x69647a
        pc = 0x696477; continue;
      case 0x696477:
        R.m.w16(((R.eax) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 696477: mov word ptr [eax], dx
        pc = 0x69647a; continue;
      case 0x69647a:
        R.eax = (R.m.u32(((R.edi + 0xcf) | 0) >>> 0)) | 0; // 69647a: mov eax, dword ptr [edi + 0xcf]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 696480: test eax, eax
        if (R.zf) { pc = 0x6964a8; continue; } // 696482: je 0x6964a8
        pc = 0x696484; continue;
      case 0x696484:
        R.sub(R.m.u16(((R.esp + 0x14) | 0) >>> 0), 0xffb5, 16); // 696484: cmp word ptr [esp + 0x14], -0x4b
        if (!R.cL) { pc = 0x6964a8; continue; } // 69648a: jge 0x6964a8
        pc = 0x69648c; continue;
      case 0x69648c:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 69648c: mov eax, dword ptr [edi]
        R.ecx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 69648e: mov ecx, dword ptr [ebp]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 696491: lea edx, [eax + eax*8]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 696494: lea eax, [eax + edx*8]
        R.sub(R.m.u16(((R.eax + R.ecx + 0x8) | 0) >>> 0), 0xbb8, 16); // 696497: cmp word ptr [eax + ecx + 8], 0xbb8
        if (!R.cL) { pc = 0x6964a8; continue; } // 69649e: jge 0x6964a8
        pc = 0x6964a0; continue;
      case 0x6964a0:
        R.push((R.edi >>> 0)); // 6964a0: push edi
        R.ecx = ((R.ebp >>> 0)) | 0; // 6964a1: mov ecx, ebp
        R.call(0x6a5d10, { n: 1, thisEcx: false, calleeClean: true }); // 6964a3: call 0x6a5d10
        pc = 0x6964a8; continue;
      case 0x6964a8:
        R.edx = (R.m.u32(((R.ebx + 0x14) | 0) >>> 0)) | 0; // 6964a8: mov edx, dword ptr [ebx + 0x14]
        R.eax = (R.m.u32(((R.edi + 0x57) | 0) >>> 0)) | 0; // 6964ab: mov eax, dword ptr [edi + 0x57]
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 6964ae: cmp edx, eax
        if (R.zf) { pc = 0x69650c; continue; } // 6964b0: je 0x69650c
        pc = 0x6964b2; continue;
      case 0x6964b2:
        R.sub(R.m.u16(((R.esp + 0x14) | 0) >>> 0), 0x0, 16); // 6964b2: cmp word ptr [esp + 0x14], 0
        if (R.cL) { pc = 0x69650c; continue; } // 6964b8: jl 0x69650c
        pc = 0x6964ba; continue;
      case 0x6964ba:
        R.eax = (R.m.u32(((R.ebp + 0x10) | 0) >>> 0)) | 0; // 6964ba: mov eax, dword ptr [ebp + 0x10]
        R.sub(R.m.u16(((R.eax) | 0) >>> 0), 0x0, 16); // 6964bd: cmp word ptr [eax], 0
        if (R.zf) { pc = 0x69653e; continue; } // 6964c1: je 0x69653e
        pc = 0x6964c3; continue;
      case 0x6964c3:
        R.ecx = (R.m.u32(((R.eax + 0x2) | 0) >>> 0)) | 0; // 6964c3: mov ecx, dword ptr [eax + 2]
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 6964c6: xor esi, esi
        R.m.w32(((R.eax + 0xa) | 0) >>> 0, (R.ecx >>> 0)); // 6964c8: mov dword ptr [eax + 0xa], ecx
        R.ecx = (R.m.u32(((R.ebp + 0x10) | 0) >>> 0)) | 0; // 6964cb: mov ecx, dword ptr [ebp + 0x10]
        R.sub(R.m.u16(((R.ecx) | 0) >>> 0), ((R.esi >>> 0) & 0xffff), 16); // 6964ce: cmp word ptr [ecx], si
        if (R.cLE) { pc = 0x69653e; continue; } // 6964d1: jle 0x69653e
        pc = 0x6964d3; continue;
      case 0x6964d3:
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 6964d3: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6964d8: test eax, eax
        if (R.zf) { pc = 0x6964e4; continue; } // 6964da: je 0x6964e4
        pc = 0x6964dc; continue;
      case 0x6964dc:
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 6964dc: mov edx, dword ptr [edi]
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 6964de: mov ecx, dword ptr [eax]
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 6964e0: cmp edx, ecx
        if (R.zf) { pc = 0x6964f9; continue; } // 6964e2: je 0x6964f9
        pc = 0x6964e4; continue;
      case 0x6964e4:
        R.ecx = (R.m.u32(((R.ebp + 0x10) | 0) >>> 0)) | 0; // 6964e4: mov ecx, dword ptr [ebp + 0x10]
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 6964e7: inc esi
        R.eax = (((R.m.u16(((R.ecx) | 0) >>> 0)) << 16 >> 16)) | 0; // 6964e8: movsx eax, word ptr [ecx]
        R.sub((R.esi >>> 0), (R.eax >>> 0), 32); // 6964eb: cmp esi, eax
        if (R.cL) { pc = 0x6964d3; continue; } // 6964ed: jl 0x6964d3
        pc = 0x6964ef; continue;
      case 0x6964ef:
        R.edi = (R.pop()) | 0; // 6964ef: pop edi
        R.esi = (R.pop()) | 0; // 6964f0: pop esi
        R.ebp = (R.pop()) | 0; // 6964f1: pop ebp
        R.ebx = (R.pop()) | 0; // 6964f2: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x2c, 32)) | 0; // 6964f3: add esp, 0x2c
        return R.ret(4); // 6964f6: ret 0x10
      case 0x6964f9:
        R.ecx = (R.m.u32(((R.ebp + 0x10) | 0) >>> 0)) | 0; // 6964f9: mov ecx, dword ptr [ebp + 0x10]
        R.push((R.eax >>> 0)); // 6964fc: push eax
        R.call(0x68d1f0, { n: 1, thisEcx: true, calleeClean: true }); // 6964fd: call 0x68d1f0
        R.edi = (R.pop()) | 0; // 696502: pop edi
        R.esi = (R.pop()) | 0; // 696503: pop esi
        R.ebp = (R.pop()) | 0; // 696504: pop ebp
        R.ebx = (R.pop()) | 0; // 696505: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x2c, 32)) | 0; // 696506: add esp, 0x2c
        return R.ret(4); // 696509: ret 0x10
      case 0x69650c:
        R.sub(R.m.u16(((R.ebx + 0x30) | 0) >>> 0), 0xa0, 16); // 69650c: cmp word ptr [ebx + 0x30], 0xa0
        if (R.zf) { pc = 0x69653e; continue; } // 696512: je 0x69653e
        pc = 0x696514; continue;
      case 0x696514:
        R.ecx = (R.m.u32(((R.esp + 0x48) | 0) >>> 0)) | 0; // 696514: mov ecx, dword ptr [esp + 0x48]
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 696518: mov eax, dword ptr [esp + 0x18]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 69651c: cmp eax, ecx
        if (!R.cL) { pc = 0x696534; continue; } // 69651e: jge 0x696534
        pc = 0x696520; continue;
      case 0x696520:
        R.push(0x1); // 696520: push 1
        R.push((R.edi >>> 0)); // 696522: push edi
        R.ecx = ((R.ebp >>> 0)) | 0; // 696523: mov ecx, ebp
        R.call(0x69aba0, { n: 2, thisEcx: true, calleeClean: true }); // 696525: call 0x69aba0
        R.edi = (R.pop()) | 0; // 69652a: pop edi
        R.esi = (R.pop()) | 0; // 69652b: pop esi
        R.ebp = (R.pop()) | 0; // 69652c: pop ebp
        R.ebx = (R.pop()) | 0; // 69652d: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x2c, 32)) | 0; // 69652e: add esp, 0x2c
        return R.ret(4); // 696531: ret 0x10
      case 0x696534:
        R.push(0x0); // 696534: push 0
        R.push((R.edi >>> 0)); // 696536: push edi
        R.ecx = ((R.ebp >>> 0)) | 0; // 696537: mov ecx, ebp
        R.call(0x69aba0, { n: 2, thisEcx: true, calleeClean: true }); // 696539: call 0x69aba0
        pc = 0x69653e; continue;
      case 0x69653e:
        R.edi = (R.pop()) | 0; // 69653e: pop edi
        R.esi = (R.pop()) | 0; // 69653f: pop esi
        R.ebp = (R.pop()) | 0; // 696540: pop ebp
        R.ebx = (R.pop()) | 0; // 696541: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x2c, 32)) | 0; // 696542: add esp, 0x2c
        return R.ret(4); // 696545: ret 0x10
      default: throw new Error(`f_695240: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
