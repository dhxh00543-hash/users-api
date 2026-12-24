// นำเข้า NextResponse จาก next/server เพื่อใช้จัดการและส่งค่า HTTP Response กลับไปยังไคลเอนต์
import { NextResponse } from "next/server";
import db from '@/lib/db';
//================================================================================
// GET Function (/src/app/api/users/route.js)
//================================================================================
/**
 * Route Handler สำหรับ HTTP Method: GET
 * ทำหน้าที่รองรับ Request แบบ GET ที่เข้ามายัง Endpoint นี้
 */
export async function GET() {
  try {
    // ดึงข้อมูลผู้ใช้ (แนะนำให้ระบุเฉพาะคอลัมน์ที่ต้องใช้ และไม่ควร SELECT password ออกไป)

    // หรือหากต้องการดึงทุกคอลัมน์:
     const [rows] = await db.query('SELECT * FROM tbl_users');

    return NextResponse.json({
      status: 'ok',
      total: rows.length,
      data: rows,
    });
  } catch (err) {
    console.error('Database query error:', err);
    return NextResponse.json(
      { error: 'Database error', details: err.message },
      { status: 500 }
    );
  }
}

//================================================================================
// POST Function (/src/app/api/users/route.js)
//================================================================================
export async function POST(request) {
  try {
    // อ่านข้อมูลจาก Body ของ Request (JSON)
    // ใส่ .catch(() => ({})) เพื่อไม่ให้ throw error ถ้าไม่มี body หรือ body ไม่ใช่ JSON
    const body = await request.json().catch(() => ({}));
    const { id } = body;

    console.log({ success: true, message: `เพิ่มข้อมูลผู้ใช้ ${id} สำเร็จ`, status: 201 });
    return NextResponse.json(
      {
        success: true,
        message: `เพิ่มข้อมูลผู้ใช้ ${id} สำเร็จ`,
      },
      { status: 201 }
    );
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        message: "เกิดข้อผิดพลาดภายในเซิร์ฟเวอร์",
        error: error instanceof Error ? error.message : "Internal Server Error",
      },
      { status: 500 }
    );
  }
}

//================================================================================
// PUT Function (/src/app/api/users/route.js)
//================================================================================
export async function PUT(request) {
  try {
    // อ่านข้อมูลจาก Body ของ Request (JSON)
    const body = await request.json().catch(() => ({}));
    const { id } = body;

    console.log({ success: true, message: `แก้ไขข้อมูลผู้ใช้ ${id} สำเร็จ`, status: 200 });
    return NextResponse.json(
      {
        success: true,
        message: `แก้ไขข้อมูลผู้ใช้ ${id} สำเร็จ`,
      },
      { status: 200 }
    );
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        message: "เกิดข้อผิดพลาดภายในเซิร์ฟเวอร์",
        error: error instanceof Error ? error.message : "Internal Server Error",
      },
      { status: 500 }
    );
  }
}

//================================================================================
// DELETE Function (/src/app/api/users/route.js)
//================================================================================
export async function DELETE(request) {
  try {
    // อ่านข้อมูลจาก Body ของ Request (JSON)
    const body = await request.json().catch(() => ({}));
    const { id } = body;

    console.log({ success: true, message: `ลบข้อมูลผู้ใช้ ${id} สำเร็จ`, status: 200 });
    return NextResponse.json(
      {
        success: true,
        message: `ลบข้อมูลผู้ใช้ ${id} สำเร็จ`,
      },
      { status: 200 }
    );
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        message: "เกิดข้อผิดพลาดภายในเซิร์ฟเวอร์",
        error: error instanceof Error ? error.message : "Internal Server Error",
      },
      { status: 500 }
    );
  }
}

