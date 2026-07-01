# Database Folder

โฟลเดอร์นี้เก็บไฟล์ฐานข้อมูลของโปรเจกต์

## Files

- `schema-draft.sql` — SQL Draft สำหรับ Supabase PostgreSQL

## Important

ไฟล์ SQL นี้เป็น Draft สำหรับเริ่มต้น ไม่ควรรันบน Production โดยไม่ Review

ลำดับแนะนำ:

1. สร้าง Supabase Development Project
2. ตรวจสอบ Enum และ Table
3. รัน SQL ใน SQL Editor
4. เพิ่ม RLS Policies
5. Seed จังหวัดนำร่อง
6. ทดสอบ CRUD
7. จึงค่อยสร้าง Production Project
