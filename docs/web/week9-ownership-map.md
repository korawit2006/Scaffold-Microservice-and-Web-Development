# Ownership map

## Page และ state
- Page ดูแล form (label "สินค้า", "จำนวน (1–99)", ปุ่ม "สั่งซื้อ")
- State ที่ page เป็นเจ้าของ: `productId`, `quantity`, `sending` (pending), `message`, `isError`
- ตรวจข้อมูลก่อนส่ง: ต้องเลือกสินค้า และจำนวนเป็นจำนวนเต็ม 1–99
- ระหว่าง pending: แสดง "กำลังส่งคำสั่งซื้อ…" และปิดปุ่มส่ง
- เมื่อ error: คงค่าในฟอร์ม และเปิดปุ่มอีกครั้ง
- แจ้งสถานะในพื้นที่ `aria-live="polite"`

## API client
- Path ที่วางแผน: `src/lib/api/week9OrdersClient.ts`
- หน้าที่: รับ `{ productId, quantity }` ส่ง request แล้วแปลงผลให้ page เป็น 3 แบบ คือ success, HTTP error (พร้อม status), network error
- ไม่เก็บ state ของฟอร์ม และไม่กำหนดข้อความบนหน้าจอ

## Web mock
- Endpoint: `POST /api/week8/orders (src/routes/api/week8/orders/+server.ts)`
- หน้าที่: ตรวจข้อมูล คิดราคา และตอบกลับตาม contract เดิม

## Component
- ยังไม่แยก เพราะ form ใช้ในหน้าเดียว

## Request body
- `productId`: string
- `quantity`: number
- ไม่ส่ง `price`, `total`, `ownerId`, `status`

## Response และข้อผิดพลาด
- Success (200): `{ "productName": string, "quantity": number, "total": number }`
- HTTP error: 422 (ข้อมูลไม่ถูกต้อง), 500 (ระบบผิดพลาด)
- Network error: ไม่ได้รับ response ที่ใช้ได้ (รวมกรณีอ่าน JSON ไม่ได้ ตามพฤติกรรมเดิม)
- HTTP error อื่นที่ไม่ใช่ 422 แสดงข้อความระบบขัดข้อง
- mock ปัจจุบันไม่มีคำสั่งตอบ 500 ต้องจำลองตอนทดสอบ

# Acceptance cases

| กรณี | ข้อมูลเข้า | ส่ง request หรือไม่ | ผลที่คาดบนหน้าจอ |
| --- | --- | --- | --- |
| ขอบล่าง | สมุด, 1 | ส่ง (200) | สมุด 1 เล่ม รวม 129 บาท |
| สำเร็จ | สมุด, 2 | ส่ง (200) | สมุด 2 เล่ม รวม 258 บาท |
| ขอบบน | สมุด, 99 | ส่ง (200) | สมุด 99 เล่ม รวม 12,771 บาท |
| จำนวนไม่ถูกต้อง | สมุด, -3 / 0 / 100 / 1.5 / ว่าง | ไม่ส่ง | กรุณาระบุจำนวนตั้งแต่ 1 ถึง 99 |
| ไม่เลือกสินค้า | สินค้าว่าง, 2 | ไม่ส่ง | กรุณาเลือกสินค้า |
| mock ปฏิเสธข้อมูล | จำลองสินค้าที่ไม่รู้จัก, 2 | ส่ง (422) | ข้อมูลไม่ถูกต้อง กรุณาตรวจสอบสินค้าและจำนวน |
| ระบบผิดพลาด | สมุด, 2 และ mock ตอบ 500 | ส่ง (500) | ระบบขัดข้อง กรุณาลองใหม่ภายหลัง |
| เชื่อมต่อไม่ได้ | สมุด, 2 เปิดหน้าไว้แล้วหยุด dev server หรือตั้ง Offline ใน DevTools | พยายามส่ง ไม่ได้ response | เชื่อมต่อไม่ได้ กรุณาตรวจสอบเครือข่าย |

# Contract และ changeover
- ปลายทาง mock: `POST /api/week8/orders`
- Contract จริง: ยังไม่ accepted
