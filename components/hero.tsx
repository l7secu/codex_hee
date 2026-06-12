"use client";

import { ArrowRight, CheckCircle2, FileScan, ScanLine, Server } from "lucide-react";
import { useEffect, useState } from "react";

const SCAN_DURATION = 3800; // ms for one full scan cycle
const CYCLE_PAUSE = 1200;   // ms pause between cycles

export function Hero() {
  const [progress, setProgress] = useState(0);
  const [found1, setFound1] = useState(false); // 주민등록번호
  const [found2, setFound2] = useState(false); // 연락처
  const [scanning, setScanning] = useState(true);

  useEffect(() => {
    let raf: number;
    let start: number | null = null;
    let pausing = false;
    let pauseTimeout: ReturnType<typeof setTimeout>;

    function runCycle() {
      pausing = false;
      setScanning(true);
      setFound1(false);
      setFound2(false);
      setProgress(0);
      start = null;

      function tick(ts: number) {
        if (!start) start = ts;
        const elapsed = ts - start;
        const ratio = Math.min(elapsed / SCAN_DURATION, 1);

        // progress: 0 → 97 (leave last 3% for "found" flash)
        setProgress(Math.round(ratio * 97));

        // first detected item appears at ~35% through scan
        if (ratio >= 0.35) setFound1(true);
        // second detected item appears at ~62%
        if (ratio >= 0.62) setFound2(true);

        if (ratio < 1) {
          raf = requestAnimationFrame(tick);
        } else {
          // scan done — show 100%, pause, then restart
          setProgress(100);
          setScanning(false);
          pauseTimeout = setTimeout(runCycle, CYCLE_PAUSE);
        }
      }

      raf = requestAnimationFrame(tick);
    }

    runCycle();
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(pauseTimeout);
    };
  }, []);

  return (
    <section className="hero" id="top">
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="eyebrow"><ScanLine size={17} /> AI OCR 개인정보 탐지</p>
          <h1>보이지 않던 개인정보까지,<br /><span>검증 가능한 기술로 찾습니다.</span></h1>
          <p className="hero-description">서버 파일과 홈페이지 게시글의 이미지·스캔 문서까지 탐지 범위를 넓힙니다. 우리 환경에서의 도입 효과를 POC로 직접 확인하세요.</p>
          <div className="hero-actions">
            <a className="button" href="#contact">무료 POC로 검증하기 <ArrowRight size={18} /></a>
            <a className="text-link" href="#demo">탐지 과정 확인하기 <ArrowRight size={17} /></a>
          </div>
          <div className="trust-list" aria-label="핵심 신뢰 요소">
            <span><CheckCircle2 size={17} /> 고객 환경 맞춤 검증</span>
            <span><CheckCircle2 size={17} /> 객관적 성능 비교</span>
            <span><CheckCircle2 size={17} /> 기술지원 상담</span>
          </div>
        </div>

        <div className="scan-visual" aria-label="AI OCR 개인정보 탐지 화면 예시">
          <div className="visual-topbar"><span /><span /><span /><b>AI OCR 탐지 분석</b></div>
          <div className="visual-body">
            <div className="source-list">
              <p>분석 대상</p>
              <div className="source active"><Server size={19} /><span>문서 서버<b>12,840 files</b></span></div>
              <div className="source"><FileScan size={19} /><span>게시판 첨부파일<b>3,216 files</b></span></div>
            </div>
            <div className="document-preview">
              <div className="scan-status">
                <span className="status-dot" style={{ animation: scanning ? undefined : "none", background: scanning ? undefined : "var(--blue-600)" }} />
                {scanning ? "분석 중" : "분석 완료"}
                <b>{progress}%</b>
              </div>
              <div className="paper">
                <span className="paper-title" />
                <span className="paper-line long" />
                <span className="paper-line" />
                <span
                  className="detected"
                  style={{
                    opacity: found1 ? 1 : 0,
                    transform: found1 ? "translateX(0)" : "translateX(-6px)",
                    transition: "opacity 0.4s ease, transform 0.4s ease",
                  }}
                >
                  주민등록번호 탐지
                </span>
                <span className="paper-line long" />
                <span
                  className="detected secondary"
                  style={{
                    opacity: found2 ? 1 : 0,
                    transform: found2 ? "translateX(0)" : "translateX(-6px)",
                    transition: "opacity 0.4s ease, transform 0.4s ease",
                  }}
                >
                  연락처 탐지
                </span>
                {/* animated scan beam */}
                <span
                  className="scan-beam"
                  style={{
                    animation: scanning
                      ? `hero-scan ${SCAN_DURATION}ms linear forwards`
                      : "none",
                    opacity: scanning ? 1 : 0,
                  }}
                />
              </div>
              <div className="result-row">
                <span>탐지 항목</span>
                <strong>{found2 ? 2 : found1 ? 1 : 0}건</strong>
                <small>이미지 OCR</small>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="container audience-strip">
        <span>기업</span><i /><span>공공기관</span><i /><span>정부기관</span>
        <p>개인정보 보호 담당자의 도입 판단을 돕습니다.</p>
      </div>

      <style>{`
        @keyframes hero-scan {
          0%   { top: 8%;  opacity: 0.2; }
          8%   { opacity: 1; }
          90%  { opacity: 1; }
          100% { top: 90%; opacity: 0.2; }
        }
        .status-dot {
          display: inline-block;
          width: 7px; height: 7px;
          background: var(--blue-600);
          border-radius: 50%;
          animation: hero-dot-pulse 1.2s ease-out infinite;
        }
        @keyframes hero-dot-pulse {
          0%   { box-shadow: 0 0 0 0 rgba(23,105,224,.45); }
          70%, 100% { box-shadow: 0 0 0 6px rgba(23,105,224,0); }
        }
      `}</style>
    </section>
  );
}
