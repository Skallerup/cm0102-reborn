// 0x556570 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4cf5a0=1tc, 556d00=2tc, 68d1b0=0t, 68d1f0=1tc, 7e82e0=2tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_556570(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x556570;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x556570:
        R.esp = (R.sub((R.esp >>> 0), 0x20, 32)) | 0; // 556570: sub esp, 0x20
        R.push((R.ebx >>> 0)); // 556573: push ebx
        R.push((R.ebp >>> 0)); // 556574: push ebp
        R.push((R.esi >>> 0)); // 556575: push esi
        R.push((R.edi >>> 0)); // 556576: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 556577: mov edi, ecx
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 556579: xor esi, esi
        R.ecx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 55657b: mov ecx, dword ptr [esp + 0x34]
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.esi >>> 0)); // 55657f: mov dword ptr [esp + 0x20], esi
        R.ebx = (R.m.u32(((R.edi + 0x14) | 0) >>> 0)) | 0; // 556583: mov ebx, dword ptr [edi + 0x14]
        R.push((R.ecx >>> 0)); // 556586: push ecx
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 556587: mov eax, dword ptr [ecx]
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 556589: mov ecx, dword ptr [0xae1050]
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.esi >>> 0)); // 55658f: mov dword ptr [esp + 0x28], esi
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.esi >>> 0)); // 556593: mov dword ptr [esp + 0x2c], esi
        R.edx = (((R.eax * 8) | 0)) | 0; // 556597: lea edx, [eax*8]
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.esi >>> 0)); // 55659e: mov dword ptr [esp + 0x30], esi
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 5565a2: sub edx, eax
        R.ebp = (((R.eax + R.edx * 4) | 0)) | 0; // 5565a4: lea ebp, [eax + edx*4]
        R.ebp = (R.add((R.ebp >>> 0), (R.ebx >>> 0), 32)) | 0; // 5565a7: add ebp, ebx
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.ebp >>> 0)); // 5565a9: mov dword ptr [esp + 0x20], ebp
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 5565ad: call 0x4cf5a0
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 5565b2: cmp eax, esi
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 5565b4: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x5565d7; continue; } // 5565b9: je 0x5565d7
        pc = 0x5565bb; continue;
      case 0x5565bb:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 5565bb: mov eax, dword ptr [eax + 4]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 5565be: mov edx, dword ptr [0xae23b4]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 5565c4: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 5565c7: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 5565ca: add ecx, eax
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 5565cc: add edx, eax
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 5565ce: lea eax, [edx + ecx*4]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 5565d1: mov dword ptr [esp + 0x14], eax
        pc = 0x5565db; continue; // 5565d5: jmp 0x5565db
      case 0x5565d7:
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.esi >>> 0)); // 5565d7: mov dword ptr [esp + 0x14], esi
        pc = 0x5565db; continue;
      case 0x5565db:
        R.ecx = (R.m.u32(((R.edi + 0x1e) | 0) >>> 0)) | 0; // 5565db: mov ecx, dword ptr [edi + 0x1e]
        R.ebx = (((R.edi + 0x1c) | 0)) | 0; // 5565de: lea ebx, [edi + 0x1c]
        R.m.w32(((R.ebx + 0xa) | 0) >>> 0, (R.ecx >>> 0)); // 5565e1: mov dword ptr [ebx + 0xa], ecx
        R.ecx = ((R.ebx >>> 0)) | 0; // 5565e4: mov ecx, ebx
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 5565e6: call 0x68d1b0
        R.esi = ((R.eax >>> 0)) | 0; // 5565eb: mov esi, eax
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 5565ed: test esi, esi
        if (R.zf) { pc = 0x5566c3; continue; } // 5565ef: je 0x5566c3
        pc = 0x5565f5; continue;
      case 0x5565f5:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x1c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5565f5: mov al, byte ptr [ebp + 0x1c]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 5565f8: test al, al
        if (R.cLE) { pc = 0x5566c3; continue; } // 5565fa: jle 0x5566c3
        pc = 0x556600; continue;
      case 0x556600:
        R.edx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 556600: mov edx, dword ptr [esp + 0x34]
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 556604: mov eax, dword ptr [esi]
        R.edx = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 556606: mov edx, dword ptr [edx]
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 556608: cmp eax, edx
        if (!R.zf) { pc = 0x5566b2; continue; } // 55660a: jne 0x5566b2
        pc = 0x556610; continue;
      case 0x556610:
        R.eax = (((R.m.u8(((R.esi + 0x4) | 0) >>> 0)) << 24 >> 24)) | 0; // 556610: movsx eax, byte ptr [esi + 4]
        R.ecx = (((R.ebp + R.eax * 4) | 0)) | 0; // 556614: lea ecx, [ebp + eax*4]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + R.ecx) | 0) >>> 0)) & 0xff) << 0)) | 0; // 556618: mov al, byte ptr [eax + ecx]
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 55661b: cmp al, 0xff
        if (R.zf) { pc = 0x556688; continue; } // 55661d: je 0x556688
        pc = 0x55661f; continue;
      case 0x55661f:
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 55661f: mov ecx, dword ptr [edi]
        R.push(0x0); // 556621: push 0
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 556623: movsx eax, al
        R.push((R.edx >>> 0)); // 556626: push edx
        R.ecx = (R.m.u32(((R.ecx + R.eax * 4) | 0) >>> 0)) | 0; // 556627: mov ecx, dword ptr [ecx + eax*4]
        R.call(0x7e82e0, { n: 2, thisEcx: true, calleeClean: true }); // 55662a: call 0x7e82e0
        R.ebp = ((R.eax >>> 0)) | 0; // 55662f: mov ebp, eax
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 556631: test ebp, ebp
        if (R.zf) { pc = 0x556684; continue; } // 556633: je 0x556684
        pc = 0x556635; continue;
      case 0x556635:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ebp + 0x6) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 556635: mov ax, word ptr [ebp + 6]
        R.sub(((R.eax >>> 0) & 0xffff), 0xffff, 16); // 556639: cmp ax, 0xffff
        if (R.cLE) { pc = 0x55664e; continue; } // 55663d: jle 0x55664e
        pc = 0x55663f; continue;
      case 0x55663f:
        R.edx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 55663f: mov edx, dword ptr [esp + 0x34]
        R.push((R.eax >>> 0)); // 556643: push eax
        R.ecx = ((R.edi >>> 0)) | 0; // 556644: mov ecx, edi
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 556646: mov eax, dword ptr [edx]
        R.push((R.eax >>> 0)); // 556648: push eax
        R.call(0x556d00, { n: 2, thisEcx: true, calleeClean: true }); // 556649: call 0x556d00
        pc = 0x55664e; continue;
      case 0x55664e:
        R.edx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 55664e: mov edx, dword ptr [esp + 0x34]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 556652: mov cl, byte ptr [esi + 4]
        R.ecx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 556655: movsx ecx, cl
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 556658: mov eax, dword ptr [edx]
        R.ecx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 55665a: lea ecx, [ecx + ecx*4]
        R.edx = (((R.eax * 8) | 0)) | 0; // 55665d: lea edx, [eax*8]
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 556664: sub edx, eax
        R.eax = (((R.eax + R.edx * 4) | 0)) | 0; // 556666: lea eax, [eax + edx*4]
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 556669: add eax, ecx
        R.ecx = (R.m.u32(((R.edi + 0x14) | 0) >>> 0)) | 0; // 55666b: mov ecx, dword ptr [edi + 0x14]
        R.m.w8(((R.ecx + R.eax) | 0) >>> 0, 0xff); // 55666e: mov byte ptr [ecx + eax], 0xff
        R.edx = (R.m.u32(((R.edi + 0x14) | 0) >>> 0)) | 0; // 556672: mov edx, dword ptr [edi + 0x14]
        R.m.w32(((R.edx + R.eax + 0x1) | 0) >>> 0, 0xffffffff); // 556675: mov dword ptr [edx + eax + 1], 0xffffffff
        R.m.w32(((R.ebp) | 0) >>> 0, 0xffffffff); // 55667d: mov dword ptr [ebp], 0xffffffff
        pc = 0x556684; continue;
      case 0x556684:
        R.ebp = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 556684: mov ebp, dword ptr [esp + 0x1c]
        pc = 0x556688; continue;
      case 0x556688:
        R.eax = (((R.m.u8(((R.esi + 0x4) | 0) >>> 0)) << 24 >> 24)) | 0; // 556688: movsx eax, byte ptr [esi + 4]
        R.ecx = (((R.esi + 0x5) | 0)) | 0; // 55668c: lea ecx, [esi + 5]
        R.push((R.esi >>> 0)); // 55668f: push esi
        R.edx = (((R.ebp + R.eax * 4) | 0)) | 0; // 556690: lea edx, [ebp + eax*4]
        R.m.w32(((R.esp + R.eax * 4 + 0x24) | 0) >>> 0, 0x1); // 556694: mov dword ptr [esp + eax*4 + 0x24], 1
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 55669c: add eax, edx
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 55669e: mov edx, dword ptr [ecx]
        R.m.w32(((R.eax) | 0) >>> 0, (R.edx >>> 0)); // 5566a0: mov dword ptr [eax], edx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5566a2: mov cl, byte ptr [ecx + 4]
        R.m.w8(((R.eax + 0x4) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 5566a5: mov byte ptr [eax + 4], cl
        R.ecx = ((R.ebx >>> 0)) | 0; // 5566a8: mov ecx, ebx
        R.call(0x68d1f0, { n: 1, thisEcx: true, calleeClean: true }); // 5566aa: call 0x68d1f0
        R.m.w8(((R.ebp + 0x1c) | 0) >>> 0, R.incdec(R.m.u8(((R.ebp + 0x1c) | 0) >>> 0), -1, 8)); // 5566af: dec byte ptr [ebp + 0x1c]
        pc = 0x5566b2; continue;
      case 0x5566b2:
        R.ecx = ((R.ebx >>> 0)) | 0; // 5566b2: mov ecx, ebx
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 5566b4: call 0x68d1b0
        R.esi = ((R.eax >>> 0)) | 0; // 5566b9: mov esi, eax
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 5566bb: test esi, esi
        if (!R.zf) { pc = 0x5565f5; continue; } // 5566bd: jne 0x5565f5
        pc = 0x5566c3; continue;
      case 0x5566c3:
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 5566c3: xor al, al
        R.edx = (((R.esp + 0x20) | 0)) | 0; // 5566c5: lea edx, [esp + 0x20]
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5566c9: mov byte ptr [esp + 0x13], al
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, 0x0); // 5566cd: mov dword ptr [esp + 0x18], 0
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edx >>> 0)); // 5566d5: mov dword ptr [esp + 0x1c], edx
        pc = 0x5566d9; continue;
      case 0x5566d9:
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 5566d9: mov ecx, dword ptr [esp + 0x1c]
        R.sub(R.m.u32(((R.ecx) | 0) >>> 0), 0x0, 32); // 5566dd: cmp dword ptr [ecx], 0
        if (!R.zf) { pc = 0x556799; continue; } // 5566e0: jne 0x556799
        pc = 0x5566e6; continue;
      case 0x5566e6:
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 5566e6: cmp al, 3
        if (R.zf) { pc = 0x556799; continue; } // 5566e8: je 0x556799
        pc = 0x5566ee; continue;
      case 0x5566ee:
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 5566ee: mov edx, dword ptr [esp + 0x18]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edx + R.ebp) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5566f2: mov al, byte ptr [edx + ebp]
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 5566f5: cmp al, 0xff
        if (R.zf) { pc = 0x556799; continue; } // 5566f7: je 0x556799
        pc = 0x5566fd; continue;
      case 0x5566fd:
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 5566fd: mov ecx, dword ptr [edi]
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5566ff: movsx eax, al
        R.ecx = (R.m.u32(((R.ecx + R.eax * 4) | 0) >>> 0)) | 0; // 556702: mov ecx, dword ptr [ecx + eax*4]
        R.eax = (R.m.u32(((R.ecx + 0x17) | 0) >>> 0)) | 0; // 556705: mov eax, dword ptr [ecx + 0x17]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 556708: cmp eax, -1
        if (R.zf) { pc = 0x556722; continue; } // 55670b: je 0x556722
        pc = 0x55670d; continue;
      case 0x55670d:
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 55670d: mov edx, dword ptr [esp + 0x14]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 556711: test edx, edx
        if (R.zf) { pc = 0x556744; continue; } // 556713: je 0x556744
        pc = 0x556715; continue;
      case 0x556715:
        R.edx = (R.m.u32(((R.edx + 0x53) | 0) >>> 0)) | 0; // 556715: mov edx, dword ptr [edx + 0x53]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 556718: test edx, edx
        if (R.zf) { pc = 0x556744; continue; } // 55671a: je 0x556744
        pc = 0x55671c; continue;
      case 0x55671c:
        R.sub(R.m.u32(((R.edx) | 0) >>> 0), (R.eax >>> 0), 32); // 55671c: cmp dword ptr [edx], eax
        if (R.zf) { pc = 0x556799; continue; } // 55671e: je 0x556799
        pc = 0x556720; continue;
      case 0x556720:
        pc = 0x556744; continue; // 556720: jmp 0x556744
      case 0x556722:
        R.edx = (R.m.u32(((R.ecx + 0x1b) | 0) >>> 0)) | 0; // 556722: mov edx, dword ptr [ecx + 0x1b]
        R.sub((R.edx >>> 0), 0xffffffff, 32); // 556725: cmp edx, -1
        if (R.zf) { pc = 0x556744; continue; } // 556728: je 0x556744
        pc = 0x55672a; continue;
      case 0x55672a:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 55672a: mov eax, dword ptr [esp + 0x14]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 55672e: test eax, eax
        if (R.zf) { pc = 0x556744; continue; } // 556730: je 0x556744
        pc = 0x556732; continue;
      case 0x556732:
        R.eax = (R.m.u32(((R.eax + 0x53) | 0) >>> 0)) | 0; // 556732: mov eax, dword ptr [eax + 0x53]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 556735: test eax, eax
        if (R.zf) { pc = 0x556744; continue; } // 556737: je 0x556744
        pc = 0x556739; continue;
      case 0x556739:
        R.eax = (R.m.u32(((R.eax + 0x71) | 0) >>> 0)) | 0; // 556739: mov eax, dword ptr [eax + 0x71]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 55673c: test eax, eax
        if (R.zf) { pc = 0x556744; continue; } // 55673e: je 0x556744
        pc = 0x556740; continue;
      case 0x556740:
        R.sub(R.m.u32(((R.eax) | 0) >>> 0), (R.edx >>> 0), 32); // 556740: cmp dword ptr [eax], edx
        if (R.zf) { pc = 0x556799; continue; } // 556742: je 0x556799
        pc = 0x556744; continue;
      case 0x556744:
        R.ebx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 556744: mov ebx, dword ptr [esp + 0x34]
        R.push(0x0); // 556748: push 0
        R.edx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 55674a: mov edx, dword ptr [ebx]
        R.push((R.edx >>> 0)); // 55674c: push edx
        R.call(0x7e82e0, { n: 2, thisEcx: true, calleeClean: true }); // 55674d: call 0x7e82e0
        R.esi = ((R.eax >>> 0)) | 0; // 556752: mov esi, eax
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 556754: test esi, esi
        if (R.zf) { pc = 0x556799; continue; } // 556756: je 0x556799
        pc = 0x556758; continue;
      case 0x556758:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x6) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 556758: mov ax, word ptr [esi + 6]
        R.sub(((R.eax >>> 0) & 0xffff), 0xffff, 16); // 55675c: cmp ax, 0xffff
        if (R.cLE) { pc = 0x55676d; continue; } // 556760: jle 0x55676d
        pc = 0x556762; continue;
      case 0x556762:
        R.push((R.eax >>> 0)); // 556762: push eax
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 556763: mov eax, dword ptr [ebx]
        R.push((R.eax >>> 0)); // 556765: push eax
        R.ecx = ((R.edi >>> 0)) | 0; // 556766: mov ecx, edi
        R.call(0x556d00, { n: 2, thisEcx: true, calleeClean: true }); // 556768: call 0x556d00
        pc = 0x55676d; continue;
      case 0x55676d:
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 55676d: mov eax, dword ptr [ebx]
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 55676f: mov edx, dword ptr [esp + 0x18]
        R.ecx = (((R.eax * 8) | 0)) | 0; // 556773: lea ecx, [eax*8]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 55677a: sub ecx, eax
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 55677c: add edx, eax
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 55677e: lea eax, [edx + ecx*4]
        R.ecx = (R.m.u32(((R.edi + 0x14) | 0) >>> 0)) | 0; // 556781: mov ecx, dword ptr [edi + 0x14]
        R.m.w8(((R.ecx + R.eax) | 0) >>> 0, 0xff); // 556784: mov byte ptr [ecx + eax], 0xff
        R.edx = (R.m.u32(((R.edi + 0x14) | 0) >>> 0)) | 0; // 556788: mov edx, dword ptr [edi + 0x14]
        R.m.w32(((R.edx + R.eax + 0x1) | 0) >>> 0, 0xffffffff); // 55678b: mov dword ptr [edx + eax + 1], 0xffffffff
        R.m.w32(((R.esi) | 0) >>> 0, 0xffffffff); // 556793: mov dword ptr [esi], 0xffffffff
        pc = 0x556799; continue;
      case 0x556799:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 556799: mov al, byte ptr [esp + 0x13]
        R.esi = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 55679d: mov esi, dword ptr [esp + 0x1c]
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 5567a1: mov edx, dword ptr [esp + 0x18]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 5567a5: inc al
        R.esi = (R.add((R.esi >>> 0), 0x4, 32)) | 0; // 5567a7: add esi, 4
        R.edx = (R.add((R.edx >>> 0), 0x5, 32)) | 0; // 5567aa: add edx, 5
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 5567ad: cmp al, 4
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5567af: mov byte ptr [esp + 0x13], al
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.esi >>> 0)); // 5567b3: mov dword ptr [esp + 0x1c], esi
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edx >>> 0)); // 5567b7: mov dword ptr [esp + 0x18], edx
        if (R.cL) { pc = 0x5566d9; continue; } // 5567bb: jl 0x5566d9
        pc = 0x5567c1; continue;
      case 0x5567c1:
        R.edi = (R.pop()) | 0; // 5567c1: pop edi
        R.esi = (R.pop()) | 0; // 5567c2: pop esi
        R.ebp = (R.pop()) | 0; // 5567c3: pop ebp
        R.ebx = (R.pop()) | 0; // 5567c4: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x20, 32)) | 0; // 5567c5: add esp, 0x20
        return R.ret(1); // 5567c8: ret 4
      default: throw new Error(`f_556570: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
