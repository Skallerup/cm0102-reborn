// 0x8c34e0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4cf560=1tc, 4cf5a0=1tc, 600a50=5, 8c36b0=3tc, 8c44e0=4tc, 8c6ae0=1tc, 8c9390=1tc, 8cb9a0=2tc, 8cfc90=4tc, 8dbef0=1c
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_8c34e0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x8c34e0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x8c34e0:
        R.esp = (R.sub((R.esp >>> 0), 0x8, 32)) | 0; // 8c34e0: sub esp, 8
        R.push((R.ebx >>> 0)); // 8c34e3: push ebx
        R.push((R.ebp >>> 0)); // 8c34e4: push ebp
        R.push((R.esi >>> 0)); // 8c34e5: push esi
        R.esi = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 8c34e6: mov esi, dword ptr [esp + 0x18]
        R.push((R.edi >>> 0)); // 8c34ea: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 8c34eb: mov edi, ecx
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 8c34ed: mov eax, dword ptr [esi + 0xc]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 8c34f0: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 8c34f3: lea eax, [eax + ecx*2]
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8c34f6: mov ecx, dword ptr [0xae1050]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8c34fc: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8c34ff: mov eax, dword ptr [0xae23bc]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 8c3504: lea eax, [eax + edx*2]
        R.push((R.eax >>> 0)); // 8c3507: push eax
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 8c3508: mov dword ptr [esp + 0x18], eax
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 8c350c: call 0x4cf5a0
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8c3511: mov ecx, dword ptr [0xae23b4]
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 8c3517: mov dword ptr [0xae1080], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c351c: test eax, eax
        if (R.zf) { pc = 0x8c353d; continue; } // 8c351e: je 0x8c353d
        pc = 0x8c3520; continue;
      case 0x8c3520:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8c3520: mov dl, byte ptr [eax + 0x35]
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) & 0x3f, 8)) & 0xff) << 0)) | 0; // 8c3523: and dl, 0x3f
        R.sub(((R.edx >>> 0) & 0xff), 0x5, 8); // 8c3526: cmp dl, 5
        if (R.zf) { pc = 0x8c353d; continue; } // 8c3529: je 0x8c353d
        pc = 0x8c352b; continue;
      case 0x8c352b:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 8c352b: mov eax, dword ptr [eax + 4]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 8c352e: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 8c3531: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c3534: add edx, eax
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 8c3536: add eax, ecx
        R.ebx = (((R.eax + R.edx * 4) | 0)) | 0; // 8c3538: lea ebx, [eax + edx*4]
        pc = 0x8c353f; continue; // 8c353b: jmp 0x8c353f
      case 0x8c353d:
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 8c353d: xor ebx, ebx
        pc = 0x8c353f; continue;
      case 0x8c353f:
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 8c353f: mov eax, dword ptr [esi + 8]
        R.push(0x0); // 8c3542: push 0
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c3544: add ecx, eax
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 8c3546: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 8c3549: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c354c: add edx, eax
        R.eax = (((R.esp + 0x14) | 0)) | 0; // 8c354e: lea eax, [esp + 0x14]
        R.push((R.eax >>> 0)); // 8c3552: push eax
        R.ebp = (((R.ecx + R.edx * 4) | 0)) | 0; // 8c3553: lea ebp, [ecx + edx*4]
        R.ecx = ((R.edi >>> 0)) | 0; // 8c3556: mov ecx, edi
        R.push((R.ebp >>> 0)); // 8c3558: push ebp
        R.push((R.esi >>> 0)); // 8c3559: push esi
        R.call(0x8cfc90, { n: 4, thisEcx: true, calleeClean: true }); // 8c355a: call 0x8cfc90
        R.m.w8(((R.esp + 0x1c) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 8c355f: mov byte ptr [esp + 0x1c], al
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 8c3563: mov eax, dword ptr [esp + 0x20]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c3567: test eax, eax
        if (R.zf) { pc = 0x8c3573; continue; } // 8c3569: je 0x8c3573
        pc = 0x8c356b; continue;
      case 0x8c356b:
        R.sub(R.m.u16(((R.esp + 0x10) | 0) >>> 0), 0x9, 16); // 8c356b: cmp word ptr [esp + 0x10], 9
        if (R.zf) { pc = 0x8c35b5; continue; } // 8c3571: je 0x8c35b5
        pc = 0x8c3573; continue;
      case 0x8c3573:
        R.push(0x0); // 8c3573: push 0
        R.push(0x0); // 8c3575: push 0
        R.push(0x1); // 8c3577: push 1
        R.push(0x0); // 8c3579: push 0
        R.push((R.ebp >>> 0)); // 8c357b: push ebp
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 8c357c: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 8c3581: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c3584: test eax, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x1c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8c3586: mov al, byte ptr [esp + 0x1c]
        if (!R.zf) { pc = 0x8c35a5; continue; } // 8c358a: jne 0x8c35a5
        pc = 0x8c358c; continue;
      case 0x8c358c:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 8c358c: cmp al, 1
        if (!R.zf) { pc = 0x8c35a5; continue; } // 8c358e: jne 0x8c35a5
        pc = 0x8c3590; continue;
      case 0x8c3590:
        R.push(0x0); // 8c3590: push 0
        R.push((R.ebp >>> 0)); // 8c3592: push ebp
        R.push((R.esi >>> 0)); // 8c3593: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 8c3594: mov ecx, edi
        R.call(0x8c36b0, { n: 3, thisEcx: true, calleeClean: true }); // 8c3596: call 0x8c36b0
        R.edi = (R.pop()) | 0; // 8c359b: pop edi
        R.esi = (R.pop()) | 0; // 8c359c: pop esi
        R.ebp = (R.pop()) | 0; // 8c359d: pop ebp
        R.ebx = (R.pop()) | 0; // 8c359e: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 8c359f: add esp, 8
        return R.ret(2); // 8c35a2: ret 8
      case 0x8c35a5:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 8c35a5: cmp al, 2
        if (R.zf) { pc = 0x8c3692; continue; } // 8c35a7: je 0x8c3692
        pc = 0x8c35ad; continue;
      case 0x8c35ad:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 8c35ad: cmp al, 1
        if (R.zf) { pc = 0x8c3692; continue; } // 8c35af: je 0x8c3692
        pc = 0x8c35b5; continue;
      case 0x8c35b5:
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 8c35b5: test ebx, ebx
        if (R.zf) { pc = 0x8c3621; continue; } // 8c35b7: je 0x8c3621
        pc = 0x8c35b9; continue;
      case 0x8c35b9:
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 8c35b9: lea ecx, [esp + 0x10]
        R.push(0x0); // 8c35bd: push 0
        R.push((R.ecx >>> 0)); // 8c35bf: push ecx
        R.push((R.ebx >>> 0)); // 8c35c0: push ebx
        R.push((R.esi >>> 0)); // 8c35c1: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 8c35c2: mov ecx, edi
        R.call(0x8cfc90, { n: 4, thisEcx: true, calleeClean: true }); // 8c35c4: call 0x8cfc90
        R.push(0x0); // 8c35c9: push 0
        R.push(0x0); // 8c35cb: push 0
        R.push(0x1); // 8c35cd: push 1
        R.push(0x0); // 8c35cf: push 0
        R.push((R.ebx >>> 0)); // 8c35d1: push ebx
        R.m.w8(((R.esp + 0x30) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 8c35d2: mov byte ptr [esp + 0x30], al
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 8c35d6: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 8c35db: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c35de: test eax, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x1c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8c35e0: mov al, byte ptr [esp + 0x1c]
        if (!R.zf) { pc = 0x8c35ff; continue; } // 8c35e4: jne 0x8c35ff
        pc = 0x8c35e6; continue;
      case 0x8c35e6:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 8c35e6: cmp al, 1
        if (!R.zf) { pc = 0x8c35ff; continue; } // 8c35e8: jne 0x8c35ff
        pc = 0x8c35ea; continue;
      case 0x8c35ea:
        R.push(0x0); // 8c35ea: push 0
        R.push((R.ebx >>> 0)); // 8c35ec: push ebx
        R.push((R.esi >>> 0)); // 8c35ed: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 8c35ee: mov ecx, edi
        R.call(0x8c36b0, { n: 3, thisEcx: true, calleeClean: true }); // 8c35f0: call 0x8c36b0
        R.edi = (R.pop()) | 0; // 8c35f5: pop edi
        R.esi = (R.pop()) | 0; // 8c35f6: pop esi
        R.ebp = (R.pop()) | 0; // 8c35f7: pop ebp
        R.ebx = (R.pop()) | 0; // 8c35f8: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 8c35f9: add esp, 8
        return R.ret(2); // 8c35fc: ret 8
      case 0x8c35ff:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 8c35ff: cmp al, 2
        if (R.zf) { pc = 0x8c3607; continue; } // 8c3601: je 0x8c3607
        pc = 0x8c3603; continue;
      case 0x8c3603:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 8c3603: cmp al, 1
        if (!R.zf) { pc = 0x8c3621; continue; } // 8c3605: jne 0x8c3621
        pc = 0x8c3607; continue;
      case 0x8c3607:
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 8c3607: mov edx, dword ptr [esp + 0x10]
        R.push(0x1); // 8c360b: push 1
        R.push((R.edx >>> 0)); // 8c360d: push edx
        R.push((R.ebx >>> 0)); // 8c360e: push ebx
        R.push((R.esi >>> 0)); // 8c360f: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 8c3610: mov ecx, edi
        R.call(0x8c44e0, { n: 4, thisEcx: true, calleeClean: true }); // 8c3612: call 0x8c44e0
        R.edi = (R.pop()) | 0; // 8c3617: pop edi
        R.esi = (R.pop()) | 0; // 8c3618: pop esi
        R.ebp = (R.pop()) | 0; // 8c3619: pop ebp
        R.ebx = (R.pop()) | 0; // 8c361a: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 8c361b: add esp, 8
        return R.ret(2); // 8c361e: ret 8
      case 0x8c3621:
        R.push((R.esi >>> 0)); // 8c3621: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 8c3622: mov ecx, edi
        R.call(0x8c6ae0, { n: 1, thisEcx: true, calleeClean: true }); // 8c3624: call 0x8c6ae0
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 8c3629: mov eax, dword ptr [esi + 0xc]
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8c362c: mov ecx, dword ptr [0xae1050]
        R.push((R.eax >>> 0)); // 8c3632: push eax
        R.call(0x4cf560, { n: 1, thisEcx: true, calleeClean: true }); // 8c3633: call 0x4cf560
        R.push((R.esi >>> 0)); // 8c3638: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 8c3639: mov ecx, edi
        R.call(0x8dbef0, { n: 1, thisEcx: false, calleeClean: true }); // 8c363b: call 0x8dbef0
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x2f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8c3640: mov al, byte ptr [esi + 0x2f]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 8c3643: test al, al
        if (R.zf) { pc = 0x8c3680; continue; } // 8c3645: je 0x8c3680
        pc = 0x8c3647; continue;
      case 0x8c3647:
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 8c3647: test ebx, ebx
        if (R.zf) { pc = 0x8c3680; continue; } // 8c3649: je 0x8c3680
        pc = 0x8c364b; continue;
      case 0x8c364b:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x30) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8c364b: mov cl, byte ptr [esi + 0x30]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) & 0xf, 8)) & 0xff) << 0)) | 0; // 8c364e: and cl, 0xf
        R.sub(((R.ecx >>> 0) & 0xff), 0x3, 8); // 8c3651: cmp cl, 3
        if (!R.zf) { pc = 0x8c3680; continue; } // 8c3654: jne 0x8c3680
        pc = 0x8c3656; continue;
      case 0x8c3656:
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 8c3656: mov edx, dword ptr [esp + 0x14]
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8c365a: mov ecx, dword ptr [0xae1050]
        R.push((R.edx >>> 0)); // 8c3660: push edx
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 8c3661: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c3666: test eax, eax
        if (R.zf) { pc = 0x8c3680; continue; } // 8c3668: je 0x8c3680
        pc = 0x8c366a; continue;
      case 0x8c366a:
        R.eax = (R.add((R.eax >>> 0), 0x2d, 32)) | 0; // 8c366a: add eax, 0x2d
        R.ecx = ((R.edi >>> 0)) | 0; // 8c366d: mov ecx, edi
        R.push((R.eax >>> 0)); // 8c366f: push eax
        R.push((R.esi >>> 0)); // 8c3670: push esi
        R.call(0x8cb9a0, { n: 2, thisEcx: true, calleeClean: true }); // 8c3671: call 0x8cb9a0
        R.edi = (R.pop()) | 0; // 8c3676: pop edi
        R.esi = (R.pop()) | 0; // 8c3677: pop esi
        R.ebp = (R.pop()) | 0; // 8c3678: pop ebp
        R.ebx = (R.pop()) | 0; // 8c3679: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 8c367a: add esp, 8
        return R.ret(2); // 8c367d: ret 8
      case 0x8c3680:
        R.push((R.esi >>> 0)); // 8c3680: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 8c3681: mov ecx, edi
        R.call(0x8c9390, { n: 1, thisEcx: true, calleeClean: true }); // 8c3683: call 0x8c9390
        R.edi = (R.pop()) | 0; // 8c3688: pop edi
        R.esi = (R.pop()) | 0; // 8c3689: pop esi
        R.ebp = (R.pop()) | 0; // 8c368a: pop ebp
        R.ebx = (R.pop()) | 0; // 8c368b: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 8c368c: add esp, 8
        return R.ret(2); // 8c368f: ret 8
      case 0x8c3692:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 8c3692: mov eax, dword ptr [esp + 0x10]
        R.push(0x1); // 8c3696: push 1
        R.push((R.eax >>> 0)); // 8c3698: push eax
        R.push((R.ebp >>> 0)); // 8c3699: push ebp
        R.push((R.esi >>> 0)); // 8c369a: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 8c369b: mov ecx, edi
        R.call(0x8c44e0, { n: 4, thisEcx: true, calleeClean: true }); // 8c369d: call 0x8c44e0
        R.edi = (R.pop()) | 0; // 8c36a2: pop edi
        R.esi = (R.pop()) | 0; // 8c36a3: pop esi
        R.ebp = (R.pop()) | 0; // 8c36a4: pop ebp
        R.ebx = (R.pop()) | 0; // 8c36a5: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 8c36a6: add esp, 8
        return R.ret(2); // 8c36a9: ret 8
      default: throw new Error(`f_8c34e0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
