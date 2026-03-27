import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "한빛미디어 기업교육 | AI 시대, 실무 중심 교육 파트너",
  description:
    "AI/AX 교육 설계 가이드 무료 다운로드. 4대 플래그십 교육과정으로 우리 조직의 AI 역량을 체계적으로 강화하세요.",
  openGraph: {
    title: "한빛미디어 기업교육 | AI 시대, 실무 중심 교육 파트너",
    description:
      "HR 담당자를 위한 AI/AX 교육 설계 가이드 무료 다운로드. 체계적인 4단계 교육 로드맵으로 조직의 AI 전환을 지원합니다.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko">
      <head>
        <link
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css"
          rel="stylesheet"
        />
      </head>
      <body
        className="antialiased"
        style={{ fontFamily: "'Pretendard Variable', sans-serif" }}
      >
        {children}
      </body>
    </html>
  );
}
