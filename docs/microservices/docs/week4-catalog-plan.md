#ACT1 แผนการทดสอบ API รายการสินค้า (Catalog Products)

## 1. วิธีเรียก API 
* Method: `GET`
* Path: `/api/v1/catalog/products`
* Query Parameter: `available` (ค่าที่อนุญาตคือ `true` หรือ `false`)


### Request Flow
[Client] 
   │
   ▼  ส่งคำขอ: GET /api/v1/catalog/products?available={ค่าที่ส่ง}
[Catalog API] ──► ตรวจสอบค่า available
   │
   ├──► กรณีถูกต้อง (true, false หรือ ไม่ส่ง) ──► ตอบกลับ 200 OK (ได้รายการสินค้า)
   │
   └──► กรณีไม่ถูกต้อง (เช่น yes, ค่าว่าง)   ──► ตอบกลับ 422 (VALIDATION_ERROR)


---

## 2. รูปแบบ Response 

### กรณีสำเร็จ (HTTP 200 OK)
ระบบจะส่งข้อมูลรายการสินค้ากลับไปในรูปแบบ JSON Array ของ Object สินค้า (เช่น `id`, `productName`, `priceSatang` ฯลฯ) ตามเงื่อนไขที่กรอง:
```json
[
  {
    "id": "pencil",
    "productName": "ดินสอ",
    "priceSatang": 1200,
    "available": true
  }
]
```

### กรณีส่งค่าที่ไม่ถูกต้อง (HTTP 422 Unprocessable Entity)
เมื่อส่งค่าใน query parameter `available` นอกเหนือจาก `true` หรือ `false` ระบบจะปฏิเสธคำขอและส่งรหัสข้อผิดพลาด เเละได้Errorกลับมา
```json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Invalid value for query parameter 'available'. Expected 'true' or 'false'."
  }
}
```

---

## 3. ตารางผลที่คาด (Expected Results - 5 กรณี)

| ค่าที่ส่งใน query | HTTP status ที่คาด | ผลตอบกลับที่คาด | เหตุผล |
| :--- | :--- | :--- | :--- |
| *(ไม่ส่ง `available`)* | `200` | จะเเสดงสินค้าทั้งหมดในระบบ ทั้งที่พร้อมขายและไม่พร้อมขาย | ไม่ได้ระบุตัวกรอง เช่น สถานะสินค้าtrue หรือ false ระบบจึงแสดงข้อมูลทั้งหมด |
| `available=true` | `200` | เเสดงรายการสินค้าที่มีสถานะ `true` เท่านั้น (เช่น `pencil`, `eraser`) | pencil eraser ถูกกำหนดไว้เป็น true  |
| `available=false` | `200` | เเสดงรายการสินค้าที่มีสถานะ `false` เท่านั้น (เช่น `ruler`, `sharpener`) | ruler sharpener ถูกกำหนดไว้เป็น false |
| `available=yes` | `422` | ได้ error code  | `yes` ไม่ใช่ค่าที่ API อนุญาต (อนุญาตเฉพาะ `true` / `false`) |
| `available=` *(ค่าว่าง)* | `422` | ได้ error code  | การส่ง ค่าว่าง  ถือว่าข้อมูลไม่ถูกต้องตามรูปแบบ |
