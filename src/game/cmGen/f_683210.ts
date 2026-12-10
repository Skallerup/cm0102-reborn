// 0x683210 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_683210(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x683210;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x683210:
        R.push((R.ecx >>> 0)); // 683210: push ecx
        R.push((R.ebx >>> 0)); // 683211: push ebx
        R.ebx = (R.m.u32(((0xb679fc) | 0) >>> 0)) | 0; // 683212: mov ebx, dword ptr [0xb679fc]
        R.push((R.ebp >>> 0)); // 683218: push ebp
        R.push((R.esi >>> 0)); // 683219: push esi
        R.esi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 68321a: mov esi, dword ptr [esp + 0x14]
        R.ebp = (R.m.u32(((R.ebx + 0xad) | 0) >>> 0)) | 0; // 68321e: mov ebp, dword ptr [ebx + 0xad]
        R.push((R.edi >>> 0)); // 683224: push edi
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ebp >>> 0)); // 683225: mov dword ptr [esp + 0x10], ebp
        R.sub(R.m.u32(((R.esi) | 0) >>> 0), 0x0, 32); // 683229: cmp dword ptr [esi], 0
        if (R.zf) { pc = 0x6833e6; continue; } // 68322c: je 0x6833e6
        pc = 0x683232; continue;
      case 0x683232:
        R.edi = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 683232: mov edi, dword ptr [esp + 0x1c]
        R.sub(R.m.u32(((R.edi) | 0) >>> 0), 0x0, 32); // 683236: cmp dword ptr [edi], 0
        if (R.zf) { pc = 0x6833e6; continue; } // 683239: je 0x6833e6
        pc = 0x68323f; continue;
      case 0x68323f:
        R.eax = (R.m.u32(((0xb67a00) | 0) >>> 0)) | 0; // 68323f: mov eax, dword ptr [0xb67a00]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 683244: test eax, eax
        if (R.zf) { pc = 0x68326a; continue; } // 683246: je 0x68326a
        pc = 0x683248; continue;
      case 0x683248:
        R.push((R.edi >>> 0)); // 683248: push edi
        R.push((R.esi >>> 0)); // 683249: push esi
        R.callInd((R.eax >>> 0)); // 68324a: call eax
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 68324c: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 68324f: test eax, eax
        if (R.zf) { pc = 0x683264; continue; } // 683251: je 0x683264
        pc = 0x683253; continue;
      case 0x683253:
        R.push((R.edi >>> 0)); // 683253: push edi
        R.push((R.esi >>> 0)); // 683254: push esi
        R.callInd(R.m.u32(((0xb67a00) | 0) >>> 0)); // 683255: call dword ptr [0xb67a00]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 68325b: add esp, 8
        R.edi = (R.pop()) | 0; // 68325e: pop edi
        R.esi = (R.pop()) | 0; // 68325f: pop esi
        R.ebp = (R.pop()) | 0; // 683260: pop ebp
        R.ebx = (R.pop()) | 0; // 683261: pop ebx
        R.ecx = (R.pop()) | 0; // 683262: pop ecx
        return R.ret(0); // 683263: ret 
      case 0x683264:
        R.ebx = (R.m.u32(((0xb679fc) | 0) >>> 0)) | 0; // 683264: mov ebx, dword ptr [0xb679fc]
        pc = 0x68326a; continue;
      case 0x68326a:
        R.ecx = (((R.ebp * 8) | 0)) | 0; // 68326a: lea ecx, [ebp*8]
        R.ecx = (R.sub((R.ecx >>> 0), (R.ebp >>> 0), 32)) | 0; // 683271: sub ecx, ebp
        R.ecx = (R.shl((R.ecx >>> 0), 0x1, 32)) | 0; // 683273: shl ecx, 1
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.ecx + R.esi + 0x19) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 683275: mov dx, word ptr [ecx + esi + 0x19]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ecx + R.edi + 0x19) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 68327a: mov ax, word ptr [ecx + edi + 0x19]
        R.sub(((R.edx >>> 0) & 0xffff), ((R.eax >>> 0) & 0xffff), 16); // 68327f: cmp dx, ax
        if (R.zf) { pc = 0x683292; continue; } // 683282: je 0x683292
        pc = 0x683284; continue;
      case 0x683284:
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 683284: movsx eax, ax
        R.ecx = (((((R.edx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 683287: movsx ecx, dx
        R.edi = (R.pop()) | 0; // 68328a: pop edi
        R.esi = (R.pop()) | 0; // 68328b: pop esi
        R.ebp = (R.pop()) | 0; // 68328c: pop ebp
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 68328d: sub eax, ecx
        R.ebx = (R.pop()) | 0; // 68328f: pop ebx
        R.ecx = (R.pop()) | 0; // 683290: pop ecx
        return R.ret(0); // 683291: ret 
      case 0x683292:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + R.esi + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 683292: mov al, byte ptr [ecx + esi + 0x11]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 683296: test al, al
        if (!R.zf) { pc = 0x6832c2; continue; } // 683298: jne 0x6832c2
        pc = 0x68329a; continue;
      case 0x68329a:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + R.edi + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 68329a: mov al, byte ptr [ecx + edi + 0x11]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 68329e: test al, al
        if (!R.zf) { pc = 0x6832c2; continue; } // 6832a0: jne 0x6832c2
        pc = 0x6832a2; continue;
      case 0x6832a2:
        R.esi = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 6832a2: mov esi, dword ptr [esi]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 6832a4: test esi, esi
        if (R.zf) { pc = 0x6833e6; continue; } // 6832a6: je 0x6833e6
        pc = 0x6832ac; continue;
      case 0x6832ac:
        R.edi = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 6832ac: mov edi, dword ptr [edi]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 6832ae: test edi, edi
        if (R.zf) { pc = 0x6833e6; continue; } // 6832b0: je 0x6833e6
        pc = 0x6832b6; continue;
      case 0x6832b6:
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 6832b6: mov ecx, dword ptr [edi]
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 6832b8: mov eax, dword ptr [esi]
        R.edi = (R.pop()) | 0; // 6832ba: pop edi
        R.esi = (R.pop()) | 0; // 6832bb: pop esi
        R.ebp = (R.pop()) | 0; // 6832bc: pop ebp
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6832bd: sub eax, ecx
        R.ebx = (R.pop()) | 0; // 6832bf: pop ebx
        R.ecx = (R.pop()) | 0; // 6832c0: pop ecx
        return R.ret(0); // 6832c1: ret 
      case 0x6832c2:
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 6832c2: xor ebp, ebp
        pc = 0x6832c4; continue;
      case 0x6832c4:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 6832c4: mov eax, dword ptr [esp + 0x10]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6832c8: test eax, eax
        if (!R.zf) { pc = 0x6832da; continue; } // 6832ca: jne 0x6832da
        pc = 0x6832cc; continue;
      case 0x6832cc:
        R.sub(R.m.u8(((R.ebx + R.ebp + 0xc5) | 0) >>> 0), 0x6, 8); // 6832cc: cmp byte ptr [ebx + ebp + 0xc5], 6
        if (R.zf) { pc = 0x6833c6; continue; } // 6832d4: je 0x6833c6
        pc = 0x6832da; continue;
      case 0x6832da:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebx + R.ebp + 0xc5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6832da: mov al, byte ptr [ebx + ebp + 0xc5]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6832e1: test al, al
        if (R.zf) { pc = 0x683371; continue; } // 6832e3: je 0x683371
        pc = 0x6832e9; continue;
      case 0x6832e9:
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6832e9: movsx eax, al
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 6832ec: dec eax
        R.sub((R.eax >>> 0), 0x4, 32); // 6832ed: cmp eax, 4
        if (!R.cBE) { pc = 0x683367; continue; } // 6832f0: ja 0x683367
        pc = 0x6832f2; continue;
      case 0x6832f2:
        pc = [0x6832f9, 0x683321, 0x683347, 0x68335b, 0x683335][R.eax >>> 0]; continue; // 6832f2: jmp dword ptr [eax*4 + 0x6833f0]
      case 0x6832f9:
        R.eax = (((R.m.u16(((R.ecx + R.esi + 0x17) | 0) >>> 0)) << 16 >> 16)) | 0; // 6832f9: movsx eax, word ptr [ecx + esi + 0x17]
        R.edx = (((R.m.u16(((R.ecx + R.esi + 0x15) | 0) >>> 0)) << 16 >> 16)) | 0; // 6832fe: movsx edx, word ptr [ecx + esi + 0x15]
        R.ebx = (((R.m.u16(((R.ecx + R.edi + 0x17) | 0) >>> 0)) << 16 >> 16)) | 0; // 683303: movsx ebx, word ptr [ecx + edi + 0x17]
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 683308: sub edx, eax
        R.eax = (((R.m.u16(((R.ecx + R.edi + 0x15) | 0) >>> 0)) << 16 >> 16)) | 0; // 68330a: movsx eax, word ptr [ecx + edi + 0x15]
        R.eax = (R.sub((R.eax >>> 0), (R.ebx >>> 0), 32)) | 0; // 68330f: sub eax, ebx
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 683311: cmp edx, eax
        if (!R.zf) { pc = 0x6833de; continue; } // 683313: jne 0x6833de
        pc = 0x683319; continue;
      case 0x683319:
        R.ebx = (R.m.u32(((0xb679fc) | 0) >>> 0)) | 0; // 683319: mov ebx, dword ptr [0xb679fc]
        pc = 0x683367; continue; // 68331f: jmp 0x683367
      case 0x683321:
        R.edx = (((R.m.u16(((R.ecx + R.esi + 0x15) | 0) >>> 0)) << 16 >> 16)) | 0; // 683321: movsx edx, word ptr [ecx + esi + 0x15]
        R.eax = (((R.m.u16(((R.ecx + R.edi + 0x15) | 0) >>> 0)) << 16 >> 16)) | 0; // 683326: movsx eax, word ptr [ecx + edi + 0x15]
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 68332b: cmp edx, eax
        if (!R.zf) { pc = 0x6833de; continue; } // 68332d: jne 0x6833de
        pc = 0x683333; continue;
      case 0x683333:
        pc = 0x683367; continue; // 683333: jmp 0x683367
      case 0x683335:
        R.edx = (((R.m.u16(((R.esi + 0x31) | 0) >>> 0)) << 16 >> 16)) | 0; // 683335: movsx edx, word ptr [esi + 0x31]
        R.eax = (((R.m.u16(((R.edi + 0x31) | 0) >>> 0)) << 16 >> 16)) | 0; // 683339: movsx eax, word ptr [edi + 0x31]
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 68333d: cmp edx, eax
        if (!R.zf) { pc = 0x6833de; continue; } // 68333f: jne 0x6833de
        pc = 0x683345; continue;
      case 0x683345:
        pc = 0x683367; continue; // 683345: jmp 0x683367
      case 0x683347:
        R.edx = (((R.m.u8(((R.ecx + R.esi + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 683347: movsx edx, byte ptr [ecx + esi + 0x12]
        R.eax = (((R.m.u8(((R.ecx + R.edi + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 68334c: movsx eax, byte ptr [ecx + edi + 0x12]
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 683351: cmp edx, eax
        if (!R.zf) { pc = 0x6833de; continue; } // 683353: jne 0x6833de
        pc = 0x683359; continue;
      case 0x683359:
        pc = 0x683367; continue; // 683359: jmp 0x683367
      case 0x68335b:
        R.edx = (((R.m.u8(((R.esi + 0x4) | 0) >>> 0)) << 24 >> 24)) | 0; // 68335b: movsx edx, byte ptr [esi + 4]
        R.eax = (((R.m.u8(((R.edi + 0x4) | 0) >>> 0)) << 24 >> 24)) | 0; // 68335f: movsx eax, byte ptr [edi + 4]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 683363: sub eax, edx
        if (!R.zf) { pc = 0x6833d6; continue; } // 683365: jne 0x6833d6
        pc = 0x683367; continue;
      case 0x683367:
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 683367: inc ebp
        R.sub((R.ebp >>> 0), 0x4, 32); // 683368: cmp ebp, 4
        if (R.cL) { pc = 0x6832c4; continue; } // 68336b: jl 0x6832c4
        pc = 0x683371; continue;
      case 0x683371:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 683371: mov eax, dword ptr [esp + 0x10]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 683375: test eax, eax
        if (!R.zf) { pc = 0x6833ae; continue; } // 683377: jne 0x6833ae
        pc = 0x683379; continue;
      case 0x683379:
        R.ecx = ((R.ecx & 0xffff0000) | (((((R.m.u8(((R.esi + 0x11) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 683379: movsx cx, byte ptr [esi + 0x11]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ebx + 0xa7) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 68337e: mov ax, word ptr [ebx + 0xa7]
        R.sub(((R.ecx >>> 0) & 0xffff), ((R.eax >>> 0) & 0xffff), 16); // 683385: cmp cx, ax
        if (!R.zf) { pc = 0x6833ae; continue; } // 683388: jne 0x6833ae
        pc = 0x68338a; continue;
      case 0x68338a:
        R.edx = ((R.edx & 0xffff0000) | (((((R.m.u8(((R.edi + 0x11) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 68338a: movsx dx, byte ptr [edi + 0x11]
        R.sub(((R.edx >>> 0) & 0xffff), ((R.eax >>> 0) & 0xffff), 16); // 68338f: cmp dx, ax
        if (!R.zf) { pc = 0x6833ae; continue; } // 683392: jne 0x6833ae
        pc = 0x683394; continue;
      case 0x683394:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 683394: mov eax, dword ptr [edi]
        R.eax = (R.m.u32(((R.eax + 0x69) | 0) >>> 0)) | 0; // 683396: mov eax, dword ptr [eax + 0x69]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 683399: test eax, eax
        if (R.zf) { pc = 0x6833ae; continue; } // 68339b: je 0x6833ae
        pc = 0x68339d; continue;
      case 0x68339d:
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 68339d: mov ecx, dword ptr [esi]
        R.ecx = (R.m.u32(((R.ecx + 0x69) | 0) >>> 0)) | 0; // 68339f: mov ecx, dword ptr [ecx + 0x69]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6833a2: test ecx, ecx
        if (R.zf) { pc = 0x6833ae; continue; } // 6833a4: je 0x6833ae
        pc = 0x6833a6; continue;
      case 0x6833a6:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 6833a6: mov eax, dword ptr [eax]
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 6833a8: mov edx, dword ptr [ecx]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6833aa: sub eax, edx
        if (!R.zf) { pc = 0x6833e8; continue; } // 6833ac: jne 0x6833e8
        pc = 0x6833ae; continue;
      case 0x6833ae:
        R.esi = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 6833ae: mov esi, dword ptr [esi]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 6833b0: test esi, esi
        if (R.zf) { pc = 0x6833e6; continue; } // 6833b2: je 0x6833e6
        pc = 0x6833b4; continue;
      case 0x6833b4:
        R.edi = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 6833b4: mov edi, dword ptr [edi]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 6833b6: test edi, edi
        if (R.zf) { pc = 0x6833e6; continue; } // 6833b8: je 0x6833e6
        pc = 0x6833ba; continue;
      case 0x6833ba:
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 6833ba: mov ecx, dword ptr [edi]
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 6833bc: mov eax, dword ptr [esi]
        R.edi = (R.pop()) | 0; // 6833be: pop edi
        R.esi = (R.pop()) | 0; // 6833bf: pop esi
        R.ebp = (R.pop()) | 0; // 6833c0: pop ebp
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6833c1: sub eax, ecx
        R.ebx = (R.pop()) | 0; // 6833c3: pop ebx
        R.ecx = (R.pop()) | 0; // 6833c4: pop ecx
        return R.ret(0); // 6833c5: ret 
      case 0x6833c6:
        R.eax = (((R.m.u8(((R.esi + 0x4) | 0) >>> 0)) << 24 >> 24)) | 0; // 6833c6: movsx eax, byte ptr [esi + 4]
        R.ecx = (((R.m.u8(((R.edi + 0x4) | 0) >>> 0)) << 24 >> 24)) | 0; // 6833ca: movsx ecx, byte ptr [edi + 4]
        R.edi = (R.pop()) | 0; // 6833ce: pop edi
        R.esi = (R.pop()) | 0; // 6833cf: pop esi
        R.ebp = (R.pop()) | 0; // 6833d0: pop ebp
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6833d1: sub eax, ecx
        R.ebx = (R.pop()) | 0; // 6833d3: pop ebx
        R.ecx = (R.pop()) | 0; // 6833d4: pop ecx
        return R.ret(0); // 6833d5: ret 
      case 0x6833d6:
        R.edx = (((R.m.u8(((R.esi + 0x4) | 0) >>> 0)) << 24 >> 24)) | 0; // 6833d6: movsx edx, byte ptr [esi + 4]
        R.eax = (((R.m.u8(((R.edi + 0x4) | 0) >>> 0)) << 24 >> 24)) | 0; // 6833da: movsx eax, byte ptr [edi + 4]
        pc = 0x6833de; continue;
      case 0x6833de:
        R.edi = (R.pop()) | 0; // 6833de: pop edi
        R.esi = (R.pop()) | 0; // 6833df: pop esi
        R.ebp = (R.pop()) | 0; // 6833e0: pop ebp
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6833e1: sub eax, edx
        R.ebx = (R.pop()) | 0; // 6833e3: pop ebx
        R.ecx = (R.pop()) | 0; // 6833e4: pop ecx
        return R.ret(0); // 6833e5: ret 
      case 0x6833e6:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6833e6: xor eax, eax
        pc = 0x6833e8; continue;
      case 0x6833e8:
        R.edi = (R.pop()) | 0; // 6833e8: pop edi
        R.esi = (R.pop()) | 0; // 6833e9: pop esi
        R.ebp = (R.pop()) | 0; // 6833ea: pop ebp
        R.ebx = (R.pop()) | 0; // 6833eb: pop ebx
        R.ecx = (R.pop()) | 0; // 6833ec: pop ecx
        return R.ret(0); // 6833ed: ret 
      default: throw new Error(`f_683210: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
