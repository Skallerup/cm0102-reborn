// 0x8c8fd0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4cf5a0=1tc, 8e5680=0t, 8e5710=0t, 8e78f0=3tc, 944c94=1, 944cf1=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_8c8fd0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x8c8fd0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x8c8fd0:
        R.eax = (0) | 0; // 8c8fd0: mov eax, dword ptr fs:[0]
        R.push(0xffffffff); // 8c8fd6: push -1
        R.push(0x963e2b); // 8c8fd8: push 0x963e2b
        R.push((R.eax >>> 0)); // 8c8fdd: push eax
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8c8fde: mov ecx, dword ptr [0xae1050]
        /* fs */ // 8c8fe4: mov dword ptr fs:[0], esp
        R.push((R.ebx >>> 0)); // 8c8feb: push ebx
        R.push((R.ebp >>> 0)); // 8c8fec: push ebp
        R.push((R.esi >>> 0)); // 8c8fed: push esi
        R.push((R.edi >>> 0)); // 8c8fee: push edi
        R.edi = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 8c8fef: mov edi, dword ptr [esp + 0x24]
        R.push((R.edi >>> 0)); // 8c8ff3: push edi
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 8c8ff4: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c8ff9: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 8c8ffb: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x8c901a; continue; } // 8c9000: je 0x8c901a
        pc = 0x8c9002; continue;
      case 0x8c9002:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 8c9002: mov eax, dword ptr [eax + 4]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8c9005: mov edx, dword ptr [0xae23b4]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 8c900b: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 8c900e: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c9011: add ecx, eax
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c9013: add edx, eax
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 8c9015: lea eax, [edx + ecx*4]
        pc = 0x8c901c; continue; // 8c9018: jmp 0x8c901c
      case 0x8c901a:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8c901a: xor eax, eax
        pc = 0x8c901c; continue;
      case 0x8c901c:
        R.ebx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 8c901c: mov ebx, dword ptr [esp + 0x20]
        R.eax = (((R.m.u16(((R.eax + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 8c9020: movsx eax, word ptr [eax + 0x80]
        R.ecx = (((R.m.u16(((R.ebx + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 8c9027: movsx ecx, word ptr [ebx + 0x80]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c902e: sub ecx, eax
        R.sub((R.ecx >>> 0), 0x3, 32); // 8c9030: cmp ecx, 3
        if (R.cLE) { pc = 0x8c91bf; continue; } // 8c9033: jle 0x8c91bf
        pc = 0x8c9039; continue;
      case 0x8c9039:
        R.eax = (R.m.u32(((R.edi + 0x61) | 0) >>> 0)) | 0; // 8c9039: mov eax, dword ptr [edi + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c903c: test eax, eax
        if (R.zf) { pc = 0x8c91bf; continue; } // 8c903e: je 0x8c91bf
        pc = 0x8c9044; continue;
      case 0x8c9044:
        R.edx = (((R.m.u16(((R.eax + 0x7) | 0) >>> 0)) << 16 >> 16)) | 0; // 8c9044: movsx edx, word ptr [eax + 7]
        R.eax = (((R.m.u16(((R.eax + 0x5) | 0) >>> 0)) << 16 >> 16)) | 0; // 8c9048: movsx eax, word ptr [eax + 5]
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c904c: sub edx, eax
        R.sub((R.edx >>> 0), 0x19, 32); // 8c904e: cmp edx, 0x19
        if (R.cL) { pc = 0x8c91bf; continue; } // 8c9051: jl 0x8c91bf
        pc = 0x8c9057; continue;
      case 0x8c9057:
        R.sub(R.m.u8(((R.edi + 0x18) | 0) >>> 0), 0x1e, 8); // 8c9057: cmp byte ptr [edi + 0x18], 0x1e
        if (!R.cLE) { pc = 0x8c91bf; continue; } // 8c905b: jg 0x8c91bf
        pc = 0x8c9061; continue;
      case 0x8c9061:
        R.push(0x41); // 8c9061: push 0x41
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 8c9063: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8c9068: add esp, 4
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.eax >>> 0)); // 8c906b: mov dword ptr [esp + 0x24], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c906f: test eax, eax
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, 0x0); // 8c9071: mov dword ptr [esp + 0x18], 0
        if (R.zf) { pc = 0x8c9084; continue; } // 8c9079: je 0x8c9084
        pc = 0x8c907b; continue;
      case 0x8c907b:
        R.ecx = ((R.eax >>> 0)) | 0; // 8c907b: mov ecx, eax
        R.call(0x8e5680, { n: 0, thisEcx: true, calleeClean: false }); // 8c907d: call 0x8e5680
        pc = 0x8c9086; continue; // 8c9082: jmp 0x8c9086
      case 0x8c9084:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8c9084: xor eax, eax
        pc = 0x8c9086; continue;
      case 0x8c9086:
        R.ecx = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 8c9086: mov ecx, dword ptr [esp + 0x30]
        R.esi = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 8c908a: mov esi, dword ptr [esp + 0x28]
        R.push((R.ecx >>> 0)); // 8c908e: push ecx
        R.push((R.ebx >>> 0)); // 8c908f: push ebx
        R.push((R.edi >>> 0)); // 8c9090: push edi
        R.ecx = ((R.eax >>> 0)) | 0; // 8c9091: mov ecx, eax
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, 0xffffffff); // 8c9093: mov dword ptr [esp + 0x24], 0xffffffff
        R.m.w32(((R.esi) | 0) >>> 0, (R.eax >>> 0)); // 8c909b: mov dword ptr [esi], eax
        R.call(0x8e78f0, { n: 3, thisEcx: true, calleeClean: true }); // 8c909d: call 0x8e78f0
        R.ebp = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 8c90a2: mov ebp, dword ptr [esp + 0x2c]
        R.m.w8(((R.ebp) | 0) >>> 0, 0x32); // 8c90a6: mov byte ptr [ebp], 0x32
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.ebx + 0x80) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 8c90aa: mov cx, word ptr [ebx + 0x80]
        R.sub(((R.ecx >>> 0) & 0xffff), 0xf, 16); // 8c90b1: cmp cx, 0xf
        if (!R.cL) { pc = 0x8c9100; continue; } // 8c90b5: jge 0x8c9100
        pc = 0x8c90b7; continue;
      case 0x8c90b7:
        R.edx = (R.m.u32(((R.edi + 0x61) | 0) >>> 0)) | 0; // 8c90b7: mov edx, dword ptr [edi + 0x61]
        R.eax = (0x10624dd3) | 0; // 8c90ba: mov eax, 0x10624dd3
        R.edx = (((R.m.u16(((R.edx + 0xb) | 0) >>> 0)) << 16 >> 16)) | 0; // 8c90bf: movsx edx, word ptr [edx + 0xb]
        { const p = BigInt(R.eax | 0) * BigInt((((R.edx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 8c90c3: imul edx
        R.edx = (R.sar((R.edx >>> 0), 0x5, 32)) | 0; // 8c90c5: sar edx, 5
        R.eax = ((R.edx >>> 0)) | 0; // 8c90c8: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 8c90ca: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c90cd: add edx, eax
        R.eax = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 8c90cf: movsx eax, cx
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c90d2: sub edx, eax
        R.sub((R.edx >>> 0), 0x2, 32); // 8c90d4: cmp edx, 2
        if (R.cLE) { pc = 0x8c9100; continue; } // 8c90d7: jle 0x8c9100
        pc = 0x8c90d9; continue;
      case 0x8c90d9:
        R.edi = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8c90d9: mov edi, dword ptr [esi]
        R.fpush(R.m.s32(((R.edi + 0x1b) | 0) >>> 0)); // 8c90db: fild dword ptr [edi + 0x1b]
        R.st[0] = R.st[0] * 0.8; // 8c90de: fmul qword ptr [0x9689b0]
        R.ftol(); // 8c90e4: call 0x945640
        R.m.w32(((R.edi + 0x1b) | 0) >>> 0, (R.eax >>> 0)); // 8c90e9: mov dword ptr [edi + 0x1b], eax
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8c90ec: mov ecx, dword ptr [esi]
        R.eax = (0x1) | 0; // 8c90ee: mov eax, 1
        R.m.w8(((R.ecx + 0x3f) | 0) >>> 0, 0x14); // 8c90f3: mov byte ptr [ecx + 0x3f], 0x14
        R.m.w8(((R.ebp) | 0) >>> 0, 0x50); // 8c90f7: mov byte ptr [ebp], 0x50
        pc = 0x8c91c1; continue; // 8c90fb: jmp 0x8c91c1
      case 0x8c9100:
        R.eax = (R.m.u32(((R.edi + 0x1a) | 0) >>> 0)) | 0; // 8c9100: mov eax, dword ptr [edi + 0x1a]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c9103: test eax, eax
        if (R.zf) { pc = 0x8c9150; continue; } // 8c9105: je 0x8c9150
        pc = 0x8c9107; continue;
      case 0x8c9107:
        R.sub(R.m.u16(((R.eax + 0x8e) | 0) >>> 0), 0x1388, 16); // 8c9107: cmp word ptr [eax + 0x8e], 0x1388
        if (R.cLE) { pc = 0x8c9150; continue; } // 8c9110: jle 0x8c9150
        pc = 0x8c9112; continue;
      case 0x8c9112:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x22) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8c9112: mov al, byte ptr [edi + 0x22]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 8c9115: test al, al
        if (!R.zf) { pc = 0x8c9150; continue; } // 8c9117: jne 0x8c9150
        pc = 0x8c9119; continue;
      case 0x8c9119:
        R.edi = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8c9119: mov edi, dword ptr [esi]
        R.fpush(R.m.s32(((R.edi + 0x1b) | 0) >>> 0)); // 8c911b: fild dword ptr [edi + 0x1b]
        R.st[0] = R.st[0] * 0.3; // 8c911e: fmul qword ptr [0x968e80]
        R.ftol(); // 8c9124: call 0x945640
        R.m.w32(((R.edi + 0x3a) | 0) >>> 0, (R.eax >>> 0)); // 8c9129: mov dword ptr [edi + 0x3a], eax
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8c912c: mov edx, dword ptr [esi]
        R.m.w8(((R.edx + 0x3e) | 0) >>> 0, 0xa); // 8c912e: mov byte ptr [edx + 0x3e], 0xa
        R.esi = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8c9132: mov esi, dword ptr [esi]
        R.fpush(R.m.s32(((R.esi + 0x1b) | 0) >>> 0)); // 8c9134: fild dword ptr [esi + 0x1b]
        R.st[0] = R.st[0] * 0.8; // 8c9137: fmul qword ptr [0x9689b0]
        R.ftol(); // 8c913d: call 0x945640
        R.m.w32(((R.esi + 0x1b) | 0) >>> 0, (R.eax >>> 0)); // 8c9142: mov dword ptr [esi + 0x1b], eax
        R.m.w8(((R.ebp) | 0) >>> 0, 0x46); // 8c9145: mov byte ptr [ebp], 0x46
        R.eax = (0x1) | 0; // 8c9149: mov eax, 1
        pc = 0x8c91c1; continue; // 8c914e: jmp 0x8c91c1
      case 0x8c9150:
        R.eax = (R.m.u32(((R.edi + 0x61) | 0) >>> 0)) | 0; // 8c9150: mov eax, dword ptr [edi + 0x61]
        R.ecx = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 8c9153: movsx ecx, cx
        R.edx = (((R.m.u16(((R.eax + 0xb) | 0) >>> 0)) << 16 >> 16)) | 0; // 8c9156: movsx edx, word ptr [eax + 0xb]
        R.eax = (0x10624dd3) | 0; // 8c915a: mov eax, 0x10624dd3
        { const p = BigInt(R.eax | 0) * BigInt((((R.edx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 8c915f: imul edx
        R.edx = (R.sar((R.edx >>> 0), 0x5, 32)) | 0; // 8c9161: sar edx, 5
        R.eax = ((R.edx >>> 0)) | 0; // 8c9164: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 8c9166: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c9169: add edx, eax
        R.edx = (R.sub((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 8c916b: sub edx, ecx
        R.sub((R.edx >>> 0), 0xfffffffd, 32); // 8c916d: cmp edx, -3
        if (!R.cL) { pc = 0x8c91a9; continue; } // 8c9170: jge 0x8c91a9
        pc = 0x8c9172; continue;
      case 0x8c9172:
        R.edi = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8c9172: mov edi, dword ptr [esi]
        R.fpush(R.m.s32(((R.edi + 0x1b) | 0) >>> 0)); // 8c9174: fild dword ptr [edi + 0x1b]
        R.st[0] = R.st[0] * 0.3; // 8c9177: fmul qword ptr [0x968e80]
        R.ftol(); // 8c917d: call 0x945640
        R.m.w32(((R.edi + 0x35) | 0) >>> 0, (R.eax >>> 0)); // 8c9182: mov dword ptr [edi + 0x35], eax
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8c9185: mov edx, dword ptr [esi]
        R.m.w8(((R.edx + 0x39) | 0) >>> 0, 0x14); // 8c9187: mov byte ptr [edx + 0x39], 0x14
        R.esi = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8c918b: mov esi, dword ptr [esi]
        R.fpush(R.m.s32(((R.esi + 0x1b) | 0) >>> 0)); // 8c918d: fild dword ptr [esi + 0x1b]
        R.st[0] = R.st[0] * 0.8; // 8c9190: fmul qword ptr [0x9689b0]
        R.ftol(); // 8c9196: call 0x945640
        R.m.w32(((R.esi + 0x1b) | 0) >>> 0, (R.eax >>> 0)); // 8c919b: mov dword ptr [esi + 0x1b], eax
        R.m.w8(((R.ebp) | 0) >>> 0, 0x3c); // 8c919e: mov byte ptr [ebp], 0x3c
        R.eax = (0x1) | 0; // 8c91a2: mov eax, 1
        pc = 0x8c91c1; continue; // 8c91a7: jmp 0x8c91c1
      case 0x8c91a9:
        R.esi = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8c91a9: mov esi, dword ptr [esi]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 8c91ab: test esi, esi
        if (R.zf) { pc = 0x8c91bf; continue; } // 8c91ad: je 0x8c91bf
        pc = 0x8c91af; continue;
      case 0x8c91af:
        R.ecx = ((R.esi >>> 0)) | 0; // 8c91af: mov ecx, esi
        R.call(0x8e5710, { n: 0, thisEcx: true, calleeClean: false }); // 8c91b1: call 0x8e5710
        R.push((R.esi >>> 0)); // 8c91b6: push esi
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 8c91b7: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8c91bc: add esp, 4
        pc = 0x8c91bf; continue;
      case 0x8c91bf:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8c91bf: xor eax, eax
        pc = 0x8c91c1; continue;
      case 0x8c91c1:
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 8c91c1: mov ecx, dword ptr [esp + 0x10]
        R.edi = (R.pop()) | 0; // 8c91c5: pop edi
        R.esi = (R.pop()) | 0; // 8c91c6: pop esi
        R.ebp = (R.pop()) | 0; // 8c91c7: pop ebp
        /* fs */ // 8c91c8: mov dword ptr fs:[0], ecx
        R.ebx = (R.pop()) | 0; // 8c91cf: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 8c91d0: add esp, 0xc
        return R.ret(5); // 8c91d3: ret 0x14
      default: throw new Error(`f_8c8fd0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
