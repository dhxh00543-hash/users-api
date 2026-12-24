// นำเข้า NextResponse จาก next/server เพื่อใช้จัดการและส่งค่า HTTP Response กลับไปยังไคลเอนต์
import { NextResponse } from "next/server";
import db from "../../../../lib/db";

export async function GET(request, context) {
  try {
    // ใน Next.js รุ่นใหม่ params เป็น Promise จึงต้อง await ก่อน
    const { id } = await context.params;

    // ตรวจสอบว่า id เป็นตัวเลขจำนวนเต็มบวก (ปรับเงื่อนไขได้หาก primary key เป็น UUID/string)
    const userId = Number(id);
    if (!Number.isInteger(userId) || userId <= 0) {
      return NextResponse.json(
        { status: 'error', message: 'Invalid user ID' },
        { status: 400 }
      );
    }

    // ระบุคอลัมน์ที่ต้องการ และหลีกเลี่ยงการดึง password ออกมา
    const [rows] = await db.query(
      'SELECT * FROM tbl_users WHERE id = ? LIMIT 1',
      [userId]
    );

    if (rows.length === 0) {
      return NextResponse.json(
        { status: 'error', message: 'User not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({
      status: 'ok',
      data: rows[0],
    });
  } catch (err) {
    console.error('Database query error:', err);
    return NextResponse.json(
      { error: 'Database error', details: err.message },
      { status: 500 }
    );
  }
}
