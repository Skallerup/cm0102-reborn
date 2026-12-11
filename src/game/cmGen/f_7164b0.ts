// 0x7164b0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 945ff0=0
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7164b0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7164b0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x7164b0:
        R.eax = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 7164b0: mov eax, dword ptr [esp + 8]
        R.push((R.ebx >>> 0)); // 7164b4: push ebx
        R.push((R.esi >>> 0)); // 7164b5: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 7164b6: mov esi, ecx
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7164b8: test eax, eax
        if (R.zf) { pc = 0x7164c8; continue; } // 7164ba: je 0x7164c8
        pc = 0x7164bc; continue;
      case 0x7164bc:
        R.ecx = (R.m.u32(((R.esi + 0x1a6) | 0) >>> 0)) | 0; // 7164bc: mov ecx, dword ptr [esi + 0x1a6]
        R.ebx = ((R.ebx & 0xffffff00) | (((0x8) & 0xff) << 0)) | 0; // 7164c2: mov bl, 8
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 7164c4: cmp eax, ecx
        if (R.zf) { pc = 0x7164ca; continue; } // 7164c6: je 0x7164ca
        pc = 0x7164c8; continue;
      case 0x7164c8:
        R.ebx = ((R.ebx & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 7164c8: mov bl, 1
        pc = 0x7164ca; continue;
      case 0x7164ca:
        R.fpush(R.f32(((R.esi + 0x1a2) | 0))); // 7164ca: fld dword ptr [esi + 0x1a2]
        R.fpush(2.0); // 7164d0: fld qword ptr [0x968950]
        R.call(0x945ff0, { n: 0, thisEcx: false, calleeClean: false }); // 7164d6: call 0x945ff0
        R.ftol(); // 7164db: call 0x945640
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 7164e0: mov dword ptr [esp + 0x10], eax
        R.eax = (((R.m.u8(((R.esp + 0xc) | 0) >>> 0)) << 24 >> 24)) | 0; // 7164e4: movsx eax, byte ptr [esp + 0xc]
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 7164e9: dec eax
        R.sub((R.eax >>> 0), 0x4, 32); // 7164ea: cmp eax, 4
        if (!R.cBE) { pc = 0x716589; continue; } // 7164ed: ja 0x716589
        pc = 0x7164f3; continue;
      case 0x7164f3:
        pc = [0x7164fa, 0x716512, 0x716531, 0x71653d, 0x716563][R.eax >>> 0]; continue; // 7164f3: jmp dword ptr [eax*4 + 0x716590]
      case 0x7164fa:
        R.fpush(R.f32(((R.esi + 0x1a2) | 0))); // 7164fa: fld dword ptr [esi + 0x1a2]
        R.ftol(); // 716500: call 0x945640
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 716505: movsx eax, al
        R.ecx = (0x6e) | 0; // 716508: mov ecx, 0x6e
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 71650d: sub ecx, eax
        R.push((R.ecx >>> 0)); // 71650f: push ecx
        pc = 0x716573; continue; // 716510: jmp 0x716573
      case 0x716512:
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 716512: fild dword ptr [esp + 0x10]
        R.st[0] = 400000.0 / R.st[0]; // 716516: fdivr qword ptr [0x96d860]
        R.ftol(); // 71651c: call 0x945640
        R.push((R.eax >>> 0)); // 716521: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 716522: call 0x90cfc0
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 716527: movsx ecx, bl
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 71652a: add esp, 4
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 71652d: cmp eax, ecx
        pc = 0x716580; continue; // 71652f: jmp 0x716580
      case 0x716531:
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 716531: fild dword ptr [esp + 0x10]
        R.st[0] = 2000000.0 / R.st[0]; // 716535: fdivr qword ptr [0x96aff8]
        pc = 0x71656d; continue; // 71653b: jmp 0x71656d
      case 0x71653d:
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 71653d: fild dword ptr [esp + 0x10]
        R.st[0] = 4000000.0 / R.st[0]; // 716541: fdivr qword ptr [0x96d858]
        R.ftol(); // 716547: call 0x945640
        R.push((R.eax >>> 0)); // 71654c: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 71654d: call 0x90cfc0
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 716552: movsx ecx, bl
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 716555: add esp, 4
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 716558: cmp eax, ecx
        if (!R.cL) { pc = 0x716589; continue; } // 71655a: jge 0x716589
        pc = 0x71655c; continue;
      case 0x71655c:
        R.esi = (R.pop()) | 0; // 71655c: pop esi
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 71655d: mov al, 1
        R.ebx = (R.pop()) | 0; // 71655f: pop ebx
        return R.ret(2); // 716560: ret 8
      case 0x716563:
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 716563: fild dword ptr [esp + 0x10]
        R.st[0] = 8000000.0 / R.st[0]; // 716567: fdivr qword ptr [0x96d850]
        pc = 0x71656d; continue;
      case 0x71656d:
        R.ftol(); // 71656d: call 0x945640
        R.push((R.eax >>> 0)); // 716572: push eax
        pc = 0x716573; continue;
      case 0x716573:
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 716573: call 0x90cfc0
        R.edx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 716578: movsx edx, bl
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 71657b: add esp, 4
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 71657e: cmp eax, edx
        pc = 0x716580; continue;
      case 0x716580:
        if (!R.cL) { pc = 0x716589; continue; } // 716580: jge 0x716589
        pc = 0x716582; continue;
      case 0x716582:
        R.esi = (R.pop()) | 0; // 716582: pop esi
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 716583: mov al, 1
        R.ebx = (R.pop()) | 0; // 716585: pop ebx
        return R.ret(2); // 716586: ret 8
      case 0x716589:
        R.esi = (R.pop()) | 0; // 716589: pop esi
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 71658a: xor al, al
        R.ebx = (R.pop()) | 0; // 71658c: pop ebx
        return R.ret(2); // 71658d: ret 8
      default: throw new Error(`f_7164b0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
