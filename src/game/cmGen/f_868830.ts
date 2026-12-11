// 0x868830 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 48e190=3tc, 53b900=1, 86f5b0=2tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_868830(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x868830;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x868830:
        R.esp = (R.sub((R.esp >>> 0), 0x8, 32)) | 0; // 868830: sub esp, 8
        R.push((R.ebx >>> 0)); // 868833: push ebx
        R.push((R.ebp >>> 0)); // 868834: push ebp
        R.push((R.esi >>> 0)); // 868835: push esi
        R.esi = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 868836: mov esi, dword ptr [esp + 0x18]
        R.push((R.edi >>> 0)); // 86883a: push edi
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 86883b: xor edi, edi
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x3a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 86883d: mov al, byte ptr [esi + 0x3a]
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 868840: xor ebp, ebp
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 868842: cmp al, 1
        R.ebx = ((R.ecx >>> 0)) | 0; // 868844: mov ebx, ecx
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edi >>> 0)); // 868846: mov dword ptr [esp + 0x10], edi
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edi >>> 0)); // 86884a: mov dword ptr [esp + 0x14], edi
        if (R.zf) { pc = 0x868c3b; continue; } // 86884e: je 0x868c3b
        pc = 0x868854; continue;
      case 0x868854:
        R.eax = (R.m.u32(((R.esi + 0x1c) | 0) >>> 0)) | 0; // 868854: mov eax, dword ptr [esi + 0x1c]
        R.eax = (R.m.u32(((R.eax + 0xcf) | 0) >>> 0)) | 0; // 868857: mov eax, dword ptr [eax + 0xcf]
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 86885d: cmp eax, edi
        if (R.zf) { pc = 0x86886b; continue; } // 86885f: je 0x86886b
        pc = 0x868861; continue;
      case 0x868861:
        R.push(0x1); // 868861: push 1
        R.push((R.eax >>> 0)); // 868863: push eax
        R.call(0x86f5b0, { n: 2, thisEcx: true, calleeClean: true }); // 868864: call 0x86f5b0
        R.edi = ((R.eax >>> 0)) | 0; // 868869: mov edi, eax
        pc = 0x86886b; continue;
      case 0x86886b:
        R.ecx = (R.m.u32(((R.esi + 0x20) | 0) >>> 0)) | 0; // 86886b: mov ecx, dword ptr [esi + 0x20]
        R.eax = (R.m.u32(((R.ecx + 0xcf) | 0) >>> 0)) | 0; // 86886e: mov eax, dword ptr [ecx + 0xcf]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 868874: test eax, eax
        if (R.zf) { pc = 0x868884; continue; } // 868876: je 0x868884
        pc = 0x868878; continue;
      case 0x868878:
        R.push(0x1); // 868878: push 1
        R.push((R.eax >>> 0)); // 86887a: push eax
        R.ecx = ((R.ebx >>> 0)) | 0; // 86887b: mov ecx, ebx
        R.call(0x86f5b0, { n: 2, thisEcx: true, calleeClean: true }); // 86887d: call 0x86f5b0
        R.ebp = ((R.eax >>> 0)) | 0; // 868882: mov ebp, eax
        pc = 0x868884; continue;
      case 0x868884:
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 868884: test edi, edi
        if (R.zf) { pc = 0x86888f; continue; } // 868886: je 0x86888f
        pc = 0x868888; continue;
      case 0x868888:
        R.m.w16(((R.edi + 0x8e) | 0) >>> 0, R.incdec(R.m.u16(((R.edi + 0x8e) | 0) >>> 0), 1, 16)); // 868888: inc word ptr [edi + 0x8e]
        pc = 0x86888f; continue;
      case 0x86888f:
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 86888f: test ebp, ebp
        if (R.zf) { pc = 0x86889a; continue; } // 868891: je 0x86889a
        pc = 0x868893; continue;
      case 0x868893:
        R.m.w16(((R.ebp + 0x8e) | 0) >>> 0, R.incdec(R.m.u16(((R.ebp + 0x8e) | 0) >>> 0), 1, 16)); // 868893: inc word ptr [ebp + 0x8e]
        pc = 0x86889a; continue;
      case 0x86889a:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x47) | 0) >>> 0)) & 0xff) << 0)) | 0; // 86889a: mov al, byte ptr [esi + 0x47]
        R.ebx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 86889d: mov ebx, dword ptr [esp + 0x20]
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 8688a1: cmp al, 0xff
        if (R.zf) { pc = 0x868977; continue; } // 8688a3: je 0x868977
        pc = 0x8688a9; continue;
      case 0x8688a9:
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 8688a9: test edi, edi
        if (R.zf) { pc = 0x8688d0; continue; } // 8688ab: je 0x8688d0
        pc = 0x8688ad; continue;
      case 0x8688ad:
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 8688ad: movsx edx, al
        R.eax = (R.m.u32(((R.edi + 0x96) | 0) >>> 0)) | 0; // 8688b0: mov eax, dword ptr [edi + 0x96]
        R.ecx = (R.m.u32(((R.edi + 0x9a) | 0) >>> 0)) | 0; // 8688b6: mov ecx, dword ptr [edi + 0x9a]
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 8688bc: add eax, edx
        R.m.w32(((R.edi + 0x96) | 0) >>> 0, (R.eax >>> 0)); // 8688be: mov dword ptr [edi + 0x96], eax
        R.eax = (((R.m.u8(((R.esi + 0x48) | 0) >>> 0)) << 24 >> 24)) | 0; // 8688c4: movsx eax, byte ptr [esi + 0x48]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8688c8: add ecx, eax
        R.m.w32(((R.edi + 0x9a) | 0) >>> 0, (R.ecx >>> 0)); // 8688ca: mov dword ptr [edi + 0x9a], ecx
        pc = 0x8688d0; continue;
      case 0x8688d0:
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 8688d0: test ebp, ebp
        if (R.zf) { pc = 0x8688f8; continue; } // 8688d2: je 0x8688f8
        pc = 0x8688d4; continue;
      case 0x8688d4:
        R.ecx = (((R.m.u8(((R.esi + 0x48) | 0) >>> 0)) << 24 >> 24)) | 0; // 8688d4: movsx ecx, byte ptr [esi + 0x48]
        R.edx = (R.m.u32(((R.ebp + 0x96) | 0) >>> 0)) | 0; // 8688d8: mov edx, dword ptr [ebp + 0x96]
        R.eax = (R.m.u32(((R.ebp + 0x9a) | 0) >>> 0)) | 0; // 8688de: mov eax, dword ptr [ebp + 0x9a]
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 8688e4: add edx, ecx
        R.m.w32(((R.ebp + 0x96) | 0) >>> 0, (R.edx >>> 0)); // 8688e6: mov dword ptr [ebp + 0x96], edx
        R.edx = (((R.m.u8(((R.esi + 0x47) | 0) >>> 0)) << 24 >> 24)) | 0; // 8688ec: movsx edx, byte ptr [esi + 0x47]
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 8688f0: add eax, edx
        R.m.w32(((R.ebp + 0x9a) | 0) >>> 0, (R.eax >>> 0)); // 8688f2: mov dword ptr [ebp + 0x9a], eax
        pc = 0x8688f8; continue;
      case 0x8688f8:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x47) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8688f8: mov al, byte ptr [esi + 0x47]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x48) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8688fb: mov cl, byte ptr [esi + 0x48]
        R.sub(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 8688fe: cmp al, cl
        if (R.cLE) { pc = 0x868929; continue; } // 868900: jle 0x868929
        pc = 0x868902; continue;
      case 0x868902:
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 868902: test edi, edi
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, 0x384); // 868904: mov dword ptr [esp + 0x10], 0x384
        if (R.zf) { pc = 0x868915; continue; } // 86890c: je 0x868915
        pc = 0x86890e; continue;
      case 0x86890e:
        R.m.w16(((R.edi + 0x90) | 0) >>> 0, R.incdec(R.m.u16(((R.edi + 0x90) | 0) >>> 0), 1, 16)); // 86890e: inc word ptr [edi + 0x90]
        pc = 0x868915; continue;
      case 0x868915:
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 868915: test ebp, ebp
        if (R.zf) { pc = 0x868a20; continue; } // 868917: je 0x868a20
        pc = 0x86891d; continue;
      case 0x86891d:
        R.m.w16(((R.ebp + 0x94) | 0) >>> 0, R.incdec(R.m.u16(((R.ebp + 0x94) | 0) >>> 0), 1, 16)); // 86891d: inc word ptr [ebp + 0x94]
        pc = 0x868a20; continue; // 868924: jmp 0x868a20
      case 0x868929:
        if (!R.cL) { pc = 0x868952; continue; } // 868929: jge 0x868952
        pc = 0x86892b; continue;
      case 0x86892b:
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 86892b: test ebp, ebp
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, 0x384); // 86892d: mov dword ptr [esp + 0x14], 0x384
        if (R.zf) { pc = 0x86893e; continue; } // 868935: je 0x86893e
        pc = 0x868937; continue;
      case 0x868937:
        R.m.w16(((R.ebp + 0x90) | 0) >>> 0, R.incdec(R.m.u16(((R.ebp + 0x90) | 0) >>> 0), 1, 16)); // 868937: inc word ptr [ebp + 0x90]
        pc = 0x86893e; continue;
      case 0x86893e:
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 86893e: test edi, edi
        if (R.zf) { pc = 0x868b2f; continue; } // 868940: je 0x868b2f
        pc = 0x868946; continue;
      case 0x868946:
        R.m.w16(((R.edi + 0x94) | 0) >>> 0, R.incdec(R.m.u16(((R.edi + 0x94) | 0) >>> 0), 1, 16)); // 868946: inc word ptr [edi + 0x94]
        pc = 0x868a20; continue; // 86894d: jmp 0x868a20
      case 0x868952:
        R.eax = (0x12c) | 0; // 868952: mov eax, 0x12c
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 868957: test edi, edi
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 868959: mov dword ptr [esp + 0x10], eax
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 86895d: mov dword ptr [esp + 0x14], eax
        if (R.zf) { pc = 0x86896a; continue; } // 868961: je 0x86896a
        pc = 0x868963; continue;
      case 0x868963:
        R.m.w16(((R.edi + 0x92) | 0) >>> 0, R.incdec(R.m.u16(((R.edi + 0x92) | 0) >>> 0), 1, 16)); // 868963: inc word ptr [edi + 0x92]
        pc = 0x86896a; continue;
      case 0x86896a:
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 86896a: test ebp, ebp
        if (R.zf) { pc = 0x868a20; continue; } // 86896c: je 0x868a20
        pc = 0x868972; continue;
      case 0x868972:
        pc = 0x868a19; continue; // 868972: jmp 0x868a19
      case 0x868977:
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 868977: test edi, edi
        if (R.zf) { pc = 0x86899f; continue; } // 868979: je 0x86899f
        pc = 0x86897b; continue;
      case 0x86897b:
        R.eax = (((R.m.u8(((R.esi + 0x43) | 0) >>> 0)) << 24 >> 24)) | 0; // 86897b: movsx eax, byte ptr [esi + 0x43]
        R.ecx = (R.m.u32(((R.edi + 0x96) | 0) >>> 0)) | 0; // 86897f: mov ecx, dword ptr [edi + 0x96]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 868985: add ecx, eax
        R.eax = (R.m.u32(((R.edi + 0x9a) | 0) >>> 0)) | 0; // 868987: mov eax, dword ptr [edi + 0x9a]
        R.m.w32(((R.edi + 0x96) | 0) >>> 0, (R.ecx >>> 0)); // 86898d: mov dword ptr [edi + 0x96], ecx
        R.ecx = (((R.m.u8(((R.esi + 0x44) | 0) >>> 0)) << 24 >> 24)) | 0; // 868993: movsx ecx, byte ptr [esi + 0x44]
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 868997: add eax, ecx
        R.m.w32(((R.edi + 0x9a) | 0) >>> 0, (R.eax >>> 0)); // 868999: mov dword ptr [edi + 0x9a], eax
        pc = 0x86899f; continue;
      case 0x86899f:
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 86899f: test ebp, ebp
        if (R.zf) { pc = 0x8689c7; continue; } // 8689a1: je 0x8689c7
        pc = 0x8689a3; continue;
      case 0x8689a3:
        R.edx = (((R.m.u8(((R.esi + 0x44) | 0) >>> 0)) << 24 >> 24)) | 0; // 8689a3: movsx edx, byte ptr [esi + 0x44]
        R.eax = (R.m.u32(((R.ebp + 0x96) | 0) >>> 0)) | 0; // 8689a7: mov eax, dword ptr [ebp + 0x96]
        R.ecx = (R.m.u32(((R.ebp + 0x9a) | 0) >>> 0)) | 0; // 8689ad: mov ecx, dword ptr [ebp + 0x9a]
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 8689b3: add eax, edx
        R.m.w32(((R.ebp + 0x96) | 0) >>> 0, (R.eax >>> 0)); // 8689b5: mov dword ptr [ebp + 0x96], eax
        R.eax = (((R.m.u8(((R.esi + 0x43) | 0) >>> 0)) << 24 >> 24)) | 0; // 8689bb: movsx eax, byte ptr [esi + 0x43]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8689bf: add ecx, eax
        R.m.w32(((R.ebp + 0x9a) | 0) >>> 0, (R.ecx >>> 0)); // 8689c1: mov dword ptr [ebp + 0x9a], ecx
        pc = 0x8689c7; continue;
      case 0x8689c7:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x43) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8689c7: mov al, byte ptr [esi + 0x43]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8689ca: mov cl, byte ptr [esi + 0x44]
        R.sub(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 8689cd: cmp al, cl
        if (R.cLE) { pc = 0x8689e6; continue; } // 8689cf: jle 0x8689e6
        pc = 0x8689d1; continue;
      case 0x8689d1:
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 8689d1: test edi, edi
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, 0x384); // 8689d3: mov dword ptr [esp + 0x10], 0x384
        if (R.zf) { pc = 0x868915; continue; } // 8689db: je 0x868915
        pc = 0x8689e1; continue;
      case 0x8689e1:
        pc = 0x86890e; continue; // 8689e1: jmp 0x86890e
      case 0x8689e6:
        if (!R.cL) { pc = 0x8689fd; continue; } // 8689e6: jge 0x8689fd
        pc = 0x8689e8; continue;
      case 0x8689e8:
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 8689e8: test ebp, ebp
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, 0x384); // 8689ea: mov dword ptr [esp + 0x14], 0x384
        if (R.zf) { pc = 0x86893e; continue; } // 8689f2: je 0x86893e
        pc = 0x8689f8; continue;
      case 0x8689f8:
        pc = 0x868937; continue; // 8689f8: jmp 0x868937
      case 0x8689fd:
        R.eax = (0x12c) | 0; // 8689fd: mov eax, 0x12c
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 868a02: test edi, edi
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 868a04: mov dword ptr [esp + 0x10], eax
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 868a08: mov dword ptr [esp + 0x14], eax
        if (R.zf) { pc = 0x868a15; continue; } // 868a0c: je 0x868a15
        pc = 0x868a0e; continue;
      case 0x868a0e:
        R.m.w16(((R.edi + 0x92) | 0) >>> 0, R.incdec(R.m.u16(((R.edi + 0x92) | 0) >>> 0), 1, 16)); // 868a0e: inc word ptr [edi + 0x92]
        pc = 0x868a15; continue;
      case 0x868a15:
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 868a15: test ebp, ebp
        if (R.zf) { pc = 0x868a20; continue; } // 868a17: je 0x868a20
        pc = 0x868a19; continue;
      case 0x868a19:
        R.m.w16(((R.ebp + 0x92) | 0) >>> 0, R.incdec(R.m.u16(((R.ebp + 0x92) | 0) >>> 0), 1, 16)); // 868a19: inc word ptr [ebp + 0x92]
        pc = 0x868a20; continue;
      case 0x868a20:
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 868a20: test edi, edi
        if (R.zf) { pc = 0x868b2f; continue; } // 868a22: je 0x868b2f
        pc = 0x868a28; continue;
      case 0x868a28:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x128) | 0) >>> 0)) & 0xff) << 0)) | 0; // 868a28: mov cl, byte ptr [ebx + 0x128]
        R.eax = (((R.m.u8(((R.ebx + 0x11f) | 0) >>> 0)) << 24 >> 24)) | 0; // 868a2e: movsx eax, byte ptr [ebx + 0x11f]
        R.edx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 868a35: movsx edx, cl
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 868a38: add eax, edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x127) | 0) >>> 0)) & 0xff) << 0)) | 0; // 868a3a: mov dl, byte ptr [ebx + 0x127]
        R.edx = ((R.edx & 0xffffff00) | (((R.sub(((R.edx >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 868a40: sub dl, cl
        R.ecx = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 868a42: movsx ecx, dl
        R.edx = (((R.m.u8(((R.ebx + 0x129) | 0) >>> 0)) << 24 >> 24)) | 0; // 868a45: movsx edx, byte ptr [ebx + 0x129]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 868a4c: lea eax, [eax + eax*4]
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 868a4f: add eax, ecx
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 868a51: lea ecx, [esp + 0x1c]
        R.push((R.ecx >>> 0)); // 868a55: push ecx
        R.push(0x0); // 868a56: push 0
        R.eax = (((R.edx + R.eax * 2) | 0)) | 0; // 868a58: lea eax, [edx + eax*2]
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 868a5b: mov edx, dword ptr [esi]
        R.push((R.esi >>> 0)); // 868a5d: push esi
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 868a5e: lea eax, [eax + eax*4]
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.eax >>> 0)); // 868a61: mov dword ptr [esp + 0x2c], eax
        R.eax = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 868a65: mov eax, dword ptr [0xadadfc]
        R.ecx = (R.m.u32(((R.eax + R.edx * 4) | 0) >>> 0)) | 0; // 868a6a: mov ecx, dword ptr [eax + edx*4]
        R.call(0x48e190, { n: 3, thisEcx: true, calleeClean: true }); // 868a6d: call 0x48e190
        R.edx = (R.m.u32(((R.esi + 0x20) | 0) >>> 0)) | 0; // 868a72: mov edx, dword ptr [esi + 0x20]
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 868a75: movsx ecx, al
        R.edx = (((R.m.u16(((R.edx + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 868a78: movsx edx, word ptr [edx + 0x80]
        R.eax = (0x10624dd3) | 0; // 868a7f: mov eax, 0x10624dd3
        { const p = BigInt(R.eax | 0) * BigInt((((R.edx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 868a84: imul edx
        R.edx = (R.sar((R.edx >>> 0), 0x5, 32)) | 0; // 868a86: sar edx, 5
        R.eax = ((R.edx >>> 0)) | 0; // 868a89: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 868a8b: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 868a8e: add edx, eax
        { const p = BigInt((((R.edx >>> 0)) | 0)) * BigInt((((R.ecx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.ecx = (Number(BigInt.asIntN(32, p))) | 0; } // 868a90: imul ecx, edx
        R.edx = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 868a93: mov edx, dword ptr [esi + 0x14]
        R.eax = (((R.m.u16(((R.edx + 0x69) | 0) >>> 0)) << 16 >> 16)) | 0; // 868a96: movsx eax, word ptr [edx + 0x69]
        R.edx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 868a9a: mov edx, dword ptr [esp + 0x20]
        { const p = BigInt((((R.eax >>> 0)) | 0)) * BigInt((((R.ecx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.ecx = (Number(BigInt.asIntN(32, p))) | 0; } // 868a9e: imul ecx, eax
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 868aa1: mov eax, dword ptr [esp + 0x10]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 868aa5: add edx, eax
        R.eax = (0x14f8b589) | 0; // 868aa7: mov eax, 0x14f8b589
        { const p = BigInt((((R.edx >>> 0)) | 0)) * BigInt((((R.ecx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.ecx = (Number(BigInt.asIntN(32, p))) | 0; } // 868aac: imul ecx, edx
        R.ecx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 868aaf: lea ecx, [ecx + ecx*4]
        R.ecx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 868ab2: lea ecx, [ecx + ecx*4]
        R.ecx = (R.shl((R.ecx >>> 0), 0x1, 32)) | 0; // 868ab5: shl ecx, 1
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 868ab7: imul ecx
        R.eax = (R.m.u32(((R.edi + 0xca) | 0) >>> 0)) | 0; // 868ab9: mov eax, dword ptr [edi + 0xca]
        R.edx = (R.sar((R.edx >>> 0), 0xd, 32)) | 0; // 868abf: sar edx, 0xd
        R.ecx = ((R.edx >>> 0)) | 0; // 868ac2: mov ecx, edx
        R.ecx = (R.shr((R.ecx >>> 0), 0x1f, 32)) | 0; // 868ac4: shr ecx, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 868ac7: add edx, ecx
        R.ecx = (R.m.u32(((R.edi + 0xb6) | 0) >>> 0)) | 0; // 868ac9: mov ecx, dword ptr [edi + 0xb6]
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 868acf: add ecx, edx
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 868ad1: add eax, edx
        R.m.w32(((R.edi + 0xb6) | 0) >>> 0, (R.ecx >>> 0)); // 868ad3: mov dword ptr [edi + 0xb6], ecx
        R.m.w32(((R.edi + 0xca) | 0) >>> 0, (R.eax >>> 0)); // 868ad9: mov dword ptr [edi + 0xca], eax
        R.eax = (R.m.u32(((R.esi + 0x1c) | 0) >>> 0)) | 0; // 868adf: mov eax, dword ptr [esi + 0x1c]
        R.ecx = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 868ae2: mov ecx, dword ptr [esi + 0x14]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edx >>> 0)); // 868ae5: mov dword ptr [esp + 0x10], edx
        R.sub((R.ecx >>> 0), R.m.u32(((R.eax + 0x57) | 0) >>> 0), 32); // 868ae9: cmp ecx, dword ptr [eax + 0x57]
        if (R.zf) { pc = 0x868af3; continue; } // 868aec: je 0x868af3
        pc = 0x868aee; continue;
      case 0x868aee:
        R.sub((R.ecx >>> 0), R.m.u32(((R.eax + 0x60) | 0) >>> 0), 32); // 868aee: cmp ecx, dword ptr [eax + 0x60]
        if (!R.zf) { pc = 0x868af9; continue; } // 868af1: jne 0x868af9
        pc = 0x868af3; continue;
      case 0x868af3:
        R.m.w32(((R.edi + 0xce) | 0) >>> 0, R.add(R.m.u32(((R.edi + 0xce) | 0) >>> 0), (R.edx >>> 0), 32)); // 868af3: add dword ptr [edi + 0xce], edx
        pc = 0x868af9; continue;
      case 0x868af9:
        R.edx = (R.m.u32(((R.esi + 0x1c) | 0) >>> 0)) | 0; // 868af9: mov edx, dword ptr [esi + 0x1c]
        R.push((R.edx >>> 0)); // 868afc: push edx
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 868afd: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 868b02: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 868b05: test eax, eax
        if (R.zf) { pc = 0x868b1d; continue; } // 868b07: je 0x868b1d
        pc = 0x868b09; continue;
      case 0x868b09:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 868b09: mov eax, dword ptr [esp + 0x10]
        R.ecx = (R.m.u32(((R.edi + 0xbe) | 0) >>> 0)) | 0; // 868b0d: mov ecx, dword ptr [edi + 0xbe]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 868b13: add ecx, eax
        R.m.w32(((R.edi + 0xbe) | 0) >>> 0, (R.ecx >>> 0)); // 868b15: mov dword ptr [edi + 0xbe], ecx
        pc = 0x868b2f; continue; // 868b1b: jmp 0x868b2f
      case 0x868b1d:
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 868b1d: mov ecx, dword ptr [esp + 0x10]
        R.eax = (R.m.u32(((R.edi + 0xba) | 0) >>> 0)) | 0; // 868b21: mov eax, dword ptr [edi + 0xba]
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 868b27: add eax, ecx
        R.m.w32(((R.edi + 0xba) | 0) >>> 0, (R.eax >>> 0)); // 868b29: mov dword ptr [edi + 0xba], eax
        pc = 0x868b2f; continue;
      case 0x868b2f:
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 868b2f: test ebp, ebp
        if (R.zf) { pc = 0x868c3b; continue; } // 868b31: je 0x868c3b
        pc = 0x868b37; continue;
      case 0x868b37:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x74d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 868b37: mov cl, byte ptr [ebx + 0x74d]
        R.eax = (((R.m.u8(((R.ebx + 0x744) | 0) >>> 0)) << 24 >> 24)) | 0; // 868b3d: movsx eax, byte ptr [ebx + 0x744]
        R.edx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 868b44: movsx edx, cl
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 868b47: add eax, edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x74c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 868b49: mov dl, byte ptr [ebx + 0x74c]
        R.edx = ((R.edx & 0xffffff00) | (((R.sub(((R.edx >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 868b4f: sub dl, cl
        R.ecx = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 868b51: movsx ecx, dl
        R.edx = (((R.m.u8(((R.ebx + 0x74e) | 0) >>> 0)) << 24 >> 24)) | 0; // 868b54: movsx edx, byte ptr [ebx + 0x74e]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 868b5b: lea eax, [eax + eax*4]
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 868b5e: add eax, ecx
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 868b60: mov ecx, dword ptr [esi]
        R.eax = (((R.edx + R.eax * 2) | 0)) | 0; // 868b62: lea eax, [edx + eax*2]
        R.edx = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 868b65: mov edx, dword ptr [0xadadfc]
        R.ecx = (R.m.u32(((R.edx + R.ecx * 4) | 0) >>> 0)) | 0; // 868b6b: mov ecx, dword ptr [edx + ecx*4]
        R.edi = (((R.eax + R.eax * 4) | 0)) | 0; // 868b6e: lea edi, [eax + eax*4]
        R.eax = (((R.esp + 0x1c) | 0)) | 0; // 868b71: lea eax, [esp + 0x1c]
        R.push((R.eax >>> 0)); // 868b75: push eax
        R.push(0x1); // 868b76: push 1
        R.push((R.esi >>> 0)); // 868b78: push esi
        R.call(0x48e190, { n: 3, thisEcx: true, calleeClean: true }); // 868b79: call 0x48e190
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 868b7e: movsx ecx, al
        R.eax = (R.m.u32(((R.esi + 0x1c) | 0) >>> 0)) | 0; // 868b81: mov eax, dword ptr [esi + 0x1c]
        R.ebx = (R.m.u32(((R.ebp + 0xca) | 0) >>> 0)) | 0; // 868b84: mov ebx, dword ptr [ebp + 0xca]
        R.edx = (((R.m.u16(((R.eax + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 868b8a: movsx edx, word ptr [eax + 0x80]
        R.eax = (0x10624dd3) | 0; // 868b91: mov eax, 0x10624dd3
        { const p = BigInt(R.eax | 0) * BigInt((((R.edx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 868b96: imul edx
        R.edx = (R.sar((R.edx >>> 0), 0x5, 32)) | 0; // 868b98: sar edx, 5
        R.eax = ((R.edx >>> 0)) | 0; // 868b9b: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 868b9d: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 868ba0: add edx, eax
        { const p = BigInt((((R.edx >>> 0)) | 0)) * BigInt((((R.ecx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.ecx = (Number(BigInt.asIntN(32, p))) | 0; } // 868ba2: imul ecx, edx
        R.edx = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 868ba5: mov edx, dword ptr [esi + 0x14]
        R.eax = (((R.m.u16(((R.edx + 0x69) | 0) >>> 0)) << 16 >> 16)) | 0; // 868ba8: movsx eax, word ptr [edx + 0x69]
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 868bac: mov edx, dword ptr [esp + 0x14]
        { const p = BigInt((((R.eax >>> 0)) | 0)) * BigInt((((R.ecx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.ecx = (Number(BigInt.asIntN(32, p))) | 0; } // 868bb0: imul ecx, eax
        R.edi = (R.add((R.edi >>> 0), (R.edx >>> 0), 32)) | 0; // 868bb3: add edi, edx
        R.eax = (0x14f8b589) | 0; // 868bb5: mov eax, 0x14f8b589
        { const p = BigInt((((R.edi >>> 0)) | 0)) * BigInt((((R.ecx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.ecx = (Number(BigInt.asIntN(32, p))) | 0; } // 868bba: imul ecx, edi
        R.ecx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 868bbd: lea ecx, [ecx + ecx*4]
        R.ecx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 868bc0: lea ecx, [ecx + ecx*4]
        R.ecx = (R.shl((R.ecx >>> 0), 0x1, 32)) | 0; // 868bc3: shl ecx, 1
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 868bc5: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0xd, 32)) | 0; // 868bc7: sar edx, 0xd
        R.eax = ((R.edx >>> 0)) | 0; // 868bca: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 868bcc: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 868bcf: add edx, eax
        R.eax = (R.m.u32(((R.ebp + 0xb6) | 0) >>> 0)) | 0; // 868bd1: mov eax, dword ptr [ebp + 0xb6]
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 868bd7: add eax, edx
        R.ebx = (R.add((R.ebx >>> 0), (R.edx >>> 0), 32)) | 0; // 868bd9: add ebx, edx
        R.m.w32(((R.ebp + 0xb6) | 0) >>> 0, (R.eax >>> 0)); // 868bdb: mov dword ptr [ebp + 0xb6], eax
        R.m.w32(((R.ebp + 0xca) | 0) >>> 0, (R.ebx >>> 0)); // 868be1: mov dword ptr [ebp + 0xca], ebx
        R.eax = (R.m.u32(((R.esi + 0x20) | 0) >>> 0)) | 0; // 868be7: mov eax, dword ptr [esi + 0x20]
        R.ecx = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 868bea: mov ecx, dword ptr [esi + 0x14]
        R.sub((R.ecx >>> 0), R.m.u32(((R.eax + 0x57) | 0) >>> 0), 32); // 868bed: cmp ecx, dword ptr [eax + 0x57]
        if (R.zf) { pc = 0x868bf7; continue; } // 868bf0: je 0x868bf7
        pc = 0x868bf2; continue;
      case 0x868bf2:
        R.sub((R.ecx >>> 0), R.m.u32(((R.eax + 0x60) | 0) >>> 0), 32); // 868bf2: cmp ecx, dword ptr [eax + 0x60]
        if (!R.zf) { pc = 0x868bfd; continue; } // 868bf5: jne 0x868bfd
        pc = 0x868bf7; continue;
      case 0x868bf7:
        R.m.w32(((R.ebp + 0xce) | 0) >>> 0, R.add(R.m.u32(((R.ebp + 0xce) | 0) >>> 0), (R.edx >>> 0), 32)); // 868bf7: add dword ptr [ebp + 0xce], edx
        pc = 0x868bfd; continue;
      case 0x868bfd:
        R.ecx = (R.m.u32(((R.esi + 0x20) | 0) >>> 0)) | 0; // 868bfd: mov ecx, dword ptr [esi + 0x20]
        R.push((R.ecx >>> 0)); // 868c00: push ecx
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 868c01: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 868c06: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 868c09: test eax, eax
        if (R.zf) { pc = 0x868c29; continue; } // 868c0b: je 0x868c29
        pc = 0x868c0d; continue;
      case 0x868c0d:
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 868c0d: mov edx, dword ptr [esp + 0x10]
        R.eax = (R.m.u32(((R.ebp + 0xbe) | 0) >>> 0)) | 0; // 868c11: mov eax, dword ptr [ebp + 0xbe]
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 868c17: add eax, edx
        R.edi = (R.pop()) | 0; // 868c19: pop edi
        R.m.w32(((R.ebp + 0xbe) | 0) >>> 0, (R.eax >>> 0)); // 868c1a: mov dword ptr [ebp + 0xbe], eax
        R.esi = (R.pop()) | 0; // 868c20: pop esi
        R.ebp = (R.pop()) | 0; // 868c21: pop ebp
        R.ebx = (R.pop()) | 0; // 868c22: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 868c23: add esp, 8
        return R.ret(2); // 868c26: ret 8
      case 0x868c29:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 868c29: mov eax, dword ptr [esp + 0x10]
        R.ecx = (R.m.u32(((R.ebp + 0xba) | 0) >>> 0)) | 0; // 868c2d: mov ecx, dword ptr [ebp + 0xba]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 868c33: add ecx, eax
        R.m.w32(((R.ebp + 0xba) | 0) >>> 0, (R.ecx >>> 0)); // 868c35: mov dword ptr [ebp + 0xba], ecx
        pc = 0x868c3b; continue;
      case 0x868c3b:
        R.edi = (R.pop()) | 0; // 868c3b: pop edi
        R.esi = (R.pop()) | 0; // 868c3c: pop esi
        R.ebp = (R.pop()) | 0; // 868c3d: pop ebp
        R.ebx = (R.pop()) | 0; // 868c3e: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 868c3f: add esp, 8
        return R.ret(2); // 868c42: ret 8
      default: throw new Error(`f_868830: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
