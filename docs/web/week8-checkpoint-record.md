# Week 8 Checkpoint Record

- ชื่อผู้เรียน: เกม 32
- Branch:  week8-web
- วันที่ตรวจ: 

## คำสั่งและผลที่รันจริง
รันในโฟลเดอร์ `web/`

- คำสั่ง: `bun run test:e2e -- e2e/week8-order-flow.spec.ts`
- Output จริง:

Running 9 tests using 2 workers

  ✓  1 [chromium] › e2e/week8-order-flow.spec.ts:43:2 › rejects quantity "" without sending (3.3s)
  ✓  2 [chromium] › e2e/week8-order-flow.spec.ts:26:1 › shows pending, then the summary from the response (6.2s)
  ✓  3 [chromium] › e2e/week8-order-flow.spec.ts:43:2 › rejects quantity "0" without sending (2.5s)
  ✓  4 [chromium] › e2e/week8-order-flow.spec.ts:43:2 › rejects quantity "100" without sending (1.6s)
  ✓  5 [chromium] › e2e/week8-order-flow.spec.ts:43:2 › rejects quantity "1.5" without sending (1.5s)
  ✓  6 [chromium] › e2e/week8-order-flow.spec.ts:53:1 › mock answers 422 to invalid data sent directly (6.4s)
  ✓  7 [chromium] › e2e/week8-order-flow.spec.ts:66:1 › disables the button while pending and sends only once (3.3s)
  ✓  8 [chromium] › e2e/week8-order-flow.spec.ts:89:1 › shows a server error on HTTP 500 and keeps the values (1.3s)
  ✓  9 [chromium] › e2e/week8-order-flow.spec.ts:100:1 › shows a network error and allows a retry (3.2s)

  9 passed (22.4s)
```text
```

- คำสั่ง: `bun run check`
- Output จริง: 
Running 12 tests using 2 workers

  ✓   1 [chromium] › e2e/starter.spec.ts:7:1 › shows the sample catalog and navigates to it (1.6s)
  ✓   2 [chromium] › e2e/starter.spec.ts:18:1 › increments the sample cart for each click (1.6s)
  ✓   3 [chromium] › e2e/starter.spec.ts:28:1 › starts a fresh sample cart after reloading (1.3s)
  ✓   4 [chromium] › e2e/week8-order-flow.spec.ts:26:1 › shows pending, then the summary from the response (3.6s)
  ✓   5 [chromium] › e2e/week8-order-flow.spec.ts:43:2 › rejects quantity "" without sending (1.2s)
  ✓   6 [chromium] › e2e/week8-order-flow.spec.ts:43:2 › rejects quantity "0" without sending (1.3s)
  ✓   7 [chromium] › e2e/week8-order-flow.spec.ts:43:2 › rejects quantity "100" without sending (1.3s)
  ✓   8 [chromium] › e2e/week8-order-flow.spec.ts:43:2 › rejects quantity "1.5" without sending (1.2s)
  ✓   9 [chromium] › e2e/week8-order-flow.spec.ts:53:1 › mock answers 422 to invalid data sent directly (6.2s)
  ✓  10 [chromium] › e2e/week8-order-flow.spec.ts:66:1 › disables the button while pending and sends only once (3.0s)
  ✓  11 [chromium] › e2e/week8-order-flow.spec.ts:89:1 › shows a server error on HTTP 500 and keeps the values (1.1s)
  ✓  12 [chromium] › e2e/week8-order-flow.spec.ts:100:1 › shows a network error and allows a retry (2.9s)

  12 passed (17.2s)

```text
```

## ผลการทดสอบ
| กรณี | ผลที่คาด | ผลที่ตรวจจริง | สถานะ |
| --- | --- | --- | --- |
| ข้อมูลถูกต้อง (สมุด 2) | แสดง pending แล้วสรุป 258 บาทจาก response | แสดง "กำลังส่งคำสั่งซื้อ…" แล้วแสดง "สมุด 2 เล่ม รวม 258 บาท" | ผ่าน |
| จำนวนว่าง, 0, 100, 1.5 | แจ้งให้แก้และไม่ส่ง request | แสดง "กรุณาระบุจำนวนตั้งแต่ 1 ถึง 99" และไม่ส่ง request | ผ่าน |
| ส่งข้อมูลผิดถึง endpoint โดยตรง | ตอบ 422 | ตอบ HTTP 422 | ผ่าน |
| ระหว่างรอ response | แสดง pending ปิดปุ่ม และส่งครั้งเดียว | แสดง "กำลังส่งคำสั่งซื้อ…" ปิดปุ่ม และส่งครั้งเดียว | ผ่าน |
| HTTP 500 | แจ้ง server error คงค่าในฟอร์ม | แสดง "ระบบขัดข้อง กรุณาลองใหม่ภายหลัง" ค่าในฟอร์มยังอยู่ | ผ่าน |
| Network error | แจ้งเชื่อมต่อไม่ได้ และลองส่งใหม่ได้ | แสดง "เชื่อมต่อไม่ได้ กรุณาตรวจสอบเครือข่าย" และส่งใหม่สำเร็จ | ผ่าน |

## ตรวจความเข้าใจรายบุคคล
- กรณีสำเร็จ พร้อมชี้ code/test:
  test "shows pending, then the summary from the response" (week8-order-flow.spec.ts บรรทัด 26)
  กัก request ไว้ด้วย gate เพื่อตรวจว่าขึ้น "กำลังส่งคำสั่งซื้อ…" แล้วปล่อยให้ mock ตอบ
  จากนั้นตรวจว่าแสดง "สมุด 2 เล่ม รวม 258 บาท"
  โดย +server.ts คำนวณยอดจาก product.price * quantity

- กรณีผิดพลาด พร้อมชี้ code/test:
  test "shows a server error on HTTP 500 and keeps the values" (บรรทัด 89)
  ใช้ route.fulfill จำลองให้ตอบ 500 ใน +page.svelte เงื่อนไข !response.ok
  จะแสดง "ระบบขัดข้อง กรุณาลองใหม่ภายหลัง" ฟอร์มไม่ถูกล้าง
  และ finally ตั้ง sending = false ปุ่มจึงกดได้อีกครั้ง

## ข้อจำกัด
- เป็นการทดสอบ Web mock เท่านั้น ไม่ใช่ Microservice integration
- ไม่มีการบันทึกลงฐานข้อมูล
- กรณี HTTP 500 และ network error เป็นการจำลองด้วย Playwright