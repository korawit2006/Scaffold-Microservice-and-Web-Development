# Week 9 checkpoint record

- ชื่อผู้เรียน เกม 32
- Branch: `week9-web`
- Browser / OS: Chromium (Playwright), Ubuntu 24.04.5 LTS

## คำสั่งที่รันและ output จริง

| คำสั่ง | Output จริง |
| --- | --- |
| `bun run test:e2e -- e2e/week9-api-client.spec.ts` | 5 passed (25.7s) |
| `bun run test:e2e -- e2e/week8-order-flow.spec.ts` | 9 passed (31.1s) |
| `bun run check` | eslint ไม่แจ้ง error, svelte-check 0 errors 0 warnings, E2E 17 passed (46.1s) |
| `rg -n "bun:sqlite\|drizzle-orm\|microservices/" ...` | รันไม่ได้: ไม่มีคำสั่ง rg (exit 127) |
| `git status --short` | แก้ `+page.svelte`; ไฟล์ใหม่คือ `web/src/lib/api/`, E2E spec และเอกสาร Week 9 |

## กรณีตรวจ

| กรณีตรวจ | ผลที่คาด | ผลจริง | สถานะ |
| --- | --- | --- | --- |
| POST พร้อม productId และ quantity | method, path, body ถูกต้อง | test ตรวจ POST และ body ตรงกันใน 200, 201, 422, 500 | ผ่าน |
| ตอบ 200 / 201 | แสดงผลสำเร็จ | แสดง "สมุด 2 เล่ม รวม 258 บาท" | ผ่าน |
| ตอบ 422 | แสดงข้อความข้อมูลไม่ถูกต้อง และกดใหม่ได้ | ตรงตามคาด ปุ่มเปิด | ผ่าน |
| ตอบ 500 | แสดงข้อความระบบขัดข้อง และกดใหม่ได้ | ตรงตามคาด ปุ่มเปิด | ผ่าน |
| route.abort | แสดง network error แยกจาก 500 | แสดง "เชื่อมต่อไม่ได้ กรุณาตรวจสอบเครือข่าย" | ผ่าน |
| จำนวนว่าง, 0, 100, 1.5 | ไม่ส่ง request | test Week 8 ผ่านทั้ง 4 กรณี | ผ่าน |
| ไม่เลือกสินค้า: ข้อความ (ตรวจด้วยมือ) | แสดง "กรุณาเลือกสินค้า" | แสดงตรงตามคาดที่ 127.0.0.1:4173/week8 | ผ่าน |
| ไม่เลือกสินค้า: ไม่ส่ง request | ไม่มี request ใน Network | ยังไม่ได้ตรวจ | ยังไม่ได้ตรวจ |
| ระหว่างรอ response | แสดง pending ปิดปุ่ม และส่งครั้งเดียว | test pending ของ Week 8 ผ่าน | ผ่าน |
| Mock handler และ package files | ไม่เปลี่ยน | ไม่ปรากฏใน git status | ผ่าน |
| ค้น dependency ใน page และ client | ไม่พบ | ยังไม่ได้ตรวจ | ยังไม่ได้ตรวจ |

## หลักฐานและข้อจำกัด
- หลักฐาน: output จาก terminal และภาพหน้าจอกรณีไม่เลือกสินค้า (ไม่มี trace ของกรณีที่ล้ม)
- ข้อจำกัด: test ของ Week 9 ใช้ response จำลองด้วย page.route จึงไม่ใช่หลักฐานว่า real integration ผ่าน
- mock จริงตอบ 200 ส่วน 201 เป็นกรณีจำลองตามโจทย์

## Mock target และ real target
- Mock target: `POST /api/week8/orders`
- Real target: ยังไม่ทราบ
- เจ้าของ service / contract / acceptance ที่ยังขาด: ยังไม่ทราบเจ้าของ และยังไม่ได้ยืนยัน URL, request, response กับ error
- เหตุผลที่ยังไม่ switch: contract จริงยังไม่ accepted

## User flow โครงงาน
- Page: `/week8` ฟอร์มสั่งซื้อสินค้า
- Flow: เลือกสินค้า กรอกจำนวน กดสั่งซื้อ รอผล แล้วเห็นยอดรวมหรือข้อความผิดพลาด
- Component: ยังไม่แยก เพราะฟอร์มใช้หน้าเดียว
- State owner: page
- Client: `web/src/lib/api/week9OrdersClient.ts`
- ความพร้อม: ใช้กับ Web mock ได้ ส่วน contract จริงยังไม่พร้อม