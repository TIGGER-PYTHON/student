export const WEEKDAY_ORDER = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
export const WEEKDAY_TH = {
  Mon: 'จันทร์',
  Tue: 'อังคาร',
  Wed: 'พุธ',
  Thu: 'พฤหัสบดี',
  Fri: 'ศุกร์',
  Sat: 'เสาร์',
  Sun: 'อาทิตย์',
}
export const WEEKDAY_SHORT_TH = {
  Mon: 'จ.',
  Tue: 'อ.',
  Wed: 'พ.',
  Thu: 'พฤ.',
  Fri: 'ศ.',
  Sat: 'ส.',
  Sun: 'อา.',
}

export const WORKOUT_TIPS = [
  {
    icon: '🧘',
    title: 'วอร์มอัพ–คูลดาวน์ทุกครั้ง',
    body: 'ยืดเหยียดกล้ามเนื้อก่อนและหลังเล่น เพื่อป้องกันอาการบาดเจ็บ',
  },
  {
    icon: '🎯',
    title: 'อย่าฝืนจนฟอร์มหลุด',
    body: 'เซ็ตละ 20 ครั้ง คุมจังหวะช้า ๆ ให้กล้ามเนื้อทำงานเต็มที่ ปลอดภัยและได้ผลดีกว่าฝืนจนหมดแรง',
  },
]

// เน้นโฟกัสฟอร์ม / เซ็ตละ 20 ครั้ง
export const WORKOUT_PLAN = {
  Mon: {
    type: 'run',
    title: 'วิ่ง',
    icon: '🏃',
    items: [{ id: 'run', name: 'วิ่งรอบสนามไฟ 6–7 กิโล หรือวิ่ง/เดินชันที่บ้าน' }],
  },
  Tue: {
    type: 'rest',
    title: 'พักผ่อน',
    icon: '🌙',
    note: 'Rest Day — พักผ่อนให้ร่างกายฟื้นฟู',
  },
  Wed: {
    type: 'strength',
    title: 'เวทเทรนนิ่ง',
    subtitle: 'ส่วนบน / Push & Arms',
    icon: '🏋️',
    equipment: ['แผ่นวิดพื้น', 'ดัมเบล 3 กก.', 'ยางยืด'],
    items: [
      { id: 'incline-pushup', name: 'Incline Push Up', detail: '20×3' },
      { id: 'pushup', name: 'Push Up / Knee Push Up', detail: '20×3' },
      { id: 'shoulder-press', name: 'Shoulder Press', detail: '20×3' },
      { id: 'lateral-raise', name: 'Lateral Raise', detail: '20×3' },
      { id: 'tricep-pushdown', name: 'Tricep Push Down (ใช้ยางยืดช่วย)', detail: '20×3' },
      { id: 'cable-crunch', name: 'Cable Crunch (ใช้ยางยืดช่วย)', detail: '20×3' },
    ],
  },
  Thu: {
    type: 'rest',
    title: 'พักผ่อน',
    icon: '🌙',
    note: 'Rest Day — พักผ่อนให้ร่างกายฟื้นฟู',
  },
  Fri: {
    type: 'run',
    title: 'วิ่ง',
    icon: '🏃',
    items: [{ id: 'run', name: 'วิ่งรอบสนามไฟ 6–7 กิโล หรือวิ่ง/เดินชันที่บ้าน' }],
  },
  Sat: {
    type: 'strength',
    title: 'เวทเทรนนิ่ง',
    subtitle: 'ส่วนล่าง & ส่วนหลัง / Pull, Legs & Biceps',
    icon: '🏋️',
    equipment: ['ดัมเบล 3 กก.', 'ยางยืด'],
    items: [
      { id: 'lat-pulldown', name: 'Lat Pull Down (ใช้ยางยืดคล้องประตู)', detail: '20×3' },
      { id: 'hammer-curl', name: 'Hammer Curl', detail: '20×3' },
      { id: 'preacher-curl', name: 'Preacher Curl', detail: '20×3' },
      { id: 'squat', name: 'Squat (ถือดัมเบลเพิ่มน้ำหนัก)', detail: '20×3' },
      { id: 'lunges', name: 'Lunges', detail: '20×3' },
    ],
  },
  Sun: {
    type: 'rest',
    title: 'พักผ่อน',
    icon: '🌙',
    note: 'Rest Day — พักผ่อนให้ร่างกายฟื้นฟู',
  },
}
