"use client";

import { FileImage, ScanSearch, Server } from "lucide-react";
import { useEffect, useState } from "react";

const scans = [
  { file: "스캔 신청서", progress: 42, count: 1, active: "주민등록번호" },
  { file: "게시판 첨부 이미지", progress: 68, count: 2, active: "연락처" },
  { file: "서버 보관 문서", progress: 87, count: 2, active: "검토 항목" },
  { file: "다음 문서 준비", progress: 100, count: 2, active: "분석 완료" },
];

export function V2ProductDemo() {
  const [step, setStep] = useState(0);
  const scan = scans[step];

  useEffect(() => {
    const timer = window.setInterval(() => setStep((current) => (current + 1) % scans.length), 1800);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <div className="v2-product" id="technology" aria-label="AI OCR 분석 제품 화면 시안">
      <div className="v2-product-bar">
        <div><i /><i /><i /></div>
        <span>개인정보 탐지 센터</span>
        <b><i className="v2-live-dot" /> 실시간 감시 중</b>
      </div>
      <div className="v2-product-body">
        <aside>
          <small>분석 위치</small>
          <span className="selected"><Server size={18} /> 파일 서버</span>
          <span><FileImage size={18} /> 이미지 문서</span>
          <span><ScanSearch size={18} /> 탐지 결과</span>
        </aside>
        <div className="v2-analysis">
          <div className="v2-analysis-head">
            <div><small>현재 분석</small><b key={scan.file}>{scan.file}</b></div>
            <strong>{scan.progress}%</strong>
          </div>
          <div className="v2-progress"><span style={{ width: `${scan.progress}%` }} /></div>
          <div className="v2-document">
            <div className="v2-page-sheet">
              <span className="v2-doc-title" />
              <span className="v2-doc-line wide" />
              <span className="v2-doc-line" />
              <mark className={step >= 0 ? "is-found" : ""}>주민등록번호</mark>
              <span className="v2-doc-line wide" />
              <mark className={step >= 1 ? "blue is-found" : "blue"}>연락처</mark>
              <span className="v2-laser" />
              <span className="v2-scanning-label">AI OCR 분석 중</span>
            </div>
            <div className="v2-result-card">
              <small>실시간 탐지</small>
              <strong key={scan.count}>{scan.count}건</strong>
              <span>{scan.active}</span>
              <div className={step >= 0 ? "is-active" : ""}><i className="orange" /> 주민등록번호 <b>1</b></div>
              <div className={step >= 1 ? "is-active" : ""}><i className="blue" /> 연락처 <b>{step >= 1 ? 1 : 0}</b></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
