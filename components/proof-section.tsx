import { ArrowRight, BadgeCheck, Check, Minus, ScanSearch } from "lucide-react";

export function ProofSection() {
  return (
    <section className="section proof-section" id="proof">
      <div className="container">
        <div className="section-heading centered"><p className="eyebrow">검증 자료</p><h2>도입 판단에 필요한 근거를<br />한곳에서 확인하세요.</h2><p>성능은 추상적인 표현이 아니라 고객 환경에 맞춘 POC와 공개 가능한 자료로 설명합니다.</p></div>
        <div className="comparison-wrap">
          <div className="comparison-title"><span><ScanSearch size={22} /> 탐지 범위 비교</span><small>기능 구성에 따른 예시</small></div>
          <div className="comparison-row header"><span>확인 항목</span><span>일반 텍스트 탐지</span><span className="highlight">엘세븐 AI OCR</span></div>
          {["텍스트 문서 개인정보", "PDF 문서 내 텍스트", "이미지 속 개인정보", "스캔 문서 개인정보", "고객 환경 맞춤 POC"].map((item, index) => (
            <div className="comparison-row" key={item}><b>{item}</b><span>{index < 2 ? <Check /> : <Minus />}</span><span className="highlight"><Check /></span></div>
          ))}
        </div>
        <div className="proof-cards">
          <article><span><BadgeCheck size={23} /></span><div><small>POC 성능 허브</small><h3>공개 가능한 수치와 조건</h3><p>탐지 정확도와 처리 성능을 측정 조건과 함께 확인합니다.</p><a href="#contact">POC 항목 상담 <ArrowRight size={16} /></a></div></article>
          <article><span><BadgeCheck size={23} /></span><div><small>신뢰 자료</small><h3>인증·특허·구축 사례</h3><p>기술력과 운영 경험을 객관적인 자료를 통해 확인합니다.</p><a href="#contact">자료 요청 <ArrowRight size={16} /></a></div></article>
        </div>
      </div>
    </section>
  );
}
