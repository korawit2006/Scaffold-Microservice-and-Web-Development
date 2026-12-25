# Week 9 checkpoint
- Branch: week9-Microservice
- OS / runtime version: Linux 6.18.58.1-microsoft-standard-WSL2 (WSL2), Bun 1.4.4
- Working directory: microservices/
- คำสั่งที่ใช้: bun services/catalog/src/index.ts, bun services/orders/src/index.ts, curl -i .../health, bun run check, git status
- ผู้ตรวจ / วันที่: Korawit / 26 ธันวาคม 2026

## ผลตรวจร่วม
| กรณีที่ตรวจ | ผลที่คาด | ผลจริง | สถานะ |
|---|---|---|---|
| Catalog health | HTTP 200, ชื่อ Service และฐานข้อมูล | 200, service=catalog, database=catalog.sqlite, status=ok | ผ่าน |
| Order health | HTTP 200, ชื่อ Service และฐานข้อมูล | 200, service=orders, database=orders.sqlite, status=ok | ผ่าน |
| migration | สร้างตารางแยกตาม Service | ขึ้น migrated ทั้งคู่; Catalog มี products; ตาราง Order ยังไม่ได้ตรวจหลัง migrate ครั้งล่าสุด | ตรวจยังไม่ครบ |
| bun run check | lint, typecheck, test ผ่าน | ผ่าน; test 21 pass, 0 fail | ผ่าน |
| ขอบเขต DB / imports | ไม่เข้าถึงข้าม Service โดยตรง | ยังไม่ได้ตรวจ | ยังไม่ได้ตรวจ |
| Git status / diff | เฉพาะไฟล์ใน scope; ไม่ stage SQLite | ไม่พบไฟล์ SQLite; package.json, bun.lock, tsconfig.json ถูกแก้; ยังไม่ได้ตรวจ diff | ตรวจยังไม่ครบ |

- ยังไม่ได้ตรวจ: health response ไม่มีชื่อฐานข้อมูล; ยังไม่ได้ตรวจตาราง Order, imports และ diff; test ชุดเดิมไม่ได้ทดสอบ Service ใหม่โดยตรง
- ยังไม่ได้สร้าง endpoint สำหรับสั่งซื้อสินค้า
- ยังไม่ได้ตรวจการสื่อสารผ่าน HTTP ระหว่าง Order และ Catalog (เป็นแผนสำหรับ Week 10)


## คำตอบรายบุคคล
- ชื่อผู้เรียน: เกม /32
- คำถาม: health 200 พิสูจน์อะไร?
บอกได้ว่า sever ทำงานอยู่และเปิดเชื่อมต่อฐานข้อมูลขได้
- Feedback