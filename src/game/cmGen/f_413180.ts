// 0x413180 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4135b0=1tc, 413fe0=1tc, 4c0aa0=16, 4c0c10=1, 527f20=0, 549f70=4tc, 58e280=2tc, 5e8290=5, 66f4e0=0, 90bde0=2, 931360=2tc, 944c9f=0, 944cf1=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_413180(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x413180;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x413180:
        R.push(0xffffffff); // 413180: push -1
        R.push(0x953b85); // 413182: push 0x953b85
        R.eax = (0) | 0; // 413187: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 41318d: push eax
        /* fs */ // 41318e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x480, 32)) | 0; // 413195: sub esp, 0x480
        R.push((R.ebx >>> 0)); // 41319b: push ebx
        R.push((R.ebp >>> 0)); // 41319c: push ebp
        R.push((R.esi >>> 0)); // 41319d: push esi
        R.push((R.edi >>> 0)); // 41319e: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 41319f: mov edi, ecx
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 4131a1: xor ebp, ebp
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edi >>> 0)); // 4131a3: mov dword ptr [esp + 0x14], edi
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ebp >>> 0)); // 4131a7: mov dword ptr [esp + 0x10], ebp
        pc = 0x4131ab; continue;
      case 0x4131ab:
        R.eax = (((R.esp + 0x20) | 0)) | 0; // 4131ab: lea eax, [esp + 0x20]
        R.push((R.eax >>> 0)); // 4131af: push eax
        R.push(0xc8); // 4131b0: push 0xc8
        R.api('kernel32.dll!GetLogicalDriveStringsA'); // 4131b5: call dword ptr [0x9670f8]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4131bb: test eax, eax
        if (R.zf) { pc = 0x413243; continue; } // 4131bd: je 0x413243
        pc = 0x4131c3; continue;
      case 0x4131c3:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x20) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4131c3: mov al, byte ptr [esp + 0x20]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 4131c7: xor bl, bl
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 4131c9: test al, al
        if (R.zf) { pc = 0x413243; continue; } // 4131cb: je 0x413243
        pc = 0x4131cd; continue;
      case 0x4131cd:
        R.esi = (((R.esp + 0x20) | 0)) | 0; // 4131cd: lea esi, [esp + 0x20]
        pc = 0x4131d1; continue;
      case 0x4131d1:
        R.push((R.esi >>> 0)); // 4131d1: push esi
        R.api('kernel32.dll!GetDriveTypeA'); // 4131d2: call dword ptr [0x967100]
        R.sub((R.eax >>> 0), 0x5, 32); // 4131d8: cmp eax, 5
        if (!R.zf) { pc = 0x413231; continue; } // 4131db: jne 0x413231
        pc = 0x4131dd; continue;
      case 0x4131dd:
        R.push(0x65); // 4131dd: push 0x65
        R.push(0x78); // 4131df: push 0x78
        R.push(0x65); // 4131e1: push 0x65
        R.push(0x2e); // 4131e3: push 0x2e
        R.push(0x32); // 4131e5: push 0x32
        R.push(0x30); // 4131e7: push 0x30
        R.push(0x31); // 4131e9: push 0x31
        R.push(0x30); // 4131eb: push 0x30
        R.push(0x6d); // 4131ed: push 0x6d
        R.push(0x63); // 4131ef: push 0x63
        R.push((R.esi >>> 0)); // 4131f1: push esi
        R.ecx = (((R.esp + 0x2a4) | 0)) | 0; // 4131f2: lea ecx, [esp + 0x2a4]
        R.push(0x987e00); // 4131f9: push 0x987e00
        R.push((R.ecx >>> 0)); // 4131fe: push ecx
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 4131ff: call 0x944c9f
        R.edx = (((R.esp + 0x3b0) | 0)) | 0; // 413204: lea edx, [esp + 0x3b0]
        R.push((R.ebp >>> 0)); // 41320b: push ebp
        R.eax = (((R.esp + 0x2b0) | 0)) | 0; // 41320c: lea eax, [esp + 0x2b0]
        R.push((R.edx >>> 0)); // 413213: push edx
        R.push((R.eax >>> 0)); // 413214: push eax
        R.call(0x4c0aa0, { n: 16, thisEcx: false, calleeClean: false }); // 413215: call 0x4c0aa0
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 41321a: add esp, 0x40
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 41321d: test eax, eax
        if (R.zf) { pc = 0x413289; continue; } // 41321f: je 0x413289
        pc = 0x413221; continue;
      case 0x413221:
        R.ecx = (((R.esp + 0x37c) | 0)) | 0; // 413221: lea ecx, [esp + 0x37c]
        R.push((R.ecx >>> 0)); // 413228: push ecx
        R.call(0x4c0c10, { n: 1, thisEcx: false, calleeClean: false }); // 413229: call 0x4c0c10
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 41322e: add esp, 4
        pc = 0x413231; continue;
      case 0x413231:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), 0x4, 8)) & 0xff) << 0)) | 0; // 413231: add bl, 4
        R.edx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 413234: movsx edx, bl
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + R.edx + 0x20) | 0) >>> 0)) & 0xff) << 0)) | 0; // 413237: mov al, byte ptr [esp + edx + 0x20]
        R.esi = (((R.esp + R.edx + 0x20) | 0)) | 0; // 41323b: lea esi, [esp + edx + 0x20]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 41323f: test al, al
        if (!R.zf) { pc = 0x4131d1; continue; } // 413241: jne 0x4131d1
        pc = 0x413243; continue;
      case 0x413243:
        R.eax = (((R.esp + 0xe8) | 0)) | 0; // 413243: lea eax, [esp + 0xe8]
        R.push(0x987df4); // 41324a: push 0x987df4
        R.push((R.eax >>> 0)); // 41324f: push eax
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 413250: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 413255: add esp, 8
        R.ecx = (((R.esp + 0x1b0) | 0)) | 0; // 413258: lea ecx, [esp + 0x1b0]
        R.push(0x987dc4); // 41325f: push 0x987dc4
        R.push((R.ecx >>> 0)); // 413264: push ecx
        R.call(0x66f4e0, { n: 0, thisEcx: false, calleeClean: false }); // 413265: call 0x66f4e0
        R.edx = (((R.esp + 0x1b8) | 0)) | 0; // 41326a: lea edx, [esp + 0x1b8]
        R.push(0x1); // 413271: push 1
        R.eax = (((R.esp + 0xf4) | 0)) | 0; // 413273: lea eax, [esp + 0xf4]
        R.push((R.edx >>> 0)); // 41327a: push edx
        R.push((R.eax >>> 0)); // 41327b: push eax
        R.call(0x5e8290, { n: 5, thisEcx: false, calleeClean: false }); // 41327c: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 413281: add esp, 0x14
        pc = 0x4131ab; continue; // 413284: jmp 0x4131ab
      case 0x413289:
        R.ebx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 413289: mov ebx, dword ptr [esp + 0x14]
        R.ecx = (0x10) | 0; // 41328d: mov ecx, 0x10
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 413292: xor eax, eax
        R.edi = (R.add((R.edi >>> 0), 0x1c, 32)) | 0; // 413294: add edi, 0x1c
        R.str('rep stosd'); // 413297: rep stosd dword ptr es:[edi], eax
        R.push(0x8); // 413299: push 8
        R.m.w32(((R.ebx + 0xdc) | 0) >>> 0, (R.ebp >>> 0)); // 41329b: mov dword ptr [ebx + 0xdc], ebp
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 4132a1: call 0x944cf1
        R.esi = ((R.eax >>> 0)) | 0; // 4132a6: mov esi, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 4132a8: add esp, 4
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.esi >>> 0)); // 4132ab: mov dword ptr [esp + 0x10], esi
        R.sub((R.esi >>> 0), (R.ebp >>> 0), 32); // 4132af: cmp esi, ebp
        R.m.w32(((R.esp + 0x498) | 0) >>> 0, (R.ebp >>> 0)); // 4132b1: mov dword ptr [esp + 0x498], ebp
        if (R.zf) { pc = 0x4132d8; continue; } // 4132b8: je 0x4132d8
        pc = 0x4132ba; continue;
      case 0x4132ba:
        R.push(0x4a); // 4132ba: push 0x4a
        R.push(0x987dac); // 4132bc: push 0x987dac
        R.push(0x987da0); // 4132c1: push 0x987da0
        R.call(0x90bde0, { n: 2, thisEcx: false, calleeClean: false }); // 4132c6: call 0x90bde0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4132cb: add esp, 8
        R.ecx = ((R.esi >>> 0)) | 0; // 4132ce: mov ecx, esi
        R.push((R.eax >>> 0)); // 4132d0: push eax
        R.call(0x58e280, { n: 2, thisEcx: true, calleeClean: true }); // 4132d1: call 0x58e280
        pc = 0x4132da; continue; // 4132d6: jmp 0x4132da
      case 0x4132d8:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4132d8: xor eax, eax
        pc = 0x4132da; continue;
      case 0x4132da:
        R.edi = (R.logic((R.edi >>> 0) | 0xffffffff, 32)) | 0; // 4132da: or edi, 0xffffffff
        R.push(0x8); // 4132dd: push 8
        R.m.w32(((R.esp + 0x49c) | 0) >>> 0, (R.edi >>> 0)); // 4132df: mov dword ptr [esp + 0x49c], edi
        R.m.w32(((R.ebx) | 0) >>> 0, (R.eax >>> 0)); // 4132e6: mov dword ptr [ebx], eax
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 4132e8: call 0x944cf1
        R.esi = ((R.eax >>> 0)) | 0; // 4132ed: mov esi, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 4132ef: add esp, 4
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.esi >>> 0)); // 4132f2: mov dword ptr [esp + 0x10], esi
        R.sub((R.esi >>> 0), (R.ebp >>> 0), 32); // 4132f6: cmp esi, ebp
        R.m.w32(((R.esp + 0x498) | 0) >>> 0, 0x1); // 4132f8: mov dword ptr [esp + 0x498], 1
        if (R.zf) { pc = 0x413326; continue; } // 413303: je 0x413326
        pc = 0x413305; continue;
      case 0x413305:
        R.push(0x205); // 413305: push 0x205
        R.push(0x987d88); // 41330a: push 0x987d88
        R.push(0x987da0); // 41330f: push 0x987da0
        R.call(0x90bde0, { n: 2, thisEcx: false, calleeClean: false }); // 413314: call 0x90bde0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 413319: add esp, 8
        R.ecx = ((R.esi >>> 0)) | 0; // 41331c: mov ecx, esi
        R.push((R.eax >>> 0)); // 41331e: push eax
        R.call(0x58e280, { n: 2, thisEcx: true, calleeClean: true }); // 41331f: call 0x58e280
        pc = 0x413328; continue; // 413324: jmp 0x413328
      case 0x413326:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 413326: xor eax, eax
        pc = 0x413328; continue;
      case 0x413328:
        R.m.w32(((R.ebx + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 413328: mov dword ptr [ebx + 4], eax
        R.eax = (R.m.u32(((R.esp + 0x4a0) | 0) >>> 0)) | 0; // 41332b: mov eax, dword ptr [esp + 0x4a0]
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 413332: cmp eax, ebp
        R.m.w32(((R.esp + 0x498) | 0) >>> 0, (R.edi >>> 0)); // 413334: mov dword ptr [esp + 0x498], edi
        R.m.w32(((R.ebx + 0x14) | 0) >>> 0, (R.ebp >>> 0)); // 41333b: mov dword ptr [ebx + 0x14], ebp
        R.m.w16(((R.ebx + 0x18) | 0) >>> 0, ((R.ebp >>> 0) & 0xffff)); // 41333e: mov word ptr [ebx + 0x18], bp
        R.m.w16(((R.ebx + 0x1a) | 0) >>> 0, ((R.ebp >>> 0) & 0xffff)); // 413342: mov word ptr [ebx + 0x1a], bp
        if (R.zf) { pc = 0x413358; continue; } // 413346: je 0x413358
        pc = 0x413348; continue;
      case 0x413348:
        R.push((R.eax >>> 0)); // 413348: push eax
        R.ecx = ((R.ebx >>> 0)) | 0; // 413349: mov ecx, ebx
        R.call(0x413fe0, { n: 1, thisEcx: true, calleeClean: true }); // 41334b: call 0x413fe0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 413350: test eax, eax
        if (!R.zf) { pc = 0x4133f2; continue; } // 413352: jne 0x4133f2
        pc = 0x413358; continue;
      case 0x413358:
        R.push((R.ebp >>> 0)); // 413358: push ebp
        R.ecx = ((R.ebx >>> 0)) | 0; // 413359: mov ecx, ebx
        R.call(0x4135b0, { n: 1, thisEcx: true, calleeClean: true }); // 41335b: call 0x4135b0
        R.call(0x527f20, { n: 0, thisEcx: false, calleeClean: false }); // 413360: call 0x527f20
        R.push(0xe); // 413365: push 0xe
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 413367: call 0x944cf1
        R.esi = ((R.eax >>> 0)) | 0; // 41336c: mov esi, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 41336e: add esp, 4
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.esi >>> 0)); // 413371: mov dword ptr [esp + 0x14], esi
        R.sub((R.esi >>> 0), (R.ebp >>> 0), 32); // 413375: cmp esi, ebp
        R.m.w32(((R.esp + 0x498) | 0) >>> 0, 0x2); // 413377: mov dword ptr [esp + 0x498], 2
        if (R.zf) { pc = 0x4133b5; continue; } // 413382: je 0x4133b5
        pc = 0x413384; continue;
      case 0x413384:
        R.push((R.edi >>> 0)); // 413384: push edi
        R.push(0x7d1); // 413385: push 0x7d1
        R.push(0x5); // 41338a: push 5
        R.push(0x14); // 41338c: push 0x14
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 41338e: lea ecx, [esp + 0x28]
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, 0x1); // 413392: mov dword ptr [esp + 0x20], 1
        R.call(0x549f70, { n: 4, thisEcx: true, calleeClean: true }); // 41339a: call 0x549f70
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.eax) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 41339f: mov ax, word ptr [eax]
        R.push((R.ebp >>> 0)); // 4133a2: push ebp
        R.push((R.eax >>> 0)); // 4133a3: push eax
        R.ecx = ((R.esi >>> 0)) | 0; // 4133a4: mov ecx, esi
        R.m.w8(((R.esp + 0x4a0) | 0) >>> 0, 0x3); // 4133a6: mov byte ptr [esp + 0x4a0], 3
        R.call(0x931360, { n: 2, thisEcx: true, calleeClean: true }); // 4133ae: call 0x931360
        pc = 0x4133b7; continue; // 4133b3: jmp 0x4133b7
      case 0x4133b5:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4133b5: xor eax, eax
        pc = 0x4133b7; continue;
      case 0x4133b7:
        R.push(0xe); // 4133b7: push 0xe
        R.m.w32(((R.ebx + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 4133b9: mov dword ptr [ebx + 0x10], eax
        R.m.w32(((R.esp + 0x49c) | 0) >>> 0, (R.edi >>> 0)); // 4133bc: mov dword ptr [esp + 0x49c], edi
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 4133c3: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 4133c8: add esp, 4
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 4133cb: mov dword ptr [esp + 0x10], eax
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 4133cf: cmp eax, ebp
        R.m.w32(((R.esp + 0x498) | 0) >>> 0, 0x5); // 4133d1: mov dword ptr [esp + 0x498], 5
        if (R.zf) { pc = 0x4133ed; continue; } // 4133dc: je 0x4133ed
        pc = 0x4133de; continue;
      case 0x4133de:
        R.push((R.ebp >>> 0)); // 4133de: push ebp
        R.push(0x16c); // 4133df: push 0x16c
        R.ecx = ((R.eax >>> 0)) | 0; // 4133e4: mov ecx, eax
        R.call(0x931360, { n: 2, thisEcx: true, calleeClean: true }); // 4133e6: call 0x931360
        pc = 0x4133ef; continue; // 4133eb: jmp 0x4133ef
      case 0x4133ed:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4133ed: xor eax, eax
        pc = 0x4133ef; continue;
      case 0x4133ef:
        R.m.w32(((R.ebx + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 4133ef: mov dword ptr [ebx + 0xc], eax
        pc = 0x4133f2; continue;
      case 0x4133f2:
        R.ecx = (R.m.u32(((R.esp + 0x490) | 0) >>> 0)) | 0; // 4133f2: mov ecx, dword ptr [esp + 0x490]
        R.edi = (R.pop()) | 0; // 4133f9: pop edi
        R.esi = (R.pop()) | 0; // 4133fa: pop esi
        R.eax = ((R.ebx >>> 0)) | 0; // 4133fb: mov eax, ebx
        R.ebp = (R.pop()) | 0; // 4133fd: pop ebp
        R.ebx = (R.pop()) | 0; // 4133fe: pop ebx
        /* fs */ // 4133ff: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x48c, 32)) | 0; // 413406: add esp, 0x48c
        return R.ret(1); // 41340c: ret 4
      default: throw new Error(`f_413180: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
