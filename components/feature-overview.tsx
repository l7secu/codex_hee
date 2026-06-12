import { FileImage, Gauge, Globe2, SearchCheck, Server, ShieldCheck } from "lucide-react";

const features = [
  { icon: Server, title: "서버 개인정보 탐지", text: "대용량 파일 서버에서 개인정보 포함 문서를 찾아 관리 범위를 확인합니다." },
  { icon: Globe2, title: "홈페이지 게시판 점검", text: "게시글과 첨부파일을 점검해 외부에 노출될 수 있는 개인정보를 확인합니다." },
  { icon: FileImage, title: "이미지·스캔 문서 OCR", text: "텍스트 검색으로 놓치기 쉬운 이미지 안의 개인정보까지 탐지합니다." },
];

export function FeatureOverview() {
  return (
    <section className="section" id="solution">
      <div className="container">
        <div className="section-heading split-heading">
          <div><p className="eyebrow">탐지 범위</p><h2>개인정보가 있는 곳을<br />더 빈틈없이 확인합니다.</h2></div>
          <p>일반 문서 검색에서 이미지 OCR까지, 관리 대상과 탐지 과정을 한 흐름으로 연결합니다.</p>
        </div>
        <div className="feature-grid">
          {features.map(({ icon: Icon, title, text }, index) => (
            <article className="feature-item" key={title}>
              <span className="feature-number">0{index + 1}</span>
              <div className="icon-box"><Icon size={24} /></div>
              <h3>{title}</h3><p>{text}</p>
              <a href="#demo">기능 확인 <SearchCheck size={16} /></a>
            </article>
          ))}
        </div>
        <div className="process-bar">
          <div><ShieldCheck size={22} /><span><b>수집 범위 설정</b><small>서버·게시판 선택</small></span></div>
          <i />
          <div><SearchCheck size={22} /><span><b>AI OCR 분석</b><small>문서·이미지 탐지</small></span></div>
          <i />
          <div><Gauge size={22} /><span><b>결과 검증</b><small>수치·범위 확인</small></span></div>
        </div>
      </div>
    </section>
  );
}
