export default function Footer() {
  return (
    <footer className="bg-surface-dark border-t border-white/10 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-white font-bold text-lg mb-3">
              한빛미디어 <span className="text-accent">기업교육</span>
            </h3>
            <p className="text-white/40 text-sm leading-relaxed">
              27년 IT 전문 출판의 노하우를 담은
              <br />
              실무 중심 기업교육 파트너
            </p>
          </div>
          <div>
            <h4 className="text-white/60 font-semibold text-sm mb-3">교육과정</h4>
            <ul className="space-y-2 text-sm text-white/40">
              <li><a href="#courses" className="hover:text-white/70 transition-colors">AI 리터러시 & 업무 혁신</a></li>
              <li><a href="#courses" className="hover:text-white/70 transition-colors">데이터 리터러시 & 분석</a></li>
              <li><a href="#courses" className="hover:text-white/70 transition-colors">AX 전략 & 리더십</a></li>
              <li><a href="#courses" className="hover:text-white/70 transition-colors">AI 엔지니어링</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white/60 font-semibold text-sm mb-3">문의</h4>
            <ul className="space-y-2 text-sm text-white/40">
              <li>b2b@hanbit.co.kr</li>
              <li>02-336-7112</li>
              <li>서울시 서대문구 연희로2길 62</li>
            </ul>
          </div>
        </div>
        <div className="pt-8 border-t border-white/10 text-center text-xs text-white/30">
          &copy; {new Date().getFullYear()} 한빛미디어(주). All rights reserved.
        </div>
      </div>
    </footer>
  );
}
