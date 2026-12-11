// 0x831650 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4c0c40=2tc, 4c16f0=2tc, 549f70=4tc, 5e8290=6, 6699d0=1, 66f4e0=0, 90d130=0, 944c9f=7, 944cf1=1, 944cff=5t, 945501=2
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_831650(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x831650;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x831650:
        R.eax = (0) | 0; // 831650: mov eax, dword ptr fs:[0]
        R.push(0xffffffff); // 831656: push -1
        R.push(0x9619bc); // 831658: push 0x9619bc
        R.push((R.eax >>> 0)); // 83165d: push eax
        /* fs */ // 83165e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x410, 32)) | 0; // 831665: sub esp, 0x410
        R.push((R.ebx >>> 0)); // 83166b: push ebx
        R.push((R.esi >>> 0)); // 83166c: push esi
        R.esi = (R.m.u32(((R.esp + 0x428) | 0) >>> 0)) | 0; // 83166d: mov esi, dword ptr [esp + 0x428]
        R.push((R.edi >>> 0)); // 831674: push edi
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 831675: xor edi, edi
        R.sub((R.esi >>> 0), (R.edi >>> 0), 32); // 831677: cmp esi, edi
        if (!R.zf) { pc = 0x8316de; continue; } // 831679: jne 0x8316de
        pc = 0x83167b; continue;
      case 0x83167b:
        R.eax = (((R.esp + 0x1c) | 0)) | 0; // 83167b: lea eax, [esp + 0x1c]
        R.ecx = (((R.esp + 0x21c) | 0)) | 0; // 83167f: lea ecx, [esp + 0x21c]
        R.push((R.eax >>> 0)); // 831686: push eax
        R.push((R.ecx >>> 0)); // 831687: push ecx
        R.push((R.edi >>> 0)); // 831688: push edi
        R.push((R.edi >>> 0)); // 831689: push edi
        R.push(0xa801dc); // 83168a: push 0xa801dc
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 83168f: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 831694: add esp, 0x14
        R.edx = (((R.esp + 0x1c) | 0)) | 0; // 831697: lea edx, [esp + 0x1c]
        R.eax = (((R.esp + 0x21c) | 0)) | 0; // 83169b: lea eax, [esp + 0x21c]
        R.push(0x2ff9); // 8316a2: push 0x2ff9
        R.push((R.edx >>> 0)); // 8316a7: push edx
        R.push((R.eax >>> 0)); // 8316a8: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 8316a9: call 0x90d130
        R.push((R.eax >>> 0)); // 8316ae: push eax
        R.push(0x9870e8); // 8316af: push 0x9870e8
        R.push(0xae24d0); // 8316b4: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 8316b9: call 0x944c9f
        R.push((R.edi >>> 0)); // 8316be: push edi
        R.push(0xae24d0); // 8316bf: push 0xae24d0
        R.push(0x9870e0); // 8316c4: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 8316c9: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 8316ce: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.edi >>> 0)); // 8316d1: mov dword ptr [0xb67a34], edi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8316d7: xor eax, eax
        pc = 0x8318d4; continue; // 8316d9: jmp 0x8318d4
      case 0x8316de:
        R.ebx = (0x1) | 0; // 8316de: mov ebx, 1
        R.eax = (0x5) | 0; // 8316e3: mov eax, 5
        R.m.w16(((R.esi + 0x32) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 8316e8: mov word ptr [esi + 0x32], bx
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((0xae2c92) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 8316ec: mov cx, word ptr [0xae2c92]
        R.m.w16(((R.esi + 0x35) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 8316f3: mov word ptr [esi + 0x35], cx
        R.ecx = ((R.ecx & 0xffffff00) | (((0x6) & 0xff) << 0)) | 0; // 8316f7: mov cl, 6
        R.m.w8(((R.esi + 0x34) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 8316f9: mov byte ptr [esi + 0x34], cl
        R.m.w16(((R.esi + 0x37) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 8316fc: mov word ptr [esi + 0x37], ax
        R.m.w16(((R.esi + 0x41) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 831700: mov word ptr [esi + 0x41], bx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xae2c92) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 831704: mov dx, word ptr [0xae2c92]
        R.m.w8(((R.esi + 0x43) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 83170b: mov byte ptr [esi + 0x43], cl
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 83170e: mov ecx, dword ptr [esi + 4]
        R.m.w16(((R.esi + 0x44) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 831711: mov word ptr [esi + 0x44], dx
        R.m.w16(((R.esi + 0x46) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 831715: mov word ptr [esi + 0x46], ax
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((0xdd6eca) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 831719: mov ax, word ptr [0xdd6eca]
        R.push((R.ecx >>> 0)); // 83171f: push ecx
        R.m.w16(((R.esp + 0x14) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 831720: mov word ptr [esp + 0x14], ax
        R.call(0x6699d0, { n: 1, thisEcx: false, calleeClean: false }); // 831725: call 0x6699d0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 83172a: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 83172d: test eax, eax
        if (R.zf) { pc = 0x8318a4; continue; } // 83172f: je 0x8318a4
        pc = 0x831735; continue;
      case 0x831735:
        R.push((R.ebx >>> 0)); // 831735: push ebx
        R.push(0x8); // 831736: push 8
        R.m.w32(((R.esi + 0xc) | 0) >>> 0, 0x2); // 831738: mov dword ptr [esi + 0xc], 2
        R.call(0x945501, { n: 2, thisEcx: false, calleeClean: false }); // 83173f: call 0x945501
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 831744: add esp, 8
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 831747: cmp eax, edi
        R.m.w32(((R.esi + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 831749: mov dword ptr [esi + 0x10], eax
        if (!R.zf) { pc = 0x8317e3; continue; } // 83174c: jne 0x8317e3
        pc = 0x831752; continue;
      case 0x831752:
        R.edx = (((R.esp + 0x11c) | 0)) | 0; // 831752: lea edx, [esp + 0x11c]
        R.eax = (((R.esp + 0x31c) | 0)) | 0; // 831759: lea eax, [esp + 0x31c]
        R.push((R.edx >>> 0)); // 831760: push edx
        R.push((R.eax >>> 0)); // 831761: push eax
        R.push((R.edi >>> 0)); // 831762: push edi
        R.push((R.edi >>> 0)); // 831763: push edi
        R.push(0xa801dc); // 831764: push 0xa801dc
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 831769: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 83176e: add esp, 0x14
        R.ecx = (((R.esp + 0x11c) | 0)) | 0; // 831771: lea ecx, [esp + 0x11c]
        R.edx = (((R.esp + 0x31c) | 0)) | 0; // 831778: lea edx, [esp + 0x31c]
        R.push(0xa81de8); // 83177f: push 0xa81de8
        R.push(0x301d); // 831784: push 0x301d
        R.push((R.ecx >>> 0)); // 831789: push ecx
        R.push((R.edx >>> 0)); // 83178a: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 83178b: call 0x90d130
        R.push((R.eax >>> 0)); // 831790: push eax
        R.push(0x9a8120); // 831791: push 0x9a8120
        R.push(0xae24d0); // 831796: push 0xae24d0
        R.call(0x944c9f, { n: 7, thisEcx: false, calleeClean: false }); // 83179b: call 0x944c9f
        R.esp = (R.add((R.esp >>> 0), 0x1c, 32)) | 0; // 8317a0: add esp, 0x1c
        R.push(0x9a8108); // 8317a3: push 0x9a8108
        R.push(0xae28bc); // 8317a8: push 0xae28bc
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 8317ad: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 8317b2: add esp, 8
        R.push(0xae24d0); // 8317b5: push 0xae24d0
        R.push(0x9a7ff8); // 8317ba: push 0x9a7ff8
        R.push(0xae26c4); // 8317bf: push 0xae26c4
        R.call(0x66f4e0, { n: 0, thisEcx: false, calleeClean: false }); // 8317c4: call 0x66f4e0
        R.push((R.edi >>> 0)); // 8317c9: push edi
        R.push(0xae26c4); // 8317ca: push 0xae26c4
        R.push(0xae28bc); // 8317cf: push 0xae28bc
        R.call(0x5e8290, { n: 6, thisEcx: false, calleeClean: false }); // 8317d4: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 8317d9: add esp, 0x18
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8317dc: xor eax, eax
        pc = 0x8318d4; continue; // 8317de: jmp 0x8318d4
      case 0x8317e3:
        R.push((R.ebp >>> 0)); // 8317e3: push ebp
        R.push(0xb2); // 8317e4: push 0xb2
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 8317e9: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8317ee: add esp, 4
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 8317f1: mov dword ptr [esp + 0x10], eax
        R.ebp = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 8317f5: mov ebp, dword ptr [esp + 0x14]
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 8317f9: cmp eax, edi
        R.m.w32(((R.esp + 0x428) | 0) >>> 0, (R.edi >>> 0)); // 8317fb: mov dword ptr [esp + 0x428], edi
        if (R.zf) { pc = 0x83182a; continue; } // 831802: je 0x83182a
        pc = 0x831804; continue;
      case 0x831804:
        R.edx = (R.m.u32(((0x9cf72c) | 0) >>> 0)) | 0; // 831804: mov edx, dword ptr [0x9cf72c]
        R.edi = (((R.edx + R.edx * 2) | 0)) | 0; // 83180a: lea edi, [edx + edx*2]
        R.ecx = (((R.edi + R.edi * 8) | 0)) | 0; // 83180d: lea ecx, [edi + edi*8]
        R.edi = (R.m.u32(((0xae23d0) | 0) >>> 0)) | 0; // 831810: mov edi, dword ptr [0xae23d0]
        R.ecx = (R.shl((R.ecx >>> 0), 0x2, 32)) | 0; // 831816: shl ecx, 2
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 831819: sub ecx, edx
        R.ecx = (R.add((R.ecx >>> 0), (R.edi >>> 0), 32)) | 0; // 83181b: add ecx, edi
        R.push((R.ecx >>> 0)); // 83181d: push ecx
        R.push((R.ebp >>> 0)); // 83181e: push ebp
        R.ecx = ((R.eax >>> 0)) | 0; // 83181f: mov ecx, eax
        R.call(0x4c0c40, { n: 2, thisEcx: true, calleeClean: true }); // 831821: call 0x4c0c40
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 831826: xor edi, edi
        pc = 0x83182c; continue; // 831828: jmp 0x83182c
      case 0x83182a:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 83182a: xor eax, eax
        pc = 0x83182c; continue;
      case 0x83182c:
        R.edx = (R.m.u32(((R.esi + 0x10) | 0) >>> 0)) | 0; // 83182c: mov edx, dword ptr [esi + 0x10]
        R.push(0xf6); // 83182f: push 0xf6
        R.m.w32(((R.esp + 0x42c) | 0) >>> 0, 0xffffffff); // 831834: mov dword ptr [esp + 0x42c], 0xffffffff
        R.m.w32(((R.edx) | 0) >>> 0, (R.eax >>> 0)); // 83183f: mov dword ptr [edx], eax
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 831841: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 831846: add esp, 4
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 831849: mov dword ptr [esp + 0x10], eax
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 83184d: cmp eax, edi
        R.m.w32(((R.esp + 0x428) | 0) >>> 0, (R.ebx >>> 0)); // 83184f: mov dword ptr [esp + 0x428], ebx
        if (R.zf) { pc = 0x83188e; continue; } // 831856: je 0x83188e
        pc = 0x831858; continue;
      case 0x831858:
        R.edx = (R.m.u32(((0x9cf68c) | 0) >>> 0)) | 0; // 831858: mov edx, dword ptr [0x9cf68c]
        R.ecx = (((R.edx + R.edx * 2) | 0)) | 0; // 83185e: lea ecx, [edx + edx*2]
        R.ecx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 831861: lea ecx, [ecx + ecx*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x2, 32)) | 0; // 831864: shl ecx, 2
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 831867: sub ecx, edx
        R.edx = (R.m.u32(((0xae23d0) | 0) >>> 0)) | 0; // 831869: mov edx, dword ptr [0xae23d0]
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 83186f: add ecx, edx
        R.push((R.ecx >>> 0)); // 831871: push ecx
        R.push((R.ebp >>> 0)); // 831872: push ebp
        R.ecx = ((R.eax >>> 0)) | 0; // 831873: mov ecx, eax
        R.call(0x4c16f0, { n: 2, thisEcx: true, calleeClean: true }); // 831875: call 0x4c16f0
        R.edx = (R.m.u32(((R.esi + 0x10) | 0) >>> 0)) | 0; // 83187a: mov edx, dword ptr [esi + 0x10]
        R.m.w32(((R.esp + 0x428) | 0) >>> 0, 0xffffffff); // 83187d: mov dword ptr [esp + 0x428], 0xffffffff
        R.ebp = (R.pop()) | 0; // 831888: pop ebp
        R.m.w32(((R.edx + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 831889: mov dword ptr [edx + 4], eax
        pc = 0x8318aa; continue; // 83188c: jmp 0x8318aa
      case 0x83188e:
        R.edx = (R.m.u32(((R.esi + 0x10) | 0) >>> 0)) | 0; // 83188e: mov edx, dword ptr [esi + 0x10]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 831891: xor eax, eax
        R.m.w32(((R.esp + 0x428) | 0) >>> 0, 0xffffffff); // 831893: mov dword ptr [esp + 0x428], 0xffffffff
        R.ebp = (R.pop()) | 0; // 83189e: pop ebp
        R.m.w32(((R.edx + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 83189f: mov dword ptr [edx + 4], eax
        pc = 0x8318aa; continue; // 8318a2: jmp 0x8318aa
      case 0x8318a4:
        R.m.w32(((R.esi + 0xc) | 0) >>> 0, (R.edi >>> 0)); // 8318a4: mov dword ptr [esi + 0xc], edi
        R.m.w32(((R.esi + 0x10) | 0) >>> 0, (R.edi >>> 0)); // 8318a7: mov dword ptr [esi + 0x10], edi
        pc = 0x8318aa; continue;
      case 0x8318aa:
        R.push(0xffffffff); // 8318aa: push -1
        R.push(0x7d1); // 8318ac: push 0x7d1
        R.push((R.ebx >>> 0)); // 8318b1: push ebx
        R.push(0x15); // 8318b2: push 0x15
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 8318b4: lea ecx, [esp + 0x24]
        R.call(0x549f70, { n: 4, thisEcx: true, calleeClean: true }); // 8318b8: call 0x549f70
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x14) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 8318bd: mov ax, word ptr [esp + 0x14]
        R.m.w16(((R.esi + 0x1b) | 0) >>> 0, 0x7d1); // 8318c2: mov word ptr [esi + 0x1b], 0x7d1
        R.m.w16(((R.esi + 0x15) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 8318c8: mov word ptr [esi + 0x15], ax
        R.m.w8(((R.esi + 0x1d) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 8318cc: mov byte ptr [esi + 0x1d], bl
        R.m.w32(((R.esi + 0x26) | 0) >>> 0, (R.edi >>> 0)); // 8318cf: mov dword ptr [esi + 0x26], edi
        R.eax = ((R.ebx >>> 0)) | 0; // 8318d2: mov eax, ebx
        pc = 0x8318d4; continue;
      case 0x8318d4:
        R.ecx = (R.m.u32(((R.esp + 0x41c) | 0) >>> 0)) | 0; // 8318d4: mov ecx, dword ptr [esp + 0x41c]
        R.edi = (R.pop()) | 0; // 8318db: pop edi
        R.esi = (R.pop()) | 0; // 8318dc: pop esi
        R.ebx = (R.pop()) | 0; // 8318dd: pop ebx
        /* fs */ // 8318de: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x41c, 32)) | 0; // 8318e5: add esp, 0x41c
        return R.ret(0); // 8318eb: ret 
      default: throw new Error(`f_831650: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
