// 0x949399 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_949399(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x949399;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x949399:
        R.push((R.ebp >>> 0)); // 949399: push ebp
        R.ebp = ((R.esp >>> 0)) | 0; // 94939a: mov ebp, esp
        R.esp = (R.sub((R.esp >>> 0), 0xc, 32)) | 0; // 94939c: sub esp, 0xc
        R.ecx = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 94939f: mov ecx, dword ptr [ebp + 8]
        R.eax = (R.m.u32(((R.ebp + 0x10) | 0) >>> 0)) | 0; // 9493a2: mov eax, dword ptr [ebp + 0x10]
        R.push((R.ebx >>> 0)); // 9493a5: push ebx
        R.push((R.esi >>> 0)); // 9493a6: push esi
        R.push((R.edi >>> 0)); // 9493a7: push edi
        R.edi = (R.m.u32(((R.ebp + 0xc) | 0) >>> 0)) | 0; // 9493a8: mov edi, dword ptr [ebp + 0xc]
        R.edx = ((R.edi >>> 0)) | 0; // 9493ab: mov edx, edi
        R.esi = (((R.eax + 0x17) | 0)) | 0; // 9493ad: lea esi, [eax + 0x17]
        R.edx = (R.sub((R.edx >>> 0), R.m.u32(((R.ecx + 0xc) | 0) >>> 0), 32)) | 0; // 9493b0: sub edx, dword ptr [ecx + 0xc]
        R.eax = (R.m.u32(((R.ecx + 0x10) | 0) >>> 0)) | 0; // 9493b3: mov eax, dword ptr [ecx + 0x10]
        R.esi = (R.logic((R.esi >>> 0) & 0xfffffff0, 32)) | 0; // 9493b6: and esi, 0xfffffff0
        R.edx = (R.shr((R.edx >>> 0), 0xf, 32)) | 0; // 9493b9: shr edx, 0xf
        R.ecx = ((R.edx >>> 0)) | 0; // 9493bc: mov ecx, edx
        { const p = BigInt((((R.ecx >>> 0)) | 0)) * BigInt(516); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.ecx = (Number(BigInt.asIntN(32, p))) | 0; } // 9493be: imul ecx, ecx, 0x204
        R.ecx = (((R.ecx + R.eax + 0x144) | 0)) | 0; // 9493c4: lea ecx, [ecx + eax + 0x144]
        R.m.w32(((R.ebp + -0xc) | 0) >>> 0, (R.ecx >>> 0)); // 9493cb: mov dword ptr [ebp - 0xc], ecx
        R.ecx = (R.m.u32(((R.edi + -0x4) | 0) >>> 0)) | 0; // 9493ce: mov ecx, dword ptr [edi - 4]
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 9493d1: dec ecx
        R.sub((R.esi >>> 0), (R.ecx >>> 0), 32); // 9493d2: cmp esi, ecx
        R.m.w32(((R.ebp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 9493d4: mov dword ptr [ebp + 0x10], ecx
        R.ebx = (R.m.u32(((R.ecx + R.edi + -0x4) | 0) >>> 0)) | 0; // 9493d7: mov ebx, dword ptr [ecx + edi - 4]
        R.edi = (((R.ecx + R.edi + -0x4) | 0)) | 0; // 9493db: lea edi, [ecx + edi - 4]
        R.m.w32(((R.ebp + -0x4) | 0) >>> 0, (R.ebx >>> 0)); // 9493df: mov dword ptr [ebp - 4], ebx
        if (R.cLE) { pc = 0x949547; continue; } // 9493e2: jle 0x949547
        pc = 0x9493e8; continue;
      case 0x9493e8:
        R.logic(((R.ebx >>> 0) & 0xff) & 0x1, 8); // 9493e8: test bl, 1
        if (!R.zf) { pc = 0x949540; continue; } // 9493eb: jne 0x949540
        pc = 0x9493f1; continue;
      case 0x9493f1:
        R.ebx = (R.add((R.ebx >>> 0), (R.ecx >>> 0), 32)) | 0; // 9493f1: add ebx, ecx
        R.sub((R.esi >>> 0), (R.ebx >>> 0), 32); // 9493f3: cmp esi, ebx
        if (!R.cLE) { pc = 0x949540; continue; } // 9493f5: jg 0x949540
        pc = 0x9493fb; continue;
      case 0x9493fb:
        R.ecx = (R.m.u32(((R.ebp + -0x4) | 0) >>> 0)) | 0; // 9493fb: mov ecx, dword ptr [ebp - 4]
        R.ecx = (R.sar((R.ecx >>> 0), 0x4, 32)) | 0; // 9493fe: sar ecx, 4
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 949401: dec ecx
        R.sub((R.ecx >>> 0), 0x3f, 32); // 949402: cmp ecx, 0x3f
        R.m.w32(((R.ebp + -0x8) | 0) >>> 0, (R.ecx >>> 0)); // 949405: mov dword ptr [ebp - 8], ecx
        if (R.cBE) { pc = 0x949410; continue; } // 949408: jbe 0x949410
        pc = 0x94940a; continue;
      case 0x94940a:
        R.push(0x3f); // 94940a: push 0x3f
        R.ecx = (R.pop()) | 0; // 94940c: pop ecx
        R.m.w32(((R.ebp + -0x8) | 0) >>> 0, (R.ecx >>> 0)); // 94940d: mov dword ptr [ebp - 8], ecx
        pc = 0x949410; continue;
      case 0x949410:
        R.ebx = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 949410: mov ebx, dword ptr [edi + 4]
        R.sub((R.ebx >>> 0), R.m.u32(((R.edi + 0x8) | 0) >>> 0), 32); // 949413: cmp ebx, dword ptr [edi + 8]
        if (!R.zf) { pc = 0x949460; continue; } // 949416: jne 0x949460
        pc = 0x949418; continue;
      case 0x949418:
        R.sub((R.ecx >>> 0), 0x20, 32); // 949418: cmp ecx, 0x20
        if (!R.cf) { pc = 0x94943c; continue; } // 94941b: jae 0x94943c
        pc = 0x94941d; continue;
      case 0x94941d:
        R.ebx = (0x80000000) | 0; // 94941d: mov ebx, 0x80000000
        R.ebx = (R.shr((R.ebx >>> 0), ((R.ecx >>> 0) & 0xff), 32)) | 0; // 949422: shr ebx, cl
        R.ecx = (R.m.u32(((R.ebp + -0x8) | 0) >>> 0)) | 0; // 949424: mov ecx, dword ptr [ebp - 8]
        R.ecx = (((R.ecx + R.eax + 0x4) | 0)) | 0; // 949427: lea ecx, [ecx + eax + 4]
        R.ebx = (~(R.ebx >>> 0)) | 0; // 94942b: not ebx
        R.m.w32(((R.eax + R.edx * 4 + 0x44) | 0) >>> 0, R.logic(R.m.u32(((R.eax + R.edx * 4 + 0x44) | 0) >>> 0) & (R.ebx >>> 0), 32)); // 94942d: and dword ptr [eax + edx*4 + 0x44], ebx
        R.m.w8(((R.ecx) | 0) >>> 0, R.incdec(R.m.u8(((R.ecx) | 0) >>> 0), -1, 8)); // 949431: dec byte ptr [ecx]
        if (!R.zf) { pc = 0x949460; continue; } // 949433: jne 0x949460
        pc = 0x949435; continue;
      case 0x949435:
        R.ecx = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 949435: mov ecx, dword ptr [ebp + 8]
        R.m.w32(((R.ecx) | 0) >>> 0, R.logic(R.m.u32(((R.ecx) | 0) >>> 0) & (R.ebx >>> 0), 32)); // 949438: and dword ptr [ecx], ebx
        pc = 0x949460; continue; // 94943a: jmp 0x949460
      case 0x94943c:
        R.ecx = (R.add((R.ecx >>> 0), 0xffffffe0, 32)) | 0; // 94943c: add ecx, -0x20
        R.ebx = (0x80000000) | 0; // 94943f: mov ebx, 0x80000000
        R.ebx = (R.shr((R.ebx >>> 0), ((R.ecx >>> 0) & 0xff), 32)) | 0; // 949444: shr ebx, cl
        R.ecx = (R.m.u32(((R.ebp + -0x8) | 0) >>> 0)) | 0; // 949446: mov ecx, dword ptr [ebp - 8]
        R.ecx = (((R.ecx + R.eax + 0x4) | 0)) | 0; // 949449: lea ecx, [ecx + eax + 4]
        R.ebx = (~(R.ebx >>> 0)) | 0; // 94944d: not ebx
        R.m.w32(((R.eax + R.edx * 4 + 0xc4) | 0) >>> 0, R.logic(R.m.u32(((R.eax + R.edx * 4 + 0xc4) | 0) >>> 0) & (R.ebx >>> 0), 32)); // 94944f: and dword ptr [eax + edx*4 + 0xc4], ebx
        R.m.w8(((R.ecx) | 0) >>> 0, R.incdec(R.m.u8(((R.ecx) | 0) >>> 0), -1, 8)); // 949456: dec byte ptr [ecx]
        if (!R.zf) { pc = 0x949460; continue; } // 949458: jne 0x949460
        pc = 0x94945a; continue;
      case 0x94945a:
        R.ecx = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 94945a: mov ecx, dword ptr [ebp + 8]
        R.m.w32(((R.ecx + 0x4) | 0) >>> 0, R.logic(R.m.u32(((R.ecx + 0x4) | 0) >>> 0) & (R.ebx >>> 0), 32)); // 94945d: and dword ptr [ecx + 4], ebx
        pc = 0x949460; continue;
      case 0x949460:
        R.ecx = (R.m.u32(((R.edi + 0x8) | 0) >>> 0)) | 0; // 949460: mov ecx, dword ptr [edi + 8]
        R.ebx = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 949463: mov ebx, dword ptr [edi + 4]
        R.m.w32(((R.ecx + 0x4) | 0) >>> 0, (R.ebx >>> 0)); // 949466: mov dword ptr [ecx + 4], ebx
        R.ecx = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 949469: mov ecx, dword ptr [edi + 4]
        R.edi = (R.m.u32(((R.edi + 0x8) | 0) >>> 0)) | 0; // 94946c: mov edi, dword ptr [edi + 8]
        R.m.w32(((R.ecx + 0x8) | 0) >>> 0, (R.edi >>> 0)); // 94946f: mov dword ptr [ecx + 8], edi
        R.ecx = (R.m.u32(((R.ebp + 0x10) | 0) >>> 0)) | 0; // 949472: mov ecx, dword ptr [ebp + 0x10]
        R.ecx = (R.sub((R.ecx >>> 0), (R.esi >>> 0), 32)) | 0; // 949475: sub ecx, esi
        R.m.w32(((R.ebp + -0x4) | 0) >>> 0, R.add(R.m.u32(((R.ebp + -0x4) | 0) >>> 0), (R.ecx >>> 0), 32)); // 949477: add dword ptr [ebp - 4], ecx
        R.sub(R.m.u32(((R.ebp + -0x4) | 0) >>> 0), 0x0, 32); // 94947a: cmp dword ptr [ebp - 4], 0
        if (R.cLE) { pc = 0x94952e; continue; } // 94947e: jle 0x94952e
        pc = 0x949484; continue;
      case 0x949484:
        R.edi = (R.m.u32(((R.ebp + -0x4) | 0) >>> 0)) | 0; // 949484: mov edi, dword ptr [ebp - 4]
        R.ecx = (R.m.u32(((R.ebp + 0xc) | 0) >>> 0)) | 0; // 949487: mov ecx, dword ptr [ebp + 0xc]
        R.edi = (R.sar((R.edi >>> 0), 0x4, 32)) | 0; // 94948a: sar edi, 4
        R.edi = (R.incdec((R.edi >>> 0), -1, 32)) | 0; // 94948d: dec edi
        R.ecx = (((R.ecx + R.esi + -0x4) | 0)) | 0; // 94948e: lea ecx, [ecx + esi - 4]
        R.sub((R.edi >>> 0), 0x3f, 32); // 949492: cmp edi, 0x3f
        if (R.cBE) { pc = 0x94949a; continue; } // 949495: jbe 0x94949a
        pc = 0x949497; continue;
      case 0x949497:
        R.push(0x3f); // 949497: push 0x3f
        R.edi = (R.pop()) | 0; // 949499: pop edi
        pc = 0x94949a; continue;
      case 0x94949a:
        R.ebx = (R.m.u32(((R.ebp + -0xc) | 0) >>> 0)) | 0; // 94949a: mov ebx, dword ptr [ebp - 0xc]
        R.ebx = (((R.ebx + R.edi * 8) | 0)) | 0; // 94949d: lea ebx, [ebx + edi*8]
        R.m.w32(((R.ebp + 0x10) | 0) >>> 0, (R.ebx >>> 0)); // 9494a0: mov dword ptr [ebp + 0x10], ebx
        R.ebx = (R.m.u32(((R.ebx + 0x4) | 0) >>> 0)) | 0; // 9494a3: mov ebx, dword ptr [ebx + 4]
        R.m.w32(((R.ecx + 0x4) | 0) >>> 0, (R.ebx >>> 0)); // 9494a6: mov dword ptr [ecx + 4], ebx
        R.ebx = (R.m.u32(((R.ebp + 0x10) | 0) >>> 0)) | 0; // 9494a9: mov ebx, dword ptr [ebp + 0x10]
        R.m.w32(((R.ecx + 0x8) | 0) >>> 0, (R.ebx >>> 0)); // 9494ac: mov dword ptr [ecx + 8], ebx
        R.m.w32(((R.ebx + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 9494af: mov dword ptr [ebx + 4], ecx
        R.ebx = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 9494b2: mov ebx, dword ptr [ecx + 4]
        R.m.w32(((R.ebx + 0x8) | 0) >>> 0, (R.ecx >>> 0)); // 9494b5: mov dword ptr [ebx + 8], ecx
        R.ebx = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 9494b8: mov ebx, dword ptr [ecx + 4]
        R.sub((R.ebx >>> 0), R.m.u32(((R.ecx + 0x8) | 0) >>> 0), 32); // 9494bb: cmp ebx, dword ptr [ecx + 8]
        if (!R.zf) { pc = 0x94951c; continue; } // 9494be: jne 0x94951c
        pc = 0x9494c0; continue;
      case 0x9494c0:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + R.eax + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 9494c0: mov cl, byte ptr [edi + eax + 4]
        R.sub((R.edi >>> 0), 0x20, 32); // 9494c4: cmp edi, 0x20
        R.m.w8(((R.ebp + 0x13) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 9494c7: mov byte ptr [ebp + 0x13], cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 9494ca: inc cl
        R.m.w8(((R.edi + R.eax + 0x4) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 9494cc: mov byte ptr [edi + eax + 4], cl
        if (!R.cf) { pc = 0x9494f3; continue; } // 9494d0: jae 0x9494f3
        pc = 0x9494d2; continue;
      case 0x9494d2:
        R.sub(R.m.u8(((R.ebp + 0x13) | 0) >>> 0), 0x0, 8); // 9494d2: cmp byte ptr [ebp + 0x13], 0
        if (!R.zf) { pc = 0x9494e6; continue; } // 9494d6: jne 0x9494e6
        pc = 0x9494d8; continue;
      case 0x9494d8:
        R.ebx = (0x80000000) | 0; // 9494d8: mov ebx, 0x80000000
        R.ecx = ((R.edi >>> 0)) | 0; // 9494dd: mov ecx, edi
        R.ebx = (R.shr((R.ebx >>> 0), ((R.ecx >>> 0) & 0xff), 32)) | 0; // 9494df: shr ebx, cl
        R.ecx = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 9494e1: mov ecx, dword ptr [ebp + 8]
        R.m.w32(((R.ecx) | 0) >>> 0, R.logic(R.m.u32(((R.ecx) | 0) >>> 0) | (R.ebx >>> 0), 32)); // 9494e4: or dword ptr [ecx], ebx
        pc = 0x9494e6; continue;
      case 0x9494e6:
        R.eax = (((R.eax + R.edx * 4 + 0x44) | 0)) | 0; // 9494e6: lea eax, [eax + edx*4 + 0x44]
        R.edx = (0x80000000) | 0; // 9494ea: mov edx, 0x80000000
        R.ecx = ((R.edi >>> 0)) | 0; // 9494ef: mov ecx, edi
        pc = 0x949518; continue; // 9494f1: jmp 0x949518
      case 0x9494f3:
        R.sub(R.m.u8(((R.ebp + 0x13) | 0) >>> 0), 0x0, 8); // 9494f3: cmp byte ptr [ebp + 0x13], 0
        if (!R.zf) { pc = 0x949509; continue; } // 9494f7: jne 0x949509
        pc = 0x9494f9; continue;
      case 0x9494f9:
        R.ecx = (((R.edi + -0x20) | 0)) | 0; // 9494f9: lea ecx, [edi - 0x20]
        R.ebx = (0x80000000) | 0; // 9494fc: mov ebx, 0x80000000
        R.ebx = (R.shr((R.ebx >>> 0), ((R.ecx >>> 0) & 0xff), 32)) | 0; // 949501: shr ebx, cl
        R.ecx = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 949503: mov ecx, dword ptr [ebp + 8]
        R.m.w32(((R.ecx + 0x4) | 0) >>> 0, R.logic(R.m.u32(((R.ecx + 0x4) | 0) >>> 0) | (R.ebx >>> 0), 32)); // 949506: or dword ptr [ecx + 4], ebx
        pc = 0x949509; continue;
      case 0x949509:
        R.eax = (((R.eax + R.edx * 4 + 0xc4) | 0)) | 0; // 949509: lea eax, [eax + edx*4 + 0xc4]
        R.ecx = (((R.edi + -0x20) | 0)) | 0; // 949510: lea ecx, [edi - 0x20]
        R.edx = (0x80000000) | 0; // 949513: mov edx, 0x80000000
        pc = 0x949518; continue;
      case 0x949518:
        R.edx = (R.shr((R.edx >>> 0), ((R.ecx >>> 0) & 0xff), 32)) | 0; // 949518: shr edx, cl
        R.m.w32(((R.eax) | 0) >>> 0, R.logic(R.m.u32(((R.eax) | 0) >>> 0) | (R.edx >>> 0), 32)); // 94951a: or dword ptr [eax], edx
        pc = 0x94951c; continue;
      case 0x94951c:
        R.edx = (R.m.u32(((R.ebp + 0xc) | 0) >>> 0)) | 0; // 94951c: mov edx, dword ptr [ebp + 0xc]
        R.ecx = (R.m.u32(((R.ebp + -0x4) | 0) >>> 0)) | 0; // 94951f: mov ecx, dword ptr [ebp - 4]
        R.eax = (((R.edx + R.esi + -0x4) | 0)) | 0; // 949522: lea eax, [edx + esi - 4]
        R.m.w32(((R.eax) | 0) >>> 0, (R.ecx >>> 0)); // 949526: mov dword ptr [eax], ecx
        R.m.w32(((R.ecx + R.eax + -0x4) | 0) >>> 0, (R.ecx >>> 0)); // 949528: mov dword ptr [ecx + eax - 4], ecx
        pc = 0x949531; continue; // 94952c: jmp 0x949531
      case 0x94952e:
        R.edx = (R.m.u32(((R.ebp + 0xc) | 0) >>> 0)) | 0; // 94952e: mov edx, dword ptr [ebp + 0xc]
        pc = 0x949531; continue;
      case 0x949531:
        R.eax = (((R.esi + 0x1) | 0)) | 0; // 949531: lea eax, [esi + 1]
        R.m.w32(((R.edx + -0x4) | 0) >>> 0, (R.eax >>> 0)); // 949534: mov dword ptr [edx - 4], eax
        R.m.w32(((R.edx + R.esi + -0x8) | 0) >>> 0, (R.eax >>> 0)); // 949537: mov dword ptr [edx + esi - 8], eax
        pc = 0x949687; continue; // 94953b: jmp 0x949687
      case 0x949540:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 949540: xor eax, eax
        pc = 0x94968a; continue; // 949542: jmp 0x94968a
      case 0x949547:
        if (!R.cL) { pc = 0x949687; continue; } // 949547: jge 0x949687
        pc = 0x94954d; continue;
      case 0x94954d:
        R.ebx = (R.m.u32(((R.ebp + 0xc) | 0) >>> 0)) | 0; // 94954d: mov ebx, dword ptr [ebp + 0xc]
        R.m.w32(((R.ebp + 0x10) | 0) >>> 0, R.sub(R.m.u32(((R.ebp + 0x10) | 0) >>> 0), (R.esi >>> 0), 32)); // 949550: sub dword ptr [ebp + 0x10], esi
        R.ecx = (((R.esi + 0x1) | 0)) | 0; // 949553: lea ecx, [esi + 1]
        R.m.w32(((R.ebx + -0x4) | 0) >>> 0, (R.ecx >>> 0)); // 949556: mov dword ptr [ebx - 4], ecx
        R.ebx = (((R.ebx + R.esi + -0x4) | 0)) | 0; // 949559: lea ebx, [ebx + esi - 4]
        R.esi = (R.m.u32(((R.ebp + 0x10) | 0) >>> 0)) | 0; // 94955d: mov esi, dword ptr [ebp + 0x10]
        R.m.w32(((R.ebp + 0xc) | 0) >>> 0, (R.ebx >>> 0)); // 949560: mov dword ptr [ebp + 0xc], ebx
        R.esi = (R.sar((R.esi >>> 0), 0x4, 32)) | 0; // 949563: sar esi, 4
        R.esi = (R.incdec((R.esi >>> 0), -1, 32)) | 0; // 949566: dec esi
        R.m.w32(((R.ebx + -0x4) | 0) >>> 0, (R.ecx >>> 0)); // 949567: mov dword ptr [ebx - 4], ecx
        R.sub((R.esi >>> 0), 0x3f, 32); // 94956a: cmp esi, 0x3f
        if (R.cBE) { pc = 0x949572; continue; } // 94956d: jbe 0x949572
        pc = 0x94956f; continue;
      case 0x94956f:
        R.push(0x3f); // 94956f: push 0x3f
        R.esi = (R.pop()) | 0; // 949571: pop esi
        pc = 0x949572; continue;
      case 0x949572:
        R.logic(R.m.u8(((R.ebp + -0x4) | 0) >>> 0) & 0x1, 8); // 949572: test byte ptr [ebp - 4], 1
        if (!R.zf) { pc = 0x949601; continue; } // 949576: jne 0x949601
        pc = 0x94957c; continue;
      case 0x94957c:
        R.esi = (R.m.u32(((R.ebp + -0x4) | 0) >>> 0)) | 0; // 94957c: mov esi, dword ptr [ebp - 4]
        R.esi = (R.sar((R.esi >>> 0), 0x4, 32)) | 0; // 94957f: sar esi, 4
        R.esi = (R.incdec((R.esi >>> 0), -1, 32)) | 0; // 949582: dec esi
        R.sub((R.esi >>> 0), 0x3f, 32); // 949583: cmp esi, 0x3f
        if (R.cBE) { pc = 0x94958b; continue; } // 949586: jbe 0x94958b
        pc = 0x949588; continue;
      case 0x949588:
        R.push(0x3f); // 949588: push 0x3f
        R.esi = (R.pop()) | 0; // 94958a: pop esi
        pc = 0x94958b; continue;
      case 0x94958b:
        R.ecx = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 94958b: mov ecx, dword ptr [edi + 4]
        R.sub((R.ecx >>> 0), R.m.u32(((R.edi + 0x8) | 0) >>> 0), 32); // 94958e: cmp ecx, dword ptr [edi + 8]
        if (!R.zf) { pc = 0x9495da; continue; } // 949591: jne 0x9495da
        pc = 0x949593; continue;
      case 0x949593:
        R.sub((R.esi >>> 0), 0x20, 32); // 949593: cmp esi, 0x20
        if (!R.cf) { pc = 0x9495b6; continue; } // 949596: jae 0x9495b6
        pc = 0x949598; continue;
      case 0x949598:
        R.ebx = (0x80000000) | 0; // 949598: mov ebx, 0x80000000
        R.ecx = ((R.esi >>> 0)) | 0; // 94959d: mov ecx, esi
        R.ebx = (R.shr((R.ebx >>> 0), ((R.ecx >>> 0) & 0xff), 32)) | 0; // 94959f: shr ebx, cl
        R.esi = (((R.esi + R.eax + 0x4) | 0)) | 0; // 9495a1: lea esi, [esi + eax + 4]
        R.ebx = (~(R.ebx >>> 0)) | 0; // 9495a5: not ebx
        R.m.w32(((R.eax + R.edx * 4 + 0x44) | 0) >>> 0, R.logic(R.m.u32(((R.eax + R.edx * 4 + 0x44) | 0) >>> 0) & (R.ebx >>> 0), 32)); // 9495a7: and dword ptr [eax + edx*4 + 0x44], ebx
        R.m.w8(((R.esi) | 0) >>> 0, R.incdec(R.m.u8(((R.esi) | 0) >>> 0), -1, 8)); // 9495ab: dec byte ptr [esi]
        if (!R.zf) { pc = 0x9495d7; continue; } // 9495ad: jne 0x9495d7
        pc = 0x9495af; continue;
      case 0x9495af:
        R.ecx = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 9495af: mov ecx, dword ptr [ebp + 8]
        R.m.w32(((R.ecx) | 0) >>> 0, R.logic(R.m.u32(((R.ecx) | 0) >>> 0) & (R.ebx >>> 0), 32)); // 9495b2: and dword ptr [ecx], ebx
        pc = 0x9495d7; continue; // 9495b4: jmp 0x9495d7
      case 0x9495b6:
        R.ecx = (((R.esi + -0x20) | 0)) | 0; // 9495b6: lea ecx, [esi - 0x20]
        R.ebx = (0x80000000) | 0; // 9495b9: mov ebx, 0x80000000
        R.ebx = (R.shr((R.ebx >>> 0), ((R.ecx >>> 0) & 0xff), 32)) | 0; // 9495be: shr ebx, cl
        R.ecx = (((R.esi + R.eax + 0x4) | 0)) | 0; // 9495c0: lea ecx, [esi + eax + 4]
        R.ebx = (~(R.ebx >>> 0)) | 0; // 9495c4: not ebx
        R.m.w32(((R.eax + R.edx * 4 + 0xc4) | 0) >>> 0, R.logic(R.m.u32(((R.eax + R.edx * 4 + 0xc4) | 0) >>> 0) & (R.ebx >>> 0), 32)); // 9495c6: and dword ptr [eax + edx*4 + 0xc4], ebx
        R.m.w8(((R.ecx) | 0) >>> 0, R.incdec(R.m.u8(((R.ecx) | 0) >>> 0), -1, 8)); // 9495cd: dec byte ptr [ecx]
        if (!R.zf) { pc = 0x9495d7; continue; } // 9495cf: jne 0x9495d7
        pc = 0x9495d1; continue;
      case 0x9495d1:
        R.ecx = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 9495d1: mov ecx, dword ptr [ebp + 8]
        R.m.w32(((R.ecx + 0x4) | 0) >>> 0, R.logic(R.m.u32(((R.ecx + 0x4) | 0) >>> 0) & (R.ebx >>> 0), 32)); // 9495d4: and dword ptr [ecx + 4], ebx
        pc = 0x9495d7; continue;
      case 0x9495d7:
        R.ebx = (R.m.u32(((R.ebp + 0xc) | 0) >>> 0)) | 0; // 9495d7: mov ebx, dword ptr [ebp + 0xc]
        pc = 0x9495da; continue;
      case 0x9495da:
        R.ecx = (R.m.u32(((R.edi + 0x8) | 0) >>> 0)) | 0; // 9495da: mov ecx, dword ptr [edi + 8]
        R.esi = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 9495dd: mov esi, dword ptr [edi + 4]
        R.m.w32(((R.ecx + 0x4) | 0) >>> 0, (R.esi >>> 0)); // 9495e0: mov dword ptr [ecx + 4], esi
        R.ecx = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 9495e3: mov ecx, dword ptr [edi + 4]
        R.esi = (R.m.u32(((R.edi + 0x8) | 0) >>> 0)) | 0; // 9495e6: mov esi, dword ptr [edi + 8]
        R.m.w32(((R.ecx + 0x8) | 0) >>> 0, (R.esi >>> 0)); // 9495e9: mov dword ptr [ecx + 8], esi
        R.esi = (R.m.u32(((R.ebp + 0x10) | 0) >>> 0)) | 0; // 9495ec: mov esi, dword ptr [ebp + 0x10]
        R.esi = (R.add((R.esi >>> 0), R.m.u32(((R.ebp + -0x4) | 0) >>> 0), 32)) | 0; // 9495ef: add esi, dword ptr [ebp - 4]
        R.m.w32(((R.ebp + 0x10) | 0) >>> 0, (R.esi >>> 0)); // 9495f2: mov dword ptr [ebp + 0x10], esi
        R.esi = (R.sar((R.esi >>> 0), 0x4, 32)) | 0; // 9495f5: sar esi, 4
        R.esi = (R.incdec((R.esi >>> 0), -1, 32)) | 0; // 9495f8: dec esi
        R.sub((R.esi >>> 0), 0x3f, 32); // 9495f9: cmp esi, 0x3f
        if (R.cBE) { pc = 0x949601; continue; } // 9495fc: jbe 0x949601
        pc = 0x9495fe; continue;
      case 0x9495fe:
        R.push(0x3f); // 9495fe: push 0x3f
        R.esi = (R.pop()) | 0; // 949600: pop esi
        pc = 0x949601; continue;
      case 0x949601:
        R.ecx = (R.m.u32(((R.ebp + -0xc) | 0) >>> 0)) | 0; // 949601: mov ecx, dword ptr [ebp - 0xc]
        R.edi = (R.m.u32(((R.ecx + R.esi * 8 + 0x4) | 0) >>> 0)) | 0; // 949604: mov edi, dword ptr [ecx + esi*8 + 4]
        R.ecx = (((R.ecx + R.esi * 8) | 0)) | 0; // 949608: lea ecx, [ecx + esi*8]
        R.m.w32(((R.ebx + 0x4) | 0) >>> 0, (R.edi >>> 0)); // 94960b: mov dword ptr [ebx + 4], edi
        R.m.w32(((R.ebx + 0x8) | 0) >>> 0, (R.ecx >>> 0)); // 94960e: mov dword ptr [ebx + 8], ecx
        R.m.w32(((R.ecx + 0x4) | 0) >>> 0, (R.ebx >>> 0)); // 949611: mov dword ptr [ecx + 4], ebx
        R.ecx = (R.m.u32(((R.ebx + 0x4) | 0) >>> 0)) | 0; // 949614: mov ecx, dword ptr [ebx + 4]
        R.m.w32(((R.ecx + 0x8) | 0) >>> 0, (R.ebx >>> 0)); // 949617: mov dword ptr [ecx + 8], ebx
        R.ecx = (R.m.u32(((R.ebx + 0x4) | 0) >>> 0)) | 0; // 94961a: mov ecx, dword ptr [ebx + 4]
        R.sub((R.ecx >>> 0), R.m.u32(((R.ebx + 0x8) | 0) >>> 0), 32); // 94961d: cmp ecx, dword ptr [ebx + 8]
        if (!R.zf) { pc = 0x94967e; continue; } // 949620: jne 0x94967e
        pc = 0x949622; continue;
      case 0x949622:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + R.eax + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 949622: mov cl, byte ptr [esi + eax + 4]
        R.sub((R.esi >>> 0), 0x20, 32); // 949626: cmp esi, 0x20
        R.m.w8(((R.ebp + 0xf) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 949629: mov byte ptr [ebp + 0xf], cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 94962c: inc cl
        R.m.w8(((R.esi + R.eax + 0x4) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 94962e: mov byte ptr [esi + eax + 4], cl
        if (!R.cf) { pc = 0x949655; continue; } // 949632: jae 0x949655
        pc = 0x949634; continue;
      case 0x949634:
        R.sub(R.m.u8(((R.ebp + 0xf) | 0) >>> 0), 0x0, 8); // 949634: cmp byte ptr [ebp + 0xf], 0
        if (!R.zf) { pc = 0x949648; continue; } // 949638: jne 0x949648
        pc = 0x94963a; continue;
      case 0x94963a:
        R.edi = (0x80000000) | 0; // 94963a: mov edi, 0x80000000
        R.ecx = ((R.esi >>> 0)) | 0; // 94963f: mov ecx, esi
        R.edi = (R.shr((R.edi >>> 0), ((R.ecx >>> 0) & 0xff), 32)) | 0; // 949641: shr edi, cl
        R.ecx = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 949643: mov ecx, dword ptr [ebp + 8]
        R.m.w32(((R.ecx) | 0) >>> 0, R.logic(R.m.u32(((R.ecx) | 0) >>> 0) | (R.edi >>> 0), 32)); // 949646: or dword ptr [ecx], edi
        pc = 0x949648; continue;
      case 0x949648:
        R.eax = (((R.eax + R.edx * 4 + 0x44) | 0)) | 0; // 949648: lea eax, [eax + edx*4 + 0x44]
        R.edx = (0x80000000) | 0; // 94964c: mov edx, 0x80000000
        R.ecx = ((R.esi >>> 0)) | 0; // 949651: mov ecx, esi
        pc = 0x94967a; continue; // 949653: jmp 0x94967a
      case 0x949655:
        R.sub(R.m.u8(((R.ebp + 0xf) | 0) >>> 0), 0x0, 8); // 949655: cmp byte ptr [ebp + 0xf], 0
        if (!R.zf) { pc = 0x94966b; continue; } // 949659: jne 0x94966b
        pc = 0x94965b; continue;
      case 0x94965b:
        R.ecx = (((R.esi + -0x20) | 0)) | 0; // 94965b: lea ecx, [esi - 0x20]
        R.edi = (0x80000000) | 0; // 94965e: mov edi, 0x80000000
        R.edi = (R.shr((R.edi >>> 0), ((R.ecx >>> 0) & 0xff), 32)) | 0; // 949663: shr edi, cl
        R.ecx = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 949665: mov ecx, dword ptr [ebp + 8]
        R.m.w32(((R.ecx + 0x4) | 0) >>> 0, R.logic(R.m.u32(((R.ecx + 0x4) | 0) >>> 0) | (R.edi >>> 0), 32)); // 949668: or dword ptr [ecx + 4], edi
        pc = 0x94966b; continue;
      case 0x94966b:
        R.eax = (((R.eax + R.edx * 4 + 0xc4) | 0)) | 0; // 94966b: lea eax, [eax + edx*4 + 0xc4]
        R.ecx = (((R.esi + -0x20) | 0)) | 0; // 949672: lea ecx, [esi - 0x20]
        R.edx = (0x80000000) | 0; // 949675: mov edx, 0x80000000
        pc = 0x94967a; continue;
      case 0x94967a:
        R.edx = (R.shr((R.edx >>> 0), ((R.ecx >>> 0) & 0xff), 32)) | 0; // 94967a: shr edx, cl
        R.m.w32(((R.eax) | 0) >>> 0, R.logic(R.m.u32(((R.eax) | 0) >>> 0) | (R.edx >>> 0), 32)); // 94967c: or dword ptr [eax], edx
        pc = 0x94967e; continue;
      case 0x94967e:
        R.eax = (R.m.u32(((R.ebp + 0x10) | 0) >>> 0)) | 0; // 94967e: mov eax, dword ptr [ebp + 0x10]
        R.m.w32(((R.ebx) | 0) >>> 0, (R.eax >>> 0)); // 949681: mov dword ptr [ebx], eax
        R.m.w32(((R.eax + R.ebx + -0x4) | 0) >>> 0, (R.eax >>> 0)); // 949683: mov dword ptr [eax + ebx - 4], eax
        pc = 0x949687; continue;
      case 0x949687:
        R.push(0x1); // 949687: push 1
        R.eax = (R.pop()) | 0; // 949689: pop eax
        pc = 0x94968a; continue;
      case 0x94968a:
        R.edi = (R.pop()) | 0; // 94968a: pop edi
        R.esi = (R.pop()) | 0; // 94968b: pop esi
        R.ebx = (R.pop()) | 0; // 94968c: pop ebx
        R.esp = R.ebp; R.ebp = R.pop(); // 94968d: leave 
        return R.ret(0); // 94968e: ret 
      default: throw new Error(`f_949399: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
