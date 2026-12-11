// 0x70d430 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 6cd770=7tc, 6d6f70=7tc, 6eecb0=1tc, 7172d0=1tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_70d430(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x70d430;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x70d430:
        R.sub(R.m.u16(((R.esp + 0x4) | 0) >>> 0), 0x3e8, 16); // 70d430: cmp word ptr [esp + 4], 0x3e8
        R.push((R.esi >>> 0)); // 70d437: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 70d438: mov esi, ecx
        if (!R.cLE) { pc = 0x70d5fa; continue; } // 70d43a: jg 0x70d5fa
        pc = 0x70d440; continue;
      case 0x70d440:
        R.eax = (R.m.u32(((R.esi + 0x6d) | 0) >>> 0)) | 0; // 70d440: mov eax, dword ptr [esi + 0x6d]
        R.push((R.edi >>> 0)); // 70d443: push edi
        R.ecx = (((R.m.u8(((R.eax + 0x21) | 0) >>> 0)) << 24 >> 24)) | 0; // 70d444: movsx ecx, byte ptr [eax + 0x21]
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.ecx >>> 0)); // 70d448: mov dword ptr [esp + 0xc], ecx
        R.fpush(R.m.s32(((R.esp + 0xc) | 0) >>> 0)); // 70d44c: fild dword ptr [esp + 0xc]
        R.st[0] = R.st[0] + R.f32(((R.esi + 0xa5) | 0)); // 70d450: fadd dword ptr [esi + 0xa5]
        R.ftol(); // 70d456: call 0x945640
        R.push((R.eax >>> 0)); // 70d45b: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 70d45c: call 0x90cfc0
        R.push(0x14); // 70d461: push 0x14
        R.edi = ((R.eax >>> 0)) | 0; // 70d463: mov edi, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 70d465: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 70d46a: add esp, 8
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 70d46d: cmp edi, eax
        R.edi = (R.pop()) | 0; // 70d46f: pop edi
        if (!R.cL) { pc = 0x70d5fa; continue; } // 70d470: jge 0x70d5fa
        pc = 0x70d476; continue;
      case 0x70d476:
        R.push((R.ebx >>> 0)); // 70d476: push ebx
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi + 0x106) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70d477: mov bl, byte ptr [esi + 0x106]
        R.push(0x8); // 70d47d: push 8
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 70d47f: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70d484: mov cl, byte ptr [esi + 0x27]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 70d487: add esp, 4
        R.edx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 70d48a: movsx edx, bl
        R.push(0x0); // 70d48d: push 0
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 70d48f: cmp edx, eax
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70d491: mov dl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70d494: mov eax, dword ptr [esi + 0x19e]
        R.push(0xffffffff); // 70d49a: push -1
        R.push(0xffffffff); // 70d49c: push -1
        R.push((R.ecx >>> 0)); // 70d49e: push ecx
        R.push((R.edx >>> 0)); // 70d49f: push edx
        R.push((R.eax >>> 0)); // 70d4a0: push eax
        if (R.cLE) { pc = 0x70d540; continue; } // 70d4a1: jle 0x70d540
        pc = 0x70d4a7; continue;
      case 0x70d4a7:
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 70d4a7: mov ecx, dword ptr [eax + 0x8f7a]
        R.push(0x1fe3); // 70d4ad: push 0x1fe3
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 70d4b2: call 0x6d6f70
        R.push(0x2); // 70d4b7: push 2
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 70d4b9: call 0x90cfc0
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70d4be: mov bl, byte ptr [esi + 0x2b]
        R.push(0xa); // 70d4c1: push 0xa
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 70d4c3: add bl, al
        R.m.w8(((R.esi + 0x2b) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 70d4c5: mov byte ptr [esi + 0x2b], bl
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 70d4c8: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 70d4cd: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 70d4d0: test eax, eax
        if (R.zf) { pc = 0x70d500; continue; } // 70d4d2: je 0x70d500
        pc = 0x70d4d4; continue;
      case 0x70d4d4:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70d4d4: mov al, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70d4d7: mov cl, byte ptr [esi + 0x103]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70d4dd: mov dl, byte ptr [esi + 0x102]
        R.push(0x0); // 70d4e3: push 0
        R.push(0x1); // 70d4e5: push 1
        R.push(0x1); // 70d4e7: push 1
        R.push((R.eax >>> 0)); // 70d4e9: push eax
        R.push(0x3); // 70d4ea: push 3
        R.push((R.ecx >>> 0)); // 70d4ec: push ecx
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70d4ed: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.edx >>> 0)); // 70d4f3: push edx
        R.call(0x6cd770, { n: 7, thisEcx: true, calleeClean: true }); // 70d4f4: call 0x6cd770
        R.ebx = (R.pop()) | 0; // 70d4f9: pop ebx
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 70d4fa: xor eax, eax
        R.esi = (R.pop()) | 0; // 70d4fc: pop esi
        return R.ret(1); // 70d4fd: ret 4
      case 0x70d500:
        R.push(0xc8); // 70d500: push 0xc8
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 70d505: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 70d50a: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 70d50d: test eax, eax
        if (R.zf) { pc = 0x70d53d; continue; } // 70d50f: je 0x70d53d
        pc = 0x70d511; continue;
      case 0x70d511:
        R.push(0x0); // 70d511: push 0
        pc = 0x70d513; continue;
      case 0x70d513:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70d513: mov al, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70d516: mov cl, byte ptr [esi + 0x103]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70d51c: mov dl, byte ptr [esi + 0x102]
        R.push(0x1); // 70d522: push 1
        R.push(0x0); // 70d524: push 0
        R.push((R.eax >>> 0)); // 70d526: push eax
        R.push(0x3); // 70d527: push 3
        R.push((R.ecx >>> 0)); // 70d529: push ecx
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70d52a: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.edx >>> 0)); // 70d530: push edx
        R.call(0x6cd770, { n: 7, thisEcx: true, calleeClean: true }); // 70d531: call 0x6cd770
        R.ebx = (R.pop()) | 0; // 70d536: pop ebx
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 70d537: xor eax, eax
        R.esi = (R.pop()) | 0; // 70d539: pop esi
        return R.ret(1); // 70d53a: ret 4
      case 0x70d53d:
        R.push((R.esi >>> 0)); // 70d53d: push esi
        pc = 0x70d513; continue; // 70d53e: jmp 0x70d513
      case 0x70d540:
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 70d540: mov ecx, dword ptr [eax + 0x8f7a]
        R.push(0x216f); // 70d546: push 0x216f
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 70d54b: call 0x6d6f70
        R.push(0x3); // 70d550: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 70d552: call 0x90cfc0
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70d557: mov bl, byte ptr [esi + 0x2b]
        R.push(0xa); // 70d55a: push 0xa
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 70d55c: add bl, al
        R.m.w8(((R.esi + 0x2b) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 70d55e: mov byte ptr [esi + 0x2b], bl
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 70d561: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 70d566: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 70d569: test eax, eax
        if (R.zf) { pc = 0x70d575; continue; } // 70d56b: je 0x70d575
        pc = 0x70d56d; continue;
      case 0x70d56d:
        R.push(0x0); // 70d56d: push 0
        R.push(0x1); // 70d56f: push 1
        R.push(0x1); // 70d571: push 1
        pc = 0x70d58f; continue; // 70d573: jmp 0x70d58f
      case 0x70d575:
        R.push(0xc8); // 70d575: push 0xc8
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 70d57a: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 70d57f: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 70d582: test eax, eax
        if (R.zf) { pc = 0x70d58a; continue; } // 70d584: je 0x70d58a
        pc = 0x70d586; continue;
      case 0x70d586:
        R.push(0x0); // 70d586: push 0
        pc = 0x70d58b; continue; // 70d588: jmp 0x70d58b
      case 0x70d58a:
        R.push((R.esi >>> 0)); // 70d58a: push esi
        pc = 0x70d58b; continue;
      case 0x70d58b:
        R.push(0x1); // 70d58b: push 1
        R.push(0x0); // 70d58d: push 0
        pc = 0x70d58f; continue;
      case 0x70d58f:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70d58f: mov al, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70d592: mov cl, byte ptr [esi + 0x103]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70d598: mov dl, byte ptr [esi + 0x102]
        R.push((R.eax >>> 0)); // 70d59e: push eax
        R.push(0x1); // 70d59f: push 1
        R.push((R.ecx >>> 0)); // 70d5a1: push ecx
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70d5a2: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.edx >>> 0)); // 70d5a8: push edx
        R.call(0x6cd770, { n: 7, thisEcx: true, calleeClean: true }); // 70d5a9: call 0x6cd770
        R.eax = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 70d5ae: mov eax, dword ptr [esi + 0x69]
        R.m.w16(((R.esi + 0x35) | 0) >>> 0, R.add(R.m.u16(((R.esi + 0x35) | 0) >>> 0), 0xff06, 16)); // 70d5b1: add word ptr [esi + 0x35], 0xff06
        R.eax = (((R.m.u8(((R.eax + 0x5a) | 0) >>> 0)) << 24 >> 24)) | 0; // 70d5b7: movsx eax, byte ptr [eax + 0x5a]
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 70d5bb: lea eax, [eax + eax*2]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 70d5be: lea ecx, [eax + eax*4]
        R.edx = (((R.ecx + R.ecx + 0x14) | 0)) | 0; // 70d5c1: lea edx, [ecx + ecx + 0x14]
        R.push((R.edx >>> 0)); // 70d5c5: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 70d5c6: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 70d5cb: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 70d5ce: test eax, eax
        if (!R.zf) { pc = 0x70d5f3; continue; } // 70d5d0: jne 0x70d5f3
        pc = 0x70d5d2; continue;
      case 0x70d5d2:
        R.push(0x3); // 70d5d2: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 70d5d4: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 70d5d9: add esp, 4
        R.ecx = ((R.esi >>> 0)) | 0; // 70d5dc: mov ecx, esi
        R.eax = ((R.eax & 0xffffff00) | (((R.neg(((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 70d5de: neg al
        R.push((R.eax >>> 0)); // 70d5e0: push eax
        R.call(0x7172d0, { n: 1, thisEcx: true, calleeClean: true }); // 70d5e1: call 0x7172d0
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 70d5e6: test al, al
        if (R.zf) { pc = 0x70d5f3; continue; } // 70d5e8: je 0x70d5f3
        pc = 0x70d5ea; continue;
      case 0x70d5ea:
        R.push(0x0); // 70d5ea: push 0
        R.ecx = ((R.esi >>> 0)) | 0; // 70d5ec: mov ecx, esi
        R.call(0x6eecb0, { n: 1, thisEcx: true, calleeClean: true }); // 70d5ee: call 0x6eecb0
        pc = 0x70d5f3; continue;
      case 0x70d5f3:
        R.ebx = (R.pop()) | 0; // 70d5f3: pop ebx
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 70d5f4: xor eax, eax
        R.esi = (R.pop()) | 0; // 70d5f6: pop esi
        return R.ret(1); // 70d5f7: ret 4
      case 0x70d5fa:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70d5fa: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70d5fd: mov dl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70d600: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70d606: push 0
        R.push(0xffffffff); // 70d608: push -1
        R.push(0xffffffff); // 70d60a: push -1
        R.push((R.ecx >>> 0)); // 70d60c: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 70d60d: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.edx >>> 0)); // 70d613: push edx
        R.push((R.eax >>> 0)); // 70d614: push eax
        R.push(0x1fe2); // 70d615: push 0x1fe2
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 70d61a: call 0x6d6f70
        R.eax = (0x1) | 0; // 70d61f: mov eax, 1
        R.esi = (R.pop()) | 0; // 70d624: pop esi
        return R.ret(1); // 70d625: ret 4
      default: throw new Error(`f_70d430: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
