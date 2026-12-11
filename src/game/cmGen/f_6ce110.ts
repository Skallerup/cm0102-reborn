// 0x6ce110 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6ce110(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6ce110;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6ce110:
        R.eax = (R.m.u32(((R.ecx + 0xf59e) | 0) >>> 0)) | 0; // 6ce110: mov eax, dword ptr [ecx + 0xf59e]
        R.push((R.ebx >>> 0)); // 6ce116: push ebx
        R.push((R.ebp >>> 0)); // 6ce117: push ebp
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 6ce118: xor ebp, ebp
        R.push((R.esi >>> 0)); // 6ce11a: push esi
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 6ce11b: cmp eax, ebp
        R.push((R.edi >>> 0)); // 6ce11d: push edi
        if (R.zf) { pc = 0x6ce12d; continue; } // 6ce11e: je 0x6ce12d
        pc = 0x6ce120; continue;
      case 0x6ce120:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ce120: mov dl, byte ptr [eax + 0x19]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6ce123: test dl, dl
        if (!R.cL) { pc = 0x6ce12d; continue; } // 6ce125: jge 0x6ce12d
        pc = 0x6ce127; continue;
      case 0x6ce127:
        R.m.w32(((R.ecx + 0xf59e) | 0) >>> 0, (R.ebp >>> 0)); // 6ce127: mov dword ptr [ecx + 0xf59e], ebp
        pc = 0x6ce12d; continue;
      case 0x6ce12d:
        R.sub(R.m.u32(((R.ecx + 0xf59e) | 0) >>> 0), (R.ebp >>> 0), 32); // 6ce12d: cmp dword ptr [ecx + 0xf59e], ebp
        if (!R.zf) { pc = 0x6ce1fd; continue; } // 6ce133: jne 0x6ce1fd
        pc = 0x6ce139; continue;
      case 0x6ce139:
        R.esi = (((R.ecx + 0x4796) | 0)) | 0; // 6ce139: lea esi, [ecx + 0x4796]
        R.edi = (0x14) | 0; // 6ce13f: mov edi, 0x14
        R.eax = ((R.esi >>> 0)) | 0; // 6ce144: mov eax, esi
        pc = 0x6ce146; continue;
      case 0x6ce146:
        R.edx = (R.m.u32(((R.ecx + 0xf59e) | 0) >>> 0)) | 0; // 6ce146: mov edx, dword ptr [ecx + 0xf59e]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 6ce14c: test edx, edx
        if (!R.zf) { pc = 0x6ce177; continue; } // 6ce14e: jne 0x6ce177
        pc = 0x6ce150; continue;
      case 0x6ce150:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ce150: mov dl, byte ptr [eax + 0x19]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6ce153: test dl, dl
        if (R.cL) { pc = 0x6ce177; continue; } // 6ce155: jl 0x6ce177
        pc = 0x6ce157; continue;
      case 0x6ce157:
        R.sub(((R.edx >>> 0) & 0xff), 0xa, 8); // 6ce157: cmp dl, 0xa
        if (!R.cLE) { pc = 0x6ce177; continue; } // 6ce15a: jg 0x6ce177
        pc = 0x6ce15c; continue;
      case 0x6ce15c:
        R.ebx = (((R.m.u8(((R.eax + 0x27) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ce15c: movsx ebx, byte ptr [eax + 0x27]
        R.edx = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6ce160: movsx edx, dl
        R.ebx = (R.m.u32(((R.ecx + R.ebx * 4 + 0x8ebc) | 0) >>> 0)) | 0; // 6ce163: mov ebx, dword ptr [ecx + ebx*4 + 0x8ebc]
        R.sub(R.m.u16(((R.ebx + R.edx * 2) | 0) >>> 0), 0x1, 16); // 6ce16a: cmp word ptr [ebx + edx*2], 1
        if (!R.zf) { pc = 0x6ce177; continue; } // 6ce16f: jne 0x6ce177
        pc = 0x6ce171; continue;
      case 0x6ce171:
        R.m.w32(((R.ecx + 0xf59e) | 0) >>> 0, (R.eax >>> 0)); // 6ce171: mov dword ptr [ecx + 0xf59e], eax
        pc = 0x6ce177; continue;
      case 0x6ce177:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x1a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ce177: mov dl, byte ptr [eax + 0x1a]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6ce17a: test dl, dl
        if (R.cL) { pc = 0x6ce1a6; continue; } // 6ce17c: jl 0x6ce1a6
        pc = 0x6ce17e; continue;
      case 0x6ce17e:
        R.sub(((R.edx >>> 0) & 0xff), 0xa, 8); // 6ce17e: cmp dl, 0xa
        if (!R.cLE) { pc = 0x6ce1a6; continue; } // 6ce181: jg 0x6ce1a6
        pc = 0x6ce183; continue;
      case 0x6ce183:
        R.ebx = (((R.m.u8(((R.eax + 0x27) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ce183: movsx ebx, byte ptr [eax + 0x27]
        R.edx = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6ce187: movsx edx, dl
        R.ebx = (R.m.u32(((R.ecx + R.ebx * 4 + 0x8ebc) | 0) >>> 0)) | 0; // 6ce18a: mov ebx, dword ptr [ecx + ebx*4 + 0x8ebc]
        R.sub(R.m.u16(((R.ebx + R.edx * 2) | 0) >>> 0), 0x1, 16); // 6ce191: cmp word ptr [ebx + edx*2], 1
        if (!R.zf) { pc = 0x6ce1a6; continue; } // 6ce196: jne 0x6ce1a6
        pc = 0x6ce198; continue;
      case 0x6ce198:
        R.sub(R.m.u8(((R.eax + 0x19) | 0) >>> 0), 0xfe, 8); // 6ce198: cmp byte ptr [eax + 0x19], 0xfe
        if (!R.zf) { pc = 0x6ce1a6; continue; } // 6ce19c: jne 0x6ce1a6
        pc = 0x6ce19e; continue;
      case 0x6ce19e:
        R.sub(R.m.u8(((R.eax + 0x20) | 0) >>> 0), 0xff, 8); // 6ce19e: cmp byte ptr [eax + 0x20], 0xff
        if (!R.zf) { pc = 0x6ce1a6; continue; } // 6ce1a2: jne 0x6ce1a6
        pc = 0x6ce1a4; continue;
      case 0x6ce1a4:
        R.ebp = ((R.eax >>> 0)) | 0; // 6ce1a4: mov ebp, eax
        pc = 0x6ce1a6; continue;
      case 0x6ce1a6:
        R.eax = (R.add((R.eax >>> 0), 0x1be, 32)) | 0; // 6ce1a6: add eax, 0x1be
        R.edi = (R.incdec((R.edi >>> 0), -1, 32)) | 0; // 6ce1ab: dec edi
        if (!R.zf) { pc = 0x6ce146; continue; } // 6ce1ac: jne 0x6ce146
        pc = 0x6ce1ae; continue;
      case 0x6ce1ae:
        R.eax = (R.m.u32(((R.ecx + 0xf59e) | 0) >>> 0)) | 0; // 6ce1ae: mov eax, dword ptr [ecx + 0xf59e]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6ce1b4: test eax, eax
        if (!R.zf) { pc = 0x6ce1fd; continue; } // 6ce1b6: jne 0x6ce1fd
        pc = 0x6ce1b8; continue;
      case 0x6ce1b8:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6ce1b8: xor bl, bl
        R.eax = ((R.esi >>> 0)) | 0; // 6ce1ba: mov eax, esi
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) ^ ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6ce1bc: xor dl, dl
        pc = 0x6ce1be; continue;
      case 0x6ce1be:
        R.sub(R.m.u8(((R.eax + 0x19) | 0) >>> 0), 0x0, 8); // 6ce1be: cmp byte ptr [eax + 0x19], 0
        if (!R.cL) { pc = 0x6ce1d2; continue; } // 6ce1c2: jge 0x6ce1d2
        pc = 0x6ce1c4; continue;
      case 0x6ce1c4:
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6ce1c4: inc dl
        R.eax = (R.add((R.eax >>> 0), 0x1be, 32)) | 0; // 6ce1c6: add eax, 0x1be
        R.sub(((R.edx >>> 0) & 0xff), 0x14, 8); // 6ce1cb: cmp dl, 0x14
        if (R.cL) { pc = 0x6ce1be; continue; } // 6ce1ce: jl 0x6ce1be
        pc = 0x6ce1d0; continue;
      case 0x6ce1d0:
        pc = 0x6ce1fd; continue; // 6ce1d0: jmp 0x6ce1fd
      case 0x6ce1d2:
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 6ce1d2: test ebp, ebp
        if (R.zf) { pc = 0x6ce1df; continue; } // 6ce1d4: je 0x6ce1df
        pc = 0x6ce1d6; continue;
      case 0x6ce1d6:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ce1d6: mov dl, byte ptr [eax + 0x19]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x1a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ce1d9: mov bl, byte ptr [ebp + 0x1a]
        R.m.w8(((R.ebp + 0x1a) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6ce1dc: mov byte ptr [ebp + 0x1a], dl
        pc = 0x6ce1df; continue;
      case 0x6ce1df:
        R.m.w32(((R.ecx + 0xf59e) | 0) >>> 0, (R.eax >>> 0)); // 6ce1df: mov dword ptr [ecx + 0xf59e], eax
        R.edx = (((R.m.u8(((R.eax + 0x27) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ce1e5: movsx edx, byte ptr [eax + 0x27]
        R.esi = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6ce1e9: movsx esi, bl
        R.edx = (R.m.u32(((R.ecx + R.edx * 4 + 0x8ebc) | 0) >>> 0)) | 0; // 6ce1ec: mov edx, dword ptr [ecx + edx*4 + 0x8ebc]
        R.sub(R.m.u16(((R.edx + R.esi * 2) | 0) >>> 0), 0x1, 16); // 6ce1f3: cmp word ptr [edx + esi*2], 1
        if (!R.zf) { pc = 0x6ce1fd; continue; } // 6ce1f8: jne 0x6ce1fd
        pc = 0x6ce1fa; continue;
      case 0x6ce1fa:
        R.m.w8(((R.eax + 0x19) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6ce1fa: mov byte ptr [eax + 0x19], bl
        pc = 0x6ce1fd; continue;
      case 0x6ce1fd:
        R.eax = (R.m.u32(((R.ecx + 0xf5a2) | 0) >>> 0)) | 0; // 6ce1fd: mov eax, dword ptr [ecx + 0xf5a2]
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 6ce203: xor ebp, ebp
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 6ce205: cmp eax, ebp
        if (R.zf) { pc = 0x6ce216; continue; } // 6ce207: je 0x6ce216
        pc = 0x6ce209; continue;
      case 0x6ce209:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ce209: mov dl, byte ptr [eax + 0x19]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6ce20c: test dl, dl
        if (!R.cL) { pc = 0x6ce216; continue; } // 6ce20e: jge 0x6ce216
        pc = 0x6ce210; continue;
      case 0x6ce210:
        R.m.w32(((R.ecx + 0xf5a2) | 0) >>> 0, (R.ebp >>> 0)); // 6ce210: mov dword ptr [ecx + 0xf5a2], ebp
        pc = 0x6ce216; continue;
      case 0x6ce216:
        R.sub(R.m.u32(((R.ecx + 0xf5a2) | 0) >>> 0), (R.ebp >>> 0), 32); // 6ce216: cmp dword ptr [ecx + 0xf5a2], ebp
        if (!R.zf) { pc = 0x6ce2e6; continue; } // 6ce21c: jne 0x6ce2e6
        pc = 0x6ce222; continue;
      case 0x6ce222:
        R.esi = (((R.ecx + 0x6a6e) | 0)) | 0; // 6ce222: lea esi, [ecx + 0x6a6e]
        R.edi = (0x14) | 0; // 6ce228: mov edi, 0x14
        R.eax = ((R.esi >>> 0)) | 0; // 6ce22d: mov eax, esi
        pc = 0x6ce22f; continue;
      case 0x6ce22f:
        R.edx = (R.m.u32(((R.ecx + 0xf5a2) | 0) >>> 0)) | 0; // 6ce22f: mov edx, dword ptr [ecx + 0xf5a2]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 6ce235: test edx, edx
        if (!R.zf) { pc = 0x6ce260; continue; } // 6ce237: jne 0x6ce260
        pc = 0x6ce239; continue;
      case 0x6ce239:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ce239: mov dl, byte ptr [eax + 0x19]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6ce23c: test dl, dl
        if (R.cL) { pc = 0x6ce260; continue; } // 6ce23e: jl 0x6ce260
        pc = 0x6ce240; continue;
      case 0x6ce240:
        R.sub(((R.edx >>> 0) & 0xff), 0xa, 8); // 6ce240: cmp dl, 0xa
        if (!R.cLE) { pc = 0x6ce260; continue; } // 6ce243: jg 0x6ce260
        pc = 0x6ce245; continue;
      case 0x6ce245:
        R.ebx = (((R.m.u8(((R.eax + 0x27) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ce245: movsx ebx, byte ptr [eax + 0x27]
        R.edx = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6ce249: movsx edx, dl
        R.ebx = (R.m.u32(((R.ecx + R.ebx * 4 + 0x8ebc) | 0) >>> 0)) | 0; // 6ce24c: mov ebx, dword ptr [ecx + ebx*4 + 0x8ebc]
        R.sub(R.m.u16(((R.ebx + R.edx * 2) | 0) >>> 0), 0x1, 16); // 6ce253: cmp word ptr [ebx + edx*2], 1
        if (!R.zf) { pc = 0x6ce260; continue; } // 6ce258: jne 0x6ce260
        pc = 0x6ce25a; continue;
      case 0x6ce25a:
        R.m.w32(((R.ecx + 0xf5a2) | 0) >>> 0, (R.eax >>> 0)); // 6ce25a: mov dword ptr [ecx + 0xf5a2], eax
        pc = 0x6ce260; continue;
      case 0x6ce260:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x1a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ce260: mov dl, byte ptr [eax + 0x1a]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6ce263: test dl, dl
        if (R.cL) { pc = 0x6ce28f; continue; } // 6ce265: jl 0x6ce28f
        pc = 0x6ce267; continue;
      case 0x6ce267:
        R.sub(((R.edx >>> 0) & 0xff), 0xa, 8); // 6ce267: cmp dl, 0xa
        if (!R.cLE) { pc = 0x6ce28f; continue; } // 6ce26a: jg 0x6ce28f
        pc = 0x6ce26c; continue;
      case 0x6ce26c:
        R.ebx = (((R.m.u8(((R.eax + 0x27) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ce26c: movsx ebx, byte ptr [eax + 0x27]
        R.edx = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6ce270: movsx edx, dl
        R.ebx = (R.m.u32(((R.ecx + R.ebx * 4 + 0x8ebc) | 0) >>> 0)) | 0; // 6ce273: mov ebx, dword ptr [ecx + ebx*4 + 0x8ebc]
        R.sub(R.m.u16(((R.ebx + R.edx * 2) | 0) >>> 0), 0x1, 16); // 6ce27a: cmp word ptr [ebx + edx*2], 1
        if (!R.zf) { pc = 0x6ce28f; continue; } // 6ce27f: jne 0x6ce28f
        pc = 0x6ce281; continue;
      case 0x6ce281:
        R.sub(R.m.u8(((R.eax + 0x19) | 0) >>> 0), 0xfe, 8); // 6ce281: cmp byte ptr [eax + 0x19], 0xfe
        if (!R.zf) { pc = 0x6ce28f; continue; } // 6ce285: jne 0x6ce28f
        pc = 0x6ce287; continue;
      case 0x6ce287:
        R.sub(R.m.u8(((R.eax + 0x20) | 0) >>> 0), 0xff, 8); // 6ce287: cmp byte ptr [eax + 0x20], 0xff
        if (!R.zf) { pc = 0x6ce28f; continue; } // 6ce28b: jne 0x6ce28f
        pc = 0x6ce28d; continue;
      case 0x6ce28d:
        R.ebp = ((R.eax >>> 0)) | 0; // 6ce28d: mov ebp, eax
        pc = 0x6ce28f; continue;
      case 0x6ce28f:
        R.eax = (R.add((R.eax >>> 0), 0x1be, 32)) | 0; // 6ce28f: add eax, 0x1be
        R.edi = (R.incdec((R.edi >>> 0), -1, 32)) | 0; // 6ce294: dec edi
        if (!R.zf) { pc = 0x6ce22f; continue; } // 6ce295: jne 0x6ce22f
        pc = 0x6ce297; continue;
      case 0x6ce297:
        R.eax = (R.m.u32(((R.ecx + 0xf5a2) | 0) >>> 0)) | 0; // 6ce297: mov eax, dword ptr [ecx + 0xf5a2]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6ce29d: test eax, eax
        if (!R.zf) { pc = 0x6ce2e6; continue; } // 6ce29f: jne 0x6ce2e6
        pc = 0x6ce2a1; continue;
      case 0x6ce2a1:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6ce2a1: xor bl, bl
        R.eax = ((R.esi >>> 0)) | 0; // 6ce2a3: mov eax, esi
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) ^ ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6ce2a5: xor dl, dl
        pc = 0x6ce2a7; continue;
      case 0x6ce2a7:
        R.sub(R.m.u8(((R.eax + 0x19) | 0) >>> 0), 0x0, 8); // 6ce2a7: cmp byte ptr [eax + 0x19], 0
        if (!R.cL) { pc = 0x6ce2bb; continue; } // 6ce2ab: jge 0x6ce2bb
        pc = 0x6ce2ad; continue;
      case 0x6ce2ad:
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6ce2ad: inc dl
        R.eax = (R.add((R.eax >>> 0), 0x1be, 32)) | 0; // 6ce2af: add eax, 0x1be
        R.sub(((R.edx >>> 0) & 0xff), 0x14, 8); // 6ce2b4: cmp dl, 0x14
        if (R.cL) { pc = 0x6ce2a7; continue; } // 6ce2b7: jl 0x6ce2a7
        pc = 0x6ce2b9; continue;
      case 0x6ce2b9:
        pc = 0x6ce2e6; continue; // 6ce2b9: jmp 0x6ce2e6
      case 0x6ce2bb:
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 6ce2bb: test ebp, ebp
        if (R.zf) { pc = 0x6ce2c8; continue; } // 6ce2bd: je 0x6ce2c8
        pc = 0x6ce2bf; continue;
      case 0x6ce2bf:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ce2bf: mov dl, byte ptr [eax + 0x19]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x1a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ce2c2: mov bl, byte ptr [ebp + 0x1a]
        R.m.w8(((R.ebp + 0x1a) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6ce2c5: mov byte ptr [ebp + 0x1a], dl
        pc = 0x6ce2c8; continue;
      case 0x6ce2c8:
        R.m.w32(((R.ecx + 0xf5a2) | 0) >>> 0, (R.eax >>> 0)); // 6ce2c8: mov dword ptr [ecx + 0xf5a2], eax
        R.edx = (((R.m.u8(((R.eax + 0x27) | 0) >>> 0)) << 24 >> 24)) | 0; // 6ce2ce: movsx edx, byte ptr [eax + 0x27]
        R.esi = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6ce2d2: movsx esi, bl
        R.edx = (R.m.u32(((R.ecx + R.edx * 4 + 0x8ebc) | 0) >>> 0)) | 0; // 6ce2d5: mov edx, dword ptr [ecx + edx*4 + 0x8ebc]
        R.sub(R.m.u16(((R.edx + R.esi * 2) | 0) >>> 0), 0x1, 16); // 6ce2dc: cmp word ptr [edx + esi*2], 1
        if (!R.zf) { pc = 0x6ce2e6; continue; } // 6ce2e1: jne 0x6ce2e6
        pc = 0x6ce2e3; continue;
      case 0x6ce2e3:
        R.m.w8(((R.eax + 0x19) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6ce2e3: mov byte ptr [eax + 0x19], bl
        pc = 0x6ce2e6; continue;
      case 0x6ce2e6:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6ce2e6: mov al, byte ptr [esp + 0x14]
        R.edi = (R.pop()) | 0; // 6ce2ea: pop edi
        R.esi = (R.pop()) | 0; // 6ce2eb: pop esi
        R.ebp = (R.pop()) | 0; // 6ce2ec: pop ebp
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 6ce2ed: cmp al, 1
        R.ebx = (R.pop()) | 0; // 6ce2ef: pop ebx
        if (!R.zf) { pc = 0x6ce2fb; continue; } // 6ce2f0: jne 0x6ce2fb
        pc = 0x6ce2f2; continue;
      case 0x6ce2f2:
        R.eax = (R.m.u32(((R.ecx + 0xf5a2) | 0) >>> 0)) | 0; // 6ce2f2: mov eax, dword ptr [ecx + 0xf5a2]
        return R.ret(1); // 6ce2f8: ret 4
      case 0x6ce2fb:
        R.eax = (R.m.u32(((R.ecx + 0xf59e) | 0) >>> 0)) | 0; // 6ce2fb: mov eax, dword ptr [ecx + 0xf59e]
        return R.ret(1); // 6ce301: ret 4
      default: throw new Error(`f_6ce110: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
