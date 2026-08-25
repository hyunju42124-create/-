import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // 휴가 종류별 색상 구분 (문서1 섹션30) - STEP 4 휴가종류관리에서 확정
        leave: {
          annual: "#2563eb", // 연차
          monthly: "#059669", // 월차
          summer: "#f59e0b", // 여름휴가
          checkup: "#0891b2", // 건강검진휴가
          birthday: "#db2777", // 생일휴가
          etc: "#6b7280", // 기타
        },
      },
    },
  },
  plugins: [],
};

export default config;
