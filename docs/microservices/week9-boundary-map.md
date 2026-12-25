# Week 9: Service boundary map

## Catalog Service
- หน้าที่: ดูแลสินค้าและราคาปัจจุบัน
- ตาราง/fields: products (id, sku, name, priceCents, createdAt)
- Entry point: microservices/services/catalog/src/index.ts
- Config: microservices/src/config.ts
- Schema: microservices/src/db/schema.ts
- Migration folder: microservices/drizzle/0001_funny_giant_girl.sql
- SQLite path: microservices/data/catalog.sqlite/week8-orders-fresh.sqlite
- Port และ health URL: 3101, http://localhost:3101/health

## Order Service
- หน้าที่: ดูแลคำสั่งซื้อ สถานะ สิทธิ์ของเจ้าของ และราคา ณ เวลาสั่ง
- ตาราง/fields:
  - orders (id, ownerId, status, createdAt, totalCents)
  - order_items (id, orderId, productId, productNameSnapshot, unitPriceCents, quantity, subtotalCents)
- Entry point: microservices/services/orders/src/index.ts
- Config: microservices/services/orders/src/config.ts
- Schema: microservices/services/orders/src/db/schema.ts
- Migration folder: microservices/services/orders/drizzle/
- SQLite path: microservices/services/orders/data/orders.sqlite
- Port และ health URL: 3102, http://localhost:3102/health

## Dependency ที่อนุญาตและที่ห้าม
- อนุญาต: Web เรียก API ตาม contract
- แผน Week 10: Order ขอชื่อและราคาสินค้าจาก Catalog ผ่าน HTTP
- ห้าม: import schema/client หรือเปิดฐานข้อมูลของอีก Service
- ห้าม: foreign key จาก order_items.productId ไป products.id
- ห้าม: รับชื่อสินค้า ราคา หรือ ownerId จากค่าที่ Browser ส่งมาโดยไม่ยืนยัน

## Trade-off
- ประโยชน์: แต่ละ Service ดูแลและเปลี่ยนข้อมูลของตัวเองได้
- ต้นทุน: ฐานข้อมูลตรวจ productId มีจริงไม่ได้แล้ว Order ต้องตรวจกับ Catalog ผ่าน HTTP

## Acceptance cases (สำหรับตรวจใน Action ถัดไป)
| กรณีที่ตรวจ | ผลที่คาด | ผลจริง | สถานะ |
|---|---|---|---|
| ฐานข้อมูล | Catalog และ Order ใช้คนละไฟล์ | Catalog services/catalog/data/catalog.sqlite, Order  services/orders/data/orders.sqlite| ผ่าน |
| Port | Catalog 3101, Order 3102 | เเยก Catalog 3101 และ Order 3102 | ผ่าน |
| ขอบเขต | ไม่เปิด DB หรือ import schema/client ข้าม Service | ตรวจผล grep แล้ว import และ database path ชี้ของ Service ตนเองทั้งหมด | ผ่าน |
| Foreign key | order_items ไม่อ้าง products | order_items มี FK เดียวคือ orderId → orders; productId ไม่มี FK | ผ่าน |
| Snapshot | ราคาใน Catalog เปลี่ยน ออเดอร์เก่าไม่เปลี่ยน | ยังไม่ได้ตรวจ (Service ใหม่ยังไม่มีการสร้าง Order) | ยังไม่ได้ตรวจ |
| Transaction | บันทึก order_items ล้มเหลว ต้องไม่มี order ค้าง | ยังไม่ได้ตรวจ (Service ใหม่ยังไม่มีการสร้าง Order) | ยังไม่ได้ตรวจ |