/**
 * เกมฝึกพิมพ์ "วิ่งหนีผีกุญแจ" — Web App
 * หน้าเกมทั้งหมดอยู่ใน Index.html (เล่นในเบราว์เซอร์ล้วน ไม่เก็บข้อมูลบนเซิร์ฟเวอร์ · สถิติสูงสุดเก็บในเครื่องผู้เล่น)
 */
const VERSION = 'tg-v1212b';

function doGet() {
  const t = HtmlService.createTemplateFromFile('Index');
  t.version = VERSION;
  return t.evaluate()
    .setTitle('วิ่งหนีผีกุญแจ · เกมฝึกพิมพ์')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1, maximum-scale=1');
}
// ===== END Code.gs · tg-v1212b =====
