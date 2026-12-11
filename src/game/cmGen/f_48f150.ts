// 0x48f150 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4a4850=1tc, 5c6710=1tc, 7e6f20=1c
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_48f150(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x48f150;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x48f150:
        R.push((R.ecx >>> 0)); // 48f150: push ecx
        R.push((R.ebx >>> 0)); // 48f151: push ebx
        R.push((R.ebp >>> 0)); // 48f152: push ebp
        R.push((R.esi >>> 0)); // 48f153: push esi
        R.push((R.edi >>> 0)); // 48f154: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 48f155: mov edi, ecx
        R.ecx = (R.m.u32(((0xb74434) | 0) >>> 0)) | 0; // 48f157: mov ecx, dword ptr [0xb74434]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edi >>> 0)); // 48f15d: mov dword ptr [esp + 0x10], edi
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 48f161: test ecx, ecx
        if (R.zf) { pc = 0x48f2b8; continue; } // 48f163: je 0x48f2b8
        pc = 0x48f169; continue;
      case 0x48f169:
        R.eax = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 48f169: mov eax, dword ptr [edi + 4]
        R.push((R.eax >>> 0)); // 48f16c: push eax
        R.call(0x7e6f20, { n: 1, thisEcx: false, calleeClean: true }); // 48f16d: call 0x7e6f20
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 48f172: test eax, eax
        if (!R.zf) { pc = 0x48f2b8; continue; } // 48f174: jne 0x48f2b8
        pc = 0x48f17a; continue;
      case 0x48f17a:
        R.ecx = (R.m.u32(((0xae2c74) | 0) >>> 0)) | 0; // 48f17a: mov ecx, dword ptr [0xae2c74]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 48f180: test ecx, ecx
        if (R.zf) { pc = 0x48f2b8; continue; } // 48f182: je 0x48f2b8
        pc = 0x48f188; continue;
      case 0x48f188:
        R.edx = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 48f188: mov edx, dword ptr [edi + 4]
        R.push((R.edx >>> 0)); // 48f18b: push edx
        R.call(0x5c6710, { n: 1, thisEcx: true, calleeClean: true }); // 48f18c: call 0x5c6710
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 48f191: test eax, eax
        if (!R.zf) { pc = 0x48f2b8; continue; } // 48f193: jne 0x48f2b8
        pc = 0x48f199; continue;
      case 0x48f199:
        R.sub(R.m.u8(((R.edi + 0x44) | 0) >>> 0), 0xff, 8); // 48f199: cmp byte ptr [edi + 0x44], 0xff
        if (R.zf) { pc = 0x48f1ac; continue; } // 48f19d: je 0x48f1ac
        pc = 0x48f19f; continue;
      case 0x48f19f:
        R.edi = (R.pop()) | 0; // 48f19f: pop edi
        R.esi = (R.pop()) | 0; // 48f1a0: pop esi
        R.ebp = (R.pop()) | 0; // 48f1a1: pop ebp
        R.eax = (0x1) | 0; // 48f1a2: mov eax, 1
        R.ebx = (R.pop()) | 0; // 48f1a7: pop ebx
        R.ecx = (R.pop()) | 0; // 48f1a8: pop ecx
        return R.ret(1); // 48f1a9: ret 4
      case 0x48f1ac:
        R.ecx = (R.m.u32(((R.edi + 0x8) | 0) >>> 0)) | 0; // 48f1ac: mov ecx, dword ptr [edi + 8]
        R.ebp = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 48f1af: mov ebp, dword ptr [esp + 0x18]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 48f1b3: test ecx, ecx
        if (R.zf) { pc = 0x48f1d3; continue; } // 48f1b5: je 0x48f1d3
        pc = 0x48f1b7; continue;
      case 0x48f1b7:
        R.push((R.ebp >>> 0)); // 48f1b7: push ebp
        R.call(0x4a4850, { n: 1, thisEcx: true, calleeClean: true }); // 48f1b8: call 0x4a4850
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 48f1bd: test eax, eax
        if (R.zf) { pc = 0x48f1d3; continue; } // 48f1bf: je 0x48f1d3
        pc = 0x48f1c1; continue;
      case 0x48f1c1:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x74) | 0) >>> 0)) & 0xff) << 0)) | 0; // 48f1c1: mov cl, byte ptr [eax + 0x74]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x75) | 0) >>> 0)) & 0xff) << 0)) | 0; // 48f1c4: mov dl, byte ptr [eax + 0x75]
        R.sub(((R.ecx >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8); // 48f1c7: cmp cl, dl
        if (!R.zf) { pc = 0x48f1d3; continue; } // 48f1c9: jne 0x48f1d3
        pc = 0x48f1cb; continue;
      case 0x48f1cb:
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 48f1cb: test cl, cl
        if (!R.zf) { pc = 0x48f2b8; continue; } // 48f1cd: jne 0x48f2b8
        pc = 0x48f1d3; continue;
      case 0x48f1d3:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.edi + 0x30) | 0) >>> 0)) & 0xff) << 0)) | 0; // 48f1d3: mov bl, byte ptr [edi + 0x30]
        R.sub(((R.ebx >>> 0) & 0xff), 0xff, 8); // 48f1d6: cmp bl, 0xff
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 48f1d9: mov byte ptr [esp + 0x18], bl
        if (R.cL) { pc = 0x48f19f; continue; } // 48f1dd: jl 0x48f19f
        pc = 0x48f1df; continue;
      case 0x48f1df:
        if (R.zf) { pc = 0x48f1ec; continue; } // 48f1df: je 0x48f1ec
        pc = 0x48f1e1; continue;
      case 0x48f1e1:
        R.ecx = (R.m.u32(((R.edi + 0xc) | 0) >>> 0)) | 0; // 48f1e1: mov ecx, dword ptr [edi + 0xc]
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 48f1e4: movsx eax, bl
        R.edx = (R.m.u32(((R.ecx + R.eax * 4) | 0) >>> 0)) | 0; // 48f1e7: mov edx, dword ptr [ecx + eax*4]
        pc = 0x48f1ee; continue; // 48f1ea: jmp 0x48f1ee
      case 0x48f1ec:
        R.edx = ((R.edi >>> 0)) | 0; // 48f1ec: mov edx, edi
        pc = 0x48f1ee; continue;
      case 0x48f1ee:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edx + 0x43) | 0) >>> 0)) & 0xff) << 0)) | 0; // 48f1ee: mov al, byte ptr [edx + 0x43]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 48f1f1: cmp al, 1
        if (!R.zf) { pc = 0x48f21d; continue; } // 48f1f3: jne 0x48f21d
        pc = 0x48f1f5; continue;
      case 0x48f1f5:
        R.esi = ((R.esi & 0xffff0000) | (((R.m.u16(((R.edx + 0x3e) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 48f1f5: mov si, word ptr [edx + 0x3e]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 48f1f9: xor ecx, ecx
        R.logic(((R.esi >>> 0) & 0xffff) & ((R.esi >>> 0) & 0xffff), 16); // 48f1fb: test si, si
        if (R.cLE) { pc = 0x48f25a; continue; } // 48f1fe: jle 0x48f25a
        pc = 0x48f200; continue;
      case 0x48f200:
        R.edx = (R.m.u32(((R.edx + 0xa7) | 0) >>> 0)) | 0; // 48f200: mov edx, dword ptr [edx + 0xa7]
        pc = 0x48f206; continue;
      case 0x48f206:
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 48f206: test edx, edx
        if (R.zf) { pc = 0x48f215; continue; } // 48f208: je 0x48f215
        pc = 0x48f20a; continue;
      case 0x48f20a:
        R.eax = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 48f20a: movsx eax, cx
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 48f20d: lea eax, [eax + eax*2]
        R.sub(R.m.u32(((R.edx + R.eax * 2) | 0) >>> 0), (R.ebp >>> 0), 32); // 48f210: cmp dword ptr [edx + eax*2], ebp
        if (R.zf) { pc = 0x48f19f; continue; } // 48f213: je 0x48f19f
        pc = 0x48f215; continue;
      case 0x48f215:
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 48f215: inc ecx
        R.sub(((R.ecx >>> 0) & 0xffff), ((R.esi >>> 0) & 0xffff), 16); // 48f216: cmp cx, si
        if (R.cL) { pc = 0x48f206; continue; } // 48f219: jl 0x48f206
        pc = 0x48f21b; continue;
      case 0x48f21b:
        pc = 0x48f25a; continue; // 48f21b: jmp 0x48f25a
      case 0x48f21d:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 48f21d: cmp al, 2
        if (!R.zf) { pc = 0x48f25a; continue; } // 48f21f: jne 0x48f25a
        pc = 0x48f221; continue;
      case 0x48f221:
        R.edi = ((R.edi & 0xffff0000) | (((R.m.u16(((R.edx + 0x3e) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 48f221: mov di, word ptr [edx + 0x3e]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 48f225: xor ecx, ecx
        R.logic(((R.edi >>> 0) & 0xffff) & ((R.edi >>> 0) & 0xffff), 16); // 48f227: test di, di
        if (R.cLE) { pc = 0x48f256; continue; } // 48f22a: jle 0x48f256
        pc = 0x48f22c; continue;
      case 0x48f22c:
        R.esi = (R.m.u32(((R.edx + 0xb1) | 0) >>> 0)) | 0; // 48f22c: mov esi, dword ptr [edx + 0xb1]
        pc = 0x48f232; continue;
      case 0x48f232:
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 48f232: test esi, esi
        if (R.zf) { pc = 0x48f250; continue; } // 48f234: je 0x48f250
        pc = 0x48f236; continue;
      case 0x48f236:
        R.eax = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 48f236: movsx eax, cx
        R.ebx = (((R.eax * 8) | 0)) | 0; // 48f239: lea ebx, [eax*8]
        R.ebx = (R.sub((R.ebx >>> 0), (R.eax >>> 0), 32)) | 0; // 48f240: sub ebx, eax
        R.ebx = (((R.eax + R.ebx * 4) | 0)) | 0; // 48f242: lea ebx, [eax + ebx*4]
        R.eax = (R.add((R.eax >>> 0), (R.esi >>> 0), 32)) | 0; // 48f245: add eax, esi
        R.sub(R.m.u32(((R.eax + R.ebx * 2) | 0) >>> 0), (R.ebp >>> 0), 32); // 48f247: cmp dword ptr [eax + ebx*2], ebp
        if (R.zf) { pc = 0x48f276; continue; } // 48f24a: je 0x48f276
        pc = 0x48f24c; continue;
      case 0x48f24c:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 48f24c: mov bl, byte ptr [esp + 0x18]
        pc = 0x48f250; continue;
      case 0x48f250:
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 48f250: inc ecx
        R.sub(((R.ecx >>> 0) & 0xffff), ((R.edi >>> 0) & 0xffff), 16); // 48f251: cmp cx, di
        if (R.cL) { pc = 0x48f232; continue; } // 48f254: jl 0x48f232
        pc = 0x48f256; continue;
      case 0x48f256:
        R.edi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 48f256: mov edi, dword ptr [esp + 0x10]
        pc = 0x48f25a; continue;
      case 0x48f25a:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), -1, 8)) & 0xff) << 0)) | 0; // 48f25a: dec bl
        R.sub(((R.ebx >>> 0) & 0xff), 0xff, 8); // 48f25c: cmp bl, 0xff
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 48f25f: mov byte ptr [esp + 0x18], bl
        if (!R.cL) { pc = 0x48f1df; continue; } // 48f263: jge 0x48f1df
        pc = 0x48f269; continue;
      case 0x48f269:
        R.edi = (R.pop()) | 0; // 48f269: pop edi
        R.esi = (R.pop()) | 0; // 48f26a: pop esi
        R.ebp = (R.pop()) | 0; // 48f26b: pop ebp
        R.eax = (0x1) | 0; // 48f26c: mov eax, 1
        R.ebx = (R.pop()) | 0; // 48f271: pop ebx
        R.ecx = (R.pop()) | 0; // 48f272: pop ecx
        return R.ret(1); // 48f273: ret 4
      case 0x48f276:
        R.eax = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 48f276: movsx eax, cx
        R.ecx = (((R.eax * 8) | 0)) | 0; // 48f279: lea ecx, [eax*8]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 48f280: sub ecx, eax
        R.ecx = (((R.eax + R.ecx * 4) | 0)) | 0; // 48f282: lea ecx, [eax + ecx*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 48f285: lea eax, [eax + ecx*2]
        R.ecx = (R.m.u32(((R.edx + 0xb1) | 0) >>> 0)) | 0; // 48f288: mov ecx, dword ptr [edx + 0xb1]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 48f28e: add ecx, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x37) | 0) >>> 0)) & 0xff) << 0)) | 0; // 48f290: mov al, byte ptr [ecx + 0x37]
        R.sub(((R.eax >>> 0) & 0xff), 0xfe, 8); // 48f293: cmp al, 0xfe
        if (R.zf) { pc = 0x48f2b8; continue; } // 48f295: je 0x48f2b8
        pc = 0x48f297; continue;
      case 0x48f297:
        R.sub(((R.eax >>> 0) & 0xff), 0x7, 8); // 48f297: cmp al, 7
        if (R.zf) { pc = 0x48f2b8; continue; } // 48f299: je 0x48f2b8
        pc = 0x48f29b; continue;
      case 0x48f29b:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 48f29b: cmp al, 6
        if (R.zf) { pc = 0x48f2b8; continue; } // 48f29d: je 0x48f2b8
        pc = 0x48f29f; continue;
      case 0x48f29f:
        R.sub(((R.eax >>> 0) & 0xff), 0x5, 8); // 48f29f: cmp al, 5
        if (R.zf) { pc = 0x48f2b8; continue; } // 48f2a1: je 0x48f2b8
        pc = 0x48f2a3; continue;
      case 0x48f2a3:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x39) | 0) >>> 0)) & 0xff) << 0)) | 0; // 48f2a3: mov dl, byte ptr [ecx + 0x39]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x3a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 48f2a6: mov bl, byte ptr [ecx + 0x3a]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 48f2a9: xor eax, eax
        R.edi = (R.pop()) | 0; // 48f2ab: pop edi
        R.sub(((R.edx >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 48f2ac: cmp dl, bl
        R.esi = (R.pop()) | 0; // 48f2ae: pop esi
        R.ebp = (R.pop()) | 0; // 48f2af: pop ebp
        R.ebx = (R.pop()) | 0; // 48f2b0: pop ebx
        R.eax = ((R.eax & 0xffffff00) | (((!R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 48f2b1: setne al
        R.ecx = (R.pop()) | 0; // 48f2b4: pop ecx
        return R.ret(1); // 48f2b5: ret 4
      case 0x48f2b8:
        R.edi = (R.pop()) | 0; // 48f2b8: pop edi
        R.esi = (R.pop()) | 0; // 48f2b9: pop esi
        R.ebp = (R.pop()) | 0; // 48f2ba: pop ebp
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 48f2bb: xor eax, eax
        R.ebx = (R.pop()) | 0; // 48f2bd: pop ebx
        R.ecx = (R.pop()) | 0; // 48f2be: pop ecx
        return R.ret(1); // 48f2bf: ret 4
      default: throw new Error(`f_48f150: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
