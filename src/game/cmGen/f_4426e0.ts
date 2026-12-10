// 0x4426e0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_4426e0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x4426e0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x4426e0:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0xc) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4426e0: mov al, byte ptr [esp + 0xc]
        R.esp = (R.sub((R.esp >>> 0), 0x18, 32)) | 0; // 4426e4: sub esp, 0x18
        R.logic(((R.eax >>> 0) & 0xff) & 0x4, 8); // 4426e7: test al, 4
        if (R.zf) { pc = 0x442855; continue; } // 4426e9: je 0x442855
        pc = 0x4426ef; continue;
      case 0x4426ef:
        R.fpush(R.i64(((R.esp + 0x1c) | 0))); // 4426ef: fild qword ptr [esp + 0x1c]
        R.fpush(R.f64(((0xad9cc0) | 0))); // 4426f3: fld qword ptr [0xad9cc0]
        R.st[0] = R.st[0] * 10000.0; // 4426f9: fmul qword ptr [0x968910]
        R.m.wf64(((R.esp + 0x8) | 0) >>> 0, R.st[0]); R.fpop(); // 4426ff: fstp qword ptr [esp + 8]
        R.fcom(R.st[0], R.f64(((R.esp + 0x8) | 0))); // 442703: fcom qword ptr [esp + 8]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 442707: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 442709: test ah, 0x41
        if (R.zf) { pc = 0x442725; continue; } // 44270c: je 0x442725
        pc = 0x44270e; continue;
      case 0x44270e:
        R.fpop(); // 44270e: fstp st(0)
        R.fpush(R.f64(((0xad9cc0) | 0))); // 442710: fld qword ptr [0xad9cc0]
        R.st[0] = R.st[0] * 1000.0; // 442716: fmul qword ptr [0x968908]
        R.ftol(); // 44271c: call 0x945640
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 442721: add esp, 0x18
        return R.ret(0); // 442724: ret 
      case 0x442725:
        R.fpush(R.f64(((0xad9cc0) | 0))); // 442725: fld qword ptr [0xad9cc0]
        R.st[0] = R.st[0] * 30000.0; // 44272b: fmul qword ptr [0x968900]
        R.fpush(R.st[1]); // 442731: fld st(1)
        R.fcom(R.st[0], R.st[1]); R.fpop(); R.fpop(); // 442733: fcompp 
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 442735: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 442737: test ah, 0x41
        if (R.zf) { pc = 0x442753; continue; } // 44273a: je 0x442753
        pc = 0x44273c; continue;
      case 0x44273c:
        R.fpop(); // 44273c: fstp st(0)
        R.fpush(R.f64(((0xad9cc0) | 0))); // 44273e: fld qword ptr [0xad9cc0]
        R.st[0] = R.st[0] * 2000.0; // 442744: fmul qword ptr [0x9688f8]
        R.ftol(); // 44274a: call 0x945640
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 44274f: add esp, 0x18
        return R.ret(0); // 442752: ret 
      case 0x442753:
        R.fpush(R.f64(((0xad9cc0) | 0))); // 442753: fld qword ptr [0xad9cc0]
        R.st[0] = R.st[0] * 100000.0; // 442759: fmul qword ptr [0x9688f0]
        R.m.wf64(((R.esp + 0x1c) | 0) >>> 0, R.st[0]); R.fpop(); // 44275f: fstp qword ptr [esp + 0x1c]
        R.fcom(R.st[0], R.f64(((R.esp + 0x1c) | 0))); // 442763: fcom qword ptr [esp + 0x1c]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 442767: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 442769: test ah, 0x41
        if (R.zf) { pc = 0x442785; continue; } // 44276c: je 0x442785
        pc = 0x44276e; continue;
      case 0x44276e:
        R.fpop(); // 44276e: fstp st(0)
        R.fpush(R.f64(((0xad9cc0) | 0))); // 442770: fld qword ptr [0xad9cc0]
        R.st[0] = R.st[0] * 5000.0; // 442776: fmul qword ptr [0x9688e8]
        R.ftol(); // 44277c: call 0x945640
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 442781: add esp, 0x18
        return R.ret(0); // 442784: ret 
      case 0x442785:
        R.fpush(R.f64(((0xad9cc0) | 0))); // 442785: fld qword ptr [0xad9cc0]
        R.st[0] = R.st[0] * 250000.0; // 44278b: fmul qword ptr [0x9688e0]
        R.m.wf64(((R.esp) | 0) >>> 0, R.st[0]); R.fpop(); // 442791: fstp qword ptr [esp]
        R.fcom(R.st[0], R.f64(((R.esp) | 0))); // 442795: fcom qword ptr [esp]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 442799: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 44279b: test ah, 0x41
        if (R.zf) { pc = 0x4427af; continue; } // 44279e: je 0x4427af
        pc = 0x4427a0; continue;
      case 0x4427a0:
        R.fpop(); // 4427a0: fstp st(0)
        R.fpush(R.f64(((R.esp + 0x8) | 0))); // 4427a2: fld qword ptr [esp + 8]
        R.ftol(); // 4427a6: call 0x945640
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 4427ab: add esp, 0x18
        return R.ret(0); // 4427ae: ret 
      case 0x4427af:
        R.fpush(R.f64(((0xad9cc0) | 0))); // 4427af: fld qword ptr [0xad9cc0]
        R.st[0] = R.st[0] * 1000000.0; // 4427b5: fmul qword ptr [0x9688d8]
        R.m.wf64(((R.esp + 0x8) | 0) >>> 0, R.st[0]); R.fpop(); // 4427bb: fstp qword ptr [esp + 8]
        R.fcom(R.st[0], R.f64(((R.esp + 0x8) | 0))); // 4427bf: fcom qword ptr [esp + 8]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 4427c3: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 4427c5: test ah, 0x41
        if (R.zf) { pc = 0x4427e1; continue; } // 4427c8: je 0x4427e1
        pc = 0x4427ca; continue;
      case 0x4427ca:
        R.fpop(); // 4427ca: fstp st(0)
        R.fpush(R.f64(((0xad9cc0) | 0))); // 4427cc: fld qword ptr [0xad9cc0]
        R.st[0] = R.st[0] * 25000.0; // 4427d2: fmul qword ptr [0x9688d0]
        R.ftol(); // 4427d8: call 0x945640
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 4427dd: add esp, 0x18
        return R.ret(0); // 4427e0: ret 
      case 0x4427e1:
        R.fpush(R.f64(((0xad9cc0) | 0))); // 4427e1: fld qword ptr [0xad9cc0]
        R.st[0] = R.st[0] * 5000000.0; // 4427e7: fmul qword ptr [0x9688c8]
        R.fpush(R.st[1]); // 4427ed: fld st(1)
        R.fcom(R.st[0], R.st[1]); R.fpop(); R.fpop(); // 4427ef: fcompp 
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 4427f1: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 4427f3: test ah, 0x41
        if (R.zf) { pc = 0x442807; continue; } // 4427f6: je 0x442807
        pc = 0x4427f8; continue;
      case 0x4427f8:
        R.fpop(); // 4427f8: fstp st(0)
        R.fpush(R.f64(((R.esp + 0x1c) | 0))); // 4427fa: fld qword ptr [esp + 0x1c]
        R.ftol(); // 4427fe: call 0x945640
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 442803: add esp, 0x18
        return R.ret(0); // 442806: ret 
      case 0x442807:
        R.fpush(R.f64(((0xad9cc0) | 0))); // 442807: fld qword ptr [0xad9cc0]
        R.st[0] = R.st[0] * 20000000.0; // 44280d: fmul qword ptr [0x9688c0]
        R.fpush(R.st[1]); // 442813: fld st(1)
        R.fcom(R.st[0], R.st[1]); R.fpop(); R.fpop(); // 442815: fcompp 
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 442817: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 442819: test ah, 0x41
        if (R.zf) { pc = 0x44282d; continue; } // 44281c: je 0x44282d
        pc = 0x44281e; continue;
      case 0x44281e:
        R.fpop(); // 44281e: fstp st(0)
        R.fpush(R.f64(((R.esp) | 0))); // 442820: fld qword ptr [esp]
        R.ftol(); // 442824: call 0x945640
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 442829: add esp, 0x18
        return R.ret(0); // 44282c: ret 
      case 0x44282d:
        R.fpush(R.f64(((0xad9cc0) | 0))); // 44282d: fld qword ptr [0xad9cc0]
        R.st[0] = R.st[0] * 50000000.0; // 442833: fmul qword ptr [0x9688b8]
        { const t = R.st[0]; R.st[0] = R.st[1]; R.st[1] = t; } // 442839: fxch st(1)
        R.fcom(R.st[0], R.st[1]); R.fpop(); R.fpop(); // 44283b: fcompp 
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 44283d: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 44283f: test ah, 0x41
        if (!R.zf) { pc = 0x442a8a; continue; } // 442842: jne 0x442a8a
        pc = 0x442848; continue;
      case 0x442848:
        R.fpush(R.f64(((R.esp + 0x8) | 0))); // 442848: fld qword ptr [esp + 8]
        R.ftol(); // 44284c: call 0x945640
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 442851: add esp, 0x18
        return R.ret(0); // 442854: ret 
      case 0x442855:
        R.logic(((R.eax >>> 0) & 0xff) & 0x8, 8); // 442855: test al, 8
        if (R.zf) { pc = 0x442a9f; continue; } // 442857: je 0x442a9f
        pc = 0x44285d; continue;
      case 0x44285d:
        R.fpush(R.i64(((R.esp + 0x1c) | 0))); // 44285d: fild qword ptr [esp + 0x1c]
        R.fpush(R.f64(((0xad9cc0) | 0))); // 442861: fld qword ptr [0xad9cc0]
        R.st[0] = R.st[0] * 10.0; // 442867: fmul qword ptr [0x9688b0]
        R.m.wf64(((R.esp + 0x1c) | 0) >>> 0, R.st[0]); R.fpop(); // 44286d: fstp qword ptr [esp + 0x1c]
        R.fcom(R.st[0], R.f64(((R.esp + 0x1c) | 0))); // 442871: fcom qword ptr [esp + 0x1c]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 442875: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 442877: test ah, 0x41
        if (R.zf) { pc = 0x44288d; continue; } // 44287a: je 0x44288d
        pc = 0x44287c; continue;
      case 0x44287c:
        R.fpop(); // 44287c: fstp st(0)
        R.fpush(R.f64(((0xad9cc0) | 0))); // 44287e: fld qword ptr [0xad9cc0]
        R.ftol(); // 442884: call 0x945640
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 442889: add esp, 0x18
        return R.ret(0); // 44288c: ret 
      case 0x44288d:
        R.fpush(R.f64(((0xad9cc0) | 0))); // 44288d: fld qword ptr [0xad9cc0]
        R.st[0] = R.st[0] * 100.0; // 442893: fmul qword ptr [0x9688a8]
        R.m.wf64(((R.esp + 0x8) | 0) >>> 0, R.st[0]); R.fpop(); // 442899: fstp qword ptr [esp + 8]
        R.fcom(R.st[0], R.f64(((R.esp + 0x8) | 0))); // 44289d: fcom qword ptr [esp + 8]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 4428a1: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 4428a3: test ah, 0x41
        if (R.zf) { pc = 0x4428bf; continue; } // 4428a6: je 0x4428bf
        pc = 0x4428a8; continue;
      case 0x4428a8:
        R.fpop(); // 4428a8: fstp st(0)
        R.fpush(R.f64(((0xad9cc0) | 0))); // 4428aa: fld qword ptr [0xad9cc0]
        R.st[0] = R.st[0] * 5.0; // 4428b0: fmul qword ptr [0x9688a0]
        R.ftol(); // 4428b6: call 0x945640
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 4428bb: add esp, 0x18
        return R.ret(0); // 4428be: ret 
      case 0x4428bf:
        R.fpush(R.f64(((0xad9cc0) | 0))); // 4428bf: fld qword ptr [0xad9cc0]
        R.st[0] = R.st[0] * 250.0; // 4428c5: fmul qword ptr [0x968898]
        R.m.wf64(((R.esp) | 0) >>> 0, R.st[0]); R.fpop(); // 4428cb: fstp qword ptr [esp]
        R.fcom(R.st[0], R.f64(((R.esp) | 0))); // 4428cf: fcom qword ptr [esp]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 4428d3: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 4428d5: test ah, 0x41
        if (R.zf) { pc = 0x4428e9; continue; } // 4428d8: je 0x4428e9
        pc = 0x4428da; continue;
      case 0x4428da:
        R.fpop(); // 4428da: fstp st(0)
        R.fpush(R.f64(((R.esp + 0x1c) | 0))); // 4428dc: fld qword ptr [esp + 0x1c]
        R.ftol(); // 4428e0: call 0x945640
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 4428e5: add esp, 0x18
        return R.ret(0); // 4428e8: ret 
      case 0x4428e9:
        R.fpush(R.f64(((0xad9cc0) | 0))); // 4428e9: fld qword ptr [0xad9cc0]
        R.st[0] = R.st[0] * 1000.0; // 4428ef: fmul qword ptr [0x968908]
        R.fpush(R.st[1]); // 4428f5: fld st(1)
        R.fcom(R.st[0], R.st[1]); R.fpop(); R.fpop(); // 4428f7: fcompp 
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 4428f9: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 4428fb: test ah, 0x41
        if (R.zf) { pc = 0x442917; continue; } // 4428fe: je 0x442917
        pc = 0x442900; continue;
      case 0x442900:
        R.fpop(); // 442900: fstp st(0)
        R.fpush(R.f64(((0xad9cc0) | 0))); // 442902: fld qword ptr [0xad9cc0]
        R.st[0] = R.st[0] * 25.0; // 442908: fmul qword ptr [0x968890]
        R.ftol(); // 44290e: call 0x945640
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 442913: add esp, 0x18
        return R.ret(0); // 442916: ret 
      case 0x442917:
        R.fpush(R.f64(((0xad9cc0) | 0))); // 442917: fld qword ptr [0xad9cc0]
        R.st[0] = R.st[0] * 5000.0; // 44291d: fmul qword ptr [0x9688e8]
        R.m.wf64(((R.esp + 0x10) | 0) >>> 0, R.st[0]); R.fpop(); // 442923: fstp qword ptr [esp + 0x10]
        R.fcom(R.st[0], R.f64(((R.esp + 0x10) | 0))); // 442927: fcom qword ptr [esp + 0x10]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 44292b: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 44292d: test ah, 0x41
        if (R.zf) { pc = 0x442941; continue; } // 442930: je 0x442941
        pc = 0x442932; continue;
      case 0x442932:
        R.fpop(); // 442932: fstp st(0)
        R.fpush(R.f64(((R.esp + 0x8) | 0))); // 442934: fld qword ptr [esp + 8]
        R.ftol(); // 442938: call 0x945640
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 44293d: add esp, 0x18
        return R.ret(0); // 442940: ret 
      case 0x442941:
        R.fpush(R.f64(((0xad9cc0) | 0))); // 442941: fld qword ptr [0xad9cc0]
        R.st[0] = R.st[0] * 20000.0; // 442947: fmul qword ptr [0x968888]
        R.fpush(R.st[1]); // 44294d: fld st(1)
        R.fcom(R.st[0], R.st[1]); R.fpop(); R.fpop(); // 44294f: fcompp 
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 442951: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 442953: test ah, 0x41
        if (R.zf) { pc = 0x442967; continue; } // 442956: je 0x442967
        pc = 0x442958; continue;
      case 0x442958:
        R.fpop(); // 442958: fstp st(0)
        R.fpush(R.f64(((R.esp) | 0))); // 44295a: fld qword ptr [esp]
        R.ftol(); // 44295e: call 0x945640
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 442963: add esp, 0x18
        return R.ret(0); // 442966: ret 
      case 0x442967:
        R.fpush(R.f64(((0xad9cc0) | 0))); // 442967: fld qword ptr [0xad9cc0]
        R.st[0] = R.st[0] * 50000.0; // 44296d: fmul qword ptr [0x968880]
        R.fpush(R.st[1]); // 442973: fld st(1)
        R.fcom(R.st[0], R.st[1]); R.fpop(); R.fpop(); // 442975: fcompp 
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 442977: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 442979: test ah, 0x41
        if (R.zf) { pc = 0x442995; continue; } // 44297c: je 0x442995
        pc = 0x44297e; continue;
      case 0x44297e:
        R.fpop(); // 44297e: fstp st(0)
        R.fpush(R.f64(((0xad9cc0) | 0))); // 442980: fld qword ptr [0xad9cc0]
        R.st[0] = R.st[0] * 500.0; // 442986: fmul qword ptr [0x968878]
        R.ftol(); // 44298c: call 0x945640
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 442991: add esp, 0x18
        return R.ret(0); // 442994: ret 
      case 0x442995:
        R.fpush(R.f64(((0xad9cc0) | 0))); // 442995: fld qword ptr [0xad9cc0]
        R.st[0] = R.st[0] * 100000.0; // 44299b: fmul qword ptr [0x9688f0]
        R.m.wf64(((R.esp + 0x1c) | 0) >>> 0, R.st[0]); R.fpop(); // 4429a1: fstp qword ptr [esp + 0x1c]
        R.fcom(R.st[0], R.f64(((R.esp + 0x1c) | 0))); // 4429a5: fcom qword ptr [esp + 0x1c]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 4429a9: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 4429ab: test ah, 0x41
        if (R.zf) { pc = 0x4429bf; continue; } // 4429ae: je 0x4429bf
        pc = 0x4429b0; continue;
      case 0x4429b0:
        R.fpop(); // 4429b0: fstp st(0)
        R.fpush(R.f64(((R.esp + 0x10) | 0))); // 4429b2: fld qword ptr [esp + 0x10]
        R.ftol(); // 4429b6: call 0x945640
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 4429bb: add esp, 0x18
        return R.ret(0); // 4429be: ret 
      case 0x4429bf:
        R.fpush(R.f64(((0xad9cc0) | 0))); // 4429bf: fld qword ptr [0xad9cc0]
        R.st[0] = R.st[0] * 250000.0; // 4429c5: fmul qword ptr [0x9688e0]
        R.m.wf64(((R.esp) | 0) >>> 0, R.st[0]); R.fpop(); // 4429cb: fstp qword ptr [esp]
        R.fcom(R.st[0], R.f64(((R.esp) | 0))); // 4429cf: fcom qword ptr [esp]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 4429d3: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 4429d5: test ah, 0x41
        if (R.zf) { pc = 0x4429f1; continue; } // 4429d8: je 0x4429f1
        pc = 0x4429da; continue;
      case 0x4429da:
        R.fpop(); // 4429da: fstp st(0)
        R.fpush(R.f64(((0xad9cc0) | 0))); // 4429dc: fld qword ptr [0xad9cc0]
        R.st[0] = R.st[0] * 10000.0; // 4429e2: fmul qword ptr [0x968910]
        R.ftol(); // 4429e8: call 0x945640
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 4429ed: add esp, 0x18
        return R.ret(0); // 4429f0: ret 
      case 0x4429f1:
        R.fpush(R.f64(((0xad9cc0) | 0))); // 4429f1: fld qword ptr [0xad9cc0]
        R.st[0] = R.st[0] * 1000000.0; // 4429f7: fmul qword ptr [0x9688d8]
        R.m.wf64(((R.esp + 0x8) | 0) >>> 0, R.st[0]); R.fpop(); // 4429fd: fstp qword ptr [esp + 8]
        R.fcom(R.st[0], R.f64(((R.esp + 0x8) | 0))); // 442a01: fcom qword ptr [esp + 8]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 442a05: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 442a07: test ah, 0x41
        if (R.zf) { pc = 0x442a23; continue; } // 442a0a: je 0x442a23
        pc = 0x442a0c; continue;
      case 0x442a0c:
        R.fpop(); // 442a0c: fstp st(0)
        R.fpush(R.f64(((0xad9cc0) | 0))); // 442a0e: fld qword ptr [0xad9cc0]
        R.st[0] = R.st[0] * 25000.0; // 442a14: fmul qword ptr [0x9688d0]
        R.ftol(); // 442a1a: call 0x945640
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 442a1f: add esp, 0x18
        return R.ret(0); // 442a22: ret 
      case 0x442a23:
        R.fpush(R.f64(((0xad9cc0) | 0))); // 442a23: fld qword ptr [0xad9cc0]
        R.st[0] = R.st[0] * 5000000.0; // 442a29: fmul qword ptr [0x9688c8]
        R.fpush(R.st[1]); // 442a2f: fld st(1)
        R.fcom(R.st[0], R.st[1]); R.fpop(); R.fpop(); // 442a31: fcompp 
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 442a33: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 442a35: test ah, 0x41
        if (R.zf) { pc = 0x442a49; continue; } // 442a38: je 0x442a49
        pc = 0x442a3a; continue;
      case 0x442a3a:
        R.fpop(); // 442a3a: fstp st(0)
        R.fpush(R.f64(((R.esp + 0x1c) | 0))); // 442a3c: fld qword ptr [esp + 0x1c]
        R.ftol(); // 442a40: call 0x945640
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 442a45: add esp, 0x18
        return R.ret(0); // 442a48: ret 
      case 0x442a49:
        R.fpush(R.f64(((0xad9cc0) | 0))); // 442a49: fld qword ptr [0xad9cc0]
        R.st[0] = R.st[0] * 20000000.0; // 442a4f: fmul qword ptr [0x9688c0]
        R.fpush(R.st[1]); // 442a55: fld st(1)
        R.fcom(R.st[0], R.st[1]); R.fpop(); R.fpop(); // 442a57: fcompp 
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 442a59: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 442a5b: test ah, 0x41
        if (R.zf) { pc = 0x442a6f; continue; } // 442a5e: je 0x442a6f
        pc = 0x442a60; continue;
      case 0x442a60:
        R.fpop(); // 442a60: fstp st(0)
        R.fpush(R.f64(((R.esp) | 0))); // 442a62: fld qword ptr [esp]
        R.ftol(); // 442a66: call 0x945640
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 442a6b: add esp, 0x18
        return R.ret(0); // 442a6e: ret 
      case 0x442a6f:
        R.fpush(R.f64(((0xad9cc0) | 0))); // 442a6f: fld qword ptr [0xad9cc0]
        R.st[0] = R.st[0] * 50000000.0; // 442a75: fmul qword ptr [0x9688b8]
        { const t = R.st[0]; R.st[0] = R.st[1]; R.st[1] = t; } // 442a7b: fxch st(1)
        R.fcom(R.st[0], R.st[1]); R.fpop(); R.fpop(); // 442a7d: fcompp 
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 442a7f: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 442a81: test ah, 0x41
        if (R.zf) { pc = 0x442848; continue; } // 442a84: je 0x442848
        pc = 0x442a8a; continue;
      case 0x442a8a:
        R.fpush(R.f64(((0xad9cc0) | 0))); // 442a8a: fld qword ptr [0xad9cc0]
        R.st[0] = R.st[0] * 500000.0; // 442a90: fmul qword ptr [0x968870]
        R.ftol(); // 442a96: call 0x945640
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 442a9b: add esp, 0x18
        return R.ret(0); // 442a9e: ret 
      case 0x442a9f:
        R.eax = (0x3e8) | 0; // 442a9f: mov eax, 0x3e8
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 442aa4: xor edx, edx
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 442aa6: add esp, 0x18
        return R.ret(0); // 442aa9: ret 
      default: throw new Error(`f_4426e0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
