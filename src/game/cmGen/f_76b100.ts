// 0x76b100 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 417c10=2tc, 53b4f0=1, 5409b0=1, 549f70=4tc, 54c5b0=2tc, 54c770=2tc, 54c8e0=2tc, 58d460=1tc, 5abf10=4tc, 68d1b0=0t, 68d1f0=1tc, 76abf0=0t, 76bab0=1tc, 7771c0=3tc, 7774b0=0t, 7775c0=1tc, 7777e0=1tc, 7779e0=21t, 9452ca=1t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_76b100(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x76b100;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x76b100:
        R.push(0xffffffff); // 76b100: push -1
        R.push(0x95dd08); // 76b102: push 0x95dd08
        R.eax = (0) | 0; // 76b107: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 76b10d: push eax
        /* fs */ // 76b10e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x48, 32)) | 0; // 76b115: sub esp, 0x48
        R.push((R.ebx >>> 0)); // 76b118: push ebx
        R.push((R.ebp >>> 0)); // 76b119: push ebp
        R.push((R.esi >>> 0)); // 76b11a: push esi
        R.esi = (R.m.u32(((R.esp + 0x64) | 0) >>> 0)) | 0; // 76b11b: mov esi, dword ptr [esp + 0x64]
        R.push((R.edi >>> 0)); // 76b11f: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 76b120: mov edi, ecx
        R.eax = (((R.esp + 0x20) | 0)) | 0; // 76b122: lea eax, [esp + 0x20]
        R.push(0x2); // 76b126: push 2
        R.push((R.eax >>> 0)); // 76b128: push eax
        R.ecx = ((R.esi >>> 0)) | 0; // 76b129: mov ecx, esi
        R.call(0x54c770, { n: 2, thisEcx: true, calleeClean: true }); // 76b12b: call 0x54c770
        R.eax = (R.m.u32(((R.edi + 0x24) | 0) >>> 0)) | 0; // 76b130: mov eax, dword ptr [edi + 0x24]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 76b133: xor ebx, ebx
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 76b135: cmp eax, ebx
        R.m.w32(((R.esp + 0x60) | 0) >>> 0, (R.ebx >>> 0)); // 76b137: mov dword ptr [esp + 0x60], ebx
        if (R.zf) { pc = 0x76b149; continue; } // 76b13b: je 0x76b149
        pc = 0x76b13d; continue;
      case 0x76b13d:
        R.push((R.eax >>> 0)); // 76b13d: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 76b13e: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 76b143: add esp, 4
        R.m.w32(((R.edi + 0x24) | 0) >>> 0, (R.ebx >>> 0)); // 76b146: mov dword ptr [edi + 0x24], ebx
        pc = 0x76b149; continue;
      case 0x76b149:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 76b149: mov ax, word ptr [esi + 2]
        R.push(0xffffffff); // 76b14d: push -1
        R.push((R.eax >>> 0)); // 76b14f: push eax
        R.push((R.ebx >>> 0)); // 76b150: push ebx
        R.push(0x1); // 76b151: push 1
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 76b153: lea ecx, [esp + 0x20]
        R.call(0x549f70, { n: 4, thisEcx: true, calleeClean: true }); // 76b157: call 0x549f70
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 76b15c: mov ecx, dword ptr [eax]
        R.edx = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 76b15e: mov edx, dword ptr [eax + 4]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 76b161: mov ax, word ptr [esi + 2]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ecx >>> 0)); // 76b165: mov dword ptr [esp + 0x18], ecx
        R.sub(R.m.u16(((R.esp + 0x1a) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16); // 76b169: cmp word ptr [esp + 0x1a], ax
        R.m.w8(((R.esp + 0x60) | 0) >>> 0, 0x1); // 76b16e: mov byte ptr [esp + 0x60], 1
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edx >>> 0)); // 76b173: mov dword ptr [esp + 0x1c], edx
        if (!R.zf) { pc = 0x76b17e; continue; } // 76b177: jne 0x76b17e
        pc = 0x76b179; continue;
      case 0x76b179:
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.esi) | 0) >>> 0), 16); // 76b179: cmp cx, word ptr [esi]
        if (R.zf) { pc = 0x76b1dc; continue; } // 76b17c: je 0x76b1dc
        pc = 0x76b17e; continue;
      case 0x76b17e:
        R.push(0xffffffff); // 76b17e: push -1
        R.push((R.eax >>> 0)); // 76b180: push eax
        R.push(0x3); // 76b181: push 3
        R.push(0xf); // 76b183: push 0xf
        R.ecx = (((R.esp + 0x38) | 0)) | 0; // 76b185: lea ecx, [esp + 0x38]
        R.call(0x549f70, { n: 4, thisEcx: true, calleeClean: true }); // 76b189: call 0x549f70
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 76b18e: mov ecx, dword ptr [eax]
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 76b190: mov eax, dword ptr [eax + 4]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 76b193: mov dword ptr [esp + 0x1c], eax
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 76b197: mov ax, word ptr [esi + 2]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ecx >>> 0)); // 76b19b: mov dword ptr [esp + 0x18], ecx
        R.sub(R.m.u16(((R.esp + 0x1a) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16); // 76b19f: cmp word ptr [esp + 0x1a], ax
        if (!R.zf) { pc = 0x76b1ab; continue; } // 76b1a4: jne 0x76b1ab
        pc = 0x76b1a6; continue;
      case 0x76b1a6:
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.esi) | 0) >>> 0), 16); // 76b1a6: cmp cx, word ptr [esi]
        if (R.zf) { pc = 0x76b1dc; continue; } // 76b1a9: je 0x76b1dc
        pc = 0x76b1ab; continue;
      case 0x76b1ab:
        R.push(0xffffffff); // 76b1ab: push -1
        R.push((R.eax >>> 0)); // 76b1ad: push eax
        R.push(0x7); // 76b1ae: push 7
        R.push(0x1); // 76b1b0: push 1
        R.ecx = (((R.esp + 0x40) | 0)) | 0; // 76b1b2: lea ecx, [esp + 0x40]
        R.call(0x549f70, { n: 4, thisEcx: true, calleeClean: true }); // 76b1b6: call 0x549f70
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 76b1bb: mov ecx, dword ptr [eax]
        R.edx = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 76b1bd: mov edx, dword ptr [eax + 4]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ecx >>> 0)); // 76b1c0: mov dword ptr [esp + 0x18], ecx
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x1a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 76b1c4: mov ax, word ptr [esp + 0x1a]
        R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((R.esi + 0x2) | 0) >>> 0), 16); // 76b1c9: cmp ax, word ptr [esi + 2]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edx >>> 0)); // 76b1cd: mov dword ptr [esp + 0x1c], edx
        if (!R.zf) { pc = 0x76b1d8; continue; } // 76b1d1: jne 0x76b1d8
        pc = 0x76b1d3; continue;
      case 0x76b1d3:
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.esi) | 0) >>> 0), 16); // 76b1d3: cmp cx, word ptr [esi]
        if (R.zf) { pc = 0x76b1dc; continue; } // 76b1d6: je 0x76b1dc
        pc = 0x76b1d8; continue;
      case 0x76b1d8:
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 76b1d8: xor al, al
        pc = 0x76b1de; continue; // 76b1da: jmp 0x76b1de
      case 0x76b1dc:
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 76b1dc: mov al, 1
        pc = 0x76b1de; continue;
      case 0x76b1de:
        R.sub(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 76b1de: cmp al, bl
        R.m.w8(((R.esp + 0x60) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 76b1e0: mov byte ptr [esp + 0x60], bl
        if (R.zf) { pc = 0x76b1ed; continue; } // 76b1e4: je 0x76b1ed
        pc = 0x76b1e6; continue;
      case 0x76b1e6:
        R.ecx = ((R.edi >>> 0)) | 0; // 76b1e6: mov ecx, edi
        R.call(0x76abf0, { n: 0, thisEcx: true, calleeClean: false }); // 76b1e8: call 0x76abf0
        pc = 0x76b1ed; continue;
      case 0x76b1ed:
        R.m.w8(((R.esp + 0x10) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 76b1ed: mov byte ptr [esp + 0x10], bl
        pc = 0x76b1f1; continue;
      case 0x76b1f1:
        R.esi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 76b1f1: mov esi, dword ptr [esp + 0x10]
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 76b1f5: mov ecx, dword ptr [esp + 0x20]
        R.edx = (R.m.u32(((R.esp + 0x22) | 0) >>> 0)) | 0; // 76b1f9: mov edx, dword ptr [esp + 0x22]
        R.push((R.ebx >>> 0)); // 76b1fd: push ebx
        R.push((R.esi >>> 0)); // 76b1fe: push esi
        R.push((R.ecx >>> 0)); // 76b1ff: push ecx
        R.ecx = (R.m.u32(((0xae2a58) | 0) >>> 0)) | 0; // 76b200: mov ecx, dword ptr [0xae2a58]
        R.push((R.edx >>> 0)); // 76b206: push edx
        R.call(0x5abf10, { n: 4, thisEcx: true, calleeClean: true }); // 76b207: call 0x5abf10
        R.ecx = (R.m.u32(((R.esp + 0x22) | 0) >>> 0)) | 0; // 76b20c: mov ecx, dword ptr [esp + 0x22]
        R.ebp = ((R.eax >>> 0)) | 0; // 76b210: mov ebp, eax
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 76b212: mov eax, dword ptr [esp + 0x20]
        R.push(0x1); // 76b216: push 1
        R.push((R.esi >>> 0)); // 76b218: push esi
        R.push((R.eax >>> 0)); // 76b219: push eax
        R.push((R.ecx >>> 0)); // 76b21a: push ecx
        R.ecx = (R.m.u32(((0xae2a58) | 0) >>> 0)) | 0; // 76b21b: mov ecx, dword ptr [0xae2a58]
        R.call(0x5abf10, { n: 4, thisEcx: true, calleeClean: true }); // 76b221: call 0x5abf10
        R.esi = ((R.eax >>> 0)) | 0; // 76b226: mov esi, eax
        R.sub((R.ebp >>> 0), (R.ebx >>> 0), 32); // 76b228: cmp ebp, ebx
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.esi >>> 0)); // 76b22a: mov dword ptr [esp + 0x18], esi
        if (R.zf) { pc = 0x76b236; continue; } // 76b22e: je 0x76b236
        pc = 0x76b230; continue;
      case 0x76b230:
        R.sub(R.m.u16(((R.ebp) | 0) >>> 0), ((R.ebx >>> 0) & 0xffff), 16); // 76b230: cmp word ptr [ebp], bx
        if (!R.zf) { pc = 0x76b247; continue; } // 76b234: jne 0x76b247
        pc = 0x76b236; continue;
      case 0x76b236:
        R.sub((R.esi >>> 0), (R.ebx >>> 0), 32); // 76b236: cmp esi, ebx
        if (R.zf) { pc = 0x76b2ec; continue; } // 76b238: je 0x76b2ec
        pc = 0x76b23e; continue;
      case 0x76b23e:
        R.sub(R.m.u16(((R.esi) | 0) >>> 0), ((R.ebx >>> 0) & 0xffff), 16); // 76b23e: cmp word ptr [esi], bx
        if (R.zf) { pc = 0x76b2ec; continue; } // 76b241: je 0x76b2ec
        pc = 0x76b247; continue;
      case 0x76b247:
        R.sub(R.m.u32(((R.edi + 0x24) | 0) >>> 0), (R.ebx >>> 0), 32); // 76b247: cmp dword ptr [edi + 0x24], ebx
        if (!R.zf) { pc = 0x76b2ec; continue; } // 76b24a: jne 0x76b2ec
        pc = 0x76b250; continue;
      case 0x76b250:
        R.edx = (((R.esp + 0x20) | 0)) | 0; // 76b250: lea edx, [esp + 0x20]
        R.ecx = ((R.edi >>> 0)) | 0; // 76b254: mov ecx, edi
        R.push((R.edx >>> 0)); // 76b256: push edx
        R.call(0x7775c0, { n: 1, thisEcx: true, calleeClean: true }); // 76b257: call 0x7775c0
        R.eax = (((R.esp + 0x30) | 0)) | 0; // 76b25c: lea eax, [esp + 0x30]
        R.push(0x1); // 76b260: push 1
        R.push((R.eax >>> 0)); // 76b262: push eax
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 76b263: lea ecx, [esp + 0x28]
        R.call(0x54c8e0, { n: 2, thisEcx: true, calleeClean: true }); // 76b267: call 0x54c8e0
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 76b26c: lea ecx, [esp + 0x28]
        R.push((R.eax >>> 0)); // 76b270: push eax
        R.push((R.ecx >>> 0)); // 76b271: push ecx
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 76b272: lea ecx, [esp + 0x28]
        R.m.w8(((R.esp + 0x68) | 0) >>> 0, 0x2); // 76b276: mov byte ptr [esp + 0x68], 2
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 76b27b: call 0x417c10
        R.edx = (((R.esp + 0x20) | 0)) | 0; // 76b280: lea edx, [esp + 0x20]
        R.ecx = ((R.edi >>> 0)) | 0; // 76b284: mov ecx, edi
        R.push((R.edx >>> 0)); // 76b286: push edx
        R.m.w8(((R.esp + 0x64) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 76b287: mov byte ptr [esp + 0x64], bl
        R.call(0x7775c0, { n: 1, thisEcx: true, calleeClean: true }); // 76b28b: call 0x7775c0
        R.eax = (((R.esp + 0x38) | 0)) | 0; // 76b290: lea eax, [esp + 0x38]
        R.push(0x2); // 76b294: push 2
        R.push((R.eax >>> 0)); // 76b296: push eax
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 76b297: lea ecx, [esp + 0x28]
        R.call(0x54c5b0, { n: 2, thisEcx: true, calleeClean: true }); // 76b29b: call 0x54c5b0
        R.ecx = (((R.esp + 0x40) | 0)) | 0; // 76b2a0: lea ecx, [esp + 0x40]
        R.push((R.eax >>> 0)); // 76b2a4: push eax
        R.push((R.ecx >>> 0)); // 76b2a5: push ecx
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 76b2a6: lea ecx, [esp + 0x28]
        R.m.w8(((R.esp + 0x68) | 0) >>> 0, 0x3); // 76b2aa: mov byte ptr [esp + 0x68], 3
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 76b2af: call 0x417c10
        R.edx = (((R.esp + 0x20) | 0)) | 0; // 76b2b4: lea edx, [esp + 0x20]
        R.ecx = ((R.edi >>> 0)) | 0; // 76b2b8: mov ecx, edi
        R.push((R.edx >>> 0)); // 76b2ba: push edx
        R.m.w8(((R.esp + 0x64) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 76b2bb: mov byte ptr [esp + 0x64], bl
        R.call(0x7775c0, { n: 1, thisEcx: true, calleeClean: true }); // 76b2bf: call 0x7775c0
        R.eax = (((R.esp + 0x48) | 0)) | 0; // 76b2c4: lea eax, [esp + 0x48]
        R.push(0x1); // 76b2c8: push 1
        R.push((R.eax >>> 0)); // 76b2ca: push eax
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 76b2cb: lea ecx, [esp + 0x28]
        R.call(0x54c8e0, { n: 2, thisEcx: true, calleeClean: true }); // 76b2cf: call 0x54c8e0
        R.ecx = (((R.esp + 0x50) | 0)) | 0; // 76b2d4: lea ecx, [esp + 0x50]
        R.push((R.eax >>> 0)); // 76b2d8: push eax
        R.push((R.ecx >>> 0)); // 76b2d9: push ecx
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 76b2da: lea ecx, [esp + 0x28]
        R.m.w8(((R.esp + 0x68) | 0) >>> 0, 0x4); // 76b2de: mov byte ptr [esp + 0x68], 4
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 76b2e3: call 0x417c10
        R.m.w8(((R.esp + 0x60) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 76b2e8: mov byte ptr [esp + 0x60], bl
        pc = 0x76b2ec; continue;
      case 0x76b2ec:
        R.sub((R.ebp >>> 0), (R.ebx >>> 0), 32); // 76b2ec: cmp ebp, ebx
        if (R.zf) { pc = 0x76b425; continue; } // 76b2ee: je 0x76b425
        pc = 0x76b2f4; continue;
      case 0x76b2f4:
        R.edx = (R.m.u32(((R.ebp + 0x2) | 0) >>> 0)) | 0; // 76b2f4: mov edx, dword ptr [ebp + 2]
        R.ecx = ((R.ebp >>> 0)) | 0; // 76b2f7: mov ecx, ebp
        R.m.w32(((R.ebp + 0xa) | 0) >>> 0, (R.edx >>> 0)); // 76b2f9: mov dword ptr [ebp + 0xa], edx
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 76b2fc: call 0x68d1b0
        R.esi = ((R.eax >>> 0)) | 0; // 76b301: mov esi, eax
        R.sub((R.esi >>> 0), (R.ebx >>> 0), 32); // 76b303: cmp esi, ebx
        if (R.zf) { pc = 0x76b421; continue; } // 76b305: je 0x76b421
        pc = 0x76b30b; continue;
      case 0x76b30b:
        R.push((R.esi >>> 0)); // 76b30b: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 76b30c: mov ecx, edi
        R.call(0x76bab0, { n: 1, thisEcx: true, calleeClean: true }); // 76b30e: call 0x76bab0
        R.eax = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 76b313: mov eax, dword ptr [esi + 0x14]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 76b316: cmp eax, ebx
        if (R.zf) { pc = 0x76b38a; continue; } // 76b318: je 0x76b38a
        pc = 0x76b31a; continue;
      case 0x76b31a:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 76b31a: mov eax, dword ptr [eax]
        R.ecx = (R.m.u32(((0x9cf79c) | 0) >>> 0)) | 0; // 76b31c: mov ecx, dword ptr [0x9cf79c]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 76b322: cmp eax, ecx
        if (R.zf) { pc = 0x76b410; continue; } // 76b324: je 0x76b410
        pc = 0x76b32a; continue;
      case 0x76b32a:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf7a0) | 0) >>> 0), 32); // 76b32a: cmp eax, dword ptr [0x9cf7a0]
        if (R.zf) { pc = 0x76b410; continue; } // 76b330: je 0x76b410
        pc = 0x76b336; continue;
      case 0x76b336:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf7a4) | 0) >>> 0), 32); // 76b336: cmp eax, dword ptr [0x9cf7a4]
        if (R.zf) { pc = 0x76b410; continue; } // 76b33c: je 0x76b410
        pc = 0x76b342; continue;
      case 0x76b342:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf7a8) | 0) >>> 0), 32); // 76b342: cmp eax, dword ptr [0x9cf7a8]
        if (R.zf) { pc = 0x76b410; continue; } // 76b348: je 0x76b410
        pc = 0x76b34e; continue;
      case 0x76b34e:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf7ac) | 0) >>> 0), 32); // 76b34e: cmp eax, dword ptr [0x9cf7ac]
        if (R.zf) { pc = 0x76b410; continue; } // 76b354: je 0x76b410
        pc = 0x76b35a; continue;
      case 0x76b35a:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf790) | 0) >>> 0), 32); // 76b35a: cmp eax, dword ptr [0x9cf790]
        if (R.zf) { pc = 0x76b410; continue; } // 76b360: je 0x76b410
        pc = 0x76b366; continue;
      case 0x76b366:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf8a0) | 0) >>> 0), 32); // 76b366: cmp eax, dword ptr [0x9cf8a0]
        if (R.zf) { pc = 0x76b410; continue; } // 76b36c: je 0x76b410
        pc = 0x76b372; continue;
      case 0x76b372:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf78c) | 0) >>> 0), 32); // 76b372: cmp eax, dword ptr [0x9cf78c]
        if (R.zf) { pc = 0x76b410; continue; } // 76b378: je 0x76b410
        pc = 0x76b37e; continue;
      case 0x76b37e:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf964) | 0) >>> 0), 32); // 76b37e: cmp eax, dword ptr [0x9cf964]
        if (R.zf) { pc = 0x76b410; continue; } // 76b384: je 0x76b410
        pc = 0x76b38a; continue;
      case 0x76b38a:
        R.eax = (R.m.u32(((R.esi + 0x1c) | 0) >>> 0)) | 0; // 76b38a: mov eax, dword ptr [esi + 0x1c]
        R.push((R.eax >>> 0)); // 76b38d: push eax
        R.call(0x5409b0, { n: 1, thisEcx: false, calleeClean: false }); // 76b38e: call 0x5409b0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 76b393: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 76b396: test eax, eax
        if (!R.zf) { pc = 0x76b410; continue; } // 76b398: jne 0x76b410
        pc = 0x76b39a; continue;
      case 0x76b39a:
        R.sub(R.m.u8(((R.esi + 0x40) | 0) >>> 0), ((R.ebx >>> 0) & 0xff), 8); // 76b39a: cmp byte ptr [esi + 0x40], bl
        if (R.zf) { pc = 0x76b410; continue; } // 76b39d: je 0x76b410
        pc = 0x76b39f; continue;
      case 0x76b39f:
        R.ecx = (R.m.u32(((R.esi + 0x1c) | 0) >>> 0)) | 0; // 76b39f: mov ecx, dword ptr [esi + 0x1c]
        R.push((R.esi >>> 0)); // 76b3a2: push esi
        R.push((R.ebx >>> 0)); // 76b3a3: push ebx
        R.push((R.ecx >>> 0)); // 76b3a4: push ecx
        R.ecx = ((R.edi >>> 0)) | 0; // 76b3a5: mov ecx, edi
        R.call(0x7771c0, { n: 3, thisEcx: true, calleeClean: true }); // 76b3a7: call 0x7771c0
        R.edx = (R.m.u32(((R.esi + 0x20) | 0) >>> 0)) | 0; // 76b3ac: mov edx, dword ptr [esi + 0x20]
        R.push((R.esi >>> 0)); // 76b3af: push esi
        R.push((R.ebx >>> 0)); // 76b3b0: push ebx
        R.push((R.edx >>> 0)); // 76b3b1: push edx
        R.ecx = ((R.edi >>> 0)) | 0; // 76b3b2: mov ecx, edi
        R.call(0x7771c0, { n: 3, thisEcx: true, calleeClean: true }); // 76b3b4: call 0x7771c0
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x4d) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 76b3b9: mov ax, word ptr [esi + 0x4d]
        R.logic(((R.eax >>> 8) & 0xff) & 0x2, 8); // 76b3bd: test ah, 2
        if (R.zf) { pc = 0x76b3ef; continue; } // 76b3c0: je 0x76b3ef
        pc = 0x76b3c2; continue;
      case 0x76b3c2:
        R.eax = (R.m.u32(((R.esi + 0x1c) | 0) >>> 0)) | 0; // 76b3c2: mov eax, dword ptr [esi + 0x1c]
        R.push((R.esi >>> 0)); // 76b3c5: push esi
        R.push((R.ebx >>> 0)); // 76b3c6: push ebx
        R.ecx = (R.m.u32(((R.eax + 0x53) | 0) >>> 0)) | 0; // 76b3c7: mov ecx, dword ptr [eax + 0x53]
        R.push((R.ecx >>> 0)); // 76b3ca: push ecx
        R.call(0x53b4f0, { n: 1, thisEcx: false, calleeClean: false }); // 76b3cb: call 0x53b4f0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 76b3d0: add esp, 4
        R.ecx = ((R.edi >>> 0)) | 0; // 76b3d3: mov ecx, edi
        R.push((R.eax >>> 0)); // 76b3d5: push eax
        R.call(0x7771c0, { n: 3, thisEcx: true, calleeClean: true }); // 76b3d6: call 0x7771c0
        R.edx = (R.m.u32(((R.esi + 0x20) | 0) >>> 0)) | 0; // 76b3db: mov edx, dword ptr [esi + 0x20]
        R.push((R.esi >>> 0)); // 76b3de: push esi
        R.push((R.ebx >>> 0)); // 76b3df: push ebx
        R.eax = (R.m.u32(((R.edx + 0x53) | 0) >>> 0)) | 0; // 76b3e0: mov eax, dword ptr [edx + 0x53]
        R.push((R.eax >>> 0)); // 76b3e3: push eax
        R.call(0x53b4f0, { n: 1, thisEcx: false, calleeClean: false }); // 76b3e4: call 0x53b4f0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 76b3e9: add esp, 4
        R.push((R.eax >>> 0)); // 76b3ec: push eax
        pc = 0x76b409; continue; // 76b3ed: jmp 0x76b409
      case 0x76b3ef:
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 76b3ef: test ah, 1
        if (R.zf) { pc = 0x76b410; continue; } // 76b3f2: je 0x76b410
        pc = 0x76b3f4; continue;
      case 0x76b3f4:
        R.ecx = (R.m.u32(((R.esi + 0x1c) | 0) >>> 0)) | 0; // 76b3f4: mov ecx, dword ptr [esi + 0x1c]
        R.push((R.esi >>> 0)); // 76b3f7: push esi
        R.push(0x1); // 76b3f8: push 1
        R.push((R.ecx >>> 0)); // 76b3fa: push ecx
        R.ecx = ((R.edi >>> 0)) | 0; // 76b3fb: mov ecx, edi
        R.call(0x7771c0, { n: 3, thisEcx: true, calleeClean: true }); // 76b3fd: call 0x7771c0
        R.edx = (R.m.u32(((R.esi + 0x20) | 0) >>> 0)) | 0; // 76b402: mov edx, dword ptr [esi + 0x20]
        R.push((R.esi >>> 0)); // 76b405: push esi
        R.push(0x1); // 76b406: push 1
        R.push((R.edx >>> 0)); // 76b408: push edx
        pc = 0x76b409; continue;
      case 0x76b409:
        R.ecx = ((R.edi >>> 0)) | 0; // 76b409: mov ecx, edi
        R.call(0x7771c0, { n: 3, thisEcx: true, calleeClean: true }); // 76b40b: call 0x7771c0
        pc = 0x76b410; continue;
      case 0x76b410:
        R.ecx = ((R.ebp >>> 0)) | 0; // 76b410: mov ecx, ebp
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 76b412: call 0x68d1b0
        R.esi = ((R.eax >>> 0)) | 0; // 76b417: mov esi, eax
        R.sub((R.esi >>> 0), (R.ebx >>> 0), 32); // 76b419: cmp esi, ebx
        if (!R.zf) { pc = 0x76b30b; continue; } // 76b41b: jne 0x76b30b
        pc = 0x76b421; continue;
      case 0x76b421:
        R.esi = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 76b421: mov esi, dword ptr [esp + 0x18]
        pc = 0x76b425; continue;
      case 0x76b425:
        R.sub((R.esi >>> 0), (R.ebx >>> 0), 32); // 76b425: cmp esi, ebx
        if (R.zf) { pc = 0x76b55b; continue; } // 76b427: je 0x76b55b
        pc = 0x76b42d; continue;
      case 0x76b42d:
        R.eax = (R.m.u32(((R.esi + 0x2) | 0) >>> 0)) | 0; // 76b42d: mov eax, dword ptr [esi + 2]
        R.ecx = ((R.esi >>> 0)) | 0; // 76b430: mov ecx, esi
        R.m.w32(((R.esi + 0xa) | 0) >>> 0, (R.eax >>> 0)); // 76b432: mov dword ptr [esi + 0xa], eax
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 76b435: call 0x68d1b0
        R.esi = ((R.eax >>> 0)) | 0; // 76b43a: mov esi, eax
        R.sub((R.esi >>> 0), (R.ebx >>> 0), 32); // 76b43c: cmp esi, ebx
        if (R.zf) { pc = 0x76b55b; continue; } // 76b43e: je 0x76b55b
        pc = 0x76b444; continue;
      case 0x76b444:
        R.push((R.esi >>> 0)); // 76b444: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 76b445: mov ecx, edi
        R.call(0x76bab0, { n: 1, thisEcx: true, calleeClean: true }); // 76b447: call 0x76bab0
        R.eax = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 76b44c: mov eax, dword ptr [esi + 0x14]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 76b44f: cmp eax, ebx
        if (R.zf) { pc = 0x76b4c3; continue; } // 76b451: je 0x76b4c3
        pc = 0x76b453; continue;
      case 0x76b453:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 76b453: mov eax, dword ptr [eax]
        R.ecx = (R.m.u32(((0x9cf79c) | 0) >>> 0)) | 0; // 76b455: mov ecx, dword ptr [0x9cf79c]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 76b45b: cmp eax, ecx
        if (R.zf) { pc = 0x76b548; continue; } // 76b45d: je 0x76b548
        pc = 0x76b463; continue;
      case 0x76b463:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf7a0) | 0) >>> 0), 32); // 76b463: cmp eax, dword ptr [0x9cf7a0]
        if (R.zf) { pc = 0x76b548; continue; } // 76b469: je 0x76b548
        pc = 0x76b46f; continue;
      case 0x76b46f:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf7a4) | 0) >>> 0), 32); // 76b46f: cmp eax, dword ptr [0x9cf7a4]
        if (R.zf) { pc = 0x76b548; continue; } // 76b475: je 0x76b548
        pc = 0x76b47b; continue;
      case 0x76b47b:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf7a8) | 0) >>> 0), 32); // 76b47b: cmp eax, dword ptr [0x9cf7a8]
        if (R.zf) { pc = 0x76b548; continue; } // 76b481: je 0x76b548
        pc = 0x76b487; continue;
      case 0x76b487:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf7ac) | 0) >>> 0), 32); // 76b487: cmp eax, dword ptr [0x9cf7ac]
        if (R.zf) { pc = 0x76b548; continue; } // 76b48d: je 0x76b548
        pc = 0x76b493; continue;
      case 0x76b493:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf790) | 0) >>> 0), 32); // 76b493: cmp eax, dword ptr [0x9cf790]
        if (R.zf) { pc = 0x76b548; continue; } // 76b499: je 0x76b548
        pc = 0x76b49f; continue;
      case 0x76b49f:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf8a0) | 0) >>> 0), 32); // 76b49f: cmp eax, dword ptr [0x9cf8a0]
        if (R.zf) { pc = 0x76b548; continue; } // 76b4a5: je 0x76b548
        pc = 0x76b4ab; continue;
      case 0x76b4ab:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf78c) | 0) >>> 0), 32); // 76b4ab: cmp eax, dword ptr [0x9cf78c]
        if (R.zf) { pc = 0x76b548; continue; } // 76b4b1: je 0x76b548
        pc = 0x76b4b7; continue;
      case 0x76b4b7:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf964) | 0) >>> 0), 32); // 76b4b7: cmp eax, dword ptr [0x9cf964]
        if (R.zf) { pc = 0x76b548; continue; } // 76b4bd: je 0x76b548
        pc = 0x76b4c3; continue;
      case 0x76b4c3:
        R.ecx = (R.m.u32(((R.esi + 0x1c) | 0) >>> 0)) | 0; // 76b4c3: mov ecx, dword ptr [esi + 0x1c]
        R.push((R.ecx >>> 0)); // 76b4c6: push ecx
        R.call(0x5409b0, { n: 1, thisEcx: false, calleeClean: false }); // 76b4c7: call 0x5409b0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 76b4cc: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 76b4cf: test eax, eax
        if (!R.zf) { pc = 0x76b548; continue; } // 76b4d1: jne 0x76b548
        pc = 0x76b4d3; continue;
      case 0x76b4d3:
        R.sub(R.m.u8(((R.esi + 0x40) | 0) >>> 0), ((R.ebx >>> 0) & 0xff), 8); // 76b4d3: cmp byte ptr [esi + 0x40], bl
        if (R.zf) { pc = 0x76b548; continue; } // 76b4d6: je 0x76b548
        pc = 0x76b4d8; continue;
      case 0x76b4d8:
        R.edx = (R.m.u32(((R.esi + 0x1c) | 0) >>> 0)) | 0; // 76b4d8: mov edx, dword ptr [esi + 0x1c]
        R.push((R.esi >>> 0)); // 76b4db: push esi
        R.push((R.ebx >>> 0)); // 76b4dc: push ebx
        R.push((R.edx >>> 0)); // 76b4dd: push edx
        R.ecx = ((R.edi >>> 0)) | 0; // 76b4de: mov ecx, edi
        R.call(0x7771c0, { n: 3, thisEcx: true, calleeClean: true }); // 76b4e0: call 0x7771c0
        R.eax = (R.m.u32(((R.esi + 0x20) | 0) >>> 0)) | 0; // 76b4e5: mov eax, dword ptr [esi + 0x20]
        R.push((R.esi >>> 0)); // 76b4e8: push esi
        R.push((R.ebx >>> 0)); // 76b4e9: push ebx
        R.push((R.eax >>> 0)); // 76b4ea: push eax
        R.ecx = ((R.edi >>> 0)) | 0; // 76b4eb: mov ecx, edi
        R.call(0x7771c0, { n: 3, thisEcx: true, calleeClean: true }); // 76b4ed: call 0x7771c0
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x4d) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 76b4f2: mov ax, word ptr [esi + 0x4d]
        R.logic(((R.eax >>> 8) & 0xff) & 0x2, 8); // 76b4f6: test ah, 2
        if (R.zf) { pc = 0x76b527; continue; } // 76b4f9: je 0x76b527
        pc = 0x76b4fb; continue;
      case 0x76b4fb:
        R.ecx = (R.m.u32(((R.esi + 0x1c) | 0) >>> 0)) | 0; // 76b4fb: mov ecx, dword ptr [esi + 0x1c]
        R.push((R.esi >>> 0)); // 76b4fe: push esi
        R.push((R.ebx >>> 0)); // 76b4ff: push ebx
        R.edx = (R.m.u32(((R.ecx + 0x53) | 0) >>> 0)) | 0; // 76b500: mov edx, dword ptr [ecx + 0x53]
        R.push((R.edx >>> 0)); // 76b503: push edx
        R.call(0x53b4f0, { n: 1, thisEcx: false, calleeClean: false }); // 76b504: call 0x53b4f0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 76b509: add esp, 4
        R.ecx = ((R.edi >>> 0)) | 0; // 76b50c: mov ecx, edi
        R.push((R.eax >>> 0)); // 76b50e: push eax
        R.call(0x7771c0, { n: 3, thisEcx: true, calleeClean: true }); // 76b50f: call 0x7771c0
        R.eax = (R.m.u32(((R.esi + 0x20) | 0) >>> 0)) | 0; // 76b514: mov eax, dword ptr [esi + 0x20]
        R.push((R.esi >>> 0)); // 76b517: push esi
        R.push((R.ebx >>> 0)); // 76b518: push ebx
        R.ecx = (R.m.u32(((R.eax + 0x53) | 0) >>> 0)) | 0; // 76b519: mov ecx, dword ptr [eax + 0x53]
        R.push((R.ecx >>> 0)); // 76b51c: push ecx
        R.call(0x53b4f0, { n: 1, thisEcx: false, calleeClean: false }); // 76b51d: call 0x53b4f0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 76b522: add esp, 4
        pc = 0x76b540; continue; // 76b525: jmp 0x76b540
      case 0x76b527:
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 76b527: test ah, 1
        if (R.zf) { pc = 0x76b548; continue; } // 76b52a: je 0x76b548
        pc = 0x76b52c; continue;
      case 0x76b52c:
        R.edx = (R.m.u32(((R.esi + 0x1c) | 0) >>> 0)) | 0; // 76b52c: mov edx, dword ptr [esi + 0x1c]
        R.push((R.esi >>> 0)); // 76b52f: push esi
        R.push(0x1); // 76b530: push 1
        R.push((R.edx >>> 0)); // 76b532: push edx
        R.ecx = ((R.edi >>> 0)) | 0; // 76b533: mov ecx, edi
        R.call(0x7771c0, { n: 3, thisEcx: true, calleeClean: true }); // 76b535: call 0x7771c0
        R.eax = (R.m.u32(((R.esi + 0x20) | 0) >>> 0)) | 0; // 76b53a: mov eax, dword ptr [esi + 0x20]
        R.push((R.esi >>> 0)); // 76b53d: push esi
        R.push(0x1); // 76b53e: push 1
        pc = 0x76b540; continue;
      case 0x76b540:
        R.push((R.eax >>> 0)); // 76b540: push eax
        R.ecx = ((R.edi >>> 0)) | 0; // 76b541: mov ecx, edi
        R.call(0x7771c0, { n: 3, thisEcx: true, calleeClean: true }); // 76b543: call 0x7771c0
        pc = 0x76b548; continue;
      case 0x76b548:
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 76b548: mov ecx, dword ptr [esp + 0x18]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 76b54c: call 0x68d1b0
        R.esi = ((R.eax >>> 0)) | 0; // 76b551: mov esi, eax
        R.sub((R.esi >>> 0), (R.ebx >>> 0), 32); // 76b553: cmp esi, ebx
        if (!R.zf) { pc = 0x76b444; continue; } // 76b555: jne 0x76b444
        pc = 0x76b55b; continue;
      case 0x76b55b:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x10) | 0) >>> 0)) & 0xff) << 0)) | 0; // 76b55b: mov al, byte ptr [esp + 0x10]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 76b55f: inc al
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 76b561: cmp al, 2
        R.m.w8(((R.esp + 0x10) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 76b563: mov byte ptr [esp + 0x10], al
        if (R.cBE) { pc = 0x76b1f1; continue; } // 76b567: jbe 0x76b1f1
        pc = 0x76b56d; continue;
      case 0x76b56d:
        R.sub(R.m.u32(((R.edi + 0x24) | 0) >>> 0), (R.ebx >>> 0), 32); // 76b56d: cmp dword ptr [edi + 0x24], ebx
        if (R.zf) { pc = 0x76b57e; continue; } // 76b570: je 0x76b57e
        pc = 0x76b572; continue;
      case 0x76b572:
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 76b572: lea ecx, [esp + 0x20]
        R.push((R.ecx >>> 0)); // 76b576: push ecx
        R.ecx = ((R.edi >>> 0)) | 0; // 76b577: mov ecx, edi
        R.call(0x7777e0, { n: 1, thisEcx: true, calleeClean: true }); // 76b579: call 0x7777e0
        pc = 0x76b57e; continue;
      case 0x76b57e:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 76b57e: mov eax, dword ptr [edi]
        R.ebp = (R.m.u32(((R.esp + 0x68) | 0) >>> 0)) | 0; // 76b580: mov ebp, dword ptr [esp + 0x68]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 76b584: cmp eax, ebx
        if (R.zf) { pc = 0x76b5b6; continue; } // 76b586: je 0x76b5b6
        pc = 0x76b588; continue;
      case 0x76b588:
        R.edx = (R.m.u32(((R.eax + 0x2) | 0) >>> 0)) | 0; // 76b588: mov edx, dword ptr [eax + 2]
        R.esi = ((R.esi & 0xffff0000) | (((R.m.u16(((R.ebp) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 76b58b: mov si, word ptr [ebp]
        R.m.w32(((R.eax + 0xa) | 0) >>> 0, (R.edx >>> 0)); // 76b58f: mov dword ptr [eax + 0xa], edx
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 76b592: mov ecx, dword ptr [edi]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 76b594: call 0x68d1b0
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 76b599: cmp eax, ebx
        if (R.zf) { pc = 0x76b5b6; continue; } // 76b59b: je 0x76b5b6
        pc = 0x76b59d; continue;
      case 0x76b59d:
        R.sub(R.m.u16(((R.eax + 0x10) | 0) >>> 0), ((R.esi >>> 0) & 0xffff), 16); // 76b59d: cmp word ptr [eax + 0x10], si
        if (!R.zf) { pc = 0x76b5ab; continue; } // 76b5a1: jne 0x76b5ab
        pc = 0x76b5a3; continue;
      case 0x76b5a3:
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 76b5a3: mov ecx, dword ptr [edi]
        R.push((R.eax >>> 0)); // 76b5a5: push eax
        R.call(0x68d1f0, { n: 1, thisEcx: true, calleeClean: true }); // 76b5a6: call 0x68d1f0
        pc = 0x76b5ab; continue;
      case 0x76b5ab:
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 76b5ab: mov ecx, dword ptr [edi]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 76b5ad: call 0x68d1b0
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 76b5b2: cmp eax, ebx
        if (!R.zf) { pc = 0x76b59d; continue; } // 76b5b4: jne 0x76b59d
        pc = 0x76b5b6; continue;
      case 0x76b5b6:
        R.ecx = (R.m.u32(((R.edi + 0x1c) | 0) >>> 0)) | 0; // 76b5b6: mov ecx, dword ptr [edi + 0x1c]
        R.sub((R.ecx >>> 0), (R.ebx >>> 0), 32); // 76b5b9: cmp ecx, ebx
        if (R.zf) { pc = 0x76b5c3; continue; } // 76b5bb: je 0x76b5c3
        pc = 0x76b5bd; continue;
      case 0x76b5bd:
        R.push((R.ebp >>> 0)); // 76b5bd: push ebp
        R.call(0x58d460, { n: 1, thisEcx: true, calleeClean: true }); // 76b5be: call 0x58d460
        pc = 0x76b5c3; continue;
      case 0x76b5c3:
        R.eax = (((R.m.u16(((R.ebp) | 0) >>> 0)) << 16 >> 16)) | 0; // 76b5c3: movsx eax, word ptr [ebp]
        R.edx = R.eax < 0 ? -1 : 0; // 76b5c7: cdq 
        R.ecx = (0x46) | 0; // 76b5c8: mov ecx, 0x46
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ecx >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 76b5cd: idiv ecx
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 76b5cf: test edx, edx
        if (!R.zf) { pc = 0x76b5da; continue; } // 76b5d1: jne 0x76b5da
        pc = 0x76b5d3; continue;
      case 0x76b5d3:
        R.ecx = ((R.edi >>> 0)) | 0; // 76b5d3: mov ecx, edi
        R.call(0x7774b0, { n: 0, thisEcx: true, calleeClean: false }); // 76b5d5: call 0x7774b0
        pc = 0x76b5da; continue;
      case 0x76b5da:
        R.ecx = ((R.edi >>> 0)) | 0; // 76b5da: mov ecx, edi
        R.call(0x7779e0, { n: 21, thisEcx: true, calleeClean: false }); // 76b5dc: call 0x7779e0
        R.ecx = (R.m.u32(((R.esp + 0x58) | 0) >>> 0)) | 0; // 76b5e1: mov ecx, dword ptr [esp + 0x58]
        R.edi = (R.pop()) | 0; // 76b5e5: pop edi
        R.esi = (R.pop()) | 0; // 76b5e6: pop esi
        R.ebp = (R.pop()) | 0; // 76b5e7: pop ebp
        R.ebx = (R.pop()) | 0; // 76b5e8: pop ebx
        /* fs */ // 76b5e9: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x54, 32)) | 0; // 76b5f0: add esp, 0x54
        return R.ret(1); // 76b5f3: ret 4
      default: throw new Error(`f_76b100: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
