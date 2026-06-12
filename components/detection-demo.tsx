"use client";

import { Check, FileText, Image as ImageIcon, ScanSearch } from "lucide-react";
import { useState } from "react";

const steps = [
  { label: "분석 대상 선택", title: "기관 환경에 맞춰 점검 범위를 설정합니다.", text: "파일 서버, 홈페이지 게시판, 첨부파일 등 점검할 위치를 선택합니다." },
  { label: "AI OCR 탐지", title: "문서와 이미지 속 개인정보를 함께 찾습니다.", text: "텍스트 기반 탐지와 AI OCR을 결합해 스캔 문서까지 분석합니다." },
  { label: "검증 결과 확인", title: "탐지 결과를 근거와 함께 확인합니다.", text: "항목별 탐지 위치와 유형을 확인하고 도입 검토 자료로 활용합니다." },
];

export function DetectionDemo() {
  const [active, setActive] = useState(1);
  return (
    <section className="section demo-section" id="demo">
      <div className="container demo-grid">
        <div className="demo-copy">
          <p className="eyebrow light">AI OCR 탐지 시연</p>
          <h2>어떻게 찾는지<br />과정부터 명확하게.</h2>
          <p>검증하기 어려운 수식어 대신, 실제 탐지 과정과 결과를 단계별로 보여드립니다.</p>
          <div className="step-tabs" role="tablist">
            {steps.map((step, index) => (
              <button key={step.label} className={active === index ? "active" : ""} onClick={() => setActive(index)}>
                <span>{active > index ? <Check size={16} /> : index + 1}</span>{step.label}
              </button>
            ))}
          </div>
          <div className="active-step"><h3>{steps[active].title}</h3><p>{steps[active].text}</p></div>
        </div>
        <div className="demo-panel">
          <div className="demo-panel-head"><span>개인정보 탐지 결과</span><b>분석 완료</b></div>
          <div className="demo-summary"><div><small>분석 문서</small><strong>1,248</strong></div><div><small>확인 필요</small><strong>24</strong></div><div><small>OCR 탐지</small><strong>9</strong></div></div>
          <div className="result-list">
            <div className="result-item"><span className="file-icon"><ImageIcon size={20} /></span><div><b>스캔_신청서_04.jpg</b><small>이미지 OCR · 주민등록번호</small></div><em>검토 필요</em></div>
            <div className="result-item"><span className="file-icon"><FileText size={20} /></span><div><b>고객지원_첨부문서.pdf</b><small>PDF 3페이지 · 연락처</small></div><em>검토 필요</em></div>
            <div className="result-item safe"><span className="file-icon"><ScanSearch size={20} /></span><div><b>기술자료_배포본.pdf</b><small>전체 페이지 분석 완료</small></div><em>이상 없음</em></div>
          </div>
          <p className="mock-note">시안용 예시 데이터입니다. 실제 수치는 고객 환경의 POC 결과로 제공합니다.</p>
        </div>
      </div>
    </section>
  );
}
