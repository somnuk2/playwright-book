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

คัดลอก `examples/ci/chapter-06-cross-platform.yml` ไปยัง `.github/workflows/chapter-06-cross-platform.yml` เพื่อให้ GitHub Actions รันตัวอย่างนี้บน Windows, macOS และ Linux และอัปโหลดหลักฐานแยกตามระบบปฏิบัติการและชุดการตั้งค่า
