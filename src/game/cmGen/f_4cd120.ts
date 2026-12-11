// 0x4cd120 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 540a50=3, 85a850=3c
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_4cd120(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x4cd120;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x4cd120:
        R.push((R.ecx >>> 0)); // 4cd120: push ecx
        R.push((R.ebx >>> 0)); // 4cd121: push ebx
        R.push((R.ebp >>> 0)); // 4cd122: push ebp
        R.ebp = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 4cd123: mov ebp, dword ptr [esp + 0x10]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 4cd127: xor ebx, ebx
        R.push((R.esi >>> 0)); // 4cd129: push esi
        R.sub((R.ebp >>> 0), (R.ebx >>> 0), 32); // 4cd12a: cmp ebp, ebx
        R.push((R.edi >>> 0)); // 4cd12c: push edi
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 4cd12d: mov dword ptr [esp + 0x10], ecx
        if (R.zf) { pc = 0x4cd21a; continue; } // 4cd131: je 0x4cd21a
        pc = 0x4cd137; continue;
      case 0x4cd137:
        R.sub(R.m.u32(((R.esp + 0x1c) | 0) >>> 0), (R.ebx >>> 0), 32); // 4cd137: cmp dword ptr [esp + 0x1c], ebx
        if (R.zf) { pc = 0x4cd16e; continue; } // 4cd13b: je 0x4cd16e
        pc = 0x4cd13d; continue;
      case 0x4cd13d:
        R.esi = (((R.ebp + 0xd7) | 0)) | 0; // 4cd13d: lea esi, [ebp + 0xd7]
        R.edi = (0x32) | 0; // 4cd143: mov edi, 0x32
        pc = 0x4cd148; continue;
      case 0x4cd148:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 4cd148: mov eax, dword ptr [esi]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 4cd14a: cmp eax, ebx
        if (R.zf) { pc = 0x4cd168; continue; } // 4cd14c: je 0x4cd168
        pc = 0x4cd14e; continue;
      case 0x4cd14e:
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 4cd14e: mov ecx, dword ptr [eax]
        R.edx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 4cd150: mov edx, dword ptr [0xae2364]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 4cd156: cmp ecx, edx
        if (!R.cL) { pc = 0x4cd168; continue; } // 4cd158: jge 0x4cd168
        pc = 0x4cd15a; continue;
      case 0x4cd15a:
        R.ecx = (R.m.u32(((0xdd7ef0) | 0) >>> 0)) | 0; // 4cd15a: mov ecx, dword ptr [0xdd7ef0]
        R.push((R.ebx >>> 0)); // 4cd160: push ebx
        R.push((R.ebp >>> 0)); // 4cd161: push ebp
        R.push((R.eax >>> 0)); // 4cd162: push eax
        R.call(0x85a850, { n: 3, thisEcx: false, calleeClean: true }); // 4cd163: call 0x85a850
        pc = 0x4cd168; continue;
      case 0x4cd168:
        R.esi = (R.add((R.esi >>> 0), 0x4, 32)) | 0; // 4cd168: add esi, 4
        R.edi = (R.incdec((R.edi >>> 0), -1, 32)) | 0; // 4cd16b: dec edi
        if (!R.zf) { pc = 0x4cd148; continue; } // 4cd16c: jne 0x4cd148
        pc = 0x4cd16e; continue;
      case 0x4cd16e:
        R.edx = (((R.esp + 0x18) | 0)) | 0; // 4cd16e: lea edx, [esp + 0x18]
        R.push(0x1); // 4cd172: push 1
        R.push((R.edx >>> 0)); // 4cd174: push edx
        R.push((R.ebp >>> 0)); // 4cd175: push ebp
        R.call(0x540a50, { n: 3, thisEcx: false, calleeClean: false }); // 4cd176: call 0x540a50
        R.ecx = ((R.eax >>> 0)) | 0; // 4cd17b: mov ecx, eax
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 4cd17d: add esp, 0xc
        R.sub((R.ecx >>> 0), (R.ebx >>> 0), 32); // 4cd180: cmp ecx, ebx
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ecx >>> 0)); // 4cd182: mov dword ptr [esp + 0x1c], ecx
        if (R.zf) { pc = 0x4cd192; continue; } // 4cd186: je 0x4cd192
        pc = 0x4cd188; continue;
      case 0x4cd188:
        R.sub(R.m.u32(((R.esp + 0x18) | 0) >>> 0), (R.ebx >>> 0), 32); // 4cd188: cmp dword ptr [esp + 0x18], ebx
        if (R.zf) { pc = 0x4cd21a; continue; } // 4cd18c: je 0x4cd21a
        pc = 0x4cd192; continue;
      case 0x4cd192:
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 4cd192: xor al, al
        pc = 0x4cd194; continue;
      case 0x4cd194:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 4cd194: cmp al, 1
        if (!R.zf) { pc = 0x4cd19a; continue; } // 4cd196: jne 0x4cd19a
        pc = 0x4cd198; continue;
      case 0x4cd198:
        R.ebp = ((R.ecx >>> 0)) | 0; // 4cd198: mov ebp, ecx
        pc = 0x4cd19a; continue;
      case 0x4cd19a:
        R.sub((R.ebp >>> 0), (R.ebx >>> 0), 32); // 4cd19a: cmp ebp, ebx
        if (R.zf) { pc = 0x4cd210; continue; } // 4cd19c: je 0x4cd210
        pc = 0x4cd19e; continue;
      case 0x4cd19e:
        R.edx = (((R.ebp + 0xd7) | 0)) | 0; // 4cd19e: lea edx, [ebp + 0xd7]
        R.esi = (0x32) | 0; // 4cd1a4: mov esi, 0x32
        pc = 0x4cd1a9; continue;
      case 0x4cd1a9:
        R.ecx = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 4cd1a9: mov ecx, dword ptr [edx]
        R.sub((R.ecx >>> 0), (R.ebx >>> 0), 32); // 4cd1ab: cmp ecx, ebx
        if (R.zf) { pc = 0x4cd206; continue; } // 4cd1ad: je 0x4cd206
        pc = 0x4cd1af; continue;
      case 0x4cd1af:
        R.edi = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 4cd1af: mov edi, dword ptr [ecx]
        R.sub((R.edi >>> 0), R.m.u32(((0xae2364) | 0) >>> 0), 32); // 4cd1b1: cmp edi, dword ptr [0xae2364]
        if (!R.cL) { pc = 0x4cd206; continue; } // 4cd1b7: jge 0x4cd206
        pc = 0x4cd1b9; continue;
      case 0x4cd1b9:
        R.sub((R.ecx >>> 0), (R.ebx >>> 0), 32); // 4cd1b9: cmp ecx, ebx
        if (R.zf) { pc = 0x4cd206; continue; } // 4cd1bb: je 0x4cd206
        pc = 0x4cd1bd; continue;
      case 0x4cd1bd:
        R.ecx = ((R.edi >>> 0)) | 0; // 4cd1bd: mov ecx, edi
        R.edi = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 4cd1bf: mov edi, dword ptr [0xae2364]
        R.sub((R.ecx >>> 0), (R.edi >>> 0), 32); // 4cd1c5: cmp ecx, edi
        if (!R.cL) { pc = 0x4cd206; continue; } // 4cd1c7: jge 0x4cd206
        pc = 0x4cd1c9; continue;
      case 0x4cd1c9:
        R.edi = (((R.ecx + R.ecx * 4) | 0)) | 0; // 4cd1c9: lea edi, [ecx + ecx*4]
        R.edi = (R.shl((R.edi >>> 0), 0x4, 32)) | 0; // 4cd1cc: shl edi, 4
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 4cd1cf: sub edi, ecx
        R.ecx = (R.m.u32(((0xae2d0c) | 0) >>> 0)) | 0; // 4cd1d1: mov ecx, dword ptr [0xae2d0c]
        R.ecx = (R.m.u32(((R.edi + R.ecx) | 0) >>> 0)) | 0; // 4cd1d7: mov ecx, dword ptr [edi + ecx]
        R.sub((R.ecx >>> 0), (R.ebx >>> 0), 32); // 4cd1da: cmp ecx, ebx
        if (R.cL) { pc = 0x4cd206; continue; } // 4cd1dc: jl 0x4cd206
        pc = 0x4cd1de; continue;
      case 0x4cd1de:
        R.edi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 4cd1de: mov edi, dword ptr [esp + 0x10]
        R.ecx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 4cd1e2: lea ecx, [ecx + ecx*4]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 4cd1e5: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), R.m.u32(((R.edi) | 0) >>> 0), 32)) | 0; // 4cd1e8: add ecx, dword ptr [edi]
        if (R.zf) { pc = 0x4cd206; continue; } // 4cd1ea: je 0x4cd206
        pc = 0x4cd1ec; continue;
      case 0x4cd1ec:
        R.edi = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 4cd1ec: mov edi, dword ptr [ecx + 4]
        R.sub((R.edi >>> 0), R.m.u32(((R.ebp) | 0) >>> 0), 32); // 4cd1ef: cmp edi, dword ptr [ebp]
        if (!R.zf) { pc = 0x4cd206; continue; } // 4cd1f2: jne 0x4cd206
        pc = 0x4cd1f4; continue;
      case 0x4cd1f4:
        R.sub(R.m.u8(((R.ecx + 0x1f) | 0) >>> 0), 0x1, 8); // 4cd1f4: cmp byte ptr [ecx + 0x1f], 1
        if (!R.zf) { pc = 0x4cd1fd; continue; } // 4cd1f8: jne 0x4cd1fd
        pc = 0x4cd1fa; continue;
      case 0x4cd1fa:
        R.m.w8(((R.ecx + 0x1f) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 4cd1fa: mov byte ptr [ecx + 0x1f], bl
        pc = 0x4cd1fd; continue;
      case 0x4cd1fd:
        R.sub(R.m.u8(((R.ecx + 0x1c) | 0) >>> 0), 0x1, 8); // 4cd1fd: cmp byte ptr [ecx + 0x1c], 1
        if (!R.zf) { pc = 0x4cd206; continue; } // 4cd201: jne 0x4cd206
        pc = 0x4cd203; continue;
      case 0x4cd203:
        R.m.w8(((R.ecx + 0x1c) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 4cd203: mov byte ptr [ecx + 0x1c], bl
        pc = 0x4cd206; continue;
      case 0x4cd206:
        R.edx = (R.add((R.edx >>> 0), 0x4, 32)) | 0; // 4cd206: add edx, 4
        R.esi = (R.incdec((R.esi >>> 0), -1, 32)) | 0; // 4cd209: dec esi
        if (!R.zf) { pc = 0x4cd1a9; continue; } // 4cd20a: jne 0x4cd1a9
        pc = 0x4cd20c; continue;
      case 0x4cd20c:
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 4cd20c: mov ecx, dword ptr [esp + 0x1c]
        pc = 0x4cd210; continue;
      case 0x4cd210:
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 4cd210: inc al
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 4cd212: cmp al, 2
        if (R.cL) { pc = 0x4cd194; continue; } // 4cd214: jl 0x4cd194
        pc = 0x4cd21a; continue;
      case 0x4cd21a:
        R.edi = (R.pop()) | 0; // 4cd21a: pop edi
        R.esi = (R.pop()) | 0; // 4cd21b: pop esi
        R.ebp = (R.pop()) | 0; // 4cd21c: pop ebp
        R.ebx = (R.pop()) | 0; // 4cd21d: pop ebx
        R.ecx = (R.pop()) | 0; // 4cd21e: pop ecx
        return R.ret(2); // 4cd21f: ret 8
      default: throw new Error(`f_4cd120: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
