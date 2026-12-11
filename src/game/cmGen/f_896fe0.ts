// 0x896fe0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 8982b0=2c, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_896fe0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x896fe0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x896fe0:
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 896fe0: sub esp, 0x200
        R.push((R.ebx >>> 0)); // 896fe6: push ebx
        R.ebx = (R.m.u32(((R.esp + 0x208) | 0) >>> 0)) | 0; // 896fe7: mov ebx, dword ptr [esp + 0x208]
        R.push((R.ebp >>> 0)); // 896fee: push ebp
        R.push((R.edi >>> 0)); // 896fef: push edi
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 896ff0: test ebx, ebx
        R.edi = ((R.ecx >>> 0)) | 0; // 896ff2: mov edi, ecx
        if (!R.zf) { pc = 0x897060; continue; } // 896ff4: jne 0x897060
        pc = 0x896ff6; continue;
      case 0x896ff6:
        R.eax = (((R.esp + 0xc) | 0)) | 0; // 896ff6: lea eax, [esp + 0xc]
        R.ecx = (((R.esp + 0x10c) | 0)) | 0; // 896ffa: lea ecx, [esp + 0x10c]
        R.push((R.eax >>> 0)); // 897001: push eax
        R.push((R.ecx >>> 0)); // 897002: push ecx
        R.push((R.ebx >>> 0)); // 897003: push ebx
        R.push((R.ebx >>> 0)); // 897004: push ebx
        R.push(0xa8b908); // 897005: push 0xa8b908
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 89700a: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 89700f: add esp, 0x14
        R.edx = (((R.esp + 0xc) | 0)) | 0; // 897012: lea edx, [esp + 0xc]
        R.eax = (((R.esp + 0x10c) | 0)) | 0; // 897016: lea eax, [esp + 0x10c]
        R.push(0x3d5); // 89701d: push 0x3d5
        R.push((R.edx >>> 0)); // 897022: push edx
        R.push((R.eax >>> 0)); // 897023: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 897024: call 0x90d130
        R.push((R.eax >>> 0)); // 897029: push eax
        R.push(0x9870e8); // 89702a: push 0x9870e8
        R.push(0xae24d0); // 89702f: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 897034: call 0x944c9f
        R.push((R.ebx >>> 0)); // 897039: push ebx
        R.push(0xae24d0); // 89703a: push 0xae24d0
        R.push(0x9870e0); // 89703f: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 897044: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 897049: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 89704c: mov dword ptr [0xb67a34], ebx
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 897052: xor eax, eax
        R.edi = (R.pop()) | 0; // 897054: pop edi
        R.ebp = (R.pop()) | 0; // 897055: pop ebp
        R.ebx = (R.pop()) | 0; // 897056: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 897057: add esp, 0x200
        return R.ret(4); // 89705d: ret 0x10
      case 0x897060:
        R.ebp = (R.m.u32(((R.esp + 0x214) | 0) >>> 0)) | 0; // 897060: mov ebp, dword ptr [esp + 0x214]
        R.ecx = ((R.edi >>> 0)) | 0; // 897067: mov ecx, edi
        R.push((R.ebp >>> 0)); // 897069: push ebp
        R.push((R.ebx >>> 0)); // 89706a: push ebx
        R.call(0x8982b0, { n: 2, thisEcx: false, calleeClean: true }); // 89706b: call 0x8982b0
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 897070: cmp eax, -1
        if (!R.zf) { pc = 0x897083; continue; } // 897073: jne 0x897083
        pc = 0x897075; continue;
      case 0x897075:
        R.edi = (R.pop()) | 0; // 897075: pop edi
        R.ebp = (R.pop()) | 0; // 897076: pop ebp
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 897077: xor eax, eax
        R.ebx = (R.pop()) | 0; // 897079: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 89707a: add esp, 0x200
        return R.ret(4); // 897080: ret 0x10
      case 0x897083:
        R.ecx = (R.m.u32(((R.esp + 0x21c) | 0) >>> 0)) | 0; // 897083: mov ecx, dword ptr [esp + 0x21c]
        R.push((R.esi >>> 0)); // 89708a: push esi
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 89708b: test ecx, ecx
        if (!R.zf) { pc = 0x897147; continue; } // 89708d: jne 0x897147
        pc = 0x897093; continue;
      case 0x897093:
        R.ecx = (((R.m.u16(((0xb77c7a) | 0) >>> 0)) << 16 >> 16)) | 0; // 897093: movsx ecx, word ptr [0xb77c7a]
        R.ecx = (((R.ecx + R.ecx * 2) | 0)) | 0; // 89709a: lea ecx, [ecx + ecx*2]
        R.ecx = (R.shl((R.ecx >>> 0), 0x8, 32)) | 0; // 89709d: shl ecx, 8
        R.edx = (R.m.u32(((R.ecx + 0xb74c26) | 0) >>> 0)) | 0; // 8970a0: mov edx, dword ptr [ecx + 0xb74c26]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 8970a6: test edx, edx
        if (R.zf) { pc = 0x897114; continue; } // 8970a8: je 0x897114
        pc = 0x8970aa; continue;
      case 0x8970aa:
        R.ecx = (R.m.u32(((R.esp + 0x21c) | 0) >>> 0)) | 0; // 8970aa: mov ecx, dword ptr [esp + 0x21c]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 8970b1: test ecx, ecx
        if (R.zf) { pc = 0x897114; continue; } // 8970b3: je 0x897114
        pc = 0x8970b5; continue;
      case 0x8970b5:
        R.ecx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 8970b5: mov ecx, dword ptr [0xae2364]
        R.esi = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 8970bb: mov esi, dword ptr [edx]
        R.ecx = (R.sub((R.ecx >>> 0), (R.esi >>> 0), 32)) | 0; // 8970bd: sub ecx, esi
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 8970bf: dec ecx
        if (R.sf) { pc = 0x897114; continue; } // 8970c0: js 0x897114
        pc = 0x8970c2; continue;
      case 0x8970c2:
        R.sub((R.ecx >>> 0), 0x10, 32); // 8970c2: cmp ecx, 0x10
        if (!R.cL) { pc = 0x897114; continue; } // 8970c5: jge 0x897114
        pc = 0x8970c7; continue;
      case 0x8970c7:
        R.edx = (((R.ecx + R.ecx * 2) | 0)) | 0; // 8970c7: lea edx, [ecx + ecx*2]
        R.edx = (R.shl((R.edx >>> 0), 0x3, 32)) | 0; // 8970ca: shl edx, 3
        R.edx = (R.sub((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 8970cd: sub edx, ecx
        R.ecx = (R.m.u32(((R.edi + R.edx * 4 + 0x38) | 0) >>> 0)) | 0; // 8970cf: mov ecx, dword ptr [edi + edx*4 + 0x38]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 8970d3: test ecx, ecx
        R.esi = (((R.edi + R.edx * 4) | 0)) | 0; // 8970d5: lea esi, [edi + edx*4]
        if (!R.zf) { pc = 0x8970e0; continue; } // 8970d8: jne 0x8970e0
        pc = 0x8970da; continue;
      case 0x8970da:
        R.m.w8(((R.edi + 0x5f0) | 0) >>> 0, R.incdec(R.m.u8(((R.edi + 0x5f0) | 0) >>> 0), 1, 8)); // 8970da: inc byte ptr [edi + 0x5f0]
        pc = 0x8970e0; continue;
      case 0x8970e0:
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 8970e0: lea ecx, [eax + eax*8]
        R.m.w32(((R.esi + 0x30) | 0) >>> 0, (R.ebx >>> 0)); // 8970e3: mov dword ptr [esi + 0x30], ebx
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 8970e6: shl ecx, 4
        R.m.w32(((R.esi + 0x34) | 0) >>> 0, (R.ebp >>> 0)); // 8970e9: mov dword ptr [esi + 0x34], ebp
        R.m.w32(((R.esi + 0x38) | 0) >>> 0, 0x1); // 8970ec: mov dword ptr [esi + 0x38], 1
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8970f3: add ecx, eax
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 8970f5: xor edx, edx
        R.esi = (R.add((R.esi >>> 0), 0x3c, 32)) | 0; // 8970f7: add esi, 0x3c
        pc = 0x8970fa; continue;
      case 0x8970fa:
        R.ebx = (R.m.u32(((R.edi + 0x601) | 0) >>> 0)) | 0; // 8970fa: mov ebx, dword ptr [edi + 0x601]
        R.esi = (R.add((R.esi >>> 0), 0x4, 32)) | 0; // 897100: add esi, 4
        R.ebx = (R.add((R.ebx >>> 0), (R.edx >>> 0), 32)) | 0; // 897103: add ebx, edx
        R.edx = (R.add((R.edx >>> 0), 0x4, 32)) | 0; // 897105: add edx, 4
        R.sub((R.edx >>> 0), 0x50, 32); // 897108: cmp edx, 0x50
        R.ebx = (R.m.u32(((R.ebx + R.ecx + 0x2) | 0) >>> 0)) | 0; // 89710b: mov ebx, dword ptr [ebx + ecx + 2]
        R.m.w32(((R.esi + -0x4) | 0) >>> 0, (R.ebx >>> 0)); // 89710f: mov dword ptr [esi - 4], ebx
        if (R.cL) { pc = 0x8970fa; continue; } // 897112: jl 0x8970fa
        pc = 0x897114; continue;
      case 0x897114:
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 897114: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 897117: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 89711a: add ecx, eax
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 89711c: xor eax, eax
        R.edx = (R.logic((R.edx >>> 0) | 0xffffffff, 32)) | 0; // 89711e: or edx, 0xffffffff
        pc = 0x897121; continue;
      case 0x897121:
        R.esi = (R.m.u32(((R.edi + 0x601) | 0) >>> 0)) | 0; // 897121: mov esi, dword ptr [edi + 0x601]
        R.esi = (R.add((R.esi >>> 0), (R.eax >>> 0), 32)) | 0; // 897127: add esi, eax
        R.eax = (R.add((R.eax >>> 0), 0x4, 32)) | 0; // 897129: add eax, 4
        R.sub((R.eax >>> 0), 0x50, 32); // 89712c: cmp eax, 0x50
        R.m.w32(((R.esi + R.ecx + 0x2) | 0) >>> 0, (R.edx >>> 0)); // 89712f: mov dword ptr [esi + ecx + 2], edx
        if (R.cL) { pc = 0x897121; continue; } // 897133: jl 0x897121
        pc = 0x897135; continue;
      case 0x897135:
        R.esi = (R.pop()) | 0; // 897135: pop esi
        R.edi = (R.pop()) | 0; // 897136: pop edi
        R.ebp = (R.pop()) | 0; // 897137: pop ebp
        R.eax = (0x1) | 0; // 897138: mov eax, 1
        R.ebx = (R.pop()) | 0; // 89713d: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 89713e: add esp, 0x200
        return R.ret(4); // 897144: ret 0x10
      case 0x897147:
        R.ecx = (R.m.u32(((R.esp + 0x21c) | 0) >>> 0)) | 0; // 897147: mov ecx, dword ptr [esp + 0x21c]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 89714e: test ecx, ecx
        if (R.zf) { pc = 0x8971f4; continue; } // 897150: je 0x8971f4
        pc = 0x897156; continue;
      case 0x897156:
        R.ecx = (((R.m.u16(((0xb77c7a) | 0) >>> 0)) << 16 >> 16)) | 0; // 897156: movsx ecx, word ptr [0xb77c7a]
        R.ecx = (((R.ecx + R.ecx * 2) | 0)) | 0; // 89715d: lea ecx, [ecx + ecx*2]
        R.ecx = (R.shl((R.ecx >>> 0), 0x8, 32)) | 0; // 897160: shl ecx, 8
        R.edx = (R.m.u32(((R.ecx + 0xb74c26) | 0) >>> 0)) | 0; // 897163: mov edx, dword ptr [ecx + 0xb74c26]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 897169: test edx, edx
        if (R.zf) { pc = 0x89722f; continue; } // 89716b: je 0x89722f
        pc = 0x897171; continue;
      case 0x897171:
        R.ecx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 897171: mov ecx, dword ptr [0xae2364]
        R.esi = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 897177: mov esi, dword ptr [edx]
        R.ecx = (R.sub((R.ecx >>> 0), (R.esi >>> 0), 32)) | 0; // 897179: sub ecx, esi
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 89717b: dec ecx
        if (R.sf) { pc = 0x89722f; continue; } // 89717c: js 0x89722f
        pc = 0x897182; continue;
      case 0x897182:
        R.sub((R.ecx >>> 0), 0x10, 32); // 897182: cmp ecx, 0x10
        if (!R.cL) { pc = 0x89722f; continue; } // 897185: jge 0x89722f
        pc = 0x89718b; continue;
      case 0x89718b:
        R.edx = (((R.ecx + R.ecx * 2) | 0)) | 0; // 89718b: lea edx, [ecx + ecx*2]
        R.edx = (R.shl((R.edx >>> 0), 0x3, 32)) | 0; // 89718e: shl edx, 3
        R.edx = (R.sub((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 897191: sub edx, ecx
        R.ecx = (R.m.u32(((R.edi + R.edx * 4 + 0x38) | 0) >>> 0)) | 0; // 897193: mov ecx, dword ptr [edi + edx*4 + 0x38]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 897197: test ecx, ecx
        R.esi = (((R.edi + R.edx * 4) | 0)) | 0; // 897199: lea esi, [edi + edx*4]
        if (R.zf) { pc = 0x8971ce; continue; } // 89719c: je 0x8971ce
        pc = 0x89719e; continue;
      case 0x89719e:
        R.sub(R.m.u32(((R.esi + 0x30) | 0) >>> 0), (R.ebx >>> 0), 32); // 89719e: cmp dword ptr [esi + 0x30], ebx
        if (!R.zf) { pc = 0x8971ce; continue; } // 8971a1: jne 0x8971ce
        pc = 0x8971a3; continue;
      case 0x8971a3:
        R.sub(R.m.u32(((R.esi + 0x34) | 0) >>> 0), (R.ebp >>> 0), 32); // 8971a3: cmp dword ptr [esi + 0x34], ebp
        if (!R.zf) { pc = 0x8971ce; continue; } // 8971a6: jne 0x8971ce
        pc = 0x8971a8; continue;
      case 0x8971a8:
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 8971a8: lea ecx, [eax + eax*8]
        R.edx = (((R.esi + 0x3c) | 0)) | 0; // 8971ab: lea edx, [esi + 0x3c]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 8971ae: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8971b1: add ecx, eax
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8971b3: xor eax, eax
        pc = 0x8971b5; continue;
      case 0x8971b5:
        R.ebx = (R.m.u32(((R.edi + 0x601) | 0) >>> 0)) | 0; // 8971b5: mov ebx, dword ptr [edi + 0x601]
        R.ebp = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 8971bb: mov ebp, dword ptr [edx]
        R.ebx = (R.add((R.ebx >>> 0), (R.eax >>> 0), 32)) | 0; // 8971bd: add ebx, eax
        R.eax = (R.add((R.eax >>> 0), 0x4, 32)) | 0; // 8971bf: add eax, 4
        R.edx = (R.add((R.edx >>> 0), 0x4, 32)) | 0; // 8971c2: add edx, 4
        R.sub((R.eax >>> 0), 0x50, 32); // 8971c5: cmp eax, 0x50
        R.m.w32(((R.ebx + R.ecx + 0x2) | 0) >>> 0, (R.ebp >>> 0)); // 8971c8: mov dword ptr [ebx + ecx + 2], ebp
        if (R.cL) { pc = 0x8971b5; continue; } // 8971cc: jl 0x8971b5
        pc = 0x8971ce; continue;
      case 0x8971ce:
        R.eax = (R.m.u32(((R.esi + 0x38) | 0) >>> 0)) | 0; // 8971ce: mov eax, dword ptr [esi + 0x38]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8971d1: test eax, eax
        if (R.zf) { pc = 0x8971db; continue; } // 8971d3: je 0x8971db
        pc = 0x8971d5; continue;
      case 0x8971d5:
        R.m.w8(((R.edi + 0x5f0) | 0) >>> 0, R.incdec(R.m.u8(((R.edi + 0x5f0) | 0) >>> 0), -1, 8)); // 8971d5: dec byte ptr [edi + 0x5f0]
        pc = 0x8971db; continue;
      case 0x8971db:
        R.m.w32(((R.esi + 0x38) | 0) >>> 0, 0x0); // 8971db: mov dword ptr [esi + 0x38], 0
        R.esi = (R.pop()) | 0; // 8971e2: pop esi
        R.edi = (R.pop()) | 0; // 8971e3: pop edi
        R.ebp = (R.pop()) | 0; // 8971e4: pop ebp
        R.eax = (0x1) | 0; // 8971e5: mov eax, 1
        R.ebx = (R.pop()) | 0; // 8971ea: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 8971eb: add esp, 0x200
        return R.ret(4); // 8971f1: ret 0x10
      case 0x8971f4:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x5f0) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8971f4: mov al, byte ptr [edi + 0x5f0]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 8971fa: test al, al
        if (R.zf) { pc = 0x89722f; continue; } // 8971fc: je 0x89722f
        pc = 0x8971fe; continue;
      case 0x8971fe:
        R.eax = (((R.edi + 0x38) | 0)) | 0; // 8971fe: lea eax, [edi + 0x38]
        R.ecx = (0x10) | 0; // 897201: mov ecx, 0x10
        pc = 0x897206; continue;
      case 0x897206:
        R.sub(R.m.u32(((R.eax) | 0) >>> 0), 0x0, 32); // 897206: cmp dword ptr [eax], 0
        if (R.zf) { pc = 0x897229; continue; } // 897209: je 0x897229
        pc = 0x89720b; continue;
      case 0x89720b:
        R.sub(R.m.u32(((R.eax + -0x8) | 0) >>> 0), (R.ebx >>> 0), 32); // 89720b: cmp dword ptr [eax - 8], ebx
        if (!R.zf) { pc = 0x897229; continue; } // 89720e: jne 0x897229
        pc = 0x897210; continue;
      case 0x897210:
        R.sub(R.m.u32(((R.eax + -0x4) | 0) >>> 0), (R.ebp >>> 0), 32); // 897210: cmp dword ptr [eax - 4], ebp
        if (!R.zf) { pc = 0x897229; continue; } // 897213: jne 0x897229
        pc = 0x897215; continue;
      case 0x897215:
        R.m.w32(((R.eax) | 0) >>> 0, 0x0); // 897215: mov dword ptr [eax], 0
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x5f0) | 0) >>> 0)) & 0xff) << 0)) | 0; // 89721b: mov dl, byte ptr [edi + 0x5f0]
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), -1, 8)) & 0xff) << 0)) | 0; // 897221: dec dl
        R.m.w8(((R.edi + 0x5f0) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 897223: mov byte ptr [edi + 0x5f0], dl
        pc = 0x897229; continue;
      case 0x897229:
        R.eax = (R.add((R.eax >>> 0), 0x5c, 32)) | 0; // 897229: add eax, 0x5c
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 89722c: dec ecx
        if (!R.zf) { pc = 0x897206; continue; } // 89722d: jne 0x897206
        pc = 0x89722f; continue;
      case 0x89722f:
        R.esi = (R.pop()) | 0; // 89722f: pop esi
        R.edi = (R.pop()) | 0; // 897230: pop edi
        R.ebp = (R.pop()) | 0; // 897231: pop ebp
        R.eax = (0x1) | 0; // 897232: mov eax, 1
        R.ebx = (R.pop()) | 0; // 897237: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 897238: add esp, 0x200
        return R.ret(4); // 89723e: ret 0x10
      default: throw new Error(`f_896fe0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
