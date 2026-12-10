// 0x866620 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4ca470=2c, 54a110=0t, 85fc50=7tc, 866830=2tcf
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_866620(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x866620;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x866620:
        R.push(0xffffffff); // 866620: push -1
        R.push(0x962a90); // 866622: push 0x962a90
        R.eax = (0) | 0; // 866627: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 86662d: push eax
        /* fs */ // 86662e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x54, 32)) | 0; // 866635: sub esp, 0x54
        R.push((R.ebx >>> 0)); // 866638: push ebx
        R.push((R.esi >>> 0)); // 866639: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 86663a: mov esi, ecx
        R.push((R.edi >>> 0)); // 86663c: push edi
        R.ecx = (((R.esp + 0x35) | 0)) | 0; // 86663d: lea ecx, [esp + 0x35]
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 866641: call 0x54a110
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 866646: xor ebx, ebx
        R.ecx = (((R.esp + 0x3d) | 0)) | 0; // 866648: lea ecx, [esp + 0x3d]
        R.m.w32(((R.esp + 0x68) | 0) >>> 0, (R.ebx >>> 0)); // 86664c: mov dword ptr [esp + 0x68], ebx
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 866650: call 0x54a110
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, 0xffffffff); // 866655: mov dword ptr [esp + 0x14], 0xffffffff
        R.m.w8(((R.esp + 0x59) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 86665d: mov byte ptr [esp + 0x59], bl
        R.m.w32(((R.esp + 0x5a) | 0) >>> 0, 0xffffffff); // 866661: mov dword ptr [esp + 0x5a], 0xffffffff
        R.m.w16(((R.esp + 0x4b) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 866669: mov word ptr [esp + 0x4b], bx
        R.m.w8(((R.esp + 0x5e) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 86666e: mov byte ptr [esp + 0x5e], bl
        R.m.w32(((R.esp + 0x50) | 0) >>> 0, (R.ebx >>> 0)); // 866672: mov dword ptr [esp + 0x50], ebx
        R.m.w32(((R.esp + 0x55) | 0) >>> 0, (R.ebx >>> 0)); // 866676: mov dword ptr [esp + 0x55], ebx
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ebx >>> 0)); // 86667a: mov dword ptr [esp + 0x18], ebx
        R.edi = (R.m.u32(((R.esp + 0x70) | 0) >>> 0)) | 0; // 86667e: mov edi, dword ptr [esp + 0x70]
        R.m.w32(((R.esp + 0x68) | 0) >>> 0, 0x1); // 866682: mov dword ptr [esp + 0x68], 1
        R.sub((R.edi >>> 0), (R.ebx >>> 0), 32); // 86668a: cmp edi, ebx
        if (!R.zf) { pc = 0x8666a4; continue; } // 86668c: jne 0x8666a4
        pc = 0x86668e; continue;
      case 0x86668e:
        R.edi = (R.pop()) | 0; // 86668e: pop edi
        R.esi = (R.pop()) | 0; // 86668f: pop esi
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 866690: mov al, 1
        R.ebx = (R.pop()) | 0; // 866692: pop ebx
        R.ecx = (R.m.u32(((R.esp + 0x54) | 0) >>> 0)) | 0; // 866693: mov ecx, dword ptr [esp + 0x54]
        /* fs */ // 866697: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x60, 32)) | 0; // 86669e: add esp, 0x60
        return R.ret(1); // 8666a1: ret 4
      case 0x8666a4:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8666a4: mov ecx, dword ptr [0xae1050]
        R.push((R.esi >>> 0)); // 8666aa: push esi
        R.push((R.edi >>> 0)); // 8666ab: push edi
        R.call(0x4ca470, { n: 2, thisEcx: false, calleeClean: true }); // 8666ac: call 0x4ca470
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x4f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8666b1: mov cl, byte ptr [esi + 0x4f]
        R.m.w8(((R.esp + 0x70) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 8666b4: mov byte ptr [esp + 0x70], al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.shr(((R.ecx >>> 0) & 0xff), 0x4, 8)) & 0xff) << 0)) | 0; // 8666b8: shr cl, 4
        R.sub(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 8666bb: cmp al, cl
        R.m.w8(((R.esp + 0xc) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 8666bd: mov byte ptr [esp + 0xc], cl
        if (!R.cL) { pc = 0x8666ef; continue; } // 8666c1: jge 0x8666ef
        pc = 0x8666c3; continue;
      case 0x8666c3:
        R.sub(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 8666c3: cmp al, bl
        if (R.zf) { pc = 0x8666ef; continue; } // 8666c5: je 0x8666ef
        pc = 0x8666c7; continue;
      case 0x8666c7:
        R.sub(((R.eax >>> 0) & 0xff), 0x7, 8); // 8666c7: cmp al, 7
        if (R.zf) { pc = 0x8666ef; continue; } // 8666c9: je 0x8666ef
        pc = 0x8666cb; continue;
      case 0x8666cb:
        R.eax = (R.m.u32(((R.esp + 0x70) | 0) >>> 0)) | 0; // 8666cb: mov eax, dword ptr [esp + 0x70]
        R.push((R.ebx >>> 0)); // 8666cf: push ebx
        R.push((R.ebx >>> 0)); // 8666d0: push ebx
        R.push(0xb); // 8666d1: push 0xb
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8666d3: mov edx, dword ptr [0xae23b4]
        R.push((R.eax >>> 0)); // 8666d9: push eax
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8666da: mov eax, dword ptr [esi + 4]
        R.push(0xffffffff); // 8666dd: push -1
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 8666df: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 8666e2: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8666e5: add ecx, eax
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8666e7: add edx, eax
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 8666e9: lea eax, [edx + ecx*4]
        R.push((R.eax >>> 0)); // 8666ec: push eax
        pc = 0x866711; continue; // 8666ed: jmp 0x866711
      case 0x8666ef:
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8666ef: mov eax, dword ptr [esi + 4]
        R.ecx = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 8666f2: mov ecx, dword ptr [esp + 0xc]
        R.push((R.ebx >>> 0)); // 8666f6: push ebx
        R.push((R.ebx >>> 0)); // 8666f7: push ebx
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 8666f8: lea edx, [eax + eax*8]
        R.push(0xb); // 8666fb: push 0xb
        R.push((R.ecx >>> 0)); // 8666fd: push ecx
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8666fe: mov ecx, dword ptr [0xae23b4]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 866704: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 866707: add edx, eax
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 866709: add ecx, eax
        R.push(0xffffffff); // 86670b: push -1
        R.edx = (((R.ecx + R.edx * 4) | 0)) | 0; // 86670d: lea edx, [ecx + edx*4]
        R.push((R.edx >>> 0)); // 866710: push edx
        pc = 0x866711; continue;
      case 0x866711:
        R.push((R.edi >>> 0)); // 866711: push edi
        R.ecx = (((R.esp + 0x2c) | 0)) | 0; // 866712: lea ecx, [esp + 0x2c]
        R.call(0x85fc50, { n: 7, thisEcx: true, calleeClean: true }); // 866716: call 0x85fc50
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 86671b: lea eax, [esp + 0x10]
        R.ecx = ((R.esi >>> 0)) | 0; // 86671f: mov ecx, esi
        R.push((R.eax >>> 0)); // 866721: push eax
        R.push((R.edi >>> 0)); // 866722: push edi
        R.call(0x866830, { n: 2, thisEcx: true, calleeClean: true, float: true }); // 866723: call 0x866830
        R.m.w32(((R.esp + 0x70) | 0) >>> 0, (R.eax >>> 0)); // 866728: mov dword ptr [esp + 0x70], eax
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 86672c: lea ecx, [esp + 0x10]
        R.fpush(R.m.s32(((R.esp + 0x70) | 0) >>> 0)); // 866730: fild dword ptr [esp + 0x70]
        R.push((R.ecx >>> 0)); // 866734: push ecx
        R.push((R.edi >>> 0)); // 866735: push edi
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 866736: lea ecx, [esp + 0x18]
        R.m.wf32(((R.esp + 0x14) | 0) >>> 0, R.st[0]); R.fpop(); // 86673a: fstp dword ptr [esp + 0x14]
        R.call(0x866830, { n: 2, thisEcx: true, calleeClean: true, float: true }); // 86673e: call 0x866830
        R.m.w32(((R.esp + 0x70) | 0) >>> 0, (R.eax >>> 0)); // 866743: mov dword ptr [esp + 0x70], eax
        R.fpush(R.m.s32(((R.esp + 0x70) | 0) >>> 0)); // 866747: fild dword ptr [esp + 0x70]
        R.fcom(R.st[0], 0.0); // 86674b: fcom dword ptr [0x968970]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 866751: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x40, 8); // 866753: test ah, 0x40
        if (!R.zf) { pc = 0x866766; continue; } // 866756: jne 0x866766
        pc = 0x866758; continue;
      case 0x866758:
        R.fpush(R.f32(((R.esp + 0xc) | 0))); // 866758: fld dword ptr [esp + 0xc]
        R.st[0] = R.st[0] * 100.0; // 86675c: fmul dword ptr [0x968960]
        R.st[1] = R.st[0] / R.st[1]; R.fpop(); // 866762: fdivrp st(1)
        pc = 0x86676e; continue; // 866764: jmp 0x86676e
      case 0x866766:
        R.fpop(); // 866766: fstp st(0)
        R.fpush(0.0); // 866768: fld dword ptr [0x968970]
        pc = 0x86676e; continue;
      case 0x86676e:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 86676e: xor edx, edx
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 866770: xor eax, eax
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esi + 0x27) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 866772: mov dx, word ptr [esi + 0x27]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((0xae2c92) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 866776: mov ax, word ptr [0xae2c92]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 86677c: sub eax, edx
        R.edx = (((R.m.u16(((R.esi + 0x25) | 0) >>> 0)) << 16 >> 16)) | 0; // 86677e: movsx edx, word ptr [esi + 0x25]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 866782: lea ecx, [eax + eax*8]
        R.eax = (((R.eax + R.ecx * 8) | 0)) | 0; // 866785: lea eax, [eax + ecx*8]
        R.ecx = (((R.m.u16(((0xae2c90) | 0) >>> 0)) << 16 >> 16)) | 0; // 866788: movsx ecx, word ptr [0xae2c90]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 86678f: lea eax, [eax + eax*4]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 866792: sub eax, edx
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 866794: add eax, ecx
        if (!R.sf) { pc = 0x86679c; continue; } // 866796: jns 0x86679c
        pc = 0x866798; continue;
      case 0x866798:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 866798: xor eax, eax
        pc = 0x8667a8; continue; // 86679a: jmp 0x8667a8
      case 0x86679c:
        R.sub((R.eax >>> 0), 0x1f4, 32); // 86679c: cmp eax, 0x1f4
        if (R.cLE) { pc = 0x8667a8; continue; } // 8667a1: jle 0x8667a8
        pc = 0x8667a3; continue;
      case 0x8667a3:
        R.eax = (0x1f4) | 0; // 8667a3: mov eax, 0x1f4
        pc = 0x8667a8; continue;
      case 0x8667a8:
        R.ecx = (((R.m.u8(((R.edi + 0x59) | 0) >>> 0)) << 24 >> 24)) | 0; // 8667a8: movsx ecx, byte ptr [edi + 0x59]
        R.m.w32(((R.esp + 0x70) | 0) >>> 0, (R.ecx >>> 0)); // 8667ac: mov dword ptr [esp + 0x70], ecx
        { const p = BigInt((((R.ecx >>> 0)) | 0)) * BigInt(15); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.ecx = (Number(BigInt.asIntN(32, p))) | 0; } // 8667b0: imul ecx, ecx, 0xf
        R.ecx = (R.add((R.ecx >>> 0), 0x64, 32)) | 0; // 8667b3: add ecx, 0x64
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 8667b6: cmp eax, ecx
        if (!R.cL) { pc = 0x8667dd; continue; } // 8667b8: jge 0x8667dd
        pc = 0x8667ba; continue;
      case 0x8667ba:
        R.fpush(R.m.s32(((R.esp + 0x70) | 0) >>> 0)); // 8667ba: fild dword ptr [esp + 0x70]
        R.edx = R.eax < 0 ? -1 : 0; // 8667be: cdq 
        R.st[0] = R.st[0] * 7.5; // 8667bf: fmul qword ptr [0x968eb0]
        { const t = R.st[0]; R.st[0] = R.st[1]; R.st[1] = t; } // 8667c5: fxch st(1)
        R.st[0] = R.st[0] + 50.0; // 8667c7: fadd dword ptr [0x969560]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 8667cd: sub eax, edx
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 8667cf: sar eax, 1
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 8667d1: faddp st(1)
        R.m.w32(((R.esp + 0x70) | 0) >>> 0, (R.eax >>> 0)); // 8667d3: mov dword ptr [esp + 0x70], eax
        R.fpush(R.m.s32(((R.esp + 0x70) | 0) >>> 0)); // 8667d7: fild dword ptr [esp + 0x70]
        R.st[1] = R.st[1] - R.st[0]; R.fpop(); // 8667db: fsubp st(1)
        pc = 0x8667dd; continue;
      case 0x8667dd:
        R.fcom(R.st[0], 50.0); // 8667dd: fcom dword ptr [0x969560]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 8667e3: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 8667e5: test ah, 1
        if (R.zf) { pc = 0x866802; continue; } // 8667e8: je 0x866802
        pc = 0x8667ea; continue;
      case 0x8667ea:
        R.edi = (R.pop()) | 0; // 8667ea: pop edi
        R.esi = (R.pop()) | 0; // 8667eb: pop esi
        R.fpop(); // 8667ec: fstp st(0)
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 8667ee: mov al, 1
        R.ebx = (R.pop()) | 0; // 8667f0: pop ebx
        R.ecx = (R.m.u32(((R.esp + 0x54) | 0) >>> 0)) | 0; // 8667f1: mov ecx, dword ptr [esp + 0x54]
        /* fs */ // 8667f5: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x60, 32)) | 0; // 8667fc: add esp, 0x60
        return R.ret(1); // 8667ff: ret 4
      case 0x866802:
        R.fcom(R.st[0], 80.0); R.fpop(); // 866802: fcomp dword ptr [0x96ff70]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 866808: fnstsw ax
        R.eax = ((R.eax & 0xffffff00) | (((0x3) & 0xff) << 0)) | 0; // 86680a: mov al, 3
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 86680c: test ah, 1
        if (!R.zf) { pc = 0x866813; continue; } // 86680f: jne 0x866813
        pc = 0x866811; continue;
      case 0x866811:
        R.eax = ((R.eax & 0xffffff00) | (((0x2) & 0xff) << 0)) | 0; // 866811: mov al, 2
        pc = 0x866813; continue;
      case 0x866813:
        R.ecx = (R.m.u32(((R.esp + 0x60) | 0) >>> 0)) | 0; // 866813: mov ecx, dword ptr [esp + 0x60]
        R.edi = (R.pop()) | 0; // 866817: pop edi
        R.esi = (R.pop()) | 0; // 866818: pop esi
        R.ebx = (R.pop()) | 0; // 866819: pop ebx
        /* fs */ // 86681a: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x60, 32)) | 0; // 866821: add esp, 0x60
        return R.ret(1); // 866824: ret 4
      default: throw new Error(`f_866620: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
