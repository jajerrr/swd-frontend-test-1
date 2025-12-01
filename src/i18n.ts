// src/i18n.ts
import i18n from "i18next";

if (!i18n.isInitialized) {
  i18n.init({
    lng: "th",
    fallbackLng: "en",
    resources: {
      en: {
        translation: {
          title: "Shape Playground",
          subtitle: "Play with layout, position, and random shapes.",
          controls: "Controls",
          moveShape: "Move Shape (Rotate Left)",
          movePosition: "Move Position (Up / Down)",
          shapesTitle: "Shape Buttons",
          langTh: "TH",
          langEn: "EN",
        },
      },
      th: {
        translation: {
          title: "สนามเล่นรูปทรง",
          subtitle: "ลองปรับ Layout ตำแหน่ง และสุ่มรูปทรงด้านล่าง",
          controls: "ปุ่มควบคุม",
          moveShape: "Move Shape (เลื่อนรูปทางซ้าย)",
          movePosition: "Move Position (สลับขึ้น / ลง)",
          shapesTitle: "ปุ่มรูปทรงด้านล่าง",
          langTh: "ไทย",
          langEn: "อังกฤษ",
        },
      },
    },
  });
}

export default i18n;
