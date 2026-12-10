// 0x4cf720 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 417c10=2tc, 4d64e0=2c, 4dade0=2c, 53b9a0=3, 53bd10=6, 53c190=5, 53c590=3, 53d740=2, 540980=2, 544710=3, 54c5b0=2tc, 54c770=2tc, 54cab0=2tc, 54cdb0=2tc, 598370=0t, 5a0590=1tc, 5e8290=9, 600a50=5, 7f7270=1tc, 866ee0=2tc, 8b2880=2tc, 90d130=0, 90d860=2tc, 944c9f=0, 944cff=5t, 944e46=1, 945667=2t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_4cf720(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x4cf720;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x4cf720:
        R.esp = (R.sub((R.esp >>> 0), 0x218, 32)) | 0; // 4cf720: sub esp, 0x218
        R.push((R.ebx >>> 0)); // 4cf726: push ebx
        R.push((R.ebp >>> 0)); // 4cf727: push ebp
        R.push((R.esi >>> 0)); // 4cf728: push esi
        R.esi = (R.m.u32(((R.esp + 0x228) | 0) >>> 0)) | 0; // 4cf729: mov esi, dword ptr [esp + 0x228]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 4cf730: mov edx, dword ptr [0xae23b4]
        R.ebp = ((R.ecx >>> 0)) | 0; // 4cf736: mov ebp, ecx
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 4cf738: mov eax, dword ptr [esi + 4]
        R.push((R.edi >>> 0)); // 4cf73b: push edi
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 4cf73c: add edx, eax
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 4cf73e: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 4cf741: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 4cf744: add ecx, eax
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 4cf746: mov eax, dword ptr [esi]
        R.ebx = (((R.edx + R.ecx * 4) | 0)) | 0; // 4cf748: lea ebx, [edx + ecx*4]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 4cf74b: lea ecx, [eax + eax*4]
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.ebx >>> 0)); // 4cf74e: mov dword ptr [esp + 0x24], ebx
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 4cf752: lea eax, [eax + ecx*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 4cf755: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 4cf758: mov eax, dword ptr [0xae23bc]
        R.edi = (((R.eax + R.edx * 2) | 0)) | 0; // 4cf75d: lea edi, [eax + edx*2]
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.edi >>> 0)); // 4cf760: mov dword ptr [esp + 0x20], edi
        R.eax = (R.m.u32(((R.edi + 0x39) | 0) >>> 0)) | 0; // 4cf764: mov eax, dword ptr [edi + 0x39]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4cf767: test eax, eax
        if (!R.zf) { pc = 0x4cf799; continue; } // 4cf769: jne 0x4cf799
        pc = 0x4cf76b; continue;
      case 0x4cf76b:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4cf76b: mov cl, byte ptr [esi + 0x35]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) & 0x3f, 8)) & 0xff) << 0)) | 0; // 4cf76e: and cl, 0x3f
        R.sub(((R.ecx >>> 0) & 0xff), 0x5, 8); // 4cf771: cmp cl, 5
        if (R.zf) { pc = 0x4cf799; continue; } // 4cf774: je 0x4cf799
        pc = 0x4cf776; continue;
      case 0x4cf776:
        R.edx = (R.m.u32(((R.esp + 0x230) | 0) >>> 0)) | 0; // 4cf776: mov edx, dword ptr [esp + 0x230]
        R.push(0x0); // 4cf77d: push 0
        R.push(0x1); // 4cf77f: push 1
        R.push(0xae2c90); // 4cf781: push 0xae2c90
        R.push((R.edx >>> 0)); // 4cf786: push edx
        R.push((R.edi >>> 0)); // 4cf787: push edi
        R.push((R.ebx >>> 0)); // 4cf788: push ebx
        R.call(0x53bd10, { n: 6, thisEcx: false, calleeClean: false }); // 4cf789: call 0x53bd10
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 4cf78e: add esp, 0x18
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4cf791: test eax, eax
        if (R.zf) { pc = 0x4d0168; continue; } // 4cf793: je 0x4d0168
        pc = 0x4cf799; continue;
      case 0x4cf799:
        R.eax = (R.m.u32(((R.esp + 0x230) | 0) >>> 0)) | 0; // 4cf799: mov eax, dword ptr [esp + 0x230]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x3d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4cf7a0: mov cl, byte ptr [edi + 0x3d]
        R.sub(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 4cf7a3: cmp al, cl
        if (R.zf) { pc = 0x4cf7df; continue; } // 4cf7a5: je 0x4cf7df
        pc = 0x4cf7a7; continue;
      case 0x4cf7a7:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4cf7a7: mov cl, byte ptr [esi + 0x35]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) & 0x3f, 8)) & 0xff) << 0)) | 0; // 4cf7aa: and cl, 0x3f
        R.sub(((R.ecx >>> 0) & 0xff), 0x5, 8); // 4cf7ad: cmp cl, 5
        if (R.zf) { pc = 0x4cf7df; continue; } // 4cf7b0: je 0x4cf7df
        pc = 0x4cf7b2; continue;
      case 0x4cf7b2:
        R.edx = (R.m.u32(((R.edi + 0x39) | 0) >>> 0)) | 0; // 4cf7b2: mov edx, dword ptr [edi + 0x39]
        R.push((R.edi >>> 0)); // 4cf7b5: push edi
        R.push((R.eax >>> 0)); // 4cf7b6: push eax
        R.push((R.edx >>> 0)); // 4cf7b7: push edx
        R.call(0x53b9a0, { n: 3, thisEcx: false, calleeClean: false }); // 4cf7b8: call 0x53b9a0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 4cf7bd: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4cf7c0: test eax, eax
        if (!R.zf) { pc = 0x4cf7df; continue; } // 4cf7c2: jne 0x4cf7df
        pc = 0x4cf7c4; continue;
      case 0x4cf7c4:
        R.eax = (R.m.u32(((R.edi + 0x39) | 0) >>> 0)) | 0; // 4cf7c4: mov eax, dword ptr [edi + 0x39]
        R.ecx = ((R.ebp >>> 0)) | 0; // 4cf7c7: mov ecx, ebp
        R.push((R.eax >>> 0)); // 4cf7c9: push eax
        R.push((R.edi >>> 0)); // 4cf7ca: push edi
        R.call(0x4d64e0, { n: 2, thisEcx: false, calleeClean: true }); // 4cf7cb: call 0x4d64e0
        R.edi = (R.pop()) | 0; // 4cf7d0: pop edi
        R.esi = (R.pop()) | 0; // 4cf7d1: pop esi
        R.ebp = (R.pop()) | 0; // 4cf7d2: pop ebp
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4cf7d3: xor eax, eax
        R.ebx = (R.pop()) | 0; // 4cf7d5: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x218, 32)) | 0; // 4cf7d6: add esp, 0x218
        return R.ret(2); // 4cf7dc: ret 8
      case 0x4cf7df:
        R.eax = (R.m.u32(((R.edi + 0x39) | 0) >>> 0)) | 0; // 4cf7df: mov eax, dword ptr [edi + 0x39]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4cf7e2: test eax, eax
        if (R.zf) { pc = 0x4cf821; continue; } // 4cf7e4: je 0x4cf821
        pc = 0x4cf7e6; continue;
      case 0x4cf7e6:
        R.push(0x0); // 4cf7e6: push 0
        R.push(0x0); // 4cf7e8: push 0
        R.push(0x1); // 4cf7ea: push 1
        R.push(0x1); // 4cf7ec: push 1
        R.push((R.eax >>> 0)); // 4cf7ee: push eax
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 4cf7ef: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 4cf7f4: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4cf7f7: test eax, eax
        if (R.zf) { pc = 0x4cf821; continue; } // 4cf7f9: je 0x4cf821
        pc = 0x4cf7fb; continue;
      case 0x4cf7fb:
        R.ecx = (R.m.u32(((R.edi + 0x39) | 0) >>> 0)) | 0; // 4cf7fb: mov ecx, dword ptr [edi + 0x39]
        R.edx = (R.m.u32(((R.ecx + 0xcf) | 0) >>> 0)) | 0; // 4cf7fe: mov edx, dword ptr [ecx + 0xcf]
        R.ecx = (R.m.u32(((0xb74448) | 0) >>> 0)) | 0; // 4cf804: mov ecx, dword ptr [0xb74448]
        R.push((R.edx >>> 0)); // 4cf80a: push edx
        R.call(0x7f7270, { n: 1, thisEcx: true, calleeClean: true }); // 4cf80b: call 0x7f7270
        R.eax = (R.m.u32(((R.edi + 0x39) | 0) >>> 0)) | 0; // 4cf810: mov eax, dword ptr [edi + 0x39]
        R.ecx = (R.m.u32(((0xde1f44) | 0) >>> 0)) | 0; // 4cf813: mov ecx, dword ptr [0xde1f44]
        R.push(0x0); // 4cf819: push 0
        R.push((R.eax >>> 0)); // 4cf81b: push eax
        R.call(0x8b2880, { n: 2, thisEcx: true, calleeClean: true }); // 4cf81c: call 0x8b2880
        pc = 0x4cf821; continue;
      case 0x4cf821:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4cf821: mov cl, byte ptr [esi + 0x35]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) & 0x3f, 8)) & 0xff) << 0)) | 0; // 4cf824: and cl, 0x3f
        R.sub(((R.ecx >>> 0) & 0xff), 0x5, 8); // 4cf827: cmp cl, 5
        if (!R.zf) { pc = 0x4cf904; continue; } // 4cf82a: jne 0x4cf904
        pc = 0x4cf830; continue;
      case 0x4cf830:
        R.push(0x0); // 4cf830: push 0
        R.push(0x0); // 4cf832: push 0
        R.push((R.ebx >>> 0)); // 4cf834: push ebx
        R.call(0x53c590, { n: 3, thisEcx: false, calleeClean: false }); // 4cf835: call 0x53c590
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 4cf83a: movsx edx, al
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 4cf83d: add esp, 0xc
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 4cf840: inc edx
        R.sub((R.edx >>> 0), 0x32, 32); // 4cf841: cmp edx, 0x32
        if (R.cLE) { pc = 0x4cf85e; continue; } // 4cf844: jle 0x4cf85e
        pc = 0x4cf846; continue;
      case 0x4cf846:
        R.push((R.ebx >>> 0)); // 4cf846: push ebx
        R.push((R.edi >>> 0)); // 4cf847: push edi
        R.ecx = ((R.ebp >>> 0)) | 0; // 4cf848: mov ecx, ebp
        R.call(0x4dade0, { n: 2, thisEcx: false, calleeClean: true }); // 4cf84a: call 0x4dade0
        R.edi = (R.pop()) | 0; // 4cf84f: pop edi
        R.esi = (R.pop()) | 0; // 4cf850: pop esi
        R.ebp = (R.pop()) | 0; // 4cf851: pop ebp
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4cf852: xor eax, eax
        R.ebx = (R.pop()) | 0; // 4cf854: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x218, 32)) | 0; // 4cf855: add esp, 0x218
        return R.ret(2); // 4cf85b: ret 8
      case 0x4cf85e:
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 4cf85e: mov eax, dword ptr [esi + 4]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 4cf861: mov edx, dword ptr [0xae23b4]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 4cf867: add edx, eax
        R.push(0x0); // 4cf869: push 0
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 4cf86b: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 4cf86e: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 4cf871: add ecx, eax
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 4cf873: lea eax, [edx + ecx*4]
        R.ecx = (R.m.u32(((0xde2f70) | 0) >>> 0)) | 0; // 4cf876: mov ecx, dword ptr [0xde2f70]
        R.push((R.eax >>> 0)); // 4cf87c: push eax
        R.call(0x90d860, { n: 2, thisEcx: true, calleeClean: true }); // 4cf87d: call 0x90d860
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 4cf882: mov eax, dword ptr [esi + 4]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 4cf885: mov edx, dword ptr [0xae23b4]
        R.push(0x0); // 4cf88b: push 0
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 4cf88d: add edx, eax
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 4cf88f: lea ecx, [eax + eax*8]
        R.push(0x1); // 4cf892: push 1
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 4cf894: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 4cf897: add ecx, eax
        R.push(0xae2c90); // 4cf899: push 0xae2c90
        R.push(0xb); // 4cf89e: push 0xb
        R.push((R.edi >>> 0)); // 4cf8a0: push edi
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 4cf8a1: lea eax, [edx + ecx*4]
        R.push((R.eax >>> 0)); // 4cf8a4: push eax
        R.call(0x53bd10, { n: 6, thisEcx: false, calleeClean: false }); // 4cf8a5: call 0x53bd10
        R.edx = (R.m.u32(((R.esi + 0x29) | 0) >>> 0)) | 0; // 4cf8aa: mov edx, dword ptr [esi + 0x29]
        R.eax = (R.m.u32(((R.esi + 0x25) | 0) >>> 0)) | 0; // 4cf8ad: mov eax, dword ptr [esi + 0x25]
        R.ebx = (((R.esi + 0x25) | 0)) | 0; // 4cf8b0: lea ebx, [esi + 0x25]
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 4cf8b3: add esp, 0x18
        R.ecx = (((R.esi + 0x2d) | 0)) | 0; // 4cf8b6: lea ecx, [esi + 0x2d]
        R.push((R.edx >>> 0)); // 4cf8b9: push edx
        R.push((R.eax >>> 0)); // 4cf8ba: push eax
        R.call(0x54cdb0, { n: 2, thisEcx: true, calleeClean: true }); // 4cf8bb: call 0x54cdb0
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 4cf8c0: lea ecx, [esp + 0x18]
        R.push((R.eax >>> 0)); // 4cf8c4: push eax
        R.push((R.ecx >>> 0)); // 4cf8c5: push ecx
        R.ecx = (0xae2c90) | 0; // 4cf8c6: mov ecx, 0xae2c90
        R.call(0x54c5b0, { n: 2, thisEcx: true, calleeClean: true }); // 4cf8cb: call 0x54c5b0
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 4cf8d0: lea edx, [esp + 0x10]
        R.push((R.eax >>> 0)); // 4cf8d4: push eax
        R.push((R.edx >>> 0)); // 4cf8d5: push edx
        R.ecx = (((R.esi + 0x2d) | 0)) | 0; // 4cf8d6: lea ecx, [esi + 0x2d]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 4cf8d9: call 0x417c10
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x4f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4cf8de: mov al, byte ptr [esi + 0x4f]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 4cf8e1: lea ecx, [esp + 0x10]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xf, 8)) & 0xff) << 0)) | 0; // 4cf8e5: and al, 0xf
        R.push(0xae2c90); // 4cf8e7: push 0xae2c90
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) | 0x80, 8)) & 0xff) << 0)) | 0; // 4cf8ec: or al, 0x80
        R.push((R.ecx >>> 0)); // 4cf8ee: push ecx
        R.ecx = ((R.ebx >>> 0)) | 0; // 4cf8ef: mov ecx, ebx
        R.m.w8(((R.esi + 0x4f) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4cf8f1: mov byte ptr [esi + 0x4f], al
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 4cf8f4: call 0x417c10
        R.push(0x1); // 4cf8f9: push 1
        R.push((R.edi >>> 0)); // 4cf8fb: push edi
        R.call(0x540980, { n: 2, thisEcx: false, calleeClean: false }); // 4cf8fc: call 0x540980
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4cf901: add esp, 8
        pc = 0x4cf904; continue;
      case 0x4cf904:
        R.edx = (R.m.u32(((R.esi + 0x25) | 0) >>> 0)) | 0; // 4cf904: mov edx, dword ptr [esi + 0x25]
        R.eax = (R.m.u32(((R.esi + 0x29) | 0) >>> 0)) | 0; // 4cf907: mov eax, dword ptr [esi + 0x29]
        R.ecx = (((R.esi + 0x25) | 0)) | 0; // 4cf90a: lea ecx, [esi + 0x25]
        R.ebx = (((R.esi + 0x2d) | 0)) | 0; // 4cf90d: lea ebx, [esi + 0x2d]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edx >>> 0)); // 4cf910: mov dword ptr [esp + 0x18], edx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x1a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4cf914: mov dx, word ptr [esp + 0x1a]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 4cf919: mov dword ptr [esp + 0x1c], eax
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ebx + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4cf91d: mov ax, word ptr [ebx + 2]
        R.sub(((R.edx >>> 0) & 0xffff), ((R.eax >>> 0) & 0xffff), 16); // 4cf921: cmp dx, ax
        if (R.cf) { pc = 0x4cf952; continue; } // 4cf924: jb 0x4cf952
        pc = 0x4cf926; continue;
      case 0x4cf926:
        if (!R.cBE) { pc = 0x4cf939; continue; } // 4cf926: ja 0x4cf939
        pc = 0x4cf928; continue;
      case 0x4cf928:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x18) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4cf928: mov dx, word ptr [esp + 0x18]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4cf92d: xor eax, eax
        R.sub(((R.edx >>> 0) & 0xffff), R.m.u16(((R.ebx) | 0) >>> 0), 16); // 4cf92f: cmp dx, word ptr [ebx]
        R.eax = ((R.eax & 0xffffff00) | (((R.cL ? 1 : 0) & 0xff) << 0)) | 0; // 4cf932: setl al
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4cf935: test eax, eax
        if (!R.zf) { pc = 0x4cf952; continue; } // 4cf937: jne 0x4cf952
        pc = 0x4cf939; continue;
      case 0x4cf939:
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 4cf939: lea eax, [esp + 0x10]
        R.push(0x4); // 4cf93d: push 4
        R.push((R.eax >>> 0)); // 4cf93f: push eax
        R.call(0x54c770, { n: 2, thisEcx: true, calleeClean: true }); // 4cf940: call 0x54c770
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 4cf945: lea ecx, [esp + 0x18]
        R.push((R.eax >>> 0)); // 4cf949: push eax
        R.push((R.ecx >>> 0)); // 4cf94a: push ecx
        R.ecx = ((R.ebx >>> 0)) | 0; // 4cf94b: mov ecx, ebx
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 4cf94d: call 0x417c10
        pc = 0x4cf952; continue;
      case 0x4cf952:
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 4cf952: lea edx, [esp + 0x10]
        R.push((R.ebx >>> 0)); // 4cf956: push ebx
        R.push((R.edx >>> 0)); // 4cf957: push edx
        R.ecx = (((R.edi + 0x46) | 0)) | 0; // 4cf958: lea ecx, [edi + 0x46]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 4cf95b: call 0x417c10
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 4cf960: mov eax, dword ptr [esi]
        R.edx = (R.m.u32(((0xae2d0c) | 0) >>> 0)) | 0; // 4cf962: mov edx, dword ptr [0xae2d0c]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 4cf968: lea ecx, [eax + eax*4]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 4cf96b: shl ecx, 4
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 4cf96e: sub ecx, eax
        R.eax = (R.m.u32(((R.ecx + R.edx) | 0) >>> 0)) | 0; // 4cf970: mov eax, dword ptr [ecx + edx]
        R.edx = (R.logic((R.edx >>> 0) | 0xffffffff, 32)) | 0; // 4cf973: or edx, 0xffffffff
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 4cf976: cmp eax, edx
        if (R.cLE) { pc = 0x4cfc32; continue; } // 4cf978: jle 0x4cfc32
        pc = 0x4cf97e; continue;
      case 0x4cf97e:
        R.ebx = (((R.eax + R.eax * 4) | 0)) | 0; // 4cf97e: lea ebx, [eax + eax*4]
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 4cf981: mov eax, dword ptr [ebp]
        R.ebx = (R.shl((R.ebx >>> 0), 0x4, 32)) | 0; // 4cf984: shl ebx, 4
        R.ecx = (((R.eax + R.ebx) | 0)) | 0; // 4cf987: lea ecx, [eax + ebx]
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 4cf98a: mov eax, dword ptr [esi + 4]
        R.sub(R.m.u32(((R.ecx + 0x4) | 0) >>> 0), (R.eax >>> 0), 32); // 4cf98d: cmp dword ptr [ecx + 4], eax
        if (!R.zf) { pc = 0x4cfac9; continue; } // 4cf990: jne 0x4cfac9
        pc = 0x4cf996; continue;
      case 0x4cf996:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x3a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4cf996: mov cl, byte ptr [ecx + 0x3a]
        R.m.w8(((R.esi + 0x3a) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 4cf999: mov byte ptr [esi + 0x3a], cl
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 4cf99c: mov eax, dword ptr [ebp]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + R.ebx + 0x3d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4cf99f: mov cl, byte ptr [eax + ebx + 0x3d]
        R.m.w8(((R.esi + 0x3d) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 4cf9a3: mov byte ptr [esi + 0x3d], cl
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 4cf9a6: mov eax, dword ptr [ebp]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + R.ebx + 0x3e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4cf9a9: mov cl, byte ptr [eax + ebx + 0x3e]
        R.m.w8(((R.esi + 0x3e) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 4cf9ad: mov byte ptr [esi + 0x3e], cl
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 4cf9b0: mov eax, dword ptr [ebp]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + R.ebx + 0x3f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4cf9b3: mov cl, byte ptr [eax + ebx + 0x3f]
        R.m.w8(((R.esi + 0x3f) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 4cf9b7: mov byte ptr [esi + 0x3f], cl
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 4cf9ba: mov eax, dword ptr [ebp]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + R.ebx + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4cf9bd: mov cl, byte ptr [eax + ebx + 0x44]
        R.m.w8(((R.esi + 0x44) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 4cf9c1: mov byte ptr [esi + 0x44], cl
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 4cf9c4: mov eax, dword ptr [ebp]
        R.ecx = (R.m.u32(((R.eax + R.ebx + 0x45) | 0) >>> 0)) | 0; // 4cf9c7: mov ecx, dword ptr [eax + ebx + 0x45]
        R.m.w32(((R.esi + 0x45) | 0) >>> 0, (R.ecx >>> 0)); // 4cf9cb: mov dword ptr [esi + 0x45], ecx
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 4cf9ce: mov eax, dword ptr [ebp]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + R.ebx + 0x4e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4cf9d1: mov cl, byte ptr [eax + ebx + 0x4e]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x4f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4cf9d5: mov al, byte ptr [esi + 0x4f]
        R.m.w8(((R.esi + 0x4e) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 4cf9d8: mov byte ptr [esi + 0x4e], cl
        R.ecx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 4cf9db: mov ecx, dword ptr [ebp]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ecx + R.ebx + 0x4f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4cf9de: mov cl, byte ptr [ecx + ebx + 0x4f]
        R.m.w8(((R.esi + 0x49) | 0) >>> 0, 0x0); // 4cf9e2: mov byte ptr [esi + 0x49], 0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 4cf9e6: xor cl, al
        R.m.w32(((R.esi + 0x4a) | 0) >>> 0, (R.edx >>> 0)); // 4cf9e8: mov dword ptr [esi + 0x4a], edx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) & 0xf, 8)) & 0xff) << 0)) | 0; // 4cf9eb: and cl, 0xf
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 4cf9ee: xor cl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4cf9f0: mov al, byte ptr [esi + 0x35]
        R.m.w8(((R.esi + 0x4f) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 4cf9f3: mov byte ptr [esi + 0x4f], cl
        R.edx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 4cf9f6: mov edx, dword ptr [ebp]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edx + R.ebx + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4cf9f9: mov cl, byte ptr [edx + ebx + 0x35]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.shl(((R.ecx >>> 0) & 0xff), 0x1, 8)) & 0xff) << 0)) | 0; // 4cf9fd: shl cl, 1
        R.ecx = ((R.ecx & 0xffffff00) | (((R.sar(((R.ecx >>> 0) & 0xff), 0x1, 8)) & 0xff) << 0)) | 0; // 4cf9ff: sar cl, 1
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 4cfa01: xor cl, al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) & 0x40, 8)) & 0xff) << 0)) | 0; // 4cfa03: and cl, 0x40
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 4cfa06: xor cl, al
        R.m.w8(((R.esi + 0x35) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 4cfa08: mov byte ptr [esi + 0x35], cl
        R.edx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 4cfa0b: mov edx, dword ptr [ebp]
        R.ecx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 4cfa0e: mov ecx, dword ptr [esp + 0x24]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edx + R.ebx + 0x3b) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4cfa12: mov ax, word ptr [edx + ebx + 0x3b]
        R.m.w16(((R.esi + 0x3b) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 4cfa17: mov word ptr [esi + 0x3b], ax
        R.eax = (R.m.u32(((R.ecx + 0x53) | 0) >>> 0)) | 0; // 4cfa1b: mov eax, dword ptr [ecx + 0x53]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4cfa1e: test eax, eax
        if (R.zf) { pc = 0x4cfb1e; continue; } // 4cfa20: je 0x4cfb1e
        pc = 0x4cfa26; continue;
      case 0x4cfa26:
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 4cfa26: mov edx, dword ptr [eax]
        R.eax = (R.m.u32(((0x9cf434) | 0) >>> 0)) | 0; // 4cfa28: mov eax, dword ptr [0x9cf434]
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 4cfa2d: cmp edx, eax
        if (!R.zf) { pc = 0x4cfb1e; continue; } // 4cfa2f: jne 0x4cfb1e
        pc = 0x4cfa35; continue;
      case 0x4cfa35:
        R.push(0x0); // 4cfa35: push 0
        R.push((R.edi >>> 0)); // 4cfa37: push edi
        R.call(0x53d740, { n: 2, thisEcx: false, calleeClean: false }); // 4cfa38: call 0x53d740
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4cfa3d: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4cfa40: test eax, eax
        if (!R.zf) { pc = 0x4cfb1e; continue; } // 4cfa42: jne 0x4cfb1e
        pc = 0x4cfa48; continue;
      case 0x4cfa48:
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 4cfa48: lea eax, [esp + 0x10]
        R.push(0x64); // 4cfa4c: push 0x64
        R.push((R.eax >>> 0)); // 4cfa4e: push eax
        R.ecx = (0xae2c90) | 0; // 4cfa4f: mov ecx, 0xae2c90
        R.call(0x54cab0, { n: 2, thisEcx: true, calleeClean: true }); // 4cfa54: call 0x54cab0
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 4cfa59: mov ecx, dword ptr [eax]
        R.edx = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 4cfa5b: mov edx, dword ptr [eax + 4]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4cfa5e: mov ax, word ptr [edi + 0x40]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ecx >>> 0)); // 4cfa62: mov dword ptr [esp + 0x18], ecx
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edx >>> 0)); // 4cfa66: mov dword ptr [esp + 0x1c], edx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x1a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4cfa6a: mov dx, word ptr [esp + 0x1a]
        R.sub(((R.edx >>> 0) & 0xffff), ((R.eax >>> 0) & 0xffff), 16); // 4cfa6f: cmp dx, ax
        if (!R.cBE) { pc = 0x4cfa8b; continue; } // 4cfa72: ja 0x4cfa8b
        pc = 0x4cfa74; continue;
      case 0x4cfa74:
        if (R.cf) { pc = 0x4cfb1e; continue; } // 4cfa74: jb 0x4cfb1e
        pc = 0x4cfa7a; continue;
      case 0x4cfa7a:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4cfa7a: xor eax, eax
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.edi + 0x3e) | 0) >>> 0), 16); // 4cfa7c: cmp cx, word ptr [edi + 0x3e]
        R.eax = ((R.eax & 0xffffff00) | (((!R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 4cfa80: setg al
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4cfa83: test eax, eax
        if (R.zf) { pc = 0x4cfb1e; continue; } // 4cfa85: je 0x4cfb1e
        pc = 0x4cfa8b; continue;
      case 0x4cfa8b:
        R.eax = (R.m.u32(((R.edi + 0x1a) | 0) >>> 0)) | 0; // 4cfa8b: mov eax, dword ptr [edi + 0x1a]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4cfa8e: test eax, eax
        if (R.zf) { pc = 0x4cfab9; continue; } // 4cfa90: je 0x4cfab9
        pc = 0x4cfa92; continue;
      case 0x4cfa92:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 4cfa92: mov eax, dword ptr [eax]
        R.ecx = (R.m.u32(((0x9cf260) | 0) >>> 0)) | 0; // 4cfa94: mov ecx, dword ptr [0x9cf260]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 4cfa9a: cmp eax, ecx
        if (!R.zf) { pc = 0x4cfab9; continue; } // 4cfa9c: jne 0x4cfab9
        pc = 0x4cfa9e; continue;
      case 0x4cfa9e:
        R.eax = (R.m.u32(((0x9cf434) | 0) >>> 0)) | 0; // 4cfa9e: mov eax, dword ptr [0x9cf434]
        R.edx = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 4cfaa3: mov edx, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 4cfaa9: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 4cfaac: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 4cfaaf: add ecx, eax
        R.eax = (((R.edx + R.ecx * 2) | 0)) | 0; // 4cfab1: lea eax, [edx + ecx*2]
        R.m.w32(((R.edi + 0x1e) | 0) >>> 0, (R.eax >>> 0)); // 4cfab4: mov dword ptr [edi + 0x1e], eax
        pc = 0x4cfb1e; continue; // 4cfab7: jmp 0x4cfb1e
      case 0x4cfab9:
        R.push(0x3); // 4cfab9: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 4cfabb: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 4cfac0: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4cfac3: test eax, eax
        if (!R.zf) { pc = 0x4cfb1e; continue; } // 4cfac5: jne 0x4cfb1e
        pc = 0x4cfac7; continue;
      case 0x4cfac7:
        pc = 0x4cfa9e; continue; // 4cfac7: jmp 0x4cfa9e
      case 0x4cfac9:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x4f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4cfac9: mov cl, byte ptr [esi + 0x4f]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.shr(((R.ecx >>> 0) & 0xff), 0x4, 8)) & 0xff) << 0)) | 0; // 4cfacc: shr cl, 4
        R.ecx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 4cfacf: movsx ecx, cl
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 4cfad2: dec ecx
        R.sub((R.ecx >>> 0), 0x7, 32); // 4cfad3: cmp ecx, 7
        if (!R.cBE) { pc = 0x4cfaf5; continue; } // 4cfad6: ja 0x4cfaf5
        pc = 0x4cfad8; continue;
      case 0x4cfad8:
        pc = [0x4cfadf, 0x4cfae5, 0x4cfaeb, 0x4cfaf1, 0x4cfaf1, 0x4cfaf1, 0x4cfaf5, 0x4cfaf1][R.ecx >>> 0]; continue; // 4cfad8: jmp dword ptr [ecx*4 + 0x4d0178]
      case 0x4cfadf:
        R.m.w8(((R.esi + 0x3d) | 0) >>> 0, 0x4b); // 4cfadf: mov byte ptr [esi + 0x3d], 0x4b
        pc = 0x4cfaf5; continue; // 4cfae3: jmp 0x4cfaf5
      case 0x4cfae5:
        R.m.w8(((R.esi + 0x3d) | 0) >>> 0, 0x32); // 4cfae5: mov byte ptr [esi + 0x3d], 0x32
        pc = 0x4cfaf5; continue; // 4cfae9: jmp 0x4cfaf5
      case 0x4cfaeb:
        R.m.w8(((R.esi + 0x3d) | 0) >>> 0, 0x28); // 4cfaeb: mov byte ptr [esi + 0x3d], 0x28
        pc = 0x4cfaf5; continue; // 4cfaef: jmp 0x4cfaf5
      case 0x4cfaf1:
        R.m.w8(((R.esi + 0x3d) | 0) >>> 0, 0x0); // 4cfaf1: mov byte ptr [esi + 0x3d], 0
        pc = 0x4cfaf5; continue;
      case 0x4cfaf5:
        R.m.w32(((R.esi + 0x4a) | 0) >>> 0, (R.edx >>> 0)); // 4cfaf5: mov dword ptr [esi + 0x4a], edx
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 4cfaf8: lea edx, [eax + eax*8]
        R.m.w8(((R.esi + 0x49) | 0) >>> 0, 0x0); // 4cfafb: mov byte ptr [esi + 0x49], 0
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 4cfaff: mov ecx, dword ptr [0xae23b4]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 4cfb05: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 4cfb08: add edx, eax
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 4cfb0a: add ecx, eax
        R.edx = (((R.ecx + R.edx * 4) | 0)) | 0; // 4cfb0c: lea edx, [ecx + edx*4]
        R.ecx = ((R.esi >>> 0)) | 0; // 4cfb0f: mov ecx, esi
        R.push((R.edx >>> 0)); // 4cfb11: push edx
        R.push((R.edi >>> 0)); // 4cfb12: push edi
        R.call(0x866ee0, { n: 2, thisEcx: true, calleeClean: true }); // 4cfb13: call 0x866ee0
        R.m.w16(((R.esi + 0x3b) | 0) >>> 0, 0x0); // 4cfb18: mov word ptr [esi + 0x3b], 0
        pc = 0x4cfb1e; continue;
      case 0x4cfb1e:
        R.edi = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 4cfb1e: mov edi, dword ptr [ebp]
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 4cfb21: mov eax, dword ptr [esi]
        R.edi = (R.add((R.edi >>> 0), (R.ebx >>> 0), 32)) | 0; // 4cfb23: add edi, ebx
        R.m.w32(((R.edi) | 0) >>> 0, (R.eax >>> 0)); // 4cfb25: mov dword ptr [edi], eax
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 4cfb27: mov ecx, dword ptr [esi + 4]
        R.m.w32(((R.edi + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 4cfb2a: mov dword ptr [edi + 4], ecx
        R.edx = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 4cfb2d: mov edx, dword ptr [esi + 8]
        R.m.w32(((R.edi + 0x8) | 0) >>> 0, (R.edx >>> 0)); // 4cfb30: mov dword ptr [edi + 8], edx
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 4cfb33: mov eax, dword ptr [esi + 0xc]
        R.ecx = ((R.esi >>> 0)) | 0; // 4cfb36: mov ecx, esi
        R.m.w32(((R.edi + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 4cfb38: mov dword ptr [edi + 0xc], eax
        R.eax = (((R.edi + 0x10) | 0)) | 0; // 4cfb3b: lea eax, [edi + 0x10]
        R.ecx = (R.sub((R.ecx >>> 0), (R.edi >>> 0), 32)) | 0; // 4cfb3e: sub ecx, edi
        R.edx = (0x3) | 0; // 4cfb40: mov edx, 3
        pc = 0x4cfb45; continue;
      case 0x4cfb45:
        R.ebx = (R.m.u32(((R.ecx + R.eax) | 0) >>> 0)) | 0; // 4cfb45: mov ebx, dword ptr [ecx + eax]
        R.m.w32(((R.eax) | 0) >>> 0, (R.ebx >>> 0)); // 4cfb48: mov dword ptr [eax], ebx
        R.eax = (R.add((R.eax >>> 0), 0x4, 32)) | 0; // 4cfb4a: add eax, 4
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 4cfb4d: dec edx
        if (!R.zf) { pc = 0x4cfb45; continue; } // 4cfb4e: jne 0x4cfb45
        pc = 0x4cfb50; continue;
      case 0x4cfb50:
        R.ebp = (0xffffffe4) | 0; // 4cfb50: mov ebp, 0xffffffe4
        R.eax = (((R.edi + 0x1c) | 0)) | 0; // 4cfb55: lea eax, [edi + 0x1c]
        R.ebp = (R.sub((R.ebp >>> 0), (R.edi >>> 0), 32)) | 0; // 4cfb58: sub ebp, edi
        pc = 0x4cfb5a; continue;
      case 0x4cfb5a:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + R.ecx) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4cfb5a: mov dl, byte ptr [eax + ecx]
        R.m.w8(((R.eax) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 4cfb5d: mov byte ptr [eax], dl
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 4cfb5f: inc eax
        R.edx = (((R.eax + R.ebp) | 0)) | 0; // 4cfb60: lea edx, [eax + ebp]
        R.sub((R.edx >>> 0), 0x5, 32); // 4cfb63: cmp edx, 5
        if (R.cf) { pc = 0x4cfb5a; continue; } // 4cfb66: jb 0x4cfb5a
        pc = 0x4cfb68; continue;
      case 0x4cfb68:
        R.eax = (R.m.u32(((R.esi + 0x21) | 0) >>> 0)) | 0; // 4cfb68: mov eax, dword ptr [esi + 0x21]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 4cfb6b: lea ecx, [esp + 0x10]
        R.m.w32(((R.edi + 0x21) | 0) >>> 0, (R.eax >>> 0)); // 4cfb6f: mov dword ptr [edi + 0x21], eax
        R.eax = (((R.esi + 0x25) | 0)) | 0; // 4cfb72: lea eax, [esi + 0x25]
        R.push((R.eax >>> 0)); // 4cfb75: push eax
        R.push((R.ecx >>> 0)); // 4cfb76: push ecx
        R.ecx = (((R.edi + 0x25) | 0)) | 0; // 4cfb77: lea ecx, [edi + 0x25]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 4cfb7a: call 0x417c10
        R.eax = (((R.esi + 0x2d) | 0)) | 0; // 4cfb7f: lea eax, [esi + 0x2d]
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 4cfb82: lea edx, [esp + 0x10]
        R.push((R.eax >>> 0)); // 4cfb86: push eax
        R.push((R.edx >>> 0)); // 4cfb87: push edx
        R.ecx = (((R.edi + 0x2d) | 0)) | 0; // 4cfb88: lea ecx, [edi + 0x2d]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 4cfb8b: call 0x417c10
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4cfb90: mov cl, byte ptr [esi + 0x35]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4cfb93: mov al, byte ptr [edi + 0x35]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.shl(((R.ecx >>> 0) & 0xff), 0x2, 8)) & 0xff) << 0)) | 0; // 4cfb96: shl cl, 2
        R.ecx = ((R.ecx & 0xffffff00) | (((R.sar(((R.ecx >>> 0) & 0xff), 0x2, 8)) & 0xff) << 0)) | 0; // 4cfb99: sar cl, 2
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 4cfb9c: xor cl, al
        R.ebx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 4cfb9e: mov ebx, dword ptr [esp + 0x20]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) & 0x3f, 8)) & 0xff) << 0)) | 0; // 4cfba2: and cl, 0x3f
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 4cfba5: xor cl, al
        R.m.w8(((R.edi + 0x35) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 4cfba7: mov byte ptr [edi + 0x35], cl
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4cfbaa: mov al, byte ptr [esi + 0x35]
        R.eax = ((R.eax & 0xffffff00) | (((R.shl(((R.eax >>> 0) & 0xff), 0x1, 8)) & 0xff) << 0)) | 0; // 4cfbad: shl al, 1
        R.eax = ((R.eax & 0xffffff00) | (((R.sar(((R.eax >>> 0) & 0xff), 0x1, 8)) & 0xff) << 0)) | 0; // 4cfbaf: sar al, 1
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 4cfbb1: xor al, cl
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0x40, 8)) & 0xff) << 0)) | 0; // 4cfbb3: and al, 0x40
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 4cfbb5: xor al, cl
        R.m.w8(((R.edi + 0x35) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4cfbb7: mov byte ptr [edi + 0x35], al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4cfbba: mov cl, byte ptr [esi + 0x35]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 4cfbbd: xor al, cl
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0x7f, 8)) & 0xff) << 0)) | 0; // 4cfbbf: and al, 0x7f
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 4cfbc1: xor al, cl
        R.m.w8(((R.edi + 0x35) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4cfbc3: mov byte ptr [edi + 0x35], al
        R.eax = (R.m.u32(((R.esi + 0x36) | 0) >>> 0)) | 0; // 4cfbc6: mov eax, dword ptr [esi + 0x36]
        R.m.w32(((R.edi + 0x36) | 0) >>> 0, (R.eax >>> 0)); // 4cfbc9: mov dword ptr [edi + 0x36], eax
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x3a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4cfbcc: mov cl, byte ptr [esi + 0x3a]
        R.m.w8(((R.edi + 0x3a) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 4cfbcf: mov byte ptr [edi + 0x3a], cl
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esi + 0x3b) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4cfbd2: mov dx, word ptr [esi + 0x3b]
        R.m.w16(((R.edi + 0x3b) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 4cfbd6: mov word ptr [edi + 0x3b], dx
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x3d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4cfbda: mov al, byte ptr [esi + 0x3d]
        R.m.w8(((R.edi + 0x3d) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4cfbdd: mov byte ptr [edi + 0x3d], al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x3e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4cfbe0: mov cl, byte ptr [esi + 0x3e]
        R.m.w8(((R.edi + 0x3e) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 4cfbe3: mov byte ptr [edi + 0x3e], cl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x3f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4cfbe6: mov dl, byte ptr [esi + 0x3f]
        R.m.w8(((R.edi + 0x3f) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 4cfbe9: mov byte ptr [edi + 0x3f], dl
        R.eax = (R.m.u32(((R.esi + 0x40) | 0) >>> 0)) | 0; // 4cfbec: mov eax, dword ptr [esi + 0x40]
        R.m.w32(((R.edi + 0x40) | 0) >>> 0, (R.eax >>> 0)); // 4cfbef: mov dword ptr [edi + 0x40], eax
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4cfbf2: mov cl, byte ptr [esi + 0x44]
        R.m.w8(((R.edi + 0x44) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 4cfbf5: mov byte ptr [edi + 0x44], cl
        R.edx = (R.m.u32(((R.esi + 0x45) | 0) >>> 0)) | 0; // 4cfbf8: mov edx, dword ptr [esi + 0x45]
        R.m.w32(((R.edi + 0x45) | 0) >>> 0, (R.edx >>> 0)); // 4cfbfb: mov dword ptr [edi + 0x45], edx
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x49) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4cfbfe: mov al, byte ptr [esi + 0x49]
        R.m.w8(((R.edi + 0x49) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4cfc01: mov byte ptr [edi + 0x49], al
        R.ecx = (R.m.u32(((R.esi + 0x4a) | 0) >>> 0)) | 0; // 4cfc04: mov ecx, dword ptr [esi + 0x4a]
        R.m.w32(((R.edi + 0x4a) | 0) >>> 0, (R.ecx >>> 0)); // 4cfc07: mov dword ptr [edi + 0x4a], ecx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x4e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4cfc0a: mov dl, byte ptr [esi + 0x4e]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x4f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4cfc0d: mov cl, byte ptr [edi + 0x4f]
        R.m.w8(((R.edi + 0x4e) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 4cfc10: mov byte ptr [edi + 0x4e], dl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x4f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4cfc13: mov dl, byte ptr [esi + 0x4f]
        R.eax = ((R.eax & 0xffffff00) | (((((R.ecx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 4cfc16: mov al, cl
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 4cfc18: xor al, dl
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xf, 8)) & 0xff) << 0)) | 0; // 4cfc1a: and al, 0xf
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 4cfc1c: xor al, cl
        R.m.w8(((R.edi + 0x4f) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4cfc1e: mov byte ptr [edi + 0x4f], al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x4f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4cfc21: mov cl, byte ptr [esi + 0x4f]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 4cfc24: xor al, cl
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xf, 8)) & 0xff) << 0)) | 0; // 4cfc26: and al, 0xf
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 4cfc28: xor al, cl
        R.m.w8(((R.edi + 0x4f) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4cfc2a: mov byte ptr [edi + 0x4f], al
        pc = 0x4d002c; continue; // 4cfc2d: jmp 0x4d002c
      case 0x4cfc32:
        R.eax = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 4cfc32: mov eax, dword ptr [ebp + 8]
        R.ecx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 4cfc35: mov ecx, dword ptr [ebp]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 4cfc38: xor ebx, ebx
        R.edi = ((R.ecx >>> 0)) | 0; // 4cfc3a: mov edi, ecx
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4cfc3c: test eax, eax
        if (R.cLE) { pc = 0x4cfc4c; continue; } // 4cfc3e: jle 0x4cfc4c
        pc = 0x4cfc40; continue;
      case 0x4cfc40:
        R.sub(R.m.u32(((R.edi) | 0) >>> 0), (R.edx >>> 0), 32); // 4cfc40: cmp dword ptr [edi], edx
        if (R.zf) { pc = 0x4cfc7a; continue; } // 4cfc42: je 0x4cfc7a
        pc = 0x4cfc44; continue;
      case 0x4cfc44:
        R.ebx = (R.incdec((R.ebx >>> 0), 1, 32)) | 0; // 4cfc44: inc ebx
        R.edi = (R.add((R.edi >>> 0), 0x50, 32)) | 0; // 4cfc45: add edi, 0x50
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 4cfc48: cmp ebx, eax
        if (R.cL) { pc = 0x4cfc40; continue; } // 4cfc4a: jl 0x4cfc40
        pc = 0x4cfc4c; continue;
      case 0x4cfc4c:
        R.edi = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 4cfc4c: mov edi, dword ptr [ebp + 4]
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 4cfc4f: cmp eax, edi
        if (R.cL) { pc = 0x4cfea3; continue; } // 4cfc51: jl 0x4cfea3
        pc = 0x4cfc57; continue;
      case 0x4cfc57:
        R.eax = (((R.edi + 0x64) | 0)) | 0; // 4cfc57: lea eax, [edi + 0x64]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 4cfc5a: test ecx, ecx
        R.m.w32(((R.ebp + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 4cfc5c: mov dword ptr [ebp + 4], eax
        if (R.zf) { pc = 0x4cfe27; continue; } // 4cfc5f: je 0x4cfe27
        pc = 0x4cfc65; continue;
      case 0x4cfc65:
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 4cfc65: lea edx, [eax + eax*4]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 4cfc68: shl edx, 4
        R.push((R.edx >>> 0)); // 4cfc6b: push edx
        R.push((R.ecx >>> 0)); // 4cfc6c: push ecx
        R.call(0x945667, { n: 2, thisEcx: true, calleeClean: false }); // 4cfc6d: call 0x945667
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4cfc72: add esp, 8
        pc = 0x4cfe36; continue; // 4cfc75: jmp 0x4cfe36
      case 0x4cfc7a:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x4f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4cfc7a: mov al, byte ptr [esi + 0x4f]
        R.eax = ((R.eax & 0xffffff00) | (((R.shr(((R.eax >>> 0) & 0xff), 0x4, 8)) & 0xff) << 0)) | 0; // 4cfc7d: shr al, 4
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 4cfc80: movsx eax, al
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 4cfc83: dec eax
        R.sub((R.eax >>> 0), 0x7, 32); // 4cfc84: cmp eax, 7
        if (!R.cBE) { pc = 0x4cfca6; continue; } // 4cfc87: ja 0x4cfca6
        pc = 0x4cfc89; continue;
      case 0x4cfc89:
        pc = [0x4cfc90, 0x4cfc96, 0x4cfc9c, 0x4cfca2, 0x4cfca2, 0x4cfca2, 0x4cfca6, 0x4cfca2][R.eax >>> 0]; continue; // 4cfc89: jmp dword ptr [eax*4 + 0x4d0198]
      case 0x4cfc90:
        R.m.w8(((R.esi + 0x3d) | 0) >>> 0, 0x4b); // 4cfc90: mov byte ptr [esi + 0x3d], 0x4b
        pc = 0x4cfca6; continue; // 4cfc94: jmp 0x4cfca6
      case 0x4cfc96:
        R.m.w8(((R.esi + 0x3d) | 0) >>> 0, 0x32); // 4cfc96: mov byte ptr [esi + 0x3d], 0x32
        pc = 0x4cfca6; continue; // 4cfc9a: jmp 0x4cfca6
      case 0x4cfc9c:
        R.m.w8(((R.esi + 0x3d) | 0) >>> 0, 0x28); // 4cfc9c: mov byte ptr [esi + 0x3d], 0x28
        pc = 0x4cfca6; continue; // 4cfca0: jmp 0x4cfca6
      case 0x4cfca2:
        R.m.w8(((R.esi + 0x3d) | 0) >>> 0, 0x0); // 4cfca2: mov byte ptr [esi + 0x3d], 0
        pc = 0x4cfca6; continue;
      case 0x4cfca6:
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 4cfca6: mov eax, dword ptr [esi + 4]
        R.m.w8(((R.esi + 0x49) | 0) >>> 0, 0x0); // 4cfca9: mov byte ptr [esi + 0x49], 0
        R.m.w32(((R.esi + 0x4a) | 0) >>> 0, (R.edx >>> 0)); // 4cfcad: mov dword ptr [esi + 0x4a], edx
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 4cfcb0: mov edx, dword ptr [0xae23b4]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 4cfcb6: lea ecx, [eax + eax*8]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 4cfcb9: add edx, eax
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 4cfcbb: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 4cfcbe: add ecx, eax
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 4cfcc0: lea eax, [edx + ecx*4]
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 4cfcc3: mov ecx, dword ptr [esp + 0x20]
        R.push((R.eax >>> 0)); // 4cfcc7: push eax
        R.push((R.ecx >>> 0)); // 4cfcc8: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 4cfcc9: mov ecx, esi
        R.call(0x866ee0, { n: 2, thisEcx: true, calleeClean: true }); // 4cfccb: call 0x866ee0
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 4cfcd0: mov edx, dword ptr [esi]
        R.m.w32(((R.edi) | 0) >>> 0, (R.edx >>> 0)); // 4cfcd2: mov dword ptr [edi], edx
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 4cfcd4: mov eax, dword ptr [esi + 4]
        R.m.w32(((R.edi + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 4cfcd7: mov dword ptr [edi + 4], eax
        R.ecx = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 4cfcda: mov ecx, dword ptr [esi + 8]
        R.m.w32(((R.edi + 0x8) | 0) >>> 0, (R.ecx >>> 0)); // 4cfcdd: mov dword ptr [edi + 8], ecx
        R.edx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 4cfce0: mov edx, dword ptr [esi + 0xc]
        R.ecx = ((R.esi >>> 0)) | 0; // 4cfce3: mov ecx, esi
        R.m.w32(((R.edi + 0xc) | 0) >>> 0, (R.edx >>> 0)); // 4cfce5: mov dword ptr [edi + 0xc], edx
        R.eax = (((R.edi + 0x10) | 0)) | 0; // 4cfce8: lea eax, [edi + 0x10]
        R.ecx = (R.sub((R.ecx >>> 0), (R.edi >>> 0), 32)) | 0; // 4cfceb: sub ecx, edi
        R.edx = (0x3) | 0; // 4cfced: mov edx, 3
        pc = 0x4cfcf2; continue;
      case 0x4cfcf2:
        R.ebp = (R.m.u32(((R.ecx + R.eax) | 0) >>> 0)) | 0; // 4cfcf2: mov ebp, dword ptr [ecx + eax]
        R.m.w32(((R.eax) | 0) >>> 0, (R.ebp >>> 0)); // 4cfcf5: mov dword ptr [eax], ebp
        R.eax = (R.add((R.eax >>> 0), 0x4, 32)) | 0; // 4cfcf7: add eax, 4
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 4cfcfa: dec edx
        if (!R.zf) { pc = 0x4cfcf2; continue; } // 4cfcfb: jne 0x4cfcf2
        pc = 0x4cfcfd; continue;
      case 0x4cfcfd:
        R.ebp = (0xffffffe4) | 0; // 4cfcfd: mov ebp, 0xffffffe4
        R.eax = (((R.edi + 0x1c) | 0)) | 0; // 4cfd02: lea eax, [edi + 0x1c]
        R.ebp = (R.sub((R.ebp >>> 0), (R.edi >>> 0), 32)) | 0; // 4cfd05: sub ebp, edi
        pc = 0x4cfd07; continue;
      case 0x4cfd07:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + R.ecx) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4cfd07: mov dl, byte ptr [eax + ecx]
        R.m.w8(((R.eax) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 4cfd0a: mov byte ptr [eax], dl
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 4cfd0c: inc eax
        R.edx = (((R.eax + R.ebp) | 0)) | 0; // 4cfd0d: lea edx, [eax + ebp]
        R.sub((R.edx >>> 0), 0x5, 32); // 4cfd10: cmp edx, 5
        if (R.cf) { pc = 0x4cfd07; continue; } // 4cfd13: jb 0x4cfd07
        pc = 0x4cfd15; continue;
      case 0x4cfd15:
        R.eax = (R.m.u32(((R.esi + 0x21) | 0) >>> 0)) | 0; // 4cfd15: mov eax, dword ptr [esi + 0x21]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 4cfd18: lea ecx, [esp + 0x10]
        R.m.w32(((R.edi + 0x21) | 0) >>> 0, (R.eax >>> 0)); // 4cfd1c: mov dword ptr [edi + 0x21], eax
        R.eax = (((R.esi + 0x25) | 0)) | 0; // 4cfd1f: lea eax, [esi + 0x25]
        R.push((R.eax >>> 0)); // 4cfd22: push eax
        R.push((R.ecx >>> 0)); // 4cfd23: push ecx
        R.ecx = (((R.edi + 0x25) | 0)) | 0; // 4cfd24: lea ecx, [edi + 0x25]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 4cfd27: call 0x417c10
        R.eax = (((R.esi + 0x2d) | 0)) | 0; // 4cfd2c: lea eax, [esi + 0x2d]
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 4cfd2f: lea edx, [esp + 0x10]
        R.push((R.eax >>> 0)); // 4cfd33: push eax
        R.push((R.edx >>> 0)); // 4cfd34: push edx
        R.ecx = (((R.edi + 0x2d) | 0)) | 0; // 4cfd35: lea ecx, [edi + 0x2d]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 4cfd38: call 0x417c10
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4cfd3d: mov cl, byte ptr [esi + 0x35]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4cfd40: mov al, byte ptr [edi + 0x35]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.shl(((R.ecx >>> 0) & 0xff), 0x2, 8)) & 0xff) << 0)) | 0; // 4cfd43: shl cl, 2
        R.ecx = ((R.ecx & 0xffffff00) | (((R.sar(((R.ecx >>> 0) & 0xff), 0x2, 8)) & 0xff) << 0)) | 0; // 4cfd46: sar cl, 2
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 4cfd49: xor cl, al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) & 0x3f, 8)) & 0xff) << 0)) | 0; // 4cfd4b: and cl, 0x3f
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 4cfd4e: xor cl, al
        R.m.w8(((R.edi + 0x35) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 4cfd50: mov byte ptr [edi + 0x35], cl
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4cfd53: mov al, byte ptr [esi + 0x35]
        R.eax = ((R.eax & 0xffffff00) | (((R.shl(((R.eax >>> 0) & 0xff), 0x1, 8)) & 0xff) << 0)) | 0; // 4cfd56: shl al, 1
        R.eax = ((R.eax & 0xffffff00) | (((R.sar(((R.eax >>> 0) & 0xff), 0x1, 8)) & 0xff) << 0)) | 0; // 4cfd58: sar al, 1
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 4cfd5a: xor al, cl
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0x40, 8)) & 0xff) << 0)) | 0; // 4cfd5c: and al, 0x40
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 4cfd5e: xor al, cl
        R.m.w8(((R.edi + 0x35) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4cfd60: mov byte ptr [edi + 0x35], al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4cfd63: mov cl, byte ptr [esi + 0x35]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 4cfd66: xor al, cl
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0x7f, 8)) & 0xff) << 0)) | 0; // 4cfd68: and al, 0x7f
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 4cfd6a: xor al, cl
        R.m.w8(((R.edi + 0x35) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4cfd6c: mov byte ptr [edi + 0x35], al
        R.eax = (R.m.u32(((R.esi + 0x36) | 0) >>> 0)) | 0; // 4cfd6f: mov eax, dword ptr [esi + 0x36]
        R.m.w32(((R.edi + 0x36) | 0) >>> 0, (R.eax >>> 0)); // 4cfd72: mov dword ptr [edi + 0x36], eax
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x3a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4cfd75: mov cl, byte ptr [esi + 0x3a]
        R.m.w8(((R.edi + 0x3a) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 4cfd78: mov byte ptr [edi + 0x3a], cl
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esi + 0x3b) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4cfd7b: mov dx, word ptr [esi + 0x3b]
        R.m.w16(((R.edi + 0x3b) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 4cfd7f: mov word ptr [edi + 0x3b], dx
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x3d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4cfd83: mov al, byte ptr [esi + 0x3d]
        R.m.w8(((R.edi + 0x3d) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4cfd86: mov byte ptr [edi + 0x3d], al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x3e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4cfd89: mov cl, byte ptr [esi + 0x3e]
        R.m.w8(((R.edi + 0x3e) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 4cfd8c: mov byte ptr [edi + 0x3e], cl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x3f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4cfd8f: mov dl, byte ptr [esi + 0x3f]
        R.m.w8(((R.edi + 0x3f) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 4cfd92: mov byte ptr [edi + 0x3f], dl
        R.eax = (R.m.u32(((R.esi + 0x40) | 0) >>> 0)) | 0; // 4cfd95: mov eax, dword ptr [esi + 0x40]
        R.m.w32(((R.edi + 0x40) | 0) >>> 0, (R.eax >>> 0)); // 4cfd98: mov dword ptr [edi + 0x40], eax
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4cfd9b: mov cl, byte ptr [esi + 0x44]
        R.m.w8(((R.edi + 0x44) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 4cfd9e: mov byte ptr [edi + 0x44], cl
        R.edx = (R.m.u32(((R.esi + 0x45) | 0) >>> 0)) | 0; // 4cfda1: mov edx, dword ptr [esi + 0x45]
        R.m.w32(((R.edi + 0x45) | 0) >>> 0, (R.edx >>> 0)); // 4cfda4: mov dword ptr [edi + 0x45], edx
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x49) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4cfda7: mov al, byte ptr [esi + 0x49]
        R.m.w8(((R.edi + 0x49) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4cfdaa: mov byte ptr [edi + 0x49], al
        R.ecx = (R.m.u32(((R.esi + 0x4a) | 0) >>> 0)) | 0; // 4cfdad: mov ecx, dword ptr [esi + 0x4a]
        R.m.w32(((R.edi + 0x4a) | 0) >>> 0, (R.ecx >>> 0)); // 4cfdb0: mov dword ptr [edi + 0x4a], ecx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x4e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4cfdb3: mov dl, byte ptr [esi + 0x4e]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x4f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4cfdb6: mov cl, byte ptr [edi + 0x4f]
        R.m.w8(((R.edi + 0x4e) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 4cfdb9: mov byte ptr [edi + 0x4e], dl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x4f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4cfdbc: mov dl, byte ptr [esi + 0x4f]
        R.eax = ((R.eax & 0xffffff00) | (((((R.ecx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 4cfdbf: mov al, cl
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 4cfdc1: xor al, dl
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xf, 8)) & 0xff) << 0)) | 0; // 4cfdc3: and al, 0xf
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 4cfdc5: xor al, cl
        R.m.w8(((R.edi + 0x4f) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4cfdc7: mov byte ptr [edi + 0x4f], al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x4f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4cfdca: mov cl, byte ptr [esi + 0x4f]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 4cfdcd: xor al, cl
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xf, 8)) & 0xff) << 0)) | 0; // 4cfdcf: and al, 0xf
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 4cfdd1: xor al, cl
        R.m.w8(((R.edi + 0x4f) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4cfdd3: mov byte ptr [edi + 0x4f], al
        R.edi = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 4cfdd6: mov edi, dword ptr [edi]
        R.ecx = (R.m.u32(((0xae2d0c) | 0) >>> 0)) | 0; // 4cfdd8: mov ecx, dword ptr [0xae2d0c]
        R.eax = (((R.edi + R.edi * 4) | 0)) | 0; // 4cfdde: lea eax, [edi + edi*4]
        R.eax = (R.shl((R.eax >>> 0), 0x4, 32)) | 0; // 4cfde1: shl eax, 4
        R.eax = (R.sub((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 4cfde4: sub eax, edi
        R.m.w32(((R.eax + R.ecx) | 0) >>> 0, (R.ebx >>> 0)); // 4cfde6: mov dword ptr [eax + ecx], ebx
        R.esi = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 4cfde9: mov esi, dword ptr [esi + 4]
        R.eax = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 4cfdec: mov eax, dword ptr [0xae23b4]
        R.edx = (((R.esi + R.esi * 8) | 0)) | 0; // 4cfdf1: lea edx, [esi + esi*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 4cfdf4: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.esi >>> 0), 32)) | 0; // 4cfdf7: add edx, esi
        R.eax = (R.add((R.eax >>> 0), (R.esi >>> 0), 32)) | 0; // 4cfdf9: add eax, esi
        R.ecx = (((R.eax + R.edx * 4) | 0)) | 0; // 4cfdfb: lea ecx, [eax + edx*4]
        R.push((R.ecx >>> 0)); // 4cfdfe: push ecx
        R.ecx = (R.m.u32(((0xae2a38) | 0) >>> 0)) | 0; // 4cfdff: mov ecx, dword ptr [0xae2a38]
        R.call(0x5a0590, { n: 1, thisEcx: true, calleeClean: true }); // 4cfe05: call 0x5a0590
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4cfe0a: test eax, eax
        if (R.zf) { pc = 0x4cfe15; continue; } // 4cfe0c: je 0x4cfe15
        pc = 0x4cfe0e; continue;
      case 0x4cfe0e:
        R.ecx = ((R.eax >>> 0)) | 0; // 4cfe0e: mov ecx, eax
        R.call(0x598370, { n: 134, thisEcx: true, calleeClean: false }); // 4cfe10: call 0x598370
        pc = 0x4cfe15; continue;
      case 0x4cfe15:
        R.edi = (R.pop()) | 0; // 4cfe15: pop edi
        R.esi = (R.pop()) | 0; // 4cfe16: pop esi
        R.ebp = (R.pop()) | 0; // 4cfe17: pop ebp
        R.eax = (0x1) | 0; // 4cfe18: mov eax, 1
        R.ebx = (R.pop()) | 0; // 4cfe1d: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x218, 32)) | 0; // 4cfe1e: add esp, 0x218
        return R.ret(2); // 4cfe24: ret 8
      case 0x4cfe27:
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 4cfe27: lea eax, [eax + eax*4]
        R.eax = (R.shl((R.eax >>> 0), 0x4, 32)) | 0; // 4cfe2a: shl eax, 4
        R.push((R.eax >>> 0)); // 4cfe2d: push eax
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 4cfe2e: call 0x944e46
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 4cfe33: add esp, 4
        pc = 0x4cfe36; continue;
      case 0x4cfe36:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4cfe36: test eax, eax
        R.m.w32(((R.ebp) | 0) >>> 0, (R.eax >>> 0)); // 4cfe38: mov dword ptr [ebp], eax
        if (!R.zf) { pc = 0x4cfea0; continue; } // 4cfe3b: jne 0x4cfea0
        pc = 0x4cfe3d; continue;
      case 0x4cfe3d:
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 4cfe3d: lea ecx, [esp + 0x28]
        R.edx = (((R.esp + 0x128) | 0)) | 0; // 4cfe41: lea edx, [esp + 0x128]
        R.push((R.ecx >>> 0)); // 4cfe48: push ecx
        R.push((R.edx >>> 0)); // 4cfe49: push edx
        R.push(0x0); // 4cfe4a: push 0
        R.push(0x0); // 4cfe4c: push 0
        R.push(0x9a8190); // 4cfe4e: push 0x9a8190
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 4cfe53: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 4cfe58: add esp, 0x14
        R.eax = (((R.esp + 0x28) | 0)) | 0; // 4cfe5b: lea eax, [esp + 0x28]
        R.ecx = (((R.esp + 0x128) | 0)) | 0; // 4cfe5f: lea ecx, [esp + 0x128]
        R.push(0x1637); // 4cfe66: push 0x1637
        R.push((R.eax >>> 0)); // 4cfe6b: push eax
        R.push((R.ecx >>> 0)); // 4cfe6c: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 4cfe6d: call 0x90d130
        R.push((R.eax >>> 0)); // 4cfe72: push eax
        R.push(0x9870e8); // 4cfe73: push 0x9870e8
        R.push(0xae24d0); // 4cfe78: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 4cfe7d: call 0x944c9f
        R.push(0x0); // 4cfe82: push 0
        R.push(0xae24d0); // 4cfe84: push 0xae24d0
        R.push(0x9870e0); // 4cfe89: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 4cfe8e: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 4cfe93: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 4cfe96: mov dword ptr [0xb67a34], 0
        pc = 0x4cfea0; continue;
      case 0x4cfea0:
        R.edx = (R.logic((R.edx >>> 0) | 0xffffffff, 32)) | 0; // 4cfea0: or edx, 0xffffffff
        pc = 0x4cfea3; continue;
      case 0x4cfea3:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x4f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4cfea3: mov al, byte ptr [esi + 0x4f]
        R.eax = ((R.eax & 0xffffff00) | (((R.shr(((R.eax >>> 0) & 0xff), 0x4, 8)) & 0xff) << 0)) | 0; // 4cfea6: shr al, 4
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 4cfea9: movsx eax, al
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 4cfeac: dec eax
        R.sub((R.eax >>> 0), 0x7, 32); // 4cfead: cmp eax, 7
        if (!R.cBE) { pc = 0x4cfecf; continue; } // 4cfeb0: ja 0x4cfecf
        pc = 0x4cfeb2; continue;
      case 0x4cfeb2:
        pc = [0x4cfeb9, 0x4cfebf, 0x4cfec5, 0x4cfecb, 0x4cfecb, 0x4cfecb, 0x4cfecf, 0x4cfecb][R.eax >>> 0]; continue; // 4cfeb2: jmp dword ptr [eax*4 + 0x4d01b8]
      case 0x4cfeb9:
        R.m.w8(((R.esi + 0x3d) | 0) >>> 0, 0x4b); // 4cfeb9: mov byte ptr [esi + 0x3d], 0x4b
        pc = 0x4cfecf; continue; // 4cfebd: jmp 0x4cfecf
      case 0x4cfebf:
        R.m.w8(((R.esi + 0x3d) | 0) >>> 0, 0x32); // 4cfebf: mov byte ptr [esi + 0x3d], 0x32
        pc = 0x4cfecf; continue; // 4cfec3: jmp 0x4cfecf
      case 0x4cfec5:
        R.m.w8(((R.esi + 0x3d) | 0) >>> 0, 0x28); // 4cfec5: mov byte ptr [esi + 0x3d], 0x28
        pc = 0x4cfecf; continue; // 4cfec9: jmp 0x4cfecf
      case 0x4cfecb:
        R.m.w8(((R.esi + 0x3d) | 0) >>> 0, 0x0); // 4cfecb: mov byte ptr [esi + 0x3d], 0
        pc = 0x4cfecf; continue;
      case 0x4cfecf:
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 4cfecf: mov eax, dword ptr [esi + 4]
        R.ebx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 4cfed2: mov ebx, dword ptr [esp + 0x20]
        R.m.w8(((R.esi + 0x49) | 0) >>> 0, 0x0); // 4cfed6: mov byte ptr [esi + 0x49], 0
        R.m.w32(((R.esi + 0x4a) | 0) >>> 0, (R.edx >>> 0)); // 4cfeda: mov dword ptr [esi + 0x4a], edx
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 4cfedd: mov edx, dword ptr [0xae23b4]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 4cfee3: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 4cfee6: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 4cfee9: add ecx, eax
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 4cfeeb: add edx, eax
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 4cfeed: lea eax, [edx + ecx*4]
        R.ecx = ((R.esi >>> 0)) | 0; // 4cfef0: mov ecx, esi
        R.push((R.eax >>> 0)); // 4cfef2: push eax
        R.push((R.ebx >>> 0)); // 4cfef3: push ebx
        R.call(0x866ee0, { n: 2, thisEcx: true, calleeClean: true }); // 4cfef4: call 0x866ee0
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 4cfef9: mov eax, dword ptr [esi]
        R.m.w16(((R.esi + 0x3b) | 0) >>> 0, 0x0); // 4cfefb: mov word ptr [esi + 0x3b], 0
        R.edx = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 4cff01: mov edx, dword ptr [ebp + 8]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 4cff04: lea ecx, [eax + eax*4]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 4cff07: shl ecx, 4
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 4cff0a: sub ecx, eax
        R.eax = (R.m.u32(((0xae2d0c) | 0) >>> 0)) | 0; // 4cff0c: mov eax, dword ptr [0xae2d0c]
        R.m.w32(((R.ecx + R.eax) | 0) >>> 0, (R.edx >>> 0)); // 4cff11: mov dword ptr [ecx + eax], edx
        R.eax = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 4cff14: mov eax, dword ptr [ebp + 8]
        R.ecx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 4cff17: mov ecx, dword ptr [ebp]
        R.edi = (((R.eax + R.eax * 4) | 0)) | 0; // 4cff1a: lea edi, [eax + eax*4]
        R.edi = (R.shl((R.edi >>> 0), 0x4, 32)) | 0; // 4cff1d: shl edi, 4
        R.edi = (R.add((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 4cff20: add edi, ecx
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 4cff22: inc eax
        R.m.w32(((R.ebp + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 4cff23: mov dword ptr [ebp + 8], eax
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 4cff26: mov ecx, dword ptr [esi]
        R.m.w32(((R.edi) | 0) >>> 0, (R.ecx >>> 0)); // 4cff28: mov dword ptr [edi], ecx
        R.edx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 4cff2a: mov edx, dword ptr [esi + 4]
        R.m.w32(((R.edi + 0x4) | 0) >>> 0, (R.edx >>> 0)); // 4cff2d: mov dword ptr [edi + 4], edx
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 4cff30: mov eax, dword ptr [esi + 8]
        R.m.w32(((R.edi + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 4cff33: mov dword ptr [edi + 8], eax
        R.ecx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 4cff36: mov ecx, dword ptr [esi + 0xc]
        R.eax = ((R.esi >>> 0)) | 0; // 4cff39: mov eax, esi
        R.m.w32(((R.edi + 0xc) | 0) >>> 0, (R.ecx >>> 0)); // 4cff3b: mov dword ptr [edi + 0xc], ecx
        R.ecx = (((R.edi + 0x10) | 0)) | 0; // 4cff3e: lea ecx, [edi + 0x10]
        R.eax = (R.sub((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 4cff41: sub eax, edi
        R.edx = (0x3) | 0; // 4cff43: mov edx, 3
        pc = 0x4cff48; continue;
      case 0x4cff48:
        R.ebp = (R.m.u32(((R.eax + R.ecx) | 0) >>> 0)) | 0; // 4cff48: mov ebp, dword ptr [eax + ecx]
        R.m.w32(((R.ecx) | 0) >>> 0, (R.ebp >>> 0)); // 4cff4b: mov dword ptr [ecx], ebp
        R.ecx = (R.add((R.ecx >>> 0), 0x4, 32)) | 0; // 4cff4d: add ecx, 4
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 4cff50: dec edx
        if (!R.zf) { pc = 0x4cff48; continue; } // 4cff51: jne 0x4cff48
        pc = 0x4cff53; continue;
      case 0x4cff53:
        R.ebp = (0xffffffe4) | 0; // 4cff53: mov ebp, 0xffffffe4
        R.ecx = (((R.edi + 0x1c) | 0)) | 0; // 4cff58: lea ecx, [edi + 0x1c]
        R.ebp = (R.sub((R.ebp >>> 0), (R.edi >>> 0), 32)) | 0; // 4cff5b: sub ebp, edi
        pc = 0x4cff5d; continue;
      case 0x4cff5d:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + R.eax) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4cff5d: mov dl, byte ptr [ecx + eax]
        R.m.w8(((R.ecx) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 4cff60: mov byte ptr [ecx], dl
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 4cff62: inc ecx
        R.edx = (((R.ecx + R.ebp) | 0)) | 0; // 4cff63: lea edx, [ecx + ebp]
        R.sub((R.edx >>> 0), 0x5, 32); // 4cff66: cmp edx, 5
        if (R.cf) { pc = 0x4cff5d; continue; } // 4cff69: jb 0x4cff5d
        pc = 0x4cff6b; continue;
      case 0x4cff6b:
        R.eax = (R.m.u32(((R.esi + 0x21) | 0) >>> 0)) | 0; // 4cff6b: mov eax, dword ptr [esi + 0x21]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 4cff6e: lea ecx, [esp + 0x10]
        R.m.w32(((R.edi + 0x21) | 0) >>> 0, (R.eax >>> 0)); // 4cff72: mov dword ptr [edi + 0x21], eax
        R.eax = (((R.esi + 0x25) | 0)) | 0; // 4cff75: lea eax, [esi + 0x25]
        R.push((R.eax >>> 0)); // 4cff78: push eax
        R.push((R.ecx >>> 0)); // 4cff79: push ecx
        R.ecx = (((R.edi + 0x25) | 0)) | 0; // 4cff7a: lea ecx, [edi + 0x25]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 4cff7d: call 0x417c10
        R.eax = (((R.esi + 0x2d) | 0)) | 0; // 4cff82: lea eax, [esi + 0x2d]
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 4cff85: lea edx, [esp + 0x10]
        R.push((R.eax >>> 0)); // 4cff89: push eax
        R.push((R.edx >>> 0)); // 4cff8a: push edx
        R.ecx = (((R.edi + 0x2d) | 0)) | 0; // 4cff8b: lea ecx, [edi + 0x2d]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 4cff8e: call 0x417c10
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4cff93: mov cl, byte ptr [esi + 0x35]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4cff96: mov al, byte ptr [edi + 0x35]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.shl(((R.ecx >>> 0) & 0xff), 0x2, 8)) & 0xff) << 0)) | 0; // 4cff99: shl cl, 2
        R.ecx = ((R.ecx & 0xffffff00) | (((R.sar(((R.ecx >>> 0) & 0xff), 0x2, 8)) & 0xff) << 0)) | 0; // 4cff9c: sar cl, 2
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 4cff9f: xor cl, al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) & 0x3f, 8)) & 0xff) << 0)) | 0; // 4cffa1: and cl, 0x3f
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 4cffa4: xor cl, al
        R.m.w8(((R.edi + 0x35) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 4cffa6: mov byte ptr [edi + 0x35], cl
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4cffa9: mov al, byte ptr [esi + 0x35]
        R.eax = ((R.eax & 0xffffff00) | (((R.shl(((R.eax >>> 0) & 0xff), 0x1, 8)) & 0xff) << 0)) | 0; // 4cffac: shl al, 1
        R.eax = ((R.eax & 0xffffff00) | (((R.sar(((R.eax >>> 0) & 0xff), 0x1, 8)) & 0xff) << 0)) | 0; // 4cffae: sar al, 1
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 4cffb0: xor al, cl
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0x40, 8)) & 0xff) << 0)) | 0; // 4cffb2: and al, 0x40
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 4cffb4: xor al, cl
        R.m.w8(((R.edi + 0x35) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4cffb6: mov byte ptr [edi + 0x35], al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4cffb9: mov cl, byte ptr [esi + 0x35]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 4cffbc: xor al, cl
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0x7f, 8)) & 0xff) << 0)) | 0; // 4cffbe: and al, 0x7f
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 4cffc0: xor al, cl
        R.m.w8(((R.edi + 0x35) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4cffc2: mov byte ptr [edi + 0x35], al
        R.eax = (R.m.u32(((R.esi + 0x36) | 0) >>> 0)) | 0; // 4cffc5: mov eax, dword ptr [esi + 0x36]
        R.m.w32(((R.edi + 0x36) | 0) >>> 0, (R.eax >>> 0)); // 4cffc8: mov dword ptr [edi + 0x36], eax
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x3a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4cffcb: mov cl, byte ptr [esi + 0x3a]
        R.m.w8(((R.edi + 0x3a) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 4cffce: mov byte ptr [edi + 0x3a], cl
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esi + 0x3b) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4cffd1: mov dx, word ptr [esi + 0x3b]
        R.m.w16(((R.edi + 0x3b) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 4cffd5: mov word ptr [edi + 0x3b], dx
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x3d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4cffd9: mov al, byte ptr [esi + 0x3d]
        R.m.w8(((R.edi + 0x3d) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4cffdc: mov byte ptr [edi + 0x3d], al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x3e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4cffdf: mov cl, byte ptr [esi + 0x3e]
        R.m.w8(((R.edi + 0x3e) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 4cffe2: mov byte ptr [edi + 0x3e], cl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x3f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4cffe5: mov dl, byte ptr [esi + 0x3f]
        R.m.w8(((R.edi + 0x3f) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 4cffe8: mov byte ptr [edi + 0x3f], dl
        R.eax = (R.m.u32(((R.esi + 0x40) | 0) >>> 0)) | 0; // 4cffeb: mov eax, dword ptr [esi + 0x40]
        R.m.w32(((R.edi + 0x40) | 0) >>> 0, (R.eax >>> 0)); // 4cffee: mov dword ptr [edi + 0x40], eax
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4cfff1: mov cl, byte ptr [esi + 0x44]
        R.m.w8(((R.edi + 0x44) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 4cfff4: mov byte ptr [edi + 0x44], cl
        R.edx = (R.m.u32(((R.esi + 0x45) | 0) >>> 0)) | 0; // 4cfff7: mov edx, dword ptr [esi + 0x45]
        R.m.w32(((R.edi + 0x45) | 0) >>> 0, (R.edx >>> 0)); // 4cfffa: mov dword ptr [edi + 0x45], edx
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x49) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4cfffd: mov al, byte ptr [esi + 0x49]
        R.m.w8(((R.edi + 0x49) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4d0000: mov byte ptr [edi + 0x49], al
        R.ecx = (R.m.u32(((R.esi + 0x4a) | 0) >>> 0)) | 0; // 4d0003: mov ecx, dword ptr [esi + 0x4a]
        R.m.w32(((R.edi + 0x4a) | 0) >>> 0, (R.ecx >>> 0)); // 4d0006: mov dword ptr [edi + 0x4a], ecx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x4e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4d0009: mov dl, byte ptr [esi + 0x4e]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x4f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4d000c: mov cl, byte ptr [edi + 0x4f]
        R.m.w8(((R.edi + 0x4e) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 4d000f: mov byte ptr [edi + 0x4e], dl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x4f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4d0012: mov dl, byte ptr [esi + 0x4f]
        R.eax = ((R.eax & 0xffffff00) | (((((R.ecx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 4d0015: mov al, cl
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 4d0017: xor al, dl
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xf, 8)) & 0xff) << 0)) | 0; // 4d0019: and al, 0xf
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 4d001b: xor al, cl
        R.m.w8(((R.edi + 0x4f) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4d001d: mov byte ptr [edi + 0x4f], al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x4f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4d0020: mov cl, byte ptr [esi + 0x4f]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 4d0023: xor al, cl
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xf, 8)) & 0xff) << 0)) | 0; // 4d0025: and al, 0xf
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 4d0027: xor al, cl
        R.m.w8(((R.edi + 0x4f) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4d0029: mov byte ptr [edi + 0x4f], al
        pc = 0x4d002c; continue;
      case 0x4d002c:
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 4d002c: mov eax, dword ptr [esi + 0xc]
        R.m.w32(((R.ebx + 0x4e) | 0) >>> 0, (R.eax >>> 0)); // 4d002f: mov dword ptr [ebx + 0x4e], eax
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4d0032: mov cl, byte ptr [esi + 0x35]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) & 0x3f, 8)) & 0xff) << 0)) | 0; // 4d0035: and cl, 0x3f
        R.sub(((R.ecx >>> 0) & 0xff), 0x2, 8); // 4d0038: cmp cl, 2
        if (!R.zf) { pc = 0x4d0051; continue; } // 4d003b: jne 0x4d0051
        pc = 0x4d003d; continue;
      case 0x4d003d:
        R.eax = (R.m.u32(((R.ebx + 0x61) | 0) >>> 0)) | 0; // 4d003d: mov eax, dword ptr [ebx + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4d0040: test eax, eax
        if (R.zf) { pc = 0x4d0051; continue; } // 4d0042: je 0x4d0051
        pc = 0x4d0044; continue;
      case 0x4d0044:
        R.push(0x0); // 4d0044: push 0
        R.push(0x14); // 4d0046: push 0x14
        R.push((R.ebx >>> 0)); // 4d0048: push ebx
        R.call(0x544710, { n: 3, thisEcx: false, calleeClean: false }); // 4d0049: call 0x544710
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 4d004e: add esp, 0xc
        pc = 0x4d0051; continue;
      case 0x4d0051:
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 4d0051: mov eax, dword ptr [esi + 4]
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 4d0054: mov ecx, dword ptr [0xae23b4]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 4d005a: add ecx, eax
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 4d005c: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 4d005f: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 4d0062: add edx, eax
        R.edx = (((R.ecx + R.edx * 4) | 0)) | 0; // 4d0064: lea edx, [ecx + edx*4]
        R.ecx = (R.m.u32(((0xae2a38) | 0) >>> 0)) | 0; // 4d0067: mov ecx, dword ptr [0xae2a38]
        R.push((R.edx >>> 0)); // 4d006d: push edx
        R.call(0x5a0590, { n: 1, thisEcx: true, calleeClean: true }); // 4d006e: call 0x5a0590
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 4d0073: xor edi, edi
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 4d0075: cmp eax, edi
        if (R.zf) { pc = 0x4d0080; continue; } // 4d0077: je 0x4d0080
        pc = 0x4d0079; continue;
      case 0x4d0079:
        R.ecx = ((R.eax >>> 0)) | 0; // 4d0079: mov ecx, eax
        R.call(0x598370, { n: 0, thisEcx: true, calleeClean: false }); // 4d007b: call 0x598370
        pc = 0x4d0080; continue;
      case 0x4d0080:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x230) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4d0080: mov al, byte ptr [esp + 0x230]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x3d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4d0087: mov cl, byte ptr [ebx + 0x3d]
        R.sub(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 4d008a: cmp al, cl
        if (R.zf) { pc = 0x4cfe15; continue; } // 4d008c: je 0x4cfe15
        pc = 0x4d0092; continue;
      case 0x4d0092:
        R.ecx = (R.m.u32(((R.ebx + 0x39) | 0) >>> 0)) | 0; // 4d0092: mov ecx, dword ptr [ebx + 0x39]
        R.push((R.edi >>> 0)); // 4d0095: push edi
        R.push(0x1); // 4d0096: push 1
        R.push((R.edi >>> 0)); // 4d0098: push edi
        R.push((R.ebx >>> 0)); // 4d0099: push ebx
        R.push((R.ecx >>> 0)); // 4d009a: push ecx
        R.call(0x53c190, { n: 5, thisEcx: false, calleeClean: false }); // 4d009b: call 0x53c190
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 4d00a0: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4d00a3: test eax, eax
        if (!R.zf) { pc = 0x4d00d6; continue; } // 4d00a5: jne 0x4d00d6
        pc = 0x4d00a7; continue;
      case 0x4d00a7:
        R.edx = (((R.esp + 0x128) | 0)) | 0; // 4d00a7: lea edx, [esp + 0x128]
        R.eax = (((R.esp + 0x28) | 0)) | 0; // 4d00ae: lea eax, [esp + 0x28]
        R.push((R.edx >>> 0)); // 4d00b2: push edx
        R.push((R.eax >>> 0)); // 4d00b3: push eax
        R.push((R.edi >>> 0)); // 4d00b4: push edi
        R.push((R.edi >>> 0)); // 4d00b5: push edi
        R.push(0x9a8190); // 4d00b6: push 0x9a8190
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 4d00bb: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 4d00c0: add esp, 0x14
        R.ecx = (((R.esp + 0x128) | 0)) | 0; // 4d00c3: lea ecx, [esp + 0x128]
        R.edx = (((R.esp + 0x28) | 0)) | 0; // 4d00ca: lea edx, [esp + 0x28]
        R.push(0x1672); // 4d00ce: push 0x1672
        R.push((R.ecx >>> 0)); // 4d00d3: push ecx
        pc = 0x4d0139; continue; // 4d00d4: jmp 0x4d0139
      case 0x4d00d6:
        R.esi = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 4d00d6: mov esi, dword ptr [esi + 4]
        R.ecx = (R.m.u32(((R.esp + 0x230) | 0) >>> 0)) | 0; // 4d00d9: mov ecx, dword ptr [esp + 0x230]
        R.push((R.edi >>> 0)); // 4d00e0: push edi
        R.eax = (((R.ebx + 0x3e) | 0)) | 0; // 4d00e1: lea eax, [ebx + 0x3e]
        R.push(0x1); // 4d00e4: push 1
        R.edx = (((R.esi + R.esi * 8) | 0)) | 0; // 4d00e6: lea edx, [esi + esi*8]
        R.push((R.eax >>> 0)); // 4d00e9: push eax
        R.eax = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 4d00ea: mov eax, dword ptr [0xae23b4]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 4d00ef: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.esi >>> 0), 32)) | 0; // 4d00f2: add edx, esi
        R.eax = (R.add((R.eax >>> 0), (R.esi >>> 0), 32)) | 0; // 4d00f4: add eax, esi
        R.push((R.ecx >>> 0)); // 4d00f6: push ecx
        R.push((R.ebx >>> 0)); // 4d00f7: push ebx
        R.ecx = (((R.eax + R.edx * 4) | 0)) | 0; // 4d00f8: lea ecx, [eax + edx*4]
        R.push((R.ecx >>> 0)); // 4d00fb: push ecx
        R.call(0x53bd10, { n: 6, thisEcx: false, calleeClean: false }); // 4d00fc: call 0x53bd10
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 4d0101: add esp, 0x18
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4d0104: test eax, eax
        if (!R.zf) { pc = 0x4cfe15; continue; } // 4d0106: jne 0x4cfe15
        pc = 0x4d010c; continue;
      case 0x4d010c:
        R.edx = (((R.esp + 0x128) | 0)) | 0; // 4d010c: lea edx, [esp + 0x128]
        R.eax = (((R.esp + 0x28) | 0)) | 0; // 4d0113: lea eax, [esp + 0x28]
        R.push((R.edx >>> 0)); // 4d0117: push edx
        R.push((R.eax >>> 0)); // 4d0118: push eax
        R.push((R.edi >>> 0)); // 4d0119: push edi
        R.push((R.edi >>> 0)); // 4d011a: push edi
        R.push(0x9a8190); // 4d011b: push 0x9a8190
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 4d0120: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 4d0125: add esp, 0x14
        R.ecx = (((R.esp + 0x128) | 0)) | 0; // 4d0128: lea ecx, [esp + 0x128]
        R.edx = (((R.esp + 0x28) | 0)) | 0; // 4d012f: lea edx, [esp + 0x28]
        R.push(0x167a); // 4d0133: push 0x167a
        R.push((R.ecx >>> 0)); // 4d0138: push ecx
        pc = 0x4d0139; continue;
      case 0x4d0139:
        R.push((R.edx >>> 0)); // 4d0139: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 4d013a: call 0x90d130
        R.push((R.eax >>> 0)); // 4d013f: push eax
        R.push(0x9870e8); // 4d0140: push 0x9870e8
        R.push(0xae24d0); // 4d0145: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 4d014a: call 0x944c9f
        R.push((R.edi >>> 0)); // 4d014f: push edi
        R.push(0xae24d0); // 4d0150: push 0xae24d0
        R.push(0x9870e0); // 4d0155: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 4d015a: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 4d015f: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.edi >>> 0)); // 4d0162: mov dword ptr [0xb67a34], edi
        pc = 0x4d0168; continue;
      case 0x4d0168:
        R.edi = (R.pop()) | 0; // 4d0168: pop edi
        R.esi = (R.pop()) | 0; // 4d0169: pop esi
        R.ebp = (R.pop()) | 0; // 4d016a: pop ebp
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4d016b: xor eax, eax
        R.ebx = (R.pop()) | 0; // 4d016d: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x218, 32)) | 0; // 4d016e: add esp, 0x218
        return R.ret(2); // 4d0174: ret 8
      default: throw new Error(`f_4cf720: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
