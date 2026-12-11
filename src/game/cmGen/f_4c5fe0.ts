// 0x4c5fe0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4c0aa0=16, 4c0c10=1, 4c6970=0t, 5e8290=5, 66f4e0=0, 944c9f=0
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_4c5fe0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x4c5fe0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x4c5fe0:
        R.esp = (R.sub((R.esp >>> 0), 0x470, 32)) | 0; // 4c5fe0: sub esp, 0x470
        R.push((R.ebx >>> 0)); // 4c5fe6: push ebx
        R.push((R.ebp >>> 0)); // 4c5fe7: push ebp
        R.ebp = (0x5858e8) | 0; // 4c5fe8: mov ebp, dword ptr [0x967100]
        R.push((R.esi >>> 0)); // 4c5fee: push esi
        R.push((R.edi >>> 0)); // 4c5fef: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 4c5ff0: mov edi, ecx
        pc = 0x4c5ff2; continue;
      case 0x4c5ff2:
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 4c5ff2: lea eax, [esp + 0x10]
        R.push((R.eax >>> 0)); // 4c5ff6: push eax
        R.push(0xc8); // 4c5ff7: push 0xc8
        R.api('kernel32.dll!GetLogicalDriveStringsA'); // 4c5ffc: call dword ptr [0x9670f8]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4c6002: test eax, eax
        if (R.zf) { pc = 0x4c6083; continue; } // 4c6004: je 0x4c6083
        pc = 0x4c6006; continue;
      case 0x4c6006:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x10) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4c6006: mov al, byte ptr [esp + 0x10]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 4c600a: xor bl, bl
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 4c600c: test al, al
        if (R.zf) { pc = 0x4c6083; continue; } // 4c600e: je 0x4c6083
        pc = 0x4c6010; continue;
      case 0x4c6010:
        R.esi = (((R.esp + 0x10) | 0)) | 0; // 4c6010: lea esi, [esp + 0x10]
        pc = 0x4c6014; continue;
      case 0x4c6014:
        R.push((R.esi >>> 0)); // 4c6014: push esi
        R.callInd((R.ebp >>> 0)); // 4c6015: call ebp
        R.sub((R.eax >>> 0), 0x5, 32); // 4c6017: cmp eax, 5
        if (!R.zf) { pc = 0x4c6071; continue; } // 4c601a: jne 0x4c6071
        pc = 0x4c601c; continue;
      case 0x4c601c:
        R.push(0x65); // 4c601c: push 0x65
        R.push(0x78); // 4c601e: push 0x78
        R.push(0x65); // 4c6020: push 0x65
        R.push(0x2e); // 4c6022: push 0x2e
        R.push(0x32); // 4c6024: push 0x32
        R.push(0x30); // 4c6026: push 0x30
        R.push(0x31); // 4c6028: push 0x31
        R.push(0x30); // 4c602a: push 0x30
        R.push(0x6d); // 4c602c: push 0x6d
        R.push(0x63); // 4c602e: push 0x63
        R.push((R.esi >>> 0)); // 4c6030: push esi
        R.ecx = (((R.esp + 0x294) | 0)) | 0; // 4c6031: lea ecx, [esp + 0x294]
        R.push(0x987e00); // 4c6038: push 0x987e00
        R.push((R.ecx >>> 0)); // 4c603d: push ecx
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 4c603e: call 0x944c9f
        R.edx = (((R.esp + 0x3a0) | 0)) | 0; // 4c6043: lea edx, [esp + 0x3a0]
        R.push(0x0); // 4c604a: push 0
        R.eax = (((R.esp + 0x2a0) | 0)) | 0; // 4c604c: lea eax, [esp + 0x2a0]
        R.push((R.edx >>> 0)); // 4c6053: push edx
        R.push((R.eax >>> 0)); // 4c6054: push eax
        R.call(0x4c0aa0, { n: 16, thisEcx: false, calleeClean: false }); // 4c6055: call 0x4c0aa0
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 4c605a: add esp, 0x40
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4c605d: test eax, eax
        if (R.zf) { pc = 0x4c60c9; continue; } // 4c605f: je 0x4c60c9
        pc = 0x4c6061; continue;
      case 0x4c6061:
        R.ecx = (((R.esp + 0x36c) | 0)) | 0; // 4c6061: lea ecx, [esp + 0x36c]
        R.push((R.ecx >>> 0)); // 4c6068: push ecx
        R.call(0x4c0c10, { n: 1, thisEcx: false, calleeClean: false }); // 4c6069: call 0x4c0c10
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 4c606e: add esp, 4
        pc = 0x4c6071; continue;
      case 0x4c6071:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), 0x4, 8)) & 0xff) << 0)) | 0; // 4c6071: add bl, 4
        R.edx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 4c6074: movsx edx, bl
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + R.edx + 0x10) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4c6077: mov al, byte ptr [esp + edx + 0x10]
        R.esi = (((R.esp + R.edx + 0x10) | 0)) | 0; // 4c607b: lea esi, [esp + edx + 0x10]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 4c607f: test al, al
        if (!R.zf) { pc = 0x4c6014; continue; } // 4c6081: jne 0x4c6014
        pc = 0x4c6083; continue;
      case 0x4c6083:
        R.eax = (((R.esp + 0xd8) | 0)) | 0; // 4c6083: lea eax, [esp + 0xd8]
        R.push(0x987df4); // 4c608a: push 0x987df4
        R.push((R.eax >>> 0)); // 4c608f: push eax
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 4c6090: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4c6095: add esp, 8
        R.ecx = (((R.esp + 0x1a0) | 0)) | 0; // 4c6098: lea ecx, [esp + 0x1a0]
        R.push(0x987dc4); // 4c609f: push 0x987dc4
        R.push((R.ecx >>> 0)); // 4c60a4: push ecx
        R.call(0x66f4e0, { n: 0, thisEcx: false, calleeClean: false }); // 4c60a5: call 0x66f4e0
        R.edx = (((R.esp + 0x1a8) | 0)) | 0; // 4c60aa: lea edx, [esp + 0x1a8]
        R.push(0x1); // 4c60b1: push 1
        R.eax = (((R.esp + 0xe4) | 0)) | 0; // 4c60b3: lea eax, [esp + 0xe4]
        R.push((R.edx >>> 0)); // 4c60ba: push edx
        R.push((R.eax >>> 0)); // 4c60bb: push eax
        R.call(0x5e8290, { n: 5, thisEcx: false, calleeClean: false }); // 4c60bc: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 4c60c1: add esp, 0x14
        pc = 0x4c5ff2; continue; // 4c60c4: jmp 0x4c5ff2
      case 0x4c60c9:
        R.ecx = ((R.edi >>> 0)) | 0; // 4c60c9: mov ecx, edi
        R.call(0x4c6970, { n: 0, thisEcx: true, calleeClean: false }); // 4c60cb: call 0x4c6970
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4c60d0: test eax, eax
        if (!R.zf) { pc = 0x4c619c; continue; } // 4c60d2: jne 0x4c619c
        pc = 0x4c60d8; continue;
      case 0x4c60d8:
        R.m.w16(((R.edi + 0x6f) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 4c60d8: mov word ptr [edi + 0x6f], ax
        R.m.w8(((R.edi + 0x6e) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4c60dc: mov byte ptr [edi + 0x6e], al
        R.eax = (R.m.u32(((0xae2350) | 0) >>> 0)) | 0; // 4c60df: mov eax, dword ptr [0xae2350]
        R.ecx = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 4c60e4: mov ecx, dword ptr [0xae23a8]
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 4c60ea: xor ebp, ebp
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4c60ec: test eax, eax
        if (R.cLE) { pc = 0x4c6195; continue; } // 4c60ee: jle 0x4c6195
        pc = 0x4c60f4; continue;
      case 0x4c60f4:
        R.ebx = ((R.ebx & 0xffffff00) | (((0x3) & 0xff) << 0)) | 0; // 4c60f4: mov bl, 3
        pc = 0x4c60f6; continue;
      case 0x4c60f6:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x6e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4c60f6: mov al, byte ptr [edi + 0x6e]
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 4c60f9: cmp al, 0xb
        if (!R.cL) { pc = 0x4c6195; continue; } // 4c60fb: jge 0x4c6195
        pc = 0x4c6101; continue;
      case 0x4c6101:
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 4c6101: mov edx, dword ptr [ecx]
        R.esi = (R.m.u32(((0x9cf3d0) | 0) >>> 0)) | 0; // 4c6103: mov esi, dword ptr [0x9cf3d0]
        R.sub((R.edx >>> 0), (R.esi >>> 0), 32); // 4c6109: cmp edx, esi
        if (R.zf) { pc = 0x4c611e; continue; } // 4c610b: je 0x4c611e
        pc = 0x4c610d; continue;
      case 0x4c610d:
        R.esi = (R.m.u32(((R.ecx + 0x71) | 0) >>> 0)) | 0; // 4c610d: mov esi, dword ptr [ecx + 0x71]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 4c6110: test esi, esi
        if (R.zf) { pc = 0x4c617e; continue; } // 4c6112: je 0x4c617e
        pc = 0x4c6114; continue;
      case 0x4c6114:
        R.esi = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 4c6114: mov esi, dword ptr [esi]
        R.sub((R.esi >>> 0), R.m.u32(((0x9cfa1c) | 0) >>> 0), 32); // 4c6116: cmp esi, dword ptr [0x9cfa1c]
        if (!R.zf) { pc = 0x4c617e; continue; } // 4c611c: jne 0x4c617e
        pc = 0x4c611e; continue;
      case 0x4c611e:
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 4c611e: movsx eax, al
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 4c6121: lea eax, [eax + eax*4]
        R.m.w32(((R.edi + R.eax * 2) | 0) >>> 0, (R.edx >>> 0)); // 4c6124: mov dword ptr [edi + eax*2], edx
        R.eax = (((R.m.u8(((R.edi + 0x6e) | 0) >>> 0)) << 24 >> 24)) | 0; // 4c6127: movsx eax, byte ptr [edi + 0x6e]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 4c612b: lea edx, [eax + eax*4]
        R.m.w32(((R.edi + R.edx * 2 + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 4c612e: mov dword ptr [edi + edx*2 + 4], ecx
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 4c6132: mov eax, dword ptr [ecx]
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf260) | 0) >>> 0), 32); // 4c6134: cmp eax, dword ptr [0x9cf260]
        if (R.zf) { pc = 0x4c616f; continue; } // 4c613a: je 0x4c616f
        pc = 0x4c613c; continue;
      case 0x4c613c:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf218) | 0) >>> 0), 32); // 4c613c: cmp eax, dword ptr [0x9cf218]
        if (R.zf) { pc = 0x4c616f; continue; } // 4c6142: je 0x4c616f
        pc = 0x4c6144; continue;
      case 0x4c6144:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf504) | 0) >>> 0), 32); // 4c6144: cmp eax, dword ptr [0x9cf504]
        if (R.zf) { pc = 0x4c6161; continue; } // 4c614a: je 0x4c6161
        pc = 0x4c614c; continue;
      case 0x4c614c:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf3d0) | 0) >>> 0), 32); // 4c614c: cmp eax, dword ptr [0x9cf3d0]
        if (R.zf) { pc = 0x4c6161; continue; } // 4c6152: je 0x4c6161
        pc = 0x4c6154; continue;
      case 0x4c6154:
        R.eax = (((R.m.u8(((R.edi + 0x6e) | 0) >>> 0)) << 24 >> 24)) | 0; // 4c6154: movsx eax, byte ptr [edi + 0x6e]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 4c6158: lea eax, [eax + eax*4]
        R.m.w8(((R.edi + R.eax * 2 + 0x8) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 4c615b: mov byte ptr [edi + eax*2 + 8], bl
        pc = 0x4c617b; continue; // 4c615f: jmp 0x4c617b
      case 0x4c6161:
        R.eax = (((R.m.u8(((R.edi + 0x6e) | 0) >>> 0)) << 24 >> 24)) | 0; // 4c6161: movsx eax, byte ptr [edi + 0x6e]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 4c6165: lea edx, [eax + eax*4]
        R.m.w8(((R.edi + R.edx * 2 + 0x8) | 0) >>> 0, 0x1); // 4c6168: mov byte ptr [edi + edx*2 + 8], 1
        pc = 0x4c617b; continue; // 4c616d: jmp 0x4c617b
      case 0x4c616f:
        R.eax = (((R.m.u8(((R.edi + 0x6e) | 0) >>> 0)) << 24 >> 24)) | 0; // 4c616f: movsx eax, byte ptr [edi + 0x6e]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 4c6173: lea eax, [eax + eax*4]
        R.m.w8(((R.edi + R.eax * 2 + 0x8) | 0) >>> 0, 0x4); // 4c6176: mov byte ptr [edi + eax*2 + 8], 4
        pc = 0x4c617b; continue;
      case 0x4c617b:
        R.m.w8(((R.edi + 0x6e) | 0) >>> 0, R.incdec(R.m.u8(((R.edi + 0x6e) | 0) >>> 0), 1, 8)); // 4c617b: inc byte ptr [edi + 0x6e]
        pc = 0x4c617e; continue;
      case 0x4c617e:
        R.eax = (R.m.u32(((0xae2350) | 0) >>> 0)) | 0; // 4c617e: mov eax, dword ptr [0xae2350]
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 4c6183: inc ebp
        R.edx = (((((R.ebp >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 4c6184: movsx edx, bp
        R.ecx = (R.add((R.ecx >>> 0), 0x122, 32)) | 0; // 4c6187: add ecx, 0x122
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 4c618d: cmp edx, eax
        if (R.cL) { pc = 0x4c60f6; continue; } // 4c618f: jl 0x4c60f6
        pc = 0x4c6195; continue;
      case 0x4c6195:
        R.m.w32(((R.edi + 0x71) | 0) >>> 0, 0xffffffff); // 4c6195: mov dword ptr [edi + 0x71], 0xffffffff
        pc = 0x4c619c; continue;
      case 0x4c619c:
        R.eax = ((R.edi >>> 0)) | 0; // 4c619c: mov eax, edi
        R.edi = (R.pop()) | 0; // 4c619e: pop edi
        R.esi = (R.pop()) | 0; // 4c619f: pop esi
        R.ebp = (R.pop()) | 0; // 4c61a0: pop ebp
        R.ebx = (R.pop()) | 0; // 4c61a1: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x470, 32)) | 0; // 4c61a2: add esp, 0x470
        return R.ret(0); // 4c61a8: ret 
      default: throw new Error(`f_4c5fe0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
