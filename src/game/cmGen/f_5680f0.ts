// 0x5680f0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 90bde0=2, 90c120=1, 945a60=2, 9532a6=1t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5680f0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5680f0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x5680f0:
        R.esp = (R.sub((R.esp >>> 0), 0x104, 32)) | 0; // 5680f0: sub esp, 0x104
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 5680f6: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5680f9: xor eax, eax
        R.push((R.ebx >>> 0)); // 5680fb: push ebx
        R.ebx = (R.m.u32(((R.esp + 0x10c) | 0) >>> 0)) | 0; // 5680fc: mov ebx, dword ptr [esp + 0x10c]
        R.push((R.esi >>> 0)); // 568103: push esi
        R.push((R.edi >>> 0)); // 568104: push edi
        R.edi = ((R.ebx >>> 0)) | 0; // 568105: mov edi, ebx
        R.str('repne scasb'); // 568107: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 568109: not ecx
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 56810b: dec ecx
        if (R.zf) { pc = 0x568278; continue; } // 56810c: je 0x568278
        pc = 0x568112; continue;
      case 0x568112:
        R.push((R.ebx >>> 0)); // 568112: push ebx
        R.call(0x90c120, { n: 1, thisEcx: false, calleeClean: false }); // 568113: call 0x90c120
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 568118: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 56811b: test eax, eax
        if (!R.zf) { pc = 0x568278; continue; } // 56811d: jne 0x568278
        pc = 0x568123; continue;
      case 0x568123:
        R.push((R.ebx >>> 0)); // 568123: push ebx
        R.call(0x9532a6, { n: 1, thisEcx: true, calleeClean: false }); // 568124: call 0x9532a6
        R.eax = (R.m.u32(((R.esp + 0x11c) | 0) >>> 0)) | 0; // 568129: mov eax, dword ptr [esp + 0x11c]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 568130: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 568133: test eax, eax
        if (R.zf) { pc = 0x56819d; continue; } // 568135: je 0x56819d
        pc = 0x568137; continue;
      case 0x568137:
        R.push(0x9c3840); // 568137: push 0x9c3840
        R.push((R.ebx >>> 0)); // 56813c: push ebx
        R.call(0x945a60, { n: 2, thisEcx: false, calleeClean: false }); // 56813d: call 0x945a60
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 568142: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 568145: test eax, eax
        if (R.zf) { pc = 0x5681f8; continue; } // 568147: je 0x5681f8
        pc = 0x56814d; continue;
      case 0x56814d:
        R.esi = (((R.eax + 0x8) | 0)) | 0; // 56814d: lea esi, [eax + 8]
        R.push(0x9c3840); // 568150: push 0x9c3840
        R.push((R.esi >>> 0)); // 568155: push esi
        R.call(0x945a60, { n: 2, thisEcx: false, calleeClean: false }); // 568156: call 0x945a60
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 56815b: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 56815e: test eax, eax
        if (!R.zf) { pc = 0x56814d; continue; } // 568160: jne 0x56814d
        pc = 0x568162; continue;
      case 0x568162:
        R.sub((R.esi >>> 0), (R.ebx >>> 0), 32); // 568162: cmp esi, ebx
        if (R.zf) { pc = 0x5681f8; continue; } // 568164: je 0x5681f8
        pc = 0x56816a; continue;
      case 0x56816a:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x1) | 0) >>> 0)) & 0xff) << 0)) | 0; // 56816a: mov al, byte ptr [esi + 1]
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 56816d: inc esi
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 56816e: inc esi
        R.m.w8(((R.esp + 0xc) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 56816f: mov byte ptr [esp + 0xc], al
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 568173: test al, al
        R.ecx = (((R.esp + 0xd) | 0)) | 0; // 568175: lea ecx, [esp + 0xd]
        if (R.zf) { pc = 0x56818e; continue; } // 568179: je 0x56818e
        pc = 0x56817b; continue;
      case 0x56817b:
        R.edx = ((R.edx & 0xffffff00) | (((0x5c) & 0xff) << 0)) | 0; // 56817b: mov dl, 0x5c
        pc = 0x56817d; continue;
      case 0x56817d:
        R.sub(((R.eax >>> 0) & 0xff), 0x3a, 8); // 56817d: cmp al, 0x3a
        if (!R.zf) { pc = 0x568184; continue; } // 56817f: jne 0x568184
        pc = 0x568181; continue;
      case 0x568181:
        R.m.w8(((R.ecx + -0x1) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 568181: mov byte ptr [ecx - 1], dl
        pc = 0x568184; continue;
      case 0x568184:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 568184: mov al, byte ptr [esi]
        R.m.w8(((R.ecx) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 568186: mov byte ptr [ecx], al
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 568188: inc ecx
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 568189: inc esi
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 56818a: test al, al
        if (!R.zf) { pc = 0x56817d; continue; } // 56818c: jne 0x56817d
        pc = 0x56818e; continue;
      case 0x56818e:
        R.eax = (((R.esp + 0xc) | 0)) | 0; // 56818e: lea eax, [esp + 0xc]
        R.push((R.eax >>> 0)); // 568192: push eax
        R.push(0x9899e0); // 568193: push 0x9899e0
        pc = 0x568251; continue; // 568198: jmp 0x568251
      case 0x56819d:
        R.push(0x9c3838); // 56819d: push 0x9c3838
        R.push((R.ebx >>> 0)); // 5681a2: push ebx
        R.call(0x945a60, { n: 2, thisEcx: false, calleeClean: false }); // 5681a3: call 0x945a60
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5681a8: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5681ab: test eax, eax
        if (R.zf) { pc = 0x5681f8; continue; } // 5681ad: je 0x5681f8
        pc = 0x5681af; continue;
      case 0x5681af:
        R.esi = (((R.eax + 0x6) | 0)) | 0; // 5681af: lea esi, [eax + 6]
        R.push(0x9c3838); // 5681b2: push 0x9c3838
        R.push((R.esi >>> 0)); // 5681b7: push esi
        R.call(0x945a60, { n: 2, thisEcx: false, calleeClean: false }); // 5681b8: call 0x945a60
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5681bd: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5681c0: test eax, eax
        if (!R.zf) { pc = 0x5681af; continue; } // 5681c2: jne 0x5681af
        pc = 0x5681c4; continue;
      case 0x5681c4:
        R.sub((R.esi >>> 0), (R.ebx >>> 0), 32); // 5681c4: cmp esi, ebx
        if (R.zf) { pc = 0x5681f8; continue; } // 5681c6: je 0x5681f8
        pc = 0x5681c8; continue;
      case 0x5681c8:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x1) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5681c8: mov al, byte ptr [esi + 1]
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 5681cb: inc esi
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 5681cc: inc esi
        R.m.w8(((R.esp + 0xc) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5681cd: mov byte ptr [esp + 0xc], al
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 5681d1: test al, al
        R.ecx = (((R.esp + 0xd) | 0)) | 0; // 5681d3: lea ecx, [esp + 0xd]
        if (R.zf) { pc = 0x5681ec; continue; } // 5681d7: je 0x5681ec
        pc = 0x5681d9; continue;
      case 0x5681d9:
        R.edx = ((R.edx & 0xffffff00) | (((0x5c) & 0xff) << 0)) | 0; // 5681d9: mov dl, 0x5c
        pc = 0x5681db; continue;
      case 0x5681db:
        R.sub(((R.eax >>> 0) & 0xff), 0x3a, 8); // 5681db: cmp al, 0x3a
        if (!R.zf) { pc = 0x5681e2; continue; } // 5681dd: jne 0x5681e2
        pc = 0x5681df; continue;
      case 0x5681df:
        R.m.w8(((R.ecx + -0x1) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 5681df: mov byte ptr [ecx - 1], dl
        pc = 0x5681e2; continue;
      case 0x5681e2:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5681e2: mov al, byte ptr [esi]
        R.m.w8(((R.ecx) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5681e4: mov byte ptr [ecx], al
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 5681e6: inc ecx
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 5681e7: inc esi
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 5681e8: test al, al
        if (!R.zf) { pc = 0x5681db; continue; } // 5681ea: jne 0x5681db
        pc = 0x5681ec; continue;
      case 0x5681ec:
        R.eax = (((R.esp + 0xc) | 0)) | 0; // 5681ec: lea eax, [esp + 0xc]
        R.push((R.eax >>> 0)); // 5681f0: push eax
        R.push(0x9c382c); // 5681f1: push 0x9c382c
        pc = 0x568251; continue; // 5681f6: jmp 0x568251
      case 0x5681f8:
        R.push(0x9c3824); // 5681f8: push 0x9c3824
        R.push((R.ebx >>> 0)); // 5681fd: push ebx
        R.call(0x945a60, { n: 2, thisEcx: false, calleeClean: false }); // 5681fe: call 0x945a60
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 568203: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 568206: test eax, eax
        if (R.zf) { pc = 0x568278; continue; } // 568208: je 0x568278
        pc = 0x56820a; continue;
      case 0x56820a:
        R.esi = (((R.eax + 0x4) | 0)) | 0; // 56820a: lea esi, [eax + 4]
        R.push(0x9c3824); // 56820d: push 0x9c3824
        R.push((R.esi >>> 0)); // 568212: push esi
        R.call(0x945a60, { n: 2, thisEcx: false, calleeClean: false }); // 568213: call 0x945a60
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 568218: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 56821b: test eax, eax
        if (!R.zf) { pc = 0x56820a; continue; } // 56821d: jne 0x56820a
        pc = 0x56821f; continue;
      case 0x56821f:
        R.sub((R.esi >>> 0), (R.ebx >>> 0), 32); // 56821f: cmp esi, ebx
        if (R.zf) { pc = 0x568278; continue; } // 568221: je 0x568278
        pc = 0x568223; continue;
      case 0x568223:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x1) | 0) >>> 0)) & 0xff) << 0)) | 0; // 568223: mov al, byte ptr [esi + 1]
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 568226: inc esi
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 568227: inc esi
        R.m.w8(((R.esp + 0xc) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 568228: mov byte ptr [esp + 0xc], al
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 56822c: test al, al
        R.ecx = (((R.esp + 0xd) | 0)) | 0; // 56822e: lea ecx, [esp + 0xd]
        if (R.zf) { pc = 0x568247; continue; } // 568232: je 0x568247
        pc = 0x568234; continue;
      case 0x568234:
        R.edx = ((R.edx & 0xffffff00) | (((0x5c) & 0xff) << 0)) | 0; // 568234: mov dl, 0x5c
        pc = 0x568236; continue;
      case 0x568236:
        R.sub(((R.eax >>> 0) & 0xff), 0x3a, 8); // 568236: cmp al, 0x3a
        if (!R.zf) { pc = 0x56823d; continue; } // 568238: jne 0x56823d
        pc = 0x56823a; continue;
      case 0x56823a:
        R.m.w8(((R.ecx + -0x1) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 56823a: mov byte ptr [ecx - 1], dl
        pc = 0x56823d; continue;
      case 0x56823d:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 56823d: mov al, byte ptr [esi]
        R.m.w8(((R.ecx) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 56823f: mov byte ptr [ecx], al
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 568241: inc ecx
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 568242: inc esi
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 568243: test al, al
        if (!R.zf) { pc = 0x568236; continue; } // 568245: jne 0x568236
        pc = 0x568247; continue;
      case 0x568247:
        R.eax = (((R.esp + 0xc) | 0)) | 0; // 568247: lea eax, [esp + 0xc]
        R.push((R.eax >>> 0)); // 56824b: push eax
        R.push(0x9b5348); // 56824c: push 0x9b5348
        pc = 0x568251; continue;
      case 0x568251:
        R.call(0x90bde0, { n: 2, thisEcx: false, calleeClean: false }); // 568251: call 0x90bde0
        R.edi = ((R.eax >>> 0)) | 0; // 568256: mov edi, eax
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 568258: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 56825b: xor eax, eax
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 56825d: add esp, 8
        R.str('repne scasb'); // 568260: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 568262: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 568264: sub edi, ecx
        R.edx = ((R.ecx >>> 0)) | 0; // 568266: mov edx, ecx
        R.esi = ((R.edi >>> 0)) | 0; // 568268: mov esi, edi
        R.edi = ((R.ebx >>> 0)) | 0; // 56826a: mov edi, ebx
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 56826c: shr ecx, 2
        R.str('rep movsd'); // 56826f: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.edx >>> 0)) | 0; // 568271: mov ecx, edx
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 568273: and ecx, 3
        R.str('rep movsb'); // 568276: rep movsb byte ptr es:[edi], byte ptr [esi]
        pc = 0x568278; continue;
      case 0x568278:
        R.edi = (R.pop()) | 0; // 568278: pop edi
        R.esi = (R.pop()) | 0; // 568279: pop esi
        R.ebx = (R.pop()) | 0; // 56827a: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x104, 32)) | 0; // 56827b: add esp, 0x104
        return R.ret(0); // 568281: ret 
      default: throw new Error(`f_5680f0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
