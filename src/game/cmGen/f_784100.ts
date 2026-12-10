// 0x784100 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 417c10=2tc, 4cda70=7tc, 4cf5a0=1tc, 4d0c60=5c, 4d1600=6tc, 4d71b0=2tc, 53b900=1, 5409b0=1, 544710=0, 549ef0=2tc, 54a110=0t, 5acee0=18tc, 5c5820=3tc, 5c5f40=2tc, 5c88f0=2tc, 5c89a0=2tc, 5e8290=9, 5fd210=1c, 5fea50=2c, 68d020=0t, 68d040=0t, 68d1b0=0t, 69ebc0=2tc, 76c0f0=2tc, 76c120=5tc, 76d780=2c, 76e010=2tc, 775f90=4tc, 782b70=4tc, 785670=0t, 786d30=5tc, 842c00=2tc, 84af00=8c, 859e20=3tc, 85a470=2tc, 85aae0=3c, 867700=2tc, 8bf680=3tc, 8bfa30=3tc, 8bfcb0=3tc, 8c0660=2tc, 8c0810=2tc, 8c0f40=1tc, 8c1e40=3tc, 8c3310=2tc, 8c36b0=3tc, 8c61e0=1tc, 8c8090=2tc, 8cfc90=4tc, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_784100(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x784100;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x784100:
        R.eax = (0) | 0; // 784100: mov eax, dword ptr fs:[0]
        R.push(0xffffffff); // 784106: push -1
        R.push(0x95e251); // 784108: push 0x95e251
        R.push((R.eax >>> 0)); // 78410d: push eax
        /* fs */ // 78410e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x234, 32)) | 0; // 784115: sub esp, 0x234
        R.push((R.ebx >>> 0)); // 78411b: push ebx
        R.push((R.ebp >>> 0)); // 78411c: push ebp
        R.ebp = (R.m.u32(((R.esp + 0x250) | 0) >>> 0)) | 0; // 78411d: mov ebp, dword ptr [esp + 0x250]
        R.push((R.esi >>> 0)); // 784124: push esi
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 784125: test ebp, ebp
        R.push((R.edi >>> 0)); // 784127: push edi
        R.esi = ((R.ecx >>> 0)) | 0; // 784128: mov esi, ecx
        if (R.zf) { pc = 0x784139; continue; } // 78412a: je 0x784139
        pc = 0x78412c; continue;
      case 0x78412c:
        R.push((R.ebp >>> 0)); // 78412c: push ebp
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 78412d: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 784132: add esp, 4
        R.edi = ((R.eax >>> 0)) | 0; // 784135: mov edi, eax
        pc = 0x78413b; continue; // 784137: jmp 0x78413b
      case 0x784139:
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 784139: xor edi, edi
        pc = 0x78413b; continue;
      case 0x78413b:
        R.ebx = (R.m.u32(((R.esp + 0x254) | 0) >>> 0)) | 0; // 78413b: mov ebx, dword ptr [esp + 0x254]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edi >>> 0)); // 784142: mov dword ptr [esp + 0x14], edi
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 784146: test ebx, ebx
        if (!R.zf) { pc = 0x7841ab; continue; } // 784148: jne 0x7841ab
        pc = 0x78414a; continue;
      case 0x78414a:
        R.eax = (((R.esp + 0x44) | 0)) | 0; // 78414a: lea eax, [esp + 0x44]
        R.ecx = (((R.esp + 0x144) | 0)) | 0; // 78414e: lea ecx, [esp + 0x144]
        R.push((R.eax >>> 0)); // 784155: push eax
        R.push((R.ecx >>> 0)); // 784156: push ecx
        R.push((R.ebx >>> 0)); // 784157: push ebx
        R.push((R.ebx >>> 0)); // 784158: push ebx
        R.push(0xa693ec); // 784159: push 0xa693ec
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 78415e: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 784163: add esp, 0x14
        R.edx = (((R.esp + 0x44) | 0)) | 0; // 784166: lea edx, [esp + 0x44]
        R.eax = (((R.esp + 0x144) | 0)) | 0; // 78416a: lea eax, [esp + 0x144]
        R.push(0x18d3); // 784171: push 0x18d3
        R.push((R.edx >>> 0)); // 784176: push edx
        R.push((R.eax >>> 0)); // 784177: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 784178: call 0x90d130
        R.push((R.eax >>> 0)); // 78417d: push eax
        R.push(0x9870e8); // 78417e: push 0x9870e8
        R.push(0xae24d0); // 784183: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 784188: call 0x944c9f
        R.push((R.ebx >>> 0)); // 78418d: push ebx
        R.push(0xae24d0); // 78418e: push 0xae24d0
        R.push(0x9870e0); // 784193: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 784198: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 78419d: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 7841a0: mov dword ptr [0xb67a34], ebx
        pc = 0x784e92; continue; // 7841a6: jmp 0x784e92
      case 0x7841ab:
        R.ecx = (((R.esp + 0x40) | 0)) | 0; // 7841ab: lea ecx, [esp + 0x40]
        R.push((R.ecx >>> 0)); // 7841af: push ecx
        R.push(0x7d0); // 7841b0: push 0x7d0
        R.push(0xde1f64); // 7841b5: push 0xde1f64
        R.push((R.ebx >>> 0)); // 7841ba: push ebx
        R.ecx = ((R.esi >>> 0)) | 0; // 7841bb: mov ecx, esi
        R.call(0x782b70, { n: 4, thisEcx: true, calleeClean: true }); // 7841bd: call 0x782b70
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 7841c2: cmp al, 2
        if (!R.zf) { pc = 0x784e92; continue; } // 7841c4: jne 0x784e92
        pc = 0x7841ca; continue;
      case 0x7841ca:
        R.ecx = ((R.esi >>> 0)) | 0; // 7841ca: mov ecx, esi
        R.call(0x785670, { n: 0, thisEcx: true, calleeClean: false }); // 7841cc: call 0x785670
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 7841d1: cmp al, 6
        if (!R.zf) { pc = 0x7842a2; continue; } // 7841d3: jne 0x7842a2
        pc = 0x7841d9; continue;
      case 0x7841d9:
        R.sub(R.m.u32(((R.esi) | 0) >>> 0), 0x1774, 32); // 7841d9: cmp dword ptr [esi], 0x1774
        if (!R.zf) { pc = 0x7842a2; continue; } // 7841df: jne 0x7842a2
        pc = 0x7841e5; continue;
      case 0x7841e5:
        R.ecx = (R.m.u32(((0xb63c98) | 0) >>> 0)) | 0; // 7841e5: mov ecx, dword ptr [0xb63c98]
        R.push((R.ebx >>> 0)); // 7841eb: push ebx
        R.call(0x5fd210, { n: 1, thisEcx: false, calleeClean: true }); // 7841ec: call 0x5fd210
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7841f1: test eax, eax
        if (R.zf) { pc = 0x78428a; continue; } // 7841f3: je 0x78428a
        pc = 0x7841f9; continue;
      case 0x7841f9:
        R.eax = (R.m.u32(((R.ebx + 0x39) | 0) >>> 0)) | 0; // 7841f9: mov eax, dword ptr [ebx + 0x39]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7841fc: test eax, eax
        if (R.zf) { pc = 0x784212; continue; } // 7841fe: je 0x784212
        pc = 0x784200; continue;
      case 0x784200:
        R.ecx = (R.m.u32(((0xb63c98) | 0) >>> 0)) | 0; // 784200: mov ecx, dword ptr [0xb63c98]
        R.push((R.ebx >>> 0)); // 784206: push ebx
        R.push(0x1); // 784207: push 1
        R.call(0x5fea50, { n: 2, thisEcx: false, calleeClean: true }); // 784209: call 0x5fea50
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 78420e: test al, al
        if (R.zf) { pc = 0x78428a; continue; } // 784210: je 0x78428a
        pc = 0x784212; continue;
      case 0x784212:
        R.eax = (R.m.u32(((R.esi + 0x5) | 0) >>> 0)) | 0; // 784212: mov eax, dword ptr [esi + 5]
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 784215: mov ecx, dword ptr [0xae23b4]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 78421b: add ecx, eax
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 78421d: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 784220: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 784223: add edx, eax
        R.eax = (R.m.u32(((R.ebx + 0x39) | 0) >>> 0)) | 0; // 784225: mov eax, dword ptr [ebx + 0x39]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 784228: test eax, eax
        R.ebp = (((R.ecx + R.edx * 4) | 0)) | 0; // 78422a: lea ebp, [ecx + edx*4]
        if (R.zf) { pc = 0x78425c; continue; } // 78422d: je 0x78425c
        pc = 0x78422f; continue;
      case 0x78422f:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.ebp + 0x80) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 78422f: mov dx, word ptr [ebp + 0x80]
        R.sub(((R.edx >>> 0) & 0xffff), R.m.u16(((R.eax + 0x80) | 0) >>> 0), 16); // 784236: cmp dx, word ptr [eax + 0x80]
        if (!R.cL) { pc = 0x78425c; continue; } // 78423d: jge 0x78425c
        pc = 0x78423f; continue;
      case 0x78423f:
        R.eax = (R.m.u32(((R.esi + 0xd6) | 0) >>> 0)) | 0; // 78423f: mov eax, dword ptr [esi + 0xd6]
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 784245: mov ecx, dword ptr [0xb7431c]
        R.push((R.esi >>> 0)); // 78424b: push esi
        R.push(0x2); // 78424c: push 2
        R.push(0x1); // 78424e: push 1
        R.push((R.eax >>> 0)); // 784250: push eax
        R.push((R.ebx >>> 0)); // 784251: push ebx
        R.call(0x786d30, { n: 5, thisEcx: true, calleeClean: true }); // 784252: call 0x786d30
        pc = 0x784e92; continue; // 784257: jmp 0x784e92
      case 0x78425c:
        R.ecx = (R.m.u32(((R.esi + 0xd6) | 0) >>> 0)) | 0; // 78425c: mov ecx, dword ptr [esi + 0xd6]
        R.push((R.esi >>> 0)); // 784262: push esi
        R.push(0x1); // 784263: push 1
        R.push(0x1); // 784265: push 1
        R.push((R.ecx >>> 0)); // 784267: push ecx
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 784268: mov ecx, dword ptr [0xb7431c]
        R.push((R.ebx >>> 0)); // 78426e: push ebx
        R.call(0x786d30, { n: 5, thisEcx: true, calleeClean: true }); // 78426f: call 0x786d30
        R.ecx = (R.m.u32(((0xb67a44) | 0) >>> 0)) | 0; // 784274: mov ecx, dword ptr [0xb67a44]
        R.push((R.ebx >>> 0)); // 78427a: push ebx
        R.push((R.ebp >>> 0)); // 78427b: push ebp
        R.call(0x69ebc0, { n: 2, thisEcx: true, calleeClean: true }); // 78427c: call 0x69ebc0
        R.ebp = (R.m.u32(((R.esp + 0x258) | 0) >>> 0)) | 0; // 784281: mov ebp, dword ptr [esp + 0x258]
        pc = 0x7842a2; continue; // 784288: jmp 0x7842a2
      case 0x78428a:
        R.edx = (R.m.u32(((R.esi + 0xd6) | 0) >>> 0)) | 0; // 78428a: mov edx, dword ptr [esi + 0xd6]
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 784290: mov ecx, dword ptr [0xb7431c]
        R.push((R.esi >>> 0)); // 784296: push esi
        R.push(0x2); // 784297: push 2
        R.push(0x1); // 784299: push 1
        R.push((R.edx >>> 0)); // 78429b: push edx
        R.push((R.ebx >>> 0)); // 78429c: push ebx
        R.call(0x786d30, { n: 5, thisEcx: true, calleeClean: true }); // 78429d: call 0x786d30
        pc = 0x7842a2; continue;
      case 0x7842a2:
        R.ecx = ((R.esi >>> 0)) | 0; // 7842a2: mov ecx, esi
        R.call(0x785670, { n: 0, thisEcx: true, calleeClean: false }); // 7842a4: call 0x785670
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 7842a9: cmp al, 2
        if (!R.zf) { pc = 0x784754; continue; } // 7842ab: jne 0x784754
        pc = 0x7842b1; continue;
      case 0x7842b1:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 7842b1: mov eax, dword ptr [esi]
        R.sub((R.eax >>> 0), 0x6, 32); // 7842b3: cmp eax, 6
        if (!R.zf) { pc = 0x784330; continue; } // 7842b6: jne 0x784330
        pc = 0x7842b8; continue;
      case 0x7842b8:
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 7842b8: test edi, edi
        if (!R.zf) { pc = 0x784330; continue; } // 7842ba: jne 0x784330
        pc = 0x7842bc; continue;
      case 0x7842bc:
        R.edi = (R.m.u32(((R.esi + 0xd) | 0) >>> 0)) | 0; // 7842bc: mov edi, dword ptr [esi + 0xd]
        R.ebx = ((R.ebx & 0xffff0000) | (((R.m.u16(((R.esi + 0x11) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7842bf: mov bx, word ptr [esi + 0x11]
        R.esi = ((R.esi & 0xffff0000) | (((R.m.u16(((R.esi + 0x15) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7842c3: mov si, word ptr [esi + 0x15]
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 7842c7: lea ecx, [esp + 0x18]
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 7842cb: call 0x54a110
        R.push((R.esi >>> 0)); // 7842d0: push esi
        R.push((R.ebx >>> 0)); // 7842d1: push ebx
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 7842d2: lea ecx, [esp + 0x28]
        R.m.w32(((R.esp + 0x254) | 0) >>> 0, 0x0); // 7842d6: mov dword ptr [esp + 0x254], 0
        R.call(0x549ef0, { n: 2, thisEcx: true, calleeClean: true }); // 7842e1: call 0x549ef0
        R.push((R.eax >>> 0)); // 7842e6: push eax
        R.eax = (((R.esp + 0x3c) | 0)) | 0; // 7842e7: lea eax, [esp + 0x3c]
        R.push((R.eax >>> 0)); // 7842eb: push eax
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 7842ec: lea ecx, [esp + 0x20]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 7842f0: call 0x417c10
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 7842f5: mov edx, dword ptr [0xae23b4]
        R.ecx = (((R.edi + R.edi * 8) | 0)) | 0; // 7842fb: lea ecx, [edi + edi*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 7842fe: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.edi >>> 0), 32)) | 0; // 784301: add ecx, edi
        R.edx = (R.add((R.edx >>> 0), (R.edi >>> 0), 32)) | 0; // 784303: add edx, edi
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 784305: lea eax, [edx + ecx*4]
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 784308: lea ecx, [esp + 0x18]
        R.push((R.eax >>> 0)); // 78430c: push eax
        R.push((R.ecx >>> 0)); // 78430d: push ecx
        R.ecx = (R.m.u32(((0xae2c74) | 0) >>> 0)) | 0; // 78430e: mov ecx, dword ptr [0xae2c74]
        R.call(0x5c88f0, { n: 2, thisEcx: true, calleeClean: true }); // 784314: call 0x5c88f0
        R.m.w8(((R.eax + 0x18) | 0) >>> 0, 0x1); // 784319: mov byte ptr [eax + 0x18], 1
        R.ecx = (R.m.u32(((0xae2c74) | 0) >>> 0)) | 0; // 78431d: mov ecx, dword ptr [0xae2c74]
        R.push(0x1); // 784323: push 1
        R.push((R.eax >>> 0)); // 784325: push eax
        R.call(0x5c5f40, { n: 2, thisEcx: true, calleeClean: true }); // 784326: call 0x5c5f40
        pc = 0x784e92; continue; // 78432b: jmp 0x784e92
      case 0x784330:
        R.sub((R.eax >>> 0), 0x9, 32); // 784330: cmp eax, 9
        if (!R.zf) { pc = 0x7843fb; continue; } // 784333: jne 0x7843fb
        pc = 0x784339; continue;
      case 0x784339:
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 784339: test edi, edi
        if (!R.zf) { pc = 0x7843fb; continue; } // 78433b: jne 0x7843fb
        pc = 0x784341; continue;
      case 0x784341:
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 784341: lea ecx, [esp + 0x18]
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 784345: call 0x54a110
        R.eax = (R.m.u32(((R.esi + 0x9) | 0) >>> 0)) | 0; // 78434a: mov eax, dword ptr [esi + 9]
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 78434d: mov ecx, dword ptr [0xae23b4]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 784353: add ecx, eax
        R.m.w32(((R.esp + 0x24c) | 0) >>> 0, 0x1); // 784355: mov dword ptr [esp + 0x24c], 1
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 784360: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 784363: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 784366: add edx, eax
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x19) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 784368: mov ax, word ptr [esi + 0x19]
        R.ebp = (((R.ecx + R.edx * 4) | 0)) | 0; // 78436c: lea ebp, [ecx + edx*4]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi + 0x1d) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 78436f: mov cx, word ptr [esi + 0x1d]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0xd) | 0) >>> 0)) & 0xff) << 0)) | 0; // 784373: mov dl, byte ptr [esi + 0xd]
        R.push((R.ecx >>> 0)); // 784376: push ecx
        R.push((R.eax >>> 0)); // 784377: push eax
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 784378: lea ecx, [esp + 0x28]
        R.m.w8(((R.esp + 0x1c) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 78437c: mov byte ptr [esp + 0x1c], dl
        R.call(0x549ef0, { n: 2, thisEcx: true, calleeClean: true }); // 784380: call 0x549ef0
        R.push((R.eax >>> 0)); // 784385: push eax
        R.eax = (((R.esp + 0x3c) | 0)) | 0; // 784386: lea eax, [esp + 0x3c]
        R.push((R.eax >>> 0)); // 78438a: push eax
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 78438b: lea ecx, [esp + 0x20]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 78438f: call 0x417c10
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 784394: mov edx, dword ptr [esp + 0x14]
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 784398: lea ecx, [esp + 0x18]
        R.push((R.ecx >>> 0)); // 78439c: push ecx
        R.ecx = (R.m.u32(((0xae2c74) | 0) >>> 0)) | 0; // 78439d: mov ecx, dword ptr [0xae2c74]
        R.push((R.edx >>> 0)); // 7843a3: push edx
        R.call(0x5c89a0, { n: 2, thisEcx: true, calleeClean: true }); // 7843a4: call 0x5c89a0
        R.edi = ((R.eax >>> 0)) | 0; // 7843a9: mov edi, eax
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 7843ab: mov al, 1
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x13) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7843ad: mov cx, word ptr [edi + 0x13]
        R.sub(((R.ecx >>> 0) & 0xffff), 0x1, 16); // 7843b1: cmp cx, 1
        if (R.cLE) { pc = 0x7843d9; continue; } // 7843b5: jle 0x7843d9
        pc = 0x7843b7; continue;
      case 0x7843b7:
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 7843b7: movsx edx, al
        R.sub(R.m.u32(((R.edi + R.edx * 4 + 0x15) | 0) >>> 0), (R.ebp >>> 0), 32); // 7843ba: cmp dword ptr [edi + edx*4 + 0x15], ebp
        if (R.zf) { pc = 0x7843cd; continue; } // 7843be: je 0x7843cd
        pc = 0x7843c0; continue;
      case 0x7843c0:
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 7843c0: inc al
        R.edx = ((R.edx & 0xffff0000) | (((((((R.eax >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 7843c2: movsx dx, al
        R.sub(((R.edx >>> 0) & 0xffff), ((R.ecx >>> 0) & 0xffff), 16); // 7843c6: cmp dx, cx
        if (R.cL) { pc = 0x7843b7; continue; } // 7843c9: jl 0x7843b7
        pc = 0x7843cb; continue;
      case 0x7843cb:
        pc = 0x7843d9; continue; // 7843cb: jmp 0x7843d9
      case 0x7843cd:
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 7843cd: movsx ecx, al
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 7843d0: mov byte ptr [esp + 0x13], al
        R.m.w8(((R.ecx + R.edi + 0x25) | 0) >>> 0, 0x1); // 7843d4: mov byte ptr [ecx + edi + 0x25], 1
        pc = 0x7843d9; continue;
      case 0x7843d9:
        R.ecx = (R.m.u32(((0xae2c74) | 0) >>> 0)) | 0; // 7843d9: mov ecx, dword ptr [0xae2c74]
        R.push((R.ebp >>> 0)); // 7843df: push ebp
        R.push(0x0); // 7843e0: push 0
        R.push((R.edi >>> 0)); // 7843e2: push edi
        R.call(0x5c5820, { n: 3, thisEcx: true, calleeClean: true }); // 7843e3: call 0x5c5820
        R.edx = (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) << 24 >> 24)) | 0; // 7843e8: movsx edx, byte ptr [esp + 0x13]
        R.push((R.esi >>> 0)); // 7843ed: push esi
        R.eax = (((R.m.u8(((R.edx + R.edi + 0x25) | 0) >>> 0)) << 24 >> 24)) | 0; // 7843ee: movsx eax, byte ptr [edx + edi + 0x25]
        R.push((R.eax >>> 0)); // 7843f3: push eax
        R.push(0x3); // 7843f4: push 3
        pc = 0x784a4b; continue; // 7843f6: jmp 0x784a4b
      case 0x7843fb:
        R.sub((R.eax >>> 0), 0x16, 32); // 7843fb: cmp eax, 0x16
        if (!R.zf) { pc = 0x784420; continue; } // 7843fe: jne 0x784420
        pc = 0x784400; continue;
      case 0x784400:
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 784400: test edi, edi
        if (!R.zf) { pc = 0x784420; continue; } // 784402: jne 0x784420
        pc = 0x784404; continue;
      case 0x784404:
        R.edx = (R.m.u32(((R.esi + 0xd6) | 0) >>> 0)) | 0; // 784404: mov edx, dword ptr [esi + 0xd6]
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 78440a: mov ecx, dword ptr [0xb7431c]
        R.push((R.esi >>> 0)); // 784410: push esi
        R.push(0x1); // 784411: push 1
        R.push((R.edi >>> 0)); // 784413: push edi
        R.push((R.edx >>> 0)); // 784414: push edx
        R.push((R.ebx >>> 0)); // 784415: push ebx
        R.call(0x786d30, { n: 5, thisEcx: true, calleeClean: true }); // 784416: call 0x786d30
        pc = 0x784e92; continue; // 78441b: jmp 0x784e92
      case 0x784420:
        R.sub((R.eax >>> 0), 0x18, 32); // 784420: cmp eax, 0x18
        if (!R.zf) { pc = 0x784464; continue; } // 784423: jne 0x784464
        pc = 0x784425; continue;
      case 0x784425:
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 784425: test edi, edi
        if (!R.zf) { pc = 0x784464; continue; } // 784427: jne 0x784464
        pc = 0x784429; continue;
      case 0x784429:
        R.eax = (R.m.u32(((R.esi + 0x5) | 0) >>> 0)) | 0; // 784429: mov eax, dword ptr [esi + 5]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 78442c: mov edx, dword ptr [0xae23b4]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 784432: add edx, eax
        R.push(0x1); // 784434: push 1
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 784436: lea ecx, [eax + eax*8]
        R.push((R.edi >>> 0)); // 784439: push edi
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 78443a: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 78443d: add ecx, eax
        R.eax = (R.m.u32(((R.edx + R.ecx * 4 + 0x57) | 0) >>> 0)) | 0; // 78443f: mov eax, dword ptr [edx + ecx*4 + 0x57]
        R.edx = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 784443: mov edx, dword ptr [0xadadfc]
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 784449: mov ecx, dword ptr [eax]
        R.eax = (R.m.u32(((R.edx + R.ecx * 4) | 0) >>> 0)) | 0; // 78444b: mov eax, dword ptr [edx + ecx*4]
        R.ecx = (R.m.u32(((0xdd7ef0) | 0) >>> 0)) | 0; // 78444e: mov ecx, dword ptr [0xdd7ef0]
        R.push((R.eax >>> 0)); // 784454: push eax
        R.call(0x859e20, { n: 3, thisEcx: true, calleeClean: true }); // 784455: call 0x859e20
        R.push((R.esi >>> 0)); // 78445a: push esi
        R.push(0x1); // 78445b: push 1
        R.push(0x1); // 78445d: push 1
        pc = 0x784a4b; continue; // 78445f: jmp 0x784a4b
      case 0x784464:
        R.sub((R.eax >>> 0), 0x19, 32); // 784464: cmp eax, 0x19
        if (!R.zf) { pc = 0x7844c9; continue; } // 784467: jne 0x7844c9
        pc = 0x784469; continue;
      case 0x784469:
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 784469: test edi, edi
        if (!R.zf) { pc = 0x7844c9; continue; } // 78446b: jne 0x7844c9
        pc = 0x78446d; continue;
      case 0x78446d:
        R.eax = (R.m.u32(((R.esi + 0x5) | 0) >>> 0)) | 0; // 78446d: mov eax, dword ptr [esi + 5]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0xd) | 0) >>> 0)) & 0xff) << 0)) | 0; // 784470: mov dl, byte ptr [esi + 0xd]
        R.push((R.edi >>> 0)); // 784473: push edi
        R.push((R.edx >>> 0)); // 784474: push edx
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 784475: mov edx, dword ptr [0xae23b4]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 78447b: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 78447e: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 784481: add ecx, eax
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 784483: add edx, eax
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 784485: lea eax, [edx + ecx*4]
        R.ecx = (R.m.u32(((0xdd7ef0) | 0) >>> 0)) | 0; // 784488: mov ecx, dword ptr [0xdd7ef0]
        R.push((R.eax >>> 0)); // 78448e: push eax
        R.call(0x85aae0, { n: 3, thisEcx: false, calleeClean: true }); // 78448f: call 0x85aae0
        R.ecx = (R.m.u32(((R.esi + 0xd6) | 0) >>> 0)) | 0; // 784494: mov ecx, dword ptr [esi + 0xd6]
        R.push((R.esi >>> 0)); // 78449a: push esi
        R.push(0x1); // 78449b: push 1
        R.push(0x3); // 78449d: push 3
        R.push((R.ecx >>> 0)); // 78449f: push ecx
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 7844a0: mov ecx, dword ptr [0xb7431c]
        R.push((R.ebx >>> 0)); // 7844a6: push ebx
        R.call(0x786d30, { n: 5, thisEcx: true, calleeClean: true }); // 7844a7: call 0x786d30
        R.edx = (R.m.u32(((R.esi + 0xd6) | 0) >>> 0)) | 0; // 7844ac: mov edx, dword ptr [esi + 0xd6]
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 7844b2: mov ecx, dword ptr [0xb7431c]
        R.push((R.esi >>> 0)); // 7844b8: push esi
        R.push(0xffffffff); // 7844b9: push -1
        R.push(0x6); // 7844bb: push 6
        R.push((R.edx >>> 0)); // 7844bd: push edx
        R.push((R.ebx >>> 0)); // 7844be: push ebx
        R.call(0x786d30, { n: 5, thisEcx: true, calleeClean: true }); // 7844bf: call 0x786d30
        pc = 0x784e92; continue; // 7844c4: jmp 0x784e92
      case 0x7844c9:
        R.sub((R.eax >>> 0), 0x1e, 32); // 7844c9: cmp eax, 0x1e
        if (!R.zf) { pc = 0x7846d0; continue; } // 7844cc: jne 0x7846d0
        pc = 0x7844d2; continue;
      case 0x7844d2:
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 7844d2: test edi, edi
        if (R.zf) { pc = 0x7846d0; continue; } // 7844d4: je 0x7846d0
        pc = 0x7844da; continue;
      case 0x7844da:
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 7844da: lea ecx, [esp + 0x28]
        R.call(0x68d020, { n: 0, thisEcx: true, calleeClean: false }); // 7844de: call 0x68d020
        R.eax = (R.m.u32(((R.esi + 0x5) | 0) >>> 0)) | 0; // 7844e3: mov eax, dword ptr [esi + 5]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 7844e6: mov edx, dword ptr [0xae23b4]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 7844ec: add edx, eax
        R.push(0x1); // 7844ee: push 1
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 7844f0: lea ecx, [eax + eax*8]
        R.push(0x1); // 7844f3: push 1
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 7844f5: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 7844f8: add ecx, eax
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x1d) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7844fa: mov ax, word ptr [esi + 0x1d]
        R.push(0xfffffffe); // 7844fe: push -2
        R.push(0x2); // 784500: push 2
        R.edi = (((R.edx + R.ecx * 4) | 0)) | 0; // 784502: lea edi, [edx + ecx*4]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi + 0x21) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 784505: mov cx, word ptr [esi + 0x21]
        R.edx = (((R.esp + 0x38) | 0)) | 0; // 784509: lea edx, [esp + 0x38]
        R.m.w32(((R.esp + 0x48) | 0) >>> 0, (R.eax >>> 0)); // 78450d: mov dword ptr [esp + 0x48], eax
        R.push((R.edx >>> 0)); // 784511: push edx
        R.push(0x1); // 784512: push 1
        R.push(0xffffffff); // 784514: push -1
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.ecx >>> 0)); // 784516: mov dword ptr [esp + 0x3c], ecx
        R.m.w8(((R.esp + 0x2f) | 0) >>> 0, 0x0); // 78451a: mov byte ptr [esp + 0x2f], 0
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 78451f: mov eax, dword ptr [edi]
        R.push(0xffffffff); // 784521: push -1
        R.push(0x0); // 784523: push 0
        R.push(0xffffffff); // 784525: push -1
        R.ebp = (R.m.u32(((R.esi + 0x9) | 0) >>> 0)) | 0; // 784527: mov ebp, dword ptr [esi + 9]
        R.push((R.eax >>> 0)); // 78452a: push eax
        R.push(0xffffffff); // 78452b: push -1
        R.push(0xffffffff); // 78452d: push -1
        R.push(0xffffffff); // 78452f: push -1
        R.ecx = (((R.esp + 0x4b) | 0)) | 0; // 784531: lea ecx, [esp + 0x4b]
        R.push(0x1); // 784535: push 1
        R.edx = (((R.esp + 0x74) | 0)) | 0; // 784537: lea edx, [esp + 0x74]
        R.push((R.ecx >>> 0)); // 78453b: push ecx
        R.ecx = (R.m.u32(((0xae2a58) | 0) >>> 0)) | 0; // 78453c: mov ecx, dword ptr [0xae2a58]
        R.eax = (((R.esp + 0x60) | 0)) | 0; // 784542: lea eax, [esp + 0x60]
        R.push((R.edx >>> 0)); // 784546: push edx
        R.push((R.eax >>> 0)); // 784547: push eax
        R.m.w32(((R.esp + 0x294) | 0) >>> 0, 0x2); // 784548: mov dword ptr [esp + 0x294], 2
        R.call(0x5acee0, { n: 18, thisEcx: true, calleeClean: true }); // 784553: call 0x5acee0
        R.sub(R.m.u16(((R.esp + 0x28) | 0) >>> 0), 0x0, 16); // 784558: cmp word ptr [esp + 0x28], 0
        if (!R.zf) { pc = 0x7845dc; continue; } // 78455e: jne 0x7845dc
        pc = 0x784560; continue;
      case 0x784560:
        R.ecx = (((R.esp + 0x144) | 0)) | 0; // 784560: lea ecx, [esp + 0x144]
        R.edx = (((R.esp + 0x44) | 0)) | 0; // 784567: lea edx, [esp + 0x44]
        R.push((R.ecx >>> 0)); // 78456b: push ecx
        R.push((R.edx >>> 0)); // 78456c: push edx
        R.push(0x0); // 78456d: push 0
        R.push(0x0); // 78456f: push 0
        R.push(0xa693ec); // 784571: push 0xa693ec
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 784576: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 78457b: add esp, 0x14
        R.eax = (((R.esp + 0x144) | 0)) | 0; // 78457e: lea eax, [esp + 0x144]
        R.ecx = (((R.esp + 0x44) | 0)) | 0; // 784585: lea ecx, [esp + 0x44]
        R.push(0x198b); // 784589: push 0x198b
        R.push((R.eax >>> 0)); // 78458e: push eax
        R.push((R.ecx >>> 0)); // 78458f: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 784590: call 0x90d130
        R.push((R.eax >>> 0)); // 784595: push eax
        R.push(0x9870e8); // 784596: push 0x9870e8
        R.push(0xae24d0); // 78459b: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 7845a0: call 0x944c9f
        R.push(0x0); // 7845a5: push 0
        R.push(0xae24d0); // 7845a7: push 0xae24d0
        R.push(0x9870e0); // 7845ac: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 7845b1: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 7845b6: add esp, 0x24
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 7845b9: lea ecx, [esp + 0x28]
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 7845bd: mov dword ptr [0xb67a34], 0
        R.m.w32(((R.esp + 0x24c) | 0) >>> 0, 0xffffffff); // 7845c7: mov dword ptr [esp + 0x24c], 0xffffffff
        R.call(0x68d040, { n: 0, thisEcx: true, calleeClean: false }); // 7845d2: call 0x68d040
        pc = 0x784e92; continue; // 7845d7: jmp 0x784e92
      case 0x7845dc:
        R.edx = (R.m.u32(((R.esp + 0x2a) | 0) >>> 0)) | 0; // 7845dc: mov edx, dword ptr [esp + 0x2a]
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 7845e0: lea ecx, [esp + 0x28]
        R.m.w32(((R.esp + 0x32) | 0) >>> 0, (R.edx >>> 0)); // 7845e4: mov dword ptr [esp + 0x32], edx
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 7845e8: call 0x68d1b0
        R.logic(R.m.u8(((R.eax + 0x4e) | 0) >>> 0) & 0x3, 8); // 7845ed: test byte ptr [eax + 0x4e], 3
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 7845f1: mov dword ptr [esp + 0x14], eax
        if (!R.zf) { pc = 0x784604; continue; } // 7845f5: jne 0x784604
        pc = 0x7845f7; continue;
      case 0x7845f7:
        R.push((R.edi >>> 0)); // 7845f7: push edi
        R.call(0x5409b0, { n: 1, thisEcx: false, calleeClean: false }); // 7845f8: call 0x5409b0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7845fd: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 784600: test eax, eax
        if (!R.zf) { pc = 0x784646; continue; } // 784602: jne 0x784646
        pc = 0x784604; continue;
      case 0x784604:
        R.eax = (R.m.u32(((R.edi + 0x53) | 0) >>> 0)) | 0; // 784604: mov eax, dword ptr [edi + 0x53]
        R.ecx = (R.m.u32(((0xb74318) | 0) >>> 0)) | 0; // 784607: mov ecx, dword ptr [0xb74318]
        R.push(0x0); // 78460d: push 0
        R.push((R.eax >>> 0)); // 78460f: push eax
        R.call(0x76e010, { n: 2, thisEcx: true, calleeClean: true }); // 784610: call 0x76e010
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 784615: test eax, eax
        if (!R.zf) { pc = 0x784646; continue; } // 784617: jne 0x784646
        pc = 0x784619; continue;
      case 0x784619:
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 784619: mov ecx, dword ptr [esp + 0x14]
        R.edx = (R.m.u32(((R.edi + 0x53) | 0) >>> 0)) | 0; // 78461d: mov edx, dword ptr [edi + 0x53]
        R.push(0x1); // 784620: push 1
        R.push((R.ecx >>> 0)); // 784622: push ecx
        R.ecx = (R.m.u32(((0xb74318) | 0) >>> 0)) | 0; // 784623: mov ecx, dword ptr [0xb74318]
        R.push(0xae2c90); // 784629: push 0xae2c90
        R.push((R.eax >>> 0)); // 78462e: push eax
        R.push((R.edx >>> 0)); // 78462f: push edx
        R.call(0x76c120, { n: 5, thisEcx: true, calleeClean: true }); // 784630: call 0x76c120
        R.eax = (R.m.u32(((R.edi + 0x53) | 0) >>> 0)) | 0; // 784635: mov eax, dword ptr [edi + 0x53]
        R.ecx = (R.m.u32(((0xb74318) | 0) >>> 0)) | 0; // 784638: mov ecx, dword ptr [0xb74318]
        R.push(0x0); // 78463e: push 0
        R.push((R.eax >>> 0)); // 784640: push eax
        R.call(0x76c0f0, { n: 2, thisEcx: true, calleeClean: true }); // 784641: call 0x76c0f0
        pc = 0x784646; continue;
      case 0x784646:
        R.ecx = (R.m.u32(((0xb74318) | 0) >>> 0)) | 0; // 784646: mov ecx, dword ptr [0xb74318]
        R.push((R.ebp >>> 0)); // 78464c: push ebp
        R.push((R.edi >>> 0)); // 78464d: push edi
        R.call(0x76d780, { n: 2, thisEcx: false, calleeClean: true }); // 78464e: call 0x76d780
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 784653: test al, al
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 784655: mov byte ptr [esp + 0x18], al
        if (R.zf) { pc = 0x78469f; continue; } // 784659: je 0x78469f
        pc = 0x78465b; continue;
      case 0x78465b:
        R.ebp = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 78465b: mov ebp, dword ptr [esp + 0x18]
        R.ecx = (R.m.u32(((R.edi + 0x53) | 0) >>> 0)) | 0; // 78465f: mov ecx, dword ptr [edi + 0x53]
        R.push((R.ebp >>> 0)); // 784662: push ebp
        R.push((R.ecx >>> 0)); // 784663: push ecx
        R.ecx = (R.m.u32(((0xb74318) | 0) >>> 0)) | 0; // 784664: mov ecx, dword ptr [0xb74318]
        R.call(0x76e010, { n: 2, thisEcx: true, calleeClean: true }); // 78466a: call 0x76e010
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 78466f: test eax, eax
        if (!R.zf) { pc = 0x78469f; continue; } // 784671: jne 0x78469f
        pc = 0x784673; continue;
      case 0x784673:
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 784673: mov edx, dword ptr [esp + 0x14]
        R.eax = (R.m.u32(((R.edi + 0x53) | 0) >>> 0)) | 0; // 784677: mov eax, dword ptr [edi + 0x53]
        R.ecx = (R.m.u32(((0xb74318) | 0) >>> 0)) | 0; // 78467a: mov ecx, dword ptr [0xb74318]
        R.push(0x1); // 784680: push 1
        R.push((R.edx >>> 0)); // 784682: push edx
        R.push(0xae2c90); // 784683: push 0xae2c90
        R.push((R.ebp >>> 0)); // 784688: push ebp
        R.push((R.eax >>> 0)); // 784689: push eax
        R.call(0x76c120, { n: 5, thisEcx: true, calleeClean: true }); // 78468a: call 0x76c120
        R.ecx = (R.m.u32(((R.edi + 0x53) | 0) >>> 0)) | 0; // 78468f: mov ecx, dword ptr [edi + 0x53]
        R.push((R.ebp >>> 0)); // 784692: push ebp
        R.push((R.ecx >>> 0)); // 784693: push ecx
        R.ecx = (R.m.u32(((0xb74318) | 0) >>> 0)) | 0; // 784694: mov ecx, dword ptr [0xb74318]
        R.call(0x76c0f0, { n: 2, thisEcx: true, calleeClean: true }); // 78469a: call 0x76c0f0
        pc = 0x78469f; continue;
      case 0x78469f:
        R.edx = (R.m.u32(((R.esi + 0xd6) | 0) >>> 0)) | 0; // 78469f: mov edx, dword ptr [esi + 0xd6]
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 7846a5: mov ecx, dword ptr [0xb7431c]
        R.push((R.esi >>> 0)); // 7846ab: push esi
        R.push(0x1); // 7846ac: push 1
        R.push(0x2); // 7846ae: push 2
        R.push((R.edx >>> 0)); // 7846b0: push edx
        R.push((R.ebx >>> 0)); // 7846b1: push ebx
        R.call(0x786d30, { n: 5, thisEcx: true, calleeClean: true }); // 7846b2: call 0x786d30
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 7846b7: lea ecx, [esp + 0x28]
        R.m.w32(((R.esp + 0x24c) | 0) >>> 0, 0xffffffff); // 7846bb: mov dword ptr [esp + 0x24c], 0xffffffff
        R.call(0x68d040, { n: 0, thisEcx: true, calleeClean: false }); // 7846c6: call 0x68d040
        pc = 0x784e92; continue; // 7846cb: jmp 0x784e92
      case 0x7846d0:
        R.sub((R.eax >>> 0), 0x22, 32); // 7846d0: cmp eax, 0x22
        if (!R.zf) { pc = 0x78472e; continue; } // 7846d3: jne 0x78472e
        pc = 0x7846d5; continue;
      case 0x7846d5:
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 7846d5: test edi, edi
        if (R.zf) { pc = 0x78472e; continue; } // 7846d7: je 0x78472e
        pc = 0x7846d9; continue;
      case 0x7846d9:
        R.eax = (R.m.u32(((R.esi + 0x5) | 0) >>> 0)) | 0; // 7846d9: mov eax, dword ptr [esi + 5]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 7846dc: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 7846df: lea eax, [eax + ecx*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 7846e2: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 7846e5: mov eax, dword ptr [0xae23bc]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 7846ea: lea ecx, [eax + edx*2]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x29) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7846ed: mov dl, byte ptr [esi + 0x29]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x2d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7846f0: mov al, byte ptr [esi + 0x2d]
        R.push((R.ecx >>> 0)); // 7846f3: push ecx
        R.push((R.edx >>> 0)); // 7846f4: push edx
        R.push((R.eax >>> 0)); // 7846f5: push eax
        R.eax = (R.m.u32(((R.esi + 0x31) | 0) >>> 0)) | 0; // 7846f6: mov eax, dword ptr [esi + 0x31]
        R.edx = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 7846f9: mov edx, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 7846ff: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 784702: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 784705: add ecx, eax
        R.eax = (((R.edx + R.ecx * 2) | 0)) | 0; // 784707: lea eax, [edx + ecx*2]
        R.ecx = (R.m.u32(((0xb74318) | 0) >>> 0)) | 0; // 78470a: mov ecx, dword ptr [0xb74318]
        R.push((R.eax >>> 0)); // 784710: push eax
        R.call(0x775f90, { n: 4, thisEcx: true, calleeClean: true }); // 784711: call 0x775f90
        R.ecx = (R.m.u32(((R.esi + 0xd6) | 0) >>> 0)) | 0; // 784716: mov ecx, dword ptr [esi + 0xd6]
        R.push((R.esi >>> 0)); // 78471c: push esi
        R.push(0x1); // 78471d: push 1
        R.push(0x7); // 78471f: push 7
        R.push((R.ecx >>> 0)); // 784721: push ecx
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 784722: mov ecx, dword ptr [0xb7431c]
        R.push((R.ebx >>> 0)); // 784728: push ebx
        R.call(0x786d30, { n: 5, thisEcx: true, calleeClean: true }); // 784729: call 0x786d30
        pc = 0x78472e; continue;
      case 0x78472e:
        R.sub(R.m.u32(((R.esi) | 0) >>> 0), 0x28, 32); // 78472e: cmp dword ptr [esi], 0x28
        if (!R.zf) { pc = 0x784e92; continue; } // 784731: jne 0x784e92
        pc = 0x784737; continue;
      case 0x784737:
        R.edx = (R.m.u32(((R.esi + 0xd6) | 0) >>> 0)) | 0; // 784737: mov edx, dword ptr [esi + 0xd6]
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 78473d: mov ecx, dword ptr [0xb7431c]
        R.push((R.esi >>> 0)); // 784743: push esi
        R.push(0x3); // 784744: push 3
        R.push(0x0); // 784746: push 0
        R.push((R.edx >>> 0)); // 784748: push edx
        R.push((R.ebx >>> 0)); // 784749: push ebx
        R.call(0x786d30, { n: 5, thisEcx: true, calleeClean: true }); // 78474a: call 0x786d30
        pc = 0x784e92; continue; // 78474f: jmp 0x784e92
      case 0x784754:
        R.ecx = ((R.esi >>> 0)) | 0; // 784754: mov ecx, esi
        R.call(0x785670, { n: 0, thisEcx: true, calleeClean: false }); // 784756: call 0x785670
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 78475b: cmp al, 4
        if (!R.zf) { pc = 0x784a9a; continue; } // 78475d: jne 0x784a9a
        pc = 0x784763; continue;
      case 0x784763:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 784763: mov eax, dword ptr [esi]
        R.sub((R.eax >>> 0), 0xbbf, 32); // 784765: cmp eax, 0xbbf
        if (!R.zf) { pc = 0x78492f; continue; } // 78476a: jne 0x78492f
        pc = 0x784770; continue;
      case 0x784770:
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 784770: test edi, edi
        if (!R.zf) { pc = 0x78492f; continue; } // 784772: jne 0x78492f
        pc = 0x784778; continue;
      case 0x784778:
        R.eax = (R.m.u32(((R.esi + 0xd) | 0) >>> 0)) | 0; // 784778: mov eax, dword ptr [esi + 0xd]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 78477b: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 78477e: lea eax, [eax + ecx*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 784781: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 784784: mov eax, dword ptr [0xae23bc]
        R.ebp = (((R.eax + R.edx * 2) | 0)) | 0; // 784789: lea ebp, [eax + edx*2]
        R.eax = (R.m.u32(((R.eax + R.edx * 2 + 0x61) | 0) >>> 0)) | 0; // 78478c: mov eax, dword ptr [eax + edx*2 + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 784790: test eax, eax
        if (R.zf) { pc = 0x78499b; continue; } // 784792: je 0x78499b
        pc = 0x784798; continue;
      case 0x784798:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 784798: mov ecx, dword ptr [0xae1050]
        R.push((R.ebp >>> 0)); // 78479e: push ebp
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 78479f: call 0x4cf5a0
        R.edi = ((R.eax >>> 0)) | 0; // 7847a4: mov edi, eax
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 7847a6: test edi, edi
        if (R.zf) { pc = 0x784929; continue; } // 7847a8: je 0x784929
        pc = 0x7847ae; continue;
      case 0x7847ae:
        R.eax = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 7847ae: mov eax, dword ptr [edi + 4]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 7847b1: mov edx, dword ptr [0xae23b4]
        R.push(0x1); // 7847b7: push 1
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 7847b9: add edx, eax
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 7847bb: lea ecx, [eax + eax*8]
        R.push(0x1); // 7847be: push 1
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 7847c0: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 7847c3: add ecx, eax
        R.push(0x0); // 7847c5: push 0
        R.push((R.ebp >>> 0)); // 7847c7: push ebp
        R.push(0x0); // 7847c8: push 0
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 7847ca: lea eax, [edx + ecx*4]
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 7847cd: mov ecx, dword ptr [0xae1050]
        R.push((R.eax >>> 0)); // 7847d3: push eax
        R.call(0x4d1600, { n: 6, thisEcx: true, calleeClean: true }); // 7847d4: call 0x4d1600
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 7847d9: mov edx, dword ptr [0xae23b4]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 7847df: mov dword ptr [esp + 0x18], eax
        R.eax = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 7847e3: mov eax, dword ptr [edi + 4]
        R.push(0x0); // 7847e6: push 0
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 7847e8: fild dword ptr [esp + 0x1c]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 7847ec: lea ecx, [eax + eax*8]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 7847ef: add edx, eax
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 7847f1: shl ecx, 4
        R.m.wf64(((R.esp + 0x24) | 0) >>> 0, R.st[0]); R.fpop(); // 7847f4: fstp qword ptr [esp + 0x24]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 7847f8: add ecx, eax
        R.push(0xffffffff); // 7847fa: push -1
        R.push(0x0); // 7847fc: push 0
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 7847fe: lea eax, [edx + ecx*4]
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 784801: mov ecx, dword ptr [0xae1050]
        R.push((R.eax >>> 0)); // 784807: push eax
        R.push((R.ebp >>> 0)); // 784808: push ebp
        R.call(0x4d0c60, { n: 5, thisEcx: false, calleeClean: true }); // 784809: call 0x4d0c60
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 78480e: mov dword ptr [esp + 0x18], eax
        R.push((R.esi >>> 0)); // 784812: push esi
        R.fpush(R.m.s32(((R.esp + 0x1c) | 0) >>> 0)); // 784813: fild dword ptr [esp + 0x1c]
        R.st[0] = R.st[0] * 1.5; // 784817: fmul qword ptr [0x968940]
        R.fcom(R.st[0], R.f64(((R.esp + 0x24) | 0))); R.fpop(); // 78481d: fcomp qword ptr [esp + 0x24]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 784821: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 784823: test ah, 0x41
        if (!R.zf) { pc = 0x7848a1; continue; } // 784826: jne 0x7848a1
        pc = 0x784828; continue;
      case 0x784828:
        R.ecx = (R.m.u32(((R.esi + 0xd6) | 0) >>> 0)) | 0; // 784828: mov ecx, dword ptr [esi + 0xd6]
        R.push(0x1); // 78482e: push 1
        R.push(0x8); // 784830: push 8
        R.push((R.ecx >>> 0)); // 784832: push ecx
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 784833: mov ecx, dword ptr [0xb7431c]
        R.push((R.ebx >>> 0)); // 784839: push ebx
        R.call(0x786d30, { n: 5, thisEcx: true, calleeClean: true }); // 78483a: call 0x786d30
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x4e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 78483f: mov al, byte ptr [edi + 0x4e]
        R.logic(((R.eax >>> 0) & 0xff) & 0x2, 8); // 784842: test al, 2
        if (R.zf) { pc = 0x78484b; continue; } // 784844: je 0x78484b
        pc = 0x784846; continue;
      case 0x784846:
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xfd, 8)) & 0xff) << 0)) | 0; // 784846: and al, 0xfd
        R.m.w8(((R.edi + 0x4e) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 784848: mov byte ptr [edi + 0x4e], al
        pc = 0x78484b; continue;
      case 0x78484b:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x4e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 78484b: mov dl, byte ptr [edi + 0x4e]
        R.push(0x0); // 78484e: push 0
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) | 0x8, 8)) & 0xff) << 0)) | 0; // 784850: or dl, 8
        R.push(0xc); // 784853: push 0xc
        R.push((R.ebp >>> 0)); // 784855: push ebp
        R.m.w8(((R.edi + 0x4e) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 784856: mov byte ptr [edi + 0x4e], dl
        R.call(0x544710, { n: 3, thisEcx: false, calleeClean: false }); // 784859: call 0x544710
        R.edx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 78485e: mov edx, dword ptr [0xde1f54]
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 784864: add esp, 0xc
        R.ecx = (R.m.u32(((R.edx + 0x856) | 0) >>> 0)) | 0; // 784867: mov ecx, dword ptr [edx + 0x856]
        R.push(0x1); // 78486d: push 1
        R.push((R.ebp >>> 0)); // 78486f: push ebp
        R.call(0x842c00, { n: 2, thisEcx: true, calleeClean: true }); // 784870: call 0x842c00
        R.edi = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 784875: mov edi, dword ptr [edi + 4]
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 784878: mov ecx, dword ptr [0xae23b4]
        R.ecx = (R.add((R.ecx >>> 0), (R.edi >>> 0), 32)) | 0; // 78487e: add ecx, edi
        R.eax = (((R.edi + R.edi * 8) | 0)) | 0; // 784880: lea eax, [edi + edi*8]
        R.eax = (R.shl((R.eax >>> 0), 0x4, 32)) | 0; // 784883: shl eax, 4
        R.eax = (R.add((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 784886: add eax, edi
        R.edx = (((R.ecx + R.eax * 4) | 0)) | 0; // 784888: lea edx, [ecx + eax*4]
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 78488b: mov ecx, dword ptr [0xae1050]
        R.push((R.edx >>> 0)); // 784891: push edx
        R.push((R.ebp >>> 0)); // 784892: push ebp
        R.call(0x4d71b0, { n: 2, thisEcx: true, calleeClean: true }); // 784893: call 0x4d71b0
        R.edi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 784898: mov edi, dword ptr [esp + 0x14]
        pc = 0x78499b; continue; // 78489c: jmp 0x78499b
      case 0x7848a1:
        R.eax = (R.m.u32(((R.esi + 0xd6) | 0) >>> 0)) | 0; // 7848a1: mov eax, dword ptr [esi + 0xd6]
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 7848a7: mov ecx, dword ptr [0xb7431c]
        R.push(0x0); // 7848ad: push 0
        R.push(0x8); // 7848af: push 8
        R.push((R.eax >>> 0)); // 7848b1: push eax
        R.push((R.ebx >>> 0)); // 7848b2: push ebx
        R.call(0x786d30, { n: 5, thisEcx: true, calleeClean: true }); // 7848b3: call 0x786d30
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x59) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7848b8: mov al, byte ptr [ebp + 0x59]
        R.ecx = ((R.ecx & 0xffffff00) | (((0x5) & 0xff) << 0)) | 0; // 7848bb: mov cl, 5
        { const p = ((R.eax << 24) >> 24) * ((((R.ecx >>> 0) & 0xff)) << 24 >> 24); R.eax = ((R.eax & 0xffff0000) | (p & 0xffff)) | 0; R.cf = R.of = ((p << 24) >> 24) !== p; } // 7848bd: imul cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7848bf: mov cl, byte ptr [edi + 0x44]
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0x38, 8)) & 0xff) << 0)) | 0; // 7848c2: add al, 0x38
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 7848c4: movsx edx, al
        R.ecx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 7848c7: movsx ecx, cl
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 7848ca: add ecx, edx
        R.sub((R.ecx >>> 0), 0x64, 32); // 7848cc: cmp ecx, 0x64
        if (R.cLE) { pc = 0x7848d7; continue; } // 7848cf: jle 0x7848d7
        pc = 0x7848d1; continue;
      case 0x7848d1:
        R.m.w8(((R.edi + 0x44) | 0) >>> 0, 0x64); // 7848d1: mov byte ptr [edi + 0x44], 0x64
        pc = 0x7848e8; continue; // 7848d5: jmp 0x7848e8
      case 0x7848d7:
        R.sub((R.ecx >>> 0), 0xffffff9c, 32); // 7848d7: cmp ecx, -0x64
        if (!R.cL) { pc = 0x7848e2; continue; } // 7848da: jge 0x7848e2
        pc = 0x7848dc; continue;
      case 0x7848dc:
        R.m.w8(((R.edi + 0x44) | 0) >>> 0, 0x9c); // 7848dc: mov byte ptr [edi + 0x44], 0x9c
        pc = 0x7848e8; continue; // 7848e0: jmp 0x7848e8
      case 0x7848e2:
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), R.m.u8(((R.edi + 0x44) | 0) >>> 0), 8)) & 0xff) << 0)) | 0; // 7848e2: add al, byte ptr [edi + 0x44]
        R.m.w8(((R.edi + 0x44) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 7848e5: mov byte ptr [edi + 0x44], al
        pc = 0x7848e8; continue;
      case 0x7848e8:
        R.push(0x0); // 7848e8: push 0
        R.push(0xfffffff4); // 7848ea: push -0xc
        R.push((R.ebp >>> 0)); // 7848ec: push ebp
        R.call(0x544710, { n: 0, thisEcx: false, calleeClean: false }); // 7848ed: call 0x544710
        R.eax = (((R.m.u8(((R.ebx + 0x59) | 0) >>> 0)) << 24 >> 24)) | 0; // 7848f2: movsx eax, byte ptr [ebx + 0x59]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7848f6: mov cl, byte ptr [edi + 0x44]
        R.eax = (R.add((R.eax >>> 0), 0xa, 32)) | 0; // 7848f9: add eax, 0xa
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 7848fc: lea edx, [eax + eax*4]
        R.eax = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 7848ff: movsx eax, cl
        R.ecx = (((R.eax + R.edx * 4) | 0)) | 0; // 784902: lea ecx, [eax + edx*4]
        R.push((R.ecx >>> 0)); // 784905: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 784906: call 0x90cfc0
        R.push(0x32); // 78490b: push 0x32
        R.ebp = ((R.eax >>> 0)) | 0; // 78490d: mov ebp, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 78490f: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 784914: add esp, 0x14
        R.sub((R.ebp >>> 0), (R.eax >>> 0), 32); // 784917: cmp ebp, eax
        if (!R.cL) { pc = 0x784929; continue; } // 784919: jge 0x784929
        pc = 0x78491b; continue;
      case 0x78491b:
        R.push(0x0); // 78491b: push 0
        R.push(0x10000); // 78491d: push 0x10000
        R.ecx = ((R.edi >>> 0)) | 0; // 784922: mov ecx, edi
        R.call(0x867700, { n: 2, thisEcx: true, calleeClean: true }); // 784924: call 0x867700
        pc = 0x784929; continue;
      case 0x784929:
        R.edi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 784929: mov edi, dword ptr [esp + 0x14]
        pc = 0x78499b; continue; // 78492d: jmp 0x78499b
      case 0x78492f:
        R.sub((R.eax >>> 0), 0xbc1, 32); // 78492f: cmp eax, 0xbc1
        if (!R.zf) { pc = 0x784990; continue; } // 784934: jne 0x784990
        pc = 0x784936; continue;
      case 0x784936:
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 784936: test edi, edi
        if (!R.zf) { pc = 0x784990; continue; } // 784938: jne 0x784990
        pc = 0x78493a; continue;
      case 0x78493a:
        R.eax = (R.m.u32(((R.esi + 0xd) | 0) >>> 0)) | 0; // 78493a: mov eax, dword ptr [esi + 0xd]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 78493d: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 784940: lea eax, [eax + ecx*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 784943: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 784946: mov eax, dword ptr [0xae23bc]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 78494b: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 78494e: push ecx
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 78494f: mov ecx, dword ptr [0xae1050]
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 784955: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 78495a: test eax, eax
        if (R.zf) { pc = 0x78496a; continue; } // 78495c: je 0x78496a
        pc = 0x78495e; continue;
      case 0x78495e:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x4f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 78495e: mov dl, byte ptr [eax + 0x4f]
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) & 0xf, 8)) & 0xff) << 0)) | 0; // 784961: and dl, 0xf
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) | 0x30, 8)) & 0xff) << 0)) | 0; // 784964: or dl, 0x30
        R.m.w8(((R.eax + 0x4f) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 784967: mov byte ptr [eax + 0x4f], dl
        pc = 0x78496a; continue;
      case 0x78496a:
        R.eax = (R.m.u32(((R.esi + 0xd6) | 0) >>> 0)) | 0; // 78496a: mov eax, dword ptr [esi + 0xd6]
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 784970: mov ecx, dword ptr [0xb7431c]
        R.push((R.esi >>> 0)); // 784976: push esi
        R.push(0x1); // 784977: push 1
        R.push(0x6); // 784979: push 6
        R.push((R.eax >>> 0)); // 78497b: push eax
        R.push((R.ebx >>> 0)); // 78497c: push ebx
        R.call(0x786d30, { n: 5, thisEcx: true, calleeClean: true }); // 78497d: call 0x786d30
        R.ecx = (R.m.u32(((R.esi + 0xd6) | 0) >>> 0)) | 0; // 784982: mov ecx, dword ptr [esi + 0xd6]
        R.push((R.esi >>> 0)); // 784988: push esi
        R.push(0xffffffff); // 784989: push -1
        R.push(0x9); // 78498b: push 9
        R.push((R.ecx >>> 0)); // 78498d: push ecx
        pc = 0x7849a7; continue; // 78498e: jmp 0x7849a7
      case 0x784990:
        R.sub((R.eax >>> 0), 0xbc2, 32); // 784990: cmp eax, 0xbc2
        if (!R.zf) { pc = 0x7849b3; continue; } // 784995: jne 0x7849b3
        pc = 0x784997; continue;
      case 0x784997:
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 784997: test edi, edi
        if (!R.zf) { pc = 0x7849b3; continue; } // 784999: jne 0x7849b3
        pc = 0x78499b; continue;
      case 0x78499b:
        R.edx = (R.m.u32(((R.esi + 0xd6) | 0) >>> 0)) | 0; // 78499b: mov edx, dword ptr [esi + 0xd6]
        R.push((R.esi >>> 0)); // 7849a1: push esi
        R.push(0x1); // 7849a2: push 1
        R.push(0x7); // 7849a4: push 7
        R.push((R.edx >>> 0)); // 7849a6: push edx
        pc = 0x7849a7; continue;
      case 0x7849a7:
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 7849a7: mov ecx, dword ptr [0xb7431c]
        R.push((R.ebx >>> 0)); // 7849ad: push ebx
        R.call(0x786d30, { n: 5, thisEcx: true, calleeClean: true }); // 7849ae: call 0x786d30
        pc = 0x7849b3; continue;
      case 0x7849b3:
        R.sub(R.m.u32(((R.esi) | 0) >>> 0), 0xbb8, 32); // 7849b3: cmp dword ptr [esi], 0xbb8
        if (!R.zf) { pc = 0x784e92; continue; } // 7849b9: jne 0x784e92
        pc = 0x7849bf; continue;
      case 0x7849bf:
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 7849bf: test edi, edi
        if (!R.zf) { pc = 0x784e92; continue; } // 7849c1: jne 0x784e92
        pc = 0x7849c7; continue;
      case 0x7849c7:
        R.eax = (R.m.u32(((R.esi + 0x25) | 0) >>> 0)) | 0; // 7849c7: mov eax, dword ptr [esi + 0x25]
        R.ebp = (R.m.u32(((R.esi + 0x5) | 0) >>> 0)) | 0; // 7849ca: mov ebp, dword ptr [esi + 5]
        R.edi = (R.m.u32(((R.esi + 0x15) | 0) >>> 0)) | 0; // 7849cd: mov edi, dword ptr [esi + 0x15]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7849d0: mov cl, byte ptr [esi + 0x2d]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 7849d3: cmp eax, -1
        if (R.zf) { pc = 0x784a20; continue; } // 7849d6: je 0x784a20
        pc = 0x7849d8; continue;
      case 0x7849d8:
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 7849d8: mov ecx, dword ptr [0xde1f54]
        R.push((R.eax >>> 0)); // 7849de: push eax
        R.call(0x8c61e0, { n: 1, thisEcx: true, calleeClean: true }); // 7849df: call 0x8c61e0
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 7849e4: mov eax, dword ptr [eax]
        R.edx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 7849e6: mov edx, dword ptr [0xae23bc]
        R.push((R.eax >>> 0)); // 7849ec: push eax
        R.eax = (((R.ebp + R.ebp * 4) | 0)) | 0; // 7849ed: lea eax, [ebp + ebp*4]
        R.eax = (((R.ebp + R.eax * 2) | 0)) | 0; // 7849f1: lea eax, [ebp + eax*2]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 7849f5: lea ecx, [eax + eax*4]
        R.eax = (((R.edx + R.ecx * 2) | 0)) | 0; // 7849f8: lea eax, [edx + ecx*2]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 7849fb: mov edx, dword ptr [0xae23b4]
        R.ecx = (((R.edi + R.edi * 8) | 0)) | 0; // 784a01: lea ecx, [edi + edi*8]
        R.edx = (R.add((R.edx >>> 0), (R.edi >>> 0), 32)) | 0; // 784a04: add edx, edi
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 784a06: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.edi >>> 0), 32)) | 0; // 784a09: add ecx, edi
        R.push((R.eax >>> 0)); // 784a0b: push eax
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 784a0c: lea eax, [edx + ecx*4]
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 784a0f: mov ecx, dword ptr [0xde1f54]
        R.push((R.eax >>> 0)); // 784a15: push eax
        R.call(0x8c1e40, { n: 3, thisEcx: true, calleeClean: true }); // 784a16: call 0x8c1e40
        pc = 0x784e92; continue; // 784a1b: jmp 0x784e92
      case 0x784a20:
        R.sub(((R.ecx >>> 0) & 0xff), 0x5, 8); // 784a20: cmp cl, 5
        if (!R.zf) { pc = 0x784a63; continue; } // 784a23: jne 0x784a63
        pc = 0x784a25; continue;
      case 0x784a25:
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 784a25: mov edx, dword ptr [0xae23b4]
        R.ecx = (((R.edi + R.edi * 8) | 0)) | 0; // 784a2b: lea ecx, [edi + edi*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 784a2e: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.edi >>> 0), 32)) | 0; // 784a31: add ecx, edi
        R.edx = (R.add((R.edx >>> 0), (R.edi >>> 0), 32)) | 0; // 784a33: add edx, edi
        R.push(0x0); // 784a35: push 0
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 784a37: lea eax, [edx + ecx*4]
        R.ecx = (R.m.u32(((0xdd7ef0) | 0) >>> 0)) | 0; // 784a3a: mov ecx, dword ptr [0xdd7ef0]
        R.push((R.eax >>> 0)); // 784a40: push eax
        R.call(0x85a470, { n: 2, thisEcx: true, calleeClean: true }); // 784a41: call 0x85a470
        R.push((R.esi >>> 0)); // 784a46: push esi
        R.push(0x1); // 784a47: push 1
        R.push(0xb); // 784a49: push 0xb
        pc = 0x784a4b; continue;
      case 0x784a4b:
        R.ecx = (R.m.u32(((R.esi + 0xd6) | 0) >>> 0)) | 0; // 784a4b: mov ecx, dword ptr [esi + 0xd6]
        R.push((R.ecx >>> 0)); // 784a51: push ecx
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 784a52: mov ecx, dword ptr [0xb7431c]
        R.push((R.ebx >>> 0)); // 784a58: push ebx
        R.call(0x786d30, { n: 5, thisEcx: true, calleeClean: true }); // 784a59: call 0x786d30
        pc = 0x784e92; continue; // 784a5e: jmp 0x784e92
      case 0x784a63:
        R.ecx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 784a63: mov ecx, dword ptr [0xae23bc]
        R.edx = (((R.ebp + R.ebp * 4) | 0)) | 0; // 784a69: lea edx, [ebp + ebp*4]
        R.push(0x2); // 784a6d: push 2
        R.push(0x3ff0cccc); // 784a6f: push 0x3ff0cccc
        R.eax = (((R.ebp + R.edx * 2) | 0)) | 0; // 784a74: lea eax, [ebp + edx*2]
        R.push(0xcccccccd); // 784a78: push 0xcccccccd
        R.push(0xffffffff); // 784a7d: push -1
        R.push(0x0); // 784a7f: push 0
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 784a81: lea eax, [eax + eax*4]
        R.push(0x0); // 784a84: push 0
        R.edx = (((R.ecx + R.eax * 2) | 0)) | 0; // 784a86: lea edx, [ecx + eax*2]
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 784a89: mov ecx, dword ptr [0xae1050]
        R.push((R.edx >>> 0)); // 784a8f: push edx
        R.call(0x4cda70, { n: 7, thisEcx: true, calleeClean: true }); // 784a90: call 0x4cda70
        pc = 0x784e92; continue; // 784a95: jmp 0x784e92
      case 0x784a9a:
        R.ecx = ((R.esi >>> 0)) | 0; // 784a9a: mov ecx, esi
        R.call(0x785670, { n: 0, thisEcx: true, calleeClean: false }); // 784a9c: call 0x785670
        R.sub(((R.eax >>> 0) & 0xff), 0x5, 8); // 784aa1: cmp al, 5
        if (!R.zf) { pc = 0x784e92; continue; } // 784aa3: jne 0x784e92
        pc = 0x784aa9; continue;
      case 0x784aa9:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 784aa9: mov eax, dword ptr [esi]
        R.sub((R.eax >>> 0), 0xfa0, 32); // 784aab: cmp eax, 0xfa0
        if (!R.zf) { pc = 0x784b8f; continue; } // 784ab0: jne 0x784b8f
        pc = 0x784ab6; continue;
      case 0x784ab6:
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 784ab6: test edi, edi
        if (!R.zf) { pc = 0x784b8f; continue; } // 784ab8: jne 0x784b8f
        pc = 0x784abe; continue;
      case 0x784abe:
        R.esi = (R.m.u32(((R.esi + 0x1d) | 0) >>> 0)) | 0; // 784abe: mov esi, dword ptr [esi + 0x1d]
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 784ac1: mov ecx, dword ptr [0xde1f54]
        R.push((R.esi >>> 0)); // 784ac7: push esi
        R.call(0x8c61e0, { n: 1, thisEcx: true, calleeClean: true }); // 784ac8: call 0x8c61e0
        R.ebx = ((R.eax >>> 0)) | 0; // 784acd: mov ebx, eax
        R.ecx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 784acf: mov ecx, dword ptr [ebx]
        R.sub(R.m.u8(((R.ecx + 0x1f) | 0) >>> 0), 0x1, 8); // 784ad1: cmp byte ptr [ecx + 0x1f], 1
        if (!R.zf) { pc = 0x784b7c; continue; } // 784ad5: jne 0x784b7c
        pc = 0x784adb; continue;
      case 0x784adb:
        R.eax = (R.m.u32(((R.ecx + 0x8) | 0) >>> 0)) | 0; // 784adb: mov eax, dword ptr [ecx + 8]
        R.esi = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 784ade: mov esi, dword ptr [0xae23b4]
        R.esi = (R.add((R.esi >>> 0), (R.eax >>> 0), 32)) | 0; // 784ae4: add esi, eax
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 784ae6: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 784ae9: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 784aec: add edx, eax
        R.eax = (R.m.u32(((R.ecx + 0xc) | 0) >>> 0)) | 0; // 784aee: mov eax, dword ptr [ecx + 0xc]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 784af1: lea ecx, [eax + eax*4]
        R.edi = (((R.esi + R.edx * 4) | 0)) | 0; // 784af4: lea edi, [esi + edx*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 784af7: lea eax, [eax + ecx*2]
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 784afa: mov ecx, dword ptr [0xae1050]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 784b00: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 784b03: mov eax, dword ptr [0xae23bc]
        R.esi = (((R.eax + R.edx * 2) | 0)) | 0; // 784b08: lea esi, [eax + edx*2]
        R.push((R.esi >>> 0)); // 784b0b: push esi
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 784b0c: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 784b11: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 784b13: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x784b32; continue; } // 784b18: je 0x784b32
        pc = 0x784b1a; continue;
      case 0x784b1a:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 784b1a: mov eax, dword ptr [eax + 4]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 784b1d: mov edx, dword ptr [0xae23b4]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 784b23: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 784b26: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 784b29: add ecx, eax
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 784b2b: add edx, eax
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 784b2d: lea eax, [edx + ecx*4]
        pc = 0x784b34; continue; // 784b30: jmp 0x784b34
      case 0x784b32:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 784b32: xor eax, eax
        pc = 0x784b34; continue;
      case 0x784b34:
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 784b34: mov ecx, dword ptr [0xde1f54]
        R.push(0x1); // 784b3a: push 1
        R.push(0xffffffff); // 784b3c: push -1
        R.push(0xffffffff); // 784b3e: push -1
        R.ecx = (R.m.u32(((R.ecx + 0x856) | 0) >>> 0)) | 0; // 784b40: mov ecx, dword ptr [ecx + 0x856]
        R.push((R.edi >>> 0)); // 784b46: push edi
        R.push(0x0); // 784b47: push 0
        R.push(0x0); // 784b49: push 0
        R.push((R.esi >>> 0)); // 784b4b: push esi
        R.push((R.eax >>> 0)); // 784b4c: push eax
        R.call(0x84af00, { n: 8, thisEcx: false, calleeClean: true }); // 784b4d: call 0x84af00
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 784b52: test al, al
        R.push(0x0); // 784b54: push 0
        if (!R.zf) { pc = 0x784b69; continue; } // 784b56: jne 0x784b69
        pc = 0x784b58; continue;
      case 0x784b58:
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 784b58: mov ecx, dword ptr [0xde1f54]
        R.push((R.ebx >>> 0)); // 784b5e: push ebx
        R.call(0x8c0660, { n: 2, thisEcx: true, calleeClean: true }); // 784b5f: call 0x8c0660
        pc = 0x784e92; continue; // 784b64: jmp 0x784e92
      case 0x784b69:
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 784b69: mov ecx, dword ptr [0xde1f54]
        R.push(0x0); // 784b6f: push 0
        R.push((R.ebx >>> 0)); // 784b71: push ebx
        R.call(0x8bfa30, { n: 3, thisEcx: true, calleeClean: true }); // 784b72: call 0x8bfa30
        pc = 0x784e92; continue; // 784b77: jmp 0x784e92
      case 0x784b7c:
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 784b7c: mov ecx, dword ptr [0xde1f54]
        R.push(0x0); // 784b82: push 0
        R.push((R.ebx >>> 0)); // 784b84: push ebx
        R.call(0x8c8090, { n: 2, thisEcx: true, calleeClean: true }); // 784b85: call 0x8c8090
        pc = 0x784e92; continue; // 784b8a: jmp 0x784e92
      case 0x784b8f:
        R.sub((R.eax >>> 0), 0xfa2, 32); // 784b8f: cmp eax, 0xfa2
        if (!R.zf) { pc = 0x784bbb; continue; } // 784b94: jne 0x784bbb
        pc = 0x784b96; continue;
      case 0x784b96:
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 784b96: test edi, edi
        if (!R.zf) { pc = 0x784bbb; continue; } // 784b98: jne 0x784bbb
        pc = 0x784b9a; continue;
      case 0x784b9a:
        R.esi = (R.m.u32(((R.esi + 0x1d) | 0) >>> 0)) | 0; // 784b9a: mov esi, dword ptr [esi + 0x1d]
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 784b9d: mov ecx, dword ptr [0xde1f54]
        R.push((R.esi >>> 0)); // 784ba3: push esi
        R.call(0x8c61e0, { n: 1, thisEcx: true, calleeClean: true }); // 784ba4: call 0x8c61e0
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 784ba9: mov ecx, dword ptr [0xde1f54]
        R.push((R.edi >>> 0)); // 784baf: push edi
        R.push((R.eax >>> 0)); // 784bb0: push eax
        R.call(0x8c0810, { n: 2, thisEcx: true, calleeClean: true }); // 784bb1: call 0x8c0810
        pc = 0x784e92; continue; // 784bb6: jmp 0x784e92
      case 0x784bbb:
        R.sub((R.eax >>> 0), 0xfac, 32); // 784bbb: cmp eax, 0xfac
        if (!R.zf) { pc = 0x784c15; continue; } // 784bc0: jne 0x784c15
        pc = 0x784bc2; continue;
      case 0x784bc2:
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 784bc2: test edi, edi
        if (!R.zf) { pc = 0x784c15; continue; } // 784bc4: jne 0x784c15
        pc = 0x784bc6; continue;
      case 0x784bc6:
        R.ebx = (R.m.u32(((R.esi + 0x5) | 0) >>> 0)) | 0; // 784bc6: mov ebx, dword ptr [esi + 5]
        R.edi = (R.m.u32(((R.esi + 0x19) | 0) >>> 0)) | 0; // 784bc9: mov edi, dword ptr [esi + 0x19]
        R.esi = (R.m.u32(((R.esi + 0x21) | 0) >>> 0)) | 0; // 784bcc: mov esi, dword ptr [esi + 0x21]
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 784bcf: mov ecx, dword ptr [0xde1f54]
        R.push((R.esi >>> 0)); // 784bd5: push esi
        R.call(0x8c61e0, { n: 1, thisEcx: true, calleeClean: true }); // 784bd6: call 0x8c61e0
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 784bdb: mov eax, dword ptr [eax]
        R.ecx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 784bdd: mov ecx, dword ptr [0xae23bc]
        R.edx = (((R.ebx + R.ebx * 4) | 0)) | 0; // 784be3: lea edx, [ebx + ebx*4]
        R.push((R.eax >>> 0)); // 784be6: push eax
        R.eax = (((R.ebx + R.edx * 2) | 0)) | 0; // 784be7: lea eax, [ebx + edx*2]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 784bea: lea eax, [eax + eax*4]
        R.edx = (((R.ecx + R.eax * 2) | 0)) | 0; // 784bed: lea edx, [ecx + eax*2]
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 784bf0: mov ecx, dword ptr [0xae23b4]
        R.eax = (((R.edi + R.edi * 8) | 0)) | 0; // 784bf6: lea eax, [edi + edi*8]
        R.ecx = (R.add((R.ecx >>> 0), (R.edi >>> 0), 32)) | 0; // 784bf9: add ecx, edi
        R.eax = (R.shl((R.eax >>> 0), 0x4, 32)) | 0; // 784bfb: shl eax, 4
        R.eax = (R.add((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 784bfe: add eax, edi
        R.push((R.edx >>> 0)); // 784c00: push edx
        R.edx = (((R.ecx + R.eax * 4) | 0)) | 0; // 784c01: lea edx, [ecx + eax*4]
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 784c04: mov ecx, dword ptr [0xde1f54]
        R.push((R.edx >>> 0)); // 784c0a: push edx
        R.call(0x8c1e40, { n: 3, thisEcx: true, calleeClean: true }); // 784c0b: call 0x8c1e40
        pc = 0x784e92; continue; // 784c10: jmp 0x784e92
      case 0x784c15:
        R.sub((R.eax >>> 0), 0xfa4, 32); // 784c15: cmp eax, 0xfa4
        if (!R.zf) { pc = 0x784c3a; continue; } // 784c1a: jne 0x784c3a
        pc = 0x784c1c; continue;
      case 0x784c1c:
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 784c1c: test edi, edi
        if (!R.zf) { pc = 0x784c3a; continue; } // 784c1e: jne 0x784c3a
        pc = 0x784c20; continue;
      case 0x784c20:
        R.esi = (R.m.u32(((R.esi + 0x21) | 0) >>> 0)) | 0; // 784c20: mov esi, dword ptr [esi + 0x21]
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 784c23: mov ecx, dword ptr [0xde1f54]
        R.push((R.esi >>> 0)); // 784c29: push esi
        R.call(0x8c61e0, { n: 1, thisEcx: true, calleeClean: true }); // 784c2a: call 0x8c61e0
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 784c2f: mov eax, dword ptr [eax]
        R.m.w8(((R.eax + 0x2e) | 0) >>> 0, 0x3); // 784c31: mov byte ptr [eax + 0x2e], 3
        pc = 0x784e92; continue; // 784c35: jmp 0x784e92
      case 0x784c3a:
        R.sub((R.eax >>> 0), 0xfa5, 32); // 784c3a: cmp eax, 0xfa5
        if (!R.zf) { pc = 0x784cc6; continue; } // 784c3f: jne 0x784cc6
        pc = 0x784c45; continue;
      case 0x784c45:
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 784c45: test edi, edi
        if (!R.zf) { pc = 0x784cc6; continue; } // 784c47: jne 0x784cc6
        pc = 0x784c49; continue;
      case 0x784c49:
        R.edi = (R.m.u32(((R.esi + 0x45) | 0) >>> 0)) | 0; // 784c49: mov edi, dword ptr [esi + 0x45]
        R.esi = (R.m.u32(((R.esi + 0x1d) | 0) >>> 0)) | 0; // 784c4c: mov esi, dword ptr [esi + 0x1d]
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 784c4f: mov ecx, dword ptr [0xde1f54]
        R.push((R.esi >>> 0)); // 784c55: push esi
        R.call(0x8c61e0, { n: 1, thisEcx: true, calleeClean: true }); // 784c56: call 0x8c61e0
        R.ecx = (((R.edi + R.edi * 8) | 0)) | 0; // 784c5b: lea ecx, [edi + edi*8]
        R.esi = ((R.eax >>> 0)) | 0; // 784c5e: mov esi, eax
        R.eax = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 784c60: mov eax, dword ptr [0xae23b4]
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 784c65: lea edx, [esp + 0x14]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 784c69: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.edi >>> 0), 32)) | 0; // 784c6c: add ecx, edi
        R.push(0x1); // 784c6e: push 1
        R.push((R.edx >>> 0)); // 784c70: push edx
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 784c71: mov edx, dword ptr [esi]
        R.edi = (((R.edi + R.ecx * 4) | 0)) | 0; // 784c73: lea edi, [edi + ecx*4]
        R.ecx = (((R.edi + R.eax) | 0)) | 0; // 784c76: lea ecx, [edi + eax]
        R.push((R.ecx >>> 0)); // 784c79: push ecx
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 784c7a: mov ecx, dword ptr [0xde1f54]
        R.push((R.edx >>> 0)); // 784c80: push edx
        R.call(0x8cfc90, { n: 4, thisEcx: true, calleeClean: true }); // 784c81: call 0x8cfc90
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 784c86: cmp al, 1
        if (!R.zf) { pc = 0x784cab; continue; } // 784c88: jne 0x784cab
        pc = 0x784c8a; continue;
      case 0x784c8a:
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 784c8a: mov ecx, dword ptr [0xae23b4]
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 784c90: mov eax, dword ptr [esp + 0x14]
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 784c94: mov edx, dword ptr [esi]
        R.edi = (R.add((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 784c96: add edi, ecx
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 784c98: mov ecx, dword ptr [0xde1f54]
        R.push((R.eax >>> 0)); // 784c9e: push eax
        R.push((R.edi >>> 0)); // 784c9f: push edi
        R.push((R.edx >>> 0)); // 784ca0: push edx
        R.call(0x8c36b0, { n: 3, thisEcx: true, calleeClean: true }); // 784ca1: call 0x8c36b0
        pc = 0x784e92; continue; // 784ca6: jmp 0x784e92
      case 0x784cab:
        R.eax = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 784cab: mov eax, dword ptr [0xae23b4]
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 784cb0: mov ecx, dword ptr [esi]
        R.edi = (R.add((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 784cb2: add edi, eax
        R.push((R.edi >>> 0)); // 784cb4: push edi
        R.push((R.ecx >>> 0)); // 784cb5: push ecx
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 784cb6: mov ecx, dword ptr [0xde1f54]
        R.call(0x8c3310, { n: 2, thisEcx: true, calleeClean: true }); // 784cbc: call 0x8c3310
        pc = 0x784e92; continue; // 784cc1: jmp 0x784e92
      case 0x784cc6:
        R.sub((R.eax >>> 0), 0xfa8, 32); // 784cc6: cmp eax, 0xfa8
        if (!R.zf) { pc = 0x784cf6; continue; } // 784ccb: jne 0x784cf6
        pc = 0x784ccd; continue;
      case 0x784ccd:
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 784ccd: test edi, edi
        if (!R.zf) { pc = 0x784cf6; continue; } // 784ccf: jne 0x784cf6
        pc = 0x784cd1; continue;
      case 0x784cd1:
        R.ecx = (R.m.u32(((0xdd7ef0) | 0) >>> 0)) | 0; // 784cd1: mov ecx, dword ptr [0xdd7ef0]
        R.push((R.edi >>> 0)); // 784cd7: push edi
        R.push((R.ebp >>> 0)); // 784cd8: push ebp
        R.call(0x85a470, { n: 2, thisEcx: true, calleeClean: true }); // 784cd9: call 0x85a470
        R.edx = (R.m.u32(((R.esi + 0xd6) | 0) >>> 0)) | 0; // 784cde: mov edx, dword ptr [esi + 0xd6]
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 784ce4: mov ecx, dword ptr [0xb7431c]
        R.push((R.esi >>> 0)); // 784cea: push esi
        R.push(0x1); // 784ceb: push 1
        R.push(0x7); // 784ced: push 7
        R.push((R.edx >>> 0)); // 784cef: push edx
        R.push((R.ebx >>> 0)); // 784cf0: push ebx
        R.call(0x786d30, { n: 5, thisEcx: true, calleeClean: true }); // 784cf1: call 0x786d30
        pc = 0x784cf6; continue;
      case 0x784cf6:
        R.sub(R.m.u32(((R.esi) | 0) >>> 0), 0xfab, 32); // 784cf6: cmp dword ptr [esi], 0xfab
        if (!R.zf) { pc = 0x784d62; continue; } // 784cfc: jne 0x784d62
        pc = 0x784cfe; continue;
      case 0x784cfe:
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 784cfe: test edi, edi
        if (!R.zf) { pc = 0x784d62; continue; } // 784d00: jne 0x784d62
        pc = 0x784d02; continue;
      case 0x784d02:
        R.eax = (R.m.u32(((R.esi + 0x29) | 0) >>> 0)) | 0; // 784d02: mov eax, dword ptr [esi + 0x29]
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 784d05: mov ecx, dword ptr [0xde1f54]
        R.push((R.eax >>> 0)); // 784d0b: push eax
        R.call(0x8c61e0, { n: 1, thisEcx: true, calleeClean: true }); // 784d0c: call 0x8c61e0
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 784d11: mov ecx, dword ptr [0xb7431c]
        R.ebp = ((R.eax >>> 0)) | 0; // 784d17: mov ebp, eax
        R.eax = (R.m.u32(((R.esi + 0xd6) | 0) >>> 0)) | 0; // 784d19: mov eax, dword ptr [esi + 0xd6]
        R.push((R.edi >>> 0)); // 784d1f: push edi
        R.push(0x1); // 784d20: push 1
        R.push(0x7); // 784d22: push 7
        R.push((R.eax >>> 0)); // 784d24: push eax
        R.push((R.ebx >>> 0)); // 784d25: push ebx
        R.call(0x786d30, { n: 5, thisEcx: true, calleeClean: true }); // 784d26: call 0x786d30
        R.ecx = (R.m.u32(((R.esi + 0xd6) | 0) >>> 0)) | 0; // 784d2b: mov ecx, dword ptr [esi + 0xd6]
        R.push((R.edi >>> 0)); // 784d31: push edi
        R.push((R.edi >>> 0)); // 784d32: push edi
        R.push(0x8); // 784d33: push 8
        R.push((R.ecx >>> 0)); // 784d35: push ecx
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 784d36: mov ecx, dword ptr [0xb7431c]
        R.push((R.ebx >>> 0)); // 784d3c: push ebx
        R.call(0x786d30, { n: 5, thisEcx: true, calleeClean: true }); // 784d3d: call 0x786d30
        R.edx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 784d42: mov edx, dword ptr [ebp]
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 784d45: mov ecx, dword ptr [0xde1f54]
        R.push(0x6); // 784d4b: push 6
        R.push((R.edi >>> 0)); // 784d4d: push edi
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edx + 0x2c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 784d4e: mov al, byte ptr [edx + 0x2c]
        R.push((R.ebp >>> 0)); // 784d51: push ebp
        R.sub(((R.eax >>> 0) & 0xff), 0x11, 8); // 784d52: cmp al, 0x11
        if (!R.zf) { pc = 0x784d5d; continue; } // 784d54: jne 0x784d5d
        pc = 0x784d56; continue;
      case 0x784d56:
        R.call(0x8bfcb0, { n: 3, thisEcx: true, calleeClean: true }); // 784d56: call 0x8bfcb0
        pc = 0x784d62; continue; // 784d5b: jmp 0x784d62
      case 0x784d5d:
        R.call(0x8bf680, { n: 3, thisEcx: true, calleeClean: true }); // 784d5d: call 0x8bf680
        pc = 0x784d62; continue;
      case 0x784d62:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 784d62: mov eax, dword ptr [esi]
        R.sub((R.eax >>> 0), 0xfb4, 32); // 784d64: cmp eax, 0xfb4
        if (!R.zf) { pc = 0x784d91; continue; } // 784d69: jne 0x784d91
        pc = 0x784d6b; continue;
      case 0x784d6b:
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 784d6b: test edi, edi
        if (!R.zf) { pc = 0x784d91; continue; } // 784d6d: jne 0x784d91
        pc = 0x784d6f; continue;
      case 0x784d6f:
        R.esi = (R.m.u32(((R.esi + 0x31) | 0) >>> 0)) | 0; // 784d6f: mov esi, dword ptr [esi + 0x31]
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 784d72: mov ecx, dword ptr [0xde1f54]
        R.push((R.esi >>> 0)); // 784d78: push esi
        R.call(0x8c61e0, { n: 1, thisEcx: true, calleeClean: true }); // 784d79: call 0x8c61e0
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 784d7e: mov ecx, dword ptr [0xde1f54]
        R.push((R.edi >>> 0)); // 784d84: push edi
        R.push((R.edi >>> 0)); // 784d85: push edi
        R.push((R.eax >>> 0)); // 784d86: push eax
        R.call(0x8bfcb0, { n: 3, thisEcx: true, calleeClean: true }); // 784d87: call 0x8bfcb0
        pc = 0x784e92; continue; // 784d8c: jmp 0x784e92
      case 0x784d91:
        R.sub((R.eax >>> 0), 0xfb5, 32); // 784d91: cmp eax, 0xfb5
        if (!R.zf) { pc = 0x784e34; continue; } // 784d96: jne 0x784e34
        pc = 0x784d9c; continue;
      case 0x784d9c:
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 784d9c: test edi, edi
        if (!R.zf) { pc = 0x784e34; continue; } // 784d9e: jne 0x784e34
        pc = 0x784da4; continue;
      case 0x784da4:
        R.edi = (R.m.u32(((R.esi + 0x19) | 0) >>> 0)) | 0; // 784da4: mov edi, dword ptr [esi + 0x19]
        R.esi = (R.m.u32(((R.esi + 0x1d) | 0) >>> 0)) | 0; // 784da7: mov esi, dword ptr [esi + 0x1d]
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 784daa: mov ecx, dword ptr [0xde1f54]
        R.push((R.esi >>> 0)); // 784db0: push esi
        R.call(0x8c61e0, { n: 1, thisEcx: true, calleeClean: true }); // 784db1: call 0x8c61e0
        R.esi = ((R.eax >>> 0)) | 0; // 784db6: mov esi, eax
        R.ebx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 784db8: mov ebx, dword ptr [0xae23b4]
        R.push(0x1); // 784dbe: push 1
        R.push(0xffffffff); // 784dc0: push -1
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 784dc2: mov ecx, dword ptr [esi]
        R.push(0xffffffff); // 784dc4: push -1
        R.eax = (R.m.u32(((R.ecx + 0xc) | 0) >>> 0)) | 0; // 784dc6: mov eax, dword ptr [ecx + 0xc]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 784dc9: lea edx, [eax + eax*4]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 784dcc: lea eax, [eax + edx*2]
        R.edx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 784dcf: mov edx, dword ptr [0xae23bc]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 784dd5: lea eax, [eax + eax*4]
        R.edx = (((R.edx + R.eax * 2) | 0)) | 0; // 784dd8: lea edx, [edx + eax*2]
        R.eax = (R.m.u32(((R.ecx + 0x8) | 0) >>> 0)) | 0; // 784ddb: mov eax, dword ptr [ecx + 8]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 784dde: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 784de1: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 784de4: add ecx, eax
        R.eax = (R.add((R.eax >>> 0), (R.ebx >>> 0), 32)) | 0; // 784de6: add eax, ebx
        R.ebx = (R.add((R.ebx >>> 0), (R.edi >>> 0), 32)) | 0; // 784de8: add ebx, edi
        R.eax = (((R.eax + R.ecx * 4) | 0)) | 0; // 784dea: lea eax, [eax + ecx*4]
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 784ded: mov ecx, dword ptr [0xde1f54]
        R.push((R.eax >>> 0)); // 784df3: push eax
        R.push(0x0); // 784df4: push 0
        R.push(0x0); // 784df6: push 0
        R.push((R.edx >>> 0)); // 784df8: push edx
        R.edx = (((R.edi + R.edi * 8) | 0)) | 0; // 784df9: lea edx, [edi + edi*8]
        R.ecx = (R.m.u32(((R.ecx + 0x856) | 0) >>> 0)) | 0; // 784dfc: mov ecx, dword ptr [ecx + 0x856]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 784e02: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.edi >>> 0), 32)) | 0; // 784e05: add edx, edi
        R.eax = (((R.ebx + R.edx * 4) | 0)) | 0; // 784e07: lea eax, [ebx + edx*4]
        R.push((R.eax >>> 0)); // 784e0a: push eax
        R.call(0x84af00, { n: 8, thisEcx: false, calleeClean: true }); // 784e0b: call 0x84af00
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 784e10: test al, al
        R.push(0x0); // 784e12: push 0
        if (!R.zf) { pc = 0x784e24; continue; } // 784e14: jne 0x784e24
        pc = 0x784e16; continue;
      case 0x784e16:
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 784e16: mov ecx, dword ptr [0xde1f54]
        R.push((R.esi >>> 0)); // 784e1c: push esi
        R.call(0x8c0660, { n: 2, thisEcx: true, calleeClean: true }); // 784e1d: call 0x8c0660
        pc = 0x784e92; continue; // 784e22: jmp 0x784e92
      case 0x784e24:
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 784e24: mov ecx, dword ptr [0xde1f54]
        R.push(0x0); // 784e2a: push 0
        R.push((R.esi >>> 0)); // 784e2c: push esi
        R.call(0x8bfa30, { n: 3, thisEcx: true, calleeClean: true }); // 784e2d: call 0x8bfa30
        pc = 0x784e92; continue; // 784e32: jmp 0x784e92
      case 0x784e34:
        R.sub((R.eax >>> 0), 0xfb6, 32); // 784e34: cmp eax, 0xfb6
        if (!R.zf) { pc = 0x784e6c; continue; } // 784e39: jne 0x784e6c
        pc = 0x784e3b; continue;
      case 0x784e3b:
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 784e3b: test edi, edi
        if (!R.zf) { pc = 0x784e6c; continue; } // 784e3d: jne 0x784e6c
        pc = 0x784e3f; continue;
      case 0x784e3f:
        R.eax = (R.m.u32(((R.esi + 0x15) | 0) >>> 0)) | 0; // 784e3f: mov eax, dword ptr [esi + 0x15]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 784e42: mov edx, dword ptr [0xae23b4]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 784e48: add edx, eax
        R.push((R.edi >>> 0)); // 784e4a: push edi
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 784e4b: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 784e4e: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 784e51: add ecx, eax
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 784e53: lea eax, [edx + ecx*4]
        R.ecx = (R.m.u32(((0xdd7ef0) | 0) >>> 0)) | 0; // 784e56: mov ecx, dword ptr [0xdd7ef0]
        R.push((R.eax >>> 0)); // 784e5c: push eax
        R.call(0x85a470, { n: 2, thisEcx: true, calleeClean: true }); // 784e5d: call 0x85a470
        R.push((R.esi >>> 0)); // 784e62: push esi
        R.push(0x1); // 784e63: push 1
        R.push(0x7); // 784e65: push 7
        pc = 0x784a4b; continue; // 784e67: jmp 0x784a4b
      case 0x784e6c:
        R.sub((R.eax >>> 0), 0xfc0, 32); // 784e6c: cmp eax, 0xfc0
        if (!R.zf) { pc = 0x784e92; continue; } // 784e71: jne 0x784e92
        pc = 0x784e73; continue;
      case 0x784e73:
        R.esi = (R.m.u32(((R.esi + 0x1d) | 0) >>> 0)) | 0; // 784e73: mov esi, dword ptr [esi + 0x1d]
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 784e76: mov ecx, dword ptr [0xde1f54]
        R.push((R.esi >>> 0)); // 784e7c: push esi
        R.call(0x8c61e0, { n: 1, thisEcx: true, calleeClean: true }); // 784e7d: call 0x8c61e0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 784e82: test eax, eax
        if (R.zf) { pc = 0x784e92; continue; } // 784e84: je 0x784e92
        pc = 0x784e86; continue;
      case 0x784e86:
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 784e86: mov ecx, dword ptr [0xde1f54]
        R.push((R.eax >>> 0)); // 784e8c: push eax
        R.call(0x8c0f40, { n: 1, thisEcx: true, calleeClean: true }); // 784e8d: call 0x8c0f40
        pc = 0x784e92; continue;
      case 0x784e92:
        R.ecx = (R.m.u32(((R.esp + 0x244) | 0) >>> 0)) | 0; // 784e92: mov ecx, dword ptr [esp + 0x244]
        R.edi = (R.pop()) | 0; // 784e99: pop edi
        R.esi = (R.pop()) | 0; // 784e9a: pop esi
        R.ebp = (R.pop()) | 0; // 784e9b: pop ebp
        R.ebx = (R.pop()) | 0; // 784e9c: pop ebx
        /* fs */ // 784e9d: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x240, 32)) | 0; // 784ea4: add esp, 0x240
        return R.ret(2); // 784eaa: ret 8
      default: throw new Error(`f_784100: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
