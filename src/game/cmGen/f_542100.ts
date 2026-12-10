// 0x542100 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 66f4e0=5, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_542100(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x542100;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x542100:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 542100: mov eax, dword ptr [esp + 0x10]
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 542104: sub esp, 0x200
        R.sub((R.eax >>> 0), 0x47, 32); // 54210a: cmp eax, 0x47
        if (!R.cL) { pc = 0x54217b; continue; } // 54210d: jge 0x54217b
        pc = 0x54210f; continue;
      case 0x54210f:
        R.eax = (((R.esp) | 0)) | 0; // 54210f: lea eax, [esp]
        R.ecx = (((R.esp + 0x100) | 0)) | 0; // 542113: lea ecx, [esp + 0x100]
        R.push((R.eax >>> 0)); // 54211a: push eax
        R.push((R.ecx >>> 0)); // 54211b: push ecx
        R.push(0x0); // 54211c: push 0
        R.push(0x0); // 54211e: push 0
        R.push(0x9b5ac8); // 542120: push 0x9b5ac8
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 542125: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 54212a: add esp, 0x14
        R.edx = (((R.esp) | 0)) | 0; // 54212d: lea edx, [esp]
        R.eax = (((R.esp + 0x100) | 0)) | 0; // 542131: lea eax, [esp + 0x100]
        R.push(0x460f); // 542138: push 0x460f
        R.push((R.edx >>> 0)); // 54213d: push edx
        R.push((R.eax >>> 0)); // 54213e: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 54213f: call 0x90d130
        R.push((R.eax >>> 0)); // 542144: push eax
        R.push(0x9870e8); // 542145: push 0x9870e8
        R.push(0xae24d0); // 54214a: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 54214f: call 0x944c9f
        R.push(0x0); // 542154: push 0
        R.push(0xae24d0); // 542156: push 0xae24d0
        R.push(0x9870e0); // 54215b: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 542160: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 542165: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 542168: mov dword ptr [0xb67a34], 0
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 542172: xor eax, eax
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 542174: add esp, 0x200
        return R.ret(0); // 54217a: ret 
      case 0x54217b:
        R.eax = (((R.m.u8(((R.esp + 0x214) | 0) >>> 0)) << 24 >> 24)) | 0; // 54217b: movsx eax, byte ptr [esp + 0x214]
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 542183: dec eax
        R.push((R.ebx >>> 0)); // 542184: push ebx
        R.push((R.esi >>> 0)); // 542185: push esi
        R.sub((R.eax >>> 0), 0x3, 32); // 542186: cmp eax, 3
        R.push((R.edi >>> 0)); // 542189: push edi
        if (!R.cBE) { pc = 0x542713; continue; } // 54218a: ja 0x542713
        pc = 0x542190; continue;
      case 0x542190:
        pc = [0x54243d, 0x54230c, 0x542197, 0x5425b2][R.eax >>> 0]; continue; // 542190: jmp dword ptr [eax*4 + 0x542724]
      case 0x542197:
        R.esi = (R.m.u32(((R.esp + 0x210) | 0) >>> 0)) | 0; // 542197: mov esi, dword ptr [esp + 0x210]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 54219e: test esi, esi
        if (!R.zf) { pc = 0x54222d; continue; } // 5421a0: jne 0x54222d
        pc = 0x5421a6; continue;
      case 0x5421a6:
        R.ecx = (((R.esp + 0x10c) | 0)) | 0; // 5421a6: lea ecx, [esp + 0x10c]
        R.edx = (((R.esp + 0xc) | 0)) | 0; // 5421ad: lea edx, [esp + 0xc]
        R.push((R.ecx >>> 0)); // 5421b1: push ecx
        R.push((R.edx >>> 0)); // 5421b2: push edx
        R.push((R.esi >>> 0)); // 5421b3: push esi
        R.push((R.esi >>> 0)); // 5421b4: push esi
        R.push(0x9b5ac8); // 5421b5: push 0x9b5ac8
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5421ba: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5421bf: add esp, 0x14
        R.eax = (((R.esp + 0x10c) | 0)) | 0; // 5421c2: lea eax, [esp + 0x10c]
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 5421c9: lea ecx, [esp + 0xc]
        R.push(0x349f); // 5421cd: push 0x349f
        R.push((R.eax >>> 0)); // 5421d2: push eax
        R.push((R.ecx >>> 0)); // 5421d3: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5421d4: call 0x90d130
        R.push((R.eax >>> 0)); // 5421d9: push eax
        R.push(0x9870e8); // 5421da: push 0x9870e8
        R.push(0xae24d0); // 5421df: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5421e4: call 0x944c9f
        R.push((R.esi >>> 0)); // 5421e9: push esi
        R.push(0xae24d0); // 5421ea: push 0xae24d0
        R.push(0x9870e0); // 5421ef: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 5421f4: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5421f9: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.esi >>> 0)); // 5421fc: mov dword ptr [0xb67a34], esi
        pc = 0x542202; continue;
      case 0x542202:
        R.eax = (R.m.u32(((R.esp + 0x214) | 0) >>> 0)) | 0; // 542202: mov eax, dword ptr [esp + 0x214]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 542209: test eax, eax
        if (R.zf) { pc = 0x5422d8; continue; } // 54220b: je 0x5422d8
        pc = 0x542211; continue;
      case 0x542211:
        R.eax = (((R.m.u8(((R.esi + 0x37) | 0) >>> 0)) << 24 >> 24)) | 0; // 542211: movsx eax, byte ptr [esi + 0x37]
        R.ecx = (R.m.u32(((R.esp + 0x218) | 0) >>> 0)) | 0; // 542215: mov ecx, dword ptr [esp + 0x218]
        R.esi = (R.add((R.esi >>> 0), 0x4, 32)) | 0; // 54221c: add esi, 4
        R.push((R.esi >>> 0)); // 54221f: push esi
        R.push((R.eax >>> 0)); // 542220: push eax
        R.push((R.eax >>> 0)); // 542221: push eax
        R.push(0x9b784c); // 542222: push 0x9b784c
        R.push((R.ecx >>> 0)); // 542227: push ecx
        pc = 0x54270b; continue; // 542228: jmp 0x54270b
      case 0x54222d:
        R.edx = (R.m.u32(((0xae2350) | 0) >>> 0)) | 0; // 54222d: mov edx, dword ptr [0xae2350]
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 542233: mov ecx, dword ptr [esi]
        R.eax = (((R.edx + R.edx) | 0)) | 0; // 542235: lea eax, [edx + edx]
        R.edi = ((R.eax >>> 0)) | 0; // 542238: mov edi, eax
        R.eax = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 54223a: mov eax, dword ptr [0xae235c]
        R.ebx = ((R.eax >>> 0)) | 0; // 54223f: mov ebx, eax
        R.ebx = (R.sub((R.ebx >>> 0), (R.edi >>> 0), 32)) | 0; // 542241: sub ebx, edi
        R.sub((R.ecx >>> 0), (R.ebx >>> 0), 32); // 542243: cmp ecx, ebx
        if (R.cL) { pc = 0x542202; continue; } // 542245: jl 0x542202
        pc = 0x542247; continue;
      case 0x542247:
        R.edi = (R.m.u32(((R.esp + 0x214) | 0) >>> 0)) | 0; // 542247: mov edi, dword ptr [esp + 0x214]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 54224e: test edi, edi
        if (R.zf) { pc = 0x542289; continue; } // 542250: je 0x542289
        pc = 0x542252; continue;
      case 0x542252:
        R.eax = (R.m.u32(((R.esp + 0x224) | 0) >>> 0)) | 0; // 542252: mov eax, dword ptr [esp + 0x224]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 542259: test eax, eax
        R.eax = (((R.m.u8(((R.esi + 0x37) | 0) >>> 0)) << 24 >> 24)) | 0; // 54225b: movsx eax, byte ptr [esi + 0x37]
        if (R.zf) { pc = 0x542279; continue; } // 54225f: je 0x542279
        pc = 0x542261; continue;
      case 0x542261:
        R.ecx = (R.m.u32(((R.esp + 0x218) | 0) >>> 0)) | 0; // 542261: mov ecx, dword ptr [esp + 0x218]
        R.esi = (R.add((R.esi >>> 0), 0x4, 32)) | 0; // 542268: add esi, 4
        R.push((R.esi >>> 0)); // 54226b: push esi
        R.push((R.eax >>> 0)); // 54226c: push eax
        R.push((R.eax >>> 0)); // 54226d: push eax
        R.push(0x9b7830); // 54226e: push 0x9b7830
        R.push((R.ecx >>> 0)); // 542273: push ecx
        pc = 0x54270b; continue; // 542274: jmp 0x54270b
      case 0x542279:
        R.esi = (R.add((R.esi >>> 0), 0x4, 32)) | 0; // 542279: add esi, 4
        R.push((R.esi >>> 0)); // 54227c: push esi
        R.push((R.eax >>> 0)); // 54227d: push eax
        R.push((R.eax >>> 0)); // 54227e: push eax
        R.push(0x9b7814); // 54227f: push 0x9b7814
        pc = 0x542703; continue; // 542284: jmp 0x542703
      case 0x542289:
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 542289: sub eax, edx
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 54228b: cmp ecx, eax
        if (R.cL) { pc = 0x5422d0; continue; } // 54228d: jl 0x5422d0
        pc = 0x54228f; continue;
      case 0x54228f:
        R.eax = (R.m.u32(((R.esi + 0x53) | 0) >>> 0)) | 0; // 54228f: mov eax, dword ptr [esi + 0x53]
        R.edx = (R.m.u32(((0xb74318) | 0) >>> 0)) | 0; // 542292: mov edx, dword ptr [0xb74318]
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 542298: mov ecx, dword ptr [eax]
        R.eax = (R.m.u32(((R.edx + 0x36) | 0) >>> 0)) | 0; // 54229a: mov eax, dword ptr [edx + 0x36]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + R.eax) | 0) >>> 0)) & 0xff) << 0)) | 0; // 54229d: mov dl, byte ptr [ecx + eax]
        R.eax = (((R.m.u8(((R.esi + 0x37) | 0) >>> 0)) << 24 >> 24)) | 0; // 5422a0: movsx eax, byte ptr [esi + 0x37]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 5422a4: test dl, dl
        if (R.zf) { pc = 0x5422c0; continue; } // 5422a6: je 0x5422c0
        pc = 0x5422a8; continue;
      case 0x5422a8:
        R.ecx = (R.m.u32(((R.esp + 0x218) | 0) >>> 0)) | 0; // 5422a8: mov ecx, dword ptr [esp + 0x218]
        R.esi = (R.add((R.esi >>> 0), 0x4, 32)) | 0; // 5422af: add esi, 4
        R.push((R.esi >>> 0)); // 5422b2: push esi
        R.push((R.eax >>> 0)); // 5422b3: push eax
        R.push((R.eax >>> 0)); // 5422b4: push eax
        R.push(0x9b77f0); // 5422b5: push 0x9b77f0
        R.push((R.ecx >>> 0)); // 5422ba: push ecx
        pc = 0x54270b; continue; // 5422bb: jmp 0x54270b
      case 0x5422c0:
        R.esi = (R.add((R.esi >>> 0), 0x4, 32)) | 0; // 5422c0: add esi, 4
        R.push((R.esi >>> 0)); // 5422c3: push esi
        R.push((R.eax >>> 0)); // 5422c4: push eax
        R.push((R.eax >>> 0)); // 5422c5: push eax
        R.push(0x9b77cc); // 5422c6: push 0x9b77cc
        pc = 0x542703; continue; // 5422cb: jmp 0x542703
      case 0x5422d0:
        R.edi = (((R.esi + 0x4) | 0)) | 0; // 5422d0: lea edi, [esi + 4]
        pc = 0x542579; continue; // 5422d3: jmp 0x542579
      case 0x5422d8:
        R.edi = (((R.esi + 0x4) | 0)) | 0; // 5422d8: lea edi, [esi + 4]
        pc = 0x5422db; continue;
      case 0x5422db:
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 5422db: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5422de: xor eax, eax
        R.str('repne scasb'); // 5422e0: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 5422e2: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 5422e4: sub edi, ecx
        R.eax = (0x1) | 0; // 5422e6: mov eax, 1
        R.edx = ((R.ecx >>> 0)) | 0; // 5422eb: mov edx, ecx
        R.esi = ((R.edi >>> 0)) | 0; // 5422ed: mov esi, edi
        R.edi = (R.m.u32(((R.esp + 0x218) | 0) >>> 0)) | 0; // 5422ef: mov edi, dword ptr [esp + 0x218]
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 5422f6: shr ecx, 2
        R.str('rep movsd'); // 5422f9: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.edx >>> 0)) | 0; // 5422fb: mov ecx, edx
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 5422fd: and ecx, 3
        R.str('rep movsb'); // 542300: rep movsb byte ptr es:[edi], byte ptr [esi]
        R.edi = (R.pop()) | 0; // 542302: pop edi
        R.esi = (R.pop()) | 0; // 542303: pop esi
        R.ebx = (R.pop()) | 0; // 542304: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 542305: add esp, 0x200
        return R.ret(0); // 54230b: ret 
      case 0x54230c:
        R.esi = (R.m.u32(((R.esp + 0x210) | 0) >>> 0)) | 0; // 54230c: mov esi, dword ptr [esp + 0x210]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 542313: test esi, esi
        if (!R.zf) { pc = 0x5423a2; continue; } // 542315: jne 0x5423a2
        pc = 0x54231b; continue;
      case 0x54231b:
        R.eax = (((R.esp + 0x10c) | 0)) | 0; // 54231b: lea eax, [esp + 0x10c]
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 542322: lea ecx, [esp + 0xc]
        R.push((R.eax >>> 0)); // 542326: push eax
        R.push((R.ecx >>> 0)); // 542327: push ecx
        R.push((R.esi >>> 0)); // 542328: push esi
        R.push((R.esi >>> 0)); // 542329: push esi
        R.push(0x9b5ac8); // 54232a: push 0x9b5ac8
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 54232f: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 542334: add esp, 0x14
        R.edx = (((R.esp + 0x10c) | 0)) | 0; // 542337: lea edx, [esp + 0x10c]
        R.eax = (((R.esp + 0xc) | 0)) | 0; // 54233e: lea eax, [esp + 0xc]
        R.push(0x349f); // 542342: push 0x349f
        R.push((R.edx >>> 0)); // 542347: push edx
        R.push((R.eax >>> 0)); // 542348: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 542349: call 0x90d130
        R.push((R.eax >>> 0)); // 54234e: push eax
        R.push(0x9870e8); // 54234f: push 0x9870e8
        R.push(0xae24d0); // 542354: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 542359: call 0x944c9f
        R.push((R.esi >>> 0)); // 54235e: push esi
        R.push(0xae24d0); // 54235f: push 0xae24d0
        R.push(0x9870e0); // 542364: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 542369: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 54236e: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.esi >>> 0)); // 542371: mov dword ptr [0xb67a34], esi
        pc = 0x542377; continue;
      case 0x542377:
        R.eax = (R.m.u32(((R.esp + 0x214) | 0) >>> 0)) | 0; // 542377: mov eax, dword ptr [esp + 0x214]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 54237e: test eax, eax
        if (R.zf) { pc = 0x5425aa; continue; } // 542380: je 0x5425aa
        pc = 0x542386; continue;
      case 0x542386:
        R.eax = (((R.m.u8(((R.esi + 0x52) | 0) >>> 0)) << 24 >> 24)) | 0; // 542386: movsx eax, byte ptr [esi + 0x52]
        R.ecx = (R.m.u32(((R.esp + 0x218) | 0) >>> 0)) | 0; // 54238a: mov ecx, dword ptr [esp + 0x218]
        R.esi = (R.add((R.esi >>> 0), 0x38, 32)) | 0; // 542391: add esi, 0x38
        R.push((R.esi >>> 0)); // 542394: push esi
        R.push((R.eax >>> 0)); // 542395: push eax
        R.push((R.eax >>> 0)); // 542396: push eax
        R.push(0x9b77ac); // 542397: push 0x9b77ac
        R.push((R.ecx >>> 0)); // 54239c: push ecx
        pc = 0x54270b; continue; // 54239d: jmp 0x54270b
      case 0x5423a2:
        R.edx = (R.m.u32(((0xae2350) | 0) >>> 0)) | 0; // 5423a2: mov edx, dword ptr [0xae2350]
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5423a8: mov ecx, dword ptr [esi]
        R.eax = (((R.edx + R.edx) | 0)) | 0; // 5423aa: lea eax, [edx + edx]
        R.edi = ((R.eax >>> 0)) | 0; // 5423ad: mov edi, eax
        R.eax = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 5423af: mov eax, dword ptr [0xae235c]
        R.ebx = ((R.eax >>> 0)) | 0; // 5423b4: mov ebx, eax
        R.ebx = (R.sub((R.ebx >>> 0), (R.edi >>> 0), 32)) | 0; // 5423b6: sub ebx, edi
        R.sub((R.ecx >>> 0), (R.ebx >>> 0), 32); // 5423b8: cmp ecx, ebx
        if (R.cL) { pc = 0x542377; continue; } // 5423ba: jl 0x542377
        pc = 0x5423bc; continue;
      case 0x5423bc:
        R.edi = (R.m.u32(((R.esp + 0x214) | 0) >>> 0)) | 0; // 5423bc: mov edi, dword ptr [esp + 0x214]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 5423c3: test edi, edi
        if (R.zf) { pc = 0x5423f2; continue; } // 5423c5: je 0x5423f2
        pc = 0x5423c7; continue;
      case 0x5423c7:
        R.eax = (R.m.u32(((R.esp + 0x224) | 0) >>> 0)) | 0; // 5423c7: mov eax, dword ptr [esp + 0x224]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5423ce: test eax, eax
        R.eax = (((R.m.u8(((R.esi + 0x52) | 0) >>> 0)) << 24 >> 24)) | 0; // 5423d0: movsx eax, byte ptr [esi + 0x52]
        if (R.zf) { pc = 0x54251f; continue; } // 5423d4: je 0x54251f
        pc = 0x5423da; continue;
      case 0x5423da:
        R.ecx = (R.m.u32(((R.esp + 0x218) | 0) >>> 0)) | 0; // 5423da: mov ecx, dword ptr [esp + 0x218]
        R.esi = (R.add((R.esi >>> 0), 0x38, 32)) | 0; // 5423e1: add esi, 0x38
        R.push((R.esi >>> 0)); // 5423e4: push esi
        R.push((R.eax >>> 0)); // 5423e5: push eax
        R.push((R.eax >>> 0)); // 5423e6: push eax
        R.push(0x9b7830); // 5423e7: push 0x9b7830
        R.push((R.ecx >>> 0)); // 5423ec: push ecx
        pc = 0x54270b; continue; // 5423ed: jmp 0x54270b
      case 0x5423f2:
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 5423f2: sub eax, edx
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 5423f4: cmp ecx, eax
        if (R.cL) { pc = 0x542576; continue; } // 5423f6: jl 0x542576
        pc = 0x5423fc; continue;
      case 0x5423fc:
        R.eax = (R.m.u32(((R.esi + 0x53) | 0) >>> 0)) | 0; // 5423fc: mov eax, dword ptr [esi + 0x53]
        R.edx = (R.m.u32(((0xb74318) | 0) >>> 0)) | 0; // 5423ff: mov edx, dword ptr [0xb74318]
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 542405: mov ecx, dword ptr [eax]
        R.eax = (R.m.u32(((R.edx + 0x36) | 0) >>> 0)) | 0; // 542407: mov eax, dword ptr [edx + 0x36]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + R.eax) | 0) >>> 0)) & 0xff) << 0)) | 0; // 54240a: mov dl, byte ptr [ecx + eax]
        R.eax = (((R.m.u8(((R.esi + 0x52) | 0) >>> 0)) << 24 >> 24)) | 0; // 54240d: movsx eax, byte ptr [esi + 0x52]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 542411: test dl, dl
        if (R.zf) { pc = 0x54242d; continue; } // 542413: je 0x54242d
        pc = 0x542415; continue;
      case 0x542415:
        R.ecx = (R.m.u32(((R.esp + 0x218) | 0) >>> 0)) | 0; // 542415: mov ecx, dword ptr [esp + 0x218]
        R.esi = (R.add((R.esi >>> 0), 0x38, 32)) | 0; // 54241c: add esi, 0x38
        R.push((R.esi >>> 0)); // 54241f: push esi
        R.push((R.eax >>> 0)); // 542420: push eax
        R.push((R.eax >>> 0)); // 542421: push eax
        R.push(0x9b778c); // 542422: push 0x9b778c
        R.push((R.ecx >>> 0)); // 542427: push ecx
        pc = 0x54270b; continue; // 542428: jmp 0x54270b
      case 0x54242d:
        R.esi = (R.add((R.esi >>> 0), 0x38, 32)) | 0; // 54242d: add esi, 0x38
        R.push((R.esi >>> 0)); // 542430: push esi
        R.push((R.eax >>> 0)); // 542431: push eax
        R.push((R.eax >>> 0)); // 542432: push eax
        R.push(0x9b776c); // 542433: push 0x9b776c
        pc = 0x542703; continue; // 542438: jmp 0x542703
      case 0x54243d:
        R.esi = (R.m.u32(((R.esp + 0x210) | 0) >>> 0)) | 0; // 54243d: mov esi, dword ptr [esp + 0x210]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 542444: test esi, esi
        if (!R.zf) { pc = 0x5424d3; continue; } // 542446: jne 0x5424d3
        pc = 0x54244c; continue;
      case 0x54244c:
        R.eax = (((R.esp + 0x10c) | 0)) | 0; // 54244c: lea eax, [esp + 0x10c]
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 542453: lea ecx, [esp + 0xc]
        R.push((R.eax >>> 0)); // 542457: push eax
        R.push((R.ecx >>> 0)); // 542458: push ecx
        R.push((R.esi >>> 0)); // 542459: push esi
        R.push((R.esi >>> 0)); // 54245a: push esi
        R.push(0x9b5ac8); // 54245b: push 0x9b5ac8
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 542460: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 542465: add esp, 0x14
        R.edx = (((R.esp + 0x10c) | 0)) | 0; // 542468: lea edx, [esp + 0x10c]
        R.eax = (((R.esp + 0xc) | 0)) | 0; // 54246f: lea eax, [esp + 0xc]
        R.push(0x349f); // 542473: push 0x349f
        R.push((R.edx >>> 0)); // 542478: push edx
        R.push((R.eax >>> 0)); // 542479: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 54247a: call 0x90d130
        R.push((R.eax >>> 0)); // 54247f: push eax
        R.push(0x9870e8); // 542480: push 0x9870e8
        R.push(0xae24d0); // 542485: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 54248a: call 0x944c9f
        R.push((R.esi >>> 0)); // 54248f: push esi
        R.push(0xae24d0); // 542490: push 0xae24d0
        R.push(0x9870e0); // 542495: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 54249a: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 54249f: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.esi >>> 0)); // 5424a2: mov dword ptr [0xb67a34], esi
        pc = 0x5424a8; continue;
      case 0x5424a8:
        R.eax = (R.m.u32(((R.esp + 0x214) | 0) >>> 0)) | 0; // 5424a8: mov eax, dword ptr [esp + 0x214]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5424af: test eax, eax
        if (R.zf) { pc = 0x5425aa; continue; } // 5424b1: je 0x5425aa
        pc = 0x5424b7; continue;
      case 0x5424b7:
        R.eax = (((R.m.u8(((R.esi + 0x52) | 0) >>> 0)) << 24 >> 24)) | 0; // 5424b7: movsx eax, byte ptr [esi + 0x52]
        R.ecx = (R.m.u32(((R.esp + 0x218) | 0) >>> 0)) | 0; // 5424bb: mov ecx, dword ptr [esp + 0x218]
        R.esi = (R.add((R.esi >>> 0), 0x38, 32)) | 0; // 5424c2: add esi, 0x38
        R.push((R.esi >>> 0)); // 5424c5: push esi
        R.push((R.eax >>> 0)); // 5424c6: push eax
        R.push((R.eax >>> 0)); // 5424c7: push eax
        R.push(0x9b784c); // 5424c8: push 0x9b784c
        R.push((R.ecx >>> 0)); // 5424cd: push ecx
        pc = 0x54270b; continue; // 5424ce: jmp 0x54270b
      case 0x5424d3:
        R.edx = (R.m.u32(((0xae2350) | 0) >>> 0)) | 0; // 5424d3: mov edx, dword ptr [0xae2350]
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5424d9: mov ecx, dword ptr [esi]
        R.eax = (((R.edx + R.edx) | 0)) | 0; // 5424db: lea eax, [edx + edx]
        R.edi = ((R.eax >>> 0)) | 0; // 5424de: mov edi, eax
        R.eax = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 5424e0: mov eax, dword ptr [0xae235c]
        R.ebx = ((R.eax >>> 0)) | 0; // 5424e5: mov ebx, eax
        R.ebx = (R.sub((R.ebx >>> 0), (R.edi >>> 0), 32)) | 0; // 5424e7: sub ebx, edi
        R.sub((R.ecx >>> 0), (R.ebx >>> 0), 32); // 5424e9: cmp ecx, ebx
        if (R.cL) { pc = 0x5424a8; continue; } // 5424eb: jl 0x5424a8
        pc = 0x5424ed; continue;
      case 0x5424ed:
        R.edi = (R.m.u32(((R.esp + 0x214) | 0) >>> 0)) | 0; // 5424ed: mov edi, dword ptr [esp + 0x214]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 5424f4: test edi, edi
        if (R.zf) { pc = 0x54252f; continue; } // 5424f6: je 0x54252f
        pc = 0x5424f8; continue;
      case 0x5424f8:
        R.eax = (R.m.u32(((R.esp + 0x224) | 0) >>> 0)) | 0; // 5424f8: mov eax, dword ptr [esp + 0x224]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5424ff: test eax, eax
        R.eax = (((R.m.u8(((R.esi + 0x52) | 0) >>> 0)) << 24 >> 24)) | 0; // 542501: movsx eax, byte ptr [esi + 0x52]
        if (R.zf) { pc = 0x54251f; continue; } // 542505: je 0x54251f
        pc = 0x542507; continue;
      case 0x542507:
        R.ecx = (R.m.u32(((R.esp + 0x218) | 0) >>> 0)) | 0; // 542507: mov ecx, dword ptr [esp + 0x218]
        R.esi = (R.add((R.esi >>> 0), 0x38, 32)) | 0; // 54250e: add esi, 0x38
        R.push((R.esi >>> 0)); // 542511: push esi
        R.push((R.eax >>> 0)); // 542512: push eax
        R.push((R.eax >>> 0)); // 542513: push eax
        R.push(0x9b7830); // 542514: push 0x9b7830
        R.push((R.ecx >>> 0)); // 542519: push ecx
        pc = 0x54270b; continue; // 54251a: jmp 0x54270b
      case 0x54251f:
        R.esi = (R.add((R.esi >>> 0), 0x38, 32)) | 0; // 54251f: add esi, 0x38
        R.push((R.esi >>> 0)); // 542522: push esi
        R.push((R.eax >>> 0)); // 542523: push eax
        R.push((R.eax >>> 0)); // 542524: push eax
        R.push(0x9b7814); // 542525: push 0x9b7814
        pc = 0x542703; continue; // 54252a: jmp 0x542703
      case 0x54252f:
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 54252f: sub eax, edx
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 542531: cmp ecx, eax
        if (R.cL) { pc = 0x542576; continue; } // 542533: jl 0x542576
        pc = 0x542535; continue;
      case 0x542535:
        R.eax = (R.m.u32(((R.esi + 0x53) | 0) >>> 0)) | 0; // 542535: mov eax, dword ptr [esi + 0x53]
        R.edx = (R.m.u32(((0xb74318) | 0) >>> 0)) | 0; // 542538: mov edx, dword ptr [0xb74318]
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 54253e: mov ecx, dword ptr [eax]
        R.eax = (R.m.u32(((R.edx + 0x36) | 0) >>> 0)) | 0; // 542540: mov eax, dword ptr [edx + 0x36]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + R.eax) | 0) >>> 0)) & 0xff) << 0)) | 0; // 542543: mov dl, byte ptr [ecx + eax]
        R.eax = (((R.m.u8(((R.esi + 0x52) | 0) >>> 0)) << 24 >> 24)) | 0; // 542546: movsx eax, byte ptr [esi + 0x52]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 54254a: test dl, dl
        if (R.zf) { pc = 0x542566; continue; } // 54254c: je 0x542566
        pc = 0x54254e; continue;
      case 0x54254e:
        R.ecx = (R.m.u32(((R.esp + 0x218) | 0) >>> 0)) | 0; // 54254e: mov ecx, dword ptr [esp + 0x218]
        R.esi = (R.add((R.esi >>> 0), 0x38, 32)) | 0; // 542555: add esi, 0x38
        R.push((R.esi >>> 0)); // 542558: push esi
        R.push((R.eax >>> 0)); // 542559: push eax
        R.push((R.eax >>> 0)); // 54255a: push eax
        R.push(0x9b7750); // 54255b: push 0x9b7750
        R.push((R.ecx >>> 0)); // 542560: push ecx
        pc = 0x54270b; continue; // 542561: jmp 0x54270b
      case 0x542566:
        R.esi = (R.add((R.esi >>> 0), 0x38, 32)) | 0; // 542566: add esi, 0x38
        R.push((R.esi >>> 0)); // 542569: push esi
        R.push((R.eax >>> 0)); // 54256a: push eax
        R.push((R.eax >>> 0)); // 54256b: push eax
        R.push(0x9b7734); // 54256c: push 0x9b7734
        pc = 0x542703; continue; // 542571: jmp 0x542703
      case 0x542576:
        R.edi = (((R.esi + 0x38) | 0)) | 0; // 542576: lea edi, [esi + 0x38]
        pc = 0x542579; continue;
      case 0x542579:
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 542579: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 54257c: xor eax, eax
        R.str('repne scasb'); // 54257e: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 542580: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 542582: sub edi, ecx
        R.eax = ((R.ecx >>> 0)) | 0; // 542584: mov eax, ecx
        R.esi = ((R.edi >>> 0)) | 0; // 542586: mov esi, edi
        R.edi = (R.m.u32(((R.esp + 0x218) | 0) >>> 0)) | 0; // 542588: mov edi, dword ptr [esp + 0x218]
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 54258f: shr ecx, 2
        R.str('rep movsd'); // 542592: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.eax >>> 0)) | 0; // 542594: mov ecx, eax
        R.eax = (0x1) | 0; // 542596: mov eax, 1
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 54259b: and ecx, 3
        R.str('rep movsb'); // 54259e: rep movsb byte ptr es:[edi], byte ptr [esi]
        R.edi = (R.pop()) | 0; // 5425a0: pop edi
        R.esi = (R.pop()) | 0; // 5425a1: pop esi
        R.ebx = (R.pop()) | 0; // 5425a2: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 5425a3: add esp, 0x200
        return R.ret(0); // 5425a9: ret 
      case 0x5425aa:
        R.edi = (((R.esi + 0x38) | 0)) | 0; // 5425aa: lea edi, [esi + 0x38]
        pc = 0x5422db; continue; // 5425ad: jmp 0x5422db
      case 0x5425b2:
        R.esi = (R.m.u32(((R.esp + 0x210) | 0) >>> 0)) | 0; // 5425b2: mov esi, dword ptr [esp + 0x210]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 5425b9: test esi, esi
        if (!R.zf) { pc = 0x542648; continue; } // 5425bb: jne 0x542648
        pc = 0x5425c1; continue;
      case 0x5425c1:
        R.eax = (((R.esp + 0x10c) | 0)) | 0; // 5425c1: lea eax, [esp + 0x10c]
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 5425c8: lea ecx, [esp + 0xc]
        R.push((R.eax >>> 0)); // 5425cc: push eax
        R.push((R.ecx >>> 0)); // 5425cd: push ecx
        R.push((R.esi >>> 0)); // 5425ce: push esi
        R.push((R.esi >>> 0)); // 5425cf: push esi
        R.push(0x9b5ac8); // 5425d0: push 0x9b5ac8
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5425d5: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5425da: add esp, 0x14
        R.edx = (((R.esp + 0x10c) | 0)) | 0; // 5425dd: lea edx, [esp + 0x10c]
        R.eax = (((R.esp + 0xc) | 0)) | 0; // 5425e4: lea eax, [esp + 0xc]
        R.push(0x349f); // 5425e8: push 0x349f
        R.push((R.edx >>> 0)); // 5425ed: push edx
        R.push((R.eax >>> 0)); // 5425ee: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5425ef: call 0x90d130
        R.push((R.eax >>> 0)); // 5425f4: push eax
        R.push(0x9870e8); // 5425f5: push 0x9870e8
        R.push(0xae24d0); // 5425fa: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5425ff: call 0x944c9f
        R.push((R.esi >>> 0)); // 542604: push esi
        R.push(0xae24d0); // 542605: push 0xae24d0
        R.push(0x9870e0); // 54260a: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 54260f: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 542614: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.esi >>> 0)); // 542617: mov dword ptr [0xb67a34], esi
        pc = 0x54261d; continue;
      case 0x54261d:
        R.eax = (R.m.u32(((R.esp + 0x214) | 0) >>> 0)) | 0; // 54261d: mov eax, dword ptr [esp + 0x214]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 542624: test eax, eax
        R.eax = (((R.m.u8(((R.esi + 0x52) | 0) >>> 0)) << 24 >> 24)) | 0; // 542626: movsx eax, byte ptr [esi + 0x52]
        if (R.zf) { pc = 0x5426f8; continue; } // 54262a: je 0x5426f8
        pc = 0x542630; continue;
      case 0x542630:
        R.ecx = (R.m.u32(((R.esp + 0x218) | 0) >>> 0)) | 0; // 542630: mov ecx, dword ptr [esp + 0x218]
        R.esi = (R.add((R.esi >>> 0), 0x38, 32)) | 0; // 542637: add esi, 0x38
        R.push((R.esi >>> 0)); // 54263a: push esi
        R.push((R.eax >>> 0)); // 54263b: push eax
        R.push((R.eax >>> 0)); // 54263c: push eax
        R.push(0x9b770c); // 54263d: push 0x9b770c
        R.push((R.ecx >>> 0)); // 542642: push ecx
        pc = 0x54270b; continue; // 542643: jmp 0x54270b
      case 0x542648:
        R.edx = (R.m.u32(((0xae2350) | 0) >>> 0)) | 0; // 542648: mov edx, dword ptr [0xae2350]
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 54264e: mov ecx, dword ptr [esi]
        R.eax = (((R.edx + R.edx) | 0)) | 0; // 542650: lea eax, [edx + edx]
        R.edi = ((R.eax >>> 0)) | 0; // 542653: mov edi, eax
        R.eax = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 542655: mov eax, dword ptr [0xae235c]
        R.ebx = ((R.eax >>> 0)) | 0; // 54265a: mov ebx, eax
        R.ebx = (R.sub((R.ebx >>> 0), (R.edi >>> 0), 32)) | 0; // 54265c: sub ebx, edi
        R.sub((R.ecx >>> 0), (R.ebx >>> 0), 32); // 54265e: cmp ecx, ebx
        if (R.cL) { pc = 0x54261d; continue; } // 542660: jl 0x54261d
        pc = 0x542662; continue;
      case 0x542662:
        R.edi = (R.m.u32(((R.esp + 0x214) | 0) >>> 0)) | 0; // 542662: mov edi, dword ptr [esp + 0x214]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 542669: test edi, edi
        if (R.zf) { pc = 0x54269e; continue; } // 54266b: je 0x54269e
        pc = 0x54266d; continue;
      case 0x54266d:
        R.eax = (R.m.u32(((R.esp + 0x224) | 0) >>> 0)) | 0; // 54266d: mov eax, dword ptr [esp + 0x224]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 542674: test eax, eax
        R.eax = (((R.m.u8(((R.esi + 0x52) | 0) >>> 0)) << 24 >> 24)) | 0; // 542676: movsx eax, byte ptr [esi + 0x52]
        if (R.zf) { pc = 0x542691; continue; } // 54267a: je 0x542691
        pc = 0x54267c; continue;
      case 0x54267c:
        R.ecx = (R.m.u32(((R.esp + 0x218) | 0) >>> 0)) | 0; // 54267c: mov ecx, dword ptr [esp + 0x218]
        R.esi = (R.add((R.esi >>> 0), 0x38, 32)) | 0; // 542683: add esi, 0x38
        R.push((R.esi >>> 0)); // 542686: push esi
        R.push((R.eax >>> 0)); // 542687: push eax
        R.push((R.eax >>> 0)); // 542688: push eax
        R.push(0x9b76e8); // 542689: push 0x9b76e8
        R.push((R.ecx >>> 0)); // 54268e: push ecx
        pc = 0x54270b; continue; // 54268f: jmp 0x54270b
      case 0x542691:
        R.esi = (R.add((R.esi >>> 0), 0x38, 32)) | 0; // 542691: add esi, 0x38
        R.push((R.esi >>> 0)); // 542694: push esi
        R.push((R.eax >>> 0)); // 542695: push eax
        R.push((R.eax >>> 0)); // 542696: push eax
        R.push(0x9b76c8); // 542697: push 0x9b76c8
        pc = 0x542703; continue; // 54269c: jmp 0x542703
      case 0x54269e:
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 54269e: sub eax, edx
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 5426a0: cmp ecx, eax
        if (R.cL) { pc = 0x5426df; continue; } // 5426a2: jl 0x5426df
        pc = 0x5426a4; continue;
      case 0x5426a4:
        R.eax = (R.m.u32(((R.esi + 0x53) | 0) >>> 0)) | 0; // 5426a4: mov eax, dword ptr [esi + 0x53]
        R.edx = (R.m.u32(((0xb74318) | 0) >>> 0)) | 0; // 5426a7: mov edx, dword ptr [0xb74318]
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5426ad: mov ecx, dword ptr [eax]
        R.eax = (R.m.u32(((R.edx + 0x36) | 0) >>> 0)) | 0; // 5426af: mov eax, dword ptr [edx + 0x36]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + R.eax) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5426b2: mov dl, byte ptr [ecx + eax]
        R.eax = (((R.m.u8(((R.esi + 0x52) | 0) >>> 0)) << 24 >> 24)) | 0; // 5426b5: movsx eax, byte ptr [esi + 0x52]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 5426b9: test dl, dl
        if (R.zf) { pc = 0x5426d2; continue; } // 5426bb: je 0x5426d2
        pc = 0x5426bd; continue;
      case 0x5426bd:
        R.ecx = (R.m.u32(((R.esp + 0x218) | 0) >>> 0)) | 0; // 5426bd: mov ecx, dword ptr [esp + 0x218]
        R.esi = (R.add((R.esi >>> 0), 0x38, 32)) | 0; // 5426c4: add esi, 0x38
        R.push((R.esi >>> 0)); // 5426c7: push esi
        R.push((R.eax >>> 0)); // 5426c8: push eax
        R.push((R.eax >>> 0)); // 5426c9: push eax
        R.push(0x9b76a0); // 5426ca: push 0x9b76a0
        R.push((R.ecx >>> 0)); // 5426cf: push ecx
        pc = 0x54270b; continue; // 5426d0: jmp 0x54270b
      case 0x5426d2:
        R.esi = (R.add((R.esi >>> 0), 0x38, 32)) | 0; // 5426d2: add esi, 0x38
        R.push((R.esi >>> 0)); // 5426d5: push esi
        R.push((R.eax >>> 0)); // 5426d6: push eax
        R.push((R.eax >>> 0)); // 5426d7: push eax
        R.push(0x9b7678); // 5426d8: push 0x9b7678
        pc = 0x542703; continue; // 5426dd: jmp 0x542703
      case 0x5426df:
        R.eax = (((R.m.u8(((R.esi + 0x52) | 0) >>> 0)) << 24 >> 24)) | 0; // 5426df: movsx eax, byte ptr [esi + 0x52]
        R.esi = (R.add((R.esi >>> 0), 0x38, 32)) | 0; // 5426e3: add esi, 0x38
        R.push((R.esi >>> 0)); // 5426e6: push esi
        R.push((R.eax >>> 0)); // 5426e7: push eax
        R.push((R.eax >>> 0)); // 5426e8: push eax
        R.eax = (R.m.u32(((R.esp + 0x224) | 0) >>> 0)) | 0; // 5426e9: mov eax, dword ptr [esp + 0x224]
        R.push(0x9b7658); // 5426f0: push 0x9b7658
        R.push((R.eax >>> 0)); // 5426f5: push eax
        pc = 0x54270b; continue; // 5426f6: jmp 0x54270b
      case 0x5426f8:
        R.esi = (R.add((R.esi >>> 0), 0x38, 32)) | 0; // 5426f8: add esi, 0x38
        R.push((R.esi >>> 0)); // 5426fb: push esi
        R.push((R.eax >>> 0)); // 5426fc: push eax
        R.push((R.eax >>> 0)); // 5426fd: push eax
        R.push(0x9b7634); // 5426fe: push 0x9b7634
        pc = 0x542703; continue;
      case 0x542703:
        R.edx = (R.m.u32(((R.esp + 0x228) | 0) >>> 0)) | 0; // 542703: mov edx, dword ptr [esp + 0x228]
        R.push((R.edx >>> 0)); // 54270a: push edx
        pc = 0x54270b; continue;
      case 0x54270b:
        R.call(0x66f4e0, { n: 5, thisEcx: false, calleeClean: false }); // 54270b: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 542710: add esp, 0x14
        pc = 0x542713; continue;
      case 0x542713:
        R.edi = (R.pop()) | 0; // 542713: pop edi
        R.esi = (R.pop()) | 0; // 542714: pop esi
        R.eax = (0x1) | 0; // 542715: mov eax, 1
        R.ebx = (R.pop()) | 0; // 54271a: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 54271b: add esp, 0x200
        return R.ret(0); // 542721: ret 
      default: throw new Error(`f_542100: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
