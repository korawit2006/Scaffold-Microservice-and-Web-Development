
สถานะ: PROPOSED 
| Endpoint | Cookie / session | ผู้ใช้ / role | Status ที่คาด | Response body ที่คาด | ข้อมูลที่ห้ามคืน | เหตุผล |
| --- | --- | --- | --- | --- | --- | --- |
| GET /api/v1/week7/demo/product | ไม่มี cookie | ไม่มี | 401 | `{"error":{"code":"UNAUTHENTICATED"}}` | รายการสินค้า  | ยังยืนยันตัวตนไม่ได้ |
| GET /api/v1/week7/demo/product | session ไม่รู้จัก  | ไม่มี | 401 | `{"error":{"code":"UNAUTHENTICATED"}}` | รายการสินค้า  | ไม่พบ session ในระบบ |
| GET /api/v1/week7/demo/product | week7-test-buyer | buy-01 / buy | 200 | `{"data":[{"id":"res-201","code":"ADP-USB-C-01","name":"USB-C Adapter"},{"id":"res-202","code":"KBD-WL-02","name":"Wireless Keyboard"}]}` | ข้อมูล admin audit | ยืนยันตัวตนสำเร็จและสามาถดูรายการได้ |
| GET /api/v1/week7/demo/product | week7-test-admin | admin-01 / admin | 200 | `{"data":[{"id":"res-201","code":"ADP-USB-C-01","name":"USB-C Adapter"},{"id":"res-202","code":"KBD-WL-02","name":"Wireless Keyboard"}]}` | ข้อมูล admin audit จาก endpoint นี้ | ยืนยันตัวตนสำเร็จมีสิทธิ์ดูรายการ |
| GET /api/v1/week7/demo/admin/audit | ไม่มี cookie | ไม่มี | 401 | `{"error":{"code":"UNAUTHENTICATED"}}` | ข้อมูล admin audit | ยังยืนยันตัวตนไม่ได้ |
| GET /api/v1/week7/demo/admin/audit | session ไม่รู้จัก (unknown) | ไม่มี | 401 | `{"error":{"code":"UNAUTHENTICATED"}}` | ข้อมูล admin audit | ไม่พบ session ในระบบ |
| GET /api/v1/week7/demo/admin/audit | week7-test-buyer | buyer-01 / buyer | 403 | `{"error":{"code":"FORBIDDEN"}}` | ข้อมูล admin audit | รู้ตัวตนแล้วว่าเป็น buy แต่ไม่มีสิทธิ์ระดับ admin |
| GET /api/v1/week7/demo/admin/audit | week7-test-admin | admin-01 / admin | 200 | `{"data":{"allowed":true}}` | ข้อมูลลับอื่นนอกขอบเขต | รู้ตัวตนและมีสิทธิ์ระดับ admin |# Week 7 Authentication Plan
สถานะ: PROPOSED — local teaching fixture only

