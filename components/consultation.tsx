"use client";

import { ArrowRight, CheckCircle2, Headphones, ShieldCheck } from "lucide-react";
import { FormEvent, useState } from "react";

export function Consultation() {
  const [sent, setSent] = useState(false);
  function submit(event: FormEvent) { event.preventDefault(); setSent(true); }

  return (
    <section className="section contact-section" id="contact">
      <div className="container contact-grid">
        <div className="contact-copy">
          <p className="eyebrow light">무료 POC 상담</p>
          <h2>우리 환경에 맞는<br />탐지 성능을 확인해 보세요.</h2>
          <p>점검 대상과 운영 환경을 알려주시면, 확인 가능한 범위와 POC 진행 방법을 안내합니다.</p>
          <div className="contact-points"><span><ShieldCheck /> 고객 환경 맞춤 점검 범위</span><span><Headphones /> 보안 전문가 기술 상담</span><span><CheckCircle2 /> 성능 검증 항목 안내</span></div>
        </div>
        <div className="form-card">
          {sent ? (
            <div className="success-state"><span><CheckCircle2 size={34} /></span><h3>상담 신청이 접수되었습니다.</h3><p>담당자가 확인 후 연락드리겠습니다.</p><button className="text-link" onClick={() => setSent(false)}>다른 내용으로 다시 작성</button></div>
          ) : (
            <form onSubmit={submit}>
              <div className="form-heading"><h3>POC 상담 신청</h3><span>필수 항목 *</span></div>
              <label>기관·기업명 *<input required placeholder="기관 또는 기업명을 입력하세요" /></label>
              <div className="form-row"><label>담당자명 *<input required placeholder="이름" /></label><label>연락처 *<input required placeholder="010-0000-0000" /></label></div>
              <label>확인하고 싶은 항목<select defaultValue=""><option value="" disabled>상담 항목을 선택하세요</option><option>서버 개인정보 탐지</option><option>홈페이지 게시판 점검</option><option>AI OCR 맞춤 시연</option><option>무료 POC 상담</option></select></label>
              <button className="button form-submit" type="submit">상담 신청하기 <ArrowRight size={18} /></button>
              <p className="form-note">시안 화면으로 실제 정보는 전송되지 않습니다.</p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
