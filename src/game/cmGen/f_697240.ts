// 0x697240 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4cf5f0=2tc, 4d0c60=5c, 53c590=3, 600a50=5, 6a0990=3c
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_697240(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x697240;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x697240:
        R.push((R.ebx >>> 0)); // 697240: push ebx
        R.push((R.ebp >>> 0)); // 697241: push ebp
        R.push((R.esi >>> 0)); // 697242: push esi
        R.esi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 697243: mov esi, dword ptr [esp + 0x14]
        R.push((R.edi >>> 0)); // 697247: push edi
        R.edi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 697248: mov edi, dword ptr [esp + 0x14]
        R.ebx = ((R.ecx >>> 0)) | 0; // 69724c: mov ebx, ecx
        R.push((R.esi >>> 0)); // 69724e: push esi
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 69724f: mov ecx, dword ptr [0xae1050]
        R.push((R.edi >>> 0)); // 697255: push edi
        R.call(0x4cf5f0, { n: 2, thisEcx: true, calleeClean: true }); // 697256: call 0x4cf5f0
        R.ebp = ((R.eax >>> 0)) | 0; // 69725b: mov ebp, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 69725d: mov al, byte ptr [ebp + 0x35]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0x3f, 8)) & 0xff) << 0)) | 0; // 697260: and al, 0x3f
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 697262: cmp al, 1
        if (R.zf) { pc = 0x69741a; continue; } // 697264: je 0x69741a
        pc = 0x69726a; continue;
      case 0x69726a:
        R.sub(((R.eax >>> 0) & 0xff), 0x5, 8); // 69726a: cmp al, 5
        if (R.zf) { pc = 0x69741a; continue; } // 69726c: je 0x69741a
        pc = 0x697272; continue;
      case 0x697272:
        R.eax = (((R.m.u16(((R.esi + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 697272: movsx eax, word ptr [esi + 0x80]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 697279: mov dword ptr [esp + 0x18], eax
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 69727d: fild dword ptr [esp + 0x18]
        R.st[0] = R.st[0] * 0.2; // 697281: fmul qword ptr [0x968918]
        R.fpush(R.st[0]); // 697287: fld st(0)
        R.st[0] = R.st[0] * R.st[1]; // 697289: fmul st(1)
        R.ftol(); // 69728b: call 0x945640
        R.push(0x0); // 697290: push 0
        R.push(0x0); // 697292: push 0
        R.push(0x1); // 697294: push 1
        R.push(0x0); // 697296: push 0
        R.push((R.esi >>> 0)); // 697298: push esi
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.eax >>> 0)); // 697299: mov dword ptr [esp + 0x2c], eax
        R.fpop(); // 69729d: fstp st(0)
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 69729f: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 6972a4: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6972a7: test eax, eax
        if (R.zf) { pc = 0x6972af; continue; } // 6972a9: je 0x6972af
        pc = 0x6972ab; continue;
      case 0x6972ab:
        R.push(0x1); // 6972ab: push 1
        pc = 0x6972b1; continue; // 6972ad: jmp 0x6972b1
      case 0x6972af:
        R.push(0x0); // 6972af: push 0
        pc = 0x6972b1; continue;
      case 0x6972b1:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 6972b1: mov ecx, dword ptr [0xae1050]
        R.push(0xffffffff); // 6972b7: push -1
        R.push(0x1); // 6972b9: push 1
        R.push((R.esi >>> 0)); // 6972bb: push esi
        R.push((R.edi >>> 0)); // 6972bc: push edi
        R.call(0x4d0c60, { n: 5, thisEcx: false, calleeClean: true }); // 6972bd: call 0x4d0c60
        R.sub((R.eax >>> 0), 0x2625a0, 32); // 6972c2: cmp eax, 0x2625a0
        if (!R.cL) { pc = 0x6972fc; continue; } // 6972c7: jge 0x6972fc
        pc = 0x6972c9; continue;
      case 0x6972c9:
        R.ecx = (R.m.u32(((R.esi + 0xbf) | 0) >>> 0)) | 0; // 6972c9: mov ecx, dword ptr [esi + 0xbf]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6972cf: test ecx, ecx
        if (R.zf) { pc = 0x6972fc; continue; } // 6972d1: je 0x6972fc
        pc = 0x6972d3; continue;
      case 0x6972d3:
        R.edx = (R.m.u32(((R.ecx + 0x69) | 0) >>> 0)) | 0; // 6972d3: mov edx, dword ptr [ecx + 0x69]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 6972d6: test edx, edx
        if (R.zf) { pc = 0x6972fc; continue; } // 6972d8: je 0x6972fc
        pc = 0x6972da; continue;
      case 0x6972da:
        R.ecx = (R.m.u32(((R.ecx + 0x65) | 0) >>> 0)) | 0; // 6972da: mov ecx, dword ptr [ecx + 0x65]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6972dd: test ecx, ecx
        if (R.zf) { pc = 0x6972fc; continue; } // 6972df: je 0x6972fc
        pc = 0x6972e1; continue;
      case 0x6972e1:
        R.sub(R.m.u32(((R.ecx + 0x28) | 0) >>> 0), (R.edi >>> 0), 32); // 6972e1: cmp dword ptr [ecx + 0x28], edi
        if (R.zf) { pc = 0x69741a; continue; } // 6972e4: je 0x69741a
        pc = 0x6972ea; continue;
      case 0x6972ea:
        R.sub(R.m.u32(((R.ecx + 0x2c) | 0) >>> 0), (R.edi >>> 0), 32); // 6972ea: cmp dword ptr [ecx + 0x2c], edi
        if (R.zf) { pc = 0x69741a; continue; } // 6972ed: je 0x69741a
        pc = 0x6972f3; continue;
      case 0x6972f3:
        R.sub(R.m.u32(((R.ecx + 0x30) | 0) >>> 0), (R.edi >>> 0), 32); // 6972f3: cmp dword ptr [ecx + 0x30], edi
        if (R.zf) { pc = 0x69741a; continue; } // 6972f6: je 0x69741a
        pc = 0x6972fc; continue;
      case 0x6972fc:
        R.sub((R.eax >>> 0), R.m.u32(((R.esp + 0x18) | 0) >>> 0), 32); // 6972fc: cmp eax, dword ptr [esp + 0x18]
        if (R.cLE) { pc = 0x697366; continue; } // 697300: jle 0x697366
        pc = 0x697302; continue;
      case 0x697302:
        R.push(0x0); // 697302: push 0
        R.push(0x0); // 697304: push 0
        R.push((R.esi >>> 0)); // 697306: push esi
        R.call(0x53c590, { n: 3, thisEcx: false, calleeClean: false }); // 697307: call 0x53c590
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 69730c: add esp, 0xc
        R.sub(((R.eax >>> 0) & 0xff), 0xf, 8); // 69730f: cmp al, 0xf
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x3d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 697311: mov al, byte ptr [ebp + 0x3d]
        if (!R.cL) { pc = 0x69734b; continue; } // 697314: jge 0x69734b
        pc = 0x697316; continue;
      case 0x697316:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 697316: test al, al
        if (R.cLE) { pc = 0x697334; continue; } // 697318: jle 0x697334
        pc = 0x69731a; continue;
      case 0x69731a:
        R.push(0x800); // 69731a: push 0x800
        pc = 0x69731f; continue;
      case 0x69731f:
        R.push((R.esi >>> 0)); // 69731f: push esi
        R.push((R.edi >>> 0)); // 697320: push edi
        R.ecx = ((R.ebx >>> 0)) | 0; // 697321: mov ecx, ebx
        R.call(0x6a0990, { n: 3, thisEcx: false, calleeClean: true }); // 697323: call 0x6a0990
        R.edi = (R.pop()) | 0; // 697328: pop edi
        R.esi = (R.pop()) | 0; // 697329: pop esi
        R.ebp = (R.pop()) | 0; // 69732a: pop ebp
        R.eax = (0x800) | 0; // 69732b: mov eax, 0x800
        R.ebx = (R.pop()) | 0; // 697330: pop ebx
        return R.ret(2); // 697331: ret 8
      case 0x697334:
        R.push(0x32); // 697334: push 0x32
        R.push((R.esi >>> 0)); // 697336: push esi
        R.push((R.edi >>> 0)); // 697337: push edi
        R.ecx = ((R.ebx >>> 0)) | 0; // 697338: mov ecx, ebx
        R.call(0x6a0990, { n: 3, thisEcx: false, calleeClean: true }); // 69733a: call 0x6a0990
        R.edi = (R.pop()) | 0; // 69733f: pop edi
        R.esi = (R.pop()) | 0; // 697340: pop esi
        R.ebp = (R.pop()) | 0; // 697341: pop ebp
        R.eax = (0x400) | 0; // 697342: mov eax, 0x400
        R.ebx = (R.pop()) | 0; // 697347: pop ebx
        return R.ret(2); // 697348: ret 8
      case 0x69734b:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 69734b: test al, al
        if (!R.cLE) { pc = 0x69731a; continue; } // 69734d: jg 0x69731a
        pc = 0x69734f; continue;
      case 0x69734f:
        R.push(0x1); // 69734f: push 1
        R.push((R.esi >>> 0)); // 697351: push esi
        R.push((R.edi >>> 0)); // 697352: push edi
        R.ecx = ((R.ebx >>> 0)) | 0; // 697353: mov ecx, ebx
        R.call(0x6a0990, { n: 3, thisEcx: false, calleeClean: true }); // 697355: call 0x6a0990
        R.edi = (R.pop()) | 0; // 69735a: pop edi
        R.esi = (R.pop()) | 0; // 69735b: pop esi
        R.ebp = (R.pop()) | 0; // 69735c: pop ebp
        R.eax = (0x1) | 0; // 69735d: mov eax, 1
        R.ebx = (R.pop()) | 0; // 697362: pop ebx
        return R.ret(2); // 697363: ret 8
      case 0x697366:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x3d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 697366: mov al, byte ptr [ebp + 0x3d]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 697369: test al, al
        if (R.cLE) { pc = 0x697382; continue; } // 69736b: jle 0x697382
        pc = 0x69736d; continue;
      case 0x69736d:
        R.push(0x0); // 69736d: push 0
        R.push(0x0); // 69736f: push 0
        R.push((R.esi >>> 0)); // 697371: push esi
        R.call(0x53c590, { n: 3, thisEcx: false, calleeClean: false }); // 697372: call 0x53c590
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 697377: add esp, 0xc
        R.sub(((R.eax >>> 0) & 0xff), 0xf, 8); // 69737a: cmp al, 0xf
        if (!R.cL) { pc = 0x69734f; continue; } // 69737c: jge 0x69734f
        pc = 0x69737e; continue;
      case 0x69737e:
        R.push(0x32); // 69737e: push 0x32
        pc = 0x69731f; continue; // 697380: jmp 0x69731f
      case 0x697382:
        R.eax = (R.m.u32(((R.edi + 0x61) | 0) >>> 0)) | 0; // 697382: mov eax, dword ptr [edi + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 697385: test eax, eax
        if (R.zf) { pc = 0x6973f2; continue; } // 697387: je 0x6973f2
        pc = 0x697389; continue;
      case 0x697389:
        R.ecx = (((R.m.u16(((R.eax + 0x9) | 0) >>> 0)) << 16 >> 16)) | 0; // 697389: movsx ecx, word ptr [eax + 9]
        R.edx = (((R.m.u16(((R.esi + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 69738d: movsx edx, word ptr [esi + 0x80]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ecx >>> 0)); // 697394: mov dword ptr [esp + 0x18], ecx
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 697398: fild dword ptr [esp + 0x18]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edx >>> 0)); // 69739c: mov dword ptr [esp + 0x18], edx
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 6973a0: fild dword ptr [esp + 0x18]
        R.st[0] = R.st[0] * 0.8; // 6973a4: fmul qword ptr [0x9689b0]
        R.fcom(R.st[0], R.st[1]); R.fpop(); R.fpop(); // 6973aa: fcompp 
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6973ac: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 6973ae: test ah, 1
        if (R.zf) { pc = 0x6973f2; continue; } // 6973b1: je 0x6973f2
        pc = 0x6973b3; continue;
      case 0x6973b3:
        R.push(0x0); // 6973b3: push 0
        R.push(0x0); // 6973b5: push 0
        R.push((R.esi >>> 0)); // 6973b7: push esi
        R.call(0x53c590, { n: 3, thisEcx: false, calleeClean: false }); // 6973b8: call 0x53c590
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 6973bd: add esp, 0xc
        R.sub(((R.eax >>> 0) & 0xff), 0xf, 8); // 6973c0: cmp al, 0xf
        if (!R.cL) { pc = 0x6973db; continue; } // 6973c2: jge 0x6973db
        pc = 0x6973c4; continue;
      case 0x6973c4:
        R.push(0x32); // 6973c4: push 0x32
        R.push((R.esi >>> 0)); // 6973c6: push esi
        R.push((R.edi >>> 0)); // 6973c7: push edi
        R.ecx = ((R.ebx >>> 0)) | 0; // 6973c8: mov ecx, ebx
        R.call(0x6a0990, { n: 3, thisEcx: false, calleeClean: true }); // 6973ca: call 0x6a0990
        R.edi = (R.pop()) | 0; // 6973cf: pop edi
        R.esi = (R.pop()) | 0; // 6973d0: pop esi
        R.ebp = (R.pop()) | 0; // 6973d1: pop ebp
        R.eax = (0x1) | 0; // 6973d2: mov eax, 1
        R.ebx = (R.pop()) | 0; // 6973d7: pop ebx
        return R.ret(2); // 6973d8: ret 8
      case 0x6973db:
        R.push(0x2); // 6973db: push 2
        R.push((R.esi >>> 0)); // 6973dd: push esi
        R.push((R.edi >>> 0)); // 6973de: push edi
        R.ecx = ((R.ebx >>> 0)) | 0; // 6973df: mov ecx, ebx
        R.call(0x6a0990, { n: 3, thisEcx: false, calleeClean: true }); // 6973e1: call 0x6a0990
        R.edi = (R.pop()) | 0; // 6973e6: pop edi
        R.esi = (R.pop()) | 0; // 6973e7: pop esi
        R.ebp = (R.pop()) | 0; // 6973e8: pop ebp
        R.eax = (0x2) | 0; // 6973e9: mov eax, 2
        R.ebx = (R.pop()) | 0; // 6973ee: pop ebx
        return R.ret(2); // 6973ef: ret 8
      case 0x6973f2:
        R.push(0x0); // 6973f2: push 0
        R.push(0x0); // 6973f4: push 0
        R.push((R.esi >>> 0)); // 6973f6: push esi
        R.call(0x53c590, { n: 3, thisEcx: false, calleeClean: false }); // 6973f7: call 0x53c590
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 6973fc: add esp, 0xc
        R.sub(((R.eax >>> 0) & 0xff), 0xf, 8); // 6973ff: cmp al, 0xf
        if (!R.cL) { pc = 0x69741a; continue; } // 697401: jge 0x69741a
        pc = 0x697403; continue;
      case 0x697403:
        R.push(0x32); // 697403: push 0x32
        R.push((R.esi >>> 0)); // 697405: push esi
        R.push((R.edi >>> 0)); // 697406: push edi
        R.ecx = ((R.ebx >>> 0)) | 0; // 697407: mov ecx, ebx
        R.call(0x6a0990, { n: 3, thisEcx: false, calleeClean: true }); // 697409: call 0x6a0990
        R.edi = (R.pop()) | 0; // 69740e: pop edi
        R.esi = (R.pop()) | 0; // 69740f: pop esi
        R.ebp = (R.pop()) | 0; // 697410: pop ebp
        R.eax = (0x2) | 0; // 697411: mov eax, 2
        R.ebx = (R.pop()) | 0; // 697416: pop ebx
        return R.ret(2); // 697417: ret 8
      case 0x69741a:
        R.edi = (R.pop()) | 0; // 69741a: pop edi
        R.esi = (R.pop()) | 0; // 69741b: pop esi
        R.ebp = (R.pop()) | 0; // 69741c: pop ebp
        R.eax = (0x4) | 0; // 69741d: mov eax, 4
        R.ebx = (R.pop()) | 0; // 697422: pop ebx
        return R.ret(2); // 697423: ret 8
      default: throw new Error(`f_697240: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
