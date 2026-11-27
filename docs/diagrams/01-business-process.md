# 01 — Business process (As-Is / To-Be)

real-estate-analyzer-web คือหน้าเว็บเดียวที่คำนวณ gross yield และ payback ของอสังหาริมทรัพย์ให้ผู้เยี่ยมชมหรือนักลงทุนรายย่อยดู โดยใช้ listing ตัวอย่าง 4 รายการ และ listing ที่ผู้ใช้เพิ่มเองซึ่งเก็บใน localStorage ของเบราว์เซอร์ ไม่มี API, ฐานข้อมูล หรือบัญชีผู้ใช้

Last reviewed: 2026-11-28 · commit `e41553c`

## As-Is (จากโค้ดวันนี้)

```mermaid
flowchart TD
  V["ผู้เยี่ยมชมเปิดหน้าแรก"] --> PAGE["app/page.tsx client component, ไม่มี API route"]
  PAGE --> SEED["listing ตัวอย่าง 4 รายการจาก lib/realestate.ts"]
  PAGE --> LS{"อ่าน localStorage realestate-own-listings ได้?"}
  LS -->|ได้| PARSE["parseSaved: เก็บเฉพาะรายการที่ถูกรูปแบบ ทิ้งรายการเสีย"]
  LS -->|ไม่ได้| NOSAVE["รายการของตัวเองว่าง + แจ้งว่าเบราว์เซอร์ไม่บันทึก"]
  SEED --> PICK["เลือก listing (เริ่มต้น River 30%): gross yield = ค่าเช่า x 12 / ราคา"]
  PARSE --> PICK
  NOSAVE --> PICK
  PICK -->|"เปิดหน้าและทุกครั้งที่เปลี่ยน listing คำนวณใหม่"| METRICS
  PICK --> DP["ปรับ down payment 10-80%: ค่าที่พิมพ์ถูก snap เป็นเลขเต็มและมีข้อความบอก"]
  DP -->|"เปลี่ยน down payment คำนวณใหม่"| METRICS["computeMetrics: เงินสดตั้งต้น, ค่าเช่าต่อปี, payback เป็นปี"]
  PICK --> FORM["ฟอร์ม Add your listing: ชื่อ ราคา ค่าเช่า พื้นที่"]
  FORM --> VALID{"validateDraft ผ่าน?"}
  VALID -->|ไม่ผ่าน| ERR["แสดง error ต่อช่อง โฟกัสช่องแรกที่ผิด ไม่บันทึก"]
  VALID -->|ผ่าน| SAVE["setOwnListings: อ่านรายการล่าสุด + ต่อท้าย + เขียน localStorage"]
  SAVE -->|เบราว์เซอร์ปฏิเสธ| MEM["คงไว้ในหน่วยความจำเฉพาะการเยี่ยมครั้งนี้"]
  SAVE --> PICK
  PICK --> DEL["Remove this listing (เฉพาะของตัวเอง): กรองออกแล้วเขียน localStorage ใหม่"]
  DEL -->|"เบราว์เซอร์ปฏิเสธ"| DELMEM["รายการหายจากหน้านี้ แต่ยังอยู่ใน localStorage เดิม กลับมาเมื่อ reload"]
  PAGE -.-> SENTRY["error เท่านั้นส่ง Sentry เมื่อมี NEXT_PUBLIC_SENTRY_DSN, scrubEvent ลบ request/user/breadcrumbs/extra, ตัด query/fragment ในข้อความ error และ URL (ข้อมูลอื่นในข้อความ error ยังส่งได้)"]
  CI["push/PR เข้า main: CI กลางรัน lint, typecheck, test, build + security scan (ไม่มี job deploy)"]
  DEPLOYP["push เข้า main: Vercel Git integration deploy (ไม่รอ CI ตามที่เห็นใน repo) [ต้องยืนยัน]"] --> PAGE
```

Sources: `app/page.tsx`, `lib/realestate.ts`, `lib/own-listings.ts`, `lib/sentry.ts`, `instrumentation.ts`, `instrumentation-client.ts`, `.github/workflows/ci.yml`, `PRODUCT.md`, `README.md`

## To-Be (ไม่มี To-Be ที่เขียนไว้)

ไม่มี To-Be ที่เขียนไว้

## Gap

| ID | As-Is → To-Be | Status | Owner | Evidence |
|---|---|---|---|---|
| G1 | เดโมข้อมูลตัวอย่างที่ไม่มี roadmap → ต้องการเป้าหมายที่เขียนไว้ (เช่น ยังเป็นเดโมต่อไป หรือเพิ่มข้อมูลจริง) | decide | owner | `PRODUCT.md` ไม่มีเป้าหมายถัดไป; ขอ owner กำหนด |

## Open questions

- `README.md` และ `PRODUCT.md` ยังเขียนว่าใส่ทรัพย์ของตัวเองไม่ได้และไม่มีอะไรอยู่ข้ามการ reload แต่โค้ดมี `lib/own-listings.ts` ที่เก็บ listing ของผู้ใช้ใน localStorage แล้ว: เอกสารล้าหลังโค้ด
- สถานะ deploy จริงของ Vercel (Git link, ผลของ push ล่าสุด) ยืนยันจากโค้ดไม่ได้ [ต้องยืนยัน]
