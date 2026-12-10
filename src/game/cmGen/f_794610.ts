// 0x794610 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 40a7d0=2tc, 4cf6d0=1tc, 54c5b0=2tc, 5c6710=1tc, 8e8a60=2tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_794610(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x794610;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x794610:
        R.eax = (0) | 0; // 794610: mov eax, dword ptr fs:[0]
        R.push(0xffffffff); // 794616: push -1
        R.push(0x95e948); // 794618: push 0x95e948
        R.push((R.eax >>> 0)); // 79461d: push eax
        /* fs */ // 79461e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x18, 32)) | 0; // 794625: sub esp, 0x18
        R.push((R.ebx >>> 0)); // 794628: push ebx
        R.push((R.ebp >>> 0)); // 794629: push ebp
        R.push((R.esi >>> 0)); // 79462a: push esi
        R.push((R.edi >>> 0)); // 79462b: push edi
        R.edi = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 79462c: mov edi, dword ptr [esp + 0x3c]
        R.ebp = ((R.ecx >>> 0)) | 0; // 794630: mov ebp, ecx
        R.eax = (R.m.u32(((R.edi + 0x14) | 0) >>> 0)) | 0; // 794632: mov eax, dword ptr [edi + 0x14]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 794635: test eax, eax
        if (R.zf) { pc = 0x79471b; continue; } // 794637: je 0x79471b
        pc = 0x79463d; continue;
      case 0x79463d:
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 79463d: mov ecx, dword ptr [eax]
        R.edx = (R.m.u32(((0x9cf684) | 0) >>> 0)) | 0; // 79463f: mov edx, dword ptr [0x9cf684]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 794645: cmp ecx, edx
        if (R.zf) { pc = 0x79471b; continue; } // 794647: je 0x79471b
        pc = 0x79464d; continue;
      case 0x79464d:
        R.ecx = (R.m.u32(((0xae2c74) | 0) >>> 0)) | 0; // 79464d: mov ecx, dword ptr [0xae2c74]
        R.push((R.eax >>> 0)); // 794653: push eax
        R.call(0x5c6710, { n: 1, thisEcx: true, calleeClean: true }); // 794654: call 0x5c6710
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 794659: test eax, eax
        if (!R.zf) { pc = 0x79471b; continue; } // 79465b: jne 0x79471b
        pc = 0x794661; continue;
      case 0x794661:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x2c) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 794661: mov dx, word ptr [edi + 0x2c]
        R.ecx = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 794665: mov ecx, dword ptr [ebp + 4]
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 794668: lea eax, [esp + 0x10]
        R.push((R.edx >>> 0)); // 79466c: push edx
        R.push((R.eax >>> 0)); // 79466d: push eax
        R.ecx = (R.add((R.ecx >>> 0), 0x6, 32)) | 0; // 79466e: add ecx, 6
        R.call(0x40a7d0, { n: 2, thisEcx: true, calleeClean: true }); // 794671: call 0x40a7d0
        R.ebx = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 794676: mov ebx, dword ptr [esp + 0x38]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x12) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 79467a: mov cx, word ptr [esp + 0x12]
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, 0x0); // 79467f: mov dword ptr [esp + 0x30], 0
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ebx + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 794687: mov ax, word ptr [ebx + 0x40]
        R.esi = (((R.ebx + 0x3e) | 0)) | 0; // 79468b: lea esi, [ebx + 0x3e]
        R.sub(((R.ecx >>> 0) & 0xffff), ((R.eax >>> 0) & 0xffff), 16); // 79468e: cmp cx, ax
        if (R.cf) { pc = 0x7946a6; continue; } // 794691: jb 0x7946a6
        pc = 0x794693; continue;
      case 0x794693:
        if (!R.cBE) { pc = 0x7946aa; continue; } // 794693: ja 0x7946aa
        pc = 0x794695; continue;
      case 0x794695:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x10) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 794695: mov cx, word ptr [esp + 0x10]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 79469a: xor eax, eax
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.esi) | 0) >>> 0), 16); // 79469c: cmp cx, word ptr [esi]
        R.eax = ((R.eax & 0xffffff00) | (((R.cL ? 1 : 0) & 0xff) << 0)) | 0; // 79469f: setl al
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7946a2: test eax, eax
        if (R.zf) { pc = 0x7946aa; continue; } // 7946a4: je 0x7946aa
        pc = 0x7946a6; continue;
      case 0x7946a6:
        R.eax = ((R.eax & 0xffffff00) | (((0x5) & 0xff) << 0)) | 0; // 7946a6: mov al, 5
        pc = 0x79471d; continue; // 7946a8: jmp 0x79471d
      case 0x7946aa:
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 7946aa: test ebx, ebx
        if (R.zf) { pc = 0x7946b9; continue; } // 7946ac: je 0x7946b9
        pc = 0x7946ae; continue;
      case 0x7946ae:
        R.edx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 7946ae: mov edx, dword ptr [ebx]
        R.eax = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 7946b0: mov eax, dword ptr [0xae2364]
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 7946b5: cmp edx, eax
        if (!R.cL) { pc = 0x794710; continue; } // 7946b7: jge 0x794710
        pc = 0x7946b9; continue;
      case 0x7946b9:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 7946b9: mov ecx, dword ptr [0xae1050]
        R.push((R.ebx >>> 0)); // 7946bf: push ebx
        R.call(0x4cf6d0, { n: 1, thisEcx: true, calleeClean: true }); // 7946c0: call 0x4cf6d0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7946c5: test eax, eax
        if (!R.zf) { pc = 0x794710; continue; } // 7946c7: jne 0x794710
        pc = 0x7946c9; continue;
      case 0x7946c9:
        R.edi = (R.m.u32(((0xae2c90) | 0) >>> 0)) | 0; // 7946c9: mov edi, dword ptr [0xae2c90]
        R.eax = (R.m.u32(((0xae2c94) | 0) >>> 0)) | 0; // 7946cf: mov eax, dword ptr [0xae2c94]
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 7946d4: lea ecx, [esp + 0x20]
        R.push(0x3); // 7946d8: push 3
        R.push((R.ecx >>> 0)); // 7946da: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 7946db: mov ecx, esi
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.edi >>> 0)); // 7946dd: mov dword ptr [esp + 0x20], edi
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.eax >>> 0)); // 7946e1: mov dword ptr [esp + 0x24], eax
        R.call(0x54c5b0, { n: 2, thisEcx: true, calleeClean: true }); // 7946e5: call 0x54c5b0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7946ea: mov cx, word ptr [eax + 2]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x1a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7946ee: mov dx, word ptr [esp + 0x1a]
        R.sub(((R.edx >>> 0) & 0xffff), ((R.ecx >>> 0) & 0xffff), 16); // 7946f3: cmp dx, cx
        if (R.cf) { pc = 0x794708; continue; } // 7946f6: jb 0x794708
        pc = 0x7946f8; continue;
      case 0x7946f8:
        if (!R.cBE) { pc = 0x79470c; continue; } // 7946f8: ja 0x79470c
        pc = 0x7946fa; continue;
      case 0x7946fa:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 7946fa: xor edx, edx
        R.sub(((R.edi >>> 0) & 0xffff), R.m.u16(((R.eax) | 0) >>> 0), 16); // 7946fc: cmp di, word ptr [eax]
        R.edx = ((R.edx & 0xffffff00) | (((R.cL ? 1 : 0) & 0xff) << 0)) | 0; // 7946ff: setl dl
        R.eax = ((R.edx >>> 0)) | 0; // 794702: mov eax, edx
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 794704: test eax, eax
        if (R.zf) { pc = 0x79470c; continue; } // 794706: je 0x79470c
        pc = 0x794708; continue;
      case 0x794708:
        R.eax = ((R.eax & 0xffffff00) | (((0x2) & 0xff) << 0)) | 0; // 794708: mov al, 2
        pc = 0x79471d; continue; // 79470a: jmp 0x79471d
      case 0x79470c:
        R.edi = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 79470c: mov edi, dword ptr [esp + 0x3c]
        pc = 0x794710; continue;
      case 0x794710:
        R.push((R.edi >>> 0)); // 794710: push edi
        R.push((R.ebx >>> 0)); // 794711: push ebx
        R.ecx = ((R.ebp >>> 0)) | 0; // 794712: mov ecx, ebp
        R.call(0x8e8a60, { n: 2, thisEcx: true, calleeClean: true }); // 794714: call 0x8e8a60
        pc = 0x79471d; continue; // 794719: jmp 0x79471d
      case 0x79471b:
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 79471b: xor al, al
        pc = 0x79471d; continue;
      case 0x79471d:
        R.ecx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 79471d: mov ecx, dword ptr [esp + 0x28]
        R.edi = (R.pop()) | 0; // 794721: pop edi
        R.esi = (R.pop()) | 0; // 794722: pop esi
        R.ebp = (R.pop()) | 0; // 794723: pop ebp
        R.ebx = (R.pop()) | 0; // 794724: pop ebx
        /* fs */ // 794725: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 79472c: add esp, 0x24
        return R.ret(2); // 79472f: ret 8
      default: throw new Error(`f_794610: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
