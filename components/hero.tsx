"use client";

import { ArrowRight, CheckCircle2, FileScan, ScanLine, Server, ShieldCheck } from "lucide-react";
import { useEffect, useState } from "react";

const SCAN_DURATION = 4200;
const CYCLE_PAUSE   = 2000;

export function Hero() {
  const [progress, setProgress]   = useState(0);
  const [blocked1, setBlocked1]   = useState(false); // 주민등록번호
  const [blocked2, setBlocked2]   = useState(false); // 연락처
  const [done, setDone]           = useState(false);
  const [scanning, setScanning]   = useState(true);

  useEffect(() => {
    let raf: number;
    let start: number | null = null;
    let pauseTimeout: ReturnType<typeof setTimeout>;

    function runCycle() {
      setScanning(true);
      setBlocked1(false);
      setBlocked2(false);
      setDone(false);
      setProgress(0);
      start = null;

      function tick(ts: number) {
        if (!start) start = ts;
        const ratio = Math.min((ts - start) / SCAN_DURATION, 1);

        setProgress(Math.round(ratio * 97));
        if (ratio >= 0.32) setBlocked1(true);
        if (ratio >= 0.60) setBlocked2(true);

        if (ratio < 1) {
          raf = requestAnimationFrame(tick);
        } else {
          setProgress(100);
          setScanning(false);
          setDone(true);
          pauseTimeout = setTimeout(runCycle, CYCLE_PAUSE);
        }
      }

      raf = requestAnimationFrame(tick);
    }

    runCycle();
    return () => { cancelAnimationFrame(raf); clearTimeout(pauseTimeout); };
  }, []);

  const blockedCount = (blocked1 ? 1 : 0) + (blocked2 ? 1 : 0);

  return (
    <section className="hero" id="top">
      <div className="container hero-grid">
        {/* ── 카피 ── */}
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

        {/* ── 스캔 비주얼 ── */}
        <div className="scan-visual" aria-label="AI OCR 개인정보 탐지·보호 화면 예시">
          <div className="visual-topbar"><span /><span /><span /><b>AI OCR 탐지 분석</b></div>
          <div className="visual-body">

            {/* 분석 대상 사이드바 */}
            <div className="source-list">
              <p>분석 대상</p>
              <div className="source active"><Server size={19} /><span>문서 서버<b>12,840 files</b></span></div>
              <div className="source"><FileScan size={19} /><span>게시판 첨부파일<b>3,216 files</b></span></div>
            </div>

            {/* 문서 + 빔 */}
            <div className="document-preview">
              <div className="scan-status">
                <span className="status-dot" style={{ animation: scanning ? undefined : "none", background: done ? "#0a9456" : undefined }} />
                <span style={{ color: done ? "#0a9456" : undefined, fontWeight: done ? 700 : undefined }}>
                  {done ? "보호 완료" : "분석 중"}
                </span>
                <b style={{ color: done ? "#0a9456" : undefined }}>{progress}%</b>
              </div>

              <div className="paper">
                <span className="paper-title" />
                <span className="paper-line long" />
                <span className="paper-line" />

                {/* 주민등록번호 행 */}
                <span className="detect-row" style={{ opacity: 1 }}>
                  <span
                    className="redacted-text"
                    style={{
                      opacity: blocked1 ? 1 : 0,
                      transform: blocked1 ? "none" : "scaleX(0.7)",
                      transition: "opacity 0.35s ease, transform 0.35s ease",
                    }}
                  >
                    ██████-███████
                  </span>
                  {blocked1 && (
                    <span className="block-badge">
                      <ShieldCheck size={10} /> 차단
                    </span>
                  )}
                </span>

                <span className="paper-line long" />

                {/* 연락처 행 */}
                <span className="detect-row">
                  <span
                    className="redacted-text blue"
                    style={{
                      opacity: blocked2 ? 1 : 0,
                      transform: blocked2 ? "none" : "scaleX(0.7)",
                      transition: "opacity 0.35s ease, transform 0.35s ease",
                    }}
                  >
                    010-████-████
                  </span>
                  {blocked2 && (
                    <span className="block-badge blue">
                      <ShieldCheck size={10} /> 차단
                    </span>
                  )}
                </span>

                {/* 스캔 빔 */}
                <span
                  className="scan-beam"
                  style={{
                    animation: scanning ? `hero-scan ${SCAN_DURATION}ms linear forwards` : "none",
                    opacity: scanning ? 1 : 0,
                    transition: "opacity 0.4s ease",
                  }}
                />
              </div>

              {/* 하단 요약 */}
              <div className="result-row">
                {done
                  ? <><ShieldCheck size={14} style={{ color: "#0a9456" }} /><span style={{ color: "#0a9456", fontWeight: 700 }}>유출 차단 완료</span><strong style={{ color: "#0a9456" }}>{blockedCount}건</strong></>
                  : <><span>탐지·차단 중</span><strong>{blockedCount}건</strong><small>이미지 OCR</small></>
                }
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
          0%   { top: 8%;  opacity: 0.15; }
          6%   { opacity: 1; }
          92%  { opacity: 1; }
          100% { top: 90%; opacity: 0.15; }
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

        /* 탐지·차단 행 */
        .detect-row {
          display: flex;
          align-items: center;
          gap: 6px;
          margin: 2px 0 14px;
          min-height: 22px;
        }
        .redacted-text {
          font-family: monospace;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: .06em;
          color: #6b3a2a;
          background: #fff0dc;
          border: 1px solid #f4c687;
          border-radius: 3px;
          padding: 3px 7px;
          transform-origin: left center;
        }
        .redacted-text.blue {
          color: #1a3e6b;
          background: #eaf3ff;
          border-color: #9fc5fb;
        }
        .block-badge {
          display: inline-flex;
          align-items: center;
          gap: 3px;
          padding: 3px 6px;
          border-radius: 3px;
          font-size: 9px;
          font-weight: 750;
          letter-spacing: .04em;
          color: #fff;
          background: #d63a2f;
          animation: badge-pop .3s cubic-bezier(.34,1.56,.64,1);
        }
        .block-badge.blue {
          background: #1769e0;
        }
        @keyframes badge-pop {
          from { transform: scale(0.6); opacity: 0; }
          to   { transform: scale(1);   opacity: 1; }
        }
      `}</style>
    </section>
  );
}
