// 0x8c0080 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4cf5a0=1tc, 4d0c60=5c, 5968d0=2tc, 5a0590=1tc, 600a50=5, 68d040=0t, 68d1b0=0t, 68d1f0=1tc, 7875e0=1c, 843e10=4tc, 846920=6tcf, 849ce0=4tc, 849f00=3tc, 84aeb0=2tc, 84b580=3tc, 85e410=0t, 85fc50=7tc, 8c6220=3tc, 8c8090=2tc, 8d0d90=1c, 8d76d0=1tc, 8d7cd0=1c, 8d8310=2tc, 8d8910=3tc, 944c94=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_8c0080(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x8c0080;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x8c0080:
        R.push(0xffffffff); // 8c0080: push -1
        R.push(0x963b48); // 8c0082: push 0x963b48
        R.eax = (0) | 0; // 8c0087: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 8c008d: push eax
        /* fs */ // 8c008e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x6c, 32)) | 0; // 8c0095: sub esp, 0x6c
        R.push((R.ebx >>> 0)); // 8c0098: push ebx
        R.push((R.ebp >>> 0)); // 8c0099: push ebp
        R.ebx = ((R.ecx >>> 0)) | 0; // 8c009a: mov ebx, ecx
        R.push((R.esi >>> 0)); // 8c009c: push esi
        R.push((R.edi >>> 0)); // 8c009d: push edi
        R.ecx = (((R.esp + 0x2c) | 0)) | 0; // 8c009e: lea ecx, [esp + 0x2c]
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, 0x0); // 8c00a2: mov byte ptr [esp + 0x13], 0
        R.call(0x85e410, { n: 0, thisEcx: true, calleeClean: false }); // 8c00a7: call 0x85e410
        R.esi = (R.m.u32(((R.esp + 0x8c) | 0) >>> 0)) | 0; // 8c00ac: mov esi, dword ptr [esp + 0x8c]
        R.m.w32(((R.esp + 0x84) | 0) >>> 0, 0x0); // 8c00b3: mov dword ptr [esp + 0x84], 0
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8c00be: mov ecx, dword ptr [esi]
        R.eax = (R.m.u32(((R.ecx + 0xc) | 0) >>> 0)) | 0; // 8c00c0: mov eax, dword ptr [ecx + 0xc]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8c00c3: lea edx, [eax + eax*4]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 8c00c6: lea eax, [eax + edx*2]
        R.edx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8c00c9: mov edx, dword ptr [0xae23bc]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 8c00cf: lea eax, [eax + eax*4]
        R.edi = (((R.edx + R.eax * 2) | 0)) | 0; // 8c00d2: lea edi, [edx + eax*2]
        R.eax = (R.m.u32(((R.ecx + 0x8) | 0) >>> 0)) | 0; // 8c00d5: mov eax, dword ptr [ecx + 8]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8c00d8: mov edx, dword ptr [0xae23b4]
        R.push((R.edi >>> 0)); // 8c00de: push edi
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 8c00df: lea ecx, [eax + eax*8]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c00e2: add edx, eax
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 8c00e4: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c00e7: add ecx, eax
        R.ebp = (((R.edx + R.ecx * 4) | 0)) | 0; // 8c00e9: lea ebp, [edx + ecx*4]
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8c00ec: mov ecx, dword ptr [0xae1050]
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.ebp >>> 0)); // 8c00f2: mov dword ptr [esp + 0x24], ebp
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 8c00f6: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c00fb: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 8c00fd: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x8c012b; continue; } // 8c0102: je 0x8c012b
        pc = 0x8c0104; continue;
      case 0x8c0104:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8c0104: mov cl, byte ptr [eax + 0x35]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) & 0x3f, 8)) & 0xff) << 0)) | 0; // 8c0107: and cl, 0x3f
        R.sub(((R.ecx >>> 0) & 0xff), 0x5, 8); // 8c010a: cmp cl, 5
        if (R.zf) { pc = 0x8c012b; continue; } // 8c010d: je 0x8c012b
        pc = 0x8c010f; continue;
      case 0x8c010f:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 8c010f: mov eax, dword ptr [eax + 4]
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8c0112: mov ecx, dword ptr [0xae23b4]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 8c0118: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 8c011b: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c011e: add edx, eax
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c0120: add ecx, eax
        R.edx = (((R.ecx + R.edx * 4) | 0)) | 0; // 8c0122: lea edx, [ecx + edx*4]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edx >>> 0)); // 8c0125: mov dword ptr [esp + 0x14], edx
        pc = 0x8c0133; continue; // 8c0129: jmp 0x8c0133
      case 0x8c012b:
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, 0x0); // 8c012b: mov dword ptr [esp + 0x14], 0
        pc = 0x8c0133; continue;
      case 0x8c0133:
        R.esi = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8c0133: mov esi, dword ptr [esi]
        R.eax = (R.m.u32(((R.esp + 0x90) | 0) >>> 0)) | 0; // 8c0135: mov eax, dword ptr [esp + 0x90]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c013c: test eax, eax
        R.m.w8(((R.esi + 0x2e) | 0) >>> 0, 0x0); // 8c013e: mov byte ptr [esi + 0x2e], 0
        if (R.zf) { pc = 0x8c0161; continue; } // 8c0142: je 0x8c0161
        pc = 0x8c0144; continue;
      case 0x8c0144:
        R.eax = (R.m.u32(((R.esp + 0x8c) | 0) >>> 0)) | 0; // 8c0144: mov eax, dword ptr [esp + 0x8c]
        R.m.w8(((R.esi + 0x2d) | 0) >>> 0, 0x1); // 8c014b: mov byte ptr [esi + 0x2d], 1
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 8c014f: mov ecx, dword ptr [eax]
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 8c0151: mov edx, dword ptr [ecx]
        R.ecx = (R.m.u32(((R.ebx + 0x856) | 0) >>> 0)) | 0; // 8c0153: mov ecx, dword ptr [ebx + 0x856]
        R.push((R.edx >>> 0)); // 8c0159: push edx
        R.push((R.ebp >>> 0)); // 8c015a: push ebp
        R.push((R.edi >>> 0)); // 8c015b: push edi
        R.call(0x84b580, { n: 3, thisEcx: true, calleeClean: true }); // 8c015c: call 0x84b580
        pc = 0x8c0161; continue;
      case 0x8c0161:
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 8c0161: mov eax, dword ptr [esi + 8]
        R.m.w8(((R.esi + 0x2e) | 0) >>> 0, 0x0); // 8c0164: mov byte ptr [esi + 0x2e], 0
        R.m.w8(((R.esi + 0x2c) | 0) >>> 0, 0x5); // 8c0168: mov byte ptr [esi + 0x2c], 5
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8c016c: mov edx, dword ptr [0xae23b4]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 8c0172: lea ecx, [eax + eax*8]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c0175: add edx, eax
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 8c0177: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c017a: add ecx, eax
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 8c017c: lea eax, [edx + ecx*4]
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 8c017f: mov ecx, dword ptr [0xb7431c]
        R.push((R.eax >>> 0)); // 8c0185: push eax
        R.call(0x7875e0, { n: 1, thisEcx: false, calleeClean: true }); // 8c0186: call 0x7875e0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c018b: test eax, eax
        if (R.zf) { pc = 0x8c0194; continue; } // 8c018d: je 0x8c0194
        pc = 0x8c018f; continue;
      case 0x8c018f:
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, 0x1); // 8c018f: mov byte ptr [esp + 0x13], 1
        pc = 0x8c0194; continue;
      case 0x8c0194:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 8c0194: mov eax, dword ptr [esp + 0x14]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c0198: test eax, eax
        if (R.zf) { pc = 0x8c01b0; continue; } // 8c019a: je 0x8c01b0
        pc = 0x8c019c; continue;
      case 0x8c019c:
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 8c019c: mov ecx, dword ptr [0xb7431c]
        R.push((R.eax >>> 0)); // 8c01a2: push eax
        R.call(0x7875e0, { n: 1, thisEcx: false, calleeClean: true }); // 8c01a3: call 0x7875e0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c01a8: test eax, eax
        if (R.zf) { pc = 0x8c01b0; continue; } // 8c01aa: je 0x8c01b0
        pc = 0x8c01ac; continue;
      case 0x8c01ac:
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, R.incdec(R.m.u8(((R.esp + 0x13) | 0) >>> 0), 1, 8)); // 8c01ac: inc byte ptr [esp + 0x13]
        pc = 0x8c01b0; continue;
      case 0x8c01b0:
        R.push((R.esi >>> 0)); // 8c01b0: push esi
        R.ecx = ((R.ebx >>> 0)) | 0; // 8c01b1: mov ecx, ebx
        R.call(0x8d76d0, { n: 1, thisEcx: true, calleeClean: true }); // 8c01b3: call 0x8d76d0
        R.sub(R.m.u8(((R.esi + 0x11) | 0) >>> 0), 0xb, 8); // 8c01b8: cmp byte ptr [esi + 0x11], 0xb
        if (!R.zf) { pc = 0x8c03f2; continue; } // 8c01bc: jne 0x8c03f2
        pc = 0x8c01c2; continue;
      case 0x8c01c2:
        R.push(0x0); // 8c01c2: push 0
        R.push(0x0); // 8c01c4: push 0
        R.push(0x1); // 8c01c6: push 1
        R.push(0x0); // 8c01c8: push 0
        R.push((R.ebp >>> 0)); // 8c01ca: push ebp
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 8c01cb: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 8c01d0: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c01d3: test eax, eax
        if (R.zf) { pc = 0x8c01e1; continue; } // 8c01d5: je 0x8c01e1
        pc = 0x8c01d7; continue;
      case 0x8c01d7:
        R.m.w8(((R.esp + 0x90) | 0) >>> 0, 0x1); // 8c01d7: mov byte ptr [esp + 0x90], 1
        pc = 0x8c01f7; continue; // 8c01df: jmp 0x8c01f7
      case 0x8c01e1:
        R.ecx = (R.m.u32(((R.ebx + 0x856) | 0) >>> 0)) | 0; // 8c01e1: mov ecx, dword ptr [ebx + 0x856]
        R.push(0x0); // 8c01e7: push 0
        R.push((R.ebp >>> 0)); // 8c01e9: push ebp
        R.push((R.edi >>> 0)); // 8c01ea: push edi
        R.call(0x849f00, { n: 3, thisEcx: true, calleeClean: true }); // 8c01eb: call 0x849f00
        R.m.w8(((R.esp + 0x90) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 8c01f0: mov byte ptr [esp + 0x90], al
        pc = 0x8c01f7; continue;
      case 0x8c01f7:
        R.edx = (R.m.u32(((R.esp + 0x90) | 0) >>> 0)) | 0; // 8c01f7: mov edx, dword ptr [esp + 0x90]
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 8c01fe: lea ecx, [esp + 0x18]
        R.push((R.ecx >>> 0)); // 8c0202: push ecx
        R.ecx = (R.m.u32(((R.ebx + 0x856) | 0) >>> 0)) | 0; // 8c0203: mov ecx, dword ptr [ebx + 0x856]
        R.push((R.edx >>> 0)); // 8c0209: push edx
        R.push(0x0); // 8c020a: push 0
        R.push(0x0); // 8c020c: push 0
        R.push((R.ebp >>> 0)); // 8c020e: push ebp
        R.push((R.edi >>> 0)); // 8c020f: push edi
        R.call(0x846920, { n: 6, thisEcx: true, calleeClean: true, float: true }); // 8c0210: call 0x846920
        R.fcom(R.st[0], 0.75); R.fpop(); // 8c0215: fcomp qword ptr [0x969040]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 8c021b: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 8c021d: test ah, 1
        if (R.zf) { pc = 0x8c03f2; continue; } // 8c0220: je 0x8c03f2
        pc = 0x8c0226; continue;
      case 0x8c0226:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 8c0226: mov eax, dword ptr [esp + 0x18]
        R.ecx = ((R.ebx >>> 0)) | 0; // 8c022a: mov ecx, ebx
        R.push((R.eax >>> 0)); // 8c022c: push eax
        R.push((R.esi >>> 0)); // 8c022d: push esi
        R.call(0x8d8310, { n: 2, thisEcx: true, calleeClean: true }); // 8c022e: call 0x8d8310
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 8c0233: mov eax, dword ptr [esi + 0xc]
        R.m.w8(((R.esi + 0x2c) | 0) >>> 0, 0xf); // 8c0236: mov byte ptr [esi + 0x2c], 0xf
        R.m.w8(((R.esi + 0x2e) | 0) >>> 0, 0x3); // 8c023a: mov byte ptr [esi + 0x2e], 3
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 8c023e: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 8c0241: lea eax, [eax + ecx*2]
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8c0244: mov ecx, dword ptr [0xae1050]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8c024a: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8c024d: mov eax, dword ptr [0xae23bc]
        R.edi = (((R.eax + R.edx * 2) | 0)) | 0; // 8c0252: lea edi, [eax + edx*2]
        R.push((R.edi >>> 0)); // 8c0255: push edi
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 8c0256: call 0x4cf5a0
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8c025b: mov ecx, dword ptr [0xae23b4]
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 8c0261: mov dword ptr [0xae1080], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c0266: test eax, eax
        if (R.zf) { pc = 0x8c027c; continue; } // 8c0268: je 0x8c027c
        pc = 0x8c026a; continue;
      case 0x8c026a:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 8c026a: mov eax, dword ptr [eax + 4]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 8c026d: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 8c0270: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c0273: add edx, eax
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 8c0275: add eax, ecx
        R.ebp = (((R.eax + R.edx * 4) | 0)) | 0; // 8c0277: lea ebp, [eax + edx*4]
        pc = 0x8c027e; continue; // 8c027a: jmp 0x8c027e
      case 0x8c027c:
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 8c027c: xor ebp, ebp
        pc = 0x8c027e; continue;
      case 0x8c027e:
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 8c027e: mov eax, dword ptr [esi + 8]
        R.push((R.edi >>> 0)); // 8c0281: push edi
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c0282: add ecx, eax
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 8c0284: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 8c0287: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c028a: add edx, eax
        R.eax = (((R.ecx + R.edx * 4) | 0)) | 0; // 8c028c: lea eax, [ecx + edx*4]
        R.ecx = (R.m.u32(((R.ebx + 0x856) | 0) >>> 0)) | 0; // 8c028f: mov ecx, dword ptr [ebx + 0x856]
        R.push((R.eax >>> 0)); // 8c0295: push eax
        R.call(0x84aeb0, { n: 2, thisEcx: true, calleeClean: true }); // 8c0296: call 0x84aeb0
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8c029b: mov eax, dword ptr [esi + 4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c029e: test eax, eax
        if (R.zf) { pc = 0x8c02e1; continue; } // 8c02a0: je 0x8c02e1
        pc = 0x8c02a2; continue;
      case 0x8c02a2:
        R.ecx = (R.m.u32(((R.eax + 0x2) | 0) >>> 0)) | 0; // 8c02a2: mov ecx, dword ptr [eax + 2]
        R.m.w32(((R.eax + 0xa) | 0) >>> 0, (R.ecx >>> 0)); // 8c02a5: mov dword ptr [eax + 0xa], ecx
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8c02a8: mov ecx, dword ptr [esi + 4]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 8c02ab: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c02b0: test eax, eax
        if (R.zf) { pc = 0x8c02e1; continue; } // 8c02b2: je 0x8c02e1
        pc = 0x8c02b4; continue;
      case 0x8c02b4:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 8c02b4: mov eax, dword ptr [eax]
        R.ecx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8c02b6: mov ecx, dword ptr [0xae23bc]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8c02bc: lea edx, [eax + eax*4]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 8c02bf: lea eax, [eax + edx*2]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 8c02c2: lea eax, [eax + eax*4]
        R.edx = (((R.ecx + R.eax * 2) | 0)) | 0; // 8c02c5: lea edx, [ecx + eax*2]
        R.ecx = (R.m.u32(((R.ebx + 0x856) | 0) >>> 0)) | 0; // 8c02c8: mov ecx, dword ptr [ebx + 0x856]
        R.push((R.edx >>> 0)); // 8c02ce: push edx
        R.push((R.ebp >>> 0)); // 8c02cf: push ebp
        R.call(0x84aeb0, { n: 2, thisEcx: true, calleeClean: true }); // 8c02d0: call 0x84aeb0
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8c02d5: mov ecx, dword ptr [esi + 4]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 8c02d8: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c02dd: test eax, eax
        if (!R.zf) { pc = 0x8c02b4; continue; } // 8c02df: jne 0x8c02b4
        pc = 0x8c02e1; continue;
      case 0x8c02e1:
        R.push(0x0); // 8c02e1: push 0
        R.push(0xa); // 8c02e3: push 0xa
        R.push((R.esi >>> 0)); // 8c02e5: push esi
        R.ecx = ((R.ebx >>> 0)) | 0; // 8c02e6: mov ecx, ebx
        R.call(0x8c6220, { n: 3, thisEcx: true, calleeClean: true }); // 8c02e8: call 0x8c6220
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x2c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8c02ed: mov al, byte ptr [esi + 0x2c]
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 8c02f0: cmp al, 2
        if (R.zf) { pc = 0x8c0308; continue; } // 8c02f2: je 0x8c0308
        pc = 0x8c02f4; continue;
      case 0x8c02f4:
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 8c02f4: cmp al, 3
        if (R.zf) { pc = 0x8c0308; continue; } // 8c02f6: je 0x8c0308
        pc = 0x8c02f8; continue;
      case 0x8c02f8:
        R.sub(((R.eax >>> 0) & 0xff), 0x14, 8); // 8c02f8: cmp al, 0x14
        if (R.zf) { pc = 0x8c0308; continue; } // 8c02fa: je 0x8c0308
        pc = 0x8c02fc; continue;
      case 0x8c02fc:
        R.sub(((R.eax >>> 0) & 0xff), 0xf, 8); // 8c02fc: cmp al, 0xf
        if (R.zf) { pc = 0x8c030c; continue; } // 8c02fe: je 0x8c030c
        pc = 0x8c0300; continue;
      case 0x8c0300:
        R.sub(((R.eax >>> 0) & 0xff), 0x10, 8); // 8c0300: cmp al, 0x10
        if (R.zf) { pc = 0x8c0308; continue; } // 8c0302: je 0x8c0308
        pc = 0x8c0304; continue;
      case 0x8c0304:
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 8c0304: cmp al, 4
        if (!R.zf) { pc = 0x8c035e; continue; } // 8c0306: jne 0x8c035e
        pc = 0x8c0308; continue;
      case 0x8c0308:
        R.sub(((R.eax >>> 0) & 0xff), 0xf, 8); // 8c0308: cmp al, 0xf
        if (!R.zf) { pc = 0x8c0312; continue; } // 8c030a: jne 0x8c0312
        pc = 0x8c030c; continue;
      case 0x8c030c:
        R.sub(R.m.u8(((R.esi + 0x2e) | 0) >>> 0), 0x3, 8); // 8c030c: cmp byte ptr [esi + 0x2e], 3
        if (R.cf) { pc = 0x8c035e; continue; } // 8c0310: jb 0x8c035e
        pc = 0x8c0312; continue;
      case 0x8c0312:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8c0312: mov eax, dword ptr [esi]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c0314: test eax, eax
        if (R.zf) { pc = 0x8c0347; continue; } // 8c0316: je 0x8c0347
        pc = 0x8c0318; continue;
      case 0x8c0318:
        R.ecx = (R.m.u32(((R.eax + 0x2) | 0) >>> 0)) | 0; // 8c0318: mov ecx, dword ptr [eax + 2]
        R.m.w32(((R.eax + 0xa) | 0) >>> 0, (R.ecx >>> 0)); // 8c031b: mov dword ptr [eax + 0xa], ecx
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8c031e: mov ecx, dword ptr [esi]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 8c0320: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c0325: test eax, eax
        if (R.zf) { pc = 0x8c0347; continue; } // 8c0327: je 0x8c0347
        pc = 0x8c0329; continue;
      case 0x8c0329:
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 8c0329: mov edx, dword ptr [eax]
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 8c032b: mov eax, dword ptr [ebx]
        R.ecx = ((R.ebx >>> 0)) | 0; // 8c032d: mov ecx, ebx
        R.eax = (R.m.u32(((R.eax + R.edx * 4) | 0) >>> 0)) | 0; // 8c032f: mov eax, dword ptr [eax + edx*4]
        R.push((R.eax >>> 0)); // 8c0332: push eax
        R.call(0x8d0d90, { n: 1, thisEcx: false, calleeClean: true }); // 8c0333: call 0x8d0d90
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c0338: test eax, eax
        if (R.zf) { pc = 0x8c035e; continue; } // 8c033a: je 0x8c035e
        pc = 0x8c033c; continue;
      case 0x8c033c:
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8c033c: mov ecx, dword ptr [esi]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 8c033e: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c0343: test eax, eax
        if (!R.zf) { pc = 0x8c0329; continue; } // 8c0345: jne 0x8c0329
        pc = 0x8c0347; continue;
      case 0x8c0347:
        R.ecx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 8c0347: mov ecx, dword ptr [esi + 0xc]
        R.edx = (R.m.u32(((R.ebx + 0x86e) | 0) >>> 0)) | 0; // 8c034a: mov edx, dword ptr [ebx + 0x86e]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edx + R.ecx * 8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8c0350: mov al, byte ptr [edx + ecx*8]
        R.ecx = (((R.edx + R.ecx * 8) | 0)) | 0; // 8c0353: lea ecx, [edx + ecx*8]
        R.logic(((R.eax >>> 0) & 0xff) & 0x1, 8); // 8c0356: test al, 1
        if (R.zf) { pc = 0x8c035e; continue; } // 8c0358: je 0x8c035e
        pc = 0x8c035a; continue;
      case 0x8c035a:
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xfe, 8)) & 0xff) << 0)) | 0; // 8c035a: and al, 0xfe
        R.m.w8(((R.ecx) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 8c035c: mov byte ptr [ecx], al
        pc = 0x8c035e; continue;
      case 0x8c035e:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8c035e: mov cl, byte ptr [esi + 0x11]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8c0361: xor eax, eax
        R.sub(((R.ecx >>> 0) & 0xff), 0xb, 8); // 8c0363: cmp cl, 0xb
        R.push(0x0); // 8c0366: push 0
        R.eax = ((R.eax & 0xffffff00) | (((!R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 8c0368: setne al
        R.push((R.eax >>> 0)); // 8c036b: push eax
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 8c036c: mov eax, dword ptr [esi + 0xc]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 8c036f: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 8c0372: lea eax, [eax + ecx*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8c0375: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8c0378: mov eax, dword ptr [0xae23bc]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 8c037d: lea ecx, [eax + edx*2]
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 8c0380: mov eax, dword ptr [esi + 8]
        R.push((R.ecx >>> 0)); // 8c0383: push ecx
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8c0384: mov ecx, dword ptr [0xae23b4]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 8c038a: lea edx, [eax + eax*8]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c038d: add ecx, eax
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 8c038f: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c0392: add edx, eax
        R.edx = (((R.ecx + R.edx * 4) | 0)) | 0; // 8c0394: lea edx, [ecx + edx*4]
        R.ecx = (R.m.u32(((R.ebx + 0x856) | 0) >>> 0)) | 0; // 8c0397: mov ecx, dword ptr [ebx + 0x856]
        R.push((R.edx >>> 0)); // 8c039d: push edx
        R.call(0x849ce0, { n: 4, thisEcx: true, calleeClean: true }); // 8c039e: call 0x849ce0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c03a3: test eax, eax
        if (R.zf) { pc = 0x8c0648; continue; } // 8c03a5: je 0x8c0648
        pc = 0x8c03ab; continue;
      case 0x8c03ab:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8c03ab: mov dl, byte ptr [eax]
        R.sub(((R.edx >>> 0) & 0xff), 0xb, 8); // 8c03ad: cmp dl, 0xb
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8c03b0: mov edx, dword ptr [0xae23b4]
        R.eax = ((R.eax & 0xffffff00) | (((!R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 8c03b6: setne al
        R.push((R.eax >>> 0)); // 8c03b9: push eax
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 8c03ba: mov eax, dword ptr [esi + 8]
        R.esi = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 8c03bd: mov esi, dword ptr [esi + 0xc]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c03c0: add edx, eax
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 8c03c2: lea ecx, [eax + eax*8]
        R.push(0x1); // 8c03c5: push 1
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 8c03c7: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c03ca: add ecx, eax
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 8c03cc: lea eax, [edx + ecx*4]
        R.ecx = (((R.esi + R.esi * 4) | 0)) | 0; // 8c03cf: lea ecx, [esi + esi*4]
        R.push((R.eax >>> 0)); // 8c03d2: push eax
        R.eax = (((R.esi + R.ecx * 2) | 0)) | 0; // 8c03d3: lea eax, [esi + ecx*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8c03d6: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8c03d9: mov eax, dword ptr [0xae23bc]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 8c03de: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 8c03e1: push ecx
        R.ecx = (R.m.u32(((R.ebx + 0x856) | 0) >>> 0)) | 0; // 8c03e2: mov ecx, dword ptr [ebx + 0x856]
        R.call(0x843e10, { n: 4, thisEcx: true, calleeClean: true }); // 8c03e8: call 0x843e10
        pc = 0x8c0648; continue; // 8c03ed: jmp 0x8c0648
      case 0x8c03f2:
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8c03f2: mov eax, dword ptr [esi + 4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c03f5: test eax, eax
        if (R.zf) { pc = 0x8c05bc; continue; } // 8c03f7: je 0x8c05bc
        pc = 0x8c03fd; continue;
      case 0x8c03fd:
        R.edx = (R.m.u32(((R.eax + 0x2) | 0) >>> 0)) | 0; // 8c03fd: mov edx, dword ptr [eax + 2]
        R.m.w32(((R.eax + 0xa) | 0) >>> 0, (R.edx >>> 0)); // 8c0400: mov dword ptr [eax + 0xa], edx
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8c0403: mov ecx, dword ptr [esi + 4]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 8c0406: call 0x68d1b0
        R.edi = ((R.eax >>> 0)) | 0; // 8c040b: mov edi, eax
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 8c040d: test edi, edi
        R.m.w32(((R.esp + 0x90) | 0) >>> 0, (R.edi >>> 0)); // 8c040f: mov dword ptr [esp + 0x90], edi
        if (R.zf) { pc = 0x8c0598; continue; } // 8c0416: je 0x8c0598
        pc = 0x8c041c; continue;
      case 0x8c041c:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 8c041c: mov eax, dword ptr [edi]
        R.push(0x0); // 8c041e: push 0
        R.push(0x0); // 8c0420: push 0
        R.push(0x1); // 8c0422: push 1
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 8c0424: lea ecx, [eax + eax*4]
        R.push(0x0); // 8c0427: push 0
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 8c0429: lea eax, [eax + ecx*2]
        R.ecx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 8c042c: mov ecx, dword ptr [esp + 0x24]
        R.push((R.ecx >>> 0)); // 8c0430: push ecx
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8c0431: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8c0434: mov eax, dword ptr [0xae23bc]
        R.ebp = (((R.eax + R.edx * 2) | 0)) | 0; // 8c0439: lea ebp, [eax + edx*2]
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 8c043c: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 8c0441: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c0444: test eax, eax
        if (R.zf) { pc = 0x8c044c; continue; } // 8c0446: je 0x8c044c
        pc = 0x8c0448; continue;
      case 0x8c0448:
        R.m.w8(((R.edi + 0x5) | 0) >>> 0, 0x2); // 8c0448: mov byte ptr [edi + 5], 2
        pc = 0x8c044c; continue;
      case 0x8c044c:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8c044c: mov dl, byte ptr [edi + 5]
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 8c044f: mov eax, dword ptr [esp + 0x14]
        R.push(0x0); // 8c0453: push 0
        R.push(0x0); // 8c0455: push 0
        R.push(0xb); // 8c0457: push 0xb
        R.push((R.edx >>> 0)); // 8c0459: push edx
        R.push(0xffffffff); // 8c045a: push -1
        R.push((R.eax >>> 0)); // 8c045c: push eax
        R.push((R.ebp >>> 0)); // 8c045d: push ebp
        R.ecx = (((R.esp + 0x48) | 0)) | 0; // 8c045e: lea ecx, [esp + 0x48]
        R.call(0x85fc50, { n: 7, thisEcx: true, calleeClean: true }); // 8c0462: call 0x85fc50
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8c0467: mov cl, byte ptr [edi + 5]
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 8c046a: mov edx, dword ptr [esp + 0x14]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 8c046e: mov dword ptr [esp + 0x1c], eax
        R.push((R.ecx >>> 0)); // 8c0472: push ecx
        R.fpush(R.m.s32(((R.esp + 0x20) | 0) >>> 0)); // 8c0473: fild dword ptr [esp + 0x20]
        R.ecx = (R.m.u32(((0xae2a38) | 0) >>> 0)) | 0; // 8c0477: mov ecx, dword ptr [0xae2a38]
        R.push((R.ebp >>> 0)); // 8c047d: push ebp
        R.push((R.edx >>> 0)); // 8c047e: push edx
        R.m.wf64(((R.esp + 0x30) | 0) >>> 0, R.st[0]); R.fpop(); // 8c047f: fstp qword ptr [esp + 0x30]
        R.call(0x5a0590, { n: 1, thisEcx: true, calleeClean: true }); // 8c0483: call 0x5a0590
        R.ecx = ((R.eax >>> 0)) | 0; // 8c0488: mov ecx, eax
        R.call(0x5968d0, { n: 2, thisEcx: true, calleeClean: true }); // 8c048a: call 0x5968d0
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 8c048f: mov dword ptr [esp + 0x1c], eax
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 8c0493: fild dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] * 1.5; // 8c0497: fmul qword ptr [0x968940]
        R.fcom(R.st[0], R.f64(((R.esp + 0x24) | 0))); R.fpop(); // 8c049d: fcomp qword ptr [esp + 0x24]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 8c04a1: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 8c04a3: test ah, 1
        if (R.zf) { pc = 0x8c0551; continue; } // 8c04a6: je 0x8c0551
        pc = 0x8c04ac; continue;
      case 0x8c04ac:
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 8c04ac: mov eax, dword ptr [esp + 0x20]
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8c04b0: mov ecx, dword ptr [0xae1050]
        R.push(0x0); // 8c04b6: push 0
        R.push(0xffffffff); // 8c04b8: push -1
        R.push(0x0); // 8c04ba: push 0
        R.push((R.eax >>> 0)); // 8c04bc: push eax
        R.push((R.ebp >>> 0)); // 8c04bd: push ebp
        R.call(0x4d0c60, { n: 5, thisEcx: false, calleeClean: true }); // 8c04be: call 0x4d0c60
        R.edi = ((R.eax >>> 0)) | 0; // 8c04c3: mov edi, eax
        R.eax = (R.m.u32(((R.esi + 0x1b) | 0) >>> 0)) | 0; // 8c04c5: mov eax, dword ptr [esi + 0x1b]
        R.edi = (R.add((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 8c04c8: add edi, eax
        R.ecx = ((R.ebx >>> 0)) | 0; // 8c04ca: mov ecx, ebx
        R.push((R.edi >>> 0)); // 8c04cc: push edi
        R.push((R.ebp >>> 0)); // 8c04cd: push ebp
        R.push((R.esi >>> 0)); // 8c04ce: push esi
        R.call(0x8d8910, { n: 3, thisEcx: true, calleeClean: true }); // 8c04cf: call 0x8d8910
        R.ecx = (R.m.u32(((R.esp + 0x90) | 0) >>> 0)) | 0; // 8c04d4: mov ecx, dword ptr [esp + 0x90]
        R.push((R.ecx >>> 0)); // 8c04db: push ecx
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8c04dc: mov ecx, dword ptr [esi + 4]
        R.call(0x68d1f0, { n: 1, thisEcx: true, calleeClean: true }); // 8c04df: call 0x68d1f0
        R.edx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 8c04e4: mov edx, dword ptr [ebp]
        R.eax = (R.m.u32(((R.ebx + 0x86e) | 0) >>> 0)) | 0; // 8c04e7: mov eax, dword ptr [ebx + 0x86e]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + R.edx * 8 + 0x2) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8c04ed: mov cl, byte ptr [eax + edx*8 + 2]
        R.eax = (((R.eax + R.edx * 8 + 0x2) | 0)) | 0; // 8c04f1: lea eax, [eax + edx*8 + 2]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), -1, 8)) & 0xff) << 0)) | 0; // 8c04f5: dec cl
        R.m.w8(((R.eax) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 8c04f7: mov byte ptr [eax], cl
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 8c04f9: mov eax, dword ptr [esp + 0x14]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c04fd: test eax, eax
        R.m.w32(((R.esi + 0x1b) | 0) >>> 0, (R.edi >>> 0)); // 8c04ff: mov dword ptr [esi + 0x1b], edi
        if (R.zf) { pc = 0x8c0551; continue; } // 8c0502: je 0x8c0551
        pc = 0x8c0504; continue;
      case 0x8c0504:
        R.push(0x0); // 8c0504: push 0
        R.push(0x0); // 8c0506: push 0
        R.push(0x1); // 8c0508: push 1
        R.ecx = ((R.eax >>> 0)) | 0; // 8c050a: mov ecx, eax
        R.push(0x0); // 8c050c: push 0
        R.push((R.ecx >>> 0)); // 8c050e: push ecx
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 8c050f: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 8c0514: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c0517: test eax, eax
        if (!R.zf) { pc = 0x8c0551; continue; } // 8c0519: jne 0x8c0551
        pc = 0x8c051b; continue;
      case 0x8c051b:
        R.edx = (R.m.u32(((R.esp + 0x8c) | 0) >>> 0)) | 0; // 8c051b: mov edx, dword ptr [esp + 0x8c]
        R.push(0x1); // 8c0522: push 1
        R.push((R.edx >>> 0)); // 8c0524: push edx
        R.ecx = ((R.ebx >>> 0)) | 0; // 8c0525: mov ecx, ebx
        R.call(0x8c8090, { n: 2, thisEcx: true, calleeClean: true }); // 8c0527: call 0x8c8090
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x2c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8c052c: mov al, byte ptr [esi + 0x2c]
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 8c052f: cmp al, 2
        if (R.zf) { pc = 0x8c0547; continue; } // 8c0531: je 0x8c0547
        pc = 0x8c0533; continue;
      case 0x8c0533:
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 8c0533: cmp al, 3
        if (R.zf) { pc = 0x8c0547; continue; } // 8c0535: je 0x8c0547
        pc = 0x8c0537; continue;
      case 0x8c0537:
        R.sub(((R.eax >>> 0) & 0xff), 0x14, 8); // 8c0537: cmp al, 0x14
        if (R.zf) { pc = 0x8c0547; continue; } // 8c0539: je 0x8c0547
        pc = 0x8c053b; continue;
      case 0x8c053b:
        R.sub(((R.eax >>> 0) & 0xff), 0xf, 8); // 8c053b: cmp al, 0xf
        if (R.zf) { pc = 0x8c054b; continue; } // 8c053d: je 0x8c054b
        pc = 0x8c053f; continue;
      case 0x8c053f:
        R.sub(((R.eax >>> 0) & 0xff), 0x10, 8); // 8c053f: cmp al, 0x10
        if (R.zf) { pc = 0x8c0547; continue; } // 8c0541: je 0x8c0547
        pc = 0x8c0543; continue;
      case 0x8c0543:
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 8c0543: cmp al, 4
        if (!R.zf) { pc = 0x8c0551; continue; } // 8c0545: jne 0x8c0551
        pc = 0x8c0547; continue;
      case 0x8c0547:
        R.sub(((R.eax >>> 0) & 0xff), 0xf, 8); // 8c0547: cmp al, 0xf
        if (!R.zf) { pc = 0x8c056b; continue; } // 8c0549: jne 0x8c056b
        pc = 0x8c054b; continue;
      case 0x8c054b:
        R.sub(R.m.u8(((R.esi + 0x2e) | 0) >>> 0), 0x3, 8); // 8c054b: cmp byte ptr [esi + 0x2e], 3
        if (!R.cf) { pc = 0x8c056b; continue; } // 8c054f: jae 0x8c056b
        pc = 0x8c0551; continue;
      case 0x8c0551:
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8c0551: mov ecx, dword ptr [esi + 4]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 8c0554: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c0559: test eax, eax
        R.m.w32(((R.esp + 0x90) | 0) >>> 0, (R.eax >>> 0)); // 8c055b: mov dword ptr [esp + 0x90], eax
        if (R.zf) { pc = 0x8c0598; continue; } // 8c0562: je 0x8c0598
        pc = 0x8c0564; continue;
      case 0x8c0564:
        R.edi = ((R.eax >>> 0)) | 0; // 8c0564: mov edi, eax
        pc = 0x8c041c; continue; // 8c0566: jmp 0x8c041c
      case 0x8c056b:
        R.edi = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8c056b: mov edi, dword ptr [esi + 4]
        R.sub(R.m.u16(((R.edi) | 0) >>> 0), 0x0, 16); // 8c056e: cmp word ptr [edi], 0
        if (!R.zf) { pc = 0x8c0648; continue; } // 8c0572: jne 0x8c0648
        pc = 0x8c0578; continue;
      case 0x8c0578:
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 8c0578: test edi, edi
        if (R.zf) { pc = 0x8c058c; continue; } // 8c057a: je 0x8c058c
        pc = 0x8c057c; continue;
      case 0x8c057c:
        R.ecx = ((R.edi >>> 0)) | 0; // 8c057c: mov ecx, edi
        R.call(0x68d040, { n: 0, thisEcx: true, calleeClean: false }); // 8c057e: call 0x68d040
        R.push((R.edi >>> 0)); // 8c0583: push edi
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 8c0584: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8c0589: add esp, 4
        pc = 0x8c058c; continue;
      case 0x8c058c:
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, 0x0); // 8c058c: mov dword ptr [esi + 4], 0
        pc = 0x8c0648; continue; // 8c0593: jmp 0x8c0648
      case 0x8c0598:
        R.edi = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8c0598: mov edi, dword ptr [esi + 4]
        R.sub(R.m.u16(((R.edi) | 0) >>> 0), 0x0, 16); // 8c059b: cmp word ptr [edi], 0
        if (!R.zf) { pc = 0x8c05bc; continue; } // 8c059f: jne 0x8c05bc
        pc = 0x8c05a1; continue;
      case 0x8c05a1:
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 8c05a1: test edi, edi
        if (R.zf) { pc = 0x8c05b5; continue; } // 8c05a3: je 0x8c05b5
        pc = 0x8c05a5; continue;
      case 0x8c05a5:
        R.ecx = ((R.edi >>> 0)) | 0; // 8c05a5: mov ecx, edi
        R.call(0x68d040, { n: 0, thisEcx: true, calleeClean: false }); // 8c05a7: call 0x68d040
        R.push((R.edi >>> 0)); // 8c05ac: push edi
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 8c05ad: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8c05b2: add esp, 4
        pc = 0x8c05b5; continue;
      case 0x8c05b5:
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, 0x0); // 8c05b5: mov dword ptr [esi + 4], 0
        pc = 0x8c05bc; continue;
      case 0x8c05bc:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8c05bc: mov al, byte ptr [esp + 0x13]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 8c05c0: test al, al
        if (R.zf) { pc = 0x8c05cc; continue; } // 8c05c2: je 0x8c05cc
        pc = 0x8c05c4; continue;
      case 0x8c05c4:
        R.push((R.esi >>> 0)); // 8c05c4: push esi
        R.ecx = ((R.ebx >>> 0)) | 0; // 8c05c5: mov ecx, ebx
        R.call(0x8d7cd0, { n: 1, thisEcx: false, calleeClean: true }); // 8c05c7: call 0x8d7cd0
        pc = 0x8c05cc; continue;
      case 0x8c05cc:
        R.push(0x1); // 8c05cc: push 1
        R.push(0x0); // 8c05ce: push 0
        R.push((R.esi >>> 0)); // 8c05d0: push esi
        R.ecx = ((R.ebx >>> 0)) | 0; // 8c05d1: mov ecx, ebx
        R.call(0x8c6220, { n: 3, thisEcx: true, calleeClean: true }); // 8c05d3: call 0x8c6220
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8c05d8: mov eax, dword ptr [esi + 4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c05db: test eax, eax
        if (R.zf) { pc = 0x8c0648; continue; } // 8c05dd: je 0x8c0648
        pc = 0x8c05df; continue;
      case 0x8c05df:
        R.edi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 8c05df: mov edi, dword ptr [esp + 0x14]
        R.push(0x0); // 8c05e3: push 0
        R.push(0x0); // 8c05e5: push 0
        R.push(0x1); // 8c05e7: push 1
        R.push(0x0); // 8c05e9: push 0
        R.push((R.edi >>> 0)); // 8c05eb: push edi
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 8c05ec: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 8c05f1: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c05f4: test eax, eax
        if (!R.zf) { pc = 0x8c0648; continue; } // 8c05f6: jne 0x8c0648
        pc = 0x8c05f8; continue;
      case 0x8c05f8:
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8c05f8: mov eax, dword ptr [esi + 4]
        R.ecx = (R.m.u32(((R.eax + 0x2) | 0) >>> 0)) | 0; // 8c05fb: mov ecx, dword ptr [eax + 2]
        R.m.w32(((R.eax + 0xa) | 0) >>> 0, (R.ecx >>> 0)); // 8c05fe: mov dword ptr [eax + 0xa], ecx
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8c0601: mov ecx, dword ptr [esi + 4]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 8c0604: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c0609: test eax, eax
        if (R.zf) { pc = 0x8c0648; continue; } // 8c060b: je 0x8c0648
        pc = 0x8c060d; continue;
      case 0x8c060d:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 8c060d: mov eax, dword ptr [eax]
        R.ecx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8c060f: mov ecx, dword ptr [0xae23bc]
        R.push(0x0); // 8c0615: push 0
        R.push(0x0); // 8c0617: push 0
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8c0619: lea edx, [eax + eax*4]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 8c061c: lea eax, [eax + edx*2]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 8c061f: lea eax, [eax + eax*4]
        R.edx = (((R.ecx + R.eax * 2) | 0)) | 0; // 8c0622: lea edx, [ecx + eax*2]
        R.ecx = (R.m.u32(((R.ebx + 0x856) | 0) >>> 0)) | 0; // 8c0625: mov ecx, dword ptr [ebx + 0x856]
        R.push((R.edx >>> 0)); // 8c062b: push edx
        R.push((R.edi >>> 0)); // 8c062c: push edi
        R.call(0x849ce0, { n: 4, thisEcx: true, calleeClean: true }); // 8c062d: call 0x849ce0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c0632: test eax, eax
        if (R.zf) { pc = 0x8c063c; continue; } // 8c0634: je 0x8c063c
        pc = 0x8c0636; continue;
      case 0x8c0636:
        R.ecx = (R.m.u32(((R.esi + 0x20) | 0) >>> 0)) | 0; // 8c0636: mov ecx, dword ptr [esi + 0x20]
        R.m.w32(((R.eax + 0x17) | 0) >>> 0, (R.ecx >>> 0)); // 8c0639: mov dword ptr [eax + 0x17], ecx
        pc = 0x8c063c; continue;
      case 0x8c063c:
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8c063c: mov ecx, dword ptr [esi + 4]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 8c063f: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c0644: test eax, eax
        if (!R.zf) { pc = 0x8c060d; continue; } // 8c0646: jne 0x8c060d
        pc = 0x8c0648; continue;
      case 0x8c0648:
        R.ecx = (R.m.u32(((R.esp + 0x7c) | 0) >>> 0)) | 0; // 8c0648: mov ecx, dword ptr [esp + 0x7c]
        R.edi = (R.pop()) | 0; // 8c064c: pop edi
        R.esi = (R.pop()) | 0; // 8c064d: pop esi
        R.ebp = (R.pop()) | 0; // 8c064e: pop ebp
        R.ebx = (R.pop()) | 0; // 8c064f: pop ebx
        /* fs */ // 8c0650: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x78, 32)) | 0; // 8c0657: add esp, 0x78
        return R.ret(2); // 8c065a: ret 8
      default: throw new Error(`f_8c0080: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
