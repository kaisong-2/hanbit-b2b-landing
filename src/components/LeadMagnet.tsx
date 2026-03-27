"use client";

import { useState } from "react";

const guideContents = [
  { title: "AI/AX 교육 트렌드 리포트", desc: "2026년 기업이 반드시 알아야 할 AI 교육 트렌드 5가지" },
  { title: "교육 니즈 진단 체크리스트", desc: "우리 조직의 AI 역량 수준을 빠르게 파악하는 진단 도구" },
  { title: "맞춤형 커리큘럼 설계 가이드", desc: "직무별·수준별 최적의 교육과정을 설계하는 방법" },
  { title: "교육 ROI 측정 프레임워크", desc: "교육 효과를 정량적으로 측정하고 보고하는 프레임워크" },
  { title: "성공 사례 모음", desc: "한빛미디어 교육 도입 기업의 실제 성과와 후기" },
];

export default function LeadMagnet() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="download" className="py-20 lg:py-28 bg-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div id="guide" className="text-center mb-16">
          <span className="inline-block px-4 py-1 bg-accent/10 text-accent font-semibold text-sm rounded-full mb-4">
            무료 다운로드
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-text-primary mb-4">
            HR 담당자를 위한
            <br />
            <span className="text-accent">AI/AX 교육 설계 가이드</span>
          </h2>
          <p className="text-text-secondary max-w-2xl mx-auto text-lg">
            교육 기획부터 실행, ROI 측정까지. AI 시대 기업교육을 체계적으로 설계하기 위한 실전 가이드를 무료로 받아보세요.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Guide Preview */}
          <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
            <h3 className="text-xl font-bold text-text-primary mb-6">가이드에 포함된 내용</h3>
            <div className="space-y-5">
              {guideContents.map((item, i) => (
                <div key={i} className="flex gap-4">
                  <div className="w-10 h-10 bg-primary/5 rounded-lg flex items-center justify-center shrink-0">
                    <span className="text-primary font-bold text-sm">{String(i + 1).padStart(2, "0")}</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-text-primary">{item.title}</h4>
                    <p className="text-sm text-text-secondary mt-0.5">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 p-4 bg-primary/5 rounded-xl">
              <div className="flex items-center gap-3">
                <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
                <div>
                  <p className="font-semibold text-text-primary text-sm">전문가 검증 완료</p>
                  <p className="text-xs text-text-secondary">한빛미디어 기업교육 전문 컨설턴트가 직접 작성했습니다</p>
                </div>
              </div>
            </div>
          </div>

          {/* Download Form */}
          <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100">
            {submitted ? (
              <div className="text-center py-8">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-text-primary mb-2">신청이 완료되었습니다!</h3>
                <p className="text-text-secondary">입력하신 이메일로 가이드를 보내드립니다.</p>
              </div>
            ) : (
              <>
                <h3 className="text-xl font-bold text-text-primary mb-2">지금 바로 무료로 받아보세요</h3>
                <p className="text-text-secondary text-sm mb-6">아래 정보를 입력하시면 이메일로 가이드를 보내드립니다.</p>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-text-primary mb-1">이름 *</label>
                    <input
                      type="text"
                      required
                      placeholder="홍길동"
                      className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-accent/50 focus:border-accent outline-none transition-all text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-text-primary mb-1">회사 이메일 *</label>
                    <input
                      type="email"
                      required
                      placeholder="name@company.com"
                      className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-accent/50 focus:border-accent outline-none transition-all text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-text-primary mb-1">회사명 *</label>
                    <input
                      type="text"
                      required
                      placeholder="회사명을 입력해주세요"
                      className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-accent/50 focus:border-accent outline-none transition-all text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-text-primary mb-1">직책</label>
                    <select className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-accent/50 focus:border-accent outline-none transition-all text-sm text-text-secondary">
                      <option value="">선택해주세요</option>
                      <option value="hr">HR/인사 담당자</option>
                      <option value="hrd">HRD/교육 담당자</option>
                      <option value="manager">팀장/매니저</option>
                      <option value="executive">임원</option>
                      <option value="other">기타</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-text-primary mb-1">관심 교육 분야</label>
                    <select className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-accent/50 focus:border-accent outline-none transition-all text-sm text-text-secondary">
                      <option value="">선택해주세요</option>
                      <option value="ai-literacy">AI 리터러시</option>
                      <option value="ai-tools">AI 업무 도구 활용</option>
                      <option value="data">데이터 분석/리터러시</option>
                      <option value="dev">개발/엔지니어링</option>
                      <option value="all">전체 교육과정</option>
                    </select>
                  </div>
                  <button
                    type="submit"
                    className="w-full py-4 bg-accent text-white font-bold rounded-xl hover:bg-accent-light transition-all shadow-lg shadow-accent/20 text-lg mt-2"
                  >
                    무료 가이드 다운로드 →
                  </button>
                  <p className="text-xs text-text-secondary text-center mt-3">
                    입력하신 정보는 교육 가이드 발송 및 맞춤 교육 상담에만 활용됩니다.
                  </p>
                </form>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
