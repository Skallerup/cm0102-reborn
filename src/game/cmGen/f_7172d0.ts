// 0x7172d0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7172d0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7172d0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x7172d0:
        R.esp = (R.sub((R.esp >>> 0), 0x8, 32)) | 0; // 7172d0: sub esp, 8
        R.push((R.ebx >>> 0)); // 7172d3: push ebx
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x10) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7172d4: mov bl, byte ptr [esp + 0x10]
        R.push((R.ebp >>> 0)); // 7172d8: push ebp
        R.ebp = ((R.ecx >>> 0)) | 0; // 7172d9: mov ebp, ecx
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 7172db: test bl, bl
        if (!R.zf) { pc = 0x717306; continue; } // 7172dd: jne 0x717306
        pc = 0x7172df; continue;
      case 0x7172df:
        R.eax = (R.m.u32(((R.ebp + 0x19e) | 0) >>> 0)) | 0; // 7172df: mov eax, dword ptr [ebp + 0x19e]
        R.sub(R.m.u32(((R.eax + 0x477a) | 0) >>> 0), 0xffffffff, 32); // 7172e5: cmp dword ptr [eax + 0x477a], -1
        if (!R.zf) { pc = 0x717306; continue; } // 7172ec: jne 0x717306
        pc = 0x7172ee; continue;
      case 0x7172ee:
        R.sub(R.m.u16(((R.ebp + 0x35) | 0) >>> 0), 0x1d4c, 16); // 7172ee: cmp word ptr [ebp + 0x35], 0x1d4c
        if (R.cLE) { pc = 0x7172fc; continue; } // 7172f4: jle 0x7172fc
        pc = 0x7172f6; continue;
      case 0x7172f6:
        R.sub(R.m.u8(((R.ebp + 0x17) | 0) >>> 0), 0xa, 8); // 7172f6: cmp byte ptr [ebp + 0x17], 0xa
        if (R.cL) { pc = 0x717306; continue; } // 7172fa: jl 0x717306
        pc = 0x7172fc; continue;
      case 0x7172fc:
        R.ebp = (R.pop()) | 0; // 7172fc: pop ebp
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 7172fd: xor al, al
        R.ebx = (R.pop()) | 0; // 7172ff: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 717300: add esp, 8
        return R.ret(1); // 717303: ret 4
      case 0x717306:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x17) | 0) >>> 0)) & 0xff) << 0)) | 0; // 717306: mov al, byte ptr [ebp + 0x17]
        R.push((R.esi >>> 0)); // 717309: push esi
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 71730a: test bl, bl
        R.push((R.edi >>> 0)); // 71730c: push edi
        R.m.w8(((R.esp + 0x1c) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 71730d: mov byte ptr [esp + 0x1c], al
        if (R.cLE) { pc = 0x717343; continue; } // 717311: jle 0x717343
        pc = 0x717313; continue;
      case 0x717313:
        R.esi = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 717313: movsx esi, bl
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 717316: movsx ecx, al
        R.edi = (((R.ecx + R.esi) | 0)) | 0; // 717319: lea edi, [ecx + esi]
        R.sub((R.edi >>> 0), 0xa, 32); // 71731c: cmp edi, 0xa
        if (R.cLE) { pc = 0x717341; continue; } // 71731f: jle 0x717341
        pc = 0x717321; continue;
      case 0x717321:
        R.push(0x15); // 717321: push 0x15
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 717323: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 717328: add esp, 4
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 71732b: cmp eax, edi
        if (!R.cL) { pc = 0x717373; continue; } // 71732d: jge 0x717373
        pc = 0x71732f; continue;
      case 0x71732f:
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 71732f: inc esi
        R.push((R.esi >>> 0)); // 717330: push esi
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 717331: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x20) | 0) >>> 0)) & 0xff) << 0)) | 0; // 717336: mov cl, byte ptr [esp + 0x20]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 71733a: add esp, 4
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 71733d: add al, cl
        pc = 0x717379; continue; // 71733f: jmp 0x717379
      case 0x717341:
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 717341: test bl, bl
        pc = 0x717343; continue;
      case 0x717343:
        if (!R.cL) { pc = 0x717377; continue; } // 717343: jge 0x717377
        pc = 0x717345; continue;
      case 0x717345:
        R.esi = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 717345: movsx esi, bl
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 717348: movsx edx, al
        R.edi = (((R.edx + R.esi) | 0)) | 0; // 71734b: lea edi, [edx + esi]
        R.sub((R.edi >>> 0), 0xa, 32); // 71734e: cmp edi, 0xa
        if (!R.cL) { pc = 0x717377; continue; } // 717351: jge 0x717377
        pc = 0x717353; continue;
      case 0x717353:
        R.push(0xb); // 717353: push 0xb
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 717355: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 71735a: add esp, 4
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 71735d: cmp eax, edi
        if (R.cLE) { pc = 0x717373; continue; } // 71735f: jle 0x717373
        pc = 0x717361; continue;
      case 0x717361:
        R.esi = (R.incdec((R.esi >>> 0), -1, 32)) | 0; // 717361: dec esi
        R.push((R.esi >>> 0)); // 717362: push esi
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 717363: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x20) | 0) >>> 0)) & 0xff) << 0)) | 0; // 717368: mov cl, byte ptr [esp + 0x20]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 71736c: add esp, 4
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 71736f: add al, cl
        pc = 0x717379; continue; // 717371: jmp 0x717379
      case 0x717373:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x1c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 717373: mov al, byte ptr [esp + 0x1c]
        pc = 0x717377; continue;
      case 0x717377:
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 717377: add al, bl
        pc = 0x717379; continue;
      case 0x717379:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.ebp + 0x35) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 717379: mov cx, word ptr [ebp + 0x35]
        R.edi = (R.pop()) | 0; // 71737d: pop edi
        R.sub(((R.ecx >>> 0) & 0xffff), 0x1d4c, 16); // 71737e: cmp cx, 0x1d4c
        R.esi = (R.pop()) | 0; // 717383: pop esi
        if (R.cL) { pc = 0x7173c2; continue; } // 717384: jl 0x7173c2
        pc = 0x717386; continue;
      case 0x717386:
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 717386: movsx eax, al
        R.ecx = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 717389: movsx ecx, cx
        R.m.w32(((R.esp + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 71738c: mov dword ptr [esp + 8], eax
        R.fpush(R.m.s32(((R.esp + 0x8) | 0) >>> 0)); // 717390: fild dword ptr [esp + 8]
        R.m.w32(((R.esp + 0x8) | 0) >>> 0, (R.ecx >>> 0)); // 717394: mov dword ptr [esp + 8], ecx
        R.fpush(R.m.s32(((R.esp + 0x8) | 0) >>> 0)); // 717398: fild dword ptr [esp + 8]
        R.st[0] = R.st[0] * 0.004; // 71739c: fmul qword ptr [0x968d60]
        R.st[0] = R.st[0] - 20.5; // 7173a2: fsub qword ptr [0x96d868]
        R.m.wf64(((R.esp + 0x8) | 0) >>> 0, R.st[0]); R.fpop(); // 7173a8: fstp qword ptr [esp + 8]
        R.fcom(R.st[0], R.f64(((R.esp + 0x8) | 0))); // 7173ac: fcom qword ptr [esp + 8]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 7173b0: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 7173b2: test ah, 0x41
        if (R.zf) { pc = 0x7173bd; continue; } // 7173b5: je 0x7173bd
        pc = 0x7173b7; continue;
      case 0x7173b7:
        R.fpop(); // 7173b7: fstp st(0)
        R.fpush(R.f64(((R.esp + 0x8) | 0))); // 7173b9: fld qword ptr [esp + 8]
        pc = 0x7173bd; continue;
      case 0x7173bd:
        R.ftol(); // 7173bd: call 0x945640
        pc = 0x7173c2; continue;
      case 0x7173c2:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 7173c2: cmp al, 1
        if (!R.cL) { pc = 0x7173dc; continue; } // 7173c4: jge 0x7173dc
        pc = 0x7173c6; continue;
      case 0x7173c6:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7173c6: mov cl, byte ptr [esp + 0x14]
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 7173ca: mov al, 1
        R.m.w8(((R.ebp + 0x17) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 7173cc: mov byte ptr [ebp + 0x17], al
        R.sub(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 7173cf: cmp al, cl
        R.ebp = (R.pop()) | 0; // 7173d1: pop ebp
        R.ebx = (R.pop()) | 0; // 7173d2: pop ebx
        R.eax = ((R.eax & 0xffffff00) | (((!R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 7173d3: setne al
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 7173d6: add esp, 8
        return R.ret(1); // 7173d9: ret 4
      case 0x7173dc:
        R.sub(((R.eax >>> 0) & 0xff), 0x14, 8); // 7173dc: cmp al, 0x14
        if (R.cLE) { pc = 0x7173e2; continue; } // 7173de: jle 0x7173e2
        pc = 0x7173e0; continue;
      case 0x7173e0:
        R.eax = ((R.eax & 0xffffff00) | (((0x14) & 0xff) << 0)) | 0; // 7173e0: mov al, 0x14
        pc = 0x7173e2; continue;
      case 0x7173e2:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7173e2: mov cl, byte ptr [esp + 0x14]
        R.m.w8(((R.ebp + 0x17) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 7173e6: mov byte ptr [ebp + 0x17], al
        R.sub(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 7173e9: cmp al, cl
        R.ebp = (R.pop()) | 0; // 7173eb: pop ebp
        R.eax = ((R.eax & 0xffffff00) | (((!R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 7173ec: setne al
        R.ebx = (R.pop()) | 0; // 7173ef: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 7173f0: add esp, 8
        return R.ret(1); // 7173f3: ret 4
      default: throw new Error(`f_7172d0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
