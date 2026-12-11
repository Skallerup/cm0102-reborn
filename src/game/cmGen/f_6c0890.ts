// 0x6c0890 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 717410=0t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6c0890(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6c0890;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6c0890:
        R.edx = (((R.m.u8(((R.esp + 0x4) | 0) >>> 0)) << 24 >> 24)) | 0; // 6c0890: movsx edx, byte ptr [esp + 4]
        R.push((R.ebx >>> 0)); // 6c0895: push ebx
        R.push((R.esi >>> 0)); // 6c0896: push esi
        R.eax = (((R.edx * 8) | 0)) | 0; // 6c0897: lea eax, [edx*8]
        R.push((R.edi >>> 0)); // 6c089e: push edi
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6c089f: sub eax, edx
        R.edi = ((R.edi & 0xffff0000) | (((R.m.u16(((R.esp + 0x14) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6c08a1: mov di, word ptr [esp + 0x14]
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 6c08a6: shl eax, 5
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6c08a9: sub eax, edx
        R.ebx = (0x14) | 0; // 6c08ab: mov ebx, 0x14
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6c08b0: lea eax, [eax + eax*4]
        R.esi = (((R.ecx + R.eax * 8 + 0x4796) | 0)) | 0; // 6c08b3: lea esi, [ecx + eax*8 + 0x4796]
        pc = 0x6c08ba; continue;
      case 0x6c08ba:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6c08ba: mov al, byte ptr [esi + 0x19]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6c08bd: test al, al
        if (R.cL) { pc = 0x6c0965; continue; } // 6c08bf: jl 0x6c0965
        pc = 0x6c08c5; continue;
      case 0x6c08c5:
        R.ecx = ((R.esi >>> 0)) | 0; // 6c08c5: mov ecx, esi
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6c08c7: call 0x717410
        R.logic(((R.eax >>> 0) & 0xff) & 0x1, 8); // 6c08cc: test al, 1
        if (!R.zf) { pc = 0x6c0965; continue; } // 6c08ce: jne 0x6c0965
        pc = 0x6c08d4; continue;
      case 0x6c08d4:
        R.logic(((R.eax >>> 0) & 0xff) & 0x2, 8); // 6c08d4: test al, 2
        if (R.zf) { pc = 0x6c08eb; continue; } // 6c08d6: je 0x6c08eb
        pc = 0x6c08d8; continue;
      case 0x6c08d8:
        R.ecx = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6c08d8: movsx ecx, di
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 6c08db: mov dword ptr [esp + 0x10], ecx
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 6c08df: fild dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 0.75; // 6c08e3: fmul qword ptr [0x969040]
        pc = 0x6c095c; continue; // 6c08e9: jmp 0x6c095c
      case 0x6c08eb:
        R.logic(((R.eax >>> 0) & 0xff) & 0x4, 8); // 6c08eb: test al, 4
        if (R.zf) { pc = 0x6c0902; continue; } // 6c08ed: je 0x6c0902
        pc = 0x6c08ef; continue;
      case 0x6c08ef:
        R.edx = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6c08ef: movsx edx, di
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edx >>> 0)); // 6c08f2: mov dword ptr [esp + 0x10], edx
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 6c08f6: fild dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 0.75; // 6c08fa: fmul qword ptr [0x969040]
        pc = 0x6c095c; continue; // 6c0900: jmp 0x6c095c
      case 0x6c0902:
        R.logic(((R.eax >>> 0) & 0xff) & 0x8, 8); // 6c0902: test al, 8
        if (R.zf) { pc = 0x6c0919; continue; } // 6c0904: je 0x6c0919
        pc = 0x6c0906; continue;
      case 0x6c0906:
        R.eax = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6c0906: movsx eax, di
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 6c0909: mov dword ptr [esp + 0x10], eax
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 6c090d: fild dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 0.75; // 6c0911: fmul qword ptr [0x969040]
        pc = 0x6c095c; continue; // 6c0917: jmp 0x6c095c
      case 0x6c0919:
        R.logic(((R.eax >>> 0) & 0xff) & 0x10, 8); // 6c0919: test al, 0x10
        if (R.zf) { pc = 0x6c0930; continue; } // 6c091b: je 0x6c0930
        pc = 0x6c091d; continue;
      case 0x6c091d:
        R.ecx = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6c091d: movsx ecx, di
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 6c0920: mov dword ptr [esp + 0x10], ecx
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 6c0924: fild dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 0.75; // 6c0928: fmul qword ptr [0x969040]
        pc = 0x6c095c; continue; // 6c092e: jmp 0x6c095c
      case 0x6c0930:
        R.logic(((R.eax >>> 0) & 0xff) & 0x20, 8); // 6c0930: test al, 0x20
        if (R.zf) { pc = 0x6c0947; continue; } // 6c0932: je 0x6c0947
        pc = 0x6c0934; continue;
      case 0x6c0934:
        R.edx = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6c0934: movsx edx, di
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edx >>> 0)); // 6c0937: mov dword ptr [esp + 0x10], edx
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 6c093b: fild dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 0.75; // 6c093f: fmul qword ptr [0x969040]
        pc = 0x6c095c; continue; // 6c0945: jmp 0x6c095c
      case 0x6c0947:
        R.logic(((R.eax >>> 0) & 0xff) & 0x40, 8); // 6c0947: test al, 0x40
        if (R.zf) { pc = 0x6c0965; continue; } // 6c0949: je 0x6c0965
        pc = 0x6c094b; continue;
      case 0x6c094b:
        R.eax = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6c094b: movsx eax, di
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 6c094e: mov dword ptr [esp + 0x10], eax
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 6c0952: fild dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 1.5; // 6c0956: fmul qword ptr [0x968940]
        pc = 0x6c095c; continue;
      case 0x6c095c:
        R.ftol(); // 6c095c: call 0x945640
        R.m.w16(((R.esi + 0x35) | 0) >>> 0, R.add(R.m.u16(((R.esi + 0x35) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16)); // 6c0961: add word ptr [esi + 0x35], ax
        pc = 0x6c0965; continue;
      case 0x6c0965:
        R.esi = (R.add((R.esi >>> 0), 0x1be, 32)) | 0; // 6c0965: add esi, 0x1be
        R.ebx = (R.incdec((R.ebx >>> 0), -1, 32)) | 0; // 6c096b: dec ebx
        if (!R.zf) { pc = 0x6c08ba; continue; } // 6c096c: jne 0x6c08ba
        pc = 0x6c0972; continue;
      case 0x6c0972:
        R.edi = (R.pop()) | 0; // 6c0972: pop edi
        R.esi = (R.pop()) | 0; // 6c0973: pop esi
        R.ebx = (R.pop()) | 0; // 6c0974: pop ebx
        return R.ret(2); // 6c0975: ret 8
      default: throw new Error(`f_6c0890: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
