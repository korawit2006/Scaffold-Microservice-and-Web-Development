
| Cookie / session | ผู้ใช้ / role | Status ที่คาด | Response body ที่คาด | ข้อมูลที่ห้ามคืน |
| --- | --- | --- | --- | --- |
| ไม่มี cookie | ไม่มี | 401 | `{"error":{"code":"UNAUTHENTICATED"}}` | รายการสินค้า (Product) |
| session ไม่รู้จัก (unknown) | ไม่มี | 401 | `{"error":{"code":"UNAUTHENTICATED"}}` | รายการสินค้า (Product) |
| week7-test-buyer | buyer-01 / buyer | 200 | `{"data":[{"id":"res-201","code":"ADP-USB-C-01","name":"USB-C Adapter"},{"id":"res-202","code":"KBD-WL-02","name":"Wireless Keyboard"}]}` | ข้อมูล admin audit |
| week7-test-admin | admin-01 / admin | 200 | `{"data":[{"id":"res-201","code":"ADP-USB-C-01","name":"USB-C Adapter"},{"id":"res-202","code":"KBD-WL-02","name":"Wireless Keyboard"}]}` | ข้อมูล admin audit จาก endpoint นี้ |


| Cookie / session | ผู้ใช้ / role | Status ที่คาด | Response body ที่คาด | ข้อมูลที่ห้ามคืน |
| --- | --- | --- | --- | --- |
| ไม่มี cookie | ไม่มี | 401 | `{"error":{"code":"UNAUTHENTICATED"}}` | ข้อมูล admin audit |
| session ไม่รู้จัก (unknown) | ไม่มี | 401 | `{"error":{"code":"UNAUTHENTICATED"}}` | ข้อมูล admin audit |
| week7-test-buyer | buyer-01 / buyer | 403 | `{"error":{"code":"FORBIDDEN"}}` | ข้อมูล admin audit |
| week7-test-admin | admin-01 / admin | 200 | `{"data":{"allowed":true}}` | ข้อมูลอื่นนอกขอบเขต |

---
