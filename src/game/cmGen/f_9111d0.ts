// 0x9111d0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4a2540=2tc, 5e8290=9, 775070=2tc, 775220=2tc, 90d130=0, 944c9f=0, 944cff=5t, 944e46=1, 9452ca=1t, 945333=4
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_9111d0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x9111d0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x9111d0:
        R.esp = (R.sub((R.esp >>> 0), 0x204, 32)) | 0; // 9111d0: sub esp, 0x204
        R.push((R.ebx >>> 0)); // 9111d6: push ebx
        R.ebx = ((R.ecx >>> 0)) | 0; // 9111d7: mov ebx, ecx
        R.push((R.ebp >>> 0)); // 9111d9: push ebp
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 9111da: xor ebp, ebp
        R.sub(R.m.u32(((R.ebx + 0x8) | 0) >>> 0), (R.ebp >>> 0), 32); // 9111dc: cmp dword ptr [ebx + 8], ebp
        if (!R.zf) { pc = 0x911211; continue; } // 9111df: jne 0x911211
        pc = 0x9111e1; continue;
      case 0x9111e1:
        R.eax = (((R.esp + 0xc) | 0)) | 0; // 9111e1: lea eax, [esp + 0xc]
        R.ecx = (((R.esp + 0x10c) | 0)) | 0; // 9111e5: lea ecx, [esp + 0x10c]
        R.push((R.eax >>> 0)); // 9111ec: push eax
        R.push((R.ecx >>> 0)); // 9111ed: push ecx
        R.push((R.ebp >>> 0)); // 9111ee: push ebp
        R.push((R.ebp >>> 0)); // 9111ef: push ebp
        R.push(0xad443c); // 9111f0: push 0xad443c
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 9111f5: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 9111fa: add esp, 0x14
        R.edx = (((R.esp + 0xc) | 0)) | 0; // 9111fd: lea edx, [esp + 0xc]
        R.eax = (((R.esp + 0x10c) | 0)) | 0; // 911201: lea eax, [esp + 0x10c]
        R.push(0x556); // 911208: push 0x556
        R.push((R.edx >>> 0)); // 91120d: push edx
        R.push((R.eax >>> 0)); // 91120e: push eax
        pc = 0x911259; continue; // 91120f: jmp 0x911259
      case 0x911211:
        R.ecx = (R.m.u32(((R.ebx + 0xb6) | 0) >>> 0)) | 0; // 911211: mov ecx, dword ptr [ebx + 0xb6]
        R.ecx = (R.shl((R.ecx >>> 0), 0x2, 32)) | 0; // 911217: shl ecx, 2
        R.push((R.ecx >>> 0)); // 91121a: push ecx
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 91121b: call 0x944e46
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 911220: add esp, 4
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 911223: cmp eax, ebp
        R.m.w32(((R.esp + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 911225: mov dword ptr [esp + 8], eax
        if (!R.zf) { pc = 0x911290; continue; } // 911229: jne 0x911290
        pc = 0x91122b; continue;
      case 0x91122b:
        R.edx = (((R.esp + 0x10c) | 0)) | 0; // 91122b: lea edx, [esp + 0x10c]
        R.eax = (((R.esp + 0xc) | 0)) | 0; // 911232: lea eax, [esp + 0xc]
        R.push((R.edx >>> 0)); // 911236: push edx
        R.push((R.eax >>> 0)); // 911237: push eax
        R.push((R.ebp >>> 0)); // 911238: push ebp
        R.push((R.ebp >>> 0)); // 911239: push ebp
        R.push(0xad443c); // 91123a: push 0xad443c
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 91123f: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 911244: add esp, 0x14
        R.ecx = (((R.esp + 0x10c) | 0)) | 0; // 911247: lea ecx, [esp + 0x10c]
        R.edx = (((R.esp + 0xc) | 0)) | 0; // 91124e: lea edx, [esp + 0xc]
        R.push(0x55e); // 911252: push 0x55e
        R.push((R.ecx >>> 0)); // 911257: push ecx
        R.push((R.edx >>> 0)); // 911258: push edx
        pc = 0x911259; continue;
      case 0x911259:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 911259: call 0x90d130
        R.push((R.eax >>> 0)); // 91125e: push eax
        R.push(0x9870e8); // 91125f: push 0x9870e8
        R.push(0xae24d0); // 911264: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 911269: call 0x944c9f
        R.push((R.ebp >>> 0)); // 91126e: push ebp
        R.push(0xae24d0); // 91126f: push 0xae24d0
        R.push(0x9870e0); // 911274: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 911279: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 91127e: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebp >>> 0)); // 911281: mov dword ptr [0xb67a34], ebp
        R.ebp = (R.pop()) | 0; // 911287: pop ebp
        R.ebx = (R.pop()) | 0; // 911288: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 911289: add esp, 0x204
        return R.ret(0); // 91128f: ret 
      case 0x911290:
        R.ecx = (R.m.u32(((R.ebx + 0xb6) | 0) >>> 0)) | 0; // 911290: mov ecx, dword ptr [ebx + 0xb6]
        R.push((R.esi >>> 0)); // 911296: push esi
        R.esi = (R.m.u32(((R.ebx + 0xb2) | 0) >>> 0)) | 0; // 911297: mov esi, dword ptr [ebx + 0xb2]
        R.push((R.edi >>> 0)); // 91129d: push edi
        R.ecx = (R.shl((R.ecx >>> 0), 0x2, 32)) | 0; // 91129e: shl ecx, 2
        R.edx = ((R.ecx >>> 0)) | 0; // 9112a1: mov edx, ecx
        R.edi = ((R.eax >>> 0)) | 0; // 9112a3: mov edi, eax
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 9112a5: shr ecx, 2
        R.str('rep movsd'); // 9112a8: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.edx >>> 0)) | 0; // 9112aa: mov ecx, edx
        R.push(0x4b07d0); // 9112ac: push 0x4b07d0
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 9112b1: and ecx, 3
        R.push(0x4); // 9112b4: push 4
        R.str('rep movsb'); // 9112b6: rep movsb byte ptr es:[edi], byte ptr [esi]
        R.ecx = (R.m.u32(((R.ebx + 0xb6) | 0) >>> 0)) | 0; // 9112b8: mov ecx, dword ptr [ebx + 0xb6]
        R.push((R.ecx >>> 0)); // 9112be: push ecx
        R.push((R.eax >>> 0)); // 9112bf: push eax
        R.call(0x945333, { n: 4, thisEcx: false, calleeClean: false }); // 9112c0: call 0x945333
        R.ecx = (R.m.u32(((0x9cfa08) | 0) >>> 0)) | 0; // 9112c5: mov ecx, dword ptr [0x9cfa08]
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 9112cb: add esp, 0x10
        R.eax = ((R.ecx >>> 0)) | 0; // 9112ce: mov eax, ecx
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 9112d0: shl eax, 5
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 9112d3: add eax, ecx
        R.push(0x0); // 9112d5: push 0
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 9112d7: lea edx, [eax + eax*2]
        R.eax = (R.m.u32(((0xae23a4) | 0) >>> 0)) | 0; // 9112da: mov eax, dword ptr [0xae23a4]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 9112df: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 9112e2: push ecx
        R.ecx = (R.m.u32(((0xb74318) | 0) >>> 0)) | 0; // 9112e3: mov ecx, dword ptr [0xb74318]
        R.call(0x775070, { n: 2, thisEcx: true, calleeClean: true }); // 9112e9: call 0x775070
        R.eax = (R.m.u32(((R.ebx + 0xb6) | 0) >>> 0)) | 0; // 9112ee: mov eax, dword ptr [ebx + 0xb6]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 9112f4: test eax, eax
        if (R.cLE) { pc = 0x911583; continue; } // 9112f6: jle 0x911583
        pc = 0x9112fc; continue;
      case 0x9112fc:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebx + 0xba) | 0) >>> 0)) & 0xff) << 0)) | 0; // 9112fc: mov al, byte ptr [ebx + 0xba]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 911302: test al, al
        if (!R.zf) { pc = 0x911394; continue; } // 911304: jne 0x911394
        pc = 0x91130a; continue;
      case 0x91130a:
        R.sub(((R.ebp >>> 0) & 0xffff), 0x5, 16); // 91130a: cmp bp, 5
        if (!R.cL) { pc = 0x911322; continue; } // 91130e: jge 0x911322
        pc = 0x911310; continue;
      case 0x911310:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 911310: mov eax, dword ptr [esp + 0x10]
        R.push(0x1); // 911314: push 1
        R.edx = (((((R.ebp >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 911316: movsx edx, bp
        R.ecx = (R.m.u32(((R.eax + R.edx * 4) | 0) >>> 0)) | 0; // 911319: mov ecx, dword ptr [eax + edx*4]
        R.push((R.ecx >>> 0)); // 91131c: push ecx
        pc = 0x91154c; continue; // 91131d: jmp 0x91154c
      case 0x911322:
        R.sub(((R.ebp >>> 0) & 0xffff), 0xa, 16); // 911322: cmp bp, 0xa
        if (!R.cL) { pc = 0x91133a; continue; } // 911326: jge 0x91133a
        pc = 0x911328; continue;
      case 0x911328:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 911328: mov eax, dword ptr [esp + 0x10]
        R.push(0x6); // 91132c: push 6
        R.edx = (((((R.ebp >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 91132e: movsx edx, bp
        R.ecx = (R.m.u32(((R.eax + R.edx * 4) | 0) >>> 0)) | 0; // 911331: mov ecx, dword ptr [eax + edx*4]
        R.push((R.ecx >>> 0)); // 911334: push ecx
        pc = 0x91154c; continue; // 911335: jmp 0x91154c
      case 0x91133a:
        R.sub(((R.ebp >>> 0) & 0xffff), 0xf, 16); // 91133a: cmp bp, 0xf
        if (!R.cL) { pc = 0x911352; continue; } // 91133e: jge 0x911352
        pc = 0x911340; continue;
      case 0x911340:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 911340: mov eax, dword ptr [esp + 0x10]
        R.push(0xb); // 911344: push 0xb
        R.edx = (((((R.ebp >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 911346: movsx edx, bp
        R.ecx = (R.m.u32(((R.eax + R.edx * 4) | 0) >>> 0)) | 0; // 911349: mov ecx, dword ptr [eax + edx*4]
        R.push((R.ecx >>> 0)); // 91134c: push ecx
        pc = 0x91154c; continue; // 91134d: jmp 0x91154c
      case 0x911352:
        R.sub(((R.ebp >>> 0) & 0xffff), 0x14, 16); // 911352: cmp bp, 0x14
        if (!R.cL) { pc = 0x91136a; continue; } // 911356: jge 0x91136a
        pc = 0x911358; continue;
      case 0x911358:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 911358: mov eax, dword ptr [esp + 0x10]
        R.push(0x10); // 91135c: push 0x10
        R.edx = (((((R.ebp >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 91135e: movsx edx, bp
        R.ecx = (R.m.u32(((R.eax + R.edx * 4) | 0) >>> 0)) | 0; // 911361: mov ecx, dword ptr [eax + edx*4]
        R.push((R.ecx >>> 0)); // 911364: push ecx
        pc = 0x91154c; continue; // 911365: jmp 0x91154c
      case 0x91136a:
        R.sub(((R.ebp >>> 0) & 0xffff), 0x19, 16); // 91136a: cmp bp, 0x19
        if (!R.cL) { pc = 0x911382; continue; } // 91136e: jge 0x911382
        pc = 0x911370; continue;
      case 0x911370:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 911370: mov eax, dword ptr [esp + 0x10]
        R.push(0x15); // 911374: push 0x15
        R.edx = (((((R.ebp >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 911376: movsx edx, bp
        R.ecx = (R.m.u32(((R.eax + R.edx * 4) | 0) >>> 0)) | 0; // 911379: mov ecx, dword ptr [eax + edx*4]
        R.push((R.ecx >>> 0)); // 91137c: push ecx
        pc = 0x91154c; continue; // 91137d: jmp 0x91154c
      case 0x911382:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 911382: mov eax, dword ptr [esp + 0x10]
        R.push(0x1a); // 911386: push 0x1a
        R.edx = (((((R.ebp >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 911388: movsx edx, bp
        R.ecx = (R.m.u32(((R.eax + R.edx * 4) | 0) >>> 0)) | 0; // 91138b: mov ecx, dword ptr [eax + edx*4]
        R.push((R.ecx >>> 0)); // 91138e: push ecx
        pc = 0x91154c; continue; // 91138f: jmp 0x91154c
      case 0x911394:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 911394: cmp al, 1
        if (!R.zf) { pc = 0x911430; continue; } // 911396: jne 0x911430
        pc = 0x91139c; continue;
      case 0x91139c:
        R.sub(((R.ebp >>> 0) & 0xffff), 0x4, 16); // 91139c: cmp bp, 4
        if (!R.cL) { pc = 0x9113b4; continue; } // 9113a0: jge 0x9113b4
        pc = 0x9113a2; continue;
      case 0x9113a2:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 9113a2: mov eax, dword ptr [esp + 0x10]
        R.push(0x1); // 9113a6: push 1
        R.edx = (((((R.ebp >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 9113a8: movsx edx, bp
        R.ecx = (R.m.u32(((R.eax + R.edx * 4) | 0) >>> 0)) | 0; // 9113ab: mov ecx, dword ptr [eax + edx*4]
        R.push((R.ecx >>> 0)); // 9113ae: push ecx
        pc = 0x91154c; continue; // 9113af: jmp 0x91154c
      case 0x9113b4:
        R.sub(((R.ebp >>> 0) & 0xffff), 0x8, 16); // 9113b4: cmp bp, 8
        if (!R.cL) { pc = 0x9113cc; continue; } // 9113b8: jge 0x9113cc
        pc = 0x9113ba; continue;
      case 0x9113ba:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 9113ba: mov eax, dword ptr [esp + 0x10]
        R.push(0x5); // 9113be: push 5
        R.edx = (((((R.ebp >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 9113c0: movsx edx, bp
        R.ecx = (R.m.u32(((R.eax + R.edx * 4) | 0) >>> 0)) | 0; // 9113c3: mov ecx, dword ptr [eax + edx*4]
        R.push((R.ecx >>> 0)); // 9113c6: push ecx
        pc = 0x91154c; continue; // 9113c7: jmp 0x91154c
      case 0x9113cc:
        R.sub(((R.ebp >>> 0) & 0xffff), 0xc, 16); // 9113cc: cmp bp, 0xc
        if (!R.cL) { pc = 0x9113e4; continue; } // 9113d0: jge 0x9113e4
        pc = 0x9113d2; continue;
      case 0x9113d2:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 9113d2: mov eax, dword ptr [esp + 0x10]
        R.push(0x9); // 9113d6: push 9
        R.edx = (((((R.ebp >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 9113d8: movsx edx, bp
        R.ecx = (R.m.u32(((R.eax + R.edx * 4) | 0) >>> 0)) | 0; // 9113db: mov ecx, dword ptr [eax + edx*4]
        R.push((R.ecx >>> 0)); // 9113de: push ecx
        pc = 0x91154c; continue; // 9113df: jmp 0x91154c
      case 0x9113e4:
        R.sub(((R.ebp >>> 0) & 0xffff), 0x10, 16); // 9113e4: cmp bp, 0x10
        if (!R.cL) { pc = 0x9113fc; continue; } // 9113e8: jge 0x9113fc
        pc = 0x9113ea; continue;
      case 0x9113ea:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 9113ea: mov eax, dword ptr [esp + 0x10]
        R.push(0xd); // 9113ee: push 0xd
        R.edx = (((((R.ebp >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 9113f0: movsx edx, bp
        R.ecx = (R.m.u32(((R.eax + R.edx * 4) | 0) >>> 0)) | 0; // 9113f3: mov ecx, dword ptr [eax + edx*4]
        R.push((R.ecx >>> 0)); // 9113f6: push ecx
        pc = 0x91154c; continue; // 9113f7: jmp 0x91154c
      case 0x9113fc:
        R.sub(((R.ebp >>> 0) & 0xffff), 0x14, 16); // 9113fc: cmp bp, 0x14
        if (!R.cL) { pc = 0x911414; continue; } // 911400: jge 0x911414
        pc = 0x911402; continue;
      case 0x911402:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 911402: mov eax, dword ptr [esp + 0x10]
        R.push(0x11); // 911406: push 0x11
        R.edx = (((((R.ebp >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 911408: movsx edx, bp
        R.ecx = (R.m.u32(((R.eax + R.edx * 4) | 0) >>> 0)) | 0; // 91140b: mov ecx, dword ptr [eax + edx*4]
        R.push((R.ecx >>> 0)); // 91140e: push ecx
        pc = 0x91154c; continue; // 91140f: jmp 0x91154c
      case 0x911414:
        R.sub(((R.ebp >>> 0) & 0xffff), 0x18, 16); // 911414: cmp bp, 0x18
        if (!R.cL) { pc = 0x9114b0; continue; } // 911418: jge 0x9114b0
        pc = 0x91141e; continue;
      case 0x91141e:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 91141e: mov eax, dword ptr [esp + 0x10]
        R.push(0x15); // 911422: push 0x15
        R.edx = (((((R.ebp >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 911424: movsx edx, bp
        R.ecx = (R.m.u32(((R.eax + R.edx * 4) | 0) >>> 0)) | 0; // 911427: mov ecx, dword ptr [eax + edx*4]
        R.push((R.ecx >>> 0)); // 91142a: push ecx
        pc = 0x91154c; continue; // 91142b: jmp 0x91154c
      case 0x911430:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 911430: cmp al, 2
        if (!R.zf) { pc = 0x9114c2; continue; } // 911432: jne 0x9114c2
        pc = 0x911438; continue;
      case 0x911438:
        R.sub(((R.ebp >>> 0) & 0xffff), 0x3, 16); // 911438: cmp bp, 3
        if (!R.cL) { pc = 0x911450; continue; } // 91143c: jge 0x911450
        pc = 0x91143e; continue;
      case 0x91143e:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 91143e: mov eax, dword ptr [esp + 0x10]
        R.push(0x1); // 911442: push 1
        R.edx = (((((R.ebp >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 911444: movsx edx, bp
        R.ecx = (R.m.u32(((R.eax + R.edx * 4) | 0) >>> 0)) | 0; // 911447: mov ecx, dword ptr [eax + edx*4]
        R.push((R.ecx >>> 0)); // 91144a: push ecx
        pc = 0x91154c; continue; // 91144b: jmp 0x91154c
      case 0x911450:
        R.sub(((R.ebp >>> 0) & 0xffff), 0x6, 16); // 911450: cmp bp, 6
        if (!R.cL) { pc = 0x911468; continue; } // 911454: jge 0x911468
        pc = 0x911456; continue;
      case 0x911456:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 911456: mov eax, dword ptr [esp + 0x10]
        R.push(0x4); // 91145a: push 4
        R.edx = (((((R.ebp >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 91145c: movsx edx, bp
        R.ecx = (R.m.u32(((R.eax + R.edx * 4) | 0) >>> 0)) | 0; // 91145f: mov ecx, dword ptr [eax + edx*4]
        R.push((R.ecx >>> 0)); // 911462: push ecx
        pc = 0x91154c; continue; // 911463: jmp 0x91154c
      case 0x911468:
        R.sub(((R.ebp >>> 0) & 0xffff), 0xc, 16); // 911468: cmp bp, 0xc
        if (!R.cL) { pc = 0x911480; continue; } // 91146c: jge 0x911480
        pc = 0x91146e; continue;
      case 0x91146e:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 91146e: mov eax, dword ptr [esp + 0x10]
        R.push(0x7); // 911472: push 7
        R.edx = (((((R.ebp >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 911474: movsx edx, bp
        R.ecx = (R.m.u32(((R.eax + R.edx * 4) | 0) >>> 0)) | 0; // 911477: mov ecx, dword ptr [eax + edx*4]
        R.push((R.ecx >>> 0)); // 91147a: push ecx
        pc = 0x91154c; continue; // 91147b: jmp 0x91154c
      case 0x911480:
        R.sub(((R.ebp >>> 0) & 0xffff), 0x12, 16); // 911480: cmp bp, 0x12
        if (!R.cL) { pc = 0x911498; continue; } // 911484: jge 0x911498
        pc = 0x911486; continue;
      case 0x911486:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 911486: mov eax, dword ptr [esp + 0x10]
        R.push(0xd); // 91148a: push 0xd
        R.edx = (((((R.ebp >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 91148c: movsx edx, bp
        R.ecx = (R.m.u32(((R.eax + R.edx * 4) | 0) >>> 0)) | 0; // 91148f: mov ecx, dword ptr [eax + edx*4]
        R.push((R.ecx >>> 0)); // 911492: push ecx
        pc = 0x91154c; continue; // 911493: jmp 0x91154c
      case 0x911498:
        R.sub(((R.ebp >>> 0) & 0xffff), 0x18, 16); // 911498: cmp bp, 0x18
        if (!R.cL) { pc = 0x9114b0; continue; } // 91149c: jge 0x9114b0
        pc = 0x91149e; continue;
      case 0x91149e:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 91149e: mov eax, dword ptr [esp + 0x10]
        R.push(0x13); // 9114a2: push 0x13
        R.edx = (((((R.ebp >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 9114a4: movsx edx, bp
        R.ecx = (R.m.u32(((R.eax + R.edx * 4) | 0) >>> 0)) | 0; // 9114a7: mov ecx, dword ptr [eax + edx*4]
        R.push((R.ecx >>> 0)); // 9114aa: push ecx
        pc = 0x91154c; continue; // 9114ab: jmp 0x91154c
      case 0x9114b0:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 9114b0: mov eax, dword ptr [esp + 0x10]
        R.push(0x19); // 9114b4: push 0x19
        R.edx = (((((R.ebp >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 9114b6: movsx edx, bp
        R.ecx = (R.m.u32(((R.eax + R.edx * 4) | 0) >>> 0)) | 0; // 9114b9: mov ecx, dword ptr [eax + edx*4]
        R.push((R.ecx >>> 0)); // 9114bc: push ecx
        pc = 0x91154c; continue; // 9114bd: jmp 0x91154c
      case 0x9114c2:
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 9114c2: cmp al, 3
        if (!R.zf) { pc = 0x911554; continue; } // 9114c4: jne 0x911554
        pc = 0x9114ca; continue;
      case 0x9114ca:
        R.sub(((R.ebp >>> 0) & 0xffff), 0x2, 16); // 9114ca: cmp bp, 2
        if (!R.cL) { pc = 0x9114e7; continue; } // 9114ce: jge 0x9114e7
        pc = 0x9114d0; continue;
      case 0x9114d0:
        R.esi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 9114d0: mov esi, dword ptr [esp + 0x10]
        R.ecx = (R.m.u32(((R.ebx + 0x8) | 0) >>> 0)) | 0; // 9114d4: mov ecx, dword ptr [ebx + 8]
        R.edx = (((((R.ebp >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 9114d7: movsx edx, bp
        R.push(0x1); // 9114da: push 1
        R.eax = (R.m.u32(((R.esi + R.edx * 4) | 0) >>> 0)) | 0; // 9114dc: mov eax, dword ptr [esi + edx*4]
        R.push((R.eax >>> 0)); // 9114df: push eax
        R.call(0x4a2540, { n: 2, thisEcx: true, calleeClean: true }); // 9114e0: call 0x4a2540
        pc = 0x9114eb; continue; // 9114e5: jmp 0x9114eb
      case 0x9114e7:
        R.esi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 9114e7: mov esi, dword ptr [esp + 0x10]
        pc = 0x9114eb; continue;
      case 0x9114eb:
        R.sub(((R.ebp >>> 0) & 0xffff), 0x4, 16); // 9114eb: cmp bp, 4
        if (!R.cL) { pc = 0x9114f5; continue; } // 9114ef: jge 0x9114f5
        pc = 0x9114f1; continue;
      case 0x9114f1:
        R.push(0x3); // 9114f1: push 3
        pc = 0x911545; continue; // 9114f3: jmp 0x911545
      case 0x9114f5:
        R.sub(((R.ebp >>> 0) & 0xffff), 0x8, 16); // 9114f5: cmp bp, 8
        if (!R.cL) { pc = 0x911506; continue; } // 9114f9: jge 0x911506
        pc = 0x9114fb; continue;
      case 0x9114fb:
        R.eax = (((((R.ebp >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 9114fb: movsx eax, bp
        R.push(0x5); // 9114fe: push 5
        R.ecx = (R.m.u32(((R.esi + R.eax * 4) | 0) >>> 0)) | 0; // 911500: mov ecx, dword ptr [esi + eax*4]
        R.push((R.ecx >>> 0)); // 911503: push ecx
        pc = 0x91154c; continue; // 911504: jmp 0x91154c
      case 0x911506:
        R.sub(((R.ebp >>> 0) & 0xffff), 0xc, 16); // 911506: cmp bp, 0xc
        if (!R.cL) { pc = 0x911517; continue; } // 91150a: jge 0x911517
        pc = 0x91150c; continue;
      case 0x91150c:
        R.edx = (((((R.ebp >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 91150c: movsx edx, bp
        R.push(0x9); // 91150f: push 9
        R.eax = (R.m.u32(((R.esi + R.edx * 4) | 0) >>> 0)) | 0; // 911511: mov eax, dword ptr [esi + edx*4]
        R.push((R.eax >>> 0)); // 911514: push eax
        pc = 0x91154c; continue; // 911515: jmp 0x91154c
      case 0x911517:
        R.sub(((R.ebp >>> 0) & 0xffff), 0x10, 16); // 911517: cmp bp, 0x10
        if (!R.cL) { pc = 0x911521; continue; } // 91151b: jge 0x911521
        pc = 0x91151d; continue;
      case 0x91151d:
        R.push(0xd); // 91151d: push 0xd
        pc = 0x911545; continue; // 91151f: jmp 0x911545
      case 0x911521:
        R.sub(((R.ebp >>> 0) & 0xffff), 0x14, 16); // 911521: cmp bp, 0x14
        if (!R.cL) { pc = 0x911532; continue; } // 911525: jge 0x911532
        pc = 0x911527; continue;
      case 0x911527:
        R.eax = (((((R.ebp >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 911527: movsx eax, bp
        R.push(0x11); // 91152a: push 0x11
        R.ecx = (R.m.u32(((R.esi + R.eax * 4) | 0) >>> 0)) | 0; // 91152c: mov ecx, dword ptr [esi + eax*4]
        R.push((R.ecx >>> 0)); // 91152f: push ecx
        pc = 0x91154c; continue; // 911530: jmp 0x91154c
      case 0x911532:
        R.sub(((R.ebp >>> 0) & 0xffff), 0x18, 16); // 911532: cmp bp, 0x18
        if (!R.cL) { pc = 0x911543; continue; } // 911536: jge 0x911543
        pc = 0x911538; continue;
      case 0x911538:
        R.edx = (((((R.ebp >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 911538: movsx edx, bp
        R.push(0x15); // 91153b: push 0x15
        R.eax = (R.m.u32(((R.esi + R.edx * 4) | 0) >>> 0)) | 0; // 91153d: mov eax, dword ptr [esi + edx*4]
        R.push((R.eax >>> 0)); // 911540: push eax
        pc = 0x91154c; continue; // 911541: jmp 0x91154c
      case 0x911543:
        R.push(0x19); // 911543: push 0x19
        pc = 0x911545; continue;
      case 0x911545:
        R.ecx = (((((R.ebp >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 911545: movsx ecx, bp
        R.edx = (R.m.u32(((R.esi + R.ecx * 4) | 0) >>> 0)) | 0; // 911548: mov edx, dword ptr [esi + ecx*4]
        R.push((R.edx >>> 0)); // 91154b: push edx
        pc = 0x91154c; continue;
      case 0x91154c:
        R.ecx = (R.m.u32(((R.ebx + 0x8) | 0) >>> 0)) | 0; // 91154c: mov ecx, dword ptr [ebx + 8]
        R.call(0x4a2540, { n: 2, thisEcx: true, calleeClean: true }); // 91154f: call 0x4a2540
        pc = 0x911554; continue;
      case 0x911554:
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 911554: mov ecx, dword ptr [esp + 0x10]
        R.eax = (((((R.ebp >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 911558: movsx eax, bp
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 91155b: inc ebp
        R.edx = (R.m.u32(((R.ecx + R.eax * 4) | 0) >>> 0)) | 0; // 91155c: mov edx, dword ptr [ecx + eax*4]
        R.ecx = (R.m.u32(((R.ebx + 0x4) | 0) >>> 0)) | 0; // 91155f: mov ecx, dword ptr [ebx + 4]
        R.push((R.ecx >>> 0)); // 911562: push ecx
        R.ecx = (R.m.u32(((0xb74318) | 0) >>> 0)) | 0; // 911563: mov ecx, dword ptr [0xb74318]
        R.eax = (R.m.u32(((R.edx + 0x53) | 0) >>> 0)) | 0; // 911569: mov eax, dword ptr [edx + 0x53]
        R.push((R.eax >>> 0)); // 91156c: push eax
        R.call(0x775220, { n: 2, thisEcx: true, calleeClean: true }); // 91156d: call 0x775220
        R.eax = (R.m.u32(((R.ebx + 0xb6) | 0) >>> 0)) | 0; // 911572: mov eax, dword ptr [ebx + 0xb6]
        R.edx = (((((R.ebp >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 911578: movsx edx, bp
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 91157b: cmp edx, eax
        if (R.cL) { pc = 0x9112fc; continue; } // 91157d: jl 0x9112fc
        pc = 0x911583; continue;
      case 0x911583:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 911583: mov eax, dword ptr [esp + 0x10]
        R.push((R.eax >>> 0)); // 911587: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 911588: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 91158d: add esp, 4
        R.edi = (R.pop()) | 0; // 911590: pop edi
        R.esi = (R.pop()) | 0; // 911591: pop esi
        R.ebp = (R.pop()) | 0; // 911592: pop ebp
        R.ebx = (R.pop()) | 0; // 911593: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 911594: add esp, 0x204
        return R.ret(0); // 91159a: ret 
      default: throw new Error(`f_9111d0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
