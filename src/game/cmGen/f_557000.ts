// 0x557000 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 556d00=2tc, 7e82e0=2tc, 7e91d0=1tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_557000(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x557000;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x557000:
        R.push((R.ebx >>> 0)); // 557000: push ebx
        R.push((R.ebp >>> 0)); // 557001: push ebp
        R.ebx = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 557002: mov ebx, dword ptr [esp + 0xc]
        R.push((R.esi >>> 0)); // 557006: push esi
        R.push((R.edi >>> 0)); // 557007: push edi
        R.esi = ((R.ecx >>> 0)) | 0; // 557008: mov esi, ecx
        R.edi = (((R.m.u8(((R.esp + 0x18) | 0) >>> 0)) << 24 >> 24)) | 0; // 55700a: movsx edi, byte ptr [esp + 0x18]
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 55700f: mov eax, dword ptr [esi]
        R.push(0x0); // 557011: push 0
        R.edi = (R.shl((R.edi >>> 0), 0x2, 32)) | 0; // 557013: shl edi, 2
        R.push((R.ebx >>> 0)); // 557016: push ebx
        R.ecx = (R.m.u32(((R.edi + R.eax) | 0) >>> 0)) | 0; // 557017: mov ecx, dword ptr [edi + eax]
        R.call(0x7e82e0, { n: 2, thisEcx: true, calleeClean: true }); // 55701a: call 0x7e82e0
        R.ebp = ((R.eax >>> 0)) | 0; // 55701f: mov ebp, eax
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 557021: test ebp, ebp
        if (R.zf) { pc = 0x557117; continue; } // 557023: je 0x557117
        pc = 0x557029; continue;
      case 0x557029:
        R.sub(R.m.u16(((R.ebp + 0x6) | 0) >>> 0), 0xffff, 16); // 557029: cmp word ptr [ebp + 6], -1
        if (R.zf) { pc = 0x557117; continue; } // 55702e: je 0x557117
        pc = 0x557034; continue;
      case 0x557034:
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 557034: mov ecx, dword ptr [esi]
        R.push((R.ebx >>> 0)); // 557036: push ebx
        R.ecx = (R.m.u32(((R.edi + R.ecx) | 0) >>> 0)) | 0; // 557037: mov ecx, dword ptr [edi + ecx]
        R.call(0x7e91d0, { n: 1, thisEcx: true, calleeClean: true }); // 55703a: call 0x7e91d0
        R.edi = ((R.edi & 0xffff0000) | (((R.m.u16(((R.ebp + 0x6) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 55703f: mov di, word ptr [ebp + 6]
        R.eax = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 557043: movsx eax, di
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 557046: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 557049: mov eax, dword ptr [esi + 4]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + R.edx * 4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 55704c: mov cl, byte ptr [eax + edx*4]
        R.eax = (((R.eax + R.edx * 4) | 0)) | 0; // 55704f: lea eax, [eax + edx*4]
        R.sub(((R.ecx >>> 0) & 0xff), 0xff, 8); // 557052: cmp cl, 0xff
        if (R.zf) { pc = 0x5570b0; continue; } // 557055: je 0x5570b0
        pc = 0x557057; continue;
      case 0x557057:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x28) | 0) >>> 0)) & 0xff) << 0)) | 0; // 557057: mov dl, byte ptr [esp + 0x28]
        R.sub(((R.edx >>> 0) & 0xff), 0xff, 8); // 55705b: cmp dl, 0xff
        if (R.zf) { pc = 0x557081; continue; } // 55705e: je 0x557081
        pc = 0x557060; continue;
      case 0x557060:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.sub(((R.ecx >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 557060: sub cl, dl
        R.m.w8(((R.eax) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 557062: mov byte ptr [eax], cl
        if (!R.sf) { pc = 0x557117; continue; } // 557064: jns 0x557117
        pc = 0x55706a; continue;
      case 0x55706a:
        R.m.w8(((R.eax) | 0) >>> 0, 0x0); // 55706a: mov byte ptr [eax], 0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.ebp + 0x6) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 55706d: mov cx, word ptr [ebp + 6]
        R.push((R.ecx >>> 0)); // 557071: push ecx
        R.push((R.ebx >>> 0)); // 557072: push ebx
        R.ecx = ((R.esi >>> 0)) | 0; // 557073: mov ecx, esi
        R.call(0x556d00, { n: 2, thisEcx: true, calleeClean: true }); // 557075: call 0x556d00
        R.edi = (R.pop()) | 0; // 55707a: pop edi
        R.esi = (R.pop()) | 0; // 55707b: pop esi
        R.ebp = (R.pop()) | 0; // 55707c: pop ebp
        R.ebx = (R.pop()) | 0; // 55707d: pop ebx
        return R.ret(8); // 55707e: ret 0x20
      case 0x557081:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x1c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 557081: mov dl, byte ptr [esp + 0x1c]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 557085: test dl, dl
        if (R.zf) { pc = 0x55710e; continue; } // 557087: je 0x55710e
        pc = 0x55708d; continue;
      case 0x55708d:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x20) | 0) >>> 0)) & 0xff) << 0)) | 0; // 55708d: mov dl, byte ptr [esp + 0x20]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.sub(((R.ecx >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 557091: sub cl, dl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x1) | 0) >>> 0)) & 0xff) << 0)) | 0; // 557093: mov dl, byte ptr [eax + 1]
        R.sub(((R.ecx >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8); // 557096: cmp cl, dl
        R.m.w8(((R.eax) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 557098: mov byte ptr [eax], cl
        if (!R.cLE) { pc = 0x557117; continue; } // 55709a: jg 0x557117
        pc = 0x55709c; continue;
      case 0x55709c:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.ebp + 0x6) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 55709c: mov dx, word ptr [ebp + 6]
        R.ecx = ((R.esi >>> 0)) | 0; // 5570a0: mov ecx, esi
        R.push((R.edx >>> 0)); // 5570a2: push edx
        R.push((R.ebx >>> 0)); // 5570a3: push ebx
        R.call(0x556d00, { n: 2, thisEcx: true, calleeClean: true }); // 5570a4: call 0x556d00
        R.edi = (R.pop()) | 0; // 5570a9: pop edi
        R.esi = (R.pop()) | 0; // 5570aa: pop esi
        R.ebp = (R.pop()) | 0; // 5570ab: pop ebp
        R.ebx = (R.pop()) | 0; // 5570ac: pop ebx
        return R.ret(8); // 5570ad: ret 0x20
      case 0x5570b0:
        R.sub(R.m.u16(((R.esp + 0x2c) | 0) >>> 0), 0xffff, 16); // 5570b0: cmp word ptr [esp + 0x2c], -1
        if (R.zf) { pc = 0x5570e2; continue; } // 5570b6: je 0x5570e2
        pc = 0x5570b8; continue;
      case 0x5570b8:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x24) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5570b8: mov cx, word ptr [esp + 0x24]
        R.m.w16(((R.eax + 0x2) | 0) >>> 0, R.sub(R.m.u16(((R.eax + 0x2) | 0) >>> 0), ((R.ecx >>> 0) & 0xffff), 16)); // 5570bd: sub word ptr [eax + 2], cx
        R.sub(R.m.u16(((R.eax + 0x2) | 0) >>> 0), 0x0, 16); // 5570c1: cmp word ptr [eax + 2], 0
        if (!R.cLE) { pc = 0x557117; continue; } // 5570c6: jg 0x557117
        pc = 0x5570c8; continue;
      case 0x5570c8:
        R.m.w16(((R.eax + 0x2) | 0) >>> 0, 0x0); // 5570c8: mov word ptr [eax + 2], 0
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.ebp + 0x6) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5570ce: mov dx, word ptr [ebp + 6]
        R.push((R.edx >>> 0)); // 5570d2: push edx
        R.push((R.ebx >>> 0)); // 5570d3: push ebx
        R.ecx = ((R.esi >>> 0)) | 0; // 5570d4: mov ecx, esi
        R.call(0x556d00, { n: 2, thisEcx: true, calleeClean: true }); // 5570d6: call 0x556d00
        R.edi = (R.pop()) | 0; // 5570db: pop edi
        R.esi = (R.pop()) | 0; // 5570dc: pop esi
        R.ebp = (R.pop()) | 0; // 5570dd: pop ebp
        R.ebx = (R.pop()) | 0; // 5570de: pop ebx
        return R.ret(8); // 5570df: ret 0x20
      case 0x5570e2:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x1c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5570e2: mov cl, byte ptr [esp + 0x1c]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 5570e6: test cl, cl
        if (R.zf) { pc = 0x55710e; continue; } // 5570e8: je 0x55710e
        pc = 0x5570ea; continue;
      case 0x5570ea:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x24) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5570ea: mov cx, word ptr [esp + 0x24]
        R.m.w16(((R.eax + 0x2) | 0) >>> 0, R.sub(R.m.u16(((R.eax + 0x2) | 0) >>> 0), ((R.ecx >>> 0) & 0xffff), 16)); // 5570ef: sub word ptr [eax + 2], cx
        R.sub(R.m.u16(((R.eax + 0x2) | 0) >>> 0), 0x0, 16); // 5570f3: cmp word ptr [eax + 2], 0
        if (!R.cLE) { pc = 0x557117; continue; } // 5570f8: jg 0x557117
        pc = 0x5570fa; continue;
      case 0x5570fa:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.ebp + 0x6) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5570fa: mov dx, word ptr [ebp + 6]
        R.ecx = ((R.esi >>> 0)) | 0; // 5570fe: mov ecx, esi
        R.push((R.edx >>> 0)); // 557100: push edx
        R.push((R.ebx >>> 0)); // 557101: push ebx
        R.call(0x556d00, { n: 2, thisEcx: true, calleeClean: true }); // 557102: call 0x556d00
        R.edi = (R.pop()) | 0; // 557107: pop edi
        R.esi = (R.pop()) | 0; // 557108: pop esi
        R.ebp = (R.pop()) | 0; // 557109: pop ebp
        R.ebx = (R.pop()) | 0; // 55710a: pop ebx
        return R.ret(8); // 55710b: ret 0x20
      case 0x55710e:
        R.push((R.edi >>> 0)); // 55710e: push edi
        R.push((R.ebx >>> 0)); // 55710f: push ebx
        R.ecx = ((R.esi >>> 0)) | 0; // 557110: mov ecx, esi
        R.call(0x556d00, { n: 2, thisEcx: true, calleeClean: true }); // 557112: call 0x556d00
        pc = 0x557117; continue;
      case 0x557117:
        R.edi = (R.pop()) | 0; // 557117: pop edi
        R.esi = (R.pop()) | 0; // 557118: pop esi
        R.ebp = (R.pop()) | 0; // 557119: pop ebp
        R.ebx = (R.pop()) | 0; // 55711a: pop ebx
        return R.ret(8); // 55711b: ret 0x20
      default: throw new Error(`f_557000: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
