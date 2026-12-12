# ตัวอย่างโค้ดบทที่ 6

ตัวอย่าง JavaScript นี้ใช้เว็บร้านค้าจำลองในคลังโค้ดประกอบหนังสือ ไฟล์ `playwright.config.js` จะเปิดเว็บตัวอย่างก่อนรันทดสอบและใช้โปรไฟล์ iPhone 12 บน WebKit สำหรับ `mobile-safari`

## ติดตั้งและรันทดสอบจากโฟลเดอร์หลักของคลังโค้ด

```bash
npm ci
npx playwright install --with-deps
npx playwright test --config=examples/chapter-06/playwright.config.js --project=firefox
npx playwright test --config=examples/chapter-06/playwright.config.js --project=mobile-safari
```

## เลือกกรณีทดสอบและเปิดรายงาน

```bash
npx playwright test --config=examples/chapter-06/playwright.config.js examples/chapter-06/tests/saucedemo.e2e.spec.js --project=chromium --grep "E2E:"
npx playwright show-report examples/chapter-06/playwright-report
```

เพิ่ม `--list` ท้ายคำสั่งทดสอบเพื่อดูกรณีที่ถูกเลือก สำหรับชุดทดสอบหลักของบทที่ 6 ให้ใช้ `npm run test:ch06`

## รันข้ามระบบปฏิบัติการด้วย GitHub Actions

เปิดใช้ workflow `Playwright Chapter 6 Cross-Platform` แล้วที่ `.github/workflows/chapter-06-cross-platform.yml` โดยรันเมื่อ push, pull request และสั่งรันเองได้จาก GitHub Actions ด้วย `workflow_dispatch` เมทริกซ์ครอบคลุม Ubuntu 24.04, macOS และ Windows กับห้าโปรเจกต์เบราว์เซอร์ รวม 15 jobs

ผลรันจริงที่ผ่านครบ 15 jobs: [GitHub Actions run #2](https://github.com/somnuk2/playwright-book/actions/runs/48934203068) บน commit `5a2863de07211e632b6063a184dee7639977c2ce`

ไฟล์ `examples/ci/chapter-06-cross-platform.yml` เป็นสำเนาตัวอย่างของ workflow ที่เปิดใช้งานอยู่
