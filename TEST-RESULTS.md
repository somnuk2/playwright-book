# สรุปผลการทดสอบ Playwright

วันที่ทดสอบ: 2026-12-12  
ระบบที่ทดสอบ: Windows  
Playwright: 1.60.0  
Commit ของโค้ดที่ตรวจสอบ: `870dc73d1af3da5d278f9acd190e662d1b6e12c8`  
แท็กโค้ดฉบับหนังสือ: [`book-v1.0.0`](https://github.com/somnuk2/playwright-book/tree/book-v1.0.0)

## ชุดทดสอบหลัก

รันทุกชุดใน `tests/` ด้วยโปรเจกต์เบราว์เซอร์ที่กำหนดใน `playwright.config.ts` รวมชุดทดสอบบทที่ 1–12 และตัวอย่าง legacy ของหนังสือ

```bash
npx playwright test --workers=4 --reporter=json
```

| โปรเจกต์ | เบราว์เซอร์/โปรไฟล์ | ผ่าน | ข้าม | ล้มเหลว |
| --- | --- | ---: | ---: | ---: |
| `chromium` | Desktop Chrome | 49 | 0 | 0 |
| `firefox` | Desktop Firefox | 47 | 2 | 0 |
| `webkit` | Desktop Safari | 49 | 0 | 0 |
| `mobile-chrome` | Pixel 5 emulation (Chromium) | 49 | 0 | 0 |
| **รวม** | | **194** | **2** | **0** |

กรณีที่ข้ามทั้งสองกรณีอยู่ใน Firefox และเป็นตัวอย่าง mobile:

- `inventory page ใช้งานได้บน mobile viewport`
- `อ่านค่า geolocation และ timezone ใน mobile context`

ทั้งคู่ถูกตั้งให้ skip เมื่อเป็น Firefox เพราะ Playwright ไม่รองรับ `isMobile` สำหรับ Firefox กรณีเหล่านี้ไม่ได้ถูกรายงานเป็นความล้มเหลว และรันผ่านในโปรเจกต์ mobile-Chrome

## ตัวอย่างข้ามแพลตฟอร์มบทที่ 6

รันชุดตัวอย่างแยกด้วย config ของบทที่ 6 ซึ่งมีห้าโปรเจกต์:

```bash
npx playwright test --config=examples/chapter-06/playwright.config.js --workers=4 --reporter=json
```

| โปรเจกต์ | เบราว์เซอร์/โปรไฟล์ | ผ่าน | ข้าม | ล้มเหลว |
| --- | --- | ---: | ---: | ---: |
| `chromium` | Desktop Chrome | 4 | 0 | 0 |
| `firefox` | Desktop Firefox | 4 | 0 | 0 |
| `webkit` | Desktop Safari | 4 | 0 | 0 |
| `mobile-chrome` | Pixel 5 emulation (Chromium) | 4 | 0 | 0 |
| `mobile-safari` | iPhone 12 emulation (WebKit) | 4 | 0 | 0 |
| **รวม** | | **20** | **0** | **0** |

## GitHub Actions ข้ามระบบปฏิบัติการ

Workflow [Playwright Chapter 6 Cross-Platform](https://github.com/somnuk2/playwright-book/actions/workflows/chapter-06-cross-platform.yml) รันบน push, pull request และสั่งรันเองได้ด้วย `workflow_dispatch` ผลรันจริงครั้งที่ 2:

[เปิดผลรัน GitHub Actions](https://github.com/somnuk2/playwright-book/actions/runs/48934203068)

ผลรันบน commit `5a2863de07211e632b6063a184dee7639977c2ce`: **15/15 jobs ผ่าน** (3 ระบบปฏิบัติการ × 5 โปรเจกต์)

| ระบบปฏิบัติการ | Chromium | Firefox | WebKit | mobile-Chrome | mobile-Safari |
| --- | --- | --- | --- | --- | --- |
| Ubuntu 24.04 | ผ่าน | ผ่าน | ผ่าน | ผ่าน | ผ่าน |
| macOS | ผ่าน | ผ่าน | ผ่าน | ผ่าน | ผ่าน |
| Windows | ผ่าน | ผ่าน | ผ่าน | ผ่าน | ผ่าน |

การรันครั้งแรกใช้ `ubuntu-latest` ซึ่งขณะนั้นชี้ไป Ubuntu 26.04 ที่ Playwright 1.60 ยังไม่รองรับ WebKit จึง pin runner เป็น Ubuntu 24.04 ก่อนรันครั้งที่ 2 ซึ่งผ่านครบทั้ง 15 jobs

## ผลรวมและหมายเหตุ

รวมผลจากสองคำสั่ง: **214 ผ่าน, 2 ข้าม, 0 ล้มเหลว** (นับการรันทดสอบของแต่ละ suite แยกกัน)

การรันชุดหลักครั้งแรกพบ race condition ใน test เรียงสินค้า Z→A บน Firefox เนื่องจาก test อาจสั่ง sort ก่อนโหลดรายการสินค้าครบ จึงเพิ่มการรอให้รายการสินค้าพร้อมก่อน sort ใน `tests/specs/catalog/sort_and_add.spec.ts` แล้วรันชุดหลักใหม่ ผลรอบยืนยันคือ 194 ผ่าน, 2 ข้าม, 0 ล้มเหลว การแก้ไข test นี้รวมอยู่ใน commit ที่ระบุข้างต้น

การทดสอบในเครื่องรันบน Windows ส่วนผลข้ามระบบปฏิบัติการมาจาก GitHub Actions ตามลิงก์และตารางด้านบน
