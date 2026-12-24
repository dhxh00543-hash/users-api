export function validateUser(body, requirePassword = true) {
  if (!body || typeof body !== 'object') {
    return 'รูปแบบข้อมูลไม่ถูกต้อง';
  }
  if (!body.firstname || !String(body.firstname).trim()) {
    return 'กรุณาระบุ firstname';
  }
  if (!body.lastname || !String(body.lastname).trim()) {
    return 'กรุณาระบุ lastname';
  }
  if (!body.username || !String(body.username).trim()) {
    return 'กรุณาระบุ username';
  }
  if (requirePassword && (!body.password || String(body.password).length < 8)) {
    return 'กรุณาระบุรหัสผ่านอย่างน้อย 8 ตัวอักษร';
  }
  return null;
}