| Endpoint | Cookie / session | ผู้ใช้ / role | Status ที่คาด | Response body ที่คาด | ข้อมูลที่ห้ามคืน | เหตุผล |
| --- | --- | --- | --- | --- | --- | --- |
| GET /api/v1/week7/demo/product | ไม่มี cookie | ไม่มี | 401 | `{"error":{"code":"UNAUTHENTICATED"}}` | รายการสินค้า (product) | ยังยืนยันตัวตนไม่ได้ |
| GET /api/v1/week7/demo/product | session ไม่รู้จัก (unknown) | ไม่มี | 401 | `{"error":{"code":"UNAUTHENTICATED"}}` | รายการสินค้า (product) | ไม่พบ session ในระบบ |
| GET /api/v1/week7/demo/product | week7-test-buyer | buyer-01 / buyer | 200 | `{"data":[{"id":"res-201","code":"ADP-USB-C-01","name":"USB-C Adapter"},{"id":"res-202","code":"KBD-WL-02","name":"Wireless Keyboard"}]}` | ข้อมูล admin audit | ยืนยันตัวตนสำเร็จและมีสิทธิ์ดูรายการ |
| GET /api/v1/week7/demo/product | week7-test-admin | admin-01 / admin | 200 | `{"data":[{"id":"res-201","code":"ADP-USB-C-01","name":"USB-C Adapter"},{"id":"res-202","code":"KBD-WL-02","name":"Wireless Keyboard"}]}` | ข้อมูล admin audit จาก endpoint นี้ | ยืนยันตัวตนสำเร็จและมีสิทธิ์ดูรายการ |
| GET /api/v1/week7/demo/admin/audit | ไม่มี cookie | ไม่มี | 401 | `{"error":{"code":"UNAUTHENTICATED"}}` | ข้อมูล admin audit | ยังยืนยันตัวตนไม่ได้ |
| GET /api/v1/week7/demo/admin/audit | session ไม่รู้จัก (unknown) | ไม่มี | 401 | `{"error":{"code":"UNAUTHENTICATED"}}` | ข้อมูล admin audit | ไม่พบ session ในระบบ |
| GET /api/v1/week7/demo/admin/audit | week7-test-buyer | buyer-01 / buyer | 403 | `{"error":{"code":"FORBIDDEN"}}` | ข้อมูล admin audit | รู้ตัวตนแล้วว่าเป็น buyer แต่ไม่มีสิทธิ์ระดับ admin |
| GET /api/v1/week7/demo/admin/audit | week7-test-admin | admin-01 / admin | 200 | `{"data":{"allowed":true}}` | ข้อมูลลับอื่นนอกขอบเขต | รู้ตัวตนและมีสิทธิ์ระดับ admin |# Week 7 Authentication Plan
สถานะ: PROPOSED — local teaching fixture only

| Endpoint | Cookie / session | ผู้ใช้ / role | Status ที่คาด | Response body ที่คาด | ข้อมูลที่ห้ามคืน | เหตุผล |
| --- | --- | --- | --- | --- | --- | --- |
| GET /api/v1/week7/demo/product | ไม่มี cookie | ไม่มี | 401 | `{"error":{"code":"UNAUTHENTICATED"}}` | รายการสินค้า (product) | ยังยืนยันตัวตนไม่ได้ |
| GET /api/v1/week7/demo/product | session ไม่รู้จัก (unknown) | ไม่มี | 401 | `{"error":{"code":"UNAUTHENTICATED"}}` | รายการสินค้า (product) | ไม่พบ session ในระบบ |
| GET /api/v1/week7/demo/product | week7-test-buyer | buyer-01 / buyer | 200 | `{"data":[{"id":"res-201","code":"ADP-USB-C-01","name":"USB-C Adapter"},{"id":"res-202","code":"KBD-WL-02","name":"Wireless Keyboard"}]}` | ข้อมูล admin audit | ยืนยันตัวตนสำเร็จและมีสิทธิ์ดูรายการ |
| GET /api/v1/week7/demo/product | week7-test-admin | admin-01 / admin | 200 | `{"data":[{"id":"res-201","code":"ADP-USB-C-01","name":"USB-C Adapter"},{"id":"res-202","code":"KBD-WL-02","name":"Wireless Keyboard"}]}` | ข้อมูล admin audit จาก endpoint นี้ | ยืนยันตัวตนสำเร็จและมีสิทธิ์ดูรายการ |
| GET /api/v1/week7/demo/admin/audit | ไม่มี cookie | ไม่มี | 401 | `{"error":{"code":"UNAUTHENTICATED"}}` | ข้อมูล admin audit | ยังยืนยันตัวตนไม่ได้ |
| GET /api/v1/week7/demo/admin/audit | session ไม่รู้จัก (unknown) | ไม่มี | 401 | `{"error":{"code":"UNAUTHENTICATED"}}` | ข้อมูล admin audit | ไม่พบ session ในระบบ |
| GET /api/v1/week7/demo/admin/audit | week7-test-buyer | buyer-01 / buyer | 403 | `{"error":{"code":"FORBIDDEN"}}` | ข้อมูล admin audit | รู้ตัวตนแล้วว่าเป็น buyer แต่ไม่มีสิทธิ์ระดับ admin |
| GET /api/v1/week7/demo/admin/audit | week7-test-admin | admin-01 / admin | 200 | `{"data":{"allowed":true}}` | ข้อมูลลับอื่นนอกขอบเขต | รู้ตัวตนและมีสิทธิ์ระดับ admin |