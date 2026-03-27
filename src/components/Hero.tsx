export default function Hero() {
  return (
    <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-32 bg-gradient-to-br from-primary via-primary-light to-[#1e3a8a] overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-white rounded-full blur-3xl" />
        <div className="absolute bottom-10 right-20 w-96 h-96 bg-accent rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-flex items-center px-4 py-1.5 bg-white/10 rounded-full text-white/80 text-sm mb-6 backdrop-blur-sm">
              <span className="w-2 h-2 bg-green-400 rounded-full mr-2 animate-pulse" />
              2026 신규 교육과정 오픈
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-6">
              AI 시대,
              <br />
              기업 교육의
              <br />
              <span className="text-accent">새로운 기준</span>
            </h1>

            <p className="text-lg text-white/80 mb-8 max-w-lg leading-relaxed">
              27년 IT 전문 출판의 노하우를 담은 실무 중심 교육.
              <br />
              AI/AX 역량 강화부터 데이터 리터러시까지,
              <br />
              체계적인 로드맵으로 조직의 디지털 전환을 지원합니다.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="#download"
                className="inline-flex items-center justify-center px-8 py-4 bg-accent text-white font-bold rounded-xl hover:bg-accent-light transition-all shadow-lg shadow-accent/30 text-lg"
              >
                AI 교육 설계 가이드 무료 다운로드
                <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </a>
              <a
                href="#courses"
                className="inline-flex items-center justify-center px-8 py-4 border-2 border-white/30 text-white font-semibold rounded-xl hover:bg-white/10 transition-all text-lg"
              >
                교육과정 살펴보기
              </a>
            </div>

            <div className="mt-10 flex items-center gap-8 text-white/60 text-sm">
              <div className="flex items-center gap-2">
                <span className="text-2xl font-bold text-white">500+</span>
                기업 교육 수행
              </div>
              <div className="flex items-center gap-2">
                <span className="text-2xl font-bold text-white">98%</span>
                교육 만족도
              </div>
              <div className="flex items-center gap-2">
                <span className="text-2xl font-bold text-white">27년</span>
                IT 교육 전문
              </div>
            </div>
          </div>

          <div className="hidden lg:block relative">
            <div className="relative bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20">
              <div className="text-white/90 text-sm font-medium mb-4">HR 담당자가 가장 많이 다운로드한 자료</div>
              <div className="bg-white rounded-xl p-6 shadow-xl">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center shrink-0">
                    <svg className="w-6 h-6 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-bold text-text-primary mb-1">AI/AX 교육 설계 가이드 2026</h3>
                    <p className="text-text-secondary text-sm">교육 기획부터 ROI 측정까지, HR 담당자를 위한 완벽 가이드</p>
                  </div>
                </div>
                <div className="mt-4 grid grid-cols-2 gap-3">
                  {["교육 니즈 진단 체크리스트", "AI 역량 수준 평가 도구", "교육 ROI 측정 프레임워크", "맞춤형 커리큘럼 설계법"].map((item) => (
                    <div key={item} className="flex items-center gap-2 text-xs text-text-secondary">
                      <svg className="w-4 h-4 text-green-500 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      {item}
                    </div>
                  ))}
                </div>
              </div>
              <div className="mt-4 text-center text-white/60 text-xs">
                이미 1,200+ HR 담당자가 다운로드했습니다
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
