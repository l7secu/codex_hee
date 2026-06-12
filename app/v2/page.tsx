import { V2ProductDemo } from "@/components/v2-product-demo";
import { ArrowRight, BadgeCheck, Menu, ScanSearch, ShieldCheck } from "lucide-react";

export default function ConceptV2() {
  return (
    <main className="v2-page">
      <header className="v2-header">
        <div className="v2-shell v2-header-inner">
          <a className="brand" href="/v2" aria-label="엘세븐시큐리티 시안 2 홈">
            <span className="brand-mark"><ShieldCheck size={22} strokeWidth={2.2} /></span>
            <span>엘세븐시큐리티</span>
          </a>
          <nav className="v2-nav" aria-label="시안 2 주요 메뉴">
            <a href="#product">제품</a>
            <a href="#technology">기술</a>
            <a href="#proof">검증 자료</a>
            <a href="#support">고객지원</a>
          </nav>
          <a className="button button-small v2-desktop-cta" href="mailto:contact@l7security.example">도입 상담</a>
          <button className="v2-menu" aria-label="메뉴 열기"><Menu size={23} /></button>
        </div>
      </header>

      <section className="v2-hero">
        <div className="v2-grid-lines" aria-hidden="true" />
        <div className="v2-shell v2-hero-grid">
          <div className="v2-copy">
            <p className="v2-kicker"><span>AI OCR</span> 개인정보 보호 솔루션</p>
            <h1>이미지 속 개인정보까지<br /><strong>놓치지 않도록</strong></h1>
            <p className="v2-description">서버와 홈페이지에 쌓인 문서를 AI OCR로 분석합니다. 텍스트 검색이 찾기 어려운 스캔 문서와 이미지까지 개인정보 탐지 범위를 넓힙니다.</p>
            <div className="v2-actions">
              <a className="button" href="mailto:contact@l7security.example">무료 POC 상담 <ArrowRight size={18} /></a>
              <a className="v2-secondary" href="#technology"><ScanSearch size={18} /> 탐지 방식 보기</a>
            </div>
            <div className="v2-proof-line">
              <span><BadgeCheck size={17} /> 고객 환경 맞춤 검증</span>
              <span><BadgeCheck size={17} /> 공개 가능한 근거 제시</span>
            </div>
          </div>

          <V2ProductDemo />
        </div>

        <div className="v2-shell v2-bottom-strip" id="proof">
          <p>검증 가능한 범위</p>
          <span>서버 파일</span><i />
          <span>게시판 첨부파일</span><i />
          <span>이미지·스캔 문서</span>
          <small>실제 성능은 고객 환경의 POC 결과로 확인합니다.</small>
        </div>
      </section>
    </main>
  );
}
