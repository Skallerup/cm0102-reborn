// 0x51c020 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 90d130=0, 944c9f=0, 944cff=13t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_51c020(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x51c020;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x51c020:
        R.esp = (R.sub((R.esp >>> 0), 0x5e8, 32)) | 0; // 51c020: sub esp, 0x5e8
        R.push((R.ebx >>> 0)); // 51c026: push ebx
        R.push((R.esi >>> 0)); // 51c027: push esi
        R.esi = (R.m.u32(((R.esp + 0x5f4) | 0) >>> 0)) | 0; // 51c028: mov esi, dword ptr [esp + 0x5f4]
        R.push((R.edi >>> 0)); // 51c02f: push edi
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 51c030: test esi, esi
        R.edi = ((R.ecx >>> 0)) | 0; // 51c032: mov edi, ecx
        if (!R.zf) { pc = 0x51c0a1; continue; } // 51c034: jne 0x51c0a1
        pc = 0x51c036; continue;
      case 0x51c036:
        R.eax = (((R.esp + 0x10c) | 0)) | 0; // 51c036: lea eax, [esp + 0x10c]
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 51c03d: lea ecx, [esp + 0xc]
        R.push((R.eax >>> 0)); // 51c041: push eax
        R.push((R.ecx >>> 0)); // 51c042: push ecx
        R.push((R.esi >>> 0)); // 51c043: push esi
        R.push((R.esi >>> 0)); // 51c044: push esi
        R.push(0x9b55ac); // 51c045: push 0x9b55ac
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 51c04a: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 51c04f: add esp, 0x14
        R.edx = (((R.esp + 0x10c) | 0)) | 0; // 51c052: lea edx, [esp + 0x10c]
        R.eax = (((R.esp + 0xc) | 0)) | 0; // 51c059: lea eax, [esp + 0xc]
        R.push(0x8df); // 51c05d: push 0x8df
        R.push((R.edx >>> 0)); // 51c062: push edx
        R.push((R.eax >>> 0)); // 51c063: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 51c064: call 0x90d130
        R.push((R.eax >>> 0)); // 51c069: push eax
        R.push(0x9870e8); // 51c06a: push 0x9870e8
        R.push(0xae24d0); // 51c06f: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 51c074: call 0x944c9f
        R.push((R.esi >>> 0)); // 51c079: push esi
        R.push(0xae24d0); // 51c07a: push 0xae24d0
        R.push(0x9870e0); // 51c07f: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 51c084: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 51c089: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.esi >>> 0)); // 51c08c: mov dword ptr [0xb67a34], esi
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 51c092: or eax, 0xffffffff
        R.edi = (R.pop()) | 0; // 51c095: pop edi
        R.esi = (R.pop()) | 0; // 51c096: pop esi
        R.ebx = (R.pop()) | 0; // 51c097: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x5e8, 32)) | 0; // 51c098: add esp, 0x5e8
        return R.ret(1); // 51c09e: ret 4
      case 0x51c0a1:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x38) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51c0a1: mov ax, word ptr [esi + 0x38]
        R.logic(((R.eax >>> 0) & 0xff) & 0x10, 8); // 51c0a5: test al, 0x10
        if (R.zf) { pc = 0x51c0b1; continue; } // 51c0a7: je 0x51c0b1
        pc = 0x51c0a9; continue;
      case 0x51c0a9:
        R.m.w8(((R.esi + 0x3d) | 0) >>> 0, 0x1); // 51c0a9: mov byte ptr [esi + 0x3d], 1
        R.m.w8(((R.esi + 0x3e) | 0) >>> 0, 0x1); // 51c0ad: mov byte ptr [esi + 0x3e], 1
        pc = 0x51c0b1; continue;
      case 0x51c0b1:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi + 0x43) | 0) >>> 0)) & 0xff) << 0)) | 0; // 51c0b1: mov bl, byte ptr [esi + 0x43]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 51c0b4: mov cl, byte ptr [esi + 0x44]
        R.sub(((R.ebx >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 51c0b7: cmp bl, cl
        if (R.cLE) { pc = 0x51c0e4; continue; } // 51c0b9: jle 0x51c0e4
        pc = 0x51c0bb; continue;
      case 0x51c0bb:
        R.sub(R.m.u8(((R.esi + 0x3d) | 0) >>> 0), 0x1, 8); // 51c0bb: cmp byte ptr [esi + 0x3d], 1
        if (!R.zf) { pc = 0x51c0c5; continue; } // 51c0bf: jne 0x51c0c5
        pc = 0x51c0c1; continue;
      case 0x51c0c1:
        R.m.w8(((R.esi + 0x3d) | 0) >>> 0, 0x2); // 51c0c1: mov byte ptr [esi + 0x3d], 2
        pc = 0x51c0c5; continue;
      case 0x51c0c5:
        R.eax = (R.logic((R.eax >>> 0) & 0x2000, 32)) | 0; // 51c0c5: and eax, 0x2000
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 51c0ca: test ax, ax
        if (R.zf) { pc = 0x51c0d3; continue; } // 51c0cd: je 0x51c0d3
        pc = 0x51c0cf; continue;
      case 0x51c0cf:
        R.m.w8(((R.esi + 0x3d) | 0) >>> 0, R.add(R.m.u8(((R.esi + 0x3d) | 0) >>> 0), 0xfd, 8)); // 51c0cf: add byte ptr [esi + 0x3d], 0xfd
        pc = 0x51c0d3; continue;
      case 0x51c0d3:
        R.edi = (R.pop()) | 0; // 51c0d3: pop edi
        R.esi = (R.pop()) | 0; // 51c0d4: pop esi
        R.eax = (0x1) | 0; // 51c0d5: mov eax, 1
        R.ebx = (R.pop()) | 0; // 51c0da: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x5e8, 32)) | 0; // 51c0db: add esp, 0x5e8
        return R.ret(1); // 51c0e1: ret 4
      case 0x51c0e4:
        if (!R.cL) { pc = 0x51c10f; continue; } // 51c0e4: jge 0x51c10f
        pc = 0x51c0e6; continue;
      case 0x51c0e6:
        R.sub(R.m.u8(((R.esi + 0x3e) | 0) >>> 0), 0x1, 8); // 51c0e6: cmp byte ptr [esi + 0x3e], 1
        if (!R.zf) { pc = 0x51c0f0; continue; } // 51c0ea: jne 0x51c0f0
        pc = 0x51c0ec; continue;
      case 0x51c0ec:
        R.m.w8(((R.esi + 0x3e) | 0) >>> 0, 0x2); // 51c0ec: mov byte ptr [esi + 0x3e], 2
        pc = 0x51c0f0; continue;
      case 0x51c0f0:
        R.eax = (R.logic((R.eax >>> 0) & 0x2000, 32)) | 0; // 51c0f0: and eax, 0x2000
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 51c0f5: test ax, ax
        if (R.zf) { pc = 0x51c0fe; continue; } // 51c0f8: je 0x51c0fe
        pc = 0x51c0fa; continue;
      case 0x51c0fa:
        R.m.w8(((R.esi + 0x3e) | 0) >>> 0, R.add(R.m.u8(((R.esi + 0x3e) | 0) >>> 0), 0xfd, 8)); // 51c0fa: add byte ptr [esi + 0x3e], 0xfd
        pc = 0x51c0fe; continue;
      case 0x51c0fe:
        R.edi = (R.pop()) | 0; // 51c0fe: pop edi
        R.esi = (R.pop()) | 0; // 51c0ff: pop esi
        R.eax = (0x2) | 0; // 51c100: mov eax, 2
        R.ebx = (R.pop()) | 0; // 51c105: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x5e8, 32)) | 0; // 51c106: add esp, 0x5e8
        return R.ret(1); // 51c10c: ret 4
      case 0x51c10f:
        R.logic(((R.eax >>> 0) & 0xff) & 0x2, 8); // 51c10f: test al, 2
        if (R.zf) { pc = 0x51c1c9; continue; } // 51c111: je 0x51c1c9
        pc = 0x51c117; continue;
      case 0x51c117:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x47) | 0) >>> 0)) & 0xff) << 0)) | 0; // 51c117: mov cl, byte ptr [esi + 0x47]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x48) | 0) >>> 0)) & 0xff) << 0)) | 0; // 51c11a: mov dl, byte ptr [esi + 0x48]
        R.sub(((R.ecx >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8); // 51c11d: cmp cl, dl
        if (R.cLE) { pc = 0x51c174; continue; } // 51c11f: jle 0x51c174
        pc = 0x51c121; continue;
      case 0x51c121:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x3d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 51c121: mov cl, byte ptr [esi + 0x3d]
        R.sub(((R.ecx >>> 0) & 0xff), 0x1, 8); // 51c124: cmp cl, 1
        if (!R.zf) { pc = 0x51c13e; continue; } // 51c127: jne 0x51c13e
        pc = 0x51c129; continue;
      case 0x51c129:
        R.m.w8(((R.esi + 0x3d) | 0) >>> 0, 0x2); // 51c129: mov byte ptr [esi + 0x3d], 2
        R.edi = (R.pop()) | 0; // 51c12d: pop edi
        R.esi = (R.pop()) | 0; // 51c12e: pop esi
        R.eax = (0x1) | 0; // 51c12f: mov eax, 1
        R.ebx = (R.pop()) | 0; // 51c134: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x5e8, 32)) | 0; // 51c135: add esp, 0x5e8
        return R.ret(1); // 51c13b: ret 4
      case 0x51c13e:
        R.eax = (R.logic((R.eax >>> 0) & 0x2000, 32)) | 0; // 51c13e: and eax, 0x2000
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 51c143: test ax, ax
        if (R.zf) { pc = 0x51c15f; continue; } // 51c146: je 0x51c15f
        pc = 0x51c148; continue;
      case 0x51c148:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.sub(((R.ecx >>> 0) & 0xff), 0x3, 8)) & 0xff) << 0)) | 0; // 51c148: sub cl, 3
        R.edi = (R.pop()) | 0; // 51c14b: pop edi
        R.m.w8(((R.esi + 0x3d) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 51c14c: mov byte ptr [esi + 0x3d], cl
        R.esi = (R.pop()) | 0; // 51c14f: pop esi
        R.eax = (0x1) | 0; // 51c150: mov eax, 1
        R.ebx = (R.pop()) | 0; // 51c155: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x5e8, 32)) | 0; // 51c156: add esp, 0x5e8
        return R.ret(1); // 51c15c: ret 4
      case 0x51c15f:
        R.m.w8(((R.esi + 0x3d) | 0) >>> 0, 0x3); // 51c15f: mov byte ptr [esi + 0x3d], 3
        R.edi = (R.pop()) | 0; // 51c163: pop edi
        R.esi = (R.pop()) | 0; // 51c164: pop esi
        R.eax = (0x1) | 0; // 51c165: mov eax, 1
        R.ebx = (R.pop()) | 0; // 51c16a: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x5e8, 32)) | 0; // 51c16b: add esp, 0x5e8
        return R.ret(1); // 51c171: ret 4
      case 0x51c174:
        if (!R.cL) { pc = 0x51c1c9; continue; } // 51c174: jge 0x51c1c9
        pc = 0x51c176; continue;
      case 0x51c176:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x3e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 51c176: mov cl, byte ptr [esi + 0x3e]
        R.sub(((R.ecx >>> 0) & 0xff), 0x1, 8); // 51c179: cmp cl, 1
        if (!R.zf) { pc = 0x51c193; continue; } // 51c17c: jne 0x51c193
        pc = 0x51c17e; continue;
      case 0x51c17e:
        R.m.w8(((R.esi + 0x3e) | 0) >>> 0, 0x2); // 51c17e: mov byte ptr [esi + 0x3e], 2
        R.edi = (R.pop()) | 0; // 51c182: pop edi
        R.esi = (R.pop()) | 0; // 51c183: pop esi
        R.eax = (0x2) | 0; // 51c184: mov eax, 2
        R.ebx = (R.pop()) | 0; // 51c189: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x5e8, 32)) | 0; // 51c18a: add esp, 0x5e8
        return R.ret(1); // 51c190: ret 4
      case 0x51c193:
        R.eax = (R.logic((R.eax >>> 0) & 0x2000, 32)) | 0; // 51c193: and eax, 0x2000
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 51c198: test ax, ax
        if (R.zf) { pc = 0x51c1b4; continue; } // 51c19b: je 0x51c1b4
        pc = 0x51c19d; continue;
      case 0x51c19d:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.sub(((R.ecx >>> 0) & 0xff), 0x3, 8)) & 0xff) << 0)) | 0; // 51c19d: sub cl, 3
        R.edi = (R.pop()) | 0; // 51c1a0: pop edi
        R.m.w8(((R.esi + 0x3e) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 51c1a1: mov byte ptr [esi + 0x3e], cl
        R.esi = (R.pop()) | 0; // 51c1a4: pop esi
        R.eax = (0x2) | 0; // 51c1a5: mov eax, 2
        R.ebx = (R.pop()) | 0; // 51c1aa: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x5e8, 32)) | 0; // 51c1ab: add esp, 0x5e8
        return R.ret(1); // 51c1b1: ret 4
      case 0x51c1b4:
        R.m.w8(((R.esi + 0x3e) | 0) >>> 0, 0x3); // 51c1b4: mov byte ptr [esi + 0x3e], 3
        R.edi = (R.pop()) | 0; // 51c1b8: pop edi
        R.esi = (R.pop()) | 0; // 51c1b9: pop esi
        R.eax = (0x2) | 0; // 51c1ba: mov eax, 2
        R.ebx = (R.pop()) | 0; // 51c1bf: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x5e8, 32)) | 0; // 51c1c0: add esp, 0x5e8
        return R.ret(1); // 51c1c6: ret 4
      case 0x51c1c9:
        R.logic(((R.eax >>> 0) & 0xff) & 0x21, 8); // 51c1c9: test al, 0x21
        if (R.zf) { pc = 0x51c323; continue; } // 51c1cb: je 0x51c323
        pc = 0x51c1d1; continue;
      case 0x51c1d1:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x49) | 0) >>> 0)) & 0xff) << 0)) | 0; // 51c1d1: mov cl, byte ptr [esi + 0x49]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x4a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 51c1d4: mov dl, byte ptr [esi + 0x4a]
        R.sub(((R.ecx >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8); // 51c1d7: cmp cl, dl
        if (R.cLE) { pc = 0x51c236; continue; } // 51c1d9: jle 0x51c236
        pc = 0x51c1db; continue;
      case 0x51c1db:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x3d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 51c1db: mov cl, byte ptr [esi + 0x3d]
        R.sub(((R.ecx >>> 0) & 0xff), 0x1, 8); // 51c1de: cmp cl, 1
        if (!R.zf) { pc = 0x51c1f8; continue; } // 51c1e1: jne 0x51c1f8
        pc = 0x51c1e3; continue;
      case 0x51c1e3:
        R.m.w8(((R.esi + 0x3d) | 0) >>> 0, 0x2); // 51c1e3: mov byte ptr [esi + 0x3d], 2
        R.edi = (R.pop()) | 0; // 51c1e7: pop edi
        R.esi = (R.pop()) | 0; // 51c1e8: pop esi
        R.eax = (0x1) | 0; // 51c1e9: mov eax, 1
        R.ebx = (R.pop()) | 0; // 51c1ee: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x5e8, 32)) | 0; // 51c1ef: add esp, 0x5e8
        return R.ret(1); // 51c1f5: ret 4
      case 0x51c1f8:
        R.edx = ((R.eax >>> 0)) | 0; // 51c1f8: mov edx, eax
        R.edx = (R.logic((R.edx >>> 0) & 0x2000, 32)) | 0; // 51c1fa: and edx, 0x2000
        R.logic(((R.edx >>> 0) & 0xffff) & ((R.edx >>> 0) & 0xffff), 16); // 51c200: test dx, dx
        if (R.zf) { pc = 0x51c21c; continue; } // 51c203: je 0x51c21c
        pc = 0x51c205; continue;
      case 0x51c205:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.sub(((R.ecx >>> 0) & 0xff), 0x3, 8)) & 0xff) << 0)) | 0; // 51c205: sub cl, 3
        R.edi = (R.pop()) | 0; // 51c208: pop edi
        R.m.w8(((R.esi + 0x3d) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 51c209: mov byte ptr [esi + 0x3d], cl
        R.esi = (R.pop()) | 0; // 51c20c: pop esi
        R.eax = (0x1) | 0; // 51c20d: mov eax, 1
        R.ebx = (R.pop()) | 0; // 51c212: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x5e8, 32)) | 0; // 51c213: add esp, 0x5e8
        return R.ret(1); // 51c219: ret 4
      case 0x51c21c:
        R.eax = ((R.eax & 0xffffff00) | (((~((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 51c21c: not al
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0x1, 8)) & 0xff) << 0)) | 0; // 51c21e: and al, 1
        R.edi = (R.pop()) | 0; // 51c220: pop edi
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) | 0x4, 8)) & 0xff) << 0)) | 0; // 51c221: or al, 4
        R.m.w8(((R.esi + 0x3d) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 51c223: mov byte ptr [esi + 0x3d], al
        R.esi = (R.pop()) | 0; // 51c226: pop esi
        R.eax = (0x1) | 0; // 51c227: mov eax, 1
        R.ebx = (R.pop()) | 0; // 51c22c: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x5e8, 32)) | 0; // 51c22d: add esp, 0x5e8
        return R.ret(1); // 51c233: ret 4
      case 0x51c236:
        if (!R.cL) { pc = 0x51c293; continue; } // 51c236: jge 0x51c293
        pc = 0x51c238; continue;
      case 0x51c238:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x3e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 51c238: mov cl, byte ptr [esi + 0x3e]
        R.sub(((R.ecx >>> 0) & 0xff), 0x1, 8); // 51c23b: cmp cl, 1
        if (!R.zf) { pc = 0x51c255; continue; } // 51c23e: jne 0x51c255
        pc = 0x51c240; continue;
      case 0x51c240:
        R.m.w8(((R.esi + 0x3e) | 0) >>> 0, 0x2); // 51c240: mov byte ptr [esi + 0x3e], 2
        R.edi = (R.pop()) | 0; // 51c244: pop edi
        R.esi = (R.pop()) | 0; // 51c245: pop esi
        R.eax = (0x2) | 0; // 51c246: mov eax, 2
        R.ebx = (R.pop()) | 0; // 51c24b: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x5e8, 32)) | 0; // 51c24c: add esp, 0x5e8
        return R.ret(1); // 51c252: ret 4
      case 0x51c255:
        R.edx = ((R.eax >>> 0)) | 0; // 51c255: mov edx, eax
        R.edx = (R.logic((R.edx >>> 0) & 0x2000, 32)) | 0; // 51c257: and edx, 0x2000
        R.logic(((R.edx >>> 0) & 0xffff) & ((R.edx >>> 0) & 0xffff), 16); // 51c25d: test dx, dx
        if (R.zf) { pc = 0x51c279; continue; } // 51c260: je 0x51c279
        pc = 0x51c262; continue;
      case 0x51c262:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.sub(((R.ecx >>> 0) & 0xff), 0x3, 8)) & 0xff) << 0)) | 0; // 51c262: sub cl, 3
        R.edi = (R.pop()) | 0; // 51c265: pop edi
        R.m.w8(((R.esi + 0x3e) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 51c266: mov byte ptr [esi + 0x3e], cl
        R.esi = (R.pop()) | 0; // 51c269: pop esi
        R.eax = (0x2) | 0; // 51c26a: mov eax, 2
        R.ebx = (R.pop()) | 0; // 51c26f: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x5e8, 32)) | 0; // 51c270: add esp, 0x5e8
        return R.ret(1); // 51c276: ret 4
      case 0x51c279:
        R.eax = ((R.eax & 0xffffff00) | (((~((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 51c279: not al
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0x1, 8)) & 0xff) << 0)) | 0; // 51c27b: and al, 1
        R.edi = (R.pop()) | 0; // 51c27d: pop edi
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) | 0x4, 8)) & 0xff) << 0)) | 0; // 51c27e: or al, 4
        R.m.w8(((R.esi + 0x3e) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 51c280: mov byte ptr [esi + 0x3e], al
        R.esi = (R.pop()) | 0; // 51c283: pop esi
        R.eax = (0x2) | 0; // 51c284: mov eax, 2
        R.ebx = (R.pop()) | 0; // 51c289: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x5e8, 32)) | 0; // 51c28a: add esp, 0x5e8
        return R.ret(1); // 51c290: ret 4
      case 0x51c293:
        R.eax = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 51c293: movsx eax, dl
        R.edx = (((R.m.u8(((R.esi + 0x48) | 0) >>> 0)) << 24 >> 24)) | 0; // 51c296: movsx edx, byte ptr [esi + 0x48]
        R.ecx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 51c29a: movsx ecx, cl
        R.push((R.eax >>> 0)); // 51c29d: push eax
        R.push((R.ecx >>> 0)); // 51c29e: push ecx
        R.eax = (((R.m.u8(((R.esi + 0x47) | 0) >>> 0)) << 24 >> 24)) | 0; // 51c29f: movsx eax, byte ptr [esi + 0x47]
        R.ecx = (((R.m.u8(((R.esi + 0x44) | 0) >>> 0)) << 24 >> 24)) | 0; // 51c2a3: movsx ecx, byte ptr [esi + 0x44]
        R.push((R.edx >>> 0)); // 51c2a7: push edx
        R.push((R.eax >>> 0)); // 51c2a8: push eax
        R.edx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 51c2a9: movsx edx, bl
        R.push((R.ecx >>> 0)); // 51c2ac: push ecx
        R.push((R.edx >>> 0)); // 51c2ad: push edx
        R.eax = (((R.esp + 0x224) | 0)) | 0; // 51c2ae: lea eax, [esp + 0x224]
        R.push(0x9b56b4); // 51c2b5: push 0x9b56b4
        R.push((R.eax >>> 0)); // 51c2ba: push eax
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 51c2bb: call 0x944c9f
        R.ecx = (((R.esp + 0x2c) | 0)) | 0; // 51c2c0: lea ecx, [esp + 0x2c]
        R.edx = (((R.esp + 0x12c) | 0)) | 0; // 51c2c4: lea edx, [esp + 0x12c]
        R.push((R.ecx >>> 0)); // 51c2cb: push ecx
        R.push((R.edx >>> 0)); // 51c2cc: push edx
        R.push(0x0); // 51c2cd: push 0
        R.push(0x0); // 51c2cf: push 0
        R.push(0x9b55ac); // 51c2d1: push 0x9b55ac
        R.call(0x944cff, { n: 13, thisEcx: true, calleeClean: false }); // 51c2d6: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x34, 32)) | 0; // 51c2db: add esp, 0x34
        R.eax = (((R.esp + 0xc) | 0)) | 0; // 51c2de: lea eax, [esp + 0xc]
        R.ecx = (((R.esp + 0x10c) | 0)) | 0; // 51c2e2: lea ecx, [esp + 0x10c]
        R.push(0x97e); // 51c2e9: push 0x97e
        R.push((R.eax >>> 0)); // 51c2ee: push eax
        R.push((R.ecx >>> 0)); // 51c2ef: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 51c2f0: call 0x90d130
        R.push((R.eax >>> 0)); // 51c2f5: push eax
        R.push(0x9870e8); // 51c2f6: push 0x9870e8
        R.push(0xae24d0); // 51c2fb: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 51c300: call 0x944c9f
        R.push(0x0); // 51c305: push 0
        R.push(0xae24d0); // 51c307: push 0xae24d0
        R.push(0x9870e0); // 51c30c: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 51c311: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 51c316: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 51c319: mov dword ptr [0xb67a34], 0
        pc = 0x51c323; continue;
      case 0x51c323:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x38) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51c323: mov ax, word ptr [esi + 0x38]
        R.edx = ((R.eax >>> 0)) | 0; // 51c327: mov edx, eax
        R.edx = (R.logic((R.edx >>> 0) & 0x800, 32)) | 0; // 51c329: and edx, 0x800
        R.logic(((R.edx >>> 0) & 0xffff) & ((R.edx >>> 0) & 0xffff), 16); // 51c32f: test dx, dx
        if (R.zf) { pc = 0x51c349; continue; } // 51c332: je 0x51c349
        pc = 0x51c334; continue;
      case 0x51c334:
        R.m.w8(((R.esi + 0x3d) | 0) >>> 0, 0x8); // 51c334: mov byte ptr [esi + 0x3d], 8
        R.edi = (R.pop()) | 0; // 51c338: pop edi
        R.esi = (R.pop()) | 0; // 51c339: pop esi
        R.eax = (0x1) | 0; // 51c33a: mov eax, 1
        R.ebx = (R.pop()) | 0; // 51c33f: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x5e8, 32)) | 0; // 51c340: add esp, 0x5e8
        return R.ret(1); // 51c346: ret 4
      case 0x51c349:
        R.ecx = ((R.eax >>> 0)) | 0; // 51c349: mov ecx, eax
        R.ecx = (R.logic((R.ecx >>> 0) & 0x1000, 32)) | 0; // 51c34b: and ecx, 0x1000
        R.logic(((R.ecx >>> 0) & 0xffff) & ((R.ecx >>> 0) & 0xffff), 16); // 51c351: test cx, cx
        if (R.zf) { pc = 0x51c36b; continue; } // 51c354: je 0x51c36b
        pc = 0x51c356; continue;
      case 0x51c356:
        R.m.w8(((R.esi + 0x3e) | 0) >>> 0, 0x8); // 51c356: mov byte ptr [esi + 0x3e], 8
        R.edi = (R.pop()) | 0; // 51c35a: pop edi
        R.esi = (R.pop()) | 0; // 51c35b: pop esi
        R.eax = (0x2) | 0; // 51c35c: mov eax, 2
        R.ebx = (R.pop()) | 0; // 51c361: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x5e8, 32)) | 0; // 51c362: add esp, 0x5e8
        return R.ret(1); // 51c368: ret 4
      case 0x51c36b:
        R.eax = (R.logic((R.eax >>> 0) & 0x2000, 32)) | 0; // 51c36b: and eax, 0x2000
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 51c370: test ax, ax
        if (R.zf) { pc = 0x51c3fa; continue; } // 51c373: je 0x51c3fa
        pc = 0x51c379; continue;
      case 0x51c379:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x3d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 51c379: mov al, byte ptr [esi + 0x3d]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x3e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 51c37c: mov cl, byte ptr [esi + 0x3e]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 51c37f: xor bl, bl
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) ^ ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 51c381: xor dl, dl
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), -1, 8)) & 0xff) << 0)) | 0; // 51c383: dec al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), -1, 8)) & 0xff) << 0)) | 0; // 51c385: dec cl
        R.sub(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 51c387: cmp al, cl
        R.m.w8(((R.esi + 0x3d) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 51c389: mov byte ptr [esi + 0x3d], al
        R.m.w8(((R.esi + 0x3e) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 51c38c: mov byte ptr [esi + 0x3e], cl
        if (!R.cL) { pc = 0x51c3a2; continue; } // 51c38f: jge 0x51c3a2
        pc = 0x51c391; continue;
      case 0x51c391:
        R.edi = (R.pop()) | 0; // 51c391: pop edi
        R.esi = (R.pop()) | 0; // 51c392: pop esi
        R.eax = (0x1) | 0; // 51c393: mov eax, 1
        R.ebx = (R.pop()) | 0; // 51c398: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x5e8, 32)) | 0; // 51c399: add esp, 0x5e8
        return R.ret(1); // 51c39f: ret 4
      case 0x51c3a2:
        if (R.cLE) { pc = 0x51c3b5; continue; } // 51c3a2: jle 0x51c3b5
        pc = 0x51c3a4; continue;
      case 0x51c3a4:
        R.edi = (R.pop()) | 0; // 51c3a4: pop edi
        R.esi = (R.pop()) | 0; // 51c3a5: pop esi
        R.eax = (0x2) | 0; // 51c3a6: mov eax, 2
        R.ebx = (R.pop()) | 0; // 51c3ab: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x5e8, 32)) | 0; // 51c3ac: add esp, 0x5e8
        return R.ret(1); // 51c3b2: ret 4
      case 0x51c3b5:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x3e) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51c3b5: mov cx, word ptr [edi + 0x3e]
        R.logic(((R.ecx >>> 0) & 0xffff) & ((R.ecx >>> 0) & 0xffff), 16); // 51c3b9: test cx, cx
        if (R.cLE) { pc = 0x51c3a4; continue; } // 51c3bc: jle 0x51c3a4
        pc = 0x51c3be; continue;
      case 0x51c3be:
        R.eax = (R.m.u32(((R.edi + 0xa7) | 0) >>> 0)) | 0; // 51c3be: mov eax, dword ptr [edi + 0xa7]
        R.push((R.ebp >>> 0)); // 51c3c4: push ebp
        R.ebp = (R.m.u32(((R.esi + 0x1c) | 0) >>> 0)) | 0; // 51c3c5: mov ebp, dword ptr [esi + 0x1c]
        R.esi = (R.m.u32(((R.esi + 0x20) | 0) >>> 0)) | 0; // 51c3c8: mov esi, dword ptr [esi + 0x20]
        R.edi = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 51c3cb: movsx edi, cx
        pc = 0x51c3ce; continue;
      case 0x51c3ce:
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 51c3ce: mov ecx, dword ptr [eax]
        R.sub((R.ecx >>> 0), (R.ebp >>> 0), 32); // 51c3d0: cmp ecx, ebp
        if (!R.zf) { pc = 0x51c3d7; continue; } // 51c3d2: jne 0x51c3d7
        pc = 0x51c3d4; continue;
      case 0x51c3d4:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.eax + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 51c3d4: mov bl, byte ptr [eax + 4]
        pc = 0x51c3d7; continue;
      case 0x51c3d7:
        R.sub((R.ecx >>> 0), (R.esi >>> 0), 32); // 51c3d7: cmp ecx, esi
        if (!R.zf) { pc = 0x51c3de; continue; } // 51c3d9: jne 0x51c3de
        pc = 0x51c3db; continue;
      case 0x51c3db:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 51c3db: mov dl, byte ptr [eax + 4]
        pc = 0x51c3de; continue;
      case 0x51c3de:
        R.eax = (R.add((R.eax >>> 0), 0x6, 32)) | 0; // 51c3de: add eax, 6
        R.edi = (R.incdec((R.edi >>> 0), -1, 32)) | 0; // 51c3e1: dec edi
        if (!R.zf) { pc = 0x51c3ce; continue; } // 51c3e2: jne 0x51c3ce
        pc = 0x51c3e4; continue;
      case 0x51c3e4:
        R.sub(((R.ebx >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8); // 51c3e4: cmp bl, dl
        R.ebp = (R.pop()) | 0; // 51c3e6: pop ebp
        if (!R.cL) { pc = 0x51c3a4; continue; } // 51c3e7: jge 0x51c3a4
        pc = 0x51c3e9; continue;
      case 0x51c3e9:
        R.edi = (R.pop()) | 0; // 51c3e9: pop edi
        R.esi = (R.pop()) | 0; // 51c3ea: pop esi
        R.eax = (0x1) | 0; // 51c3eb: mov eax, 1
        R.ebx = (R.pop()) | 0; // 51c3f0: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x5e8, 32)) | 0; // 51c3f1: add esp, 0x5e8
        return R.ret(1); // 51c3f7: ret 4
      case 0x51c3fa:
        R.edi = (R.pop()) | 0; // 51c3fa: pop edi
        R.esi = (R.pop()) | 0; // 51c3fb: pop esi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 51c3fc: xor eax, eax
        R.ebx = (R.pop()) | 0; // 51c3fe: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x5e8, 32)) | 0; // 51c3ff: add esp, 0x5e8
        return R.ret(1); // 51c405: ret 4
      default: throw new Error(`f_51c020: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
