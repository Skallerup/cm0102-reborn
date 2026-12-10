// 0x8ced40 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 600a50=5
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_8ced40(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x8ced40;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x8ced40:
        R.push((R.ebx >>> 0)); // 8ced40: push ebx
        R.ebx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 8ced41: mov ebx, dword ptr [esp + 8]
        R.push((R.ebp >>> 0)); // 8ced45: push ebp
        R.push((R.esi >>> 0)); // 8ced46: push esi
        R.edx = (R.m.u32(((R.ebx + 0x53) | 0) >>> 0)) | 0; // 8ced47: mov edx, dword ptr [ebx + 0x53]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 8ced4a: xor al, al
        R.push((R.edi >>> 0)); // 8ced4c: push edi
        R.ecx = (R.add((R.ecx >>> 0), 0x8ac, 32)) | 0; // 8ced4d: add ecx, 0x8ac
        pc = 0x8ced53; continue;
      case 0x8ced53:
        R.esi = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 8ced53: mov esi, dword ptr [ecx]
        R.sub(R.m.u32(((R.esi + 0xa) | 0) >>> 0), (R.edx >>> 0), 32); // 8ced55: cmp dword ptr [esi + 0xa], edx
        if (R.zf) { pc = 0x8cedfc; continue; } // 8ced58: je 0x8cedfc
        pc = 0x8ced5e; continue;
      case 0x8ced5e:
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 8ced5e: inc al
        R.ecx = (R.add((R.ecx >>> 0), 0x4, 32)) | 0; // 8ced60: add ecx, 4
        R.sub(((R.eax >>> 0) & 0xff), 0x1c, 8); // 8ced63: cmp al, 0x1c
        if (R.cL) { pc = 0x8ced53; continue; } // 8ced65: jl 0x8ced53
        pc = 0x8ced67; continue;
      case 0x8ced67:
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 8ced67: xor edi, edi
        pc = 0x8ced69; continue;
      case 0x8ced69:
        R.ebp = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 8ced69: mov ebp, dword ptr [esp + 0x28]
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 8ced6d: test ebp, ebp
        if (R.zf) { pc = 0x8ced77; continue; } // 8ced6f: je 0x8ced77
        pc = 0x8ced71; continue;
      case 0x8ced71:
        R.m.w16(((R.ebp) | 0) >>> 0, 0x0); // 8ced71: mov word ptr [ebp], 0
        pc = 0x8ced77; continue;
      case 0x8ced77:
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 8ced77: test edi, edi
        if (R.zf) { pc = 0x8cee5a; continue; } // 8ced79: je 0x8cee5a
        pc = 0x8ced7f; continue;
      case 0x8ced7f:
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 8ced7f: mov edx, dword ptr [esp + 0x18]
        R.esi = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 8ced83: mov esi, dword ptr [esp + 0x1c]
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 8ced87: mov eax, dword ptr [edi]
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 8ced89: lea ecx, [esp + 0x14]
        R.push((R.ecx >>> 0)); // 8ced8d: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 8ced8e: mov ecx, dword ptr [esp + 0x24]
        R.push((R.edx >>> 0)); // 8ced92: push edx
        R.push((R.ecx >>> 0)); // 8ced93: push ecx
        R.push((R.esi >>> 0)); // 8ced94: push esi
        R.push((R.ebx >>> 0)); // 8ced95: push ebx
        R.ecx = ((R.edi >>> 0)) | 0; // 8ced96: mov ecx, edi
        R.callInd(R.m.u32(((R.eax + 0x10) | 0) >>> 0)); // 8ced98: call dword ptr [eax + 0x10]
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 8ced9b: test ebp, ebp
        if (R.zf) { pc = 0x8ceda8; continue; } // 8ced9d: je 0x8ceda8
        pc = 0x8ced9f; continue;
      case 0x8ced9f:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x14) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 8ced9f: mov dx, word ptr [esp + 0x14]
        R.m.w16(((R.ebp) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 8ceda4: mov word ptr [ebp], dx
        pc = 0x8ceda8; continue;
      case 0x8ceda8:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8ceda8: test eax, eax
        if (!R.zf) { pc = 0x8cee5f; continue; } // 8cedaa: jne 0x8cee5f
        pc = 0x8cedb0; continue;
      case 0x8cedb0:
        R.ecx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 8cedb0: mov ecx, dword ptr [esp + 0x24]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 8cedb4: test ecx, ecx
        if (R.zf) { pc = 0x8cee5f; continue; } // 8cedb6: je 0x8cee5f
        pc = 0x8cedbc; continue;
      case 0x8cedbc:
        R.push((R.eax >>> 0)); // 8cedbc: push eax
        R.push((R.eax >>> 0)); // 8cedbd: push eax
        R.push(0x1); // 8cedbe: push 1
        R.push((R.eax >>> 0)); // 8cedc0: push eax
        R.push((R.ebx >>> 0)); // 8cedc1: push ebx
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 8cedc2: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 8cedc7: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8cedca: test eax, eax
        if (R.zf) { pc = 0x8cee44; continue; } // 8cedcc: je 0x8cee44
        pc = 0x8cedce; continue;
      case 0x8cedce:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x14) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 8cedce: mov ax, word ptr [esp + 0x14]
        R.sub(((R.eax >>> 0) & 0xffff), 0x14, 16); // 8cedd3: cmp ax, 0x14
        if (R.zf) { pc = 0x8cee03; continue; } // 8cedd7: je 0x8cee03
        pc = 0x8cedd9; continue;
      case 0x8cedd9:
        R.sub(((R.eax >>> 0) & 0xffff), 0x15, 16); // 8cedd9: cmp ax, 0x15
        if (R.zf) { pc = 0x8cee03; continue; } // 8ceddd: je 0x8cee03
        pc = 0x8ceddf; continue;
      case 0x8ceddf:
        R.sub(((R.eax >>> 0) & 0xffff), 0x1f, 16); // 8ceddf: cmp ax, 0x1f
        if (R.zf) { pc = 0x8cee03; continue; } // 8cede3: je 0x8cee03
        pc = 0x8cede5; continue;
      case 0x8cede5:
        R.sub(((R.eax >>> 0) & 0xffff), 0x11, 16); // 8cede5: cmp ax, 0x11
        if (R.zf) { pc = 0x8cee03; continue; } // 8cede9: je 0x8cee03
        pc = 0x8cedeb; continue;
      case 0x8cedeb:
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 8cedeb: test ebp, ebp
        if (R.zf) { pc = 0x8cedf3; continue; } // 8ceded: je 0x8cedf3
        pc = 0x8cedef; continue;
      case 0x8cedef:
        R.m.w16(((R.ebp) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 8cedef: mov word ptr [ebp], ax
        pc = 0x8cedf3; continue;
      case 0x8cedf3:
        R.edi = (R.pop()) | 0; // 8cedf3: pop edi
        R.esi = (R.pop()) | 0; // 8cedf4: pop esi
        R.ebp = (R.pop()) | 0; // 8cedf5: pop ebp
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8cedf6: xor eax, eax
        R.ebx = (R.pop()) | 0; // 8cedf8: pop ebx
        return R.ret(6); // 8cedf9: ret 0x18
      case 0x8cedfc:
        R.edi = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 8cedfc: mov edi, dword ptr [ecx]
        pc = 0x8ced69; continue; // 8cedfe: jmp 0x8ced69
      case 0x8cee03:
        R.eax = (R.m.u32(((R.ebx + 0x53) | 0) >>> 0)) | 0; // 8cee03: mov eax, dword ptr [ebx + 0x53]
        R.ebp = (R.m.u32(((R.esi + 0x1a) | 0) >>> 0)) | 0; // 8cee06: mov ebp, dword ptr [esi + 0x1a]
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 8cee09: mov ecx, dword ptr [esp + 0x18]
        R.m.w32(((R.esi + 0x1a) | 0) >>> 0, (R.eax >>> 0)); // 8cee0d: mov dword ptr [esi + 0x1a], eax
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 8cee10: mov edx, dword ptr [edi]
        R.eax = (((R.esp + 0x14) | 0)) | 0; // 8cee12: lea eax, [esp + 0x14]
        R.push((R.eax >>> 0)); // 8cee16: push eax
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 8cee17: mov eax, dword ptr [esp + 0x24]
        R.push((R.ecx >>> 0)); // 8cee1b: push ecx
        R.push((R.eax >>> 0)); // 8cee1c: push eax
        R.push((R.esi >>> 0)); // 8cee1d: push esi
        R.push((R.ebx >>> 0)); // 8cee1e: push ebx
        R.ecx = ((R.edi >>> 0)) | 0; // 8cee1f: mov ecx, edi
        R.callInd(R.m.u32(((R.edx + 0x10) | 0) >>> 0)); // 8cee21: call dword ptr [edx + 0x10]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8cee24: test eax, eax
        R.m.w32(((R.esi + 0x1a) | 0) >>> 0, (R.ebp >>> 0)); // 8cee26: mov dword ptr [esi + 0x1a], ebp
        if (!R.zf) { pc = 0x8cee5a; continue; } // 8cee29: jne 0x8cee5a
        pc = 0x8cee2b; continue;
      case 0x8cee2b:
        R.eax = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 8cee2b: mov eax, dword ptr [esp + 0x28]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8cee2f: test eax, eax
        if (R.zf) { pc = 0x8cee3b; continue; } // 8cee31: je 0x8cee3b
        pc = 0x8cee33; continue;
      case 0x8cee33:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x14) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 8cee33: mov cx, word ptr [esp + 0x14]
        R.m.w16(((R.eax) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 8cee38: mov word ptr [eax], cx
        pc = 0x8cee3b; continue;
      case 0x8cee3b:
        R.edi = (R.pop()) | 0; // 8cee3b: pop edi
        R.esi = (R.pop()) | 0; // 8cee3c: pop esi
        R.ebp = (R.pop()) | 0; // 8cee3d: pop ebp
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8cee3e: xor eax, eax
        R.ebx = (R.pop()) | 0; // 8cee40: pop ebx
        return R.ret(6); // 8cee41: ret 0x18
      case 0x8cee44:
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 8cee44: test ebp, ebp
        if (R.zf) { pc = 0x8cee51; continue; } // 8cee46: je 0x8cee51
        pc = 0x8cee48; continue;
      case 0x8cee48:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x14) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 8cee48: mov dx, word ptr [esp + 0x14]
        R.m.w16(((R.ebp) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 8cee4d: mov word ptr [ebp], dx
        pc = 0x8cee51; continue;
      case 0x8cee51:
        R.edi = (R.pop()) | 0; // 8cee51: pop edi
        R.esi = (R.pop()) | 0; // 8cee52: pop esi
        R.ebp = (R.pop()) | 0; // 8cee53: pop ebp
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8cee54: xor eax, eax
        R.ebx = (R.pop()) | 0; // 8cee56: pop ebx
        return R.ret(6); // 8cee57: ret 0x18
      case 0x8cee5a:
        R.eax = (0x1) | 0; // 8cee5a: mov eax, 1
        pc = 0x8cee5f; continue;
      case 0x8cee5f:
        R.edi = (R.pop()) | 0; // 8cee5f: pop edi
        R.esi = (R.pop()) | 0; // 8cee60: pop esi
        R.ebp = (R.pop()) | 0; // 8cee61: pop ebp
        R.ebx = (R.pop()) | 0; // 8cee62: pop ebx
        return R.ret(6); // 8cee63: ret 0x18
      default: throw new Error(`f_8ced40: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
