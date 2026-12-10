// 0x859850 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4cf5a0=1tc, 53d740=2, 53d980=3, 68d1b0=0t, 8e8800=4tc, 8e8e50=2tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_859850(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x859850;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x859850:
        R.esp = (R.sub((R.esp >>> 0), 0x10, 32)) | 0; // 859850: sub esp, 0x10
        R.push((R.ebx >>> 0)); // 859853: push ebx
        R.push((R.ebp >>> 0)); // 859854: push ebp
        R.push((R.esi >>> 0)); // 859855: push esi
        R.push((R.edi >>> 0)); // 859856: push edi
        R.edi = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 859857: mov edi, dword ptr [esp + 0x24]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 85985b: mov dword ptr [esp + 0x10], ecx
        R.eax = (R.m.u32(((R.edi + 0xc) | 0) >>> 0)) | 0; // 85985f: mov eax, dword ptr [edi + 0xc]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 859862: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 859865: lea eax, [eax + ecx*2]
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 859868: mov ecx, dword ptr [0xae1050]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 85986e: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 859871: mov eax, dword ptr [0xae23bc]
        R.ebx = (((R.eax + R.edx * 2) | 0)) | 0; // 859876: lea ebx, [eax + edx*2]
        R.push((R.ebx >>> 0)); // 859879: push ebx
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 85987a: call 0x4cf5a0
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 85987f: mov ecx, dword ptr [0xae23b4]
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 859885: mov dword ptr [0xae1080], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 85988a: test eax, eax
        if (R.zf) { pc = 0x8598a4; continue; } // 85988c: je 0x8598a4
        pc = 0x85988e; continue;
      case 0x85988e:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 85988e: mov eax, dword ptr [eax + 4]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 859891: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 859894: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 859897: add edx, eax
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 859899: add eax, ecx
        R.edx = (((R.eax + R.edx * 4) | 0)) | 0; // 85989b: lea edx, [eax + edx*4]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edx >>> 0)); // 85989e: mov dword ptr [esp + 0x18], edx
        pc = 0x8598ac; continue; // 8598a2: jmp 0x8598ac
      case 0x8598a4:
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, 0x0); // 8598a4: mov dword ptr [esp + 0x18], 0
        pc = 0x8598ac; continue;
      case 0x8598ac:
        R.eax = (R.m.u32(((R.edi + 0x8) | 0) >>> 0)) | 0; // 8598ac: mov eax, dword ptr [edi + 8]
        R.ebp = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 8598af: mov ebp, dword ptr [esp + 0x28]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8598b3: add ecx, eax
        R.m.w8(((R.esp + 0x24) | 0) >>> 0, 0x0); // 8598b5: mov byte ptr [esp + 0x24], 0
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 8598ba: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 8598bd: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8598c0: add edx, eax
        R.eax = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 8598c2: mov eax, dword ptr [edi + 4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8598c5: test eax, eax
        R.esi = (((R.ecx + R.edx * 4) | 0)) | 0; // 8598c7: lea esi, [ecx + edx*4]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.esi >>> 0)); // 8598ca: mov dword ptr [esp + 0x14], esi
        if (R.zf) { pc = 0x859943; continue; } // 8598ce: je 0x859943
        pc = 0x8598d0; continue;
      case 0x8598d0:
        R.ecx = (R.m.u32(((R.eax + 0x2) | 0) >>> 0)) | 0; // 8598d0: mov ecx, dword ptr [eax + 2]
        R.m.w32(((R.eax + 0xa) | 0) >>> 0, (R.ecx >>> 0)); // 8598d3: mov dword ptr [eax + 0xa], ecx
        R.ecx = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 8598d6: mov ecx, dword ptr [edi + 4]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 8598d9: call 0x68d1b0
        R.esi = ((R.eax >>> 0)) | 0; // 8598de: mov esi, eax
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 8598e0: test esi, esi
        if (R.zf) { pc = 0x85993f; continue; } // 8598e2: je 0x85993f
        pc = 0x8598e4; continue;
      case 0x8598e4:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8598e4: mov eax, dword ptr [esi]
        R.edx = (R.m.u32(((R.ebp + 0x53) | 0) >>> 0)) | 0; // 8598e6: mov edx, dword ptr [ebp + 0x53]
        R.push(0x1); // 8598e9: push 1
        R.push((R.edx >>> 0)); // 8598eb: push edx
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 8598ec: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 8598ef: lea eax, [eax + ecx*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8598f2: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8598f5: mov eax, dword ptr [0xae23bc]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 8598fa: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 8598fd: push ecx
        R.call(0x53d980, { n: 3, thisEcx: false, calleeClean: false }); // 8598fe: call 0x53d980
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 859903: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 859906: test eax, eax
        if (R.zf) { pc = 0x859931; continue; } // 859908: je 0x859931
        pc = 0x85990a; continue;
      case 0x85990a:
        R.esi = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 85990a: mov esi, dword ptr [esi]
        R.ecx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 85990c: mov ecx, dword ptr [0xae23bc]
        R.push(0x0); // 859912: push 0
        R.edx = (((R.esi + R.esi * 4) | 0)) | 0; // 859914: lea edx, [esi + esi*4]
        R.eax = (((R.esi + R.edx * 2) | 0)) | 0; // 859917: lea eax, [esi + edx*2]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 85991a: lea eax, [eax + eax*4]
        R.edx = (((R.ecx + R.eax * 2) | 0)) | 0; // 85991d: lea edx, [ecx + eax*2]
        R.push((R.edx >>> 0)); // 859920: push edx
        R.call(0x53d740, { n: 2, thisEcx: false, calleeClean: false }); // 859921: call 0x53d740
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 859926: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 859929: test eax, eax
        if (!R.zf) { pc = 0x859931; continue; } // 85992b: jne 0x859931
        pc = 0x85992d; continue;
      case 0x85992d:
        R.m.w8(((R.esp + 0x24) | 0) >>> 0, R.incdec(R.m.u8(((R.esp + 0x24) | 0) >>> 0), 1, 8)); // 85992d: inc byte ptr [esp + 0x24]
        pc = 0x859931; continue;
      case 0x859931:
        R.ecx = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 859931: mov ecx, dword ptr [edi + 4]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 859934: call 0x68d1b0
        R.esi = ((R.eax >>> 0)) | 0; // 859939: mov esi, eax
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 85993b: test esi, esi
        if (!R.zf) { pc = 0x8598e4; continue; } // 85993d: jne 0x8598e4
        pc = 0x85993f; continue;
      case 0x85993f:
        R.esi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 85993f: mov esi, dword ptr [esp + 0x14]
        pc = 0x859943; continue;
      case 0x859943:
        R.sub((R.ebp >>> 0), (R.esi >>> 0), 32); // 859943: cmp ebp, esi
        if (!R.zf) { pc = 0x8599cf; continue; } // 859945: jne 0x8599cf
        pc = 0x85994b; continue;
      case 0x85994b:
        R.esi = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 85994b: mov esi, dword ptr [esp + 0x2c]
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 85994f: mov ecx, dword ptr [esp + 0x10]
        R.eax = (((R.esp + 0x1c) | 0)) | 0; // 859953: lea eax, [esp + 0x1c]
        R.push((R.eax >>> 0)); // 859957: push eax
        R.push((R.esi >>> 0)); // 859958: push esi
        R.call(0x8e8e50, { n: 2, thisEcx: true, calleeClean: true }); // 859959: call 0x8e8e50
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 85995e: test eax, eax
        if (R.zf) { pc = 0x859a67; continue; } // 859960: je 0x859a67
        pc = 0x859966; continue;
      case 0x859966:
        R.ecx = (R.m.u32(((R.ebp + 0x53) | 0) >>> 0)) | 0; // 859966: mov ecx, dword ptr [ebp + 0x53]
        R.push(0x1); // 859969: push 1
        R.push((R.ecx >>> 0)); // 85996b: push ecx
        R.push((R.ebx >>> 0)); // 85996c: push ebx
        R.call(0x53d980, { n: 3, thisEcx: false, calleeClean: false }); // 85996d: call 0x53d980
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 859972: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 859975: test eax, eax
        if (R.zf) { pc = 0x8599c4; continue; } // 859977: je 0x8599c4
        pc = 0x859979; continue;
      case 0x859979:
        R.push(0x0); // 859979: push 0
        R.push((R.ebx >>> 0)); // 85997b: push ebx
        R.call(0x53d740, { n: 2, thisEcx: false, calleeClean: false }); // 85997c: call 0x53d740
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 859981: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 859984: test eax, eax
        if (!R.zf) { pc = 0x8599c4; continue; } // 859986: jne 0x8599c4
        pc = 0x859988; continue;
      case 0x859988:
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 859988: mov edx, dword ptr [esp + 0x14]
        R.eax = (R.m.u32(((R.edx + 0x57) | 0) >>> 0)) | 0; // 85998c: mov eax, dword ptr [edx + 0x57]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 85998f: test eax, eax
        if (R.zf) { pc = 0x8599c4; continue; } // 859991: je 0x8599c4
        pc = 0x859993; continue;
      case 0x859993:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 859993: mov eax, dword ptr [eax]
        R.ecx = (R.m.u32(((0x9cf624) | 0) >>> 0)) | 0; // 859995: mov ecx, dword ptr [0x9cf624]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 85999b: cmp eax, ecx
        if (R.zf) { pc = 0x8599c4; continue; } // 85999d: je 0x8599c4
        pc = 0x85999f; continue;
      case 0x85999f:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf628) | 0) >>> 0), 32); // 85999f: cmp eax, dword ptr [0x9cf628]
        if (R.zf) { pc = 0x8599c4; continue; } // 8599a5: je 0x8599c4
        pc = 0x8599a7; continue;
      case 0x8599a7:
        R.eax = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 8599a7: mov eax, dword ptr [esp + 0x30]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8599ab: test eax, eax
        if (R.zf) { pc = 0x859a74; continue; } // 8599ad: je 0x859a74
        pc = 0x8599b3; continue;
      case 0x8599b3:
        R.edi = (R.pop()) | 0; // 8599b3: pop edi
        R.esi = (R.pop()) | 0; // 8599b4: pop esi
        R.m.w16(((R.eax) | 0) >>> 0, 0x15); // 8599b5: mov word ptr [eax], 0x15
        R.ebp = (R.pop()) | 0; // 8599ba: pop ebp
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8599bb: xor eax, eax
        R.ebx = (R.pop()) | 0; // 8599bd: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 8599be: add esp, 0x10
        return R.ret(4); // 8599c1: ret 0x10
      case 0x8599c4:
        R.eax = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 8599c4: mov eax, dword ptr [esp + 0x30]
        R.push((R.eax >>> 0)); // 8599c8: push eax
        R.push((R.esi >>> 0)); // 8599c9: push esi
        pc = 0x859a8a; continue; // 8599ca: jmp 0x859a8a
      case 0x8599cf:
        R.eax = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 8599cf: mov eax, dword ptr [edi + 4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8599d2: test eax, eax
        if (R.zf) { pc = 0x859a80; continue; } // 8599d4: je 0x859a80
        pc = 0x8599da; continue;
      case 0x8599da:
        R.edx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 8599da: mov edx, dword ptr [esp + 0x2c]
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 8599de: lea ecx, [esp + 0x1c]
        R.push((R.ecx >>> 0)); // 8599e2: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 8599e3: mov ecx, dword ptr [esp + 0x14]
        R.push((R.edx >>> 0)); // 8599e7: push edx
        R.call(0x8e8e50, { n: 2, thisEcx: true, calleeClean: true }); // 8599e8: call 0x8e8e50
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8599ed: test eax, eax
        if (R.zf) { pc = 0x859a67; continue; } // 8599ef: je 0x859a67
        pc = 0x8599f1; continue;
      case 0x8599f1:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 8599f1: mov eax, dword ptr [esp + 0x18]
        R.push(0x1); // 8599f5: push 1
        R.ecx = (R.m.u32(((R.eax + 0x53) | 0) >>> 0)) | 0; // 8599f7: mov ecx, dword ptr [eax + 0x53]
        R.push((R.ecx >>> 0)); // 8599fa: push ecx
        R.push((R.ebx >>> 0)); // 8599fb: push ebx
        R.call(0x53d980, { n: 3, thisEcx: false, calleeClean: false }); // 8599fc: call 0x53d980
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 859a01: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 859a04: test eax, eax
        if (R.zf) { pc = 0x859a1f; continue; } // 859a06: je 0x859a1f
        pc = 0x859a08; continue;
      case 0x859a08:
        R.push(0x0); // 859a08: push 0
        R.push((R.ebx >>> 0)); // 859a0a: push ebx
        R.call(0x53d740, { n: 2, thisEcx: false, calleeClean: false }); // 859a0b: call 0x53d740
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 859a10: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 859a13: test eax, eax
        if (!R.zf) { pc = 0x859a1f; continue; } // 859a15: jne 0x859a1f
        pc = 0x859a17; continue;
      case 0x859a17:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x24) | 0) >>> 0)) & 0xff) << 0)) | 0; // 859a17: mov al, byte ptr [esp + 0x24]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), -1, 8)) & 0xff) << 0)) | 0; // 859a1b: dec al
        pc = 0x859a23; continue; // 859a1d: jmp 0x859a23
      case 0x859a1f:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x24) | 0) >>> 0)) & 0xff) << 0)) | 0; // 859a1f: mov al, byte ptr [esp + 0x24]
        pc = 0x859a23; continue;
      case 0x859a23:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 859a23: test al, al
        if (R.cLE) { pc = 0x859a5b; continue; } // 859a25: jle 0x859a5b
        pc = 0x859a27; continue;
      case 0x859a27:
        R.eax = (R.m.u32(((R.esi + 0x57) | 0) >>> 0)) | 0; // 859a27: mov eax, dword ptr [esi + 0x57]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 859a2a: test eax, eax
        if (R.zf) { pc = 0x859a5b; continue; } // 859a2c: je 0x859a5b
        pc = 0x859a2e; continue;
      case 0x859a2e:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 859a2e: mov eax, dword ptr [eax]
        R.ecx = (R.m.u32(((0x9cf624) | 0) >>> 0)) | 0; // 859a30: mov ecx, dword ptr [0x9cf624]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 859a36: cmp eax, ecx
        if (R.zf) { pc = 0x859a5b; continue; } // 859a38: je 0x859a5b
        pc = 0x859a3a; continue;
      case 0x859a3a:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf628) | 0) >>> 0), 32); // 859a3a: cmp eax, dword ptr [0x9cf628]
        if (R.zf) { pc = 0x859a5b; continue; } // 859a40: je 0x859a5b
        pc = 0x859a42; continue;
      case 0x859a42:
        R.eax = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 859a42: mov eax, dword ptr [esp + 0x30]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 859a46: test eax, eax
        if (R.zf) { pc = 0x859a4f; continue; } // 859a48: je 0x859a4f
        pc = 0x859a4a; continue;
      case 0x859a4a:
        R.m.w16(((R.eax) | 0) >>> 0, 0x15); // 859a4a: mov word ptr [eax], 0x15
        pc = 0x859a4f; continue;
      case 0x859a4f:
        R.edi = (R.pop()) | 0; // 859a4f: pop edi
        R.esi = (R.pop()) | 0; // 859a50: pop esi
        R.ebp = (R.pop()) | 0; // 859a51: pop ebp
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 859a52: xor eax, eax
        R.ebx = (R.pop()) | 0; // 859a54: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 859a55: add esp, 0x10
        return R.ret(4); // 859a58: ret 0x10
      case 0x859a5b:
        R.edx = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 859a5b: mov edx, dword ptr [esp + 0x30]
        R.eax = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 859a5f: mov eax, dword ptr [esp + 0x2c]
        R.push((R.edx >>> 0)); // 859a63: push edx
        R.push((R.eax >>> 0)); // 859a64: push eax
        pc = 0x859a8a; continue; // 859a65: jmp 0x859a8a
      case 0x859a67:
        R.eax = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 859a67: mov eax, dword ptr [esp + 0x30]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 859a6b: test eax, eax
        if (R.zf) { pc = 0x859a74; continue; } // 859a6d: je 0x859a74
        pc = 0x859a6f; continue;
      case 0x859a6f:
        R.m.w16(((R.eax) | 0) >>> 0, 0x9); // 859a6f: mov word ptr [eax], 9
        pc = 0x859a74; continue;
      case 0x859a74:
        R.edi = (R.pop()) | 0; // 859a74: pop edi
        R.esi = (R.pop()) | 0; // 859a75: pop esi
        R.ebp = (R.pop()) | 0; // 859a76: pop ebp
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 859a77: xor eax, eax
        R.ebx = (R.pop()) | 0; // 859a79: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 859a7a: add esp, 0x10
        return R.ret(4); // 859a7d: ret 0x10
      case 0x859a80:
        R.ecx = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 859a80: mov ecx, dword ptr [esp + 0x30]
        R.edx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 859a84: mov edx, dword ptr [esp + 0x2c]
        R.push((R.ecx >>> 0)); // 859a88: push ecx
        R.push((R.edx >>> 0)); // 859a89: push edx
        pc = 0x859a8a; continue;
      case 0x859a8a:
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 859a8a: mov ecx, dword ptr [esp + 0x18]
        R.push((R.ebp >>> 0)); // 859a8e: push ebp
        R.push((R.edi >>> 0)); // 859a8f: push edi
        R.call(0x8e8800, { n: 4, thisEcx: true, calleeClean: true }); // 859a90: call 0x8e8800
        R.edi = (R.pop()) | 0; // 859a95: pop edi
        R.esi = (R.pop()) | 0; // 859a96: pop esi
        R.ebp = (R.pop()) | 0; // 859a97: pop ebp
        R.ebx = (R.pop()) | 0; // 859a98: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 859a99: add esp, 0x10
        return R.ret(4); // 859a9c: ret 0x10
      default: throw new Error(`f_859850: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
