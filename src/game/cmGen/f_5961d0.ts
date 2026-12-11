// 0x5961d0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 53b900=1, 5986b0=0t, 5a8f60=0, 5cc7d0=0, 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t, 946fa0=3
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5961d0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5961d0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x5961d0:
        R.push((R.ebp >>> 0)); // 5961d0: push ebp
        R.ebp = ((R.esp >>> 0)) | 0; // 5961d1: mov ebp, esp
        R.esp = (R.logic((R.esp >>> 0) & 0xfffffff8, 32)) | 0; // 5961d3: and esp, 0xfffffff8
        R.esp = (R.sub((R.esp >>> 0), 0x214, 32)) | 0; // 5961d6: sub esp, 0x214
        R.push((R.ebx >>> 0)); // 5961dc: push ebx
        R.push((R.esi >>> 0)); // 5961dd: push esi
        R.push((R.edi >>> 0)); // 5961de: push edi
        R.edi = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 5961df: mov edi, dword ptr [ebp + 8]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 5961e2: xor ebx, ebx
        R.esi = ((R.ecx >>> 0)) | 0; // 5961e4: mov esi, ecx
        R.sub((R.edi >>> 0), (R.ebx >>> 0), 32); // 5961e6: cmp edi, ebx
        if (!R.zf) { pc = 0x596257; continue; } // 5961e8: jne 0x596257
        pc = 0x5961ea; continue;
      case 0x5961ea:
        R.eax = (((R.esp + 0x20) | 0)) | 0; // 5961ea: lea eax, [esp + 0x20]
        R.ecx = (((R.esp + 0x120) | 0)) | 0; // 5961ee: lea ecx, [esp + 0x120]
        R.push((R.eax >>> 0)); // 5961f5: push eax
        R.push((R.ecx >>> 0)); // 5961f6: push ecx
        R.push((R.ebx >>> 0)); // 5961f7: push ebx
        R.push((R.ebx >>> 0)); // 5961f8: push ebx
        R.push(0x9c8784); // 5961f9: push 0x9c8784
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5961fe: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 596203: add esp, 0x14
        R.edx = (((R.esp + 0x20) | 0)) | 0; // 596206: lea edx, [esp + 0x20]
        R.eax = (((R.esp + 0x120) | 0)) | 0; // 59620a: lea eax, [esp + 0x120]
        R.push(0x8e); // 596211: push 0x8e
        R.push((R.edx >>> 0)); // 596216: push edx
        R.push((R.eax >>> 0)); // 596217: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 596218: call 0x90d130
        R.push((R.eax >>> 0)); // 59621d: push eax
        R.push(0x9870e8); // 59621e: push 0x9870e8
        R.push(0xae24d0); // 596223: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 596228: call 0x944c9f
        R.push((R.ebx >>> 0)); // 59622d: push ebx
        R.push(0xae24d0); // 59622e: push 0xae24d0
        R.push(0x9870e0); // 596233: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 596238: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 59623d: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 596240: mov dword ptr [0xb67a34], ebx
        R.call(0x5cc7d0, { n: 0, thisEcx: false, calleeClean: false }); // 596246: call 0x5cc7d0
        R.call(0x5a8f60, { n: 0, thisEcx: false, calleeClean: false }); // 59624b: call 0x5a8f60
        R.push(0xffffffff); // 596250: push -1
        throw new Error('C++-undtagelse (0x945934)'); // 596252: call 0x945934
        pc = 0x596257; continue;
      case 0x596257:
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 596257: mov ecx, dword ptr [edi]
        R.push((R.edi >>> 0)); // 596259: push edi
        R.m.w32(((R.esi + 0x8) | 0) >>> 0, (R.ecx >>> 0)); // 59625a: mov dword ptr [esi + 8], ecx
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 59625d: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 596262: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 596265: test eax, eax
        if (R.zf) { pc = 0x596280; continue; } // 596267: je 0x596280
        pc = 0x596269; continue;
      case 0x596269:
        R.m.w32(((R.esi) | 0) >>> 0, (R.ebx >>> 0)); // 596269: mov dword ptr [esi], ebx
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.ebx >>> 0)); // 59626b: mov dword ptr [esi + 4], ebx
        R.m.w32(((R.esi + 0x10) | 0) >>> 0, (R.ebx >>> 0)); // 59626e: mov dword ptr [esi + 0x10], ebx
        R.m.w32(((R.esi + 0xc) | 0) >>> 0, (R.ebx >>> 0)); // 596271: mov dword ptr [esi + 0xc], ebx
        R.m.w32(((R.esi + 0x1c) | 0) >>> 0, (R.ebx >>> 0)); // 596274: mov dword ptr [esi + 0x1c], ebx
        R.edi = (R.pop()) | 0; // 596277: pop edi
        R.esi = (R.pop()) | 0; // 596278: pop esi
        R.ebx = (R.pop()) | 0; // 596279: pop ebx
        R.esp = ((R.ebp >>> 0)) | 0; // 59627a: mov esp, ebp
        R.ebp = (R.pop()) | 0; // 59627c: pop ebp
        return R.ret(1); // 59627d: ret 4
      case 0x596280:
        R.sub(R.m.u8(((R.edi + 0x64) | 0) >>> 0), 0x3, 8); // 596280: cmp byte ptr [edi + 0x64], 3
        if (!R.zf) { pc = 0x5962b4; continue; } // 596284: jne 0x5962b4
        pc = 0x596286; continue;
      case 0x596286:
        R.eax = (R.m.u32(((R.edi + 0x57) | 0) >>> 0)) | 0; // 596286: mov eax, dword ptr [edi + 0x57]
        R.ecx = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 596289: mov ecx, dword ptr [0xadadfc]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 59628f: cmp eax, ebx
        if (R.zf) { pc = 0x59629e; continue; } // 596291: je 0x59629e
        pc = 0x596293; continue;
      case 0x596293:
        R.sub((R.ecx >>> 0), (R.ebx >>> 0), 32); // 596293: cmp ecx, ebx
        if (R.zf) { pc = 0x59629e; continue; } // 596295: je 0x59629e
        pc = 0x596297; continue;
      case 0x596297:
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 596297: mov edx, dword ptr [eax]
        R.sub(R.m.u32(((R.ecx + R.edx * 4) | 0) >>> 0), (R.ebx >>> 0), 32); // 596299: cmp dword ptr [ecx + edx*4], ebx
        if (!R.zf) { pc = 0x5962b0; continue; } // 59629c: jne 0x5962b0
        pc = 0x59629e; continue;
      case 0x59629e:
        R.eax = (R.m.u32(((R.edi + 0x60) | 0) >>> 0)) | 0; // 59629e: mov eax, dword ptr [edi + 0x60]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 5962a1: cmp eax, ebx
        if (R.zf) { pc = 0x5962b4; continue; } // 5962a3: je 0x5962b4
        pc = 0x5962a5; continue;
      case 0x5962a5:
        R.sub((R.ecx >>> 0), (R.ebx >>> 0), 32); // 5962a5: cmp ecx, ebx
        if (R.zf) { pc = 0x5962b4; continue; } // 5962a7: je 0x5962b4
        pc = 0x5962a9; continue;
      case 0x5962a9:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5962a9: mov eax, dword ptr [eax]
        R.sub(R.m.u32(((R.ecx + R.eax * 4) | 0) >>> 0), (R.ebx >>> 0), 32); // 5962ab: cmp dword ptr [ecx + eax*4], ebx
        if (R.zf) { pc = 0x5962b4; continue; } // 5962ae: je 0x5962b4
        pc = 0x5962b0; continue;
      case 0x5962b0:
        R.m.w8(((R.edi + 0x64) | 0) >>> 0, 0x2); // 5962b0: mov byte ptr [edi + 0x64], 2
        pc = 0x5962b4; continue;
      case 0x5962b4:
        R.m.w32(((R.esi + 0x160) | 0) >>> 0, 0x3dcccccd); // 5962b4: mov dword ptr [esi + 0x160], 0x3dcccccd
        R.eax = (R.m.u32(((R.edi + 0x65) | 0) >>> 0)) | 0; // 5962be: mov eax, dword ptr [edi + 0x65]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 5962c1: cmp eax, ebx
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 5962c3: mov dword ptr [esp + 0x1c], eax
        if (R.zf) { pc = 0x596347; continue; } // 5962c7: je 0x596347
        pc = 0x5962c9; continue;
      case 0x5962c9:
        R.ecx = (((R.m.u16(((R.edi + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 5962c9: movsx ecx, word ptr [edi + 0x80]
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 5962d0: fild dword ptr [esp + 0x1c]
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.ecx >>> 0)); // 5962d4: mov dword ptr [esp + 0xc], ecx
        R.fpush(R.m.s32(((R.esp + 0xc) | 0) >>> 0)); // 5962d8: fild dword ptr [esp + 0xc]
        R.fpush(R.st[0]); // 5962dc: fld st(0)
        R.st[0] = R.st[0] * R.st[1]; // 5962de: fmul st(1)
        R.st[0] = R.st[0] * 1.5; // 5962e0: fmul qword ptr [0x968940]
        R.fpush(R.st[2]); // 5962e6: fld st(2)
        R.fcom(R.st[0], R.st[1]); R.fpop(); R.fpop(); // 5962e8: fcompp 
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 5962ea: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 5962ec: test ah, 1
        R.fpop(); // 5962ef: fstp st(0)
        if (R.zf) { pc = 0x596345; continue; } // 5962f1: je 0x596345
        pc = 0x5962f3; continue;
      case 0x5962f3:
        R.edi = (R.m.u32(((R.edi + 0x65) | 0) >>> 0)) | 0; // 5962f3: mov edi, dword ptr [edi + 0x65]
        R.eax = (0x66666667) | 0; // 5962f6: mov eax, 0x66666667
        { const p = BigInt(R.eax | 0) * BigInt((((R.edi >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 5962fb: imul edi
        R.m.wf64(((R.esp + 0x10) | 0) >>> 0, R.st[0]); R.fpop(); // 5962fd: fstp qword ptr [esp + 0x10]
        R.edx = (R.sar((R.edx >>> 0), 0x2, 32)) | 0; // 596301: sar edx, 2
        R.eax = ((R.edx >>> 0)) | 0; // 596304: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 596306: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 596309: add edx, eax
        R.push((R.edx >>> 0)); // 59630b: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 59630c: call 0x90cfc0
        R.edi = ((R.eax >>> 0)) | 0; // 596311: mov edi, eax
        R.eax = (0x66666667) | 0; // 596313: mov eax, 0x66666667
        { const p = BigInt(R.eax | 0) * BigInt(((R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 596318: imul dword ptr [esp + 0x20]
        R.edx = (R.sar((R.edx >>> 0), 0x2, 32)) | 0; // 59631c: sar edx, 2
        R.ecx = ((R.edx >>> 0)) | 0; // 59631f: mov ecx, edx
        R.ecx = (R.shr((R.ecx >>> 0), 0x1f, 32)) | 0; // 596321: shr ecx, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 596324: add edx, ecx
        R.push((R.edx >>> 0)); // 596326: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 596327: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 59632c: add esp, 8
        R.eax = (R.sub((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 59632f: sub eax, edi
        R.edi = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 596331: mov edi, dword ptr [ebp + 8]
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 596334: mov dword ptr [esp + 0xc], eax
        R.fpush(R.m.s32(((R.esp + 0xc) | 0) >>> 0)); // 596338: fild dword ptr [esp + 0xc]
        R.st[0] = R.st[0] + R.f64(((R.esp + 0x10) | 0)); // 59633c: fadd qword ptr [esp + 0x10]
        pc = 0x596582; continue; // 596340: jmp 0x596582
      case 0x596345:
        R.fpop(); // 596345: fstp st(0)
        pc = 0x596347; continue;
      case 0x596347:
        R.push(0x6); // 596347: push 6
        R.edx = (((R.edi + 0x4) | 0)) | 0; // 596349: lea edx, [edi + 4]
        R.push(0x9c877c); // 59634c: push 0x9c877c
        R.push((R.edx >>> 0)); // 596351: push edx
        R.call(0x946fa0, { n: 3, thisEcx: false, calleeClean: false }); // 596352: call 0x946fa0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 596357: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 59635a: test eax, eax
        if (!R.zf) { pc = 0x5963ba; continue; } // 59635c: jne 0x5963ba
        pc = 0x59635e; continue;
      case 0x59635e:
        R.eax = (R.m.u32(((R.edi + 0x65) | 0) >>> 0)) | 0; // 59635e: mov eax, dword ptr [edi + 0x65]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 596361: mov dword ptr [esp + 0x1c], eax
        R.edi = ((R.eax >>> 0)) | 0; // 596365: mov edi, eax
        R.eax = (0x66666667) | 0; // 596367: mov eax, 0x66666667
        { const p = BigInt(R.eax | 0) * BigInt((((R.edi >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 59636c: imul edi
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 59636e: fild dword ptr [esp + 0x1c]
        R.m.wf64(((R.esp + 0x10) | 0) >>> 0, R.st[0]); R.fpop(); // 596372: fstp qword ptr [esp + 0x10]
        R.edx = (R.sar((R.edx >>> 0), 0x2, 32)) | 0; // 596376: sar edx, 2
        R.ecx = ((R.edx >>> 0)) | 0; // 596379: mov ecx, edx
        R.ecx = (R.shr((R.ecx >>> 0), 0x1f, 32)) | 0; // 59637b: shr ecx, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 59637e: add edx, ecx
        R.push((R.edx >>> 0)); // 596380: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 596381: call 0x90cfc0
        R.edi = ((R.eax >>> 0)) | 0; // 596386: mov edi, eax
        R.eax = (0x66666667) | 0; // 596388: mov eax, 0x66666667
        { const p = BigInt(R.eax | 0) * BigInt(((R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 59638d: imul dword ptr [esp + 0x20]
        R.edx = (R.sar((R.edx >>> 0), 0x2, 32)) | 0; // 596391: sar edx, 2
        R.eax = ((R.edx >>> 0)) | 0; // 596394: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 596396: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 596399: add edx, eax
        R.push((R.edx >>> 0)); // 59639b: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 59639c: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5963a1: add esp, 8
        R.eax = (R.sub((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 5963a4: sub eax, edi
        R.edi = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 5963a6: mov edi, dword ptr [ebp + 8]
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 5963a9: mov dword ptr [esp + 0xc], eax
        R.fpush(R.m.s32(((R.esp + 0xc) | 0) >>> 0)); // 5963ad: fild dword ptr [esp + 0xc]
        R.st[0] = R.st[0] + R.f64(((R.esp + 0x10) | 0)); // 5963b1: fadd qword ptr [esp + 0x10]
        pc = 0x596582; continue; // 5963b5: jmp 0x596582
      case 0x5963ba:
        R.ecx = (((R.m.u16(((R.edi + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 5963ba: movsx ecx, word ptr [edi + 0x80]
        R.eax = (0x10624dd3) | 0; // 5963c1: mov eax, 0x10624dd3
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 5963c6: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x5, 32)) | 0; // 5963c8: sar edx, 5
        R.ecx = ((R.edx >>> 0)) | 0; // 5963cb: mov ecx, edx
        R.ecx = (R.shr((R.ecx >>> 0), 0x1f, 32)) | 0; // 5963cd: shr ecx, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 5963d0: add edx, ecx
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), -1, 8)) & 0xff) << 0)) | 0; // 5963d2: dec dl
        if (!R.sf) { pc = 0x5963d8; continue; } // 5963d4: jns 0x5963d8
        pc = 0x5963d6; continue;
      case 0x5963d6:
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) ^ ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 5963d6: xor dl, dl
        pc = 0x5963d8; continue;
      case 0x5963d8:
        R.ecx = (R.m.u32(((R.edi + 0x53) | 0) >>> 0)) | 0; // 5963d8: mov ecx, dword ptr [edi + 0x53]
        R.edx = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5963db: movsx edx, dl
        R.sub((R.ecx >>> 0), (R.ebx >>> 0), 32); // 5963de: cmp ecx, ebx
        R.fpush(R.f64(((R.edx * 8 + 0x9c8290) | 0))); // 5963e0: fld qword ptr [edx*8 + 0x9c8290]
        R.m.wf64(((R.esp + 0x10) | 0) >>> 0, R.st[0]); R.fpop(); // 5963e7: fstp qword ptr [esp + 0x10]
        if (R.zf) { pc = 0x5965ba; continue; } // 5963eb: je 0x5965ba
        pc = 0x5963f1; continue;
      case 0x5963f1:
        R.fpush(R.f64(((R.esp + 0x10) | 0))); // 5963f1: fld qword ptr [esp + 0x10]
        R.fcom(R.st[0], 0.0); R.fpop(); // 5963f5: fcomp qword ptr [0x9689a0]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 5963fb: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 5963fd: test ah, 0x41
        if (!R.zf) { pc = 0x5964da; continue; } // 596400: jne 0x5964da
        pc = 0x596406; continue;
      case 0x596406:
        R.eax = (((R.m.u8(((R.ecx + 0x7e) | 0) >>> 0)) << 24 >> 24)) | 0; // 596406: movsx eax, byte ptr [ecx + 0x7e]
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 59640a: mov dword ptr [esp + 0xc], eax
        R.fpush(R.m.s32(((R.esp + 0xc) | 0) >>> 0)); // 59640e: fild dword ptr [esp + 0xc]
        R.fcom(R.st[0], 1.0); // 596412: fcom qword ptr [0x967890]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 596418: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 59641a: test ah, 1
        if (R.zf) { pc = 0x596429; continue; } // 59641d: je 0x596429
        pc = 0x59641f; continue;
      case 0x59641f:
        R.fpop(); // 59641f: fstp st(0)
        R.fpush(1.0); // 596421: fld qword ptr [0x967890]
        pc = 0x59643e; continue; // 596427: jmp 0x59643e
      case 0x596429:
        R.fcom(R.st[0], 3.0); // 596429: fcom qword ptr [0x968930]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 59642f: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 596431: test ah, 0x41
        if (!R.zf) { pc = 0x59643e; continue; } // 596434: jne 0x59643e
        pc = 0x596436; continue;
      case 0x596436:
        R.fpop(); // 596436: fstp st(0)
        R.fpush(3.0); // 596438: fld qword ptr [0x968930]
        pc = 0x59643e; continue;
      case 0x59643e:
        R.eax = (((R.m.u8(((R.ecx + 0x85) | 0) >>> 0)) << 24 >> 24)) | 0; // 59643e: movsx eax, byte ptr [ecx + 0x85]
        R.ecx = ((R.eax >>> 0)) | 0; // 596445: mov ecx, eax
        { const p = BigInt((((R.eax >>> 0)) | 0)) * BigInt((((R.ecx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.ecx = (Number(BigInt.asIntN(32, p))) | 0; } // 596447: imul ecx, eax
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.ecx >>> 0)); // 59644a: mov dword ptr [esp + 0xc], ecx
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 59644e: mov eax, dword ptr [esi + 8]
        R.fpush(R.m.s32(((R.esp + 0xc) | 0) >>> 0)); // 596451: fild dword ptr [esp + 0xc]
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 596455: mov ecx, dword ptr [0xae23b4]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 59645b: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 59645e: shl edx, 4
        R.st[0] = R.st[0] * 0.05263157894736842; // 596461: fmul qword ptr [0x96a578]
        R.fpush(R.f64(((R.esp + 0x10) | 0))); // 596467: fld qword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 0.05; // 59646b: fmul qword ptr [0x967888]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 596471: add edx, eax
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 596473: add ecx, eax
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 596475: fmulp st(1)
        R.eax = (((R.m.u16(((R.ecx + R.edx * 4 + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 596477: movsx eax, word ptr [ecx + edx*4 + 0x80]
        R.st[0] = R.st[0] / R.st[1]; // 59647f: fdiv st(1)
        R.edx = ((R.eax >>> 0)) | 0; // 596481: mov edx, eax
        { const p = BigInt((((R.eax >>> 0)) | 0)) * BigInt((((R.edx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.edx = (Number(BigInt.asIntN(32, p))) | 0; } // 596483: imul edx, eax
        R.m.wf64(((R.esp + 0x10) | 0) >>> 0, R.st[0]); R.fpop(); // 596486: fstp qword ptr [esp + 0x10]
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.edx >>> 0)); // 59648a: mov dword ptr [esp + 0xc], edx
        R.fpop(); // 59648e: fstp st(0)
        R.fpush(R.m.s32(((R.esp + 0xc) | 0) >>> 0)); // 596490: fild dword ptr [esp + 0xc]
        R.st[0] = R.st[0] * 0.5; // 596494: fmul qword ptr [0x968968]
        R.ftol(); // 59649a: call 0x945640
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 59649f: mov dword ptr [esp + 0xc], eax
        R.fpush(R.m.s32(((R.esp + 0xc) | 0) >>> 0)); // 5964a3: fild dword ptr [esp + 0xc]
        R.fpush(R.f64(((R.esp + 0x10) | 0))); // 5964a7: fld qword ptr [esp + 0x10]
        R.fcom(R.st[0], R.st[1]); R.fpop(); // 5964ab: fcomp st(1)
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 5964ad: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 5964af: test ah, 0x41
        if (!R.zf) { pc = 0x5964ba; continue; } // 5964b2: jne 0x5964ba
        pc = 0x5964b4; continue;
      case 0x5964b4:
        R.m.wf64(((R.esp + 0x10) | 0) >>> 0, R.st[0]); R.fpop(); // 5964b4: fstp qword ptr [esp + 0x10]
        pc = 0x5964bc; continue; // 5964b8: jmp 0x5964bc
      case 0x5964ba:
        R.fpop(); // 5964ba: fstp st(0)
        pc = 0x5964bc; continue;
      case 0x5964bc:
        R.eax = (((R.m.u8(((R.edi + 0x64) | 0) >>> 0)) << 24 >> 24)) | 0; // 5964bc: movsx eax, byte ptr [edi + 0x64]
        R.eax = (R.sub((R.eax >>> 0), 0x2, 32)) | 0; // 5964c0: sub eax, 2
        if (R.zf) { pc = 0x5965ab; continue; } // 5964c3: je 0x5965ab
        pc = 0x5964c9; continue;
      case 0x5964c9:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 5964c9: dec eax
        if (!R.zf) { pc = 0x5964da; continue; } // 5964ca: jne 0x5964da
        pc = 0x5964cc; continue;
      case 0x5964cc:
        R.fpush(R.f64(((R.esp + 0x10) | 0))); // 5964cc: fld qword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 0.2; // 5964d0: fmul qword ptr [0x968918]
        pc = 0x5964d6; continue;
      case 0x5964d6:
        R.m.wf64(((R.esp + 0x10) | 0) >>> 0, R.st[0]); R.fpop(); // 5964d6: fstp qword ptr [esp + 0x10]
        pc = 0x5964da; continue;
      case 0x5964da:
        R.fpush(R.f64(((R.esp + 0x10) | 0))); // 5964da: fld qword ptr [esp + 0x10]
        R.fcom(R.st[0], 0.0); R.fpop(); // 5964de: fcomp qword ptr [0x9689a0]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 5964e4: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 5964e6: test ah, 1
        if (R.zf) { pc = 0x596509; continue; } // 5964e9: je 0x596509
        pc = 0x5964eb; continue;
      case 0x5964eb:
        R.push(0x2); // 5964eb: push 2
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5964ed: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5964f2: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5964f5: test eax, eax
        if (R.zf) { pc = 0x596509; continue; } // 5964f7: je 0x596509
        pc = 0x5964f9; continue;
      case 0x5964f9:
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, 0x0); // 5964f9: mov dword ptr [esp + 0x10], 0
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, 0x40e86a00); // 596501: mov dword ptr [esp + 0x14], 0x40e86a00
        pc = 0x596509; continue;
      case 0x596509:
        R.fpush(R.f64(((R.esp + 0x10) | 0))); // 596509: fld qword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 0.2; // 59650d: fmul qword ptr [0x968918]
        R.ftol(); // 596513: call 0x945640
        R.edi = ((R.eax >>> 0)) | 0; // 596518: mov edi, eax
        R.push((R.edi >>> 0)); // 59651a: push edi
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 59651b: call 0x90cfc0
        R.edx = ((R.eax >>> 0)) | 0; // 596520: mov edx, eax
        R.push((R.edi >>> 0)); // 596522: push edi
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edx >>> 0)); // 596523: mov dword ptr [esp + 0x14], edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 596527: call 0x90cfc0
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 59652c: mov ecx, dword ptr [esp + 0x14]
        R.edi = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 596530: mov edi, dword ptr [ebp + 8]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 596533: sub ecx, eax
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 596535: add esp, 8
        R.eax = (R.m.u32(((R.edi + 0x53) | 0) >>> 0)) | 0; // 596538: mov eax, dword ptr [edi + 0x53]
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.ecx >>> 0)); // 59653b: mov dword ptr [esp + 0xc], ecx
        R.fpush(R.m.s32(((R.esp + 0xc) | 0) >>> 0)); // 59653f: fild dword ptr [esp + 0xc]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 596543: cmp eax, ebx
        R.st[0] = R.st[0] + R.f64(((R.esp + 0x10) | 0)); // 596545: fadd qword ptr [esp + 0x10]
        if (R.zf) { pc = 0x596582; continue; } // 596549: je 0x596582
        pc = 0x59654b; continue;
      case 0x59654b:
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 59654b: mov edx, dword ptr [eax]
        R.eax = (R.m.u32(((0x9cf484) | 0) >>> 0)) | 0; // 59654d: mov eax, dword ptr [0x9cf484]
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 596552: cmp edx, eax
        if (!R.zf) { pc = 0x596582; continue; } // 596554: jne 0x596582
        pc = 0x596556; continue;
      case 0x596556:
        R.fcom(R.st[0], 250000.0); // 596556: fcom qword ptr [0x9688e0]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 59655c: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 59655e: test ah, 0x41
        if (!R.zf) { pc = 0x596582; continue; } // 596561: jne 0x596582
        pc = 0x596563; continue;
      case 0x596563:
        R.st[0] = R.st[0] - 250000.0; // 596563: fsub qword ptr [0x9688e0]
        R.st[0] = R.st[0] * 0.5; // 596569: fmul qword ptr [0x968968]
        R.st[0] = R.st[0] + 250000.0; // 59656f: fadd qword ptr [0x9688e0]
        R.ftol(); // 596575: call 0x945640
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 59657a: mov dword ptr [esp + 0xc], eax
        R.fpush(R.m.s32(((R.esp + 0xc) | 0) >>> 0)); // 59657e: fild dword ptr [esp + 0xc]
        pc = 0x596582; continue;
      case 0x596582:
        R.ftol(); // 596582: call 0x945640
        R.m.w32(((R.esi) | 0) >>> 0, (R.eax >>> 0)); // 596587: mov dword ptr [esi], eax
        R.ecx = ((R.esi >>> 0)) | 0; // 596589: mov ecx, esi
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.edx >>> 0)); // 59658b: mov dword ptr [esi + 4], edx
        R.call(0x5986b0, { n: 0, thisEcx: true, calleeClean: false }); // 59658e: call 0x5986b0
        R.sub(R.m.u8(((R.edi + 0x6d) | 0) >>> 0), ((R.ebx >>> 0) & 0xff), 8); // 596593: cmp byte ptr [edi + 0x6d], bl
        if (R.zf) { pc = 0x5965d8; continue; } // 596596: je 0x5965d8
        pc = 0x596598; continue;
      case 0x596598:
        R.sub(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 596598: cmp al, bl
        if (R.zf) { pc = 0x5965d8; continue; } // 59659a: je 0x5965d8
        pc = 0x59659c; continue;
      case 0x59659c:
        if (R.cLE) { pc = 0x5965cf; continue; } // 59659c: jle 0x5965cf
        pc = 0x59659e; continue;
      case 0x59659e:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 59659e: cmp al, 2
        if (!R.cLE) { pc = 0x5965cf; continue; } // 5965a0: jg 0x5965cf
        pc = 0x5965a2; continue;
      case 0x5965a2:
        R.m.w8(((R.esi + 0x166) | 0) >>> 0, 0x5); // 5965a2: mov byte ptr [esi + 0x166], 5
        pc = 0x5965df; continue; // 5965a9: jmp 0x5965df
      case 0x5965ab:
        R.fpush(R.f64(((R.esp + 0x10) | 0))); // 5965ab: fld qword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 0.3333333333333333; // 5965af: fmul qword ptr [0x968a80]
        pc = 0x5964d6; continue; // 5965b5: jmp 0x5964d6
      case 0x5965ba:
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, 0x0); // 5965ba: mov dword ptr [esp + 0x10], 0
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, 0x0); // 5965c2: mov dword ptr [esp + 0x14], 0
        pc = 0x596509; continue; // 5965ca: jmp 0x596509
      case 0x5965cf:
        R.m.w8(((R.esi + 0x166) | 0) >>> 0, 0xf); // 5965cf: mov byte ptr [esi + 0x166], 0xf
        pc = 0x5965df; continue; // 5965d6: jmp 0x5965df
      case 0x5965d8:
        R.m.w8(((R.esi + 0x166) | 0) >>> 0, 0xa); // 5965d8: mov byte ptr [esi + 0x166], 0xa
        pc = 0x5965df; continue;
      case 0x5965df:
        R.m.w8(((R.esi + 0x165) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5965df: mov byte ptr [esi + 0x165], bl
        R.m.w32(((R.esi + 0x70) | 0) >>> 0, (R.ebx >>> 0)); // 5965e5: mov dword ptr [esi + 0x70], ebx
        R.m.w32(((R.esi + 0x74) | 0) >>> 0, (R.ebx >>> 0)); // 5965e8: mov dword ptr [esi + 0x74], ebx
        R.m.w32(((R.esi + 0x80) | 0) >>> 0, (R.ebx >>> 0)); // 5965eb: mov dword ptr [esi + 0x80], ebx
        R.m.w32(((R.esi + 0x84) | 0) >>> 0, (R.ebx >>> 0)); // 5965f1: mov dword ptr [esi + 0x84], ebx
        R.m.w32(((R.esi + 0x88) | 0) >>> 0, (R.ebx >>> 0)); // 5965f7: mov dword ptr [esi + 0x88], ebx
        R.m.w32(((R.esi + 0x8c) | 0) >>> 0, (R.ebx >>> 0)); // 5965fd: mov dword ptr [esi + 0x8c], ebx
        R.m.w32(((R.esi + 0x90) | 0) >>> 0, (R.ebx >>> 0)); // 596603: mov dword ptr [esi + 0x90], ebx
        R.m.w32(((R.esi + 0x94) | 0) >>> 0, (R.ebx >>> 0)); // 596609: mov dword ptr [esi + 0x94], ebx
        R.m.w32(((R.esi + 0x98) | 0) >>> 0, (R.ebx >>> 0)); // 59660f: mov dword ptr [esi + 0x98], ebx
        R.m.w32(((R.esi + 0x9c) | 0) >>> 0, (R.ebx >>> 0)); // 596615: mov dword ptr [esi + 0x9c], ebx
        R.m.w32(((R.esi + 0xa0) | 0) >>> 0, (R.ebx >>> 0)); // 59661b: mov dword ptr [esi + 0xa0], ebx
        R.m.w32(((R.esi + 0x78) | 0) >>> 0, (R.ebx >>> 0)); // 596621: mov dword ptr [esi + 0x78], ebx
        R.m.w32(((R.esi + 0x7c) | 0) >>> 0, (R.ebx >>> 0)); // 596624: mov dword ptr [esi + 0x7c], ebx
        R.m.w32(((R.esi + 0xa4) | 0) >>> 0, (R.ebx >>> 0)); // 596627: mov dword ptr [esi + 0xa4], ebx
        R.m.w32(((R.esi + 0xa8) | 0) >>> 0, (R.ebx >>> 0)); // 59662d: mov dword ptr [esi + 0xa8], ebx
        R.m.w32(((R.esi + 0xac) | 0) >>> 0, (R.ebx >>> 0)); // 596633: mov dword ptr [esi + 0xac], ebx
        R.m.w32(((R.esi + 0xb0) | 0) >>> 0, (R.ebx >>> 0)); // 596639: mov dword ptr [esi + 0xb0], ebx
        R.m.w32(((R.esi + 0xb4) | 0) >>> 0, (R.ebx >>> 0)); // 59663f: mov dword ptr [esi + 0xb4], ebx
        R.m.w32(((R.esi + 0xb8) | 0) >>> 0, (R.ebx >>> 0)); // 596645: mov dword ptr [esi + 0xb8], ebx
        R.m.w32(((R.esi + 0xbc) | 0) >>> 0, (R.ebx >>> 0)); // 59664b: mov dword ptr [esi + 0xbc], ebx
        R.m.w32(((R.esi + 0x20) | 0) >>> 0, (R.ebx >>> 0)); // 596651: mov dword ptr [esi + 0x20], ebx
        R.m.w32(((R.esi + 0x24) | 0) >>> 0, (R.ebx >>> 0)); // 596654: mov dword ptr [esi + 0x24], ebx
        R.m.w32(((R.esi + 0x30) | 0) >>> 0, (R.ebx >>> 0)); // 596657: mov dword ptr [esi + 0x30], ebx
        R.m.w32(((R.esi + 0x34) | 0) >>> 0, (R.ebx >>> 0)); // 59665a: mov dword ptr [esi + 0x34], ebx
        R.m.w32(((R.esi + 0x38) | 0) >>> 0, (R.ebx >>> 0)); // 59665d: mov dword ptr [esi + 0x38], ebx
        R.m.w32(((R.esi + 0x3c) | 0) >>> 0, (R.ebx >>> 0)); // 596660: mov dword ptr [esi + 0x3c], ebx
        R.m.w32(((R.esi + 0x40) | 0) >>> 0, (R.ebx >>> 0)); // 596663: mov dword ptr [esi + 0x40], ebx
        R.m.w32(((R.esi + 0x44) | 0) >>> 0, (R.ebx >>> 0)); // 596666: mov dword ptr [esi + 0x44], ebx
        R.m.w32(((R.esi + 0x48) | 0) >>> 0, (R.ebx >>> 0)); // 596669: mov dword ptr [esi + 0x48], ebx
        R.m.w32(((R.esi + 0x4c) | 0) >>> 0, (R.ebx >>> 0)); // 59666c: mov dword ptr [esi + 0x4c], ebx
        R.m.w32(((R.esi + 0x50) | 0) >>> 0, (R.ebx >>> 0)); // 59666f: mov dword ptr [esi + 0x50], ebx
        R.m.w32(((R.esi + 0x28) | 0) >>> 0, (R.ebx >>> 0)); // 596672: mov dword ptr [esi + 0x28], ebx
        R.m.w32(((R.esi + 0x2c) | 0) >>> 0, (R.ebx >>> 0)); // 596675: mov dword ptr [esi + 0x2c], ebx
        R.m.w32(((R.esi + 0x54) | 0) >>> 0, (R.ebx >>> 0)); // 596678: mov dword ptr [esi + 0x54], ebx
        R.m.w32(((R.esi + 0x58) | 0) >>> 0, (R.ebx >>> 0)); // 59667b: mov dword ptr [esi + 0x58], ebx
        R.m.w32(((R.esi + 0x5c) | 0) >>> 0, (R.ebx >>> 0)); // 59667e: mov dword ptr [esi + 0x5c], ebx
        R.m.w32(((R.esi + 0x60) | 0) >>> 0, (R.ebx >>> 0)); // 596681: mov dword ptr [esi + 0x60], ebx
        R.m.w32(((R.esi + 0x64) | 0) >>> 0, (R.ebx >>> 0)); // 596684: mov dword ptr [esi + 0x64], ebx
        R.m.w32(((R.esi + 0x68) | 0) >>> 0, (R.ebx >>> 0)); // 596687: mov dword ptr [esi + 0x68], ebx
        R.m.w32(((R.esi + 0x6c) | 0) >>> 0, (R.ebx >>> 0)); // 59668a: mov dword ptr [esi + 0x6c], ebx
        R.m.w32(((R.esi + 0x110) | 0) >>> 0, (R.ebx >>> 0)); // 59668d: mov dword ptr [esi + 0x110], ebx
        R.m.w32(((R.esi + 0x114) | 0) >>> 0, (R.ebx >>> 0)); // 596693: mov dword ptr [esi + 0x114], ebx
        R.m.w32(((R.esi + 0x120) | 0) >>> 0, (R.ebx >>> 0)); // 596699: mov dword ptr [esi + 0x120], ebx
        R.m.w32(((R.esi + 0x124) | 0) >>> 0, (R.ebx >>> 0)); // 59669f: mov dword ptr [esi + 0x124], ebx
        R.m.w32(((R.esi + 0x128) | 0) >>> 0, (R.ebx >>> 0)); // 5966a5: mov dword ptr [esi + 0x128], ebx
        R.m.w32(((R.esi + 0x12c) | 0) >>> 0, (R.ebx >>> 0)); // 5966ab: mov dword ptr [esi + 0x12c], ebx
        R.m.w32(((R.esi + 0x130) | 0) >>> 0, (R.ebx >>> 0)); // 5966b1: mov dword ptr [esi + 0x130], ebx
        R.m.w32(((R.esi + 0x134) | 0) >>> 0, (R.ebx >>> 0)); // 5966b7: mov dword ptr [esi + 0x134], ebx
        R.m.w32(((R.esi + 0x118) | 0) >>> 0, (R.ebx >>> 0)); // 5966bd: mov dword ptr [esi + 0x118], ebx
        R.m.w32(((R.esi + 0xc0) | 0) >>> 0, (R.ebx >>> 0)); // 5966c3: mov dword ptr [esi + 0xc0], ebx
        R.m.w32(((R.esi + 0xc8) | 0) >>> 0, (R.ebx >>> 0)); // 5966c9: mov dword ptr [esi + 0xc8], ebx
        R.m.w32(((R.esi + 0x138) | 0) >>> 0, (R.ebx >>> 0)); // 5966cf: mov dword ptr [esi + 0x138], ebx
        R.m.w32(((R.esi + 0x13c) | 0) >>> 0, (R.ebx >>> 0)); // 5966d5: mov dword ptr [esi + 0x13c], ebx
        R.m.w32(((R.esi + 0x140) | 0) >>> 0, (R.ebx >>> 0)); // 5966db: mov dword ptr [esi + 0x140], ebx
        R.m.w32(((R.esi + 0x11c) | 0) >>> 0, (R.ebx >>> 0)); // 5966e1: mov dword ptr [esi + 0x11c], ebx
        R.m.w32(((R.esi + 0x144) | 0) >>> 0, (R.ebx >>> 0)); // 5966e7: mov dword ptr [esi + 0x144], ebx
        R.m.w32(((R.esi + 0x148) | 0) >>> 0, (R.ebx >>> 0)); // 5966ed: mov dword ptr [esi + 0x148], ebx
        R.m.w32(((R.esi + 0x14c) | 0) >>> 0, (R.ebx >>> 0)); // 5966f3: mov dword ptr [esi + 0x14c], ebx
        R.m.w32(((R.esi + 0x150) | 0) >>> 0, (R.ebx >>> 0)); // 5966f9: mov dword ptr [esi + 0x150], ebx
        R.m.w32(((R.esi + 0x154) | 0) >>> 0, (R.ebx >>> 0)); // 5966ff: mov dword ptr [esi + 0x154], ebx
        R.m.w32(((R.esi + 0x158) | 0) >>> 0, (R.ebx >>> 0)); // 596705: mov dword ptr [esi + 0x158], ebx
        R.m.w32(((R.esi + 0x15c) | 0) >>> 0, (R.ebx >>> 0)); // 59670b: mov dword ptr [esi + 0x15c], ebx
        R.m.w32(((R.esi + 0xc4) | 0) >>> 0, (R.ebx >>> 0)); // 596711: mov dword ptr [esi + 0xc4], ebx
        R.m.w32(((R.esi + 0xd0) | 0) >>> 0, (R.ebx >>> 0)); // 596717: mov dword ptr [esi + 0xd0], ebx
        R.m.w32(((R.esi + 0xd4) | 0) >>> 0, (R.ebx >>> 0)); // 59671d: mov dword ptr [esi + 0xd4], ebx
        R.m.w32(((R.esi + 0xd8) | 0) >>> 0, (R.ebx >>> 0)); // 596723: mov dword ptr [esi + 0xd8], ebx
        R.m.w32(((R.esi + 0xdc) | 0) >>> 0, (R.ebx >>> 0)); // 596729: mov dword ptr [esi + 0xdc], ebx
        R.m.w32(((R.esi + 0xe0) | 0) >>> 0, (R.ebx >>> 0)); // 59672f: mov dword ptr [esi + 0xe0], ebx
        R.m.w32(((R.esi + 0xe4) | 0) >>> 0, (R.ebx >>> 0)); // 596735: mov dword ptr [esi + 0xe4], ebx
        R.m.w32(((R.esi + 0xe8) | 0) >>> 0, (R.ebx >>> 0)); // 59673b: mov dword ptr [esi + 0xe8], ebx
        R.m.w32(((R.esi + 0xec) | 0) >>> 0, (R.ebx >>> 0)); // 596741: mov dword ptr [esi + 0xec], ebx
        R.m.w32(((R.esi + 0xf0) | 0) >>> 0, (R.ebx >>> 0)); // 596747: mov dword ptr [esi + 0xf0], ebx
        R.m.w32(((R.esi + 0xcc) | 0) >>> 0, (R.ebx >>> 0)); // 59674d: mov dword ptr [esi + 0xcc], ebx
        R.m.w32(((R.esi + 0xf4) | 0) >>> 0, (R.ebx >>> 0)); // 596753: mov dword ptr [esi + 0xf4], ebx
        R.m.w32(((R.esi + 0xf8) | 0) >>> 0, (R.ebx >>> 0)); // 596759: mov dword ptr [esi + 0xf8], ebx
        R.m.w32(((R.esi + 0xfc) | 0) >>> 0, (R.ebx >>> 0)); // 59675f: mov dword ptr [esi + 0xfc], ebx
        R.m.w32(((R.esi + 0x100) | 0) >>> 0, (R.ebx >>> 0)); // 596765: mov dword ptr [esi + 0x100], ebx
        R.m.w32(((R.esi + 0x104) | 0) >>> 0, (R.ebx >>> 0)); // 59676b: mov dword ptr [esi + 0x104], ebx
        R.m.w32(((R.esi + 0x108) | 0) >>> 0, (R.ebx >>> 0)); // 596771: mov dword ptr [esi + 0x108], ebx
        R.m.w32(((R.esi + 0x10c) | 0) >>> 0, (R.ebx >>> 0)); // 596777: mov dword ptr [esi + 0x10c], ebx
        R.m.w32(((R.esi + 0x18) | 0) >>> 0, (R.ebx >>> 0)); // 59677d: mov dword ptr [esi + 0x18], ebx
        R.m.w8(((R.esi + 0x164) | 0) >>> 0, 0x3); // 596780: mov byte ptr [esi + 0x164], 3
        R.m.w32(((R.esi + 0x1c) | 0) >>> 0, (R.ebx >>> 0)); // 596787: mov dword ptr [esi + 0x1c], ebx
        R.ecx = (R.m.u32(((R.edi + 0x53) | 0) >>> 0)) | 0; // 59678a: mov ecx, dword ptr [edi + 0x53]
        R.sub((R.ecx >>> 0), (R.ebx >>> 0), 32); // 59678d: cmp ecx, ebx
        if (R.zf) { pc = 0x5968c2; continue; } // 59678f: je 0x5968c2
        pc = 0x596795; continue;
      case 0x596795:
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 596795: mov ecx, dword ptr [ecx]
        R.edx = (R.m.u32(((0x9cf2e4) | 0) >>> 0)) | 0; // 596797: mov edx, dword ptr [0x9cf2e4]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 59679d: cmp ecx, edx
        if (R.zf) { pc = 0x5967b5; continue; } // 59679f: je 0x5967b5
        pc = 0x5967a1; continue;
      case 0x5967a1:
        R.sub((R.ecx >>> 0), R.m.u32(((0x9cf360) | 0) >>> 0), 32); // 5967a1: cmp ecx, dword ptr [0x9cf360]
        if (R.zf) { pc = 0x5967b5; continue; } // 5967a7: je 0x5967b5
        pc = 0x5967a9; continue;
      case 0x5967a9:
        R.sub((R.ecx >>> 0), R.m.u32(((0x9cf488) | 0) >>> 0), 32); // 5967a9: cmp ecx, dword ptr [0x9cf488]
        if (!R.zf) { pc = 0x5968c2; continue; } // 5967af: jne 0x5968c2
        pc = 0x5967b5; continue;
      case 0x5967b5:
        R.edi = ((R.edi & 0xffff0000) | (((R.m.u16(((R.edi + 0x80) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5967b5: mov di, word ptr [edi + 0x80]
        R.sub(((R.edi >>> 0) & 0xffff), 0x128e, 16); // 5967bc: cmp di, 0x128e
        if (R.cLE) { pc = 0x5968c2; continue; } // 5967c1: jle 0x5968c2
        pc = 0x5967c7; continue;
      case 0x5967c7:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 5967c7: cmp al, 2
        if (R.zf) { pc = 0x5967d3; continue; } // 5967c9: je 0x5967d3
        pc = 0x5967cb; continue;
      case 0x5967cb:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 5967cb: cmp al, 1
        if (!R.zf) { pc = 0x5968c2; continue; } // 5967cd: jne 0x5968c2
        pc = 0x5967d3; continue;
      case 0x5967d3:
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5967d3: movsx edx, al
        R.edx = (R.sub((R.edx >>> 0), (R.ebx >>> 0), 32)) | 0; // 5967d6: sub edx, ebx
        R.ecx = ((R.edi >>> 0)) | 0; // 5967d8: mov ecx, edi
        if (R.zf) { pc = 0x596803; continue; } // 5967da: je 0x596803
        pc = 0x5967dc; continue;
      case 0x5967dc:
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 5967dc: dec edx
        if (R.zf) { pc = 0x5967eb; continue; } // 5967dd: je 0x5967eb
        pc = 0x5967df; continue;
      case 0x5967df:
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 5967df: dec edx
        if (!R.zf) { pc = 0x596811; continue; } // 5967e0: jne 0x596811
        pc = 0x5967e2; continue;
      case 0x5967e2:
        R.ecx = (((R.edi + R.edi + -0x128e) | 0)) | 0; // 5967e2: lea ecx, [edi + edi - 0x128e]
        pc = 0x596811; continue; // 5967e9: jmp 0x596811
      case 0x5967eb:
        R.sub(((R.edi >>> 0) & 0xffff), 0x1482, 16); // 5967eb: cmp di, 0x1482
        if (R.cLE) { pc = 0x5967fb; continue; } // 5967f0: jle 0x5967fb
        pc = 0x5967f2; continue;
      case 0x5967f2:
        R.ecx = (((R.edi + R.edi + -0x1482) | 0)) | 0; // 5967f2: lea ecx, [edi + edi - 0x1482]
        pc = 0x596811; continue; // 5967f9: jmp 0x596811
      case 0x5967fb:
        R.ecx = (R.add((R.ecx >>> 0), 0xfa, 32)) | 0; // 5967fb: add ecx, 0xfa
        pc = 0x596811; continue; // 596801: jmp 0x596811
      case 0x596803:
        R.sub(((R.edi >>> 0) & 0xffff), 0x1676, 16); // 596803: cmp di, 0x1676
        if (R.cLE) { pc = 0x596811; continue; } // 596808: jle 0x596811
        pc = 0x59680a; continue;
      case 0x59680a:
        R.ecx = (((R.edi + R.edi + -0x1676) | 0)) | 0; // 59680a: lea ecx, [edi + edi - 0x1676]
        pc = 0x596811; continue;
      case 0x596811:
        R.edx = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 596811: mov edx, dword ptr [ebp + 8]
        R.sub(R.m.u8(((R.edx + 0x82) | 0) >>> 0), ((R.ebx >>> 0) & 0xff), 8); // 596814: cmp byte ptr [edx + 0x82], bl
        if (R.zf) { pc = 0x59686f; continue; } // 59681a: je 0x59686f
        pc = 0x59681c; continue;
      case 0x59681c:
        R.sub(((R.ecx >>> 0) & 0xffff), 0x1676, 16); // 59681c: cmp cx, 0x1676
        if (!R.cL) { pc = 0x59683c; continue; } // 596821: jge 0x59683c
        pc = 0x596823; continue;
      case 0x596823:
        R.eax = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 596823: movsx eax, cx
        R.eax = (R.sub((R.eax >>> 0), 0x4e2, 32)) | 0; // 596826: sub eax, 0x4e2
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 59682b: lea eax, [eax + eax*2]
        R.eax = (R.shl((R.eax >>> 0), 0x1, 32)) | 0; // 59682e: shl eax, 1
        R.m.w32(((R.esi + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 596830: mov dword ptr [esi + 0x14], eax
        R.edi = (R.pop()) | 0; // 596833: pop edi
        R.esi = (R.pop()) | 0; // 596834: pop esi
        R.ebx = (R.pop()) | 0; // 596835: pop ebx
        R.esp = ((R.ebp >>> 0)) | 0; // 596836: mov esp, ebp
        R.ebp = (R.pop()) | 0; // 596838: pop ebp
        return R.ret(1); // 596839: ret 4
      case 0x59683c:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 59683c: cmp al, 1
        if (!R.zf) { pc = 0x596856; continue; } // 59683e: jne 0x596856
        pc = 0x596840; continue;
      case 0x596840:
        R.ecx = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 596840: movsx ecx, cx
        R.edx = (((R.ecx * 8 + -0x2710) | 0)) | 0; // 596843: lea edx, [ecx*8 - 0x2710]
        R.m.w32(((R.esi + 0x14) | 0) >>> 0, (R.edx >>> 0)); // 59684a: mov dword ptr [esi + 0x14], edx
        R.edi = (R.pop()) | 0; // 59684d: pop edi
        R.esi = (R.pop()) | 0; // 59684e: pop esi
        R.ebx = (R.pop()) | 0; // 59684f: pop ebx
        R.esp = ((R.ebp >>> 0)) | 0; // 596850: mov esp, ebp
        R.ebp = (R.pop()) | 0; // 596852: pop ebp
        return R.ret(1); // 596853: ret 4
      case 0x596856:
        R.eax = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 596856: movsx eax, cx
        R.eax = (R.sub((R.eax >>> 0), 0x4e2, 32)) | 0; // 596859: sub eax, 0x4e2
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 59685e: lea eax, [eax + eax*4]
        R.eax = (R.shl((R.eax >>> 0), 0x1, 32)) | 0; // 596861: shl eax, 1
        R.m.w32(((R.esi + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 596863: mov dword ptr [esi + 0x14], eax
        R.edi = (R.pop()) | 0; // 596866: pop edi
        R.esi = (R.pop()) | 0; // 596867: pop esi
        R.ebx = (R.pop()) | 0; // 596868: pop ebx
        R.esp = ((R.ebp >>> 0)) | 0; // 596869: mov esp, ebp
        R.ebp = (R.pop()) | 0; // 59686b: pop ebp
        return R.ret(1); // 59686c: ret 4
      case 0x59686f:
        R.sub(((R.ecx >>> 0) & 0xffff), 0x1676, 16); // 59686f: cmp cx, 0x1676
        if (!R.cL) { pc = 0x59688f; continue; } // 596874: jge 0x59688f
        pc = 0x596876; continue;
      case 0x596876:
        R.eax = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 596876: movsx eax, cx
        R.eax = (R.sub((R.eax >>> 0), 0x2ee, 32)) | 0; // 596879: sub eax, 0x2ee
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 59687e: lea ecx, [eax + eax*2]
        R.ecx = (R.shl((R.ecx >>> 0), 0x1, 32)) | 0; // 596881: shl ecx, 1
        R.m.w32(((R.esi + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 596883: mov dword ptr [esi + 0x14], ecx
        R.edi = (R.pop()) | 0; // 596886: pop edi
        R.esi = (R.pop()) | 0; // 596887: pop esi
        R.ebx = (R.pop()) | 0; // 596888: pop ebx
        R.esp = ((R.ebp >>> 0)) | 0; // 596889: mov esp, ebp
        R.ebp = (R.pop()) | 0; // 59688b: pop ebp
        return R.ret(1); // 59688c: ret 4
      case 0x59688f:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 59688f: cmp al, 1
        if (!R.zf) { pc = 0x5968a9; continue; } // 596891: jne 0x5968a9
        pc = 0x596893; continue;
      case 0x596893:
        R.edx = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 596893: movsx edx, cx
        R.eax = (((R.edx * 8 + -0x1770) | 0)) | 0; // 596896: lea eax, [edx*8 - 0x1770]
        R.m.w32(((R.esi + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 59689d: mov dword ptr [esi + 0x14], eax
        R.edi = (R.pop()) | 0; // 5968a0: pop edi
        R.esi = (R.pop()) | 0; // 5968a1: pop esi
        R.ebx = (R.pop()) | 0; // 5968a2: pop ebx
        R.esp = ((R.ebp >>> 0)) | 0; // 5968a3: mov esp, ebp
        R.ebp = (R.pop()) | 0; // 5968a5: pop ebp
        return R.ret(1); // 5968a6: ret 4
      case 0x5968a9:
        R.eax = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5968a9: movsx eax, cx
        R.eax = (R.sub((R.eax >>> 0), 0x2ee, 32)) | 0; // 5968ac: sub eax, 0x2ee
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 5968b1: lea ecx, [eax + eax*4]
        R.ecx = (R.shl((R.ecx >>> 0), 0x1, 32)) | 0; // 5968b4: shl ecx, 1
        R.m.w32(((R.esi + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 5968b6: mov dword ptr [esi + 0x14], ecx
        R.edi = (R.pop()) | 0; // 5968b9: pop edi
        R.esi = (R.pop()) | 0; // 5968ba: pop esi
        R.ebx = (R.pop()) | 0; // 5968bb: pop ebx
        R.esp = ((R.ebp >>> 0)) | 0; // 5968bc: mov esp, ebp
        R.ebp = (R.pop()) | 0; // 5968be: pop ebp
        return R.ret(1); // 5968bf: ret 4
      case 0x5968c2:
        R.m.w32(((R.esi + 0x14) | 0) >>> 0, (R.ebx >>> 0)); // 5968c2: mov dword ptr [esi + 0x14], ebx
        R.edi = (R.pop()) | 0; // 5968c5: pop edi
        R.esi = (R.pop()) | 0; // 5968c6: pop esi
        R.ebx = (R.pop()) | 0; // 5968c7: pop ebx
        R.esp = ((R.ebp >>> 0)) | 0; // 5968c8: mov esp, ebp
        R.ebp = (R.pop()) | 0; // 5968ca: pop ebp
        return R.ret(1); // 5968cb: ret 4
      default: throw new Error(`f_5961d0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
