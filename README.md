# ม.5/2 · แดชบอร์ดประจำวัน

เว็บแอปหน้าเดียว (React + Vite) สำหรับ:

- 🔔 **ตารางเรียน** พร้อมนาฬิกาเรียลไทม์ (เขตเวลาไทย) ที่บอกว่าตอนนี้อยู่คาบไหน อีกกี่นาทีจะพัก/เปลี่ยนคาบ และไฮไลต์คาบที่กำลังเรียนอยู่บนตารางแบบสด ๆ
- 🏋️ **ตารางออกกำลังกายประจำสัปดาห์** แบบเช็คลิสต์ ติ๊กแล้วจำได้ (บันทึกไว้ในเบราว์เซอร์ ไม่หายเมื่อรีเฟรช)
- 🍚 **เมนูอาหารแนะนำ** เช้า/กลางวัน/เย็น พร้อมปุ่มติ๊ก "ทานแล้ว"

ไม่มีฐานข้อมูลหรือ backend — ข้อมูลเช็คลิสต์เก็บไว้ใน `localStorage` ของเบราว์เซอร์แต่ละเครื่อง

## รันบนเครื่องตัวเอง

ต้องมี [Node.js](https://nodejs.org/) เวอร์ชัน 18 ขึ้นไป

```bash
npm install
npm run dev
```

เปิด http://localhost:5173

## แก้ไขข้อมูล

ทุกอย่างแก้ได้จากไฟล์ข้อมูลล้วน ๆ ไม่ต้องแตะ component:

| ต้องการแก้ | ไฟล์ |
| --- | --- |
| วิชา/ตารางเรียนแต่ละวัน | `src/data/schedule.js` |
| เวลาคาบ/เวลาพัก | `src/data/schedule.js` (`PERIOD_TIMES`) และ `src/utils/time.js` (`BREAK_LABEL_AFTER_PERIOD`) |
| ตารางออกกำลังกาย | `src/data/workout.js` |
| เมนูอาหารแนะนำ | `src/data/meals.js` |

## Deploy ขึ้น GitHub Pages (แนะนำ — อัตโนมัติ)

1. สร้าง repository ใหม่บน GitHub แล้ว push โค้ดนี้ขึ้นไป:

   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/<username>/<repo-name>.git
   git push -u origin main
   ```

2. ไปที่ repo บน GitHub → **Settings → Pages** → ตรงหัวข้อ **Build and deployment** เลือก Source เป็น **GitHub Actions**

3. เสร็จแล้ว — ทุกครั้งที่ push ขึ้น branch `main`, workflow ใน `.github/workflows/deploy.yml` จะ build และ deploy ให้อัตโนมัติ เว็บจะขึ้นที่ `https://<username>.github.io/<repo-name>/`

ไม่ต้องแก้ `base` ใน `vite.config.js` — ตั้งเป็น path สัมพัทธ์ (`./`) ไว้แล้ว ใช้ได้เลยไม่ว่าจะตั้งชื่อ repo ว่าอะไร

## Deploy แบบ manual (ทางเลือก)

ถ้าไม่อยากใช้ GitHub Actions:

```bash
npm run deploy
```

คำสั่งนี้จะ build แล้ว push โฟลเดอร์ `dist` ขึ้น branch `gh-pages` ให้อัตโนมัติ (ใช้แพ็กเกจ `gh-pages` ที่ติดตั้งไว้แล้ว) จากนั้นไปตั้งค่าใน **Settings → Pages** ให้ Source เป็น branch `gh-pages`

## Deploy ที่อื่น (Vercel / Netlify)

โปรเจกต์นี้เป็น Vite มาตรฐาน ใช้ได้เลยกับ Vercel/Netlify:

- Build command: `npm run build`
- Output directory: `dist`

## โครงสร้างโปรเจกต์

```
src/
  data/         ข้อมูลตารางเรียน/ออกกำลังกาย/เมนูอาหาร (แก้ตรงนี้เป็นหลัก)
  utils/time.js เวลาไทยแบบเรียลไทม์ + ตรรกะคาบเรียน/พัก
  hooks/        useClock (นาฬิกา), usePersistentState (บันทึกเช็คลิสต์)
  components/   ส่วนแสดงผลแต่ละ section
```
