// 0x713fc0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5b5270=1tc, 5b57c0=1tc, 5e8290=9, 6bce80=4tc, 6c2a40=3tc, 6c2be0=4tc, 6c38c0=1tc, 6c4130=1tc, 6c4180=2tc, 6cb700=3tc, 6cb930=2c, 6cd5f0=1tc, 6cfda0=1tc, 6f09f0=5tc, 6f46b0=2tc, 6f5b80=1tc, 715f50=1tc, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_713fc0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x713fc0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x713fc0:
        R.esp = (R.sub((R.esp >>> 0), 0x224, 32)) | 0; // 713fc0: sub esp, 0x224
        R.push((R.ebx >>> 0)); // 713fc6: push ebx
        R.push((R.esi >>> 0)); // 713fc7: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 713fc8: mov esi, ecx
        R.push((R.edi >>> 0)); // 713fca: push edi
        R.m.w8(((R.esp + 0x27) | 0) >>> 0, 0x0); // 713fcb: mov byte ptr [esp + 0x27], 0
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 713fd0: mov al, byte ptr [esi + 0x19]
        R.push((R.eax >>> 0)); // 713fd3: push eax
        R.eax = (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) << 24 >> 24)) | 0; // 713fd4: movsx eax, byte ptr [esi + 0x27]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 713fd8: lea ecx, [eax + eax*4]
        R.ecx = (R.shl((R.ecx >>> 0), 0x5, 32)) | 0; // 713fdb: shl ecx, 5
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 713fde: sub ecx, eax
        R.ecx = (((R.eax + R.ecx * 4) | 0)) | 0; // 713fe0: lea ecx, [eax + ecx*4]
        R.edx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 713fe3: lea edx, [ecx + ecx*4]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 713fe6: mov ecx, dword ptr [esi + 0x19e]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 713fec: lea eax, [eax + edx*2]
        R.ecx = (((R.eax + R.ecx + 0x91e2) | 0)) | 0; // 713fef: lea ecx, [eax + ecx + 0x91e2]
        R.call(0x5b57c0, { n: 1, thisEcx: true, calleeClean: true }); // 713ff6: call 0x5b57c0
        R.logic(((R.eax >>> 0) & 0xff) & 0x4, 8); // 713ffb: test al, 4
        if (R.zf) { pc = 0x714004; continue; } // 713ffd: je 0x714004
        pc = 0x713fff; continue;
      case 0x713fff:
        R.m.w8(((R.esp + 0x27) | 0) >>> 0, 0x1); // 713fff: mov byte ptr [esp + 0x27], 1
        pc = 0x714004; continue;
      case 0x714004:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 714004: mov ecx, dword ptr [esi + 0x19e]
        R.m.w16(((R.esi + 0x198) | 0) >>> 0, 0xffff); // 71400a: mov word ptr [esi + 0x198], 0xffff
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x8ea9) | 0) >>> 0)) & 0xff) << 0)) | 0; // 714013: mov al, byte ptr [ecx + 0x8ea9]
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 714019: cmp al, 0xff
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x8eae) | 0) >>> 0)) & 0xff) << 0)) | 0; // 71401b: mov al, byte ptr [ecx + 0x8eae]
        if (!R.zf) { pc = 0x71405d; continue; } // 714021: jne 0x71405d
        pc = 0x714023; continue;
      case 0x714023:
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 714023: cmp al, 0xff
        if (R.zf) { pc = 0x714065; continue; } // 714025: je 0x714065
        pc = 0x714027; continue;
      case 0x714027:
        R.edx = (((R.esp + 0x18) | 0)) | 0; // 714027: lea edx, [esp + 0x18]
        R.eax = (((R.esp + 0x14) | 0)) | 0; // 71402b: lea eax, [esp + 0x14]
        R.push((R.edx >>> 0)); // 71402f: push edx
        R.push((R.eax >>> 0)); // 714030: push eax
        R.push((R.esi >>> 0)); // 714031: push esi
        R.call(0x6c2a40, { n: 3, thisEcx: true, calleeClean: true }); // 714032: call 0x6c2a40
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 714037: mov ecx, dword ptr [esp + 0x18]
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 71403b: mov edx, dword ptr [esp + 0x14]
        R.push((R.ecx >>> 0)); // 71403f: push ecx
        R.push((R.edx >>> 0)); // 714040: push edx
        R.ecx = ((R.esi >>> 0)) | 0; // 714041: mov ecx, esi
        R.m.w16(((R.esi + 0x198) | 0) >>> 0, 0x68); // 714043: mov word ptr [esi + 0x198], 0x68
        R.call(0x6f46b0, { n: 2, thisEcx: true, calleeClean: true }); // 71404c: call 0x6f46b0
        R.edi = (R.pop()) | 0; // 714051: pop edi
        R.esi = (R.pop()) | 0; // 714052: pop esi
        R.ebx = (R.pop()) | 0; // 714053: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x224, 32)) | 0; // 714054: add esp, 0x224
        return R.ret(1); // 71405a: ret 4
      case 0x71405d:
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 71405d: cmp al, 0xff
        if (!R.zf) { pc = 0x714100; continue; } // 71405f: jne 0x714100
        pc = 0x714065; continue;
      case 0x714065:
        R.sub(R.m.u32(((R.ecx + 0xf57a) | 0) >>> 0), (R.esi >>> 0), 32); // 714065: cmp dword ptr [ecx + 0xf57a], esi
        if (!R.zf) { pc = 0x7140a3; continue; } // 71406b: jne 0x7140a3
        pc = 0x71406d; continue;
      case 0x71406d:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi + 0x107) | 0) >>> 0)) & 0xff) << 0)) | 0; // 71406d: mov bl, byte ptr [esi + 0x107]
        R.push(0x14); // 714073: push 0x14
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 714075: call 0x90cfc0
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 71407a: movsx ecx, bl
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 71407d: add esp, 4
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 714080: add eax, ecx
        if (R.zf) { pc = 0x7140a3; continue; } // 714082: je 0x7140a3
        pc = 0x714084; continue;
      case 0x714084:
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 714084: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 71408a: push 0
        R.push(0x0); // 71408c: push 0
        R.push(0x100); // 71408e: push 0x100
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x8ea8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 714093: mov dl, byte ptr [eax + 0x8ea8]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + 0x8ea7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 714099: mov al, byte ptr [eax + 0x8ea7]
        R.push((R.edx >>> 0)); // 71409f: push edx
        R.push((R.eax >>> 0)); // 7140a0: push eax
        pc = 0x7140e4; continue; // 7140a1: jmp 0x7140e4
      case 0x7140a3:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 7140a3: mov ecx, dword ptr [esi + 0x19e]
        R.eax = (R.m.u32(((R.ecx + 0xf57a) | 0) >>> 0)) | 0; // 7140a9: mov eax, dword ptr [ecx + 0xf57a]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7140af: test eax, eax
        if (!R.zf) { pc = 0x714100; continue; } // 7140b1: jne 0x714100
        pc = 0x7140b3; continue;
      case 0x7140b3:
        R.push((R.esi >>> 0)); // 7140b3: push esi
        R.call(0x6cfda0, { n: 1, thisEcx: true, calleeClean: true }); // 7140b4: call 0x6cfda0
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 7140b9: test al, al
        if (R.zf) { pc = 0x714100; continue; } // 7140bb: je 0x714100
        pc = 0x7140bd; continue;
      case 0x7140bd:
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 7140bd: mov eax, dword ptr [esi + 0x19e]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x1c5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7140c3: mov cl, byte ptr [eax + 0x1c5]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 7140c9: test cl, cl
        if (!R.zf) { pc = 0x714100; continue; } // 7140cb: jne 0x714100
        pc = 0x7140cd; continue;
      case 0x7140cd:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x8ea8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7140cd: mov cl, byte ptr [eax + 0x8ea8]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x8ea7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7140d3: mov dl, byte ptr [eax + 0x8ea7]
        R.push(0x0); // 7140d9: push 0
        R.push(0x0); // 7140db: push 0
        R.push(0x100); // 7140dd: push 0x100
        R.push((R.ecx >>> 0)); // 7140e2: push ecx
        R.push((R.edx >>> 0)); // 7140e3: push edx
        pc = 0x7140e4; continue;
      case 0x7140e4:
        R.ecx = ((R.esi >>> 0)) | 0; // 7140e4: mov ecx, esi
        R.call(0x6f09f0, { n: 5, thisEcx: true, calleeClean: true }); // 7140e6: call 0x6f09f0
        R.m.w16(((R.esi + 0x198) | 0) >>> 0, 0x100); // 7140eb: mov word ptr [esi + 0x198], 0x100
        R.edi = (R.pop()) | 0; // 7140f4: pop edi
        R.esi = (R.pop()) | 0; // 7140f5: pop esi
        R.ebx = (R.pop()) | 0; // 7140f6: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x224, 32)) | 0; // 7140f7: add esp, 0x224
        return R.ret(1); // 7140fd: ret 4
      case 0x714100:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 714100: mov bl, byte ptr [esi + 0x27]
        R.sub(((R.ebx >>> 0) & 0xff), 0x1, 8); // 714103: cmp bl, 1
        if (!R.zf) { pc = 0x714112; continue; } // 714106: jne 0x714112
        pc = 0x714108; continue;
      case 0x714108:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 714108: mov al, byte ptr [esi + 0x103]
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 71410e: cmp al, 3
        if (R.cL) { pc = 0x714128; continue; } // 714110: jl 0x714128
        pc = 0x714112; continue;
      case 0x714112:
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 714112: test bl, bl
        if (!R.zf) { pc = 0x71424e; continue; } // 714114: jne 0x71424e
        pc = 0x71411a; continue;
      case 0x71411a:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 71411a: mov al, byte ptr [esi + 0x103]
        R.sub(((R.eax >>> 0) & 0xff), 0x8, 8); // 714120: cmp al, 8
        if (R.cLE) { pc = 0x71424e; continue; } // 714122: jle 0x71424e
        pc = 0x714128; continue;
      case 0x714128:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 714128: mov cl, byte ptr [esi + 0x102]
        R.sub(((R.ecx >>> 0) & 0xff), 0x2, 8); // 71412e: cmp cl, 2
        if (R.cL) { pc = 0x714138; continue; } // 714131: jl 0x714138
        pc = 0x714133; continue;
      case 0x714133:
        R.sub(((R.ecx >>> 0) & 0xff), 0x6, 8); // 714133: cmp cl, 6
        if (R.cLE) { pc = 0x714187; continue; } // 714136: jle 0x714187
        pc = 0x714138; continue;
      case 0x714138:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 714138: mov ecx, dword ptr [esi + 0x19e]
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 71413e: movsx eax, al
        R.edx = (((R.m.u8(((R.ecx + 0x8ea8) | 0) >>> 0)) << 24 >> 24)) | 0; // 714141: movsx edx, byte ptr [ecx + 0x8ea8]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 714148: sub eax, edx
        R.edx = R.eax < 0 ? -1 : 0; // 71414a: cdq 
        R.eax = (R.logic((R.eax >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 71414b: xor eax, edx
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 71414d: sub eax, edx
        R.ecx = (((R.m.u8(((R.ecx + 0x8ea7) | 0) >>> 0)) << 24 >> 24)) | 0; // 71414f: movsx ecx, byte ptr [ecx + 0x8ea7]
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 714156: movsx eax, al
        R.edi = (((R.eax + R.eax * 8) | 0)) | 0; // 714159: lea edi, [eax + eax*8]
        R.eax = (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) << 24 >> 24)) | 0; // 71415c: movsx eax, byte ptr [esi + 0x102]
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 714163: sub eax, ecx
        R.edx = R.eax < 0 ? -1 : 0; // 714165: cdq 
        R.eax = (R.logic((R.eax >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 714166: xor eax, edx
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 714168: sub eax, edx
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 71416a: movsx edx, al
        R.edi = (R.add((R.edi >>> 0), (R.edx >>> 0), 32)) | 0; // 71416d: add edi, edx
        R.fpush(R.f32(((R.edi * 4 + 0xa15e44) | 0))); // 71416f: fld dword ptr [edi*4 + 0xa15e44]
        R.fcom(R.st[0], 2.0); R.fpop(); // 714176: fcomp qword ptr [0x968950]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 71417c: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 71417e: test ah, 0x41
        if (!R.zf) { pc = 0x71424e; continue; } // 714181: jne 0x71424e
        pc = 0x714187; continue;
      case 0x714187:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 714187: mov ecx, dword ptr [esi + 0x19e]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi + 0x107) | 0) >>> 0)) & 0xff) << 0)) | 0; // 71418d: mov bl, byte ptr [esi + 0x107]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 714193: test ecx, ecx
        if (R.zf) { pc = 0x71419f; continue; } // 714195: je 0x71419f
        pc = 0x714197; continue;
      case 0x714197:
        R.push((R.esi >>> 0)); // 714197: push esi
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 714198: call 0x6c38c0
        pc = 0x7141a1; continue; // 71419d: jmp 0x7141a1
      case 0x71419f:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 71419f: xor eax, eax
        pc = 0x7141a1; continue;
      case 0x7141a1:
        R.ecx = (((R.m.u16(((R.esi + 0x35) | 0) >>> 0)) << 16 >> 16)) | 0; // 7141a1: movsx ecx, word ptr [esi + 0x35]
        R.edx = (((R.m.u8(((R.esi + 0x101) | 0) >>> 0)) << 24 >> 24)) | 0; // 7141a5: movsx edx, byte ptr [esi + 0x101]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 7141ac: mov dword ptr [esp + 0x10], ecx
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0x40, 8)) & 0xff) << 0)) | 0; // 7141b0: and al, 0x40
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 7141b2: fild dword ptr [esp + 0x10]
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 7141b6: movsx ecx, bl
        R.st[0] = R.st[0] * 0.0002; // 7141b9: fmul qword ptr [0x96a600]
        { const p = BigInt((((R.ecx >>> 0)) | 0)) * BigInt((((R.edx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.edx = (Number(BigInt.asIntN(32, p))) | 0; } // 7141bf: imul edx, ecx
        R.st[0] = 2.5 - R.st[0]; // 7141c2: fsubr qword ptr [0x968e18]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edx >>> 0)); // 7141c8: mov dword ptr [esp + 0x10], edx
        R.st[0] = R.st[0] * R.m.s32(((R.esp + 0x10) | 0) >>> 0); // 7141cc: fimul dword ptr [esp + 0x10]
        R.eax = ((R.eax & 0xffffff00) | (((R.neg(((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 7141d0: neg al
        R.eax = (R.sub((R.eax >>> 0), (R.eax >>> 0), 32, R.cf ? 1 : 0)) | 0; // 7141d2: sbb eax, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xe2, 8)) & 0xff) << 0)) | 0; // 7141d4: and al, 0xe2
        R.eax = (R.add((R.eax >>> 0), 0x32, 32)) | 0; // 7141d6: add eax, 0x32
        R.push((R.eax >>> 0)); // 7141d9: push eax
        R.m.wf32(((R.esp + 0x2c) | 0) >>> 0, R.st[0]); R.fpop(); // 7141da: fstp dword ptr [esp + 0x2c]
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7141de: call 0x90cfc0
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 7141e3: mov dword ptr [esp + 0x14], eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7141e7: add esp, 4
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 7141ea: fild dword ptr [esp + 0x10]
        R.fcom(R.st[0], R.f32(((R.esp + 0x28) | 0))); R.fpop(); // 7141ee: fcomp dword ptr [esp + 0x28]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 7141f2: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 7141f4: test ah, 1
        if (R.zf) { pc = 0x7143a7; continue; } // 7141f7: je 0x7143a7
        pc = 0x7141fd; continue;
      case 0x7141fd:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 7141fd: mov ecx, dword ptr [esi + 0x19e]
        R.edx = (((R.esp + 0x18) | 0)) | 0; // 714203: lea edx, [esp + 0x18]
        R.push(0x4); // 714207: push 4
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 714209: lea eax, [esp + 0x18]
        R.push((R.edx >>> 0)); // 71420d: push edx
        R.push((R.eax >>> 0)); // 71420e: push eax
        R.push((R.esi >>> 0)); // 71420f: push esi
        R.call(0x6bce80, { n: 4, thisEcx: true, calleeClean: true }); // 714210: call 0x6bce80
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 714215: test al, al
        if (R.zf) { pc = 0x7143a7; continue; } // 714217: je 0x7143a7
        pc = 0x71421d; continue;
      case 0x71421d:
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 71421d: mov ecx, dword ptr [esp + 0x18]
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 714221: mov edx, dword ptr [esp + 0x14]
        R.m.w16(((R.esi + 0x35) | 0) >>> 0, R.add(R.m.u16(((R.esi + 0x35) | 0) >>> 0), 0x7, 16)); // 714225: add word ptr [esi + 0x35], 7
        R.push(0x0); // 71422a: push 0
        R.push(0x0); // 71422c: push 0
        R.push(0xffffffff); // 71422e: push -1
        R.push((R.ecx >>> 0)); // 714230: push ecx
        R.push((R.edx >>> 0)); // 714231: push edx
        R.ecx = ((R.esi >>> 0)) | 0; // 714232: mov ecx, esi
        R.m.w16(((R.esi + 0x198) | 0) >>> 0, 0x6a); // 714234: mov word ptr [esi + 0x198], 0x6a
        R.call(0x6f09f0, { n: 5, thisEcx: true, calleeClean: true }); // 71423d: call 0x6f09f0
        R.edi = (R.pop()) | 0; // 714242: pop edi
        R.esi = (R.pop()) | 0; // 714243: pop esi
        R.ebx = (R.pop()) | 0; // 714244: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x224, 32)) | 0; // 714245: add esp, 0x224
        return R.ret(1); // 71424b: ret 4
      case 0x71424e:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 71424e: mov al, byte ptr [esi + 0x19]
        R.push((R.eax >>> 0)); // 714251: push eax
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 714252: movsx eax, bl
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 714255: lea ecx, [eax + eax*4]
        R.ecx = (R.shl((R.ecx >>> 0), 0x5, 32)) | 0; // 714258: shl ecx, 5
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 71425b: sub ecx, eax
        R.ecx = (((R.eax + R.ecx * 4) | 0)) | 0; // 71425d: lea ecx, [eax + ecx*4]
        R.edx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 714260: lea edx, [ecx + ecx*4]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 714263: mov ecx, dword ptr [esi + 0x19e]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 714269: lea eax, [eax + edx*2]
        R.ecx = (((R.eax + R.ecx + 0x91e2) | 0)) | 0; // 71426c: lea ecx, [eax + ecx + 0x91e2]
        R.call(0x5b5270, { n: 1, thisEcx: true, calleeClean: true }); // 714273: call 0x5b5270
        R.eax = (R.logic((R.eax >>> 0) & 0x200000, 32)) | 0; // 714278: and eax, 0x200000
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 71427d: xor ecx, ecx
        R.eax = (R.logic((R.eax >>> 0) | (R.ecx >>> 0), 32)) | 0; // 71427f: or eax, ecx
        if (R.zf) { pc = 0x7142e8; continue; } // 714281: je 0x7142e8
        pc = 0x714283; continue;
      case 0x714283:
        R.edx = (R.m.u32(((R.esi + 0x6d) | 0) >>> 0)) | 0; // 714283: mov edx, dword ptr [esi + 0x6d]
        R.eax = (((R.m.u8(((R.edx + 0x1a) | 0) >>> 0)) << 24 >> 24)) | 0; // 714286: movsx eax, byte ptr [edx + 0x1a]
        R.push((R.eax >>> 0)); // 71428a: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 71428b: call 0x90cfc0
        R.push(0x5); // 714290: push 5
        R.edi = ((R.eax >>> 0)) | 0; // 714292: mov edi, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 714294: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 714299: add esp, 8
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 71429c: cmp edi, eax
        if (R.cL) { pc = 0x7142e8; continue; } // 71429e: jl 0x7142e8
        pc = 0x7142a0; continue;
      case 0x7142a0:
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 7142a0: lea ecx, [esp + 0x18]
        R.push(0xc); // 7142a4: push 0xc
        R.edx = (((R.esp + 0x18) | 0)) | 0; // 7142a6: lea edx, [esp + 0x18]
        R.push((R.ecx >>> 0)); // 7142aa: push ecx
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 7142ab: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.edx >>> 0)); // 7142b1: push edx
        R.push((R.esi >>> 0)); // 7142b2: push esi
        R.call(0x6bce80, { n: 4, thisEcx: true, calleeClean: true }); // 7142b3: call 0x6bce80
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 7142b8: test al, al
        if (R.zf) { pc = 0x7142e8; continue; } // 7142ba: je 0x7142e8
        pc = 0x7142bc; continue;
      case 0x7142bc:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 7142bc: mov eax, dword ptr [esp + 0x18]
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 7142c0: mov ecx, dword ptr [esp + 0x14]
        R.push(0x0); // 7142c4: push 0
        R.push(0x0); // 7142c6: push 0
        R.push(0xffffffff); // 7142c8: push -1
        R.push((R.eax >>> 0)); // 7142ca: push eax
        R.push((R.ecx >>> 0)); // 7142cb: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 7142cc: mov ecx, esi
        R.m.w16(((R.esi + 0x198) | 0) >>> 0, 0x6a); // 7142ce: mov word ptr [esi + 0x198], 0x6a
        R.call(0x6f09f0, { n: 5, thisEcx: true, calleeClean: true }); // 7142d7: call 0x6f09f0
        R.edi = (R.pop()) | 0; // 7142dc: pop edi
        R.esi = (R.pop()) | 0; // 7142dd: pop esi
        R.ebx = (R.pop()) | 0; // 7142de: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x224, 32)) | 0; // 7142df: add esp, 0x224
        return R.ret(1); // 7142e5: ret 4
      case 0x7142e8:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 7142e8: mov ecx, dword ptr [esi + 0x19e]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi + 0x107) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7142ee: mov bl, byte ptr [esi + 0x107]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 7142f4: test ecx, ecx
        if (R.zf) { pc = 0x714300; continue; } // 7142f6: je 0x714300
        pc = 0x7142f8; continue;
      case 0x7142f8:
        R.push((R.esi >>> 0)); // 7142f8: push esi
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 7142f9: call 0x6c38c0
        pc = 0x714302; continue; // 7142fe: jmp 0x714302
      case 0x714300:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 714300: xor eax, eax
        pc = 0x714302; continue;
      case 0x714302:
        R.edx = (((R.m.u16(((R.esi + 0x35) | 0) >>> 0)) << 16 >> 16)) | 0; // 714302: movsx edx, word ptr [esi + 0x35]
        R.ecx = (((R.m.u8(((R.esi + 0x101) | 0) >>> 0)) << 24 >> 24)) | 0; // 714306: movsx ecx, byte ptr [esi + 0x101]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edx >>> 0)); // 71430d: mov dword ptr [esp + 0x10], edx
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0x40, 8)) & 0xff) << 0)) | 0; // 714311: and al, 0x40
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 714313: fild dword ptr [esp + 0x10]
        R.edx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 714317: movsx edx, bl
        R.st[0] = R.st[0] * 0.0002; // 71431a: fmul qword ptr [0x96a600]
        { const p = BigInt((((R.edx >>> 0)) | 0)) * BigInt((((R.ecx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.ecx = (Number(BigInt.asIntN(32, p))) | 0; } // 714320: imul ecx, edx
        R.st[0] = 2.5 - R.st[0]; // 714323: fsubr qword ptr [0x968e18]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 714329: mov dword ptr [esp + 0x10], ecx
        R.st[0] = R.st[0] * R.m.s32(((R.esp + 0x10) | 0) >>> 0); // 71432d: fimul dword ptr [esp + 0x10]
        R.eax = ((R.eax & 0xffffff00) | (((R.neg(((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 714331: neg al
        R.eax = (R.sub((R.eax >>> 0), (R.eax >>> 0), 32, R.cf ? 1 : 0)) | 0; // 714333: sbb eax, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xe2, 8)) & 0xff) << 0)) | 0; // 714335: and al, 0xe2
        R.eax = (R.add((R.eax >>> 0), 0x32, 32)) | 0; // 714337: add eax, 0x32
        R.push((R.eax >>> 0)); // 71433a: push eax
        R.m.wf32(((R.esp + 0x2c) | 0) >>> 0, R.st[0]); R.fpop(); // 71433b: fstp dword ptr [esp + 0x2c]
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 71433f: call 0x90cfc0
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 714344: mov dword ptr [esp + 0x14], eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 714348: add esp, 4
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 71434b: fild dword ptr [esp + 0x10]
        R.fcom(R.st[0], R.f32(((R.esp + 0x28) | 0))); R.fpop(); // 71434f: fcomp dword ptr [esp + 0x28]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 714353: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 714355: test ah, 1
        if (R.zf) { pc = 0x7143a7; continue; } // 714358: je 0x7143a7
        pc = 0x71435a; continue;
      case 0x71435a:
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 71435a: lea eax, [esp + 0x18]
        R.push(0x4); // 71435e: push 4
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 714360: lea ecx, [esp + 0x18]
        R.push((R.eax >>> 0)); // 714364: push eax
        R.push((R.ecx >>> 0)); // 714365: push ecx
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 714366: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.esi >>> 0)); // 71436c: push esi
        R.call(0x6bce80, { n: 4, thisEcx: true, calleeClean: true }); // 71436d: call 0x6bce80
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 714372: test al, al
        if (R.zf) { pc = 0x7143a7; continue; } // 714374: je 0x7143a7
        pc = 0x714376; continue;
      case 0x714376:
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 714376: mov edx, dword ptr [esp + 0x18]
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 71437a: mov eax, dword ptr [esp + 0x14]
        R.m.w16(((R.esi + 0x35) | 0) >>> 0, R.add(R.m.u16(((R.esi + 0x35) | 0) >>> 0), 0x7, 16)); // 71437e: add word ptr [esi + 0x35], 7
        R.push(0x0); // 714383: push 0
        R.push(0x0); // 714385: push 0
        R.push(0xffffffff); // 714387: push -1
        R.push((R.edx >>> 0)); // 714389: push edx
        R.push((R.eax >>> 0)); // 71438a: push eax
        R.ecx = ((R.esi >>> 0)) | 0; // 71438b: mov ecx, esi
        R.m.w16(((R.esi + 0x198) | 0) >>> 0, 0x6a); // 71438d: mov word ptr [esi + 0x198], 0x6a
        R.call(0x6f09f0, { n: 5, thisEcx: true, calleeClean: true }); // 714396: call 0x6f09f0
        R.edi = (R.pop()) | 0; // 71439b: pop edi
        R.esi = (R.pop()) | 0; // 71439c: pop esi
        R.ebx = (R.pop()) | 0; // 71439d: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x224, 32)) | 0; // 71439e: add esp, 0x224
        return R.ret(1); // 7143a4: ret 4
      case 0x7143a7:
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 7143a7: lea ecx, [esp + 0x1c]
        R.push(0x1); // 7143ab: push 1
        R.edx = (((R.esp + 0x24) | 0)) | 0; // 7143ad: lea edx, [esp + 0x24]
        R.push((R.ecx >>> 0)); // 7143b1: push ecx
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 7143b2: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.edx >>> 0)); // 7143b8: push edx
        R.push((R.esi >>> 0)); // 7143b9: push esi
        R.call(0x6c2be0, { n: 4, thisEcx: true, calleeClean: true }); // 7143ba: call 0x6c2be0
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 7143bf: mov eax, dword ptr [esp + 0x20]
        R.ecx = ((R.esi >>> 0)) | 0; // 7143c3: mov ecx, esi
        R.push((R.eax >>> 0)); // 7143c5: push eax
        R.call(0x715f50, { n: 1, thisEcx: true, calleeClean: true }); // 7143c6: call 0x715f50
        R.m.w8(((R.esp + 0x20) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 7143cb: mov byte ptr [esp + 0x20], al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7143cf: mov cl, byte ptr [esi + 0x19]
        R.eax = (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) << 24 >> 24)) | 0; // 7143d2: movsx eax, byte ptr [esi + 0x27]
        R.push((R.ecx >>> 0)); // 7143d6: push ecx
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 7143d7: lea edx, [eax + eax*4]
        R.edx = (R.shl((R.edx >>> 0), 0x5, 32)) | 0; // 7143da: shl edx, 5
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 7143dd: sub edx, eax
        R.ecx = (((R.eax + R.edx * 4) | 0)) | 0; // 7143df: lea ecx, [eax + edx*4]
        R.ecx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 7143e2: lea ecx, [ecx + ecx*4]
        R.edx = (((R.eax + R.ecx * 2) | 0)) | 0; // 7143e5: lea edx, [eax + ecx*2]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 7143e8: mov eax, dword ptr [esi + 0x19e]
        R.ecx = (((R.edx + R.eax + 0x91e2) | 0)) | 0; // 7143ee: lea ecx, [edx + eax + 0x91e2]
        R.call(0x5b5270, { n: 1, thisEcx: true, calleeClean: true }); // 7143f5: call 0x5b5270
        R.edx = (R.logic((R.edx >>> 0) & 0x4, 32)) | 0; // 7143fa: and edx, 4
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 7143fd: xor eax, eax
        R.eax = (R.logic((R.eax >>> 0) | (R.edx >>> 0), 32)) | 0; // 7143ff: or eax, edx
        if (R.zf) { pc = 0x714643; continue; } // 714401: je 0x714643
        pc = 0x714407; continue;
      case 0x714407:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 714407: mov al, byte ptr [esi + 0x27]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 71440a: mov ecx, dword ptr [esi + 0x19e]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 714410: test al, al
        if (!R.zf) { pc = 0x714542; continue; } // 714412: jne 0x714542
        pc = 0x714418; continue;
      case 0x714418:
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 714418: test ecx, ecx
        if (R.zf) { pc = 0x714424; continue; } // 71441a: je 0x714424
        pc = 0x71441c; continue;
      case 0x71441c:
        R.push((R.esi >>> 0)); // 71441c: push esi
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 71441d: call 0x6c38c0
        pc = 0x714426; continue; // 714422: jmp 0x714426
      case 0x714424:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 714424: xor eax, eax
        pc = 0x714426; continue;
      case 0x714426:
        R.logic(((R.eax >>> 0) & 0xff) & 0x80, 8); // 714426: test al, 0x80
        if (R.zf) { pc = 0x7144a7; continue; } // 714428: je 0x7144a7
        pc = 0x71442a; continue;
      case 0x71442a:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 71442a: mov ecx, dword ptr [esi + 0x19e]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 714430: test ecx, ecx
        if (R.zf) { pc = 0x71443c; continue; } // 714432: je 0x71443c
        pc = 0x714434; continue;
      case 0x714434:
        R.push((R.esi >>> 0)); // 714434: push esi
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 714435: call 0x6c38c0
        pc = 0x71443e; continue; // 71443a: jmp 0x71443e
      case 0x71443c:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 71443c: xor eax, eax
        pc = 0x71443e; continue;
      case 0x71443e:
        R.logic(((R.eax >>> 0) & 0xff) & 0x78, 8); // 71443e: test al, 0x78
        if (R.zf) { pc = 0x7144a7; continue; } // 714440: je 0x7144a7
        pc = 0x714442; continue;
      case 0x714442:
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 714442: mov eax, dword ptr [esi + 0x19e]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 714448: mov dl, byte ptr [esi + 0x27]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 71444b: test dl, dl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x8ea8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 71444d: mov cl, byte ptr [eax + 0x8ea8]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + 0x8ea7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 714453: mov al, byte ptr [eax + 0x8ea7]
        if (!R.zf) { pc = 0x714477; continue; } // 714459: jne 0x714477
        pc = 0x71445b; continue;
      case 0x71445b:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 71445b: cmp al, 2
        if (R.cL) { pc = 0x714490; continue; } // 71445d: jl 0x714490
        pc = 0x71445f; continue;
      case 0x71445f:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 71445f: cmp al, 6
        if (!R.cLE) { pc = 0x714643; continue; } // 714461: jg 0x714643
        pc = 0x714467; continue;
      case 0x714467:
        R.sub(((R.ecx >>> 0) & 0xff), 0xa, 8); // 714467: cmp cl, 0xa
        if (R.cL) { pc = 0x714490; continue; } // 71446a: jl 0x714490
        pc = 0x71446c; continue;
      case 0x71446c:
        R.sub(((R.ecx >>> 0) & 0xff), 0xb, 8); // 71446c: cmp cl, 0xb
        if (R.cLE) { pc = 0x714643; continue; } // 71446f: jle 0x714643
        pc = 0x714475; continue;
      case 0x714475:
        pc = 0x714490; continue; // 714475: jmp 0x714490
      case 0x714477:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 714477: cmp al, 2
        if (R.cL) { pc = 0x714490; continue; } // 714479: jl 0x714490
        pc = 0x71447b; continue;
      case 0x71447b:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 71447b: cmp al, 6
        if (!R.cLE) { pc = 0x714643; continue; } // 71447d: jg 0x714643
        pc = 0x714483; continue;
      case 0x714483:
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 714483: test cl, cl
        if (R.cL) { pc = 0x714490; continue; } // 714485: jl 0x714490
        pc = 0x714487; continue;
      case 0x714487:
        R.sub(((R.ecx >>> 0) & 0xff), 0x1, 8); // 714487: cmp cl, 1
        if (R.cLE) { pc = 0x714643; continue; } // 71448a: jle 0x714643
        pc = 0x714490; continue;
      case 0x714490:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 714490: cmp al, 6
        if (!R.cL) { pc = 0x714643; continue; } // 714492: jge 0x714643
        pc = 0x714498; continue;
      case 0x714498:
        R.m.w8(((R.esp + 0x20) | 0) >>> 0, 0x0); // 714498: mov byte ptr [esp + 0x20], 0
        R.m.w8(((R.esp + 0x1c) | 0) >>> 0, 0xb); // 71449d: mov byte ptr [esp + 0x1c], 0xb
        pc = 0x714643; continue; // 7144a2: jmp 0x714643
      case 0x7144a7:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 7144a7: mov ecx, dword ptr [esi + 0x19e]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 7144ad: test ecx, ecx
        if (R.zf) { pc = 0x7144b9; continue; } // 7144af: je 0x7144b9
        pc = 0x7144b1; continue;
      case 0x7144b1:
        R.push((R.esi >>> 0)); // 7144b1: push esi
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 7144b2: call 0x6c38c0
        pc = 0x7144bb; continue; // 7144b7: jmp 0x7144bb
      case 0x7144b9:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 7144b9: xor eax, eax
        pc = 0x7144bb; continue;
      case 0x7144bb:
        R.eax = (R.logic((R.eax >>> 0) & 0x800, 32)) | 0; // 7144bb: and eax, 0x800
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 7144c0: test ax, ax
        if (R.zf) { pc = 0x714643; continue; } // 7144c3: je 0x714643
        pc = 0x7144c9; continue;
      case 0x7144c9:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 7144c9: mov ecx, dword ptr [esi + 0x19e]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 7144cf: test ecx, ecx
        if (R.zf) { pc = 0x7144db; continue; } // 7144d1: je 0x7144db
        pc = 0x7144d3; continue;
      case 0x7144d3:
        R.push((R.esi >>> 0)); // 7144d3: push esi
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 7144d4: call 0x6c38c0
        pc = 0x7144dd; continue; // 7144d9: jmp 0x7144dd
      case 0x7144db:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 7144db: xor eax, eax
        pc = 0x7144dd; continue;
      case 0x7144dd:
        R.logic(((R.eax >>> 0) & 0xff) & 0x78, 8); // 7144dd: test al, 0x78
        if (R.zf) { pc = 0x714643; continue; } // 7144df: je 0x714643
        pc = 0x7144e5; continue;
      case 0x7144e5:
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 7144e5: mov eax, dword ptr [esi + 0x19e]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7144eb: mov dl, byte ptr [esi + 0x27]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 7144ee: test dl, dl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x8ea8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7144f0: mov cl, byte ptr [eax + 0x8ea8]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + 0x8ea7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7144f6: mov al, byte ptr [eax + 0x8ea7]
        if (!R.zf) { pc = 0x714516; continue; } // 7144fc: jne 0x714516
        pc = 0x7144fe; continue;
      case 0x7144fe:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 7144fe: cmp al, 2
        if (R.cL) { pc = 0x714533; continue; } // 714500: jl 0x714533
        pc = 0x714502; continue;
      case 0x714502:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 714502: cmp al, 6
        if (!R.cLE) { pc = 0x71452b; continue; } // 714504: jg 0x71452b
        pc = 0x714506; continue;
      case 0x714506:
        R.sub(((R.ecx >>> 0) & 0xff), 0xa, 8); // 714506: cmp cl, 0xa
        if (R.cL) { pc = 0x71452b; continue; } // 714509: jl 0x71452b
        pc = 0x71450b; continue;
      case 0x71450b:
        R.sub(((R.ecx >>> 0) & 0xff), 0xb, 8); // 71450b: cmp cl, 0xb
        if (R.cLE) { pc = 0x714643; continue; } // 71450e: jle 0x714643
        pc = 0x714514; continue;
      case 0x714514:
        pc = 0x71452b; continue; // 714514: jmp 0x71452b
      case 0x714516:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 714516: cmp al, 2
        if (R.cL) { pc = 0x714533; continue; } // 714518: jl 0x714533
        pc = 0x71451a; continue;
      case 0x71451a:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 71451a: cmp al, 6
        if (!R.cLE) { pc = 0x71452b; continue; } // 71451c: jg 0x71452b
        pc = 0x71451e; continue;
      case 0x71451e:
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 71451e: test cl, cl
        if (R.cL) { pc = 0x71452b; continue; } // 714520: jl 0x71452b
        pc = 0x714522; continue;
      case 0x714522:
        R.sub(((R.ecx >>> 0) & 0xff), 0x1, 8); // 714522: cmp cl, 1
        if (R.cLE) { pc = 0x714643; continue; } // 714525: jle 0x714643
        pc = 0x71452b; continue;
      case 0x71452b:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 71452b: cmp al, 2
        if (!R.cL) { pc = 0x714643; continue; } // 71452d: jge 0x714643
        pc = 0x714533; continue;
      case 0x714533:
        R.m.w8(((R.esp + 0x20) | 0) >>> 0, 0x8); // 714533: mov byte ptr [esp + 0x20], 8
        R.m.w8(((R.esp + 0x1c) | 0) >>> 0, 0xb); // 714538: mov byte ptr [esp + 0x1c], 0xb
        pc = 0x714643; continue; // 71453d: jmp 0x714643
      case 0x714542:
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 714542: test ecx, ecx
        if (R.zf) { pc = 0x71454e; continue; } // 714544: je 0x71454e
        pc = 0x714546; continue;
      case 0x714546:
        R.push((R.esi >>> 0)); // 714546: push esi
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 714547: call 0x6c38c0
        pc = 0x714550; continue; // 71454c: jmp 0x714550
      case 0x71454e:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 71454e: xor eax, eax
        pc = 0x714550; continue;
      case 0x714550:
        R.logic(((R.eax >>> 0) & 0xff) & 0x80, 8); // 714550: test al, 0x80
        if (R.zf) { pc = 0x7145c1; continue; } // 714552: je 0x7145c1
        pc = 0x714554; continue;
      case 0x714554:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 714554: mov ecx, dword ptr [esi + 0x19e]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 71455a: test ecx, ecx
        if (R.zf) { pc = 0x714566; continue; } // 71455c: je 0x714566
        pc = 0x71455e; continue;
      case 0x71455e:
        R.push((R.esi >>> 0)); // 71455e: push esi
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 71455f: call 0x6c38c0
        pc = 0x714568; continue; // 714564: jmp 0x714568
      case 0x714566:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 714566: xor eax, eax
        pc = 0x714568; continue;
      case 0x714568:
        R.logic(((R.eax >>> 0) & 0xff) & 0x78, 8); // 714568: test al, 0x78
        if (R.zf) { pc = 0x7145c1; continue; } // 71456a: je 0x7145c1
        pc = 0x71456c; continue;
      case 0x71456c:
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 71456c: mov eax, dword ptr [esi + 0x19e]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 714572: mov dl, byte ptr [esi + 0x27]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 714575: test dl, dl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x8ea8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 714577: mov cl, byte ptr [eax + 0x8ea8]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + 0x8ea7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 71457d: mov al, byte ptr [eax + 0x8ea7]
        if (!R.zf) { pc = 0x71459d; continue; } // 714583: jne 0x71459d
        pc = 0x714585; continue;
      case 0x714585:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 714585: cmp al, 2
        if (R.cL) { pc = 0x7145ba; continue; } // 714587: jl 0x7145ba
        pc = 0x714589; continue;
      case 0x714589:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 714589: cmp al, 6
        if (!R.cLE) { pc = 0x7145b2; continue; } // 71458b: jg 0x7145b2
        pc = 0x71458d; continue;
      case 0x71458d:
        R.sub(((R.ecx >>> 0) & 0xff), 0xa, 8); // 71458d: cmp cl, 0xa
        if (R.cL) { pc = 0x7145b2; continue; } // 714590: jl 0x7145b2
        pc = 0x714592; continue;
      case 0x714592:
        R.sub(((R.ecx >>> 0) & 0xff), 0xb, 8); // 714592: cmp cl, 0xb
        if (R.cLE) { pc = 0x714643; continue; } // 714595: jle 0x714643
        pc = 0x71459b; continue;
      case 0x71459b:
        pc = 0x7145b2; continue; // 71459b: jmp 0x7145b2
      case 0x71459d:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 71459d: cmp al, 2
        if (R.cL) { pc = 0x7145ba; continue; } // 71459f: jl 0x7145ba
        pc = 0x7145a1; continue;
      case 0x7145a1:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 7145a1: cmp al, 6
        if (!R.cLE) { pc = 0x7145b2; continue; } // 7145a3: jg 0x7145b2
        pc = 0x7145a5; continue;
      case 0x7145a5:
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 7145a5: test cl, cl
        if (R.cL) { pc = 0x7145b2; continue; } // 7145a7: jl 0x7145b2
        pc = 0x7145a9; continue;
      case 0x7145a9:
        R.sub(((R.ecx >>> 0) & 0xff), 0x1, 8); // 7145a9: cmp cl, 1
        if (R.cLE) { pc = 0x714643; continue; } // 7145ac: jle 0x714643
        pc = 0x7145b2; continue;
      case 0x7145b2:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 7145b2: cmp al, 2
        if (!R.cL) { pc = 0x714643; continue; } // 7145b4: jge 0x714643
        pc = 0x7145ba; continue;
      case 0x7145ba:
        R.m.w8(((R.esp + 0x20) | 0) >>> 0, 0x8); // 7145ba: mov byte ptr [esp + 0x20], 8
        pc = 0x71463e; continue; // 7145bf: jmp 0x71463e
      case 0x7145c1:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 7145c1: mov ecx, dword ptr [esi + 0x19e]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 7145c7: test ecx, ecx
        if (R.zf) { pc = 0x7145d3; continue; } // 7145c9: je 0x7145d3
        pc = 0x7145cb; continue;
      case 0x7145cb:
        R.push((R.esi >>> 0)); // 7145cb: push esi
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 7145cc: call 0x6c38c0
        pc = 0x7145d5; continue; // 7145d1: jmp 0x7145d5
      case 0x7145d3:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 7145d3: xor eax, eax
        pc = 0x7145d5; continue;
      case 0x7145d5:
        R.eax = (R.logic((R.eax >>> 0) & 0x800, 32)) | 0; // 7145d5: and eax, 0x800
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 7145da: test ax, ax
        if (R.zf) { pc = 0x714643; continue; } // 7145dd: je 0x714643
        pc = 0x7145df; continue;
      case 0x7145df:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 7145df: mov ecx, dword ptr [esi + 0x19e]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 7145e5: test ecx, ecx
        if (R.zf) { pc = 0x7145f1; continue; } // 7145e7: je 0x7145f1
        pc = 0x7145e9; continue;
      case 0x7145e9:
        R.push((R.esi >>> 0)); // 7145e9: push esi
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 7145ea: call 0x6c38c0
        pc = 0x7145f3; continue; // 7145ef: jmp 0x7145f3
      case 0x7145f1:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 7145f1: xor eax, eax
        pc = 0x7145f3; continue;
      case 0x7145f3:
        R.logic(((R.eax >>> 0) & 0xff) & 0x78, 8); // 7145f3: test al, 0x78
        if (R.zf) { pc = 0x714643; continue; } // 7145f5: je 0x714643
        pc = 0x7145f7; continue;
      case 0x7145f7:
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 7145f7: mov eax, dword ptr [esi + 0x19e]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7145fd: mov dl, byte ptr [esi + 0x27]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 714600: test dl, dl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x8ea8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 714602: mov cl, byte ptr [eax + 0x8ea8]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + 0x8ea7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 714608: mov al, byte ptr [eax + 0x8ea7]
        if (!R.zf) { pc = 0x714624; continue; } // 71460e: jne 0x714624
        pc = 0x714610; continue;
      case 0x714610:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 714610: cmp al, 2
        if (R.cL) { pc = 0x714635; continue; } // 714612: jl 0x714635
        pc = 0x714614; continue;
      case 0x714614:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 714614: cmp al, 6
        if (!R.cLE) { pc = 0x714643; continue; } // 714616: jg 0x714643
        pc = 0x714618; continue;
      case 0x714618:
        R.sub(((R.ecx >>> 0) & 0xff), 0xa, 8); // 714618: cmp cl, 0xa
        if (R.cL) { pc = 0x714635; continue; } // 71461b: jl 0x714635
        pc = 0x71461d; continue;
      case 0x71461d:
        R.sub(((R.ecx >>> 0) & 0xff), 0xb, 8); // 71461d: cmp cl, 0xb
        if (R.cLE) { pc = 0x714643; continue; } // 714620: jle 0x714643
        pc = 0x714622; continue;
      case 0x714622:
        pc = 0x714635; continue; // 714622: jmp 0x714635
      case 0x714624:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 714624: cmp al, 2
        if (R.cL) { pc = 0x714635; continue; } // 714626: jl 0x714635
        pc = 0x714628; continue;
      case 0x714628:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 714628: cmp al, 6
        if (!R.cLE) { pc = 0x714643; continue; } // 71462a: jg 0x714643
        pc = 0x71462c; continue;
      case 0x71462c:
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 71462c: test cl, cl
        if (R.cL) { pc = 0x714635; continue; } // 71462e: jl 0x714635
        pc = 0x714630; continue;
      case 0x714630:
        R.sub(((R.ecx >>> 0) & 0xff), 0x1, 8); // 714630: cmp cl, 1
        if (R.cLE) { pc = 0x714643; continue; } // 714633: jle 0x714643
        pc = 0x714635; continue;
      case 0x714635:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 714635: cmp al, 6
        if (!R.cL) { pc = 0x714643; continue; } // 714637: jge 0x714643
        pc = 0x714639; continue;
      case 0x714639:
        R.m.w8(((R.esp + 0x20) | 0) >>> 0, 0x0); // 714639: mov byte ptr [esp + 0x20], 0
        pc = 0x71463e; continue;
      case 0x71463e:
        R.m.w8(((R.esp + 0x1c) | 0) >>> 0, 0x0); // 71463e: mov byte ptr [esp + 0x1c], 0
        pc = 0x714643; continue;
      case 0x714643:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 714643: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.esi >>> 0)); // 714649: push esi
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, 0x0); // 71464a: mov byte ptr [esp + 0x13], 0
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 71464f: call 0x6c38c0
        R.eax = (R.logic((R.eax >>> 0) & 0x200, 32)) | 0; // 714654: and eax, 0x200
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 714659: test ax, ax
        if (R.zf) { pc = 0x71468c; continue; } // 71465c: je 0x71468c
        pc = 0x71465e; continue;
      case 0x71465e:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 71465e: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.esi >>> 0)); // 714664: push esi
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 714665: call 0x6c38c0
        R.logic(((R.eax >>> 0) & 0xff) & 0x8, 8); // 71466a: test al, 8
        if (R.zf) { pc = 0x714675; continue; } // 71466c: je 0x714675
        pc = 0x71466e; continue;
      case 0x71466e:
        R.m.w8(((R.esp + 0xf) | 0) >>> 0, 0x12); // 71466e: mov byte ptr [esp + 0xf], 0x12
        pc = 0x714691; continue; // 714673: jmp 0x714691
      case 0x714675:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 714675: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.esi >>> 0)); // 71467b: push esi
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 71467c: call 0x6c38c0
        R.logic(((R.eax >>> 0) & 0xff) & 0x4, 8); // 714681: test al, 4
        if (R.zf) { pc = 0x714691; continue; } // 714683: je 0x714691
        pc = 0x714685; continue;
      case 0x714685:
        R.m.w8(((R.esp + 0xf) | 0) >>> 0, 0x14); // 714685: mov byte ptr [esp + 0xf], 0x14
        pc = 0x714691; continue; // 71468a: jmp 0x714691
      case 0x71468c:
        R.m.w8(((R.esp + 0xf) | 0) >>> 0, 0x10); // 71468c: mov byte ptr [esp + 0xf], 0x10
        pc = 0x714691; continue;
      case 0x714691:
        R.eax = (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) << 24 >> 24)) | 0; // 714691: movsx eax, byte ptr [esi + 0x27]
        R.edx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 714695: mov edx, dword ptr [esi + 0x19e]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 71469b: lea ecx, [eax + eax*4]
        R.ecx = (R.shl((R.ecx >>> 0), 0x5, 32)) | 0; // 71469e: shl ecx, 5
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 7146a1: sub ecx, eax
        R.edi = (((R.edx + R.eax) | 0)) | 0; // 7146a3: lea edi, [edx + eax]
        R.ecx = (((R.eax + R.ecx * 4) | 0)) | 0; // 7146a6: lea ecx, [eax + ecx*4]
        R.ecx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 7146a9: lea ecx, [ecx + ecx*4]
        R.ecx = (((R.edi + R.ecx * 2) | 0)) | 0; // 7146ac: lea ecx, [edi + ecx*2]
        R.logic(R.m.u32(((R.ecx + 0x9766) | 0) >>> 0) & 0x1000, 32); // 7146af: test dword ptr [ecx + 0x9766], 0x1000
        if (R.zf) { pc = 0x714795; continue; } // 7146b9: je 0x714795
        pc = 0x7146bf; continue;
      case 0x7146bf:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edx + R.eax + 0x6) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7146bf: mov al, byte ptr [edx + eax + 6]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 7146c3: test al, al
        if (R.zf) { pc = 0x7146e2; continue; } // 7146c5: je 0x7146e2
        pc = 0x7146c7; continue;
      case 0x7146c7:
        R.eax = (((R.m.u8(((R.esp + 0xf) | 0) >>> 0)) << 24 >> 24)) | 0; // 7146c7: movsx eax, byte ptr [esp + 0xf]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi + 0x107) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7146cc: mov bl, byte ptr [esi + 0x107]
        R.push((R.eax >>> 0)); // 7146d2: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7146d3: call 0x90cfc0
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 7146d8: movsx ecx, bl
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7146db: add esp, 4
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 7146de: cmp ecx, eax
        if (!R.cLE) { pc = 0x714743; continue; } // 7146e0: jg 0x714743
        pc = 0x7146e2; continue;
      case 0x7146e2:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7146e2: mov dl, byte ptr [esi + 0x27]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 7146e5: test dl, dl
        if (!R.zf) { pc = 0x714701; continue; } // 7146e7: jne 0x714701
        pc = 0x7146e9; continue;
      case 0x7146e9:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 7146e9: mov ecx, dword ptr [esi + 0x19e]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7146ef: mov al, byte ptr [esi + 0x103]
        R.sub(R.m.u8(((R.ecx + 0x8ea8) | 0) >>> 0), ((R.eax >>> 0) & 0xff), 8); // 7146f5: cmp byte ptr [ecx + 0x8ea8], al
        if (R.cLE) { pc = 0x714701; continue; } // 7146fb: jle 0x714701
        pc = 0x7146fd; continue;
      case 0x7146fd:
        R.sub(((R.eax >>> 0) & 0xff), 0x7, 8); // 7146fd: cmp al, 7
        if (!R.cLE) { pc = 0x71471e; continue; } // 7146ff: jg 0x71471e
        pc = 0x714701; continue;
      case 0x714701:
        R.sub(((R.edx >>> 0) & 0xff), 0x1, 8); // 714701: cmp dl, 1
        if (!R.zf) { pc = 0x714764; continue; } // 714704: jne 0x714764
        pc = 0x714706; continue;
      case 0x714706:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 714706: mov ecx, dword ptr [esi + 0x19e]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 71470c: mov al, byte ptr [esi + 0x103]
        R.sub(R.m.u8(((R.ecx + 0x8ea8) | 0) >>> 0), ((R.eax >>> 0) & 0xff), 8); // 714712: cmp byte ptr [ecx + 0x8ea8], al
        if (!R.cL) { pc = 0x714764; continue; } // 714718: jge 0x714764
        pc = 0x71471a; continue;
      case 0x71471a:
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 71471a: cmp al, 4
        if (!R.cL) { pc = 0x714764; continue; } // 71471c: jge 0x714764
        pc = 0x71471e; continue;
      case 0x71471e:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi + 0x109) | 0) >>> 0)) & 0xff) << 0)) | 0; // 71471e: mov bl, byte ptr [esi + 0x109]
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 714724: test bl, bl
        if (R.zf) { pc = 0x714764; continue; } // 714726: je 0x714764
        pc = 0x714728; continue;
      case 0x714728:
        R.push(0x1); // 714728: push 1
        R.push((R.edx >>> 0)); // 71472a: push edx
        R.push((R.eax >>> 0)); // 71472b: push eax
        R.call(0x6cb700, { n: 3, thisEcx: true, calleeClean: true }); // 71472c: call 0x6cb700
        R.push(0x3); // 714731: push 3
        R.edi = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 714733: movsx edi, al
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 714736: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 71473b: add esp, 4
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 71473e: inc eax
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 71473f: cmp edi, eax
        if (!R.cL) { pc = 0x714764; continue; } // 714741: jge 0x714764
        pc = 0x714743; continue;
      case 0x714743:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 714743: mov dl, byte ptr [esi + 0x27]
        R.eax = (((R.m.u8(((R.esp + 0x20) | 0) >>> 0)) << 24 >> 24)) | 0; // 714746: movsx eax, byte ptr [esp + 0x20]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 71474b: test dl, dl
        R.edx = ((R.edx & 0xffffff00) | (((!R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 71474d: setne dl
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 714750: dec edx
        R.eax = (R.add((R.eax >>> 0), 0x4, 32)) | 0; // 714751: add eax, 4
        R.edx = (R.logic((R.edx >>> 0) & 0xb, 32)) | 0; // 714754: and edx, 0xb
        R.m.w8(((R.esp + 0x1c) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 714757: mov byte ptr [esp + 0x1c], dl
        R.edx = R.eax < 0 ? -1 : 0; // 71475b: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 71475c: sub eax, edx
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 71475e: sar eax, 1
        R.m.w8(((R.esp + 0x20) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 714760: mov byte ptr [esp + 0x20], al
        pc = 0x714764; continue;
      case 0x714764:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x107) | 0) >>> 0)) & 0xff) << 0)) | 0; // 714764: mov al, byte ptr [esi + 0x107]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 71476a: test al, al
        if (R.zf) { pc = 0x7147be; continue; } // 71476c: je 0x7147be
        pc = 0x71476e; continue;
      case 0x71476e:
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 71476e: mov eax, dword ptr [esp + 0x1c]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 714772: mov cl, byte ptr [esi + 0x27]
        R.push((R.eax >>> 0)); // 714775: push eax
        R.push((R.ecx >>> 0)); // 714776: push ecx
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 714777: mov ecx, dword ptr [esi + 0x19e]
        R.call(0x6c4180, { n: 2, thisEcx: true, calleeClean: true }); // 71477d: call 0x6c4180
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 714782: test al, al
        if (R.cL) { pc = 0x7147be; continue; } // 714784: jl 0x7147be
        pc = 0x714786; continue;
      case 0x714786:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 714786: mov cl, byte ptr [esi + 0x27]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 714789: test cl, cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x1c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 71478b: mov cl, byte ptr [esp + 0x1c]
        if (!R.zf) { pc = 0x7147b8; continue; } // 71478f: jne 0x7147b8
        pc = 0x714791; continue;
      case 0x714791:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 714791: sub cl, al
        pc = 0x7147ba; continue; // 714793: jmp 0x7147ba
      case 0x714795:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 714795: mov dl, byte ptr [esi + 0x19]
        R.ecx = (R.add((R.ecx >>> 0), 0x91e2, 32)) | 0; // 714798: add ecx, 0x91e2
        R.push((R.edx >>> 0)); // 71479e: push edx
        R.call(0x5b5270, { n: 1, thisEcx: true, calleeClean: true }); // 71479f: call 0x5b5270
        R.eax = (R.logic((R.eax >>> 0) & 0x800000, 32)) | 0; // 7147a4: and eax, 0x800000
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 7147a9: xor ecx, ecx
        R.eax = (R.logic((R.eax >>> 0) | (R.ecx >>> 0), 32)) | 0; // 7147ab: or eax, ecx
        if (!R.zf) { pc = 0x7146c7; continue; } // 7147ad: jne 0x7146c7
        pc = 0x7147b3; continue;
      case 0x7147b3:
        pc = 0x7146e2; continue; // 7147b3: jmp 0x7146e2
      case 0x7147b8:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.add(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 7147b8: add cl, al
        pc = 0x7147ba; continue;
      case 0x7147ba:
        R.m.w8(((R.esp + 0x1c) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 7147ba: mov byte ptr [esp + 0x1c], cl
        pc = 0x7147be; continue;
      case 0x7147be:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 7147be: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.esi >>> 0)); // 7147c4: push esi
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 7147c5: call 0x6c38c0
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 7147ca: mov dword ptr [esp + 0x10], eax
        R.eax = (R.m.u32(((R.esi + 0x1aa) | 0) >>> 0)) | 0; // 7147ce: mov eax, dword ptr [esi + 0x1aa]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7147d4: test eax, eax
        if (R.zf) { pc = 0x714928; continue; } // 7147d6: je 0x714928
        pc = 0x7147dc; continue;
      case 0x7147dc:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7147dc: mov cl, byte ptr [eax + 0x19]
        R.sub(((R.ecx >>> 0) & 0xff), 0xfb, 8); // 7147df: cmp cl, 0xfb
        if (R.zf) { pc = 0x7148c5; continue; } // 7147e2: je 0x7148c5
        pc = 0x7147e8; continue;
      case 0x7147e8:
        R.sub(((R.ecx >>> 0) & 0xff), 0xff, 8); // 7147e8: cmp cl, 0xff
        if (R.zf) { pc = 0x7148c5; continue; } // 7147eb: je 0x7148c5
        pc = 0x7147f1; continue;
      case 0x7147f1:
        R.m.w16(((R.esi + 0x198) | 0) >>> 0, 0x105); // 7147f1: mov word ptr [esi + 0x198], 0x105
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7147fa: mov dl, byte ptr [eax + 0x102]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.eax + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 714800: mov bl, byte ptr [eax + 0x103]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x10a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 714806: mov al, byte ptr [esi + 0x10a]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 71480c: test al, al
        R.m.w8(((R.esp + 0x28) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 71480e: mov byte ptr [esp + 0x28], dl
        R.m.w8(((R.esp + 0x2c) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 714812: mov byte ptr [esp + 0x2c], bl
        if (R.zf) { pc = 0x714928; continue; } // 714816: je 0x714928
        pc = 0x71481c; continue;
      case 0x71481c:
        R.eax = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 71481c: mov eax, dword ptr [esp + 0x2c]
        R.push((R.eax >>> 0)); // 714820: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 714821: mov al, byte ptr [esi + 0x27]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 714824: test al, al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 714826: sete cl
        R.push((R.ecx >>> 0)); // 714829: push ecx
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 71482a: mov ecx, dword ptr [esi + 0x19e]
        R.call(0x6cb930, { n: 2, thisEcx: false, calleeClean: true }); // 714830: call 0x6cb930
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 714835: test al, al
        if (!R.zf) { pc = 0x7148a2; continue; } // 714837: jne 0x7148a2
        pc = 0x714839; continue;
      case 0x714839:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 714839: mov al, byte ptr [esp + 0x27]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 71483d: test al, al
        if (!R.zf) { pc = 0x7148a2; continue; } // 71483f: jne 0x7148a2
        pc = 0x714841; continue;
      case 0x714841:
        R.edi = (R.m.u32(((R.esi + 0x1aa) | 0) >>> 0)) | 0; // 714841: mov edi, dword ptr [esi + 0x1aa]
        R.push(0x15); // 714847: push 0x15
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 714849: call 0x90cfc0
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 71484e: mov dword ptr [esp + 0x14], eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 714852: add esp, 4
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 714855: fild dword ptr [esp + 0x10]
        R.fcom(R.st[0], R.f32(((R.edi + 0xad) | 0))); R.fpop(); // 714859: fcomp dword ptr [edi + 0xad]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 71485f: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 714861: test ah, 0x41
        if (!R.zf) { pc = 0x7148a2; continue; } // 714864: jne 0x7148a2
        pc = 0x714866; continue;
      case 0x714866:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 714866: mov al, byte ptr [esi + 0x27]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 714869: test al, al
        if (!R.zf) { pc = 0x714875; continue; } // 71486b: jne 0x714875
        pc = 0x71486d; continue;
      case 0x71486d:
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 71486d: test bl, bl
        if (R.cLE) { pc = 0x714875; continue; } // 71486f: jle 0x714875
        pc = 0x714871; continue;
      case 0x714871:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), -1, 8)) & 0xff) << 0)) | 0; // 714871: dec bl
        pc = 0x714880; continue; // 714873: jmp 0x714880
      case 0x714875:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 714875: cmp al, 1
        if (!R.zf) { pc = 0x714884; continue; } // 714877: jne 0x714884
        pc = 0x714879; continue;
      case 0x714879:
        R.sub(((R.ebx >>> 0) & 0xff), 0xb, 8); // 714879: cmp bl, 0xb
        if (!R.cL) { pc = 0x714884; continue; } // 71487c: jge 0x714884
        pc = 0x71487e; continue;
      case 0x71487e:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 71487e: inc bl
        pc = 0x714880; continue;
      case 0x714880:
        R.m.w8(((R.esp + 0x2c) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 714880: mov byte ptr [esp + 0x2c], bl
        pc = 0x714884; continue;
      case 0x714884:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x28) | 0) >>> 0)) & 0xff) << 0)) | 0; // 714884: mov al, byte ptr [esp + 0x28]
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 714888: cmp al, 2
        if (!R.cLE) { pc = 0x714894; continue; } // 71488a: jg 0x714894
        pc = 0x71488c; continue;
      case 0x71488c:
        R.sub(((R.eax >>> 0) & 0xff), 0x8, 8); // 71488c: cmp al, 8
        if (!R.cL) { pc = 0x714894; continue; } // 71488e: jge 0x714894
        pc = 0x714890; continue;
      case 0x714890:
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 714890: inc al
        pc = 0x71489e; continue; // 714892: jmp 0x71489e
      case 0x714894:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 714894: cmp al, 6
        if (R.cL) { pc = 0x7148a2; continue; } // 714896: jl 0x7148a2
        pc = 0x714898; continue;
      case 0x714898:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 714898: test al, al
        if (R.cLE) { pc = 0x7148a2; continue; } // 71489a: jle 0x7148a2
        pc = 0x71489c; continue;
      case 0x71489c:
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), -1, 8)) & 0xff) << 0)) | 0; // 71489c: dec al
        pc = 0x71489e; continue;
      case 0x71489e:
        R.m.w8(((R.esp + 0x28) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 71489e: mov byte ptr [esp + 0x28], al
        pc = 0x7148a2; continue;
      case 0x7148a2:
        R.edx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 7148a2: mov edx, dword ptr [esp + 0x2c]
        R.eax = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 7148a6: mov eax, dword ptr [esp + 0x28]
        R.push(0x0); // 7148aa: push 0
        R.push(0x0); // 7148ac: push 0
        R.push(0xffffffff); // 7148ae: push -1
        R.push((R.edx >>> 0)); // 7148b0: push edx
        R.push((R.eax >>> 0)); // 7148b1: push eax
        R.ecx = ((R.esi >>> 0)) | 0; // 7148b2: mov ecx, esi
        R.call(0x6f09f0, { n: 5, thisEcx: true, calleeClean: true }); // 7148b4: call 0x6f09f0
        R.edi = (R.pop()) | 0; // 7148b9: pop edi
        R.esi = (R.pop()) | 0; // 7148ba: pop esi
        R.ebx = (R.pop()) | 0; // 7148bb: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x224, 32)) | 0; // 7148bc: add esp, 0x224
        return R.ret(1); // 7148c2: ret 4
      case 0x7148c5:
        R.ecx = (((R.esp + 0x30) | 0)) | 0; // 7148c5: lea ecx, [esp + 0x30]
        R.edx = (((R.esp + 0x130) | 0)) | 0; // 7148c9: lea edx, [esp + 0x130]
        R.push((R.ecx >>> 0)); // 7148d0: push ecx
        R.push((R.edx >>> 0)); // 7148d1: push edx
        R.push(0x0); // 7148d2: push 0
        R.push(0x0); // 7148d4: push 0
        R.push(0xa16058); // 7148d6: push 0xa16058
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 7148db: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7148e0: add esp, 0x14
        R.eax = (((R.esp + 0x30) | 0)) | 0; // 7148e3: lea eax, [esp + 0x30]
        R.ecx = (((R.esp + 0x130) | 0)) | 0; // 7148e7: lea ecx, [esp + 0x130]
        R.push(0x5226); // 7148ee: push 0x5226
        R.push((R.eax >>> 0)); // 7148f3: push eax
        R.push((R.ecx >>> 0)); // 7148f4: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 7148f5: call 0x90d130
        R.push((R.eax >>> 0)); // 7148fa: push eax
        R.push(0x9870e8); // 7148fb: push 0x9870e8
        R.push(0xae24d0); // 714900: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 714905: call 0x944c9f
        R.push(0x0); // 71490a: push 0
        R.push(0xae24d0); // 71490c: push 0xae24d0
        R.push(0x9870e0); // 714911: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 714916: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 71491b: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 71491e: mov dword ptr [0xb67a34], 0
        pc = 0x714928; continue;
      case 0x714928:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 714928: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.esi >>> 0)); // 71492e: push esi
        R.call(0x6c4130, { n: 1, thisEcx: true, calleeClean: true }); // 71492f: call 0x6c4130
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 714934: test al, al
        if (R.cL) { pc = 0x71497d; continue; } // 714936: jl 0x71497d
        pc = 0x714938; continue;
      case 0x714938:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi + 0x107) | 0) >>> 0)) & 0xff) << 0)) | 0; // 714938: mov bl, byte ptr [esi + 0x107]
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 71493e: movsx eax, al
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 714941: lea edx, [eax + eax*4]
        R.push((R.edx >>> 0)); // 714944: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 714945: call 0x90cfc0
        R.edi = ((R.eax >>> 0)) | 0; // 71494a: mov edi, eax
        R.push(0x3); // 71494c: push 3
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 71494e: movsx eax, bl
        R.edi = (R.add((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 714951: add edi, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 714953: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 714958: add esp, 8
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 71495b: cmp edi, eax
        if (R.cLE) { pc = 0x71497d; continue; } // 71495d: jle 0x71497d
        pc = 0x71495f; continue;
      case 0x71495f:
        R.push(0x0); // 71495f: push 0
        R.ecx = ((R.esi >>> 0)) | 0; // 714961: mov ecx, esi
        R.m.w16(((R.esi + 0x198) | 0) >>> 0, 0x6b); // 714963: mov word ptr [esi + 0x198], 0x6b
        R.call(0x6f5b80, { n: 1, thisEcx: true, calleeClean: true }); // 71496c: call 0x6f5b80
        R.edi = (R.pop()) | 0; // 714971: pop edi
        R.esi = (R.pop()) | 0; // 714972: pop esi
        R.ebx = (R.pop()) | 0; // 714973: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x224, 32)) | 0; // 714974: add esp, 0x224
        return R.ret(1); // 71497a: ret 4
      case 0x71497d:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 71497d: mov cl, byte ptr [esi + 0x102]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x20) | 0) >>> 0)) & 0xff) << 0)) | 0; // 714983: mov al, byte ptr [esp + 0x20]
        R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 714987: cmp cl, al
        if (!R.zf) { pc = 0x714b18; continue; } // 714989: jne 0x714b18
        pc = 0x71498f; continue;
      case 0x71498f:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 71498f: mov al, byte ptr [esi + 0x103]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x1c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 714995: mov dl, byte ptr [esp + 0x1c]
        R.sub(((R.eax >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8); // 714999: cmp al, dl
        if (!R.zf) { pc = 0x714b18; continue; } // 71499b: jne 0x714b18
        pc = 0x7149a1; continue;
      case 0x7149a1:
        R.ebx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 7149a1: mov ebx, dword ptr [esp + 0x10]
        R.sub(((R.ebx >>> 0) & 0xffff), 0x1, 16); // 7149a5: cmp bx, 1
        if (!R.zf) { pc = 0x7149d9; continue; } // 7149a9: jne 0x7149d9
        pc = 0x7149ab; continue;
      case 0x7149ab:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x10a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7149ab: mov dl, byte ptr [esi + 0x10a]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 7149b1: test dl, dl
        if (R.zf) { pc = 0x7149d9; continue; } // 7149b3: je 0x7149d9
        pc = 0x7149b5; continue;
      case 0x7149b5:
        R.push(0x0); // 7149b5: push 0
        R.push(0x0); // 7149b7: push 0
        R.push(0xffffffff); // 7149b9: push -1
        R.push((R.eax >>> 0)); // 7149bb: push eax
        R.push((R.ecx >>> 0)); // 7149bc: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 7149bd: mov ecx, esi
        R.m.w16(((R.esi + 0x198) | 0) >>> 0, 0x76); // 7149bf: mov word ptr [esi + 0x198], 0x76
        R.call(0x6f09f0, { n: 5, thisEcx: true, calleeClean: true }); // 7149c8: call 0x6f09f0
        R.edi = (R.pop()) | 0; // 7149cd: pop edi
        R.esi = (R.pop()) | 0; // 7149ce: pop esi
        R.ebx = (R.pop()) | 0; // 7149cf: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x224, 32)) | 0; // 7149d0: add esp, 0x224
        return R.ret(1); // 7149d6: ret 4
      case 0x7149d9:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x10a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7149d9: mov al, byte ptr [esi + 0x10a]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 7149df: test al, al
        if (!R.zf) { pc = 0x714ae8; continue; } // 7149e1: jne 0x714ae8
        pc = 0x7149e7; continue;
      case 0x7149e7:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 7149e7: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.esi >>> 0)); // 7149ed: push esi
        R.call(0x6cd5f0, { n: 1, thisEcx: true, calleeClean: true }); // 7149ee: call 0x6cd5f0
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 7149f3: test al, al
        if (!R.zf) { pc = 0x714ae8; continue; } // 7149f5: jne 0x714ae8
        pc = 0x7149fb; continue;
      case 0x7149fb:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x107) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7149fb: mov al, byte ptr [esi + 0x107]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 714a01: test al, al
        if (R.zf) { pc = 0x714a52; continue; } // 714a03: je 0x714a52
        pc = 0x714a05; continue;
      case 0x714a05:
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 714a05: lea ecx, [esp + 0x18]
        R.push(0x4); // 714a09: push 4
        R.edx = (((R.esp + 0x18) | 0)) | 0; // 714a0b: lea edx, [esp + 0x18]
        R.push((R.ecx >>> 0)); // 714a0f: push ecx
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 714a10: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.edx >>> 0)); // 714a16: push edx
        R.push((R.esi >>> 0)); // 714a17: push esi
        R.call(0x6bce80, { n: 4, thisEcx: true, calleeClean: true }); // 714a18: call 0x6bce80
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 714a1d: test al, al
        if (R.zf) { pc = 0x714a52; continue; } // 714a1f: je 0x714a52
        pc = 0x714a21; continue;
      case 0x714a21:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 714a21: mov eax, dword ptr [esp + 0x18]
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 714a25: mov ecx, dword ptr [esp + 0x14]
        R.m.w16(((R.esi + 0x35) | 0) >>> 0, R.add(R.m.u16(((R.esi + 0x35) | 0) >>> 0), 0x7, 16)); // 714a29: add word ptr [esi + 0x35], 7
        R.push(0x0); // 714a2e: push 0
        R.push(0x0); // 714a30: push 0
        R.push(0xffffffff); // 714a32: push -1
        R.push((R.eax >>> 0)); // 714a34: push eax
        R.push((R.ecx >>> 0)); // 714a35: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 714a36: mov ecx, esi
        R.m.w16(((R.esi + 0x198) | 0) >>> 0, 0x6a); // 714a38: mov word ptr [esi + 0x198], 0x6a
        R.call(0x6f09f0, { n: 5, thisEcx: true, calleeClean: true }); // 714a41: call 0x6f09f0
        R.edi = (R.pop()) | 0; // 714a46: pop edi
        R.esi = (R.pop()) | 0; // 714a47: pop esi
        R.ebx = (R.pop()) | 0; // 714a48: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x224, 32)) | 0; // 714a49: add esp, 0x224
        return R.ret(1); // 714a4f: ret 4
      case 0x714a52:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x101) | 0) >>> 0)) & 0xff) << 0)) | 0; // 714a52: mov al, byte ptr [esi + 0x101]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 714a58: test al, al
        if (R.zf) { pc = 0x714ab8; continue; } // 714a5a: je 0x714ab8
        pc = 0x714a5c; continue;
      case 0x714a5c:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x6, 8); // 714a5c: test bl, 6
        if (!R.zf) { pc = 0x714ab8; continue; } // 714a5f: jne 0x714ab8
        pc = 0x714a61; continue;
      case 0x714a61:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x107) | 0) >>> 0)) & 0xff) << 0)) | 0; // 714a61: mov al, byte ptr [esi + 0x107]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 714a67: test al, al
        if (R.zf) { pc = 0x714ab8; continue; } // 714a69: je 0x714ab8
        pc = 0x714a6b; continue;
      case 0x714a6b:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 714a6b: mov ecx, dword ptr [esi + 0x19e]
        R.edx = (((R.esp + 0x18) | 0)) | 0; // 714a71: lea edx, [esp + 0x18]
        R.push(0x4); // 714a75: push 4
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 714a77: lea eax, [esp + 0x18]
        R.push((R.edx >>> 0)); // 714a7b: push edx
        R.push((R.eax >>> 0)); // 714a7c: push eax
        R.push((R.esi >>> 0)); // 714a7d: push esi
        R.call(0x6bce80, { n: 4, thisEcx: true, calleeClean: true }); // 714a7e: call 0x6bce80
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 714a83: test al, al
        if (R.zf) { pc = 0x714ab8; continue; } // 714a85: je 0x714ab8
        pc = 0x714a87; continue;
      case 0x714a87:
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 714a87: mov ecx, dword ptr [esp + 0x18]
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 714a8b: mov edx, dword ptr [esp + 0x14]
        R.m.w16(((R.esi + 0x35) | 0) >>> 0, R.add(R.m.u16(((R.esi + 0x35) | 0) >>> 0), 0x7, 16)); // 714a8f: add word ptr [esi + 0x35], 7
        R.push(0x0); // 714a94: push 0
        R.push(0x0); // 714a96: push 0
        R.push(0xffffffff); // 714a98: push -1
        R.push((R.ecx >>> 0)); // 714a9a: push ecx
        R.push((R.edx >>> 0)); // 714a9b: push edx
        R.ecx = ((R.esi >>> 0)) | 0; // 714a9c: mov ecx, esi
        R.m.w16(((R.esi + 0x198) | 0) >>> 0, 0x69); // 714a9e: mov word ptr [esi + 0x198], 0x69
        R.call(0x6f09f0, { n: 5, thisEcx: true, calleeClean: true }); // 714aa7: call 0x6f09f0
        R.edi = (R.pop()) | 0; // 714aac: pop edi
        R.esi = (R.pop()) | 0; // 714aad: pop esi
        R.ebx = (R.pop()) | 0; // 714aae: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x224, 32)) | 0; // 714aaf: add esp, 0x224
        return R.ret(1); // 714ab5: ret 4
      case 0x714ab8:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 714ab8: mov al, byte ptr [esi + 0x103]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 714abe: mov cl, byte ptr [esi + 0x102]
        R.push(0x0); // 714ac4: push 0
        R.push(0x0); // 714ac6: push 0
        R.push(0xffffffff); // 714ac8: push -1
        R.push((R.eax >>> 0)); // 714aca: push eax
        R.push((R.ecx >>> 0)); // 714acb: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 714acc: mov ecx, esi
        R.m.w16(((R.esi + 0x198) | 0) >>> 0, 0x76); // 714ace: mov word ptr [esi + 0x198], 0x76
        R.call(0x6f09f0, { n: 5, thisEcx: true, calleeClean: true }); // 714ad7: call 0x6f09f0
        R.edi = (R.pop()) | 0; // 714adc: pop edi
        R.esi = (R.pop()) | 0; // 714add: pop esi
        R.ebx = (R.pop()) | 0; // 714ade: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x224, 32)) | 0; // 714adf: add esp, 0x224
        return R.ret(1); // 714ae5: ret 4
      case 0x714ae8:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 714ae8: mov dl, byte ptr [esi + 0x103]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 714aee: mov al, byte ptr [esi + 0x102]
        R.push(0x0); // 714af4: push 0
        R.push(0x0); // 714af6: push 0
        R.push(0xffffffff); // 714af8: push -1
        R.push((R.edx >>> 0)); // 714afa: push edx
        R.push((R.eax >>> 0)); // 714afb: push eax
        R.ecx = ((R.esi >>> 0)) | 0; // 714afc: mov ecx, esi
        R.m.w16(((R.esi + 0x198) | 0) >>> 0, 0x76); // 714afe: mov word ptr [esi + 0x198], 0x76
        R.call(0x6f09f0, { n: 5, thisEcx: true, calleeClean: true }); // 714b07: call 0x6f09f0
        R.edi = (R.pop()) | 0; // 714b0c: pop edi
        R.esi = (R.pop()) | 0; // 714b0d: pop esi
        R.ebx = (R.pop()) | 0; // 714b0e: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x224, 32)) | 0; // 714b0f: add esp, 0x224
        return R.ret(1); // 714b15: ret 4
      case 0x714b18:
        R.fpush(R.f32(((R.esi + 0xe1) | 0))); // 714b18: fld dword ptr [esi + 0xe1]
        R.st[0] = R.st[0] + 10.0; // 714b1e: fadd dword ptr [0x968a78]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi + 0x109) | 0) >>> 0)) & 0xff) << 0)) | 0; // 714b24: mov bl, byte ptr [esi + 0x109]
        R.ftol(); // 714b2a: call 0x945640
        R.push((R.eax >>> 0)); // 714b2f: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 714b30: call 0x90cfc0
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 714b35: movsx ecx, bl
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 714b38: add esp, 4
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 714b3b: cmp ecx, eax
        if (R.cLE) { pc = 0x714c2e; continue; } // 714b3d: jle 0x714c2e
        pc = 0x714b43; continue;
      case 0x714b43:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x107) | 0) >>> 0)) & 0xff) << 0)) | 0; // 714b43: mov al, byte ptr [esi + 0x107]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 714b49: test al, al
        if (R.zf) { pc = 0x714b9a; continue; } // 714b4b: je 0x714b9a
        pc = 0x714b4d; continue;
      case 0x714b4d:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 714b4d: mov ecx, dword ptr [esi + 0x19e]
        R.edx = (((R.esp + 0x18) | 0)) | 0; // 714b53: lea edx, [esp + 0x18]
        R.push(0x4); // 714b57: push 4
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 714b59: lea eax, [esp + 0x18]
        R.push((R.edx >>> 0)); // 714b5d: push edx
        R.push((R.eax >>> 0)); // 714b5e: push eax
        R.push((R.esi >>> 0)); // 714b5f: push esi
        R.call(0x6bce80, { n: 4, thisEcx: true, calleeClean: true }); // 714b60: call 0x6bce80
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 714b65: test al, al
        if (R.zf) { pc = 0x714b9a; continue; } // 714b67: je 0x714b9a
        pc = 0x714b69; continue;
      case 0x714b69:
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 714b69: mov ecx, dword ptr [esp + 0x18]
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 714b6d: mov edx, dword ptr [esp + 0x14]
        R.m.w16(((R.esi + 0x35) | 0) >>> 0, R.add(R.m.u16(((R.esi + 0x35) | 0) >>> 0), 0x7, 16)); // 714b71: add word ptr [esi + 0x35], 7
        R.push(0x0); // 714b76: push 0
        R.push(0x0); // 714b78: push 0
        R.push(0xffffffff); // 714b7a: push -1
        R.push((R.ecx >>> 0)); // 714b7c: push ecx
        R.push((R.edx >>> 0)); // 714b7d: push edx
        R.ecx = ((R.esi >>> 0)) | 0; // 714b7e: mov ecx, esi
        R.m.w16(((R.esi + 0x198) | 0) >>> 0, 0x6a); // 714b80: mov word ptr [esi + 0x198], 0x6a
        R.call(0x6f09f0, { n: 5, thisEcx: true, calleeClean: true }); // 714b89: call 0x6f09f0
        R.edi = (R.pop()) | 0; // 714b8e: pop edi
        R.esi = (R.pop()) | 0; // 714b8f: pop esi
        R.ebx = (R.pop()) | 0; // 714b90: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x224, 32)) | 0; // 714b91: add esp, 0x224
        return R.ret(1); // 714b97: ret 4
      case 0x714b9a:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x101) | 0) >>> 0)) & 0xff) << 0)) | 0; // 714b9a: mov al, byte ptr [esi + 0x101]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 714ba0: test al, al
        if (R.zf) { pc = 0x714c02; continue; } // 714ba2: je 0x714c02
        pc = 0x714ba4; continue;
      case 0x714ba4:
        R.logic(R.m.u8(((R.esp + 0x10) | 0) >>> 0) & 0x6, 8); // 714ba4: test byte ptr [esp + 0x10], 6
        if (!R.zf) { pc = 0x714c02; continue; } // 714ba9: jne 0x714c02
        pc = 0x714bab; continue;
      case 0x714bab:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x107) | 0) >>> 0)) & 0xff) << 0)) | 0; // 714bab: mov al, byte ptr [esi + 0x107]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 714bb1: test al, al
        if (R.zf) { pc = 0x714c02; continue; } // 714bb3: je 0x714c02
        pc = 0x714bb5; continue;
      case 0x714bb5:
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 714bb5: lea eax, [esp + 0x18]
        R.push(0x4); // 714bb9: push 4
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 714bbb: lea ecx, [esp + 0x18]
        R.push((R.eax >>> 0)); // 714bbf: push eax
        R.push((R.ecx >>> 0)); // 714bc0: push ecx
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 714bc1: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.esi >>> 0)); // 714bc7: push esi
        R.call(0x6bce80, { n: 4, thisEcx: true, calleeClean: true }); // 714bc8: call 0x6bce80
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 714bcd: test al, al
        if (R.zf) { pc = 0x714c02; continue; } // 714bcf: je 0x714c02
        pc = 0x714bd1; continue;
      case 0x714bd1:
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 714bd1: mov edx, dword ptr [esp + 0x18]
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 714bd5: mov eax, dword ptr [esp + 0x14]
        R.m.w16(((R.esi + 0x35) | 0) >>> 0, R.add(R.m.u16(((R.esi + 0x35) | 0) >>> 0), 0x7, 16)); // 714bd9: add word ptr [esi + 0x35], 7
        R.push(0x0); // 714bde: push 0
        R.push(0x0); // 714be0: push 0
        R.push(0xffffffff); // 714be2: push -1
        R.push((R.edx >>> 0)); // 714be4: push edx
        R.push((R.eax >>> 0)); // 714be5: push eax
        R.ecx = ((R.esi >>> 0)) | 0; // 714be6: mov ecx, esi
        R.m.w16(((R.esi + 0x198) | 0) >>> 0, 0x69); // 714be8: mov word ptr [esi + 0x198], 0x69
        R.call(0x6f09f0, { n: 5, thisEcx: true, calleeClean: true }); // 714bf1: call 0x6f09f0
        R.edi = (R.pop()) | 0; // 714bf6: pop edi
        R.esi = (R.pop()) | 0; // 714bf7: pop esi
        R.ebx = (R.pop()) | 0; // 714bf8: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x224, 32)) | 0; // 714bf9: add esp, 0x224
        return R.ret(1); // 714bff: ret 4
      case 0x714c02:
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 714c02: mov ecx, dword ptr [esp + 0x1c]
        R.edx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 714c06: mov edx, dword ptr [esp + 0x20]
        R.push(0x0); // 714c0a: push 0
        R.push(0x0); // 714c0c: push 0
        R.push(0xffffffff); // 714c0e: push -1
        R.push((R.ecx >>> 0)); // 714c10: push ecx
        R.push((R.edx >>> 0)); // 714c11: push edx
        R.ecx = ((R.esi >>> 0)) | 0; // 714c12: mov ecx, esi
        R.m.w16(((R.esi + 0x198) | 0) >>> 0, 0x68); // 714c14: mov word ptr [esi + 0x198], 0x68
        R.call(0x6f09f0, { n: 5, thisEcx: true, calleeClean: true }); // 714c1d: call 0x6f09f0
        R.edi = (R.pop()) | 0; // 714c22: pop edi
        R.esi = (R.pop()) | 0; // 714c23: pop esi
        R.ebx = (R.pop()) | 0; // 714c24: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x224, 32)) | 0; // 714c25: add esp, 0x224
        return R.ret(1); // 714c2b: ret 4
      case 0x714c2e:
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 714c2e: mov eax, dword ptr [esp + 0x1c]
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 714c32: mov ecx, dword ptr [esp + 0x20]
        R.push(0x0); // 714c36: push 0
        R.push(0x0); // 714c38: push 0
        R.push(0xffffffff); // 714c3a: push -1
        R.push((R.eax >>> 0)); // 714c3c: push eax
        R.push((R.ecx >>> 0)); // 714c3d: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 714c3e: mov ecx, esi
        R.m.w16(((R.esi + 0x198) | 0) >>> 0, 0x68); // 714c40: mov word ptr [esi + 0x198], 0x68
        R.call(0x6f09f0, { n: 5, thisEcx: true, calleeClean: true }); // 714c49: call 0x6f09f0
        R.edi = (R.pop()) | 0; // 714c4e: pop edi
        R.esi = (R.pop()) | 0; // 714c4f: pop esi
        R.ebx = (R.pop()) | 0; // 714c50: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x224, 32)) | 0; // 714c51: add esp, 0x224
        return R.ret(1); // 714c57: ret 4
      default: throw new Error(`f_713fc0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
