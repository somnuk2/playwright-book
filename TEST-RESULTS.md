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

## ผลรวมและหมายเหตุ

รวมผลจากสองคำสั่ง: **214 ผ่าน, 2 ข้าม, 0 ล้มเหลว** (นับการรันทดสอบของแต่ละ suite แยกกัน)

การรันชุดหลักครั้งแรกพบ race condition ใน test เรียงสินค้า Z→A บน Firefox เนื่องจาก test อาจสั่ง sort ก่อนโหลดรายการสินค้าครบ จึงเพิ่มการรอให้รายการสินค้าพร้อมก่อน sort ใน `tests/specs/catalog/sort_and_add.spec.ts` แล้วรันชุดหลักใหม่ ผลรอบยืนยันคือ 194 ผ่าน, 2 ข้าม, 0 ล้มเหลว การแก้ไข test นี้รวมอยู่ใน commit ที่ระบุข้างต้น

ทดสอบบน Windows เท่านั้น ไม่ได้รันจริงบน macOS หรือ Linux จาก GitHub Actions คลัง GitHub ไม่มี workflow หรือ workflow run ที่เปิดใช้งานในขณะตรวจสอบ ไฟล์ workflow ของบทที่ 6 เป็นตัวอย่างที่เอกสารระบุให้คัดลอกไปไว้ใน `.github/workflows` ก่อนเปิดใช้งาน จึงไม่มีลิงก์ผลรัน Actions ให้แนบ
