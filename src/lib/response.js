import { NextResponse } from 'next/server';

export function ok(data = null, message = 'สำเร็จ', status = 200) {
  return NextResponse.json(
    { success: true, message, data },
    { status }
  );
}

export function fail(message = 'เกิดข้อผิดพลาด', status = 400) {
  return NextResponse.json(
    { success: false, message },
    { status }
  );
}
