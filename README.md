# วิ่งหนีผี · เกมฝึกพิมพ์ (Google Apps Script Web App)

- โค้ดอยู่ใน `app/` (`Code.gs` = doGet, `Index.html` = ตัวเกมทั้งหมด)
- push เข้า `main` → GitHub Actions (`.github/workflows/apps-script.yml`) ใช้ clasp push ขึ้น Apps Script แล้วอัปเดต Deployment (ลิงก์เดิม)
- ครั้งแรก: มีไฟล์ `app/NEW_DEPLOYMENT` → workflow สร้าง Deployment แรกเอง แล้ว commit `app/DEPLOYMENT_ID` กลับเข้า repo
- ลิงก์เว็บแอป: `https://script.google.com/macros/s/<DEPLOYMENT_ID>/exec`
- กุญแจ Google อยู่ใน secret `CLASPRC_JSON` เท่านั้น — ห้าม commit `.clasprc.json`
- แก้ไฟล์ใดให้ bump เวอร์ชันใน `VERSION` (Code.gs) และบรรทัด END ท้ายไฟล์
