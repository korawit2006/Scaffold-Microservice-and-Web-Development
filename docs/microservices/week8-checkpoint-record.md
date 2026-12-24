# Week 8 — Checkpoint record

- ผู้เรียน: [เกม]
- Branch: [week8-microservices]
- สภาพแวดล้อม: Bun, TypeScript, SQLite, Ubuntu (WSL)
- คำสั่ง:
  - `bun test test/orders.test.ts`
  - `bun run check`
- ผลจริง:
  - `bun test test/orders.test.ts` ผ่านทั้ง 11 tests
  - `bun run check`: [test/orders.test.ts:
✓ createOrder > 1. สร้าง Order สำเร็จ [18.06ms]
✓ createOrder > 2. ปฏิเสธ quantity = 0 [1.37ms]
✓ createOrder > 3. ปฏิเสธ quantity = 6 [0.68ms]
✓ createOrder > 4. ปฏิเสธ quantity = 1.5 [0.68ms]
✓ createOrder > 5. ปฏิเสธเมื่อไม่พบสินค้า [1.64ms]
✓ createOrder > 6. ใช้ชื่อและราคาจาก Database ไม่ใช้ข้อมูลปลอมจาก Browser [2.18ms]
✓ createOrder > 7. Order เดิมต้องเก็บราคาเดิมเมื่อราคาสินค้าเปลี่ยน [4.00ms]
✓ createOrder > 8. Rollback เมื่อบันทึก Order Item ไม่สำเร็จ [2.13ms]
✓ cancelOrder > 9. เจ้าของสามารถยกเลิก Order ที่เป็น pending ได้ [1.81ms]
✓ cancelOrder > 10. ผู้ใช้อื่นไม่สามารถยกเลิก Order ได้ [1.35ms]
✓ cancelOrder > 11. ไม่สามารถยกเลิก Order ที่ไม่ใช่ pending [2.58ms]]
- จำนวน tests: 11 | ผ่าน: 11 | ไม่ผ่าน: 0