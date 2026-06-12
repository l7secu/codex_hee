import { ArrowRight, CheckCircle2, FileScan, ScanLine, Server } from "lucide-react";

export function Hero() {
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
              <div className="scan-status"><span className="status-dot" /> 분석 중 <b>87%</b></div>
              <div className="paper">
                <span className="paper-title" />
                <span className="paper-line long" />
                <span className="paper-line" />
                <span className="detected">주민등록번호 탐지</span>
                <span className="paper-line long" />
                <span className="detected secondary">연락처 탐지</span>
                <span className="scan-beam" />
              </div>
              <div className="result-row"><span>탐지 항목</span><strong>2건</strong><small>이미지 OCR</small></div>
            </div>
          </div>
        </div>
      </div>
      <div className="container audience-strip">
        <span>기업</span><i /><span>공공기관</span><i /><span>정부기관</span>
        <p>개인정보 보호 담당자의 도입 판단을 돕습니다.</p>
      </div>
    </section>
  );
}
