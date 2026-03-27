const courses = [
  {
    id: 1,
    badge: "FLAGSHIP",
    title: "AI 리터러시 & 업무 혁신",
    subtitle: "전 직원 대상 AI 기초 역량 강화",
    desc: "ChatGPT, Claude 등 생성형 AI를 업무에 효과적으로 활용하는 방법을 학습합니다. 프롬프트 엔지니어링부터 업무 자동화까지 실습 중심으로 진행됩니다.",
    tags: ["생성형 AI 활용", "프롬프트 엔지니어링", "업무 자동화"],
    duration: "8~16시간",
    target: "전 직원",
    color: "from-blue-500 to-indigo-600",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
      </svg>
    ),
  },
  {
    id: 2,
    badge: "FLAGSHIP",
    title: "데이터 리터러시 & 분석",
    subtitle: "데이터 기반 의사결정 역량",
    desc: "데이터를 읽고, 해석하고, 활용하는 능력을 기릅니다. Excel/Python 기반 실습과 비즈니스 데이터 분석 프로젝트를 통해 실무 역량을 확보합니다.",
    tags: ["데이터 분석", "비즈니스 인사이트", "시각화"],
    duration: "16~24시간",
    target: "기획/마케팅/경영",
    color: "from-emerald-500 to-teal-600",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
  },
  {
    id: 3,
    badge: "FLAGSHIP",
    title: "AX(AI Transformation) 전략",
    subtitle: "조직 AI 전환 리더십",
    desc: "AI를 활용한 비즈니스 프로세스 혁신과 조직 변화 관리를 학습합니다. 산업별 AI 적용 사례와 전략 수립 워크숍으로 실행력을 높입니다.",
    tags: ["AI 전략", "변화 관리", "프로세스 혁신"],
    duration: "16~24시간",
    target: "팀장급 이상 리더",
    color: "from-violet-500 to-purple-600",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
  },
  {
    id: 4,
    badge: "FLAGSHIP",
    title: "AI 개발 & 엔지니어링",
    subtitle: "기술 인력 AI 역량 심화",
    desc: "LLM 파인튜닝, RAG 시스템 구축, AI 에이전트 개발 등 실무 프로젝트 중심으로 AI 엔지니어링 역량을 강화합니다.",
    tags: ["LLM 활용", "RAG 시스템", "AI 에이전트"],
    duration: "24~40시간",
    target: "개발자/엔지니어",
    color: "from-orange-500 to-red-600",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
      </svg>
    ),
  },
];

export default function FlagshipCourses() {
  return (
    <section id="courses" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1 bg-primary/5 text-primary font-semibold text-sm rounded-full mb-4">
            4대 플래그십 과정
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-text-primary mb-4">
            검증된 <span className="text-primary">핵심 교육과정</span>
          </h2>
          <p className="text-text-secondary max-w-2xl mx-auto text-lg">
            한빛미디어 27년 IT 교육 노하우를 집약한 4개 플래그십 과정으로
            <br className="hidden sm:block" />
            조직의 AI 역량을 체계적으로 강화합니다.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {courses.map((course) => (
            <div
              key={course.id}
              className="group relative bg-white rounded-2xl border border-gray-100 hover:border-gray-200 p-8 transition-all hover:shadow-xl"
            >
              <div className="flex items-start justify-between mb-5">
                <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${course.color} flex items-center justify-center text-white`}>
                  {course.icon}
                </div>
                <span className="text-xs font-bold text-accent bg-accent/10 px-3 py-1 rounded-full">
                  {course.badge}
                </span>
              </div>

              <h3 className="text-xl font-bold text-text-primary mb-1">{course.title}</h3>
              <p className="text-sm text-text-secondary mb-4">{course.subtitle}</p>
              <p className="text-text-secondary text-sm leading-relaxed mb-5">{course.desc}</p>

              <div className="flex flex-wrap gap-2 mb-5">
                {course.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs px-3 py-1 bg-gray-50 text-text-secondary rounded-full"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="flex items-center gap-6 pt-5 border-t border-gray-100 text-sm text-text-secondary">
                <div className="flex items-center gap-1.5">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  {course.duration}
                </div>
                <div className="flex items-center gap-1.5">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  {course.target}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
