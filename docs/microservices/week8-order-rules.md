# Week 8 Order Rules

## Goal
ระบุพฤติกรรมการสร้างคำสั่งซื้อที่ต้องการ

## Trusted inputs
- productId - Requset ตำขอจาก Browser 
- quantity - Requset คำขอจาก Browser 
- productName:ชื่อสินค้า , priceCents:ราคา  - Database
- กำหนดเป็น ownerId  -  ข้อมูลยืนยันตัวตนที่เชื่อถือได้

## Rules
- quantity เป็นจำนวนเต็มตั้งแต่ 1 ถึง 5
ตำอย่างการส่งข้อมูล  quantity = 1 ผ่าน เพราะอยู่ขอบเขต1-5
quantity = 6 ไม่ผ่านเพราะเกินขอบเขต
- ชื่อสินค้าเเละราคาต้องมาจากฐานข้อมูล  productName:ชื่อสินค้า , price:ราคา ownerId ต้องมาจากข้อมูลยืนยันตัวตน
- Order ใหม่ต้องมีสถานะเริ่มต้นเป็น pending
- ต้องบันทึก Order และ Order Item สำเร็จพร้อมกัน

## Transaction boundary
- การสร้างคำสั่งซื้อจะต้องบันทึกข้อมูลในตาราง orders และ order_items ภายใน Transaction เดียวกัน หากบันทึกข้อมูลทั้งสองตารางสำเร็จให้ทำการ Commit แต่หากเกิดข้อผิดพลาดในขั้นตอนใดขั้นตอนหนึ่ง ให้ทำการ Rollback เพื่อย้อนกลับข้อมูลทั้งหมด  orders -> order_items สำเร็จไปต่อ 
 orders -เกิดข้อผิดพลาดการบันทึก order_items Rollback กลับมา

## Price snapshot
-  Order: สินค้า Pen ราคา 12,900 สตางค์ต่อชิ้น
- จำนวนที่สั่งซื้อ: 2 ชิ้น
- ยอดรวม: 25,800 สตางค์
- หลังจากนั้นร้านค้าเปลี่ยนราคา Pen เป็น 14,900 สตางค์ต่อชิ้น
- Order เดิมยังคงเก็บราคาต่อหน่วย 12,900 สตางค์ และยอดรวม 25,800 สตางค์

## Ownership and allowed state transitions
Ownership สิทธิ๋การเข้าถึง
- เจ้าของคำสั่งซื้อ ดูเเละอ่านorderของตัวเองได้
- เจ้าของคำสั่งซื้อ สามารถยกเลิกorderตัวเองได้ ได้เฉพาะตอนอยู่สถาะ pending เท่านั้น
- คนอื่นที่ไม่ใช้เจ้าของไม่มีสิทธิ์เข้าถึง
- ตรวจสอบจาก ownerId จากข้อมูลยืนยันตัวตน

allowed state transitions การเปลี่ยนสถานะ
- pending -> เจ้าของยกเลิก -> ยกเลิกเเล้ว
- CONFIRMED -> เจ้าของยกเลิก -> ยกเลิกไม่ได้ไม่ได้อยู่สถานะ pending


## Acceptance cases

## Acceptance cases

| Case | Input | Expected result | Must not happen |
|---|---|---|---|
| 1 | productId=unknown, quantity=2 | แจ้งว่าไม่พบสินค้าและไม่สร้าง Order | บันทึก Order ที่ไม่มีสินค้า |
| 2 | productId=pen-01, quantity=0 | ปฏิเสธคำขอเนื่องจาก quantity ต่ำกว่ากำหนด | บันทึก Order |
| 3 | productId=pen-01, quantity=6 | ปฏิเสธคำขอเนื่องจาก quantity เกินกำหนด | บันทึก Order |
| 4 | productId=pen-01, quantity=1.5 | ปฏิเสธคำขอเนื่องจาก quantity ไม่ใช่จำนวนเต็ม | บันทึก Order |
| 5 | productId=pen-01, quantity=2, priceCents=12,900 | สร้าง Order และ Order Item สำเร็จ โดยราคาต่อหน่วย 12,900 สตางค์ และยอดรวม 25,800 สตางค์ | ใช้ราคาจาก Browser หรือคำนวณยอดรวมผิด |
| 6 | เปลี่ยนราคาสินค้า pen-01 ใน Database จาก 12,900 เป็น 14,900 สตางค์ หลังสร้าง Order | Order เดิมยังคงเก็บราคาต่อหน่วย 12,900 สตางค์ | เปลี่ยนราคาของ Order เดิมตามราคาสินค้าปัจจุบัน |
| 7 | INSERT order_items ล้มเหลว | Rollback ทั้ง Order และ Order Item | มี Order ค้างใน Database |
| 8 | ผู้ใช้อื่นพยายามอ่านหรือยกเลิก Order ของเจ้าของ | ปฏิเสธการเข้าถึงและไม่เปลี่ยนสถานะ Order | เปิดเผยข้อมูลหรือยกเลิก Order |
