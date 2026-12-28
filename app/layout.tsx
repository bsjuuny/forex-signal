import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "FX Signal | 환율 매수/매도 신호",
  description: "기술적 분석 기반 환율 매수·매도 신호 서비스 (RSI, EMA, MACD, 볼린저밴드)",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body>
        {children}
        <footer style={{ padding: "16px", textAlign: "center", fontSize: "11px", opacity: 0.6 }}>
          GitHub Pages 로 제공하며 접속 기록은 GitHub 가 처리할 수 있습니다. 유의사항 동의 시각은 이 브라우저에만 저장합니다.{" "}
          <a href="https://bsjuuny2026.mycafe24.com/privacy.html">운영자 문의처</a>
        </footer>
      </body>
    </html>
  );
}
