const steps = [
  {
    step: "STEP 1",
    title: "AI 리터러시",
    subtitle: "전 직원 AI 기초 역량",
    desc: "AI 개념 이해부터 생성형 AI 도구 활용까지. 모든 임직원이 AI와 함께 일하는 기초 역량을 갖춥니다.",
    target: "전 직원",
    duration: "8시간~",
    color: "bg-blue-500",
    ring: "ring-blue-500/20",
  },
  {
    step: "STEP 2",
    title: "데이터 리터러시",
    subtitle: "데이터 기반 의사결정",
    desc: "데이터를 읽고 해석하고 활용하는 역량. 비즈니스 의사결정의 정확도를 높이는 데이터 분석 실무를 학습합니다.",
    target: "기획/마케팅/경영",
    duration: "16시간~",
    color: "bg-emerald-500",
    ring: "ring-emerald-500/20",
  },
  {
    step: "STEP 3",
    title: "AX 전략 & 리더십",
    subtitle: "AI 전환 전략 수립",
    desc: "AI로 비즈니스 프로세스를 혁신하는 전략과 변화 관리 리더십. 산업별 AI 적용 사례 워크숍을 포함합니다.",
    target: "팀장급 이상",
    duration: "16시간~",
    color: "bg-violet-500",
    ring: "ring-violet-500/20",
  },
  {
    step: "STEP 4",
    title: "AI 엔지니어링",
    subtitle: "AI 시스템 구축 실무",
    desc: "LLM 파인튜닝, RAG 구축, AI 에이전트 개발까지. 실무 프로젝트 중심의 AI 엔지니어링 심화 과정입니다.",
    target: "개발자/엔지니어",
    duration: "24시간~",
    color: "bg-orange-500",
    ring: "ring-orange-500/20",
  },
];

export default function Roadmap() {
  return (
    <section id="roadmap" className="py-20 lg:py-28 bg-surface-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1 bg-white/10 text-white/80 font-semibold text-sm rounded-full mb-4">
            교육 로드맵
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">
            체계적인 <span className="text-accent">4단계 교육 로드맵</span>
          </h2>
          <p className="text-white/60 max-w-2xl mx-auto text-lg">
            조직의 현재 수준에 맞는 단계부터 시작하세요.
            <br />
            단계별 커리큘럼으로 AI 역량을 점진적으로 강화합니다.
          </p>
        </div>

        <div className="relative">
          {/* Connection line */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-blue-500 via-emerald-500 via-violet-500 to-orange-500 opacity-30 -translate-y-1/2" />

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((step, i) => (
              <div key={i} className="relative group">
                <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-all h-full">
                  {/* Step number */}
                  <div className={`inline-flex items-center justify-center w-10 h-10 ${step.color} rounded-full ring-4 ${step.ring} text-white text-sm font-bold mb-4`}>
                    {i + 1}
                  </div>

                  <div className="text-xs text-white/40 font-semibold tracking-wider mb-2">{step.step}</div>
                  <h3 className="text-xl font-bold text-white mb-1">{step.title}</h3>
                  <p className="text-sm text-accent mb-3">{step.subtitle}</p>
                  <p className="text-sm text-white/60 leading-relaxed mb-4">{step.desc}</p>

                  <div className="flex items-center gap-4 pt-4 border-t border-white/10 text-xs text-white/40">
                    <span>{step.target}</span>
                    <span>{step.duration}</span>
                  </div>
                </div>

                {/* Arrow connector */}
                {i < steps.length - 1 && (
                  <div className="hidden lg:flex absolute top-1/2 -right-3 -translate-y-1/2 z-10">
                    <svg className="w-6 h-6 text-white/20" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6z" />
                    </svg>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 text-center">
          <p className="text-white/40 text-sm mb-6">
            우리 조직에 맞는 교육 로드맵이 필요하신가요?
          </p>
          <a
            href="#contact"
            className="inline-flex items-center px-8 py-4 bg-accent text-white font-bold rounded-xl hover:bg-accent-light transition-all shadow-lg shadow-accent/30"
          >
            맞춤형 교육 로드맵 상담받기
            <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
