// 0x729000 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4c0aa0=16, 4c0c10=1, 5a8f60=0, 5cc7d0=0, 5e8290=0, 66f4e0=0, 72aa80=1tc, 90bde0=2, 90d130=0, 944c9f=0, 944cf1=1, 944cff=5t, 945a09=10, 945b00=2, 945ce6=4t, 9462bb=4c, 9463af=5c
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_729000(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x729000;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x729000:
        R.push(0xffffffff); // 729000: push -1
        R.eax = (0) | 0; // 729002: mov eax, dword ptr fs:[0]
        R.push(0x95d61b); // 729008: push 0x95d61b
        R.push((R.eax >>> 0)); // 72900d: push eax
        R.eax = (0x1298) | 0; // 72900e: mov eax, 0x1298
        /* fs */ // 729013: mov dword ptr fs:[0], esp
        R.esp = (R.esp - R.eax) | 0; // 72901a: call 0x945610
        R.push((R.ebx >>> 0)); // 72901f: push ebx
        R.push((R.ebp >>> 0)); // 729020: push ebp
        R.push((R.esi >>> 0)); // 729021: push esi
        R.push((R.edi >>> 0)); // 729022: push edi
        R.push(0x453c10); // 729023: push 0x453c10
        R.push(0x453c30); // 729028: push 0x453c30
        R.push(0x2); // 72902d: push 2
        R.eax = (((R.esp + 0x657) | 0)) | 0; // 72902f: lea eax, [esp + 0x657]
        R.ebp = ((R.ecx >>> 0)) | 0; // 729036: mov ebp, ecx
        R.push(0x625); // 729038: push 0x625
        R.push((R.eax >>> 0)); // 72903d: push eax
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.ebp >>> 0)); // 72903e: mov dword ptr [esp + 0x24], ebp
        R.call(0x9463af, { n: 5, thisEcx: false, calleeClean: true }); // 729042: call 0x9463af
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 729047: xor edi, edi
        R.m.w32(((R.esp + 0x12b0) | 0) >>> 0, (R.edi >>> 0)); // 729049: mov dword ptr [esp + 0x12b0], edi
        pc = 0x729050; continue;
      case 0x729050:
        R.ecx = (((R.esp + 0x214) | 0)) | 0; // 729050: lea ecx, [esp + 0x214]
        R.push((R.ecx >>> 0)); // 729057: push ecx
        R.push(0xc8); // 729058: push 0xc8
        R.api('kernel32.dll!GetLogicalDriveStringsA'); // 72905d: call dword ptr [0x9670f8]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 729063: test eax, eax
        if (R.zf) { pc = 0x7290f7; continue; } // 729065: je 0x7290f7
        pc = 0x72906b; continue;
      case 0x72906b:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x214) | 0) >>> 0)) & 0xff) << 0)) | 0; // 72906b: mov al, byte ptr [esp + 0x214]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 729072: xor bl, bl
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 729074: test al, al
        if (R.zf) { pc = 0x7290f7; continue; } // 729076: je 0x7290f7
        pc = 0x729078; continue;
      case 0x729078:
        R.esi = (((R.esp + 0x214) | 0)) | 0; // 729078: lea esi, [esp + 0x214]
        pc = 0x72907f; continue;
      case 0x72907f:
        R.push((R.esi >>> 0)); // 72907f: push esi
        R.api('kernel32.dll!GetDriveTypeA'); // 729080: call dword ptr [0x967100]
        R.sub((R.eax >>> 0), 0x5, 32); // 729086: cmp eax, 5
        if (!R.zf) { pc = 0x7290df; continue; } // 729089: jne 0x7290df
        pc = 0x72908b; continue;
      case 0x72908b:
        R.push(0x65); // 72908b: push 0x65
        R.push(0x78); // 72908d: push 0x78
        R.push(0x65); // 72908f: push 0x65
        R.push(0x2e); // 729091: push 0x2e
        R.push(0x32); // 729093: push 0x32
        R.push(0x30); // 729095: push 0x30
        R.push(0x31); // 729097: push 0x31
        R.push(0x30); // 729099: push 0x30
        R.push(0x6d); // 72909b: push 0x6d
        R.push(0x63); // 72909d: push 0x63
        R.push((R.esi >>> 0)); // 72909f: push esi
        R.edx = (((R.esp + 0x340) | 0)) | 0; // 7290a0: lea edx, [esp + 0x340]
        R.push(0x987e00); // 7290a7: push 0x987e00
        R.push((R.edx >>> 0)); // 7290ac: push edx
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 7290ad: call 0x944c9f
        R.eax = (((R.esp + 0x44c) | 0)) | 0; // 7290b2: lea eax, [esp + 0x44c]
        R.push((R.edi >>> 0)); // 7290b9: push edi
        R.ecx = (((R.esp + 0x34c) | 0)) | 0; // 7290ba: lea ecx, [esp + 0x34c]
        R.push((R.eax >>> 0)); // 7290c1: push eax
        R.push((R.ecx >>> 0)); // 7290c2: push ecx
        R.call(0x4c0aa0, { n: 16, thisEcx: false, calleeClean: false }); // 7290c3: call 0x4c0aa0
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 7290c8: add esp, 0x40
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7290cb: test eax, eax
        if (R.zf) { pc = 0x729137; continue; } // 7290cd: je 0x729137
        pc = 0x7290cf; continue;
      case 0x7290cf:
        R.edx = (((R.esp + 0x418) | 0)) | 0; // 7290cf: lea edx, [esp + 0x418]
        R.push((R.edx >>> 0)); // 7290d6: push edx
        R.call(0x4c0c10, { n: 1, thisEcx: false, calleeClean: false }); // 7290d7: call 0x4c0c10
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7290dc: add esp, 4
        pc = 0x7290df; continue;
      case 0x7290df:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), 0x4, 8)) & 0xff) << 0)) | 0; // 7290df: add bl, 4
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 7290e2: movsx eax, bl
        R.esi = (((R.esp + R.eax + 0x214) | 0)) | 0; // 7290e5: lea esi, [esp + eax + 0x214]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + R.eax + 0x214) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7290ec: mov al, byte ptr [esp + eax + 0x214]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 7290f3: test al, al
        if (!R.zf) { pc = 0x72907f; continue; } // 7290f5: jne 0x72907f
        pc = 0x7290f7; continue;
      case 0x7290f7:
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 7290f7: lea ecx, [esp + 0x14]
        R.push(0x987df4); // 7290fb: push 0x987df4
        R.push((R.ecx >>> 0)); // 729100: push ecx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 729101: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 729106: add esp, 8
        R.edx = (((R.esp + 0x114) | 0)) | 0; // 729109: lea edx, [esp + 0x114]
        R.push(0x987dc4); // 729110: push 0x987dc4
        R.push((R.edx >>> 0)); // 729115: push edx
        R.call(0x66f4e0, { n: 0, thisEcx: false, calleeClean: false }); // 729116: call 0x66f4e0
        R.eax = (((R.esp + 0x11c) | 0)) | 0; // 72911b: lea eax, [esp + 0x11c]
        R.push(0x1); // 729122: push 1
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 729124: lea ecx, [esp + 0x20]
        R.push((R.eax >>> 0)); // 729128: push eax
        R.push((R.ecx >>> 0)); // 729129: push ecx
        R.call(0x5e8290, { n: 5, thisEcx: false, calleeClean: false }); // 72912a: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 72912f: add esp, 0x14
        pc = 0x729050; continue; // 729132: jmp 0x729050
      case 0x729137:
        R.eax = (R.m.u32(((R.esp + 0x12b8) | 0) >>> 0)) | 0; // 729137: mov eax, dword ptr [esp + 0x12b8]
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 72913e: cmp eax, edi
        if (R.zf) { pc = 0x729177; continue; } // 729140: je 0x729177
        pc = 0x729142; continue;
      case 0x729142:
        R.push((R.eax >>> 0)); // 729142: push eax
        R.ecx = ((R.ebp >>> 0)) | 0; // 729143: mov ecx, ebp
        R.call(0x72aa80, { n: 1, thisEcx: true, calleeClean: true }); // 729145: call 0x72aa80
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 72914a: test eax, eax
        if (R.zf) { pc = 0x729177; continue; } // 72914c: je 0x729177
        pc = 0x72914e; continue;
      case 0x72914e:
        R.push(0x453c10); // 72914e: push 0x453c10
        R.push(0x2); // 729153: push 2
        R.edx = (((R.esp + 0x653) | 0)) | 0; // 729155: lea edx, [esp + 0x653]
        R.push(0x625); // 72915c: push 0x625
        R.push((R.edx >>> 0)); // 729161: push edx
        R.m.w32(((R.esp + 0x12c0) | 0) >>> 0, 0xffffffff); // 729162: mov dword ptr [esp + 0x12c0], 0xffffffff
        R.call(0x9462bb, { n: 4, thisEcx: false, calleeClean: true }); // 72916d: call 0x9462bb
        pc = 0x72931a; continue; // 729172: jmp 0x72931a
      case 0x729177:
        R.esi = (R.m.u32(((R.esp + 0x12bc) | 0) >>> 0)) | 0; // 729177: mov esi, dword ptr [esp + 0x12bc]
        R.m.w32(((R.ebp + 0x4) | 0) >>> 0, (R.esi >>> 0)); // 72917e: mov dword ptr [ebp + 4], esi
        R.eax = (((R.esi + R.esi * 2) | 0)) | 0; // 729181: lea eax, [esi + esi*2]
        R.eax = (R.shl((R.eax >>> 0), 0x2, 32)) | 0; // 729184: shl eax, 2
        R.push((R.eax >>> 0)); // 729187: push eax
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 729188: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 72918d: add esp, 4
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 729190: cmp eax, edi
        R.m.w32(((R.ebp) | 0) >>> 0, (R.eax >>> 0)); // 729192: mov dword ptr [ebp], eax
        if (!R.zf) { pc = 0x729201; continue; } // 729195: jne 0x729201
        pc = 0x729197; continue;
      case 0x729197:
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 729197: lea ecx, [esp + 0x14]
        R.edx = (((R.esp + 0x114) | 0)) | 0; // 72919b: lea edx, [esp + 0x114]
        R.push((R.ecx >>> 0)); // 7291a2: push ecx
        R.push((R.edx >>> 0)); // 7291a3: push edx
        R.push((R.edi >>> 0)); // 7291a4: push edi
        R.push((R.edi >>> 0)); // 7291a5: push edi
        R.push(0xa17ba0); // 7291a6: push 0xa17ba0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 7291ab: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7291b0: add esp, 0x14
        R.eax = (((R.esp + 0x14) | 0)) | 0; // 7291b3: lea eax, [esp + 0x14]
        R.ecx = (((R.esp + 0x114) | 0)) | 0; // 7291b7: lea ecx, [esp + 0x114]
        R.push(0x62); // 7291be: push 0x62
        R.push((R.eax >>> 0)); // 7291c0: push eax
        R.push((R.ecx >>> 0)); // 7291c1: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 7291c2: call 0x90d130
        R.push((R.eax >>> 0)); // 7291c7: push eax
        R.push(0x9870e8); // 7291c8: push 0x9870e8
        R.push(0xae24d0); // 7291cd: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 7291d2: call 0x944c9f
        R.push((R.edi >>> 0)); // 7291d7: push edi
        R.push(0xae24d0); // 7291d8: push 0xae24d0
        R.push(0x9870e0); // 7291dd: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 7291e2: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 7291e7: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.edi >>> 0)); // 7291ea: mov dword ptr [0xb67a34], edi
        R.call(0x5cc7d0, { n: 0, thisEcx: false, calleeClean: false }); // 7291f0: call 0x5cc7d0
        R.call(0x5a8f60, { n: 0, thisEcx: false, calleeClean: false }); // 7291f5: call 0x5a8f60
        R.push(0xffffffff); // 7291fa: push -1
        throw new Error('C++-undtagelse (0x945934)'); // 7291fc: call 0x945934
        pc = 0x729201; continue;
      case 0x729201:
        R.m.w32(((R.ebp + 0x1c) | 0) >>> 0, (R.esi >>> 0)); // 729201: mov dword ptr [ebp + 0x1c], esi
        R.ecx = (((R.ebp + 0x8) | 0)) | 0; // 729204: lea ecx, [ebp + 8]
        R.ebp = (0x4) | 0; // 729207: mov ebp, 4
        pc = 0x72920c; continue;
      case 0x72920c:
        R.eax = ((R.edi >>> 0)) | 0; // 72920c: mov eax, edi
        R.ecx = (R.add((R.ecx >>> 0), 0x4, 32)) | 0; // 72920e: add ecx, 4
        R.edx = R.eax < 0 ? -1 : 0; // 729211: cdq 
        R.edx = (R.logic((R.edx >>> 0) & 0x3, 32)) | 0; // 729212: and edx, 3
        R.edi = (R.add((R.edi >>> 0), (R.esi >>> 0), 32)) | 0; // 729215: add edi, esi
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 729217: add eax, edx
        R.eax = (R.sar((R.eax >>> 0), 0x2, 32)) | 0; // 729219: sar eax, 2
        R.m.w32(((R.ecx + -0x4) | 0) >>> 0, (R.eax >>> 0)); // 72921c: mov dword ptr [ecx - 4], eax
        R.ebp = (R.incdec((R.ebp >>> 0), -1, 32)) | 0; // 72921f: dec ebp
        if (!R.zf) { pc = 0x72920c; continue; } // 729220: jne 0x72920c
        pc = 0x729222; continue;
      case 0x729222:
        R.push(0x9a7f28); // 729222: push 0x9a7f28
        R.push(0xa17b88); // 729227: push 0xa17b88
        R.push(0x987da0); // 72922c: push 0x987da0
        R.call(0x90bde0, { n: 2, thisEcx: false, calleeClean: false }); // 729231: call 0x90bde0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 729236: add esp, 8
        R.push((R.eax >>> 0)); // 729239: push eax
        R.call(0x945b00, { n: 2, thisEcx: false, calleeClean: false }); // 72923a: call 0x945b00
        R.ebp = ((R.eax >>> 0)) | 0; // 72923f: mov ebp, eax
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 729241: xor ebx, ebx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 729243: add esp, 8
        R.sub((R.ebp >>> 0), (R.ebx >>> 0), 32); // 729246: cmp ebp, ebx
        if (!R.zf) { pc = 0x7292a8; continue; } // 729248: jne 0x7292a8
        pc = 0x72924a; continue;
      case 0x72924a:
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 72924a: lea edx, [esp + 0x14]
        R.eax = (((R.esp + 0x114) | 0)) | 0; // 72924e: lea eax, [esp + 0x114]
        R.push((R.edx >>> 0)); // 729255: push edx
        R.push((R.eax >>> 0)); // 729256: push eax
        R.push((R.ebx >>> 0)); // 729257: push ebx
        R.push((R.ebx >>> 0)); // 729258: push ebx
        R.push(0xa17ba0); // 729259: push 0xa17ba0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 72925e: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 729263: add esp, 0x14
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 729266: lea ecx, [esp + 0x14]
        R.edx = (((R.esp + 0x114) | 0)) | 0; // 72926a: lea edx, [esp + 0x114]
        R.push(0x71); // 729271: push 0x71
        R.push((R.ecx >>> 0)); // 729273: push ecx
        R.push((R.edx >>> 0)); // 729274: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 729275: call 0x90d130
        R.push((R.eax >>> 0)); // 72927a: push eax
        R.push(0x9870e8); // 72927b: push 0x9870e8
        R.push(0xae24d0); // 729280: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 729285: call 0x944c9f
        R.push((R.ebx >>> 0)); // 72928a: push ebx
        R.push(0xae24d0); // 72928b: push 0xae24d0
        R.push(0x9870e0); // 729290: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 729295: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 72929a: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 72929d: mov dword ptr [0xb67a34], ebx
        pc = 0x72939c; continue; // 7292a3: jmp 0x72939c
      case 0x7292a8:
        R.ecx = (0x35e) | 0; // 7292a8: mov ecx, 0x35e
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 7292ad: xor eax, eax
        R.edi = (((R.esp + 0x52c) | 0)) | 0; // 7292af: lea edi, [esp + 0x52c]
        R.str('rep stosd'); // 7292b6: rep stosd dword ptr es:[edi], eax
        R.str('stosw'); // 7292b8: stosw word ptr es:[edi], ax
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 7292ba: xor edi, edi
        R.sub((R.esi >>> 0), (R.ebx >>> 0), 32); // 7292bc: cmp esi, ebx
        if (R.cLE) { pc = 0x7292e2; continue; } // 7292be: jle 0x7292e2
        pc = 0x7292c0; continue;
      case 0x7292c0:
        R.push((R.ebp >>> 0)); // 7292c0: push ebp
        R.push(0x1); // 7292c1: push 1
        R.ecx = (((R.esp + 0x534) | 0)) | 0; // 7292c3: lea ecx, [esp + 0x534]
        R.push(0xd7a); // 7292ca: push 0xd7a
        R.push((R.ecx >>> 0)); // 7292cf: push ecx
        R.call(0x945ce6, { n: 4, thisEcx: true, calleeClean: false }); // 7292d0: call 0x945ce6
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 7292d5: add esp, 0x10
        R.sub((R.eax >>> 0), 0x1, 32); // 7292d8: cmp eax, 1
        if (!R.zf) { pc = 0x729337; continue; } // 7292db: jne 0x729337
        pc = 0x7292dd; continue;
      case 0x7292dd:
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 7292dd: inc edi
        R.sub((R.edi >>> 0), (R.esi >>> 0), 32); // 7292de: cmp edi, esi
        if (R.cL) { pc = 0x7292c0; continue; } // 7292e0: jl 0x7292c0
        pc = 0x7292e2; continue;
      case 0x7292e2:
        R.push((R.ebp >>> 0)); // 7292e2: push ebp
        R.call(0x945a09, { n: 1, thisEcx: false, calleeClean: false }); // 7292e3: call 0x945a09
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 7292e8: mov ecx, dword ptr [esp + 0x14]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7292ec: add esp, 4
        R.edx = (((R.esp + 0x64b) | 0)) | 0; // 7292ef: lea edx, [esp + 0x64b]
        R.m.w32(((R.esp + 0x12b0) | 0) >>> 0, 0xffffffff); // 7292f6: mov dword ptr [esp + 0x12b0], 0xffffffff
        R.push(0x453c10); // 729301: push 0x453c10
        R.push(0x2); // 729306: push 2
        R.push(0x625); // 729308: push 0x625
        R.m.w32(((R.ecx + 0x18) | 0) >>> 0, (R.ebx >>> 0)); // 72930d: mov dword ptr [ecx + 0x18], ebx
        R.push((R.edx >>> 0)); // 729310: push edx
        pc = 0x729311; continue;
      case 0x729311:
        R.call(0x9462bb, { n: 4, thisEcx: false, calleeClean: true }); // 729311: call 0x9462bb
        R.ebp = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 729316: mov ebp, dword ptr [esp + 0x10]
        pc = 0x72931a; continue;
      case 0x72931a:
        R.ecx = (R.m.u32(((R.esp + 0x12a8) | 0) >>> 0)) | 0; // 72931a: mov ecx, dword ptr [esp + 0x12a8]
        R.edi = (R.pop()) | 0; // 729321: pop edi
        R.eax = ((R.ebp >>> 0)) | 0; // 729322: mov eax, ebp
        R.esi = (R.pop()) | 0; // 729324: pop esi
        R.ebp = (R.pop()) | 0; // 729325: pop ebp
        R.ebx = (R.pop()) | 0; // 729326: pop ebx
        /* fs */ // 729327: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x12a4, 32)) | 0; // 72932e: add esp, 0x12a4
        return R.ret(2); // 729334: ret 8
      case 0x729337:
        R.edx = (((R.esp + 0x214) | 0)) | 0; // 729337: lea edx, [esp + 0x214]
        R.eax = (((R.esp + 0x314) | 0)) | 0; // 72933e: lea eax, [esp + 0x314]
        R.push((R.edx >>> 0)); // 729345: push edx
        R.push((R.eax >>> 0)); // 729346: push eax
        R.push((R.ebx >>> 0)); // 729347: push ebx
        R.push((R.ebx >>> 0)); // 729348: push ebx
        R.push(0xa17ba0); // 729349: push 0xa17ba0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 72934e: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 729353: add esp, 0x14
        R.ecx = (((R.esp + 0x214) | 0)) | 0; // 729356: lea ecx, [esp + 0x214]
        R.edx = (((R.esp + 0x314) | 0)) | 0; // 72935d: lea edx, [esp + 0x314]
        R.push(0x7e); // 729364: push 0x7e
        R.push((R.ecx >>> 0)); // 729366: push ecx
        R.push((R.edx >>> 0)); // 729367: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 729368: call 0x90d130
        R.push((R.eax >>> 0)); // 72936d: push eax
        R.push(0x9870e8); // 72936e: push 0x9870e8
        R.push(0xae24d0); // 729373: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 729378: call 0x944c9f
        R.push((R.ebx >>> 0)); // 72937d: push ebx
        R.push(0xae24d0); // 72937e: push 0xae24d0
        R.push(0x9870e0); // 729383: push 0x9870e0
        R.call(0x5e8290, { n: 0, thisEcx: false, calleeClean: false }); // 729388: call 0x5e8290
        R.push((R.ebp >>> 0)); // 72938d: push ebp
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 72938e: mov dword ptr [0xb67a34], ebx
        R.call(0x945a09, { n: 10, thisEcx: false, calleeClean: false }); // 729394: call 0x945a09
        R.esp = (R.add((R.esp >>> 0), 0x28, 32)) | 0; // 729399: add esp, 0x28
        pc = 0x72939c; continue;
      case 0x72939c:
        R.push(0x453c10); // 72939c: push 0x453c10
        R.push(0x2); // 7293a1: push 2
        R.eax = (((R.esp + 0x653) | 0)) | 0; // 7293a3: lea eax, [esp + 0x653]
        R.push(0x625); // 7293aa: push 0x625
        R.m.w32(((R.esp + 0x12bc) | 0) >>> 0, 0xffffffff); // 7293af: mov dword ptr [esp + 0x12bc], 0xffffffff
        R.push((R.eax >>> 0)); // 7293ba: push eax
        pc = 0x729311; continue; // 7293bb: jmp 0x729311
      default: throw new Error(`f_729000: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
